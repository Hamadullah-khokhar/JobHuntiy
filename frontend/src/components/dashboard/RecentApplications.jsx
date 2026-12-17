import { ArrowRight, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusStyles = {
  Wishlist: 'bg-slate-100 text-slate-700',
  Applied: 'bg-blue-50 text-[#2563EB]',
  Interview: 'bg-amber-50 text-[#D97706]',
  Offer: 'bg-green-50 text-[#16A34A]',
  Rejected: 'bg-red-50 text-[#DC2626]',
  Withdrawn: 'bg-gray-100 text-gray-600',
};

function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function RecentApplications({ applications = [] }) {
  const recent = [...applications]
    .sort((a, b) => new Date(b.applicationDate) - new Date(a.applicationDate))
    .slice(0, 5);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-[#2563EB]" />
          <h2 className="text-base font-semibold text-slate-900">
            Recent Applications
          </h2>
        </div>

        <Link
          to="/applications"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
        >
          <span>View all</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center">
          <Briefcase className="h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            No applications yet
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Your most recent job applications will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="pb-3 pr-4">Company</th>
                <th className="pb-3 pr-4">Job Title</th>
                <th className="pb-3 pr-4">Date Applied</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recent.map((app) => (
                <tr
                  key={app.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="max-w-[160px] truncate py-3 pr-4 font-medium text-slate-900">
                    <Link
                      to={`/applications/${app.id}`}
                      className="hover:text-[#2563EB] hover:underline"
                    >
                      {app.companyName}
                    </Link>
                  </td>
                  <td className="max-w-[200px] truncate py-3 pr-4 text-slate-600">
                    <Link
                      to={`/applications/${app.id}`}
                      className="hover:text-[#2563EB] hover:underline"
                    >
                      {app.jobTitle}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 text-slate-500">
                    {formatDate(app.applicationDate)}
                  </td>
                  <td className="py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        statusStyles[app.status] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
