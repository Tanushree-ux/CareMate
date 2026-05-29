import { Link } from 'react-router-dom'
import { ShieldCheck, Clock, Star, HeartHandshake, ArrowRight, Users, Activity, Award, Heart, Zap, CheckCircle, ChevronRight, Phone } from 'lucide-react'
import { SERVICE_CATEGORIES } from '@/constants/serviceCategories'
import * as R from '@/constants/routes'

const FEATURES = [
  { icon: ShieldCheck, title: 'License-Verified Nurses', desc: 'Every nurse is background-checked and license-verified by our admin team before they can take any booking.', color: 'from-primary-500 to-primary-700', bg: 'bg-primary-50' },
  { icon: Clock,       title: 'Book in Under 2 Minutes', desc: 'Hourly, 8-hour, 12-hour, daily, weekly or monthly care packages — all bookable instantly online.', color: 'from-teal-500 to-teal-700', bg: 'bg-teal-50' },
  { icon: Star,        title: 'Real Patient Reviews', desc: 'Transparent ratings and detailed feedback from verified patients help you choose confidently.', color: 'from-warning-500 to-warning-600', bg: 'bg-warning-50' },
  { icon: HeartHandshake, title: 'Personalised Care Plans', desc: 'From post-hospital recovery to chronic illness management — matched to your exact medical needs.', color: 'from-rose-500 to-rose-600', bg: 'bg-rose-50' },
]

const STATS = [
  { icon: Users,    value: '2,000+', label: 'Families Served',    color: 'text-primary-600', bg: 'bg-primary-50' },
  { icon: Activity, value: '8,500+', label: 'Bookings Completed', color: 'text-teal-600',    bg: 'bg-teal-50' },
  { icon: Award,    value: '500+',   label: 'Verified Nurses',    color: 'text-violet-600',  bg: 'bg-violet-50' },
  { icon: Star,     value: '4.8',    label: 'Average Rating',     color: 'text-warning-600', bg: 'bg-warning-50' },
]

const TESTIMONIALS = [
  { name: 'Rajesh Sharma', role: 'Son of patient', text: 'CareMate helped us find a wonderful ICU-trained nurse for my father after his bypass surgery. The service was exceptional and the nurse was incredibly professional.', rating: 5, avatar: 'R' },
  { name: 'Priya Menon', role: 'Patient', text: 'After my C-section, I needed postnatal support. CareMate connected me with a certified midwife within hours. I cannot recommend this enough!', rating: 5, avatar: 'P' },
  { name: 'Amit Gupta', role: 'Caring for elderly mother', text: 'My 78-year-old mother has dementia. The geriatric nurse from CareMate has been a blessing — compassionate, skilled and always on time.', rating: 5, avatar: 'A' },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Create Your Account', desc: 'Sign up as a patient in under 2 minutes. Tell us your care needs and medical condition.', icon: Users },
  { step: '02', title: 'Browse & Select a Nurse', desc: 'Filter verified nurses by specialty, rating, experience, and service type.', icon: ShieldCheck },
  { step: '03', title: 'Book & Confirm Care', desc: 'Choose your duration, dates, and confirm instantly. Get immediate booking confirmation.', icon: CheckCircle },
  { step: '04', title: 'Receive Expert Care', desc: 'Your nurse arrives on time, provides care, and submits a detailed report after each visit.', icon: HeartHandshake },
]

