import { Calendar, ExternalLink, MapPin, Pencil, Trash2, Video } from 'lucide-react';

function formatDateTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function InterviewCard({ interview, onEdit, onDelete }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-[#D97706]">
              {interview.round}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-600">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {formatDateTime(interview.scheduledAt)}
            </span>
          </div>

          {interview.location && (
            <p className="inline-flex items-center gap-1.5 text-xs text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              <span>{interview.location}</span>
            </p>
          )}

          {interview.meetingLink && (
            <div>
              <a
                href={interview.meetingLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:underline"
              >
                <Video className="h-3.5 w-3.5" />
                <span>Join Meeting</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}

          {interview.notes && (
            <p className="pt-1 text-sm text-slate-600">{interview.notes}</p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(interview)}
            aria-label={`Edit ${interview.round}`}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(interview.id)}
            aria-label={`Delete ${interview.round}`}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-[#DC2626]"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
