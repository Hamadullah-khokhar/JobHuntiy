import { Bell, Pencil, Plus, Trash2 } from 'lucide-react';

function getReminderBadge(dueDateStr, isCompleted) {
  if (isCompleted) {
    return {
      label: 'Completed',
      badgeClass: 'bg-green-50 text-[#16A34A] border-green-200',
    };
  }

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

function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function FollowUpList({
  followUps = [],
  onAdd,
  onEdit,
  onToggleComplete,
  onDelete,
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-[#D97706]" />
          <h3 className="text-base font-semibold text-slate-900">
            Follow-up Reminders ({followUps.length})
          </h3>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Follow-up</span>
        </button>
      </div>

      {followUps.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center">
          <Bell className="h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            No follow-up reminders
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Add in-app reminders to follow up with recruiters or hiring managers.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {followUps.map((item) => {
            const badge = getReminderBadge(item.dueDate, item.isCompleted);

            return (
              <li
                key={item.id}
                className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 ${
                  item.isCompleted
                    ? 'border-slate-200 bg-slate-50 opacity-75'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <input
                    id={`detail-fu-${item.id}`}
                    type="checkbox"
                    checked={item.isCompleted}
                    onChange={() => onToggleComplete(item.id)}
                    aria-label={`Mark follow-up as ${
                      item.isCompleted ? 'pending' : 'completed'
                    }`}
                    className="mt-1 h-4 w-4 cursor-pointer rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.badgeClass}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-xs text-[#64748B]">
                        Due {formatDate(item.dueDate)}
                      </span>
                    </div>

                    <p
                      className={`mt-1.5 text-sm ${
                        item.isCompleted
                          ? 'text-slate-400 line-through'
                          : 'text-slate-700'
                      }`}
                    >
                      {item.note}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    aria-label="Edit follow-up"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label="Delete follow-up"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-[#DC2626]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
