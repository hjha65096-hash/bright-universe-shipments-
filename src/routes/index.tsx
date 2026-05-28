import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Plane, Ship, PackageCheck, FileCheck2, Warehouse, Boxes, Truck, Workflow, Send,
  Zap, Globe, ShieldCheck, Headphones, MessageCircle, ArrowRight, Quote, Plus, Minus,
} from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ServiceCard } from "@/components/site/ServiceCard";
import { Counter } from "@/components/site/Counter";
import heroShip from "@/assets/hero-ship.jpg";
import aboutWarehouse from "@/assets/about-warehouse.jpg";
import worldMap from "@/assets/world-map.jpg";

const WHATSAPP =
  "https://wa.me/918459115265?text=Hello%20Bright%20Universe%20Logistics,%20I%20want%20to%20know%20more%20about%20your%20services.";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Bright Universe Logistics — Global Freight & Shipping" },
      { name: "description", content: "Reliable freight forwarding, customs clearance, warehousing and worldwide logistics across 35+ countries." },
    ],
  }),
});

const services = [
  { icon: Plane, title: "Air Freight", description: "Fast, time-critical air cargo with global airline partnerships." },
  { icon: Ship, title: "Sea Freight", description: "FCL and LCL ocean shipping to every major port worldwide." },
  { icon: PackageCheck, title: "Import & Export", description: "End-to-end import-export services with full documentation." },
  { icon: FileCheck2, title: "Customs Clearance", description: "Licensed brokers handling duties, taxes and compliance." },
  { icon: Warehouse, title: "Warehousing", description: "Bonded and standard warehousing with real-time inventory." },
  { icon: Boxes, title: "Cargo Handling", description: "Specialised handling for fragile, oversized and hazardous goods." },
  { icon: Truck, title: "Door-to-Door Delivery", description: "Seamless last-mile delivery across continents and cities." },
  { icon: Workflow, title: "Supply Chain Solutions", description: "Integrated planning, procurement and distribution." },
  { icon: Send, title: "International Courier", description: "Express parcel and document services to 200+ destinations." },
];

const whyUs = [
  { icon: Zap, title: "Fast Delivery", desc: "Optimized routes and prioritized handling for speed." },
  { icon: Globe, title: "Worldwide Coverage", desc: "Operating in 35+ countries with trusted local partners." },
  { icon: ShieldCheck, title: "Secure Shipping", desc: "Insured cargo with full tracking and tamper-proof handling." },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock operations and dedicated account managers." },
];

const testimonials = [
  { name: "Aisha Khan", role: "Operations Head, Nexora Exports", text: "Their customs team navigated complex paperwork flawlessly — our shipments cleared faster than ever." },
  { name: "Marcus Lee", role: "Founder, Pacific Trade Co.", text: "Bright Universe became our reliable shipping partner across Asia. Transparent pricing and proactive updates." },
  { name: "Elena Russo", role: "Supply Chain Manager, Verdant Goods", text: "From warehousing to door-to-door delivery, the entire pipeline runs like clockwork. Highly recommended." },
];

const faqs = [
  { q: "How fast can you arrange an international shipment?", a: "For standard air freight we can book within 24 hours. Sea freight bookings typically take 2–4 business days depending on the route." },
  { q: "Do you handle customs documentation?", a: "Yes. Our licensed customs brokers manage all import/export paperwork, duty calculations and regulatory compliance." },
  { q: "Can I track my cargo in real time?", a: "Every shipment gets a tracking reference with milestone updates from pickup to final delivery." },
  { q: "Which countries do you serve?", a: "We operate across 35+ countries with trusted partners in 200+ destinations worldwide." },
  { q: "Do you offer cargo insurance?", a: "Yes, we provide comprehensive all-risk cargo insurance options for all freight modes." },
];

const stats = [
  { value: 1200, suffix: "+", label: "Shipments Delivered" },
  { value: 35, suffix: "+", label: "Countries Served" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
  { value: 24, suffix: "/7", label: "Operations" },
];

function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate min-h-[92vh] overflow-hidden">
        <img
          src={heroShip}
          alt="Container cargo ship at sea"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-deep/90 via-navy/70 to-navy-deep/80" />
        <div className="container-px mx-auto flex min-h-[92vh] max-w-7xl items-center py-24">
          <div className="max-w-3xl text-white">
            <motion.span
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-accent"
            >
              Trusted in 35+ countries
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl"
            >
              Global Logistics & <span className="text-orange-accent">International Shipping</span> Solutions
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base text-white/80 md:text-lg"
            >
              Reliable freight forwarding, import-export services, customs clearance, and worldwide logistics management — engineered for businesses that move the world.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md bg-orange-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-accent/30 transition hover:brightness-110">
                Explore Services <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
                <MessageCircle className="h-4 w-4" /> Contact on WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-block rounded-full bg-orange-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-accent">About us</span>
            <h2 className="mt-4 text-3xl font-bold text-navy md:text-4xl lg:text-5xl">A logistics partner built for international scale</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Bright Universe Logistics delivers end-to-end freight forwarding, customs brokerage and supply chain expertise. With decades of combined experience across air, ocean and ground freight, we move cargo through 35+ countries with precision, transparency and care.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["IATA-certified handling", "Bonded warehousing", "Real-time tracking", "Dedicated account team"].map((i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-navy">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-orange-accent/15 text-orange-accent">✓</span>
                  {i}
                </li>
              ))}
            </ul>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-orange-accent hover:gap-3 transition-all">
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <img src={aboutWarehouse} alt="Modern logistics warehouse" width={1280} height={960} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-navy p-6 text-white shadow-xl sm:block">
              <p className="text-3xl font-bold text-orange-accent">15+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-white/70">Years of expertise</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeader eyebrow="What we do" title="Comprehensive logistics services" description="Every link in your supply chain, handled by specialists." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.title} {...s} />)}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeader eyebrow="Why choose us" title="Engineered for trust and speed" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-navy text-orange-accent">
                  <w.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-navy">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-navy py-20 text-white">
        <div className="container-px mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-5xl font-bold text-orange-accent md:text-6xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm uppercase tracking-wider text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GLOBAL BANNER */}
      <section className="relative isolate overflow-hidden py-28">
        <img src={worldMap} alt="World map shipping routes" width={1920} height={900} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/80" />
        <div className="container-px mx-auto max-w-4xl text-center text-white">
          <h2 className="text-3xl font-bold md:text-5xl">Move your cargo anywhere on the planet</h2>
          <p className="mt-5 text-base text-white/80 md:text-lg">From Mumbai to Manhattan, Shanghai to Santiago — we connect your business to global markets with one trusted partner.</p>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-md bg-orange-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110">
            Request a Free Quote <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeader eyebrow="Testimonials" title="Trusted by businesses worldwide" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm"
              >
                <Quote className="h-8 w-8 text-orange-accent/30" />
                <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.text}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-navy text-sm font-semibold text-white">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="container-px mx-auto max-w-3xl">
          <SectionHeader eyebrow="FAQ" title="Questions, answered" />
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-navy md:text-base">{f.q}</span>
                    {open ? <Minus className="h-5 w-5 text-orange-accent" /> : <Plus className="h-5 w-5 text-orange-accent" />}
                  </button>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      className="px-5 pb-4 text-sm text-muted-foreground"
                    >
                      {f.a}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
