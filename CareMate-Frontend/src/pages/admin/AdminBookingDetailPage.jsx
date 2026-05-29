import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { getBookingById } from "@/api/admin.api";
import { extractErrorMessage } from "@/utils/apiResponseParser";
import { PageLoader } from "@/components/shared/LoadingSpinner";
import BookingStatusBadge from "@/components/shared/BookingStatusBadge";
import { formatDate, formatDateTime } from "@/utils/formatDate";
import { formatCurrency } from "@/utils/formatCurrency";
import * as R from "@/constants/routes";
import BackButton from "../../components/shared/BackButton.jsx";

export default function AdminBookingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBookingById(id)
      .then((r) => setBooking(r.data?.data))
      .catch((e) => console.error(extractErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageLoader />;
  if (!booking)
    return (
      <div className="text-center py-16">
        <p className="text-neutral-500">Booking not found</p>
      </div>
    );

  const Field = ({ label, value }) => (
    <div>
      <p className="text-xs text-neutral-500 mb-0.5">{label}</p>
      <p className="text-sm font-medium text-neutral-900">{value || "—"}</p>
    </div>
  );

  return (
    <div className="animate-fade-in-up max-w-2xl space-y-5">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">
          Booking Detail
        </p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">
          Full booking information
        </p>
      </div>
      <BackButton />

      <div className="card-md">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
          <h2 className="font-bold text-neutral-900">Booking #{booking.id}</h2>
          <BookingStatusBadge status={booking.status} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Patient" value={booking.patientName} />
          <Field label="Patient Email" value={booking.patientEmail} />
          <Field label="Patient Mobile" value={booking.patientMobile} />
          <Field label="Nurse" value={booking.nurseName} />
          <Field label="Nurse Email" value={booking.nurseEmail} />
          <Field label="Nurse Mobile" value={booking.nurseMobile} />
          <Field
            label="Service Category"
            value={booking.serviceCategory?.replace(/_/g, " ")}
          />
          <Field
            label="Duration"
            value={booking.bookingDuration?.replace(/_/g, " ")}
          />
          <Field label="Start Date" value={formatDate(booking.startDate)} />
          <Field label="End Date" value={formatDate(booking.endDate)} />
          <Field
            label="Total Amount"
            value={formatCurrency(booking.totalAmount)}
          />
          <Field
            label="Base Charge"
            value={formatCurrency(booking.baseCharge)}
          />
          <Field
            label="Subscription Discount"
            value={formatCurrency(booking.subscriptionDiscount)}
          />
          <Field label="Created At" value={formatDateTime(booking.createdAt)} />
          {booking.acceptedAt && (
            <Field
              label="Accepted At"
              value={formatDateTime(booking.acceptedAt)}
            />
          )}
          {booking.completedAt && (
            <Field
              label="Completed At"
              value={formatDateTime(booking.completedAt)}
            />
          )}
          {booking.rejectionReason && (
            <div className="col-span-2">
              <Field label="Rejection Reason" value={booking.rejectionReason} />
            </div>
          )}
        </div>

        {booking.patientNotes && (
          <div className="mt-4 p-3 bg-neutral-50 rounded-xl">
            <p className="text-xs font-medium text-neutral-600 mb-1">
              Patient Notes
            </p>
            <p className="text-sm text-neutral-700">{booking.patientNotes}</p>
          </div>
        )}

        {booking.serviceDescription && (
          <div className="mt-3 p-3 bg-primary-50 rounded-xl">
            <p className="text-xs font-medium text-primary-700 mb-1">
              Service Description
            </p>
            <p className="text-sm text-primary-800">
              {booking.serviceDescription}
            </p>
          </div>
        )}
      </div>

      {booking.careReport && (
        <div className="card">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-teal-600" />
            <p className="font-semibold text-neutral-800">Care Report</p>
          </div>
          <p className="text-sm text-neutral-700 whitespace-pre-line leading-relaxed">
            {booking.careReport}
          </p>
        </div>
      )}
    </div>
  );
}
