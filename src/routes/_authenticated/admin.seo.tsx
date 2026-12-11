import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/seo")({ component: Page });

const fields: { name: string; label: string; type?: "textarea"; help?: string; placeholder?: string }[] = [
  { name: "meta_title", label: "Meta title", placeholder: "Shape Up Fitness Club — Premium Gym", help: "Recommended under 60 characters." },
  { name: "meta_description", label: "Meta description", type: "textarea", help: "Recommended under 160 characters." },
  { name: "meta_keywords", label: "Meta keywords", placeholder: "gym, fitness, personal training" },
  { name: "canonical_url", label: "Canonical URL", placeholder: "https://shapeup.com" },
  { name: "og_title", label: "Open Graph title" },
  { name: "og_description", label: "Open Graph description", type: "textarea" },
  { name: "og_image", label: "Open Graph image URL", placeholder: "https://…/og.jpg" },
  { name: "twitter_handle", label: "Twitter handle", placeholder: "@shapeup" },
  { name: "google_analytics_id", label: "Google Analytics ID", placeholder: "G-XXXXXXXXXX" },
  { name: "google_site_verification", label: "Google site verification token" },
  { name: "robots", label: "Robots directive", placeholder: "index, follow" },
  { name: "sitemap_url", label: "Sitemap URL", placeholder: "https://shapeup.com/sitemap.xml" },
];

function Page() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin", "seo_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("seo_settings").select("*").eq("id", 1).maybeSingle();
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
      const { error } = await supabase.from("seo_settings").upsert(payload);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      toast.success("SEO settings saved");
      qc.invalidateQueries({ queryKey: ["admin", "seo_settings"] });
      qc.invalidateQueries({ queryKey: ["public", "seo"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl">SEO Settings</h1>
      <p className="text-sm text-muted-foreground mt-1">Metadata, social sharing and analytics for the public site.</p>

      <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="mt-8 space-y-4 max-w-2xl">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-1.5">{f.label}</label>
            {f.type === "textarea" ? (
              <textarea rows={3} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                placeholder={f.placeholder}
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--ember)]" />
            ) : (
              <input value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                placeholder={f.placeholder}
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--ember)]" />
            )}
            {f.help && <p className="mt-1 text-xs text-muted-foreground">{f.help}</p>}
          </div>
        ))}
        <div className="pt-2">
          <button disabled={save.isPending} className="btn-ember">{save.isPending ? "Saving…" : "Save SEO settings"}</button>
        </div>
      </form>
    </div>
  );
}
