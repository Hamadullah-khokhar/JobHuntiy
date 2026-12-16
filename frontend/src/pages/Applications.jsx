import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApplicationFilters from '../components/applications/ApplicationFilters';
import ApplicationFormModal from '../components/applications/ApplicationFormModal';
import ApplicationSummary from '../components/applications/ApplicationSummary';
import ApplicationTable from '../components/applications/ApplicationTable';
import DeleteApplicationModal from '../components/applications/DeleteApplicationModal';
import { mockApplications } from '../data/dashboardData';

export default function Applications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState(() => [...mockApplications]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');
  const [sortOrder, setSortOrder] = useState('newest');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [deletingApplication, setDeletingApplication] = useState(null);

  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return applications
      .filter((app) => {
        const matchesQuery =
          query === '' ||
          app.companyName.toLowerCase().includes(query) ||
          app.jobTitle.toLowerCase().includes(query);

        const matchesStatus =
          selectedStatus === 'All Statuses' || app.status === selectedStatus;

        return matchesQuery && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(a.applicationDate || 0).getTime();
        const dateB = new Date(b.applicationDate || 0).getTime();
        return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
      });
  }, [applications, searchQuery, selectedStatus, sortOrder]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedStatus('All Statuses');
    setSortOrder('newest');
  };

  const handleOpenAdd = () => {
    setEditingApplication(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (app) => {
    setEditingApplication(app);
    setIsFormOpen(true);
  };

  const handleSaveApplication = (formData) => {
    if (editingApplication) {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === editingApplication.id ? { ...app, ...formData } : app
        )
      );
    } else {
      const newApp = {
        ...formData,
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? `app-${crypto.randomUUID()}`
            : `app-${Date.now()}`,
      };
      setApplications((prev) => [newApp, ...prev]);
    }
    setIsFormOpen(false);
    setEditingApplication(null);
  };

  const handleConfirmDelete = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
    setDeletingApplication(null);
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Applications</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Manage and track all of your job applications, statuses, and details.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          <span>Add Application</span>
        </button>
      </div>

      {/* Summary counts */}
      <ApplicationSummary applications={applications} />

      {/* Search, filter & sort */}
      <ApplicationFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        onClearFilters={handleClearFilters}
      />

      {/* Applications table */}
      <ApplicationTable
        applications={filteredApplications}
        totalCount={applications.length}
        onView={(id) => navigate(`/applications/${id}`)}
        onEdit={handleOpenEdit}
        onDelete={(app) => setDeletingApplication(app)}
        onClearFilters={handleClearFilters}
      />

      {/* Add / Edit modal */}
      <ApplicationFormModal
        isOpen={isFormOpen}
        initialData={editingApplication}
        onClose={() => {
          setIsFormOpen(false);
          setEditingApplication(null);
        }}
        onSave={handleSaveApplication}
      />

      {/* Delete confirmation modal */}
      <DeleteApplicationModal
        application={deletingApplication}
        onCancel={() => setDeletingApplication(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
