"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type LoginFormProps = {
  authConfigured: boolean;
  confirmationStatus?: string;
};

export function LoginForm({
  authConfigured,
  confirmationStatus,
}: LoginFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(() => {
    if (confirmationStatus === "confirmation-failed") {
      return "That confirmation link is invalid or has expired. Request a new one.";
    }
    if (confirmationStatus === "invalid-confirmation") {
      return "The confirmation link is incomplete. Check your email and try again.";
    }
    return "";
  });
  const [isError, setIsError] = useState(Boolean(confirmationStatus));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsError(false);

    if (!authConfigured) {
      setIsError(true);
      setMessage("Authentication is not configured for this deployment yet.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const displayName = String(formData.get("displayName") ?? "").trim();

    if (mode === "sign-up" && displayName.length < 2) {
      setIsError(true);
      setMessage("Enter a name with at least two characters.");
      return;
    }
    if (mode === "sign-up" && password.length < 8) {
      setIsError(true);
      setMessage("Use a password with at least eight characters.");
      return;
    }

    setPending(true);
    try {
      const supabase = createClient();
      if (mode === "sign-in") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          setIsError(true);
          setMessage(error.message);
          return;
        }
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
          emailRedirectTo: `${window.location.origin}/auth/confirm`,
        },
      });

      if (error) {
        setIsError(true);
        setMessage(error.message);
        return;
      }

      if (data.session) {
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      setMessage("Check your email to confirm your account, then sign in.");
      setMode("sign-in");
    } catch (error) {
      setIsError(true);
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not complete sign-in. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="auth-card">
      {!authConfigured && (
        <p className="auth-notice" role="status">
          Supabase is not configured yet. Add the project URL and publishable key
          to <code>.env.local</code>, then restart the development server.
        </p>
      )}

      <div className="auth-tabs" aria-label="Account access">
        <button
          type="button"
          aria-pressed={mode === "sign-in"}
          onClick={() => {
            setMode("sign-in");
            setMessage("");
            setIsError(false);
          }}
        >
          Log in
        </button>
        <button
          type="button"
          aria-pressed={mode === "sign-up"}
          onClick={() => {
            setMode("sign-up");
            setMessage("");
            setIsError(false);
          }}
        >
          Create student account
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {mode === "sign-up" && (
          <div>
            <label htmlFor="displayName">Your name</label>
            <input
              id="displayName"
              name="displayName"
              autoComplete="name"
              maxLength={120}
              required
            />
          </div>
        )}
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
            minLength={mode === "sign-up" ? 8 : undefined}
            required
          />
        </div>
        <button
          className="button auth-submit"
          type="submit"
          disabled={pending || !authConfigured}
        >
          {pending
            ? "Please wait..."
            : mode === "sign-in"
              ? "Log in"
              : "Create account"}
          <ArrowRight size={18} />
        </button>
      </form>

      <p className="auth-role-note">
        New accounts start with student access. Counselors and administrators
        must be assigned by an HUSH administrator. Any email address is welcome;
        school email is not required.
      </p>
      {message && (
        <p
          className={`auth-message${isError ? " is-error" : ""}`}
          role={isError ? "alert" : "status"}
        >
          {message}
        </p>
      )}
    </div>
  );
}
