import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Trash2, Check } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/admin/messages")({ component: Page });

function Page() {
  const qc = useQueryClient();
  const [open, setOpen] = useState<string | null>(null);
  const q = useQuery({
    queryKey: ["admin", "contact_messages"],
    queryFn: async () => {
      const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data ?? [];
    },
  });
  const invalidate = () => qc.invalidateQueries({ queryKey: ["admin", "contact_messages"] });
  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("contact_messages").delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { invalidate(); toast.success("Deleted"); },
  });
  const mark = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("contact_messages").update({ status }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: invalidate,
  });

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl">Messages</h1>
      <p className="text-sm text-muted-foreground mt-1">Inbound enquiries from the contact form.</p>

      <div className="mt-8 space-y-3">
        {q.isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {q.data?.length === 0 && <p className="text-sm text-muted-foreground">No messages yet.</p>}
        {q.data?.map((m) => (
          <div key={m.id} className={`glass rounded-2xl p-5 ${m.status === "new" ? "border border-[var(--ember)]/30" : ""}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium">{m.name} <span className="text-muted-foreground font-normal">· {m.email}</span> {m.phone && <span className="text-muted-foreground font-normal">· {m.phone}</span>}</p>
                {m.subject && <p className="mt-1 text-xs uppercase tracking-widest text-[var(--ember-glow)]">{m.subject}</p>}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString()}</span>
                {m.status === "new" && <button onClick={() => mark.mutate({ id: m.id, status: "read" })} className="p-1.5 rounded hover:bg-foreground/10" title="Mark read"><Check size={14} /></button>}
                <button onClick={() => confirm("Delete?") && del.mutate(m.id)} className="p-1.5 rounded hover:bg-foreground/10 text-red-400"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className={`mt-3 text-sm text-foreground/85 whitespace-pre-wrap ${open === m.id ? "" : "line-clamp-3"}`}>{m.message}</p>
            <button onClick={() => setOpen(open === m.id ? null : m.id)} className="mt-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
              {open === m.id ? "Collapse" : "Expand"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
