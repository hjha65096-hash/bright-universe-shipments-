import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Ship } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/support", label: "Support" },
];

const WHATSAPP = "https://wa.me/918459115265?text=Hello%20Bright%20Universe%20Logistics,%20I%20want%20to%20know%20more%20about%20your%20services.";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "glass shadow-sm" : "bg-transparent"}`}>
      <nav className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-2 text-navy">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-navy text-white">
            <Ship className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold tracking-tight md:text-lg">
            Bright Universe <span className="text-orange-accent">Logistics</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = location.pathname === l.to;
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`text-sm font-medium transition-colors hover:text-orange-accent ${active ? "text-orange-accent" : "text-navy"}`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-orange-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
          >
            Get Quote
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="rounded-md p-2 text-navy md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-border md:hidden">
          <div className="container-px mx-auto flex max-w-7xl flex-col gap-2 py-4">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="rounded-md px-3 py-2 text-base font-medium text-navy hover:bg-secondary">
                {l.label}
              </Link>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-orange-accent px-5 py-3 text-sm font-semibold text-white"
            >
              Get Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
