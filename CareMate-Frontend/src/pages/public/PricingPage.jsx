import { Link } from "react-router-dom";
import {
  Check,
  Zap,
  Shield,
  Star,
  ArrowRight,
  ChevronDown,
  Users,
} from "lucide-react";
import { SUBSCRIPTION_PLANS } from "@/constants/subscriptionPlans";
import * as R from "@/constants/routes";
import { useState } from "react";

const PLAN_STYLES = {
  BASIC: {
    gradient: "from-neutral-500 to-neutral-600",
    iconBg: "bg-gradient-to-br from-neutral-400 to-neutral-600",
    badge: "",
    border: "border-neutral-200",
    headerBg: "bg-neutral-50",
    badgeBg: "",
    ring: "",
  },
  STANDARD: {
    gradient: "from-primary-500 to-primary-700",
    iconBg: "bg-gradient-to-br from-primary-400 to-primary-700",
    badge: "",
    border: "border-primary-200",
    headerBg: "bg-primary-50",
    badgeBg: "",
    ring: "",
  },
  PLUS: {
    gradient: "from-teal-500 to-teal-700",
    iconBg: "bg-gradient-to-br from-teal-400 to-teal-700",
    badge: "Most Popular",
    border: "border-teal-400",
    headerBg: "bg-teal-50",
    badgeBg: "bg-gradient-to-r from-teal-500 to-teal-700",
    ring: "ring-2 ring-teal-400 ring-offset-0",
  },
  PREMIUM: {
    gradient: "from-violet-500 to-violet-700",
    iconBg: "bg-gradient-to-br from-violet-400 to-violet-700",
    badge: "Best Value",
    border: "border-violet-400",
    headerBg: "bg-violet-50",
    badgeBg: "bg-gradient-to-r from-violet-500 to-violet-700",
    ring: "ring-2 ring-violet-400 ring-offset-0",
  },
};

const FAQS = [
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, you can cancel at any time. Your benefits continue until the end of the current billing period.",
  },
  {
    q: "Do subscription discounts apply to all bookings?",
    a: "Yes — the discount applies to every booking made while your subscription is active, whether hourly, shift-based, weekly or monthly.",
  },
  {
    q: "What happens if I downgrade my plan?",
    a: "You can switch plans anytime. The new plan takes effect from the next billing cycle.",
  },
  {
    q: "Is there a free trial?",
    a: "The BASIC plan is permanently free with limited access. Upgrade whenever you are ready.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept UPI, credit/debit cards, net banking, and all major payment gateways. Payments are 100% secure.",
  },
];

