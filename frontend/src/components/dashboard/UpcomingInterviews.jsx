import { Calendar, Clock, ExternalLink, MapPin, Video } from 'lucide-react';

function formatInterviewDateTime(isoString) {
  const date = new Date(isoString);
  return {
    dateLabel: date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }),
    timeLabel: date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }),
  };
}

export default function UpcomingInterviews({ interviews = [] }) {
  const sortedInterviews = [...interviews].sort(
    (a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt)
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-[#2563EB]" />
          <h2 className="text-base font-semibold text-slate-900">
            Upcoming Interviews
          </h2>
        </div>
        <span className="text-xs font-medium text-[#64748B]">
          {sortedInterviews.length} scheduled
        </span>
      </div>

      {sortedInterviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center">
          <Calendar className="h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            No upcoming interviews
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Scheduled interview rounds will appear here in chronological order.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {sortedInterviews.map((interview) => {
            const { dateLabel, timeLabel } = formatInterviewDateTime(
              interview.scheduledAt
            );

            return (
              <li
                key={interview.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 p-3.5 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-sm font-semibold text-slate-900">
                      {interview.companyName}
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-[#D97706]">
                      {interview.round}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#64748B]">
                    {interview.jobTitle}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {dateLabel} at {timeLabel}
                    </span>
                    {interview.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {interview.location}
                      </span>
                    )}
                  </div>
                </div>

                {interview.meetingLink && (
                  <a
                    href={interview.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:bg-blue-50"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Join</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
