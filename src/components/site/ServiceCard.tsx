import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-orange-accent/0 transition-colors group-hover:bg-orange-accent/10" />
      <div className="relative">
        <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-navy text-white transition-colors group-hover:bg-orange-accent">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-navy">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-orange-accent opacity-0 transition-opacity group-hover:opacity-100">
          Learn more <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>
    </motion.div>
  );
}
