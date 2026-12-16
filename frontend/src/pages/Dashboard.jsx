export default function Dashboard() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Overview of your job search KPIs, upcoming interviews, and pending follow-up reminders.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-[#64748B]">
          Dashboard widgets and summary statistics will appear here.
        </p>
      </div>
    </div>
  );
}
