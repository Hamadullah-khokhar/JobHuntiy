export default function Analytics() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Track your application volume, status distribution, and conversion rates over time.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-[#64748B]">
          Recharts visualizations and conversion metrics will appear here.
        </p>
      </div>
    </div>
  );
}
