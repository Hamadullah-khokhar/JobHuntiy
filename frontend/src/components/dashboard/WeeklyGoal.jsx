import { Target } from 'lucide-react';

export default function WeeklyGoal({
  submittedThisWeek = 0,
  weeklyApplicationGoal = 10,
}) {
  const safeGoal = Math.max(1, weeklyApplicationGoal);
  const rawPercentage = Math.round((submittedThisWeek / safeGoal) * 100);
  const progressPercentage = Math.min(100, Math.max(0, rawPercentage));
  const remaining = Math.max(0, safeGoal - submittedThisWeek);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-[#16A34A]" />
          <h2 className="text-base font-semibold text-slate-900">
            Weekly Application Goal
          </h2>
        </div>
        <span className="text-xs font-semibold text-[#2563EB]">
          {progressPercentage}%
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-[#64748B]">
            Submitted this week:{' '}
            <strong className="font-semibold text-slate-900">
              {submittedThisWeek}
            </strong>
          </span>
          <span className="text-[#64748B]">
            Target:{' '}
            <strong className="font-semibold text-slate-900">{safeGoal}</strong>
          </span>
        </div>

        {/* Progress bar */}
        <div
          className="h-3 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={progressPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Weekly application goal progress"
        >
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <p className="text-xs text-[#64748B]">
          {remaining === 0
            ? 'Weekly goal reached! Great job staying consistent.'
            : `${remaining} more ${
                remaining === 1 ? 'application' : 'applications'
              } to reach your weekly target.`}
        </p>
      </div>
    </section>
  );
}
