import {
  ArrowLeft,
  Calendar,
  DollarSign,
  ExternalLink,
  Mail,
  MapPin,
  Pencil,
  Trash2,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import FollowUpFormModal from '../components/application-details/FollowUpFormModal';
import FollowUpList from '../components/application-details/FollowUpList';
import InterviewFormModal from '../components/application-details/InterviewFormModal';
import InterviewTimeline from '../components/application-details/InterviewTimeline';
import ApplicationFormModal from '../components/applications/ApplicationFormModal';
import ApplicationStatusBadge from '../components/applications/ApplicationStatusBadge';
import DeleteApplicationModal from '../components/applications/DeleteApplicationModal';
import { useApplications } from '../context/ApplicationsContext';

const STATUSES = [
  'Wishlist',
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Withdrawn',
];

function formatDate(dateStr) {
  if (!dateStr) return 'Not specified';
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}`;
}

export default function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    applications,
    updateApplication,
    updateApplicationStatus,
    deleteApplication,
    interviews: allInterviews,
    addInterview,
    updateInterview,
    deleteInterview,
    followUps: allFollowUps,
    addFollowUp,
    updateFollowUp,
    toggleFollowUp,
    deleteFollowUp,
  } = useApplications();

  const application = applications.find((app) => app.id === id);

  // Application edit & delete modals
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Shared interviews & follow-ups filtered for this application
  const interviews = allInterviews.filter((item) => item.applicationId === id);
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);
  const [editingInterview, setEditingInterview] = useState(null);

  const followUps = allFollowUps.filter((item) => item.applicationId === id);
  const [isFollowUpModalOpen, setIsFollowUpModalOpen] = useState(false);
  const [editingFollowUp, setEditingFollowUp] = useState(null);

  if (!application) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          Application not found
        </h2>
        <p className="mt-2 max-w-md text-sm text-[#64748B]">
          The job application you are looking for does not exist or may have
          been deleted.
        </p>
        <Link
          to="/applications"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Applications</span>
        </Link>
      </div>
    );
  }

  // Application handlers
  const handleSaveApplication = (formData) => {
    updateApplication(application.id, formData);
    setIsEditOpen(false);
  };

  const handleConfirmDelete = (appId) => {
    deleteApplication(appId);
    setIsDeleteOpen(false);
    navigate('/applications');
  };

  // Interview handlers
  const handleSaveInterview = (data) => {
    if (editingInterview) {
      updateInterview(editingInterview.id, data);
    } else {
      addInterview(application.id, data);
    }
    setIsInterviewModalOpen(false);
    setEditingInterview(null);
  };

  const handleDeleteInterview = (interviewId) => {
    deleteInterview(interviewId);
  };

  // Follow-up handlers
  const handleSaveFollowUp = (data) => {
    if (editingFollowUp) {
      updateFollowUp(editingFollowUp.id, data);
    } else {
      addFollowUp(application.id, data);
    }
    setIsFollowUpModalOpen(false);
    setEditingFollowUp(null);
  };

  const handleToggleFollowUp = (followUpId) => {
    toggleFollowUp(followUpId);
  };

  const handleDeleteFollowUp = (followUpId) => {
    deleteFollowUp(followUpId);
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/applications"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Applications</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit Application</span>
          </button>
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Application overview card */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-900">
                {application.companyName}
              </h2>
              <ApplicationStatusBadge status={application.status} />
            </div>
            <p className="mt-1 text-base font-medium text-slate-600">
              {application.jobTitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="detail-status"
              className="text-xs font-medium text-[#64748B]"
            >
              Status:
            </label>
            <select
              id="detail-status"
              value={application.status}
              onChange={(e) =>
                updateApplicationStatus(application.id, e.target.value)
              }
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Metadata grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-center gap-2.5 text-slate-700">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
            <span>
              <strong className="font-medium text-slate-900">Applied:</strong>{' '}
              {formatDate(application.applicationDate)}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700">
            <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
            <span>
              <strong className="font-medium text-slate-900">Location:</strong>{' '}
              {application.location || 'Not specified'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700">
            <DollarSign className="h-4 w-4 shrink-0 text-slate-400" />
            <span>
              <strong className="font-medium text-slate-900">Salary:</strong>{' '}
              {application.salaryRange || 'Not specified'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700">
            <User className="h-4 w-4 shrink-0 text-slate-400" />
            <span>
              <strong className="font-medium text-slate-900">Contact:</strong>{' '}
              {application.contactPerson || 'Not specified'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700">
            <Mail className="h-4 w-4 shrink-0 text-slate-400" />
            <span>
              <strong className="font-medium text-slate-900">Email:</strong>{' '}
              {application.contactEmail || 'Not specified'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700">
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
            {application.jobUrl ? (
              <a
                href={application.jobUrl}
                target="_blank"
                rel="noreferrer"
                className="truncate font-medium text-[#2563EB] hover:underline"
              >
                View Job Posting
              </a>
            ) : (
              <span>No job URL provided</span>
            )}
          </div>
        </div>

        {/* Notes */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <h3 className="text-sm font-semibold text-slate-900">Notes</h3>
          <p className="mt-1.5 whitespace-pre-line text-sm text-slate-600">
            {application.notes?.trim()
              ? application.notes
              : 'No notes added for this application yet.'}
          </p>
        </div>
      </section>

      {/* Interviews & Follow-ups */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <InterviewTimeline
          interviews={interviews}
          onAdd={() => {
            setEditingInterview(null);
            setIsInterviewModalOpen(true);
          }}
          onEdit={(item) => {
            setEditingInterview(item);
            setIsInterviewModalOpen(true);
          }}
          onDelete={handleDeleteInterview}
        />

        <FollowUpList
          followUps={followUps}
          onAdd={() => {
            setEditingFollowUp(null);
            setIsFollowUpModalOpen(true);
          }}
          onEdit={(item) => {
            setEditingFollowUp(item);
            setIsFollowUpModalOpen(true);
          }}
          onToggleComplete={handleToggleFollowUp}
          onDelete={handleDeleteFollowUp}
        />
      </div>

      {/* Modals */}
      <ApplicationFormModal
        isOpen={isEditOpen}
        initialData={application}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveApplication}
      />

      <DeleteApplicationModal
        application={isDeleteOpen ? application : null}
        onCancel={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
      />

      <InterviewFormModal
        isOpen={isInterviewModalOpen}
        initialData={editingInterview}
        onClose={() => {
          setIsInterviewModalOpen(false);
          setEditingInterview(null);
        }}
        onSave={handleSaveInterview}
      />

      <FollowUpFormModal
        isOpen={isFollowUpModalOpen}
        initialData={editingFollowUp}
        onClose={() => {
          setIsFollowUpModalOpen(false);
          setEditingFollowUp(null);
        }}
        onSave={handleSaveFollowUp}
      />
    </div>
  );
}
