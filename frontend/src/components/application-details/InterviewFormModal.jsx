import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const INITIAL_FORM = {
  round: '',
  scheduledAt: '',
  meetingLink: '',
  location: '',
  notes: '',
};

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function InterviewFormModal({
  isOpen,
  initialData,
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setFormData({
        round: initialData.round || '',
        scheduledAt: initialData.scheduledAt
          ? initialData.scheduledAt.slice(0, 16)
          : '',
        meetingLink: initialData.meetingLink || '',
        location: initialData.location || '',
        notes: initialData.notes || '',
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setErrors({});
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.round.trim()) {
      nextErrors.round = 'Interview round is required.';
    }
    if (!formData.scheduledAt || Number.isNaN(Date.parse(formData.scheduledAt))) {
      nextErrors.scheduledAt = 'Please provide a valid date and time.';
    }
    if (
      formData.meetingLink.trim() &&
      !isValidUrl(formData.meetingLink.trim())
    ) {
      nextErrors.meetingLink =
        'Please enter a valid URL (starting with http:// or https://).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      round: formData.round.trim(),
      scheduledAt: formData.scheduledAt,
      meetingLink: formData.meetingLink.trim() || null,
      location: formData.location.trim() || null,
      notes: formData.notes.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interview-modal-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2
            id="interview-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            {isEditing ? 'Edit Interview' : 'Add Interview'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close interview modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
          <div>
            <label
              htmlFor="round"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Interview Round <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="round"
              name="round"
              type="text"
              value={formData.round}
              onChange={handleChange}
              placeholder="e.g. Technical Round, Final Onsite"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.round && (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.round}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="scheduledAt"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Date & Time <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="scheduledAt"
              name="scheduledAt"
              type="datetime-local"
              value={formData.scheduledAt}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.scheduledAt && (
              <p className="mt-1 text-xs text-[#DC2626]">
                {errors.scheduledAt}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="meetingLink"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Meeting Link
            </label>
            <input
              id="meetingLink"
              name="meetingLink"
              type="url"
              value={formData.meetingLink}
              onChange={handleChange}
              placeholder="https://meet.google.com/..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.meetingLink && (
              <p className="mt-1 text-xs text-[#DC2626]">
                {errors.meetingLink}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="location"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. San Francisco HQ or Remote"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="interview-notes"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Notes
            </label>
            <textarea
              id="interview-notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Topics to prepare, interviewer names..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Save Interview
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
