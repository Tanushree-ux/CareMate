import { Link } from "react-router-dom";
import {
  Heart,
  Shield,
  Users,
  Star,
  Target,
  Eye,
  Award,
  ArrowRight,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import * as R from "@/constants/routes";

const TEAM = [
  {
    name: "Sumanta Jana",
    role: "Developer, Co-founder",
    color: "from-teal-400 to-teal-600",
  },
  {
    name: "Tanushree Paramanik",
    role: "Developer, Co-founder",
    color: "from-violet-400 to-violet-600",
  },
];

const VALUES = [
  {
    icon: Heart,
    title: "Compassion First",
    desc: "Every decision we make is guided by genuine care for patients and families.",
    color: "from-rose-500 to-rose-600",
    bg: "bg-rose-50",
  },
  {
    icon: Shield,
    title: "Safety & Trust",
    desc: "Rigorous verification ensures every nurse on our platform is qualified and trustworthy.",
    color: "from-primary-500 to-primary-700",
    bg: "bg-primary-50",
  },
  {
    icon: Users,
    title: "Community",
    desc: "We build meaningful connections between nurses, patients, and families.",
    color: "from-teal-500 to-teal-700",
    bg: "bg-teal-50",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "We set high standards for care quality and continuously improve based on feedback.",
    color: "from-warning-500 to-warning-600",
    bg: "bg-warning-50",
  },
];

const MILESTONES = [
  {
    year: "Dec 2025",
    title: "CareMate Founded",
    desc: "CareMate was founded in Bhubaneswar with a vision to solve the problem of finding reliable and verified home nurses across India.",
  },
  {
    year: "Jan 2026",
    title: "Planning & Architecture Design",
    desc: "Defined system requirements, designed database schema, and finalized a scalable monolithic architecture for faster initial development.",
  },
  {
    year: "Feb 2026",
    title: "Backend Development",
    desc: "Developed core backend features including authentication, booking system, nurse management, and REST APIs using Spring Boot and PostgreSQL.",
  },
  {
    year: "Mar 2026",
    title: "Frontend Integration",
    desc: "Built and integrated the React frontend with backend APIs, implementing booking flows, dashboards, and user-friendly UI/UX.",
  },
  {
    year: "Apr 2026",
    title: "Monolithic System Completed",
    desc: "Successfully completed the full-stack monolithic application with end-to-end functionality, testing, and deployment readiness.",
  },
  {
    year: "Future",
    title: "Microservices Transition",
    desc: "Planned migration from monolithic architecture to microservices for better scalability, performance, and independent service deployment.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-teal-900 py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-primary-300 mb-4">
            Our Story
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6 font-display leading-tight">
            We Started CareMate Because
            <br />
            <span className="text-teal-300">We Needed It Ourselves</span>
          </h1>
          <p className="text-lg text-primary-200 leading-relaxed max-w-2xl mx-auto">
            CareMate was born in Bhubaneswar, Odisha when our founders struggled
            to find a reliable, verified home nurse for an elderly family
            member. We realized this was a nationwide problem — and decided to
            solve it.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-100 to-teal-100 aspect-video shadow-card-lg">
              <img
                src="/images/about-team.jpg"
                alt="CareMate team"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextElementSibling.style.display = "flex";
                }}
              />
              <div className="hidden w-full h-full items-center justify-center flex-col gap-2 text-primary-400">
                <Heart className="w-10 h-10" />
                <p className="text-sm font-medium">Place about-team.jpg here</p>
                <p className="text-xs text-neutral-400">
                  Path: public/images/about-team.jpg
                </p>
              </div>
            </div>
          </div>
          <div>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-black text-neutral-900 text-xl mb-2 font-display">
                    Our Mission
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    To make quality home nursing care accessible, affordable,
                    and trustworthy for every Indian family — whether in a metro
                    or a small town.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-black text-neutral-900 text-xl mb-2 font-display">
                    Our Vision
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    A future where no patient suffers due to lack of quality
                    home care, and every qualified nurse has steady, dignified
                    employment.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-warning-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-warning-600" />
                </div>
                <div>
                  <h3 className="font-black text-neutral-900 text-xl mb-2 font-display">
                    Our Promise
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Every nurse on our platform is verified, insured, and
                    trained. We stand behind every booking with our quality
                    guarantee.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">What We Stand For</p>
            <h2 className="text-3xl font-black text-neutral-900 font-display">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="card-hover text-center group">
                <div
                  className={`w-14 h-14 ${v.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                >
                  <v.icon
                    className={`w-7 h-7 bg-gradient-to-br ${v.color} bg-clip-text`}
                    style={{
                      color: v.bg.replace("bg-", "").replace("-50", ""),
                    }}
                  />
                </div>
                <h3 className="font-bold text-neutral-900 mb-2 font-display">
                  {v.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">Our Journey</p>
            <h2 className="text-3xl font-black text-neutral-900 font-display">
              Milestones That Matter
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 to-teal-200" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <div key={i} className="flex items-start gap-6">
                  <div className="flex-shrink-0 text-right w-12">
                    <span className="text-xs font-black text-primary-600">
                      {m.year}
                    </span>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <div className="flex-1 card hover:shadow-card-md transition-all">
                    <h3 className="font-bold text-neutral-900 mb-1 font-display">
                      {m.title}
                    </h3>
                    <p className="text-sm text-neutral-500">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-neutral-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">The Humans Behind CareMate</p>
            <h2 className="text-3xl font-black text-neutral-900 font-display">
              Meet Our Team
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {TEAM.map((member, i) => (
              <div key={i} className="card-hover text-center group w-64">
                <div className="relative rounded-xl overflow-hidden bg-neutral-100 aspect-square mb-4 mx-auto">
                  <img
                    src={`/images/${member.name.toLowerCase().replaceAll(" ", "-")}.jpeg`}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>

                <p className="font-bold text-neutral-900 text-lg font-display">
                  {member.name}
                </p>
                <p className="text-sm text-neutral-500 mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary-600 to-teal-600">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            ["2,000+", "Families Served"],
            ["500+", "Verified Nurses"],
            ["15+", "Cities"],
            ["4.8★", "Average Rating"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="text-4xl font-black text-white font-display mb-1">
                {v}
              </p>
              <p className="text-primary-100 text-sm font-medium">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-neutral-900 mb-4 font-display">
            Join the CareMate Family
          </h2>
          <p className="text-neutral-600 mb-8">
            Whether you need care or want to provide it — there's a place for
            you here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={R.PATIENT_REGISTER} className="btn btn-primary btn-lg">
              I Need a Nurse <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to={R.NURSE_REGISTER} className="btn btn-teal btn-lg">
              I Am a Nurse <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
