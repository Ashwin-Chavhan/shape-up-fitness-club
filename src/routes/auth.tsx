import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useSession } from "@/lib/use-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Sign In — Shape Up Fitness Club" },
      { name: "description", content: "Admin access for Shape Up Fitness Club." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const session = useSession();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) nav({ to: "/admin", replace: true });
  }, [session, nav]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Signed in");
      } else {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { data: { full_name: name }, emailRedirectTo: window.location.origin + "/admin" },
        });
        if (error) throw error;
        toast.success("Account created");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Auth failed");
    } finally { setLoading(false); }
  }

  async function google() {
    setLoading(true);
    try {
      const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/admin" });
      if (r.error) throw r.error;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Google sign-in failed");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen grid place-items-center bg-background noise px-6 py-16">
      <div className="w-full max-w-md">
        <Link to="/" className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground">← Back to site</Link>
        <div className="mt-6 glass rounded-3xl p-8">
          <h1 className="font-display text-4xl">{mode === "in" ? "Admin Sign In" : "Create Admin"}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "in" ? "Access the Shape Up dashboard." : "The first account becomes owner."}
          </p>

          <button onClick={google} disabled={loading} className="btn-ghost mt-6 w-full justify-center">
            Continue with Google
          </button>
          <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
            <div className="h-px flex-1 bg-foreground/10" /> or <div className="h-px flex-1 bg-foreground/10" />
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "up" && (
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name"
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--ember)]" />
            )}
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"
              className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--ember)]" />
            <input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"
              className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--ember)]" />
            <button disabled={loading} className="btn-ember w-full justify-center">
              {loading ? "..." : mode === "in" ? "Sign in" : "Create account"}
            </button>
          </form>

          <button onClick={() => setMode(mode === "in" ? "up" : "in")}
            className="mt-6 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
            {mode === "in" ? "Need an account? Sign up" : "Have an account? Sign in"}
          </button>
          {mode === "in" && (
            <Link to="/forgot-password" className="mt-3 block text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
              Forgot your password?
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
