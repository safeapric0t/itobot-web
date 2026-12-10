export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      projects: {
        Row: {
          content: Json;
          cover_image: string;
          cover_image_path: string | null;
          created_at: string;
          featured: boolean;
          gallery: string[];
          gallery_image_paths: string[];
          id: string;
          published: boolean;
          published_at: string;
          slug: string;
          summary: Json;
          tags: string[];
          title: Json;
          updated_at: string;
        };
        Insert: {
          content: Json;
          cover_image: string;
          cover_image_path?: string | null;
          created_at?: string;
          featured?: boolean;
          gallery?: string[];
          gallery_image_paths?: string[];
          id?: string;
          published?: boolean;
          published_at: string;
          slug: string;
          summary: Json;
          tags?: string[];
          title: Json;
          updated_at?: string;
        };
        Update: {
          content?: Json;
          cover_image?: string;
          cover_image_path?: string | null;
          created_at?: string;
          featured?: boolean;
          gallery?: string[];
          gallery_image_paths?: string[];
          id?: string;
          published?: boolean;
          published_at?: string;
          slug?: string;
          summary?: Json;
          tags?: string[];
          title?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      site_content: {
        Row: {
          content: Json;
          id: string;
          updated_at: string;
        };
        Insert: {
          content?: Json;
          id: string;
          updated_at?: string;
        };
        Update: {
          content?: Json;
          id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
