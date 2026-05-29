import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { nurseRegisterSchema } from "@/utils/validationSchemas";
import { nurseRegister } from "@/api/auth.api";
import { useAuth } from "@/context/AuthContext";
import { extractErrorMessage } from "@/utils/apiResponseParser";
import ApiErrorAlert from "@/components/shared/ApiErrorAlert";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { NURSE_TYPES, NURSE_GENDER_OPTIONS } from "@/constants/nurseTypes";
import { STATE_NURSING_COUNCILS } from "@/constants/stateCouncils";
import { SERVICE_CATEGORIES } from "@/constants/serviceCategories";
import * as R from "@/constants/routes";
import toast from "react-hot-toast";
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Briefcase,
  FileText,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  CalendarCheck,
  Star,
  Award,
  ChevronRight,
  BadgeCheck,
  TrendingUp,
  AlignLeft,
  Hash,
  Clock,
  Layers,
  BookOpen,
  Camera,
  ImageIcon,
} from "lucide-react";

// ─── Constants ───────────────────────────────────────────

const STEPS = [
  "Personal Info",
  "Qualifications",
  "Services & License",
  "Documents",
];

const BOOKING_DURATIONS = [
  { value: "HOURLY", label: "1 Hours" },
  { value: "EIGHT_HOURS", label: "8 Hours" },
  { value: "TWELVE_HOURS", label: "12 Hours" },
  { value: "FULL_DAY", label: "24 Hours (Live-in)" },
  { value: "WEEKLY", label: "168 Hours Weekly Care Package" },
  { value: "MONTHLY", label: "720 Hours Monthly Care Package" },
];

const PERKS = [
  {
    icon: DollarSign,
    title: "₹25k – ₹80k / mo",
    sub: "Competitive, transparent pay",
  },
  {
    icon: CalendarCheck,
    title: "Flexible Scheduling",
    sub: "Work on your own terms",
  },
  {
    icon: Star,
    title: "Build Your Reputation",
    sub: "Verified ratings & reviews",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    sub: "Training & upskilling support",
  },
];

const QUICK_STATS = [
  { value: "500+", label: "Active Nurses" },
  { value: "4.8★", label: "Avg. Rating" },
  { value: "15+", label: "Service Types" },
  { value: "2k+", label: "Families Served" },
];

// ─── Component ───────────────────────────────────────────

