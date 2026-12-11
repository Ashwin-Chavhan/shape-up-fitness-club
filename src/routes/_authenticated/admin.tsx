import { createFileRoute, Link as RLink, Outlet, useNavigate, useLocation } from "@tanstack/react-router";
const Link = RLink as unknown as (props: { to: string; className?: string; children?: React.ReactNode }) => React.ReactElement;
import { useEffect } from "react";
import { useIsAdmin, useUser } from "@/lib/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { LayoutDashboard, Dumbbell, Users, CreditCard, Star, Image as Img, HelpCircle, BarChart3, Mail, Settings, Shield, LogOut, Search, LineChart } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Shape Up Fitness Club" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

const nav: { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean }[] = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/admin/programs", label: "Programs", icon: Dumbbell },
  { to: "/admin/trainers", label: "Trainers", icon: Users },
  { to: "/admin/pricing", label: "Pricing", icon: CreditCard },
  { to: "/admin/testimonials", label: "Testimonials", icon: Star },
  { to: "/admin/gallery", label: "Gallery", icon: Img },
  { to: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { to: "/admin/stats", label: "Stats", icon: BarChart3 },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/analytics", label: "Analytics", icon: LineChart },
  { to: "/admin/seo", label: "SEO", icon: Search },
  { to: "/admin/settings", label: "Site Settings", icon: Settings },
  { to: "/admin/users", label: "Users & Roles", icon: Shield },
];

function AdminLayout() {
  const user = useUser();
  const isAdminQ = useIsAdmin();
  const nav2 = useNavigate();
  const loc = useLocation();
  const qc = useQueryClient();

  useEffect(() => {
    if (isAdminQ.isSuccess && !isAdminQ.data) nav2({ to: "/", replace: true });
  }, [isAdminQ.isSuccess, isAdminQ.data, nav2]);

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    nav2({ to: "/auth", replace: true });
  }

  if (isAdminQ.isLoading || !user) {
    return <div className="min-h-screen grid place-items-center bg-background text-sm text-muted-foreground">Loading…</div>;
  }
  if (!isAdminQ.data) {
    return <div className="min-h-screen grid place-items-center bg-background text-sm">Access denied.</div>;
  }

  return (
    <div className="min-h-screen bg-background noise flex">
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-foreground/10 p-6 sticky top-0 h-screen">
        <Link to="/" className="flex items-center gap-2.5 mb-10">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[oklch(0.72_0.20_45)] to-[oklch(0.85_0.18_70)] text-[oklch(0.13_0.012_60)] font-black text-sm">SU</span>
          <span className="font-display text-lg">SHAPE<span className="text-gradient-ember">UP</span></span>
        </Link>
        <nav className="flex-1 space-y-0.5">
          {nav.map((n) => {
            const active = n.exact ? loc.pathname === n.to : loc.pathname.startsWith(n.to);
            const Icon = n.icon;
            return (
              <Link key={n.to} to={n.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? "bg-[var(--ember)]/15 text-[var(--ember-glow)]" : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"}`}>
                <Icon size={16} /> {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-6 pt-6 border-t border-foreground/10 space-y-2">
          <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          <button onClick={signOut} className="w-full flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 glass px-4 py-3 flex items-center justify-between border-b border-foreground/10">
        <Link to="/admin" className="font-display text-lg">SHAPE<span className="text-gradient-ember">UP</span> Admin</Link>
        <button onClick={signOut} className="text-xs text-muted-foreground"><LogOut size={16} /></button>
      </div>

      <main className="flex-1 min-w-0 pt-16 lg:pt-0">
        <div className="lg:hidden overflow-x-auto border-b border-foreground/10 px-4 py-2 flex gap-1">
          {nav.map((n) => {
            const active = n.exact ? loc.pathname === n.to : loc.pathname.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} className={`shrink-0 text-xs px-3 py-1.5 rounded-full ${active ? "bg-[var(--ember)]/15 text-[var(--ember-glow)]" : "text-foreground/70"}`}>{n.label}</Link>
            );
          })}
        </div>
        <div className="p-6 md:p-10 max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
