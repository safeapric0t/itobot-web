import { useState, type FormEvent } from "react";
import { LockKeyhole, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useTranslations } from "@/i18n/I18nProvider";
import { appRoutes } from "@/i18n/routes";
import { useProjects } from "@/lib/projects";

export function AdminLoginModal() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { localizedPath, messages } = useTranslations();
  const { isLoginOpen, closeLogin, login } = useProjects();

  if (!isLoginOpen) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValid = await login({ username, password });

    if (!isValid) {
      setError(messages.admin.loginError);
      return;
    }

    setError("");
    setUsername("");
    setPassword("");
    navigate(localizedPath(appRoutes.adminProjects));
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-background/72 px-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-3xl border border-primary/15 bg-card p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/12">
              <LockKeyhole className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-heading text-2xl font-bold">
              {messages.admin.loginTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {messages.admin.loginDescription}
            </p>
          </div>

          <Button variant="ghost" size="icon" onClick={closeLogin}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium">
              {messages.admin.usernameLabel}
            </label>
            <Input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              {messages.admin.passwordLabel}
            </label>
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {error ? (
            <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <div className="flex gap-3 pt-2">
            <Button type="submit" className="flex-1">
              {messages.admin.loginAction}
            </Button>
            <Button type="button" variant="outline" onClick={closeLogin}>
              {messages.admin.cancelAction}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
