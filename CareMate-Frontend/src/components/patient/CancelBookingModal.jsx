import ConfirmModal from '@/components/shared/ConfirmModal'

export default function CancelBookingModal({ open, loading, onConfirm, onCancel }) {
  return (
    <ConfirmModal
      open={open}
      title="Cancel Booking"
      message="Are you sure you want to cancel this booking? This action cannot be undone and may be subject to cancellation policies."
      confirmLabel="Yes, Cancel Booking"
      cancelLabel="Keep Booking"
      variant="danger"
      loading={loading}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  )
}
