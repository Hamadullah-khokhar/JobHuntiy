import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import KanbanBoard from '../components/kanban/KanbanBoard';
import { useApplications } from '../context/ApplicationsContext';

export default function Kanban() {
  const { applications, updateApplicationStatus } = useApplications();
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleStatusChange = (id, newStatus) => {
    const targetApp = applications.find((app) => app.id === id);
    if (!targetApp || targetApp.status === newStatus) return;

    updateApplicationStatus(id, newStatus);
    setToastMessage(
      `Moved ${targetApp.companyName} (${targetApp.jobTitle}) to ${newStatus}.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Kanban Board</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Drag and drop applications across stages or use the status selector on any card.
        </p>
      </div>

      {/* Status change toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-[#16A34A] shadow-sm"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
            className="rounded p-1 hover:bg-green-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Six-column Kanban board */}
      <KanbanBoard
        applications={applications}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
