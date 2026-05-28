import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Eye, Globe2, Award } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { SectionHeader } from "@/components/site/SectionHeader";
import aboutWarehouse from "@/assets/about-warehouse.jpg";
import seaFreight from "@/assets/sea-freight.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Us — Bright Universe Logistics" },
      { name: "description", content: "Learn about Bright Universe Logistics — our mission, vision, and international logistics expertise spanning 35+ countries." },
    ],
  }),
});

const timeline = [
  { year: "2010", title: "Founded in Delhi", desc: "Started as a regional freight forwarder serving SME exporters." },
  { year: "2014", title: "International expansion", desc: "Opened partner network across Southeast Asia and the Middle East." },
  { year: "2018", title: "Work Across 50 Countries", desc: "We are a fully licensed customs broker handling complex clearances." },
  { year: "2021", title: "Global coverage", desc: "Reached operations in 55+ countries with bonded warehousing facilities." },
  { year: "2025", title: "Digital-first logistics", desc: "Launched real-time tracking and integrated supply chain dashboards." },
];

function AboutPage() {
  return (
    <SiteLayout>
      {/* HEADER */}
      <section className="relative isolate overflow-hidden bg-navy py-28 text-white">
        <img src={seaFreight} alt="" width={1280} height={800} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <div className="container-px mx-auto max-w-7xl">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-accent">About</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold md:text-6xl">Moving the world, one shipment at a time.</h1>
          <p className="mt-5 max-w-2xl text-base text-white/80 md:text-lg">A trusted international logistics partner combining global reach with hands-on service.</p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-24">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.img
            src={aboutWarehouse}
            alt="Logistics warehouse" width={1280} height={960} loading="lazy"
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
          />
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold text-navy md:text-4xl">Built on expertise, trusted for results</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Bright Universe Logistics is a full-service international freight forwarder with deep expertise across air, ocean, road, and rail. We help importers, exporters and global brands move complex shipments with clarity, reliability and speed.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              From customs clearance to last-mile delivery, our integrated approach ensures your cargo arrives on time, every time — backed by 24/7 operations and dedicated account managers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="bg-secondary py-24">
        <div className="container-px mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", text: "To simplify global trade by delivering seamless, reliable logistics solutions that empower businesses of every size to compete on a world stage." },
            { icon: Eye, title: "Our Vision", text: "To become the most trusted international logistics partner — known for precision, transparency, and uncompromising service quality." },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl border border-border bg-card p-10 shadow-sm">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-orange-accent text-white">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-navy">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeader eyebrow="Our expertise" title="International logistics, done right" />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Globe2, title: "35+ Countries", desc: "Active operations spanning every major trade lane." },
              { icon: Award, title: "Certified Brokers", desc: "Licensed customs and freight specialists." },
              { icon: Target, title: "On-time Delivery", desc: "99% on-time performance across all freight modes." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-border bg-card p-7 text-center shadow-sm">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-navy text-orange-accent">
                  <c.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-navy">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-secondary py-24">
        <div className="container-px mx-auto max-w-4xl">
          <SectionHeader eyebrow="Our journey" title="A decade of moving forward" />
          <div className="relative">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-border md:left-1/2" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="absolute left-4 top-2 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-orange-accent ring-4 ring-secondary md:left-1/2" />
                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                      <span className="text-sm font-bold text-orange-accent">{t.year}</span>
                      <h4 className="mt-1 text-lg font-semibold text-navy">{t.title}</h4>
                      <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
