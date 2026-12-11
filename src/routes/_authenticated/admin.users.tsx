import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { useUser } from "@/lib/use-auth";

export const Route = createFileRoute("/_authenticated/admin/users")({ component: Page });

function Page() {
  const qc = useQueryClient();
  const me = useUser();
  const q = useQuery({
    queryKey: ["admin", "user_roles_full"],
    queryFn: async () => {
      const { data: roles, error } = await supabase.from("user_roles").select("id,user_id,role,created_at").order("created_at");
      if (error) throw new Error(error.message);
      const ids = Array.from(new Set((roles ?? []).map((r) => r.user_id)));
      const { data: profiles } = ids.length
        ? await supabase.from("profiles").select("id,email,full_name").in("id", ids)
        : { data: [] as { id: string; email: string | null; full_name: string | null }[] };
      const map = new Map((profiles ?? []).map((p) => [p.id, p]));
      return (roles ?? []).map((r) => ({ ...r, profile: map.get(r.user_id) }));
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("user_roles").delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin", "user_roles_full"] }); toast.success("Role revoked"); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl">Users & Roles</h1>
      <p className="text-sm text-muted-foreground mt-1">Anyone who signs up gets a profile. Grant admin here to give dashboard access.</p>

      <div className="mt-4 text-xs text-muted-foreground">
        Tip: to add a new admin, have them sign up at <code>/auth</code>, then paste their user ID below.
      </div>

      <GrantForm />

      <div className="mt-8 glass rounded-2xl divide-y divide-foreground/5">
        {q.data?.length === 0 && <p className="p-6 text-sm text-muted-foreground">No roles yet.</p>}
        {q.data?.map((r) => (
          <div key={r.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm">{r.profile?.full_name ?? r.profile?.email ?? r.user_id}</p>
              <p className="text-xs text-muted-foreground">{r.profile?.email} · {r.role}</p>
            </div>
            {r.user_id !== me?.id && (
              <button onClick={() => confirm("Revoke role?") && del.mutate(r.id)} className="p-2 rounded hover:bg-foreground/10 text-red-400"><Trash2 size={14} /></button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function GrantForm() {
  const qc = useQueryClient();
  const grant = useMutation({
    mutationFn: async ({ user_id, role }: { user_id: string; role: "admin" | "editor" }) => {
      const { error } = await supabase.from("user_roles").insert({ user_id, role });
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin", "user_roles_full"] }); toast.success("Role granted"); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      grant.mutate({ user_id: String(fd.get("uid")), role: String(fd.get("role")) as "admin" | "editor" });
      e.currentTarget.reset();
    }} className="mt-4 flex flex-wrap gap-2">
      <input name="uid" placeholder="User ID (UUID)" required className="flex-1 min-w-64 bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm" />
      <select name="role" className="bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm">
        <option value="admin">admin</option>
        <option value="editor">editor</option>
      </select>
      <button className="btn-ember">Grant</button>
    </form>
  );
}
