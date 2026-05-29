import * as yup from "yup";

const mobileRegex = /^[6-9]\d{9}$/;

// Matches backend: ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
const passwordMsg = "Must be 8+ chars with uppercase, lowercase & number";

// ─── Auth ────────────────────────────────────────────────
export const patientLoginSchema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Min 6 characters")
    .required("Password is required"),
});

export const nurseLoginSchema = patientLoginSchema;
export const adminLoginSchema = patientLoginSchema;

// ─── Patient Register ────────────────────────────────────
// Field names match backend FormData keys exactly:
// fullName, mobileNo, email, age, password, category, medicalNotes,
// address, city, state, pincode, familyMobileNo, familyEmail,
// familyContactName, hospitalReportImage (File)
export const patientRegisterSchema = yup.object({
  fullName: yup.string().required("Full name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(8, passwordMsg)
    .matches(passwordRegex, passwordMsg)
    .required("Password is required"),
  mobileNo: yup
    .string()
    .matches(mobileRegex, "Enter valid 10-digit mobile")
    .required("Mobile is required"),
  age: yup
    .number()
    .min(1)
    .max(120)
    .required("Age is required")
    .typeError("Enter valid age"),
  category: yup.string().required("Patient category is required"),
  medicalNotes: yup.string().max(1000, "Max 1000 characters"),
  address: yup.string().required("Street address is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  pincode: yup
    .string()
    .matches(/^\d{6}$/, "Enter valid 6-digit pincode")
    .required("Pincode is required"),
  familyContactName: yup.string().required("Family contact name is required"),
  familyMobileNo: yup
    .string()
    .matches(mobileRegex, "Enter valid 10-digit mobile")
    .required("Family mobile required"),
  familyEmail: yup
    .string()
    .email("Enter a valid email")
    .required("Family email is required"),
});

// ─── Nurse Register ──────────────────────────────────────
// Field names match backend FormData keys exactly:
// fullName, mobileNo, email, educationalQualification, yearsOfExperience,
// age, specializations, profileImage1 (File), profileImage2 (File),
// password, gender, nurseType, aboutMe, nursingRegistrationNumber,
// stateNursingCouncil, registrationYear, serviceCategories,
// availableBookingDurations, nursingCertificateImage (File),
// selfieWithCertificateImage (File), nameAsPerCertificate
export const nurseRegisterSchema = yup.object({
  fullName: yup.string().required("Full name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(8, passwordMsg)
    .matches(passwordRegex, passwordMsg)
    .required("Password is required"),
  mobileNo: yup
    .string()
    .matches(mobileRegex, "Enter valid 10-digit mobile")
    .required("Mobile is required"),
  age: yup
    .number()
    .min(18, "Must be at least 18")
    .max(70)
    .required("Age is required")
    .typeError("Enter valid age"),
  gender: yup.string().required("Gender is required"),
  educationalQualification: yup
    .string()
    .required("Educational qualification is required"),
  yearsOfExperience: yup
    .number()
    .min(0)
    .required("Experience is required")
    .typeError("Enter valid years"),
  nurseType: yup.string().required("Nurse type is required"),
  specializations: yup.string().required("Specialization is required"),
  aboutMe: yup
    .string()
    .min(20, "Min 20 characters")
    .max(500, "Max 500 characters")
    .required("About me is required"),
  nameAsPerCertificate: yup
    .string()
    .required("Name as per certificate is required"),
  nursingRegistrationNumber: yup
    .string()
    .required("Registration number is required"),
  stateNursingCouncil: yup.string().required("Nursing council is required"),
  registrationYear: yup
    .number()
    .min(1980, "Enter valid year")
    .max(new Date().getFullYear(), "Year cannot be in the future")
    .required("Registration year is required")
    .typeError("Enter valid year"),
  serviceCategories: yup.string().required("Service category is required"),
  availableBookingDurations: yup
    .string()
    .required("Booking duration is required"),
});

// ─── Profile ────────────────────────────────────────────
export const changePasswordSchema = yup.object({
  currentPassword: yup.string().required("Current password is required"),
  newPassword: yup
    .string()
    .min(8, passwordMsg)
    .matches(passwordRegex, passwordMsg)
    .required("New password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "Passwords do not match")
    .required("Confirm password is required"),
});

// ─── Booking ─────────────────────────────────────────────
export const createBookingSchema = yup.object({
  nurseId: yup
    .number()
    .required("Nurse is required")
    .typeError("Nurse is required"),
  serviceCategory: yup.string().required("Service category is required"),
  bookingDuration: yup.string().required("Booking duration is required"),
  startDate: yup
    .date()
    .min(new Date(), "Start date must be in the future")
    .required("Start date is required")
    .typeError("Enter valid date"),
  endDate: yup
    .date()
    .min(yup.ref("startDate"), "End date must be after start date")
    .required("End date is required")
    .typeError("Enter valid date"),
  serviceDescription: yup.string().required("Service description is required"),
  patientNotes: yup.string().max(500, "Max 500 characters"),
});

// ─── Review ──────────────────────────────────────────────
export const reviewSchema = yup.object({
  rating: yup
    .number()
    .min(1, "Rating required")
    .max(5)
    .required("Rating is required")
    .typeError("Rating required"),
  comment: yup
    .string()
    .max(1000, "Max 1000 characters")
    .required("Review comment is required"),
});

// ─── Care Report ─────────────────────────────────────────
export const careReportSchema = yup.object({
  careReport: yup
    .string()
    .min(20, "Please provide a detailed report (min 20 chars)")
    .required("Care report is required"),
});

// ─── Broadcast ───────────────────────────────────────────
export const broadcastSchema = yup.object({
  targetAudience: yup.string().required("Target audience is required"),
  title: yup.string().required("Title is required"),
  message: yup
    .string()
    .min(10, "Min 10 characters")
    .required("Message is required"),
});
