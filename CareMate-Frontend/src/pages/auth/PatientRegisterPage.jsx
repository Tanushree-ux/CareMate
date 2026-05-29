import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { patientRegisterSchema } from "@/utils/validationSchemas";
import { patientRegister } from "@/api/auth.api";
import { useAuth } from "@/context/AuthContext";
import { extractErrorMessage } from "@/utils/apiResponseParser";
import ApiErrorAlert from "@/components/shared/ApiErrorAlert";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { PATIENT_CATEGORIES } from "@/constants/patientCategories";
import * as R from "@/constants/routes";
import toast from "react-hot-toast";
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Heart,
  Users,
  FileText,
  ArrowRight,
  CheckCircle2,
  Shield,
  Star,
  Clock,
  Stethoscope,
  ChevronRight,
  Hash,
  Building2,
  NotebookPen,
  AtSign,
} from "lucide-react";

// ─── Constants ───────────────────────────────────────────
const STEPS = ["Personal Info", "Address & Care", "Family & Docs"];

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu & Kashmir",
  "Ladakh",
  "Puducherry",
  "Chandigarh",
];

const TRUST_BADGES = [
  {
    icon: Shield,
    label: "100% Verified Nurses",
    sub: "License-checked professionals",
  },
  { icon: Clock, label: "24 / 7 Support", sub: "Always here when you need us" },
  { icon: Star, label: "4.8 / 5 Rating", sub: "From 2,000+ families served" },
  {
    icon: Stethoscope,
    label: "Expert Home Care",
    sub: "15+ specialised service types",
  },
];

