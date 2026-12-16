import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const STATUSES = [
  'Wishlist',
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Withdrawn',
];

const INITIAL_FORM = {
  companyName: '',
  jobTitle: '',
  status: 'Wishlist',
  applicationDate: new Date().toISOString().split('T')[0],
  jobUrl: '',
  location: '',
  salaryRange: '',
  contactPerson: '',
  contactEmail: '',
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

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function ApplicationFormModal({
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
        companyName: initialData.companyName || '',
        jobTitle: initialData.jobTitle || '',
        status: initialData.status || 'Wishlist',
        applicationDate:
          initialData.applicationDate ||
          new Date().toISOString().split('T')[0],
        jobUrl: initialData.jobUrl || '',
        location: initialData.location || '',
        salaryRange: initialData.salaryRange || '',
        contactPerson: initialData.contactPerson || '',
        contactEmail: initialData.contactEmail || '',
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        ...INITIAL_FORM,
        applicationDate: new Date().toISOString().split('T')[0],
      });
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
    if (!formData.companyName.trim()) {
      nextErrors.companyName = 'Company name is required.';
    }
    if (!formData.jobTitle.trim()) {
      nextErrors.jobTitle = 'Job title is required.';
    }
    if (!formData.status) {
      nextErrors.status = 'Status is required.';
    }
    if (formData.jobUrl.trim() && !isValidUrl(formData.jobUrl.trim())) {
      nextErrors.jobUrl = 'Please enter a valid URL (starting with http:// or https://).';
    }
    if (
      formData.contactEmail.trim() &&
      !isValidEmail(formData.contactEmail.trim())
    ) {
      nextErrors.contactEmail = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      ...formData,
      companyName: formData.companyName.trim(),
      jobTitle: formData.jobTitle.trim(),
      jobUrl: formData.jobUrl.trim(),
      location: formData.location.trim(),
      salaryRange: formData.salaryRange.trim(),
      contactPerson: formData.contactPerson.trim(),
      contactEmail: formData.contactEmail.trim(),
      notes: formData.notes.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2
            id="application-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            {isEditing ? 'Edit Application' : 'Add Application'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Company Name */}
            <div>
              <label
                htmlFor="companyName"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Company Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. Stripe"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.companyName && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {errors.companyName}
                </p>
              )}
            </div>

            {/* Job Title */}
            <div>
              <label
                htmlFor="jobTitle"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Job Title <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="jobTitle"
                name="jobTitle"
                type="text"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="e.g. Frontend Engineer"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.jobTitle && (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.jobTitle}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="status"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Status <span className="text-[#DC2626]">*</span>
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {errors.status && (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.status}</p>
              )}
            </div>

            {/* Application Date */}
            <div>
              <label
                htmlFor="applicationDate"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Application Date
              </label>
              <input
                id="applicationDate"
                name="applicationDate"
                type="date"
                value={formData.applicationDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Location */}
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
                placeholder="e.g. Remote, New York, NY"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Salary Range */}
            <div>
              <label
                htmlFor="salaryRange"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Salary Range
              </label>
              <input
                id="salaryRange"
                name="salaryRange"
                type="text"
                value={formData.salaryRange}
                onChange={handleChange}
                placeholder="e.g. $120k - $150k"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Contact Person */}
            <div>
              <label
                htmlFor="contactPerson"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Contact Person
              </label>
              <input
                id="contactPerson"
                name="contactPerson"
                type="text"
                value={formData.contactPerson}
                onChange={handleChange}
                placeholder="e.g. Alex Rivera"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Contact Email */}
            <div>
              <label
                htmlFor="contactEmail"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Contact Email
              </label>
              <input
                id="contactEmail"
                name="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={handleChange}
                placeholder="e.g. alex@company.com"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.contactEmail && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {errors.contactEmail}
                </p>
              )}
            </div>
          </div>

          {/* Job URL */}
          <div>
            <label
              htmlFor="jobUrl"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Job URL
            </label>
            <input
              id="jobUrl"
              name="jobUrl"
              type="url"
              value={formData.jobUrl}
              onChange={handleChange}
              placeholder="https://company.com/jobs/123"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.jobUrl && (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.jobUrl}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="notes"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any relevant notes, referral details, or next steps..."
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
              Save Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
