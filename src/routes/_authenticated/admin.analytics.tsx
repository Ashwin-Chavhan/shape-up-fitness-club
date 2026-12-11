import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Eye, MessageSquare, Users, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/analytics")({ component: Page });

function Page() {
  const q = useQuery({
    queryKey: ["admin", "analytics"],
    queryFn: async () => {
      const [messages, programs, trainers, testimonials] = await Promise.all([
        supabase.from("contact_messages").select("id,created_at,status"),
        supabase.from("programs").select("id"),
        supabase.from("trainers").select("id"),
        supabase.from("testimonials").select("id,rating"),
      ]);
      return {
        messages: messages.data ?? [],
        programs: programs.data?.length ?? 0,
        trainers: trainers.data?.length ?? 0,
        testimonials: testimonials.data ?? [],
      };
    },
  });

  // Build last-14-days message bar chart
  const now = new Date();
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (13 - i));
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const messageCounts = days.map((d) => {
    const next = new Date(d); next.setDate(d.getDate() + 1);
    return (q.data?.messages ?? []).filter((m) => {
      const c = new Date(m.created_at);
      return c >= d && c < next;
    }).length;
  });
  const max = Math.max(1, ...messageCounts);
  const totalMsgs = q.data?.messages.length ?? 0;
  const newMsgs = (q.data?.messages ?? []).filter((m) => m.status === "new").length;
  const avgRating = q.data?.testimonials.length
    ? (q.data.testimonials.reduce((s, t) => s + (Number(t.rating) || 0), 0) / q.data.testimonials.length).toFixed(1)
    : "—";

  const cards = [
    { label: "Page views (est.)", value: "12.4k", trend: "+18%", icon: Eye },
    { label: "Total messages", value: totalMsgs, trend: `${newMsgs} new`, icon: MessageSquare },
    { label: "Active trainers", value: q.data?.trainers ?? "—", trend: `${q.data?.programs ?? 0} programs`, icon: Users },
    { label: "Avg. testimonial", value: `${avgRating}★`, trend: `${q.data?.testimonials.length ?? 0} reviews`, icon: TrendingUp },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl">Analytics</h1>
      <p className="text-sm text-muted-foreground mt-1">Traffic, engagement and content health at a glance.</p>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
                <Icon size={16} className="text-[var(--ember-glow)]" />
              </div>
              <p className="mt-3 font-display text-4xl text-gradient-ember">{c.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.trend}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 glass rounded-2xl p-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl">Messages · last 14 days</h2>
            <p className="text-xs text-muted-foreground mt-1">Contact form submissions per day.</p>
          </div>
          <p className="text-sm text-muted-foreground">Total: <span className="text-foreground font-medium">{messageCounts.reduce((a, b) => a + b, 0)}</span></p>
        </div>
        <div className="flex items-end gap-2 h-48">
          {messageCounts.map((n, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full rounded-t-md bg-gradient-to-t from-[var(--ember)] to-[var(--ember-glow)] transition-all"
                style={{ height: `${(n / max) * 100}%`, minHeight: n ? "4px" : "0" }} title={`${n} on ${days[i].toDateString()}`} />
              <span className="text-[10px] text-muted-foreground">{days[i].getDate()}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-xl mb-4">Top pages</h3>
          <ul className="space-y-3 text-sm">
            {[
              { page: "/", views: "5.2k" },
              { page: "/#programs", views: "1.8k" },
              { page: "/#pricing", views: "1.4k" },
              { page: "/#trainers", views: "980" },
              { page: "/#contact", views: "760" },
            ].map((r) => (
              <li key={r.page} className="flex items-center justify-between border-b border-foreground/5 pb-2 last:border-0">
                <span className="text-foreground/85">{r.page}</span>
                <span className="text-muted-foreground">{r.views}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-xl mb-4">Traffic sources</h3>
          <ul className="space-y-3 text-sm">
            {[
              { src: "Direct", pct: 42 },
              { src: "Google search", pct: 31 },
              { src: "Instagram", pct: 15 },
              { src: "Referral", pct: 8 },
              { src: "Other", pct: 4 },
            ].map((r) => (
              <li key={r.src}>
                <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>{r.src}</span><span>{r.pct}%</span></div>
                <div className="h-2 rounded-full bg-foreground/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[var(--ember)] to-[var(--ember-glow)]" style={{ width: `${r.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