// ─── Component ───────────────────────────────────────────
export default function PatientRegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");
  const [hospitalReport, setHospitalReport] = useState(null);
  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(patientRegisterSchema) });

  /* Fields validated per step */
  const stepFields = [
    ["fullName", "email", "password", "mobileNo", "age"],
    ["address", "city", "state", "pincode", "category", "medicalNotes"],
    ["familyContactName", "familyMobileNo", "familyEmail"],
  ];

  const goNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, 2));
  };
  const goPrev = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data) => {
    try {
      setApiError("");
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        if (v !== undefined && v !== "") fd.append(k, v);
      });
      if (hospitalReport) fd.append("hospitalReportImage", hospitalReport);
      const res = await patientRegister(fd);
      login(res.data.data);
      toast.success("Welcome to CareMate! Your account is ready.");
      navigate(R.PATIENT_DASHBOARD, { replace: true });
    } catch (e) {
      setApiError(extractErrorMessage(e));
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT PANEL ─────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[42%] bg-gradient-to-br from-primary-600 via-primary-700 to-teal-700 relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl" />
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.04]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="pg"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pg)" />
          </svg>
        </div>

        {/* Brand + headline */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <CaremateLogo />
            </div>
            <span className="text-xl font-black tracking-tight font-display">
              CareMate
            </span>
          </div>
          <h2 className="text-4xl font-black leading-tight mb-4 font-display">
            Get Quality
            <br />
            <span className="text-teal-300">Home Care</span>
            <br />
            You Deserve
          </h2>
          <p className="text-primary-100 leading-relaxed text-sm mb-10">
            Register once, book verified nurses anytime. From post-surgery
            recovery to elder care — we've got you covered.
          </p>

          {/* Step tracker */}
          <div>
            <p className="text-xs font-semibold text-primary-200 uppercase tracking-widest mb-3">
              Your Registration Progress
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
                          ? "bg-white text-primary-700 ring-2 ring-white/40"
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
                    ${i === step ? "text-white" : i < step ? "text-teal-300" : "text-primary-200"}`}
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

        {/* Trust badges */}
        <div className="relative z-10">
          <p className="text-xs font-semibold text-primary-200 uppercase tracking-widest mb-3">
            Why Families Trust Us
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TRUST_BADGES.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10"
              >
                <Icon className="w-4 h-4 text-teal-300 mb-1.5" />
                <p className="text-xs font-bold leading-tight">{label}</p>
                <p className="text-[11px] text-primary-200 mt-0.5 leading-tight">
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ────────────────────────────────────────── */}
      <div className="flex-1 flex items-start justify-center px-4 py-10 bg-gradient-to-br from-teal-50 via-white to-primary-50 overflow-y-auto">
        <div className="w-full max-w-xl">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-6">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <CaremateLogo />
            </div>
            <span className="text-lg font-black text-neutral-900 font-display">
              CareMate
            </span>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-black text-neutral-900 font-display">
              Create Patient Account
            </h1>
            <p className="text-neutral-500 text-sm mt-1">
              Book verified nurses for home care in minutes
            </p>
          </div>

          {/* Mobile step indicator */}
          <div className="flex lg:hidden items-center justify-center gap-1.5 mb-6 flex-wrap">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-1.5">
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all
                  ${i === step ? "bg-primary-600 text-white" : i < step ? "bg-teal-100 text-teal-700" : "bg-neutral-100 text-neutral-400"}`}
                >
                  {i < step ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <span>{i + 1}</span>
                  )}
                  <span>{s}</span>
                </div>
                {i < 2 && <ChevronRight className="w-3 h-3 text-neutral-300" />}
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
                  <SectionLabel icon={User} label="Personal Information" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <Field label="Full Name" error={errors.fullName?.message}>
                        <WithIcon icon={User}>
                          <input
                            {...register("fullName")}
                            className={`input pl-10 ${errors.fullName ? "input-error" : ""}`}
                            placeholder="e.g. Ramesh Kumar"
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
                          placeholder="you@example.com"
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
                      {!errors.password && (
                        <p className="text-xs text-neutral-400 mt-1">
                          Must include uppercase, lowercase &amp; a number (e.g.
                          Care@123)
                        </p>
                      )}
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
                        placeholder="e.g. 65"
                      />
                    </Field>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={goNext}
                      className="btn btn-primary w-full justify-center py-3.5 rounded-2xl group"
                    >
                      Continue{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              )}

              {/* ─ Step 1: Address & Care ─────────────────── */}
              {step === 1 && (
                <div className="space-y-4">
                  <SectionLabel icon={MapPin} label="Address Details" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <Field
                        label="Street Address"
                        error={errors.address?.message}
                      >
                        <WithIcon icon={MapPin}>
                          <input
                            {...register("address")}
                            className={`input pl-10 ${errors.address ? "input-error" : ""}`}
                            placeholder="House no, Street, Locality"
                          />
                        </WithIcon>
                      </Field>
                    </div>
                    <Field label="City" error={errors.city?.message}>
                      <WithIcon icon={Building2}>
                        <input
                          {...register("city")}
                          className={`input pl-10 ${errors.city ? "input-error" : ""}`}
                          placeholder="e.g. Bengaluru"
                        />
                      </WithIcon>
                    </Field>
                    <Field label="Pincode" error={errors.pincode?.message}>
                      <WithIcon icon={Hash}>
                        <input
                          {...register("pincode")}
                          className={`input pl-10 ${errors.pincode ? "input-error" : ""}`}
                          placeholder="6-digit pincode"
                          maxLength={6}
                        />
                      </WithIcon>
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="State" error={errors.state?.message}>
                        <select
                          {...register("state")}
                          className={`input ${errors.state ? "input-error" : ""}`}
                        >
                          <option value="">Select state</option>
                          {INDIAN_STATES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>

                  <SectionLabel icon={Heart} label="Care Information" />
                  <Field
                    label="Patient Category"
                    error={errors.category?.message}
                  >
                    <div className="relative">
                      <Heart className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
                      <select
                        {...register("category")}
                        className={`input pl-10 ${errors.category ? "input-error" : ""}`}
                      >
                        <option value="">Select your care need</option>
                        {PATIENT_CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">
                      Helps us match the right nurse for your condition
                    </p>
                  </Field>
                  <Field
                    label={
                      <>
                        Medical Notes <OptionalBadge />
                      </>
                    }
                    error={errors.medicalNotes?.message}
                  >
                    <WithIcon icon={NotebookPen}>
                      <textarea
                        {...register("medicalNotes")}
                        rows={3}
                        className={`input pl-10 pt-2.5 resize-none ${errors.medicalNotes ? "input-error" : ""}`}
                        placeholder="e.g. Diabetic patient, needs insulin monitoring twice daily"
                      />
                    </WithIcon>
                    <p className="text-xs text-neutral-400 mt-1">
                      Any specific conditions, allergies, or instructions for
                      the nurse
                    </p>
                  </Field>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="btn flex-1 justify-center py-3.5 rounded-2xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="btn btn-primary flex-1 justify-center py-3.5 rounded-2xl group"
                    >
                      Continue{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              )}

              {/* ─ Step 2: Family Contact & Document ─────── */}
              {step === 2 && (
                <div className="space-y-4">
                  <SectionLabel
                    icon={Users}
                    label="Family / Emergency Contact"
                  />
                  <div className="p-4 bg-primary-50 border border-primary-100 rounded-2xl space-y-3">
                    <p className="text-xs text-primary-600">
                      This person will be contacted in case of any emergency or
                      important updates.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <Field
                          label="Contact Person Name"
                          error={errors.familyContactName?.message}
                        >
                          <WithIcon icon={User}>
                            <input
                              {...register("familyContactName")}
                              className={`input pl-10 ${errors.familyContactName ? "input-error" : ""}`}
                              placeholder="Full name"
                            />
                          </WithIcon>
                        </Field>
                      </div>
                      <Field
                        label="Contact Mobile"
                        error={errors.familyMobileNo?.message}
                      >
                        <WithIcon icon={Phone}>
                          <input
                            {...register("familyMobileNo")}
                            className={`input pl-10 ${errors.familyMobileNo ? "input-error" : ""}`}
                            placeholder="10-digit mobile"
                          />
                        </WithIcon>
                      </Field>
                      <Field
                        label="Contact Email"
                        error={errors.familyEmail?.message}
                      >
                        <WithIcon icon={AtSign}>
                          <input
                            type="email"
                            {...register("familyEmail")}
                            className={`input pl-10 ${errors.familyEmail ? "input-error" : ""}`}
                            placeholder="contact@email.com"
                          />
                        </WithIcon>
                      </Field>
                    </div>
                  </div>

                  <SectionLabel
                    icon={FileText}
                    label={
                      <>
                        Hospital Report <OptionalBadge />
                      </>
                    }
                  />
                  <DocUpload
                    hint="Upload discharge summary, prescription, or any relevant medical report"
                    accept="image/*,.pdf"
                    file={hospitalReport}
                    onChange={setHospitalReport}
                    onRemove={() => setHospitalReport(null)}
                  />

                  {/* Finish summary */}
                  <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-teal-800">
                        You're almost done!
                      </p>
                      <p className="text-xs text-teal-600 mt-1 leading-relaxed">
                        After registration you can browse verified nurses, view
                        ratings, and make your first booking in under 2 minutes.
                      </p>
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
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-primary flex-1 justify-center py-3.5 rounded-2xl group"
                    >
                      {isSubmitting ? (
                        <LoadingSpinner size="sm" />
                      ) : (
                        <>
                          Create Account{" "}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          <p className="text-center text-sm text-neutral-500 mt-5">
            Already have an account?{" "}
            <Link
              to={R.PATIENT_LOGIN}
              className="text-primary-600 font-bold hover:underline"
            >
              Sign In
            </Link>
          </p>
          <p className="text-center text-xs text-neutral-400 mt-2">
            Are you a nurse?{" "}
            <Link
              to={R.NURSE_REGISTER}
              className="text-teal-600 font-semibold hover:underline"
            >
              Register as Nurse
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

function SectionLabel({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 pb-2 border-b border-neutral-100">
      <div className="w-6 h-6 bg-primary-100 rounded-lg flex items-center justify-center">
        <Icon className="w-3.5 h-3.5 text-primary-600" />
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

function DocUpload({ hint, accept, file, onChange, onRemove }) {
  return (
    <div>
      {hint && <p className="text-xs text-neutral-400 mb-2">{hint}</p>}
      {file ? (
        <div className="flex items-center gap-3 p-3 bg-primary-50 border border-primary-200 rounded-xl">
          <FileText className="w-5 h-5 text-primary-600 flex-shrink-0" />
          <span className="text-sm text-primary-700 truncate flex-1">
            {file.name}
          </span>
          <button
            type="button"
            onClick={onRemove}
            className="text-xs text-danger-500 hover:text-danger-700 font-medium flex-shrink-0"
          >
            Remove
          </button>
        </div>
      ) : (
        <label className="cursor-pointer w-full border-2 border-dashed border-neutral-200 rounded-xl p-5 flex flex-col items-center gap-2 hover:border-primary-300 hover:bg-primary-50 transition-colors">
          <FileText className="w-6 h-6 text-neutral-300" />
          <span className="text-sm text-neutral-500">Click to upload</span>
          <span className="text-xs text-neutral-400">
            {accept.includes("pdf") ? "JPG, PNG or PDF" : "JPG or PNG"} · Max 10
            MB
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
