import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Mail, Users, CreditCard, Dumbbell } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: Overview,
});

function Overview() {
  const stats = useQuery({
    queryKey: ["admin", "overview"],
    queryFn: async () => {
      const [msg, prog, train, pric] = await Promise.all([
        supabase.from("contact_messages").select("id,status", { count: "exact", head: false }),
        supabase.from("programs").select("id", { count: "exact", head: true }),
        supabase.from("trainers").select("id", { count: "exact", head: true }),
        supabase.from("pricing_plans").select("id", { count: "exact", head: true }),
      ]);
      return {
        totalMessages: msg.count ?? 0,
        newMessages: (msg.data ?? []).filter((m: { status: string }) => m.status === "new").length,
        programs: prog.count ?? 0,
        trainers: train.count ?? 0,
        plans: pric.count ?? 0,
      };
    },
  });

  const recent = useQuery({
    queryKey: ["admin", "recent-messages"],
    queryFn: async () => {
      const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(5);
      if (error) throw new Error(error.message);
      return data ?? [];
    },
  });

  const cards = [
    { label: "New messages", value: stats.data?.newMessages ?? "—", icon: Mail },
    { label: "Programs", value: stats.data?.programs ?? "—", icon: Dumbbell },
    { label: "Trainers", value: stats.data?.trainers ?? "—", icon: Users },
    { label: "Pricing plans", value: stats.data?.plans ?? "—", icon: CreditCard },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl">Overview</h1>
      <p className="text-sm text-muted-foreground mt-1">A snapshot of your club.</p>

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
            </div>
          );
        })}
      </div>

      <div className="mt-10">
        <h2 className="font-display text-2xl mb-4">Recent messages</h2>
        <div className="glass rounded-2xl divide-y divide-foreground/5">
          {recent.data?.length === 0 && <p className="p-6 text-sm text-muted-foreground">No messages yet.</p>}
          {recent.data?.map((m) => (
            <div key={m.id} className="p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium">{m.name} <span className="text-muted-foreground font-normal">· {m.email}</span></p>
                <span className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleDateString()}</span>
              </div>
              <p className="mt-2 text-sm text-foreground/80 line-clamp-2">{m.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
