import { Calendar, Plus } from 'lucide-react';
import InterviewCard from './InterviewCard';

export default function InterviewTimeline({
  interviews = [],
  onAdd,
  onEdit,
  onDelete,
}) {
  const sorted = [...interviews].sort(
    (a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt)
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-[#2563EB]" />
          <h3 className="text-base font-semibold text-slate-900">
            Interviews ({sorted.length})
          </h3>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Interview</span>
        </button>
      </div>

      {sorted.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center">
          <Calendar className="h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            No interviews scheduled
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Add interview rounds, dates, and meeting links here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((interview) => (
            <InterviewCard
              key={interview.id}
              interview={interview}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
