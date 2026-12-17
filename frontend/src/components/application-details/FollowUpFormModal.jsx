import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const INITIAL_FORM = {
  dueDate: new Date().toISOString().split('T')[0],
  note: '',
};

export default function FollowUpFormModal({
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
        dueDate: initialData.dueDate || new Date().toISOString().split('T')[0],
        note: initialData.note || '',
      });
    } else {
      setFormData({
        dueDate: new Date().toISOString().split('T')[0],
        note: '',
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
    if (!formData.dueDate || Number.isNaN(Date.parse(formData.dueDate))) {
      nextErrors.dueDate = 'Please select a valid due date.';
    }
    if (!formData.note.trim()) {
      nextErrors.note = 'Follow-up note is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      dueDate: formData.dueDate,
      note: formData.note.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="followup-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2
            id="followup-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            {isEditing ? 'Edit Follow-up' : 'Add Follow-up'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close follow-up modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
          <div>
            <label
              htmlFor="dueDate"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Due Date <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.dueDate && (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.dueDate}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="followup-note"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Note <span className="text-[#DC2626]">*</span>
            </label>
            <textarea
              id="followup-note"
              name="note"
              rows={3}
              value={formData.note}
              onChange={handleChange}
              placeholder="e.g. Email recruiter for feedback"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.note && (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.note}</p>
            )}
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
              Save Follow-up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