export default function NurseRegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");
  const [profileImage1, setProfileImage1] = useState(null);
  const [profileImage2, setProfileImage2] = useState(null);
  const [nursingCertificateImage, setNursingCertImage] = useState(null);
  const [selfieWithCertificateImage, setSelfieWithCert] = useState(null);
  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(nurseRegisterSchema) });

  /* Fields validated per step */
  const stepFields = [
    ["fullName", "email", "password", "mobileNo", "age", "gender"],
    [
      "educationalQualification",
      "yearsOfExperience",
      "nurseType",
      "specializations",
      "aboutMe",
    ],
    [
      "serviceCategories",
      "availableBookingDurations",
      "nameAsPerCertificate",
      "nursingRegistrationNumber",
      "stateNursingCouncil",
      "registrationYear",
    ],
    [],
  ];

  const goNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, 3));
  };
  const goPrev = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data) => {
    try {
      setApiError("");
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        if (v !== undefined && v !== "") fd.append(k, v);
      });
      if (profileImage1) fd.append("profileImage1", profileImage1);
      if (profileImage2) fd.append("profileImage2", profileImage2);
      if (nursingCertificateImage)
        fd.append("nursingCertificateImage", nursingCertificateImage);
      if (selfieWithCertificateImage)
        fd.append("selfieWithCertificateImage", selfieWithCertificateImage);
      const res = await nurseRegister(fd);
      login(res.data.data);
      toast.success(
        "Registration submitted! Your license will be verified within 24 hours.",
      );
      navigate(R.NURSE_DASHBOARD, { replace: true });
    } catch (e) {
      setApiError(extractErrorMessage(e));
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT PANEL ─────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[42%] bg-gradient-to-br from-teal-600 via-teal-700 to-primary-800 relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-400/20 rounded-full blur-3xl" />
          {/* Cross / plus pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.035]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="cross"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <rect x="22" y="10" width="6" height="30" rx="2" fill="white" />
                <rect x="10" y="22" width="30" height="6" rx="2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cross)" />
          </svg>
        </div>

        {/* Brand + headline */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <CaremateLogo />
            </div>
            <span className="text-xl font-black tracking-tight font-display">
              CareMate
            </span>
          </div>
          <h2 className="text-4xl font-black leading-tight mb-4 font-display">
            Grow Your
            <br />
            <span className="text-teal-300">Nursing Career</span>
            <br />
            With Us
          </h2>
          <p className="text-teal-100 leading-relaxed text-sm mb-6">
            Join India's most trusted home nursing platform. Your expertise
            deserves recognition — and great income.
          </p>

          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-2 mb-8 p-4 bg-white/10 rounded-2xl border border-white/10">
            {QUICK_STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-base font-black text-teal-300">{value}</p>
                <p className="text-[10px] text-teal-200 leading-tight mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Step tracker */}
          <div>
            <p className="text-xs font-semibold text-teal-200 uppercase tracking-widest mb-3">
              Registration Steps
            </p>
            <div className="space-y-2.5">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all duration-300
                    ${
                      i < step
                        ? "bg-teal-400 text-white"
                        : i === step
                          ? "bg-white text-teal-700 ring-2 ring-white/40"
                          : "bg-white/15 text-white/50"
                    }`}
                  >
                    {i < step ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium transition-colors
                    ${i === step ? "text-white" : i < step ? "text-teal-300" : "text-teal-200"}`}
                  >
                    {s}
                  </span>
                  {i === step && (
                    <span className="ml-auto text-[10px] bg-white/20 text-white/80 px-2 py-0.5 rounded-full font-semibold">
                      Current
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Perks */}
        <div className="relative z-10">
          <p className="text-xs font-semibold text-teal-200 uppercase tracking-widest mb-3">
            Why Nurses Love CareMate
          </p>
          <div className="grid grid-cols-2 gap-2">
            {PERKS.map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10"
              >
                <Icon className="w-4 h-4 text-teal-300 mb-1.5" />
                <p className="text-xs font-bold leading-tight">{title}</p>
                <p className="text-[11px] text-teal-200 mt-0.5 leading-tight">
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ────────────────────────────────────────── */}
      <div className="flex-1 flex items-start justify-center px-4 py-10 bg-gradient-to-br from-primary-50 via-white to-teal-50 overflow-y-auto">
        <div className="w-full max-w-xl">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-6">
            <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center">
              <CaremateLogo />
            </div>
            <span className="text-lg font-black text-neutral-900 font-display">
              CareMate
            </span>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-black text-neutral-900 font-display">
              Register as a Nurse
            </h1>
            <p className="text-neutral-500 text-sm mt-1">
              Join CareMate and start serving patients from home
            </p>
          </div>

          {/* Mobile step indicator */}
          <div className="flex lg:hidden items-center justify-center gap-1 mb-6 flex-wrap">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-1">
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all
                  ${i === step ? "bg-teal-600 text-white" : i < step ? "bg-teal-100 text-teal-700" : "bg-neutral-100 text-neutral-400"}`}
                >
                  {i < step ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <span>{i + 1}</span>
                  )}
                  <span>{s}</span>
                </div>
                {i < 3 && <ChevronRight className="w-3 h-3 text-neutral-300" />}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-neutral-100 p-7">
            <ApiErrorAlert
              message={apiError}
              onDismiss={() => setApiError("")}
            />
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* ─ Step 0: Personal Info ──────────────────── */}
              {step === 0 && (
                <div className="space-y-4">
                  <SectionLabel
                    icon={User}
                    label="Personal Information"
                    color="teal"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <Field label="Full Name" error={errors.fullName?.message}>
                        <WithIcon icon={User}>
                          <input
                            {...register("fullName")}
                            className={`input pl-10 ${errors.fullName ? "input-error" : ""}`}
                            placeholder="e.g. Priya Sharma"
                          />
                        </WithIcon>
                      </Field>
                    </div>
                    <Field label="Email Address" error={errors.email?.message}>
                      <WithIcon icon={Mail}>
                        <input
                          type="email"
                          {...register("email")}
                          className={`input pl-10 ${errors.email ? "input-error" : ""}`}
                          placeholder="nurse@example.com"
                        />
                      </WithIcon>
                    </Field>
                    <Field label="Password" error={errors.password?.message}>
                      <WithIcon icon={Lock}>
                        <input
                          type="password"
                          {...register("password")}
                          className={`input pl-10 ${errors.password ? "input-error" : ""}`}
                          placeholder="Min 8 characters"
                        />
                      </WithIcon>
                    </Field>
                    <Field
                      label="Mobile Number"
                      error={errors.mobileNo?.message}
                    >
                      <WithIcon icon={Phone}>
                        <input
                          {...register("mobileNo")}
                          className={`input pl-10 ${errors.mobileNo ? "input-error" : ""}`}
                          placeholder="10-digit mobile"
                        />
                      </WithIcon>
                    </Field>
                    <Field label="Age" error={errors.age?.message}>
                      <input
                        type="number"
                        {...register("age")}
                        className={`input ${errors.age ? "input-error" : ""}`}
                        placeholder="e.g. 28"
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Gender" error={errors.gender?.message}>
                        <select
                          {...register("gender")}
                          className={`input ${errors.gender ? "input-error" : ""}`}
                        >
                          <option value="">Select gender</option>
                          {NURSE_GENDER_OPTIONS.filter(
                            (g) => g.value !== "ANY",
                          ).map((g) => (
                            <option key={g.value} value={g.value}>
                              {g.label}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>
                  <div className="pt-2">
                    <TealButton type="button" onClick={goNext}>
                      Continue{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </TealButton>
                  </div>
                </div>
              )}

              {/* ─ Step 1: Qualifications ─────────────────── */}
              {step === 1 && (
                <div className="space-y-4">
                  <SectionLabel
                    icon={BookOpen}
                    label="Qualifications & Experience"
                    color="teal"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <Field
                        label="Educational Qualification"
                        error={errors.educationalQualification?.message}
                      >
                        <WithIcon icon={BookOpen}>
                          <input
                            {...register("educationalQualification")}
                            className={`input pl-10 ${errors.educationalQualification ? "input-error" : ""}`}
                            placeholder="e.g. B.Sc Nursing from AIIMS Delhi"
                          />
                        </WithIcon>
                        <p className="text-xs text-neutral-400 mt-1">
                          Enter your degree and institution name
                        </p>
                      </Field>
                    </div>
                    <Field
                      label="Nurse Type / Category"
                      error={errors.nurseType?.message}
                    >
                      <div className="relative">
                        <Award className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
                        <select
                          {...register("nurseType")}
                          className={`input pl-10 ${errors.nurseType ? "input-error" : ""}`}
                        >
                          <option value="">Select type</option>
                          {NURSE_TYPES.map((t) => (
                            <option key={t.value} value={t.value}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Field>
                    <Field
                      label="Years of Experience"
                      error={errors.yearsOfExperience?.message}
                    >
                      <WithIcon icon={Clock}>
                        <input
                          type="number"
                          {...register("yearsOfExperience")}
                          className={`input pl-10 ${errors.yearsOfExperience ? "input-error" : ""}`}
                          placeholder="e.g. 6"
                        />
                      </WithIcon>
                    </Field>
                    <div className="sm:col-span-2">
                      <Field
                        label="Specializations"
                        error={errors.specializations?.message}
                      >
                        <WithIcon icon={Layers}>
                          <input
                            {...register("specializations")}
                            className={`input pl-10 ${errors.specializations ? "input-error" : ""}`}
                            placeholder="e.g. WHEELCHAIR_DEPENDENT, ELDERLY_CARE"
                          />
                        </WithIcon>
                        <p className="text-xs text-neutral-400 mt-1">
                          Your areas of expertise — used to match you with
                          patients
                        </p>
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="About Me" error={errors.aboutMe?.message}>
                        <WithIcon icon={AlignLeft}>
                          <textarea
                            {...register("aboutMe")}
                            rows={4}
                            className={`input pl-10 pt-2.5 resize-none ${errors.aboutMe ? "input-error" : ""}`}
                            placeholder="e.g. Experienced nurse with 6 years in home care. Specialised in elderly and post-surgical patients…"
                          />
                        </WithIcon>
                        <p className="text-xs text-neutral-400 mt-1">
                          This appears on your public profile. Min 20
                          characters.
                        </p>
                      </Field>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="btn flex-1 justify-center py-3.5 rounded-2xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    >
                      Back
                    </button>
                    <TealButton
                      type="button"
                      onClick={goNext}
                      className="flex-1"
                    >
                      Continue{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </TealButton>
                  </div>
                </div>
              )}

              {/* ─ Step 2: Services & License ─────────────── */}
              {step === 2 && (
                <div className="space-y-4">
                  <SectionLabel
                    icon={Briefcase}
                    label="Services You Offer"
                    color="teal"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field
                      label="Service Category"
                      error={errors.serviceCategories?.message}
                    >
                      <div className="relative">
                        <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
                        <select
                          {...register("serviceCategories")}
                          className={`input pl-10 ${errors.serviceCategories ? "input-error" : ""}`}
                        >
                          <option value="">Select category</option>
                          {SERVICE_CATEGORIES.map((c) => (
                            <option key={c.value} value={c.value}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Field>
                    <Field
                      label="Available Booking Duration"
                      error={errors.availableBookingDurations?.message}
                    >
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
                        <select
                          {...register("availableBookingDurations")}
                          className={`input pl-10 ${errors.availableBookingDurations ? "input-error" : ""}`}
                        >
                          <option value="">Select duration</option>
                          {BOOKING_DURATIONS.map((d) => (
                            <option key={d.value} value={d.value}>
                              {d.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Field>
                  </div>

                  <SectionLabel
                    icon={BadgeCheck}
                    label="License & Certification"
                    color="teal"
                  />
                  <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl space-y-3">
                    <p className="text-xs text-teal-600">
                      Your license details will be verified by our team within
                      24 hours.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <Field
                          label="Name as per Certificate"
                          error={errors.nameAsPerCertificate?.message}
                        >
                          <WithIcon icon={User}>
                            <input
                              {...register("nameAsPerCertificate")}
                              className={`input pl-10 ${errors.nameAsPerCertificate ? "input-error" : ""}`}
                              placeholder="Exact name on your certificate"
                            />
                          </WithIcon>
                        </Field>
                      </div>
                      <Field
                        label="Nursing Registration Number"
                        error={errors.nursingRegistrationNumber?.message}
                      >
                        <WithIcon icon={Hash}>
                          <input
                            {...register("nursingRegistrationNumber")}
                            className={`input pl-10 ${errors.nursingRegistrationNumber ? "input-error" : ""}`}
                            placeholder="e.g. INC-2019-DL-45232"
                          />
                        </WithIcon>
                      </Field>
                      <Field
                        label="Registration Year"
                        error={errors.registrationYear?.message}
                      >
                        <WithIcon icon={CalendarCheck}>
                          <input
                            type="number"
                            {...register("registrationYear")}
                            className={`input pl-10 ${errors.registrationYear ? "input-error" : ""}`}
                            placeholder="e.g. 2020"
                          />
                        </WithIcon>
                      </Field>
                      <div className="sm:col-span-2">
                        <Field
                          label="State Nursing Council"
                          error={errors.stateNursingCouncil?.message}
                        >
                          <select
                            {...register("stateNursingCouncil")}
                            className={`input ${errors.stateNursingCouncil ? "input-error" : ""}`}
                          >
                            <option value="">Select council</option>
                            {STATE_NURSING_COUNCILS.map((c) => (
                              <option key={c.value} value={c.value}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="btn flex-1 justify-center py-3.5 rounded-2xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    >
                      Back
                    </button>
                    <TealButton
                      type="button"
                      onClick={goNext}
                      className="flex-1"
                    >
                      Continue{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </TealButton>
                  </div>
                </div>
              )}

              {/* ─ Step 3: Documents ─────────────────────── */}
              {step === 3 && (
                <div className="space-y-4">
                  <SectionLabel
                    icon={FileText}
                    label="Photos & Documents"
                    color="teal"
                  />

                  {/* Profile photos */}
                  <div className="p-4 bg-neutral-50 border border-neutral-100 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 mb-1">
                      <ImageIcon className="w-4 h-4 text-neutral-500" />
                      <p className="text-sm font-semibold text-neutral-700">
                        Profile Photos
                      </p>
                      <OptionalBadge />
                    </div>
                    <p className="text-xs text-neutral-400">
                      Clear profile photos build patient trust and boost booking
                      rates.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <DocUpload
                        label="Profile Photo 1"
                        hint="Professional headshot"
                        accept="image/*"
                        file={profileImage1}
                        onChange={setProfileImage1}
                        onRemove={() => setProfileImage1(null)}
                        color="neutral"
                      />
                      <DocUpload
                        label="Profile Photo 2"
                        hint="In uniform / at work"
                        accept="image/*"
                        file={profileImage2}
                        onChange={setProfileImage2}
                        onRemove={() => setProfileImage2(null)}
                        color="neutral"
                      />
                    </div>
                  </div>

                  {/* Certificate documents */}
                  <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 mb-1">
                      <BadgeCheck className="w-4 h-4 text-teal-600" />
                      <p className="text-sm font-semibold text-teal-800">
                        Certification Documents
                      </p>
                    </div>
                    <p className="text-xs text-teal-600">
                      Required for license verification. These are kept
                      confidential and not shown publicly.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <DocUpload
                        label={
                          <>
                            Nursing Certificate <RequiredBadge />
                          </>
                        }
                        hint="Scanned copy of your license"
                        accept="image/*,.pdf"
                        file={nursingCertificateImage}
                        onChange={setNursingCertImage}
                        onRemove={() => setNursingCertImage(null)}
                        color="teal"
                      />
                      <DocUpload
                        label={
                          <>
                            Selfie with Certificate <RequiredBadge />
                          </>
                        }
                        hint="You holding your certificate"
                        accept="image/*"
                        file={selfieWithCertificateImage}
                        onChange={setSelfieWithCert}
                        onRemove={() => setSelfieWithCert(null)}
                        color="teal"
                        icon={Camera}
                      />
                    </div>
                  </div>

                  {/* What happens next */}
                  <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      <p className="text-sm font-semibold text-teal-800">
                        What happens after submission?
                      </p>
                    </div>
                    {[
                      "Your profile is created immediately",
                      "License verified by our team within 24 hours",
                      "Once approved, start receiving booking requests",
                    ].map((t, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="w-5 h-5 bg-teal-200 rounded-full flex items-center justify-center text-teal-800 text-[10px] font-bold flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <p className="text-xs text-teal-700">{t}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="btn flex-1 justify-center py-3.5 rounded-2xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    >
                      Back
                    </button>
                    <TealButton
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1"
                    >
                      {isSubmitting ? (
                        <LoadingSpinner size="sm" />
                      ) : (
                        <>
                          Submit Registration{" "}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </TealButton>
                  </div>
                </div>
              )}
            </form>
          </div>

          <p className="text-center text-sm text-neutral-500 mt-5">
            Already registered?{" "}
            <Link
              to={R.NURSE_LOGIN}
              className="text-teal-600 font-bold hover:underline"
            >
              Sign In
            </Link>
          </p>
          <p className="text-center text-xs text-neutral-400 mt-2">
            Are you a patient?{" "}
            <Link
              to={R.PATIENT_REGISTER}
              className="text-primary-600 font-semibold hover:underline"
            >
              Register as Patient
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Shared Sub-components ───────────────────────────────

function CaremateLogo() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-5 h-5">
      <rect x="17" y="6" width="6" height="28" rx="2" fill="white" />
      <rect x="6" y="17" width="28" height="6" rx="2" fill="white" />
    </svg>
  );
}

function OptionalBadge() {
  return (
    <span className="text-neutral-400 font-normal text-xs ml-1">
      (optional)
    </span>
  );
}

function RequiredBadge() {
  return <span className="text-danger-500 ml-1">*</span>;
}

function TealButton({
  type = "button",
  onClick,
  disabled,
  children,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold
        bg-gradient-to-r from-teal-500 to-teal-700 text-white
        hover:from-teal-600 hover:to-teal-800
        shadow-md hover:shadow-teal-200 hover:shadow-lg
        transition-all duration-200 group disabled:opacity-60 disabled:cursor-not-allowed
        w-full ${className}`}
    >
      {children}
    </button>
  );
}

