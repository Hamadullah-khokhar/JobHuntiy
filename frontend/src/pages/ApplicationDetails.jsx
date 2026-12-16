import { useParams } from 'react-router-dom';

export default function ApplicationDetails() {
  const { id } = useParams();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Application Details</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Detailed view for application <span className="font-medium text-slate-700">{id}</span>, including notes, interviews, and follow-up reminders.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-[#64748B]">
          Application metadata, notes, interviews, and follow-ups will appear here.
        </p>
      </div>
    </div>
  );
}
