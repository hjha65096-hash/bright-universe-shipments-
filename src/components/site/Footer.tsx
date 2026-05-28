import { Link } from "@tanstack/react-router";
import { Ship, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="container-px mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-orange-accent">
              <Ship className="h-5 w-5" />
            </span>
            <span className="text-base font-semibold">Bright Universe Logistics</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            International freight forwarding and end-to-end supply chain solutions trusted by businesses across 35+ countries.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-orange-accent">Home</Link></li>
            <li><Link to="/about" className="hover:text-orange-accent">About Us</Link></li>
            <li><Link to="/services" className="hover:text-orange-accent">Services</Link></li>
            <li><Link to="/support" className="hover:text-orange-accent">Support</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-orange-accent" /> +91 84591 15265</li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-orange-accent" /> info@brightuniverse.in & info.brightuniverse@gmail.com</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-orange-accent" /> Plot No. 148, S/F Bagdola Exn. Dwarka Sec 8, New Delhi 110077, India · Worldwide Operations</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Follow</h4>
          <div className="flex gap-3">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-orange-accent">
                <Icon className="h-4 w-4 text-white" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} Bright Universe Logistics. All rights reserved.</p>
          <p>Built for global freight, powered by precision.</p>
        </div>
      </div>
    </footer>
  );
}
