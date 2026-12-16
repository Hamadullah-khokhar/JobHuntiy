import { AlertTriangle, X } from 'lucide-react';

export default function DeleteApplicationModal({
  application,
  onCancel,
  onConfirm,
}) {
  if (!application) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#DC2626]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2
              id="delete-modal-title"
              className="text-lg font-semibold text-slate-900"
            >
              Delete Application
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm text-slate-600">
          Are you sure you want to delete{' '}
          <strong className="font-semibold text-slate-900">
            {application.companyName} — {application.jobTitle}
          </strong>
          ?
        </p>

        <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-[#DC2626]">
          Deleting this application will also delete its associated interviews
          and follow-up reminders when backend persistence is implemented.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(application.id)}
            className="rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
}