export default function LandingPage() {
  return (
    <div className="overflow-hidden">

      {/* ═══════════════════════════ HERO ═══════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-50 via-white to-teal-50 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-hero-mesh opacity-60 pointer-events-none" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-800 text-xs font-bold px-4 py-2 rounded-full mb-6 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
              Trusted Home Healthcare Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-900 leading-tight mb-6 font-display animate-fade-in-up animate-stagger-1">
              Trusted Home Nurses,<br />
              <span className="bg-gradient-to-r from-primary-600 to-teal-500 bg-clip-text text-transparent">
                Right at Your Door
              </span>
            </h1>
            <p className="text-lg text-neutral-600 mb-8 leading-relaxed max-w-lg animate-fade-in-up animate-stagger-2">
              Book verified, experienced nursing professionals for post-hospital care, elderly support, chronic illness management, and more — from the comfort of your home.
            </p>

            <div className="flex flex-wrap gap-4 mb-10 animate-fade-in-up animate-stagger-3">
              <Link to={R.PATIENT_REGISTER} className="btn btn-primary btn-xl group">
                Book a Nurse
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to={R.NURSE_SEARCH_PUBLIC} className="btn btn-secondary btn-xl">
                View All Nurses
              </Link>
            </div>

            <div className="flex flex-wrap gap-5 animate-fade-in-up animate-stagger-4">
              {[['✓ Free Registration',''],['✓ Verified Nurses',''],['✓ 24/7 Support','']].map(([t]) => (
                <span key={t} className="text-sm font-medium text-neutral-600">{t}</span>
              ))}
            </div>
          </div>

          {/* Right — image area */}
          <div className="relative hidden lg:block">
            {/* Main image placeholder */}
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-teal-100 rounded-3xl overflow-hidden shadow-card-lg">
                <img
                  src="/images/hero-nurse.jpg"
                  alt="Professional home nurse"
                  className="w-full h-full object-cover"
                  onError={e => { e.target.style.display='none'; e.target.nextElementSibling.style.display='flex'; }}
                />
                <div className="hidden w-full h-full items-center justify-center flex-col gap-3 text-primary-400">
                  <HeartHandshake className="w-16 h-16" />
                  <p className="text-sm font-medium">Place hero-nurse.jpg here</p>
                  <p className="text-xs text-neutral-400">Path: public/images/hero-nurse.jpg</p>
                </div>
              </div>
              {/* Floating stat cards */}
              <div className="absolute -left-8 top-1/4 bg-white rounded-2xl shadow-card-lg p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-success-50 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-success-600" />
                </div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">500+ Nurses</p>
                  <p className="text-xs text-neutral-500">License Verified</p>
                </div>
              </div>
              <div className="absolute -right-8 bottom-1/4 bg-white rounded-2xl shadow-card-lg p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-warning-50 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-warning-500 fill-warning-500" />
                </div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">4.8/5 Rating</p>
                  <p className="text-xs text-neutral-500">2,000+ reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ STATS BAR ═══════════════════════════ */}
      <section className="border-y border-neutral-100 bg-white py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          {STATS.map(s => (
            <div key={s.label} className="text-center group">
              <div className={`w-14 h-14 ${s.bg} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200`}>
                <s.icon className={`w-6 h-6 ${s.color}`} />
              </div>
              <p className={`text-3xl font-black ${s.color} font-display mb-1`}>{s.value}</p>
              <p className="text-sm text-neutral-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════ SERVICES ═══════════════════════════ */}
      <section className="py-20 px-4 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">Our Services</p>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 mb-4 font-display">
              Comprehensive Home <span className="text-primary-600">Nursing Care</span>
            </h2>
            <p className="text-neutral-500 max-w-xl mx-auto">Every medical need covered — from post-surgery recovery to critical care at home.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_CATEGORIES.map((cat, i) => (
              <Link key={cat.value} to={`${R.NURSE_SEARCH_PUBLIC}?serviceCategory=${cat.value}`}
                className="card-hover group cursor-pointer">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                  ['bg-primary-100','bg-teal-100','bg-violet-50','bg-rose-50','bg-warning-50','bg-success-50','bg-amber-50','bg-coral-50'][i % 8]
                } group-hover:scale-110 transition-transform duration-200`}>
                  <HeartHandshake className={`w-6 h-6 ${['text-primary-600','text-teal-600','text-violet-600','text-rose-600','text-warning-600','text-success-600','text-amber-600','text-primary-600'][i % 8]}`} />
                </div>
                <h3 className="font-bold text-neutral-900 text-sm mb-1.5 group-hover:text-primary-700 transition-colors font-display">{cat.label}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{cat.description}</p>
                <div className="flex items-center gap-1 mt-3 text-primary-600 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Find nurses <ChevronRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ HOW IT WORKS ═══════════════════════════ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">Simple Process</p>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 mb-3 font-display">
              How CareMate <span className="text-primary-600">Works</span>
            </h2>
            <p className="text-neutral-500">Get professional home care in 4 simple steps</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.step} className="relative text-center group">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+36px)] right-0 h-0.5 bg-gradient-to-r from-primary-200 to-transparent" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-4 shadow-md shadow-primary-200 group-hover:scale-105 transition-transform duration-200">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-[11px] font-black tracking-widest text-primary-400 uppercase mb-2 block">Step {step.step}</span>
                <h3 className="font-bold text-neutral-900 mb-2 font-display">{step.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ FEATURES ═══════════════════════════ */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary-900 via-primary-800 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-primary-300 mb-2">Why Choose Us</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 font-display">
              The CareMate <span className="text-teal-300">Difference</span>
            </h2>
            <p className="text-primary-200 max-w-xl mx-auto">We go beyond booking — we ensure safety, quality, and peace of mind at every step.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-200 group">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-white text-lg mb-2 font-display">{f.title}</h3>
                <p className="text-primary-200 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ TESTIMONIALS ═══════════════════════════ */}
      <section className="py-20 px-4 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">Patient Stories</p>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 mb-3 font-display">
              Real Stories from <span className="text-primary-600">Real Families</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({length: t.rating}).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-warning-500 text-warning-500" />
                  ))}
                </div>
                <p className="text-neutral-700 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900 text-sm">{t.name}</p>
                    <p className="text-xs text-neutral-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ IMAGE SECTION ═══════════════════════════ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            {[
              { img: 'images/care-1.jpg', alt: 'Nurse with elderly patient', label: 'Elderly Care' },
              { img: 'images/care-2.jpeg', alt: 'Mother baby care', label: 'Mother & Baby' },
              { img: 'images/care-3.jpg', alt: 'Post hospital care', label: 'Post-Hospital' },
              { img: 'images/care-4.jpeg', alt: 'Chronic illness care', label: 'Chronic Care' },
            ].map((item, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-teal-100 aspect-square shadow-card group">
                <img src={`/${item.img}`} alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={e => { e.target.style.display='none'; e.target.nextElementSibling.style.display='flex'; }} />
                <div className="hidden w-full h-full items-center justify-center flex-col gap-1 text-primary-400 text-xs font-medium">
                  <Heart className="w-6 h-6" />
                  <span>{item.label}</span>
                  <span className="text-[10px] text-neutral-400">{item.img}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent flex items-end p-3">
                  <span className="text-white text-xs font-bold">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div>
            <p className="section-label">Our Commitment</p>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 mb-5 font-display">
              Care That Feels Like <span className="text-primary-600">Family</span>
            </h2>
            <p className="text-neutral-600 mb-6 leading-relaxed">
              At CareMate, we understand that inviting a nurse into your home is an act of trust. That's why every nurse on our platform goes through a rigorous verification process — license checks, background screening, and skills assessment.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Real-time booking with instant confirmation',
                'Detailed care reports after every session',
                'Dedicated customer support 24/7',
                'Transparent pricing with no hidden fees',
                'Nurse replacement guarantee within 4 hours',
              ].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-success-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 text-success-600" />
                  </div>
                  <span className="text-sm text-neutral-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to={R.PATIENT_REGISTER} className="btn btn-primary btn-lg group">
              Start Your Care Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ CTA ═══════════════════════════ */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-600 via-primary-700 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 font-display">
            Your Loved One Deserves the Best Care
          </h2>
          <p className="text-primary-100 mb-8 text-lg">
            Join 2,000+ families who trust CareMate. Register today and get access to 500+ verified nurses across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={R.PATIENT_REGISTER} className="btn bg-white text-primary-700 hover:bg-primary-50 btn-xl font-bold shadow-xl">
              Register as Patient — It's Free
            </Link>
            <Link to={R.NURSE_REGISTER} className="btn bg-white/10 text-white border-2 border-white/40 hover:bg-white/20 btn-xl font-bold">
              Join as a Nurse
            </Link>
          </div>
          <p className="text-primary-200 text-sm mt-5">No setup fee · No hidden charges · Cancel anytime</p>
        </div>
      </section>
    </div>
  )
}