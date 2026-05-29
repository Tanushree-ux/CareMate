import { Outlet, Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Heart,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Shield,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react";
import * as R from "@/constants/routes";
import { useAuth } from "@/context/AuthContext";

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [staffMenuOpen, setStaffMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, dashboardRoute } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { to: R.LANDING, label: "Home", exact: true },
    { to: "/pricing", label: "Pricing" },
    { to: "/about", label: "About Us" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ─── Navbar ─── */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-md border-b border-neutral-100" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-6">
          {/* Brand */}
          <Link
            to={R.LANDING}
            className="flex items-center gap-2.5 flex-shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-md">
              <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
                <rect x="13" y="4" width="6" height="24" rx="2" fill="white" />
                <rect x="4" y="13" width="24" height="6" rx="2" fill="white" />
              </svg>
            </div>
            <span className="text-xl font-black text-primary-700 tracking-tight font-display">
              CareMate
            </span>
          </Link>

          {/* Center nav */}
          <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.exact}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? "text-primary-700 bg-primary-50"
                      : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex-1 md:flex-none" />

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            {isAuthenticated ? (
              <Link
                to={dashboardRoute}
                className="btn btn-primary btn-sm shadow-md"
              >
                My Dashboard <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  to={R.PATIENT_LOGIN}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-neutral-700 border-2 border-neutral-200 hover:border-primary-400 hover:text-primary-700 hover:bg-primary-50 transition-all duration-150"
                >
                  Patient Sign In
                </Link>
                <Link
                  to={R.PATIENT_REGISTER}
                  className="px-5 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 shadow-md hover:shadow-primary-200 hover:shadow-lg transition-all duration-200"
                >
                  Get Started
                </Link>
              </>
            )}

            {/* Staff hamburger */}
            <div className="relative">
              <button
                onClick={() => setStaffMenuOpen((o) => !o)}
                className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-all"
              >
                {staffMenuOpen ? (
                  <X className="w-4 h-4 text-neutral-600" />
                ) : (
                  <Menu className="w-4 h-4 text-neutral-600" />
                )}
              </button>
              {staffMenuOpen && (
                <div className="absolute right-0 top-11 w-56 bg-white rounded-2xl shadow-card-lg border border-neutral-100 py-2 z-50 animate-fade-in">
                  <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest px-4 py-2">
                    Staff Portal
                  </p>
                  <Link
                    to={R.NURSE_LOGIN}
                    onClick={() => setStaffMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-teal-50 hover:text-teal-700 font-medium transition-colors"
                  >
                    <div className="w-6 h-6 rounded-lg bg-teal-100 flex items-center justify-center">
                      <Heart className="w-3 h-3 text-teal-600" />
                    </div>
                    Nurse Sign In
                  </Link>
                  <Link
                    to={R.NURSE_REGISTER}
                    onClick={() => setStaffMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-teal-50 hover:text-teal-700 font-medium transition-colors"
                  >
                    <div className="w-6 h-6 rounded-lg bg-teal-100 flex items-center justify-center">
                      <Heart className="w-3 h-3 text-teal-600" />
                    </div>
                    Nurse Register
                  </Link>
                  <div className="border-t border-neutral-100 my-1" />
                  <Link
                    to={R.ADMIN_LOGIN}
                    onClick={() => setStaffMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 font-medium transition-colors"
                  >
                    <div className="w-6 h-6 rounded-lg bg-neutral-100 flex items-center justify-center">
                      <Shield className="w-3 h-3 text-neutral-500" />
                    </div>
                    Admin Sign In
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl border-2 border-neutral-200"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100 px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={R.NURSE_SEARCH_PUBLIC}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
            >
              Find Nurses
            </Link>
            <div className="border-t border-neutral-100 pt-3 mt-2 space-y-2">
              {isAuthenticated ? (
                <Link
                  to={dashboardRoute}
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-primary w-full justify-center"
                >
                  My Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to={R.PATIENT_LOGIN}
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-secondary w-full justify-center"
                  >
                    Patient Sign In
                  </Link>
                  <Link
                    to={R.PATIENT_REGISTER}
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-primary w-full justify-center"
                  >
                    Get Started Free
                  </Link>
                </>
              )}
              <div className="border-t border-neutral-100 pt-2">
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest px-1 mb-2">
                  Staff
                </p>
                <Link
                  to={R.NURSE_LOGIN}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 px-3 text-sm text-teal-700 font-semibold hover:bg-teal-50 rounded-xl"
                >
                  Nurse Sign In
                </Link>
                <Link
                  to={R.NURSE_REGISTER}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 px-3 text-sm text-teal-700 font-semibold hover:bg-teal-50 rounded-xl"
                >
                  Nurse Register
                </Link>
                <Link
                  to={R.ADMIN_LOGIN}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 px-3 text-sm text-neutral-500 hover:bg-neutral-50 rounded-xl"
                >
                  Admin Sign In
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ─── Footer ─── */}
      <footer className="bg-neutral-900 text-neutral-300">
        {/* Top strip */}
        <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-teal-600 py-10 px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white font-bold text-xl font-display mb-1">
                Ready to get quality home care?
              </p>
              <p className="text-primary-100 text-sm">
                Join 2,000+ families who trust CareMate for home healthcare.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Link
                to={R.PATIENT_REGISTER}
                className="px-6 py-2.5 bg-white text-primary-700 font-bold rounded-xl hover:bg-primary-50 transition-colors text-sm shadow-lg"
              >
                Register as Patient
              </Link>
              <Link
                to={R.NURSE_REGISTER}
                className="px-6 py-2.5 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 border border-white/30 transition-colors text-sm"
              >
                Join as Nurse
              </Link>
            </div>
          </div>
        </div>

        {/* Main footer */}
        <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
                  <rect
                    x="13"
                    y="4"
                    width="6"
                    height="24"
                    rx="2"
                    fill="white"
                  />
                  <rect
                    x="4"
                    y="13"
                    width="24"
                    height="6"
                    rx="2"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="text-xl font-black text-white font-display">
                CareMate
              </span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-5">
              India's trusted platform for home nursing care. Connecting
              verified nurses with families in need.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center hover:bg-primary-600 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-neutral-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Services
            </p>
            <ul className="space-y-2.5">
              {[
                "Post-Hospital Care",
                "Elderly Care",
                "Chronic Illness Care",
                "Mother & Baby Care",
                "ICU Critical Care",
                "Special Needs Care",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to={R.NURSE_SEARCH_PUBLIC}
                    className="text-neutral-400 text-sm hover:text-primary-400 transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Company
            </p>
            <ul className="space-y-2.5">
              {[
                ["Home", R.LANDING],
                ["About Us", "/about"],
                ["Pricing", "/pricing"],
                ["Find Nurses", R.NURSE_SEARCH_PUBLIC],
                ["Patient Register", R.PATIENT_REGISTER],
                ["Nurse Register", R.NURSE_REGISTER],
              ].map(([label, to]) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-neutral-400 text-sm hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Contact
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-neutral-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-primary-400" />
                </div>
                <span className="text-neutral-400 text-sm">
                  Bhubaneswar, Odisha, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-neutral-800 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-3.5 h-3.5 text-primary-400" />
                </div>
                <span className="text-neutral-400 text-sm">
                  +91 98765 43210
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-neutral-800 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-3.5 h-3.5 text-primary-400" />
                </div>
                <span className="text-neutral-400 text-sm">
                  care@caremate.in
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-neutral-800 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                </div>
                <span className="text-neutral-400 text-sm">
                  24/7 Support Available
                </span>
              </li>
            </ul>

            {/* Trust badges */}
            <div className="mt-5 flex gap-2 flex-wrap">
              {["ISO Certified", "HIPAA Compliant", "Verified Nurses"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="text-[10px] font-semibold px-2 py-1 rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-800 py-5 px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-neutral-500 text-xs">
              © {new Date().getFullYear()} CareMate. All rights reserved. Made
              with ❤️ in India.
            </p>
            <div className="flex gap-5">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (p) => (
                  <a
                    key={p}
                    href="#"
                    className="text-neutral-500 text-xs hover:text-neutral-300 transition-colors"
                  >
                    {p}
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
