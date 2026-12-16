export default function ApplicationSummary({ applications = [] }) {
  const total = applications.length;
  const applied = applications.filter((a) => a.status === 'Applied').length;
  const interview = applications.filter((a) => a.status === 'Interview').length;
  const offers = applications.filter((a) => a.status === 'Offer').length;

  const items = [
    { label: 'Total Applications', value: total, color: 'text-slate-900' },
    { label: 'Applied', value: applied, color: 'text-[#2563EB]' },
    { label: 'Interview', value: interview, color: 'text-[#D97706]' },
    { label: 'Offers', value: offers, color: 'text-[#16A34A]' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm"
        >
          <p className="text-xs font-medium text-[#64748B]">{item.label}</p>
          <p className={`mt-1 text-2xl font-bold ${item.color}`}>{item.value}</p>
        </div>
      ))}
    </div>
  );
}
