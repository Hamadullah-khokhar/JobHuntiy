const STATUS_STYLES = {
  Wishlist: 'bg-slate-100 text-slate-700',
  Applied: 'bg-blue-50 text-[#2563EB]',
  Interview: 'bg-amber-50 text-[#D97706]',
  Offer: 'bg-green-50 text-[#16A34A]',
  Rejected: 'bg-red-50 text-[#DC2626]',
  Withdrawn: 'bg-gray-100 text-gray-600',
};

export default function ApplicationStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
        STATUS_STYLES[status] || 'bg-slate-100 text-slate-700'
      }`}
    >
      {status}
    </span>
  );
}
