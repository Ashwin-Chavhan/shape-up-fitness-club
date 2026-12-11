import { useState } from "react";
import { useReveal } from "@/lib/use-reveal";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { publicSettingsQ } from "@/lib/queries";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(4000),
});

export function Contact() {
  const ref = useReveal<HTMLElement>();
  const { data: s } = useQuery(publicSettingsQ());
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Please check the form"); return; }
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name, email: parsed.data.email,
      phone: parsed.data.phone || null, subject: parsed.data.subject || null,
      message: parsed.data.message,
    });
    setSending(false);
    if (error) { toast.error(error.message); return; }
    setSent(true); toast.success("Message sent — we'll be in touch."); e.currentTarget.reset();
  }

  const info = [
    { icon: MapPin, label: "Visit", v: s?.address ?? "Orion Tower, Baner Road, Pune 411045" },
    { icon: Phone, label: "Call", v: s?.phone ?? "+91 98220 45678" },
    { icon: Mail, label: "Email", v: s?.email ?? "hello@shapeupfitness.in" },
    { icon: Clock, label: "Hours", v: s?.hours ?? "Mon–Sat 5:00 AM – 11:00 PM" },
  ];

  return (
    <section ref={ref} id="contact" className="relative py-28 md:py-36 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="reveal-y eyebrow">Get in touch</p>
          <h2 className="reveal-y mt-4 display-lg">Let's start the <span className="text-gradient-ember">conversation.</span></h2>
          <p className="reveal-y mt-6 text-muted-foreground leading-relaxed max-w-md">Tell us about your goals — a coach will reach out within 24 hours.</p>
          <ul className="reveal-y mt-12 space-y-5">
            {info.map(({ icon: Icon, label, v }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="grid place-items-center h-11 w-11 rounded-full bg-[var(--ember)]/10 text-[var(--ember-glow)] shrink-0"><Icon size={18} /></span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
                  <p className="mt-1 font-medium whitespace-pre-wrap">{v}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form className="reveal-y glass rounded-[2rem] p-8 md:p-10" onSubmit={onSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Full name" type="text" name="name" required />
              <Field label="Email" type="email" name="email" required />
              <Field label="Phone" type="tel" name="phone" />
              <Field label="Subject" type="text" name="subject" />
            </div>
            <label className="block mt-5">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Message</span>
              <textarea rows={4} name="message" required className="mt-3 w-full bg-transparent border border-border rounded-xl px-4 py-3 focus:border-[var(--ember)] outline-none transition resize-none" />
            </label>
            <div className="mt-8 flex flex-wrap items-center gap-4 justify-between">
              <p className="text-xs text-muted-foreground">By submitting you agree to our privacy policy.</p>
              <button type="submit" disabled={sending} className="btn-ember">
                {sending ? "Sending…" : sent ? "Sent — see you soon" : "Send message"}<Send size={14} />
              </button>
            </div>
          </form>

          {s?.map_embed_url && (
            <div className="reveal-y mt-6 rounded-[2rem] overflow-hidden border border-border h-[320px]">
              <iframe title="Location" src={s.map_embed_url} className="h-full w-full grayscale contrast-110 brightness-75 hover:grayscale-0 transition-all duration-700" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <input {...props} className="mt-3 w-full bg-transparent border border-border rounded-xl px-4 py-3 focus:border-[var(--ember)] outline-none transition" />
    </label>
  );
}
