import { motion } from "framer-motion";
import {
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../../../assets/5335070769094007126.jpg";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Movies", to: "/movies" },
  { label: "Cinemas", to: "/cinemas" },
  { label: "My Tickets", to: "/tickets" },
  { label: "Favorites", to: "/favorites" },
];

const supportLinks = [
  { label: "Help Center", to: "#" },
  { label: "Privacy Policy", to: "#" },
  { label: "Terms of Service", to: "#" },
  { label: "Cookie Policy", to: "#" },
  { label: "Contact Us", to: "#" },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
];

export const Footer = () => {
  return (
    <footer className="relative mt-8 border-t border-white/6 bg-[#09090B]">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#800517]/40 to-transparent" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 shadow-[0_0_16px_rgba(128,5,23,0.25)]">
                <img src={logo} alt="CinePulse" className="w-full h-full object-cover" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Cine<span className="text-[#800517]">Pulse</span>
              </span>
            </Link>

            <p className="text-sm leading-7 text-zinc-500 max-w-[240px]">
              The premium cinema booking platform for film lovers. Discover, book, and enjoy the
              magic of cinema.
            </p>

            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 border border-white/8 text-zinc-400 hover:text-white hover:bg-[#800517]/15 hover:border-[#800517]/30 transition-all duration-200"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#800517]/60 group-hover:bg-[#800517] transition-colors duration-200" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
              Support
            </h4>
            <ul className="space-y-2.5">
              {supportLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#800517]/60 group-hover:bg-[#800517] transition-colors duration-200" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@cinepulse.am"
                  className="flex items-start gap-3 text-sm text-zinc-500 hover:text-white transition-colors duration-200 group"
                >
                  <Mail size={15} className="mt-0.5 flex-shrink-0 text-[#800517] group-hover:text-[#a3162e] transition-colors" />
                  cinepulse@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+37477197838"
                  className="flex items-start gap-3 text-sm text-zinc-500 hover:text-white transition-colors duration-200 group"
                >
                  <Phone size={15} className="mt-0.5 flex-shrink-0 text-[#800517] group-hover:text-[#a3162e] transition-colors" />
                  +374 77 19 78 38
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-zinc-500">
                  <MapPin size={15} className="mt-0.5 flex-shrink-0 text-[#800517]" />
                  Vardanants St, 28<br />Yerevan, Armenia
                </div>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs text-zinc-500 mb-2.5">Stay updated with new releases:</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-white/5 border border-white/8 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517]/40 focus:ring-1 focus:ring-[#800517]/20 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#800517] hover:bg-[#a3162e] text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors duration-200"
                >
                  Go
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} CinePulse. All rights reserved.
          </p>
          <p className="text-xs text-zinc-600 flex items-center gap-1.5">
            Made with{" "}
            <Heart size={11} className="fill-[#800517] text-[#800517]" /> in Armenia
          </p>
          <div className="flex items-center gap-4 text-xs text-zinc-600">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
