import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-admin-session",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const PROJECTS_BUCKET = "project-images";
const ADMIN_USERNAME = "Itobot";
const ADMIN_PASSWORD = "harikayahya";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 8;

type LocalizedText = {
  tr: string;
  en: string;
};

type ProjectPayload = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText;
  coverImage: string;
  coverImagePath?: string;
  gallery: string[];
  galleryImagePaths?: string[];
  publishedAt: string;
  tags: string[];
  featured: boolean;
  published: boolean;
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array) {
  if (a.length !== b.length) {
    return false;
  }

  let result = 0;

  for (let index = 0; index < a.length; index += 1) {
    result |= a[index] ^ b[index];
  }

  return result === 0;
}

function encodeBase64Url(input: string) {
  return btoa(input).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(input: string) {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=");
  return atob(padded);
}

async function signValue(value: string) {
  const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!secret) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is missing.");
  }

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(value),
  );

  return encodeBase64Url(String.fromCharCode(...new Uint8Array(signature)));
}

async function createSessionToken() {
  const payload = {
    username: ADMIN_USERNAME,
    exp: Date.now() + SESSION_DURATION_MS,
  };

  const encodedPayload = encodeBase64Url(JSON.stringify(payload));
  const signature = await signValue(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

async function verifySessionToken(token: string | null) {
  if (!token) {
    return false;
  }

  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature) {
    return false;
  }

  const expectedSignature = await signValue(encodedPayload);

  if (
    !timingSafeEqual(
      new TextEncoder().encode(signature),
      new TextEncoder().encode(expectedSignature),
    )
  ) {
    return false;
  }

  try {
    const payload = JSON.parse(decodeBase64Url(encodedPayload)) as {
      username: string;
      exp: number;
    };

    return payload.username === ADMIN_USERNAME && payload.exp > Date.now();
  } catch {
    return false;
  }
}

function mapProjectToRow(project: ProjectPayload) {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    content: project.content,
    cover_image: project.coverImage,
    cover_image_path: project.coverImagePath ?? null,
    gallery: project.gallery ?? [],
    gallery_image_paths: project.galleryImagePaths ?? [],
    published_at: project.publishedAt,
    tags: project.tags ?? [],
    featured: project.featured,
    published: project.published,
  };
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );

  try {
    const contentType = request.headers.get("content-type") ?? "";
    const isFormData = contentType.includes("multipart/form-data");
    const body = isFormData ? await request.formData() : await request.json();
    const action =
      body instanceof FormData ? body.get("action")?.toString() : body.action;

    if (action === "login") {
      const username =
        body instanceof FormData ? body.get("username")?.toString() : body.username;
      const password =
        body instanceof FormData ? body.get("password")?.toString() : body.password;

      if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
        return jsonResponse({ error: "Invalid credentials." }, 401);
      }

      const token = await createSessionToken();
      return jsonResponse({ token });
    }

    const token = request.headers.get("x-admin-session");
    const isAuthorized = await verifySessionToken(token);

    if (!isAuthorized) {
      return jsonResponse({ error: "Unauthorized." }, 401);
    }

    if (action === "upload") {
      if (!(body instanceof FormData)) {
        return jsonResponse({ error: "Form data is required." }, 400);
      }

      const uploadedAssets: { url: string; path: string }[] = [];

      for (const entry of body.getAll("files")) {
        if (!(entry instanceof File)) {
          continue;
        }

        const sanitizedName = entry.name.replace(/[^a-zA-Z0-9.\-_]/g, "-");
        const path = `projects/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${sanitizedName}`;
        const bytes = new Uint8Array(await entry.arrayBuffer());
        const { error: uploadError } = await supabase.storage
          .from(PROJECTS_BUCKET)
          .upload(path, bytes, {
            contentType: entry.type || "application/octet-stream",
            upsert: false,
          });

        if (uploadError) {
          throw uploadError;
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from(PROJECTS_BUCKET).getPublicUrl(path);

        uploadedAssets.push({ url: publicUrl, path });
      }

      return jsonResponse({ assets: uploadedAssets });
    }

    if (action === "update-site-content") {
      const content = body.content;

      if (
        typeof content !== "object" ||
        content === null ||
        Array.isArray(content)
      ) {
        return jsonResponse({ error: "Site content must be an object." }, 400);
      }

      const { error } = await supabase.from("site_content").upsert(
        {
          id: "main",
          content,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" },
      );

      if (error) {
        throw error;
      }

      return jsonResponse({ success: true });
    }

    if (action === "create-project") {
      const project = body.project as ProjectPayload;

      if (project.featured) {
        await supabase.from("projects").update({ featured: false }).eq("featured", true);
      }

      const { data, error } = await supabase
        .from("projects")
        .insert(mapProjectToRow(project))
        .select("*")
        .single();

      if (error) {
        throw error;
      }

      return jsonResponse({ project: data });
    }

    if (action === "update-project") {
      const projectId = body.projectId as string;
      const project = body.project as ProjectPayload;
      const removedPaths = (body.removedPaths as string[]) ?? [];

      if (project.featured) {
        await supabase
          .from("projects")
          .update({ featured: false })
          .eq("featured", true)
          .neq("id", projectId);
      }

      const { data, error } = await supabase
        .from("projects")
        .update(mapProjectToRow(project))
        .eq("id", projectId)
        .select("*")
        .single();

      if (error) {
        throw error;
      }

      if (removedPaths.length > 0) {
        await supabase.storage.from(PROJECTS_BUCKET).remove(removedPaths);
      }

      return jsonResponse({ project: data });
    }

    if (action === "delete-project") {
      const projectId = body.projectId as string;
      const assetPaths = (body.assetPaths as string[]) ?? [];

      const { error } = await supabase.from("projects").delete().eq("id", projectId);

      if (error) {
        throw error;
      }

      if (assetPaths.length > 0) {
        await supabase.storage.from(PROJECTS_BUCKET).remove(assetPaths);
      }

      return jsonResponse({ success: true });
    }

    return jsonResponse({ error: "Unsupported action." }, 400);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error.";
    return jsonResponse({ error: message }, 500);
  }
});