export default function PricingPage() {
  const [openFAQ, setOpenFAQ] = useState(null);

  return (
    <div className="overflow-hidden">
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-teal-50 py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-mesh opacity-50 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-800 text-xs font-bold px-4 py-2 rounded-full mb-6">
            <Zap className="w-3.5 h-3.5" /> Simple, Transparent Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 mb-5 font-display leading-tight">
            Choose the Right Plan
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-teal-500 bg-clip-text text-transparent">
              for Your Care Needs
            </span>
          </h1>
          <p className="text-lg text-neutral-600 max-w-xl mx-auto">
            Start free, upgrade when you need more. All plans include access to
            verified nurses, instant booking, and care reports.
          </p>
        </div>
      </section>

      {/* ── Plans ───────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const style = PLAN_STYLES[plan.value] || PLAN_STYLES.BASIC;
              const hasBadge = !!style.badge;

              return (
                <div
                  key={plan.value}
                  className={`
                    relative rounded-2xl border-2 ${style.border} ${style.ring}
                    flex flex-col overflow-hidden
                    transition-all duration-200 hover:-translate-y-1 hover:shadow-xl
                    ${hasBadge ? "shadow-lg" : "shadow-sm"}
                  `}
                >
                  {/* ── Top badge ribbon (only for highlighted plans) ── */}
                  {hasBadge && (
                    <div
                      className={`${style.badgeBg} py-2 text-center text-xs font-black text-white tracking-wide`}
                    >
                      {style.badge}
                    </div>
                  )}

                  {/* ── Card header ───────────────────────────────── */}
                  <div className={`${style.headerBg} px-5 pt-5 pb-5 relative`}>
                    {/* Icon — pinned to top-left corner of the header */}
                    <div
                      className={`
                      absolute top-4 left-4
                      w-9 h-9 rounded-xl ${style.iconBg}
                      flex items-center justify-center shadow-md
                    `}
                    >
                      <Shield className="w-4 h-4 text-white" />
                    </div>

                    {/* Plan name + price pushed right of the icon */}
                    <div className="pl-12">
                      <p className="font-black text-neutral-900 text-base font-display leading-tight">
                        {plan.label}
                      </p>
                      <div className="flex items-end gap-1 mt-1.5">
                        <span className="text-3xl font-black text-neutral-900 font-display leading-none">
                          {plan.price === 0 ? "Free" : `₹${plan.price}`}
                        </span>
                        {plan.price > 0 && (
                          <span className="text-neutral-500 text-sm mb-0.5">
                            /mo
                          </span>
                        )}
                      </div>
                      {plan.discountPercent > 0 && (
                        <span
                          className={`
                          inline-block mt-2 text-xs font-bold px-2.5 py-0.5 rounded-full
                          ${
                            plan.value === "PLUS"
                              ? "text-teal-700 bg-teal-100"
                              : plan.value === "PREMIUM"
                                ? "text-violet-700 bg-violet-100"
                                : "text-primary-700 bg-primary-100"
                          }
                        `}
                        >
                          {plan.discountPercent}% off all bookings
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ── Features list ─────────────────────────────── */}
                  <div className="px-5 py-5 flex-1 bg-white">
                    <ul className="space-y-2.5">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check
                            className={`
                            w-4 h-4 flex-shrink-0 mt-0.5
                            ${
                              plan.value === "PLUS"
                                ? "text-teal-500"
                                : plan.value === "PREMIUM"
                                  ? "text-violet-500"
                                  : plan.value === "STANDARD"
                                    ? "text-primary-500"
                                    : "text-neutral-400"
                            }
                          `}
                          />
                          <span className="text-sm text-neutral-700">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* ── CTA button ────────────────────────────────── */}
                  <div className="px-5 pb-5 bg-white">
                    <Link
                      to={R.PATIENT_REGISTER}
                      className={`
                        w-full flex items-center justify-center gap-2
                        py-3 rounded-xl text-sm font-bold
                        transition-all duration-200 active:scale-95
                        ${
                          hasBadge
                            ? `bg-gradient-to-r ${style.gradient} text-white hover:shadow-lg shadow-md`
                            : "bg-white border-2 border-neutral-200 text-neutral-700 hover:border-primary-400 hover:text-primary-700 hover:bg-primary-50"
                        }
                      `}
                    >
                      {plan.price === 0 ? "Get Started Free" : "Start Plan"}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-neutral-500 text-sm mt-8">
            All prices in INR. Subscriptions auto-renew monthly. Cancel anytime
            from your dashboard.
          </p>
        </div>
      </section>

      {/* ── Feature comparison ──────────────────────────────── */}
      <section className="py-16 px-4 bg-neutral-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black text-neutral-900 text-center mb-10 font-display">
            What's Included in Every Plan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "Verified Nurses",
                desc: "All nurses are license-verified and background checked.",
                color: "bg-primary-50 text-primary-600",
              },
              {
                icon: Star,
                title: "Real Reviews",
                desc: "Read genuine patient reviews before booking any nurse.",
                color: "bg-warning-50 text-warning-600",
              },
              {
                icon: Users,
                title: "Care Reports",
                desc: "Detailed post-session reports submitted by the nurse.",
                color: "bg-teal-50 text-teal-600",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="card text-center group hover:shadow-card-md transition-all"
              >
                <div
                  className={`w-12 h-12 ${f.color} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}
                >
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-neutral-900 mb-2 font-display">
                  {f.title}
                </h3>
                <p className="text-sm text-neutral-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-label">Got Questions?</p>
            <h2 className="text-3xl font-black text-neutral-900 font-display">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className={`card cursor-pointer transition-all duration-200 ${openFAQ === i ? "border-primary-200 shadow-card-md" : ""}`}
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold text-neutral-800 text-sm">
                    {faq.q}
                  </p>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 flex-shrink-0 transition-transform duration-200 ${openFAQ === i ? "rotate-180" : ""}`}
                  />
                </div>
                {openFAQ === i && (
                  <p className="text-sm text-neutral-600 mt-3 pt-3 border-t border-neutral-100 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary-600 to-teal-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-3 font-display">
            Ready to Get Started?
          </h2>
          <p className="text-primary-100 mb-8">
            Register free today and book your first nurse within minutes.
          </p>
          <Link
            to={R.PATIENT_REGISTER}
            className="btn bg-white text-primary-700 hover:bg-primary-50 btn-xl font-bold shadow-xl inline-flex"
          >
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
