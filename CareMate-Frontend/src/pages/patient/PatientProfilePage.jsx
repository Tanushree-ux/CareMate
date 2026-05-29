import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Save,
  Lock,
  Upload,
  User,
  Phone,
  MapPin,
  Users,
  FileText,
  AtSign,
  Hash,
  Building2,
  Heart,
} from "lucide-react";
import usePatientProfile from "@/hooks/usePatientProfile";
import { PageLoader } from "@/components/shared/LoadingSpinner";
import ApiErrorAlert from "@/components/shared/ApiErrorAlert";
import { changePasswordSchema } from "@/utils/validationSchemas";
import { PATIENT_CATEGORIES } from "@/constants/patientCategories";
import toast from "react-hot-toast";

export default function PatientProfilePage() {
  const { profile, loading, error, update, changePassword, uploadDoc } =
    usePatientProfile();
  const [tab, setTab] = useState("profile");
  const [docFile, setDocFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [pwdError, setPwdError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm({ values: profile || {} });

  const {
    register: regPwd,
    handleSubmit: handlePwd,
    reset: resetPwd,
    formState: { errors: pwdErrors, isSubmitting: pwdSubmitting },
  } = useForm({ resolver: yupResolver(changePasswordSchema) });

  if (loading) return <PageLoader />;

  const onProfileSave = async (data) => {
    try {
      await update(data);
    } catch {}
  };

  const onPasswordChange = async (data) => {
    setPwdError("");
    try {
      // Backend expects: { currentPassword, newPassword }
      // confirmPassword is frontend-only — don't send it
      await changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });
      resetPwd();
      toast.success("Password updated successfully!");
    } catch (e) {
      // Show backend message (e.g. "Current password is incorrect")
      setPwdError(
        e?.response?.data?.message ||
          e?.response?.data?.error ||
          e?.message ||
          "Failed to update password",
      );
    }
  };

  const handleDocUpload = async () => {
    if (!docFile) {
      toast.error("Select a file first");
      return;
    }
    setUploading(true);
    const fd = new FormData();
    // Backend key must match exactly what the controller expects
    fd.append("file", docFile);
    try {
      await uploadDoc(fd);
      setDocFile(null);
      toast.success("Document uploaded!");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  const TABS = [
    { value: "profile", label: "Profile", icon: User },
    { value: "password", label: "Password", icon: Lock },
    { value: "document", label: "Document", icon: FileText },
  ];

  return (
    <div className="max-w-2xl space-y-5 animate-fade-in-up">
      <ApiErrorAlert message={error} />

      {/* Profile hero */}
      <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-black font-display border-2 border-white/30 flex-shrink-0">
            {profile?.fullName?.[0]}
          </div>
          <div>
            <p className="font-black text-lg font-display">
              {profile?.fullName}
            </p>
            <p className="text-primary-200 text-sm">{profile?.email}</p>
            <span className="inline-block mt-1.5 text-xs bg-white/20 px-3 py-0.5 rounded-full font-medium">
              {profile?.category?.replace(/_/g, " ") || "Patient"}
            </span>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 bg-neutral-100 p-1 rounded-2xl">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150
              ${tab === t.value ? "bg-white text-primary-700 shadow-sm" : "text-neutral-500 hover:text-neutral-700"}`}
          >
            <t.icon className="w-3.5 h-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {/* ─── Profile Tab ──────────────────────────────────────── */}
      {tab === "profile" && (
        <div className="card">
          <h3 className="font-bold text-neutral-800 mb-5 font-display">
            Personal Information
          </h3>
          <form onSubmit={handleSubmit(onProfileSave)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="label">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input {...register("fullName")} className="input pl-10" />
                </div>
              </div>

              {/* mobileNo — correct backend field name */}
              <div>
                <label className="label">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    {...register("mobileNo")}
                    className="input pl-10"
                    placeholder="10-digit mobile"
                  />
                </div>
              </div>

              <div>
                <label className="label">Age</label>
                <input type="number" {...register("age")} className="input" />
              </div>

              <div className="sm:col-span-2">
                <label className="label">Patient Category</label>
                <div className="relative">
                  <Heart className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <select {...register("category")} className="input pl-10">
                    <option value="">Select category</option>
                    {PATIENT_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* address, city, state, pincode — all separate as per backend */}
              <div className="sm:col-span-2">
                <label className="label">Street Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    {...register("address")}
                    className="input pl-10"
                    placeholder="House no, Street, Locality"
                  />
                </div>
              </div>

              <div>
                <label className="label">City</label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    {...register("city")}
                    className="input pl-10"
                    placeholder="e.g. Bengaluru"
                  />
                </div>
              </div>

              <div>
                <label className="label">State</label>
                <input
                  {...register("state")}
                  className="input"
                  placeholder="e.g. Karnataka"
                />
              </div>

              <div>
                <label className="label">Pincode</label>
                <div className="relative">
                  <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    {...register("pincode")}
                    className="input pl-10"
                    placeholder="6-digit pincode"
                    maxLength={6}
                  />
                </div>
              </div>

              <div>
                <label className="label">Medical Notes</label>
                <input
                  {...register("medicalNotes")}
                  className="input"
                  placeholder="Any conditions or allergies"
                />
              </div>

              {/* Family contact */}
              <div className="sm:col-span-2 pt-1 border-t border-neutral-100">
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> Family / Emergency Contact
                </p>
              </div>

              <div className="sm:col-span-2">
                <label className="label">Contact Person Name</label>
                <div className="relative">
                  <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  {/* familyContactName — correct backend field */}
                  <input
                    {...register("familyContactName")}
                    className="input pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="label">Contact Mobile</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  {/* familyMobileNo — correct backend field */}
                  <input
                    {...register("familyMobileNo")}
                    className="input pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="label">Contact Email</label>
                <div className="relative">
                  <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  {/* familyEmail — correct backend field */}
                  <input
                    type="email"
                    {...register("familyEmail")}
                    className="input pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting || !isDirty}
                className="btn btn-primary px-6"
              >
                <Save className="w-4 h-4" />{" "}
                {isSubmitting ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ─── Password Tab ─────────────────────────────────────── */}
      {tab === "password" && (
        <div className="card">
          <h3 className="font-bold text-neutral-800 mb-5 font-display flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-warning-50 flex items-center justify-center">
              <Lock className="w-3.5 h-3.5 text-warning-600" />
            </div>
            Change Password
          </h3>

          {/* Show backend error (e.g. wrong current password) */}
          {pwdError && (
            <div className="mb-4 flex items-start gap-2 bg-danger-50 border border-danger-200 text-danger-700 rounded-xl px-4 py-3 text-sm">
              <span className="flex-1">{pwdError}</span>
              <button
                onClick={() => setPwdError("")}
                className="text-danger-400 hover:text-danger-600 text-lg leading-none"
              >
                ×
              </button>
            </div>
          )}

          <form onSubmit={handlePwd(onPasswordChange)} className="space-y-4">
            <div>
              <label className="label">Current Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="password"
                  {...regPwd("currentPassword")}
                  className={`input pl-10 ${pwdErrors.currentPassword ? "input-error" : ""}`}
                  placeholder="••••••••"
                />
              </div>
              {pwdErrors.currentPassword && (
                <p className="field-error">
                  {pwdErrors.currentPassword.message}
                </p>
              )}
            </div>

            <div>
              <label className="label">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="password"
                  {...regPwd("newPassword")}
                  className={`input pl-10 ${pwdErrors.newPassword ? "input-error" : ""}`}
                  placeholder="••••••••"
                />
              </div>
              {pwdErrors.newPassword ? (
                <p className="field-error">{pwdErrors.newPassword.message}</p>
              ) : (
                <p className="text-xs text-neutral-400 mt-1">
                  Must include uppercase, lowercase &amp; a number (e.g.
                  Care@123)
                </p>
              )}
            </div>

            <div>
              <label className="label">Confirm New Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="password"
                  {...regPwd("confirmPassword")}
                  className={`input pl-10 ${pwdErrors.confirmPassword ? "input-error" : ""}`}
                  placeholder="••••••••"
                />
              </div>
              {pwdErrors.confirmPassword && (
                <p className="field-error">
                  {pwdErrors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={pwdSubmitting}
              className="btn btn-primary"
            >
              <Lock className="w-4 h-4" />{" "}
              {pwdSubmitting ? "Updating…" : "Update Password"}
            </button>
          </form>
        </div>
      )}

      {/* ─── Document Tab ─────────────────────────────────────── */}
      {tab === "document" && (
        <div className="card">
          <h3 className="font-bold text-neutral-800 mb-2 font-display">
            Medical Document
          </h3>
          <p className="text-sm text-neutral-500 mb-4">
            Upload your latest hospital report, prescription, or medical
            certificate.
          </p>
          <div className="border-2 border-dashed border-neutral-200 rounded-2xl p-6 text-center hover:border-primary-300 hover:bg-primary-50 transition-all">
            <Upload className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
            <p className="text-sm text-neutral-600 font-medium mb-3">
              Click to select a file
            </p>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => setDocFile(e.target.files[0])}
              className="hidden"
              id="doc-upload"
            />
            <label
              htmlFor="doc-upload"
              className="btn btn-secondary btn-sm cursor-pointer"
            >
              Browse Files
            </label>
            {docFile && (
              <p className="text-xs text-teal-600 mt-3 font-semibold">
                ✓ {docFile.name}
              </p>
            )}
          </div>
          <p className="text-xs text-neutral-400 mt-2">
            Accepted formats: JPG, PNG, PDF · Max 10 MB
          </p>
          <button
            onClick={handleDocUpload}
            disabled={uploading || !docFile}
            className="btn btn-primary mt-4"
          >
            <Upload className="w-4 h-4" />{" "}
            {uploading ? "Uploading…" : "Upload Document"}
          </button>
        </div>
      )}
    </div>
  );
}
