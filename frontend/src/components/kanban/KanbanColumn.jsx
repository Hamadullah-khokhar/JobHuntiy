import { useDroppable } from '@dnd-kit/core';
import KanbanCard from './KanbanCard';

const COLUMN_ACCENTS = {
  Wishlist: 'border-t-slate-400',
  Applied: 'border-t-[#2563EB]',
  Interview: 'border-t-[#D97706]',
  Offer: 'border-t-[#16A34A]',
  Rejected: 'border-t-[#DC2626]',
  Withdrawn: 'border-t-gray-400',
};

export default function KanbanColumn({
  status,
  applications = [],
  onStatusChange,
}) {
  const { isOver, setNodeRef } = useDroppable({
    id: status,
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[420px] w-72 shrink-0 flex-col rounded-xl border border-t-4 bg-slate-50/80 transition-colors lg:w-auto lg:min-w-0 lg:flex-1 ${
        COLUMN_ACCENTS[status] || 'border-t-slate-400'
      } ${
        isOver
          ? 'border-[#2563EB] bg-blue-50/50 ring-2 ring-blue-500/20'
          : 'border-slate-200'
      }`}
    >
      {/* Column header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 px-3.5 py-3">
        <h3 className="text-sm font-semibold text-slate-900">{status}</h3>
        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
          {applications.length}
        </span>
      </div>

      {/* Cards list */}
      <div className="flex flex-1 flex-col gap-2.5 p-2.5">
        {applications.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-200 p-4 text-center">
            <p className="text-xs text-[#64748B]">
              No applications in {status}. Drag a card here to move it.
            </p>
          </div>
        ) : (
          applications.map((app) => (
            <KanbanCard
              key={app.id}
              application={app}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
