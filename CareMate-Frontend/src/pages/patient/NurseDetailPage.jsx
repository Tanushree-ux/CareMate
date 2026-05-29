import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShieldCheck,
  Clock,
  Award,
  ArrowLeft,
  Star,
  MapPin,
  BadgeCheck,
} from "lucide-react";
import { getNurseById, getNurseReviews } from "@/api/patient.api";
import { extractErrorMessage } from "@/utils/apiResponseParser";
import { PageLoader } from "@/components/shared/LoadingSpinner";
import RatingStars from "@/components/shared/RatingStars";
import Pagination from "@/components/shared/Pagination";
import FavouriteButton from "@/components/patient/FavouriteButton";
import { getProfileImageUrl } from "@/utils/imageHelpers";
import {
  NURSE_VERIFICATION_COLORS,
  NURSE_VERIFICATION_LABELS,
} from "@/constants/nurseStatus";
import { formatRelativeDate } from "@/utils/formatDate";
import * as R from "@/constants/routes";
import clsx from "clsx";

export default function NurseDetailPage() {
  const { nurseId } = useParams();

  const [nurse, setNurse] = useState(null);
  const [nurseError, setNurseError] = useState(null);
  const [nurseLoading, setNurseLoading] = useState(true);

  // Reviews loaded separately — a reviews failure should NOT blank the whole page
  const [reviews, setReviews] = useState({
    content: [],
    totalPages: 0,
    totalElements: 0,
  });
  const [reviewPage, setReviewPage] = useState(0);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState(null);

  // Load nurse profile once
  useEffect(() => {
    setNurseLoading(true);
    getNurseById(nurseId)
      .then((res) => setNurse(res.data?.data))
      .catch((e) => setNurseError(extractErrorMessage(e)))
      .finally(() => setNurseLoading(false));
  }, [nurseId]);

  // Load reviews separately — re-runs when page changes
  useEffect(() => {
    setReviewsLoading(true);
    setReviewsError(null);
    getNurseReviews(nurseId, { page: reviewPage, size: 5 })
      .then((res) => {
        const d = res.data?.data;
        setReviews({
          content: d?.content ?? [],
          totalPages: d?.totalPages ?? 0,
          totalElements: d?.totalElements ?? 0,
        });
      })
      .catch((e) => setReviewsError(extractErrorMessage(e)))
      .finally(() => setReviewsLoading(false));
  }, [nurseId, reviewPage]);

  // ── Loading state ──
  if (nurseLoading) return <PageLoader />;

  // ── Error / not found state ──
  if (nurseError || !nurse)
    return (
      <div className="animate-fade-in-up text-center py-16">
        <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
          <p className="font-black text-lg font-display relative z-10">
            Nurse Profile
          </p>
          <p className="text-white/70 text-xs mt-0.5 relative z-10">
            Detailed nurse information
          </p>
        </div>
        <p className="text-neutral-500">{nurseError || "Nurse not found"}</p>
        <Link
          to={R.PATIENT_BROWSE_NURSES}
          className="btn btn-primary mt-4 inline-flex"
        >
          ← Back to Browse
        </Link>
      </div>
    );

  return (
    <div className="animate-fade-in-up max-w-2xl space-y-5">
      {/* Back */}
      <Link
        to={R.PATIENT_BROWSE_NURSES}
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-primary-600 font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Browse
      </Link>

      {/* ── Nurse Header Card ─────────────────────────────────── */}
      <div className="card-md">
        <div className="flex items-start gap-5">
          <img
            src={getProfileImageUrl(
              nurse.profileImage1 || nurse.profileImagePath,
              nurse.fullName,
            )}
            alt={nurse.fullName}
            className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 bg-neutral-100"
            onError={(e) => {
              e.target.src = getProfileImageUrl(null, nurse.fullName);
            }}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h1 className="text-xl font-bold text-neutral-900">
                  {nurse.fullName}
                </h1>
                {/* nameAsPerCertificate shown if different */}
                {nurse.nameAsPerCertificate &&
                  nurse.nameAsPerCertificate !== nurse.fullName && (
                    <p className="text-xs text-neutral-400">
                      as per certificate: {nurse.nameAsPerCertificate}
                    </p>
                  )}
                <p className="text-sm text-neutral-500 mt-0.5">
                  {nurse.nurseType?.replace(/_/g, " ")}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <FavouriteButton
                  nurseId={Number(nurseId)}
                  isFavourite={false}
                />
                <span
                  className={clsx(
                    "badge",
                    NURSE_VERIFICATION_COLORS[nurse.verificationStatus],
                  )}
                >
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  {NURSE_VERIFICATION_LABELS[nurse.verificationStatus]}
                </span>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-2">
              <RatingStars rating={nurse.averageRating || 0} />
              <span className="text-sm text-neutral-600 ml-1">
                {nurse.averageRating?.toFixed(1) || "New"}
              </span>
              <span className="text-xs text-neutral-400">
                ({nurse.totalReviews || 0} reviews)
              </span>
            </div>

            {/* Quick info chips */}
            <div className="flex flex-wrap gap-2 mt-3">
              {nurse.yearsOfExperience != null && (
                <InfoChip
                  icon={Clock}
                  text={`${nurse.yearsOfExperience} yrs exp`}
                />
              )}
              {nurse.specializations && (
                <InfoChip
                  icon={Award}
                  /* If it's an array, join it first. If it's a string, ensure it's treated as one. */
                  text={(Array.isArray(nurse.specializations)
                    ? nurse.specializations.join(", ")
                    : String(nurse.specializations)
                  ).replace(/_/g, " ")}
                />
              )}
              {nurse.stateNursingCouncil && (
                <InfoChip
                  icon={BadgeCheck}
                  text={nurse.stateNursingCouncil.replace(/_/g, " ")}
                />
              )}
            </div>
          </div>
        </div>

        {/* About / Bio */}
        {(nurse.aboutMe || nurse.bio) && (
          <p className="text-sm text-neutral-600 mt-4 pt-4 border-t border-neutral-100 leading-relaxed">
            {nurse.aboutMe || nurse.bio}
          </p>
        )}

        {/* Education & Registration */}
        {(nurse.educationalQualification ||
          nurse.nursingRegistrationNumber) && (
          <div className="mt-4 pt-4 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {nurse.educationalQualification && (
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Qualification
                </p>
                <p className="text-neutral-700 mt-0.5">
                  {nurse.educationalQualification}
                </p>
              </div>
            )}
            {nurse.nursingRegistrationNumber && (
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Registration No.
                </p>
                <p className="text-neutral-700 mt-0.5">
                  {nurse.nursingRegistrationNumber}
                </p>
              </div>
            )}
          </div>
        )}

        {/* CTA buttons */}
        <div className="mt-5 flex gap-3 flex-wrap">
          <Link
            to={`${R.PATIENT_CREATE_BOOKING}?nurseId=${nurseId}`}
            className="btn btn-primary btn-lg"
          >
            Book This Nurse
          </Link>
          <Link
            to={`${R.PATIENT_PRICING_PREVIEW}?nurseId=${nurseId}`}
            className="btn btn-secondary"
          >
            Preview Pricing
          </Link>
        </div>
      </div>

      {/* ── Reviews ───────────────────────────────────────────── */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-neutral-800">
            Patient Reviews
            {reviews.totalElements > 0 && (
              <span className="ml-2 text-xs font-normal text-neutral-400">
                ({reviews.totalElements})
              </span>
            )}
          </h3>
        </div>

        {/* Reviews loading skeleton */}
        {reviewsLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse space-y-2">
                <div className="h-3 bg-neutral-100 rounded w-1/3" />
                <div className="h-3 bg-neutral-100 rounded w-full" />
                <div className="h-3 bg-neutral-100 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        {/* Reviews error — show warning but don't crash page */}
        {!reviewsLoading && reviewsError && (
          <div className="text-center py-6">
            <p className="text-sm text-neutral-400">
              Could not load reviews at this time.
            </p>
          </div>
        )}

        {/* Reviews list */}
        {!reviewsLoading &&
          !reviewsError &&
          (reviews.content.length === 0 ? (
            <p className="text-sm text-neutral-400 text-center py-6">
              No reviews yet for this nurse.
            </p>
          ) : (
            <div className="space-y-4">
              {reviews.content.map((r) => (
                <div
                  key={r.id}
                  className="pb-4 border-b border-neutral-100 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-neutral-900 text-sm">
                      {r.patientName}
                    </p>
                    <span className="text-xs text-neutral-400">
                      {formatRelativeDate(r.createdAt)}
                    </span>
                  </div>
                  <RatingStars rating={r.rating} size="sm" />
                  <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                    {r.comment}
                  </p>
                  {r.nurseReply && (
                    <div className="mt-2 pl-3 border-l-2 border-primary-200 bg-primary-50 rounded-r-lg p-2">
                      <p className="text-xs font-semibold text-primary-600">
                        Nurse replied:
                      </p>
                      <p className="text-xs text-primary-800 mt-0.5">
                        {r.nurseReply}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}

        <Pagination
          pageNumber={reviewPage}
          totalPages={reviews.totalPages}
          onPageChange={setReviewPage}
        />
      </div>
    </div>
  );
}

function InfoChip({ icon: Icon, text }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-neutral-600 bg-neutral-100 rounded-full px-2.5 py-1">
      <Icon className="w-3 h-3 text-neutral-400" /> {text}
    </span>
  );
}
