import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, GripVertical, MapPin } from 'lucide-react';
import ApplicationStatusBadge from '../applications/ApplicationStatusBadge';

const STATUSES = [
  'Wishlist',
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Withdrawn',
];

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function KanbanCard({
  application,
  onStatusChange,
  isOverlay = false,
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: application.id,
      data: { status: application.status },
      disabled: isOverlay,
    });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <div
      ref={isOverlay ? undefined : setNodeRef}
      style={style}
      className={`rounded-xl border bg-white p-3.5 shadow-sm transition-all ${
        isOverlay
          ? 'rotate-1 border-[#2563EB] shadow-lg ring-2 ring-blue-500/20'
          : isDragging
            ? 'border-dashed border-slate-300 opacity-40'
            : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900">
            {application.companyName}
          </p>
          <p className="mt-0.5 truncate text-xs text-[#64748B]">
            {application.jobTitle}
          </p>
        </div>

        <button
          type="button"
          {...(isOverlay ? {} : attributes)}
          {...(isOverlay ? {} : listeners)}
          aria-label={`Drag ${application.companyName} ${application.jobTitle}`}
          className="cursor-grab rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5 text-slate-400" />
          {formatDate(application.applicationDate)}
        </span>
        {application.location && (
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{application.location}</span>
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
        <ApplicationStatusBadge status={application.status} />

        {!isOverlay && (
          <select
            value={application.status}
            onChange={(e) => onStatusChange(application.id, e.target.value)}
            aria-label={`Change status for ${application.companyName} ${application.jobTitle}`}
            className="min-w-0 max-w-full rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
