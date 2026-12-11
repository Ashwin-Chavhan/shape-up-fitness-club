import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const opts = <T>(key: unknown[], fn: () => Promise<T>) =>
  queryOptions({ queryKey: key, queryFn: fn, staleTime: 30_000 });

async function pick<T>(p: PromiseLike<{ data: T | null; error: { message: string } | null }>) {
  const { data, error } = await p;
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as T;
}

// PUBLIC (published) reads
export const publicProgramsQ = () =>
  opts(["public", "programs"], () =>
    pick(supabase.from("programs").select("*").eq("published", true).order("sort_order")));

export const publicTrainersQ = () =>
  opts(["public", "trainers"], () =>
    pick(supabase.from("trainers").select("*").eq("published", true).order("sort_order")));

export const publicPricingQ = () =>
  opts(["public", "pricing"], () =>
    pick(supabase.from("pricing_plans").select("*").eq("published", true).order("sort_order")));

export const publicTestimonialsQ = () =>
  opts(["public", "testimonials"], () =>
    pick(supabase.from("testimonials").select("*").eq("published", true).order("sort_order")));

export const publicGalleryQ = () =>
  opts(["public", "gallery"], () =>
    pick(supabase.from("gallery_images").select("*").eq("published", true).order("sort_order")));

export const publicFaqsQ = () =>
  opts(["public", "faqs"], () =>
    pick(supabase.from("faqs").select("*").eq("published", true).order("sort_order")));

export const publicStatsQ = () =>
  opts(["public", "stats"], () =>
    pick(supabase.from("site_stats").select("*").order("sort_order")));

export const publicSettingsQ = () =>
  opts(["public", "settings"], async () => {
    const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (error) throw new Error(error.message);
    return data;
  });

// ADMIN reads (RLS handles gate — admins see everything, others get nothing)
export const adminListQ = <T extends string>(table: T) =>
  opts(["admin", table], () =>
    pick(supabase.from(table as never).select("*").order("sort_order", { ascending: true, nullsFirst: false }).order("created_at", { ascending: false })));

export const adminMessagesQ = () =>
  opts(["admin", "contact_messages"], () =>
    pick(supabase.from("contact_messages").select("*").order("created_at", { ascending: false })));

export const adminUsersQ = () =>
  opts(["admin", "user_roles"], async () => {
    const { data, error } = await supabase.from("user_roles").select("id,user_id,role,created_at").order("created_at");
    if (error) throw new Error(error.message);
    return data ?? [];
  });
