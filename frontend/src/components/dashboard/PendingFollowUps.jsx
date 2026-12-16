import { Bell, CheckCircle2 } from 'lucide-react';

function getReminderStatus(dueDateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(`${dueDateStr}T00:00:00`);
  due.setHours(0, 0, 0, 0);

  if (due < today) {
    return {
      label: 'Overdue',
      badgeClass: 'bg-red-50 text-[#DC2626] border-red-200',
    };
  }
  if (due.getTime() === today.getTime()) {
    return {
      label: 'Due Today',
      badgeClass: 'bg-amber-50 text-[#D97706] border-amber-200',
    };
  }
  return {
    label: 'Upcoming',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
  };
}

function formatDueDate(dueDateStr) {
  return new Date(`${dueDateStr}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function PendingFollowUps({ followUps = [], onToggleComplete }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-[#D97706]" />
          <h2 className="text-base font-semibold text-slate-900">
            Pending Follow-ups
          </h2>
        </div>
        <span className="text-xs font-medium text-[#64748B]">
          {followUps.filter((item) => !item.isCompleted).length} pending
        </span>
      </div>

      {followUps.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center">
          <CheckCircle2 className="h-8 w-8 text-[#16A34A]" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            All caught up!
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            You have no pending follow-up reminders.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {followUps.map((item) => {
            const status = getReminderStatus(item.dueDate);

            return (
              <li
                key={item.id}
                className={`flex items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                  item.isCompleted
                    ? 'border-slate-200 bg-slate-50 opacity-70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <input
                  id={`followup-${item.id}`}
                  type="checkbox"
                  checked={item.isCompleted}
                  onChange={() => onToggleComplete(item.id)}
                  aria-label={`Mark follow-up for ${item.companyName} as ${
                    item.isCompleted ? 'incomplete' : 'complete'
                  }`}
                  className="mt-1 h-4 w-4 cursor-pointer rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`followup-${item.id}`}
                      className={`cursor-pointer text-sm font-semibold ${
                        item.isCompleted
                          ? 'text-slate-500 line-through'
                          : 'text-slate-900'
                      }`}
                    >
                      {item.companyName} — {item.jobTitle}
                    </label>

                    {!item.isCompleted && (
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${status.badgeClass}`}
                      >
                        {status.label}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-1 text-xs ${
                      item.isCompleted
                        ? 'text-slate-400 line-through'
                        : 'text-slate-600'
                    }`}
                  >
                    {item.note}
                  </p>

                  <p className="mt-1.5 text-xs text-[#64748B]">
                    Due: {formatDueDate(item.dueDate)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
