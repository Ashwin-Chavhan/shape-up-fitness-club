import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/settings")({ component: Page });

const fields: { name: string; label: string; type?: "textarea" | "url" }[] = [
  { name: "club_name", label: "Club name" },
  { name: "tagline", label: "Tagline" },
  { name: "hero_headline", label: "Hero headline" },
  { name: "hero_sub", label: "Hero subtitle", type: "textarea" },
  { name: "address", label: "Address" },
  { name: "phone", label: "Phone" },
  { name: "email", label: "Email" },
  { name: "hours", label: "Hours", type: "textarea" },
  { name: "map_embed_url", label: "Google Maps embed URL", type: "url" },
  { name: "instagram_url", label: "Instagram URL", type: "url" },
  { name: "facebook_url", label: "Facebook URL", type: "url" },
  { name: "twitter_url", label: "Twitter URL", type: "url" },
  { name: "youtube_url", label: "YouTube URL", type: "url" },
];

function Page() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin", "site_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
      if (error) throw new Error(error.message);
      return data;
    },
  });
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    if (q.data) {
      const v: Record<string, string> = {};
      for (const f of fields) v[f.name] = (q.data as Record<string, unknown>)[f.name] as string ?? "";
      setValues(v);
    }
  }, [q.data]);

  const save = useMutation({
    mutationFn: async () => {
      const payload = { id: 1, ...Object.fromEntries(fields.map((f) => [f.name, values[f.name] || null])) };
      const { error } = await supabase.from("site_settings").upsert(payload);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      toast.success("Settings saved");
      qc.invalidateQueries({ queryKey: ["public", "settings"] });
      qc.invalidateQueries({ queryKey: ["admin", "site_settings"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl">Site settings</h1>
      <p className="text-sm text-muted-foreground mt-1">Global content shown across the public site.</p>
      <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="mt-8 space-y-4 max-w-2xl">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-1.5">{f.label}</label>
            {f.type === "textarea" ? (
              <textarea rows={3} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm" />
            ) : (
              <input type={f.type === "url" ? "url" : "text"} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm" />
            )}
          </div>
        ))}
        <button disabled={save.isPending} className="btn-ember">{save.isPending ? "Saving…" : "Save changes"}</button>
      </form>
    </div>
  );
}