function SectionLabel({ icon: Icon, label, color = "primary" }) {
  const palette = {
    teal: "bg-teal-100 text-teal-600",
    primary: "bg-primary-100 text-primary-600",
  };
  return (
    <div className="flex items-center gap-2 pb-2 border-b border-neutral-100">
      <div
        className={`w-6 h-6 rounded-lg flex items-center justify-center ${palette[color]}`}
      >
        <Icon className="w-3.5 h-3.5" />
      </div>
      <span className="text-sm font-semibold text-neutral-700">{label}</span>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      {label && <label className="label">{label}</label>}
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

function WithIcon({ icon: Icon, children }) {
  return (
    <div className="relative">
      <Icon className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400 pointer-events-none" />
      {children}
    </div>
  );
}

function DocUpload({
  label,
  hint,
  accept,
  file,
  onChange,
  onRemove,
  color = "teal",
  icon: UploadIcon = FileText,
}) {
  const hoverStyle =
    color === "teal"
      ? "hover:border-teal-300 hover:bg-teal-50"
      : "hover:border-neutral-300 hover:bg-neutral-50";
  const fileStyle =
    color === "teal"
      ? "bg-teal-50 border-teal-200 text-teal-700"
      : "bg-neutral-100 border-neutral-200 text-neutral-700";

  return (
    <div>
      {label && <label className="label text-xs">{label}</label>}
      {hint && <p className="text-[11px] text-neutral-400 mb-1.5">{hint}</p>}
      {file ? (
        <div
          className={`flex items-center gap-2 p-3 border rounded-xl ${fileStyle}`}
        >
          <UploadIcon className="w-4 h-4 flex-shrink-0" />
          <span className="text-xs truncate flex-1">{file.name}</span>
          <button
            type="button"
            onClick={onRemove}
            className="text-[11px] text-danger-500 hover:text-danger-700 font-medium flex-shrink-0"
          >
            Remove
          </button>
        </div>
      ) : (
        <label
          className={`cursor-pointer w-full border-2 border-dashed border-neutral-200 rounded-xl p-4 flex flex-col items-center gap-1.5 transition-colors ${hoverStyle}`}
        >
          <UploadIcon className="w-5 h-5 text-neutral-300" />
          <span className="text-xs text-neutral-500 font-medium">
            Click to upload
          </span>
          <span className="text-[11px] text-neutral-400">
            {accept.includes("pdf") ? "JPG, PNG or PDF" : "JPG or PNG"}
          </span>
          <input
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => onChange(e.target.files[0])}
          />
        </label>
      )}
    </div>
  );
}
