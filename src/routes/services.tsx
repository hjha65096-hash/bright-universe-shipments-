import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plane, Ship, FileCheck2, PackageCheck, Warehouse, Workflow, ShieldCheck, Send, ArrowRight, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { SectionHeader } from "@/components/site/SectionHeader";
import airFreight from "@/assets/air-freight.jpg";

const WHATSAPP =
  "https://wa.me/918459115265?text=Hello%20Bright%20Universe%20Logistics,%20I%20want%20to%20know%20more%20about%20your%20services.";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Services — Bright Universe Logistics" },
      { name: "description", content: "Air freight, ocean freight, customs brokerage, warehousing, supply chain management, cargo insurance and international courier services." },
    ],
  }),
});

const services = [
  { icon: Plane, title: "Air Freight", desc: "Fast, reliable air cargo for time-critical shipments worldwide with priority handling and consolidated or charter options." },
  { icon: Ship, title: "Ocean Freight", desc: "FCL and LCL ocean shipping with global port coverage, competitive rates, and end-to-end visibility from origin to destination." },
  { icon: FileCheck2, title: "Customs Brokerage", desc: "Licensed brokers managing duties, tariffs, regulatory compliance and clearance — keeping your cargo moving without delays." },
  { icon: PackageCheck, title: "Import & Export", desc: "Full-service import-export support including documentation, compliance, freight booking and coordinated delivery." },
  { icon: Warehouse, title: "Warehousing", desc: "Bonded and standard warehousing with inventory management, pick-and-pack, and value-added distribution services." },
  { icon: Workflow, title: "Supply Chain Management", desc: "Integrated planning, procurement and distribution — designed and managed by experienced supply chain consultants." },
  { icon: ShieldCheck, title: "Cargo Insurance", desc: "Comprehensive all-risk cargo insurance to protect your shipments at sea, in air and on the ground." },
  { icon: Send, title: "International Courier", desc: "Express parcel and document services delivered to 200+ destinations with full tracking and signature confirmation." },
];

function ServicesPage() {
  return (
    <SiteLayout>
      {/* HEADER */}
      <section className="relative isolate overflow-hidden bg-navy py-28 text-white">
        <img src={airFreight} alt="" width={1280} height={800} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <div className="container-px mx-auto max-w-7xl">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-accent">Services</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold md:text-6xl">Complete logistics solutions, under one roof.</h1>
          <p className="mt-5 max-w-2xl text-base text-white/80 md:text-lg">From air freight to supply chain consulting, our specialists deliver every link in your global operation.</p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeader eyebrow="What we offer" title="Specialist services for every shipment" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-navy text-white transition group-hover:bg-orange-accent">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-orange-accent hover:gap-2 transition-all">
                  Enquire now <ArrowRight className="h-4 w-4" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-20">
        <div className="container-px mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-3xl bg-navy p-10 text-center text-white md:p-16">
          <h2 className="text-3xl font-bold md:text-4xl">Need a custom logistics plan?</h2>
          <p className="max-w-2xl text-white/80">Talk to our specialists and get a tailored quote for your route, cargo and timeline.</p>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-orange-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
