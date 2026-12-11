import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set new password — Shape Up Fitness Club" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  const nav = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Supabase parses the recovery token from the URL hash automatically
    // and fires PASSWORD_RECOVERY. If a session already exists (user landed
    // via the email link), let them set a new password.
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => { if (data.session) setReady(true); });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) { toast.error("Password must be at least 8 characters"); return; }
    if (password !== confirm) { toast.error("Passwords don't match"); return; }
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success("Password updated. Please sign in.");
      await supabase.auth.signOut();
      nav({ to: "/auth", replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally { setLoading(false); }
  }

  return (
    <main className="min-h-screen grid place-items-center bg-background noise px-6 py-16">
      <div className="w-full max-w-md">
        <Link to="/auth" className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground">← Back to sign in</Link>
        <div className="mt-6 glass rounded-3xl p-8">
          <h1 className="font-display text-4xl">New password</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {ready ? "Choose a strong password of at least 8 characters." : "Verifying reset link…"}
          </p>

          {ready && (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password"
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--ember)]" />
              <input required type="password" minLength={8} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm password"
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--ember)]" />
              <button disabled={loading} className="btn-ember w-full justify-center">
                {loading ? "Saving…" : "Update password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
