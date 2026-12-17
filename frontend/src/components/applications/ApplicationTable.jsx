import { Briefcase, Eye, Pencil, Trash2 } from 'lucide-react';
import ApplicationStatusBadge from './ApplicationStatusBadge';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ApplicationTable({
  applications = [],
  totalCount = 0,
  onView,
  onEdit,
  onDelete,
  onClearFilters,
}) {
  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
        <Briefcase className="h-10 w-10 text-slate-400" />
        <h3 className="mt-3 text-base font-semibold text-slate-900">
          {totalCount === 0
            ? 'No job applications yet'
            : 'No matching applications'}
        </h3>
        <p className="mt-1 max-w-sm text-sm text-[#64748B]">
          {totalCount === 0
            ? 'Click "+ Add Application" to start tracking your job search.'
            : 'Try adjusting your search query or status filter.'}
        </p>
        {totalCount > 0 && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            <tr>
              <th className="px-5 py-3.5">Company</th>
              <th className="px-5 py-3.5">Job Title</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Application Date</th>
              <th className="px-5 py-3.5">Location</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {applications.map((app) => (
              <tr
                key={app.id}
                className="transition-colors hover:bg-slate-50/80"
              >
                <td className="max-w-[180px] truncate px-5 py-3.5 font-semibold text-slate-900">
                  {app.companyName}
                </td>
                <td className="max-w-[220px] truncate px-5 py-3.5 text-slate-700">
                  {app.jobTitle}
                </td>
                <td className="px-5 py-3.5">
                  <ApplicationStatusBadge status={app.status} />
                </td>
                <td className="px-5 py-3.5 text-slate-600">
                  {formatDate(app.applicationDate)}
                </td>
                <td className="px-5 py-3.5 text-slate-600">
                  {app.location?.trim() ? app.location : 'Not specified'}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onView(app.id)}
                      aria-label={`View ${app.companyName} ${app.jobTitle}`}
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#2563EB]"
                      title="View details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(app)}
                      aria-label={`Edit ${app.companyName} ${app.jobTitle}`}
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(app)}
                      aria-label={`Delete ${app.companyName} ${app.jobTitle}`}
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-red-50 hover:text-[#DC2626]"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
