import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset password — Shape Up Fitness Club" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

const schema = z.object({ email: z.string().trim().email("Enter a valid email").max(255) });

function Page() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({ email });
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
        redirectTo: window.location.origin + "/reset-password",
      });
      if (error) throw error;
      setSent(true);
      toast.success("Check your email for the reset link");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send reset email");
    } finally { setLoading(false); }
  }

  return (
    <main className="min-h-screen grid place-items-center bg-background noise px-6 py-16">
      <div className="w-full max-w-md">
        <Link to="/auth" className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground">← Back to sign in</Link>
        <div className="mt-6 glass rounded-3xl p-8">
          <h1 className="font-display text-4xl">Reset password</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {sent ? "We've sent you a link. Check your inbox and spam folder." : "Enter your admin email and we'll send you a reset link."}
          </p>

          {!sent && (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--ember)]" />
              <button disabled={loading} className="btn-ember w-full justify-center">
                {loading ? "Sending…" : "Send reset link"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
