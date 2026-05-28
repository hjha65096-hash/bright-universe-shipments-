import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/site/Layout";

const WHATSAPP_BASE = "https://wa.me/918459115265";

export const Route = createFileRoute("/support")({
  component: SupportPage,
  head: () => ({
    meta: [
      { title: "Support & Contact — Bright Universe Logistics" },
      { name: "description", content: "Get in touch with Bright Universe Logistics. Contact us directly via WhatsApp for quotes, shipping enquiries and support." },
    ],
  }),
});

function SupportPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello Bright Universe Logistics,%0A%0AName: ${encodeURIComponent(form.name)}%0AEmail: ${encodeURIComponent(form.email)}%0APhone: ${encodeURIComponent(form.phone)}%0ACompany: ${encodeURIComponent(form.company)}%0A%0AMessage: ${encodeURIComponent(form.message || "I want to know more about your services.")}`;
    window.open(`${WHATSAPP_BASE}?text=${text}`, "_blank");
  };

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <SiteLayout>
      <section className="bg-navy py-24 text-white">
        <div className="container-px mx-auto max-w-7xl">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-accent">Support</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold md:text-6xl">Let's move your cargo together.</h1>
          <p className="mt-5 max-w-2xl text-base text-white/80 md:text-lg">Reach out for quotes, shipment tracking, or general enquiries. Our team is online 24/7.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-5">
          {/* INFO */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-navy md:text-3xl">Contact information</h2>
            <p className="mt-3 text-muted-foreground">Pick the channel that works best — we respond fast.</p>

            <div className="mt-8 space-y-5">
              {[
                { icon: Phone, label: "Phone", value: "+91 84591 15265 / +91 73031 77465" },
                { icon: Mail, label: "Email", value: "info@brightuniverse.in / info.brightuniverse@gmail.com" },
                { icon: MapPin, label: "Head Office", value: "Plot No. 148, S/F Bagdola Exn. Dwarka Sec 8, New Delhi 110077 · Worldwide Operations" },
                { icon: Clock, label: "Operating Hours", value: "24 / 7 · 365 days" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-orange-accent/10 text-orange-accent">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</p>
                    <p className="mt-1 text-sm font-medium text-navy">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`${WHATSAPP_BASE}?text=Hello%20Bright%20Universe%20Logistics,%20I%20want%20to%20know%20more%20about%20your%20services.`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-orange-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" /> Quick chat on WhatsApp
            </a>
          </div>

          {/* FORM */}
          <div className="lg:col-span-3">
            <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-8 shadow-sm md:p-10">
              <h2 className="text-2xl font-bold text-navy">Send us a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">Submitting opens WhatsApp with your details — no account needed.</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" required value={form.name} onChange={update("name")} placeholder="Jane Doe" />
                <Field label="Email" type="email" required value={form.email} onChange={update("email")} placeholder="jane@company.com" />
                <Field label="Phone" type="tel" value={form.phone} onChange={update("phone")} placeholder="+1 555 0123" />
                <Field label="Company" value={form.company} onChange={update("company")} placeholder="Acme Inc." />
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={5}
                  placeholder="Tell us about your shipment, route or requirements…"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20"
                />
              </div>

              <button type="submit" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-deep sm:w-auto">
                <MessageCircle className="h-4 w-4" /> Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label, required, ...props
}: { label: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}{required && <span className="text-orange-accent"> *</span>}
      </label>
      <input
        required={required}
        {...props}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20"
      />
    </div>
  );
}
