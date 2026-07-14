import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  ChevronDown,
  Heart,
  Ticket,
  LogOut,
  User,
  Settings,
  Film,
  Home,
  MapPin,
} from "lucide-react";
import logo from "../../../assets/5335070769094007126.jpg";
import { useAuthStore } from "../../../store/store";
 
const navLinks = [
  { label: "Home", to: "/", icon: Home },
  { label: "Movies", to: "/movies", icon: Film },
  { label: "Cinemas", to: "/cinemas", icon: MapPin },
  { label: "My Tickets", to: "/tickets", icon: Ticket },
  { label: "Favorites", to: "/favorites", icon: Heart },
];
 
const buildEkgPath = (beats: number, unit = 300) => {
  let d = "M0 12 ";
  for (let i = 0; i < beats; i++) {
    const o = i * unit;
    d += `L${o + 140} 12 `;
    d += `Q${o + 150} 6 ${o + 160} 12 `;
    d += `L${o + 180} 12 `;
    d += `L${o + 186} 16 `; // Q dip
    d += `L${o + 194} 2 `; // R spike
    d += `L${o + 202} 20 `; // S dip
    d += `L${o + 210} 12 `;
    d += `L${o + 225} 12 `;
    d += `Q${o + 235} 6 ${o + 245} 12 `; 
    d += `L${o + unit} 12 `;
  }
  return d.trim();
};
 
const EKG_BEATS = 4;
const EKG_UNIT = 300;
const EKG_PATH = buildEkgPath(EKG_BEATS, EKG_UNIT);
const EKG_VIEWBOX = `0 0 ${EKG_BEATS * EKG_UNIT} 24`;
 
export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();
 
  const user = useAuthStore((state) => state.user)
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  const notifications = [
    { id: 1, text: "New screening added for Oppenheimer", time: "2m ago", unread: true },
    { id: 2, text: "Your ticket booking is confirmed!", time: "1h ago", unread: true },
    { id: 3, text: "Inception is back in IMAX this weekend", time: "3h ago", unread: false },
  ];
  const logout = useAuthStore((state) => state.logout);
 
  const handleLogout = () => {
    localStorage.removeItem("token");
    logout()
    navigate("/login");
  }
 
  return (
    <>
      <style>{`
        .cp-pulse-track {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 22px;
          overflow: hidden;
          pointer-events: none;
        }
        .cp-ekg-svg {
          width: 100%;
          height: 100%;
          display: block;
        }
        .cp-ekg-base {
          fill: none;
          stroke: rgba(128, 5, 23, 0.3);
          stroke-width: 1.5;
        }
        .cp-ekg-beam {
          fill: none;
          stroke: url(#cp-sweep-grad);
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-linejoin: round;
          filter: drop-shadow(0 0 3px #ff2d4d) drop-shadow(0 0 7px rgba(128, 5, 23, 0.85));
        }
        @media (prefers-reduced-motion: reduce) {
          .cp-ekg-beam { opacity: 0.6; }
        }
      `}</style>
 
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(9, 9, 11, 0.92)"
            : "linear-gradient(to bottom, rgba(9,9,11,0.85) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(24px)" : "blur(0px)",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex items-center justify-between h-[70px]">
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/10 shadow-[0_0_16px_rgba(128,5,23,0.3)]">
                <img src={logo} alt="CinePulse" className="w-full h-full object-cover" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
                Cine<span className="text-[#800517]">Pulse</span>
              </span>
            </Link>
 
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="relative px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/5 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#800517] rounded-full transition-all duration-300 group-hover:w-4" />
                </Link>
              ))}
            </div>
 
 
            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => { setNotifOpen(!notifOpen); setDropdownOpen(false); }}
                  className="relative w-9 h-9 flex items-center justify-center rounded-full text-zinc-400 hover:text-white hover:bg-white/8 border border-transparent hover:border-white/10 transition-all duration-200"
                >
                  <Bell size={17} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#800517] rounded-full border border-[#09090B]" />
                </button>
 
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-12 w-80 bg-[#111827]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/6 flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">Notifications</span>
                        <span className="text-xs text-[#800517] font-medium cursor-pointer hover:underline">Mark all read</span>
                      </div>
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 flex gap-3 hover:bg-white/4 transition-colors cursor-pointer ${n.unread ? "bg-[#800517]/5" : ""}`}
                        >
                          <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.unread ? "bg-[#800517]" : "bg-zinc-700"}`} />
                          <div>
                            <p className="text-xs text-zinc-200 leading-relaxed">{n.text}</p>
                            <p className="text-[10px] text-zinc-500 mt-1">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
 
              <div className="relative">
                <button
                  onClick={() => { setDropdownOpen(!dropdownOpen); setNotifOpen(false); }}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-white/8 border border-transparent hover:border-white/10 transition-all duration-200"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#800517] to-[#5c0410] flex items-center justify-center text-white text-xs font-bold shadow-[0_0_10px_rgba(128,5,23,0.4)]">
                    {user?.email.split("")[0].toUpperCase()}
                    
                  </div>
                  <ChevronDown
                    size={14}
                    className={`text-zinc-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>
 
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-12 w-52 bg-[#111827]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/6">
                        <p className="text-sm font-semibold text-white">My Account</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{user?.email}</p>
                      </div>
                      {[
                        { icon: User, label: "Profile" },
                        { icon: Ticket, label: "My Tickets" },
                        { icon: Heart, label: "Favorites" },
                        { icon: Settings, label: "Settings" },
                      ].map(({ icon: Icon, label }) => (
                        <button
                          key={label}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors text-left"
                        >
                          <Icon size={15} className="text-zinc-500" />
                          {label}
                        </button>
                      ))}
                      <div className="border-t border-white/6 mt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#800517] hover:bg-[#800517]/10 transition-colors text-left"
                        >
                          <LogOut size={15} />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
 
        <div className="cp-pulse-track">
          <svg
            className="cp-ekg-svg"
            viewBox={EKG_VIEWBOX}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="cp-sweep-grad"
                gradientUnits="userSpaceOnUse"
                x1="-400"
                y1="0"
                x2="0"
                y2="0"
              >
                <stop offset="0%" stopColor="transparent" />
                <stop offset="35%" stopColor="transparent" />
                <stop offset="50%" stopColor="#ff2d4d" />
                <stop offset="65%" stopColor="transparent" />
                <stop offset="100%" stopColor="transparent" />
                <animate
                  attributeName="x1"
                  from="-400"
                  to="1200"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="x2"
                  from="0"
                  to="1600"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              </linearGradient>
            </defs>
            <path className="cp-ekg-base" d={EKG_PATH} />
            <path className="cp-ekg-beam" d={EKG_PATH} />
          </svg>
        </div>
      </motion.nav>
 
      {/* Click-away overlay for dropdowns */}
      {(dropdownOpen || notifOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setDropdownOpen(false); setNotifOpen(false); }}
        />
      )}
    </>
  );
};