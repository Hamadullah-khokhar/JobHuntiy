import { CheckCircle2, Eye, EyeOff, Lock, User } from 'lucide-react';
import { useState } from 'react';
import { mockWeeklyGoal } from '../data/dashboardData';

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function Profile() {
  // Personal Information state (frontend-only until backend integration)
  const [profileForm, setProfileForm] = useState({
    name: 'Jane Doe',
    email: 'jane@example.com',
    weeklyApplicationGoal: String(mockWeeklyGoal.weeklyApplicationGoal),
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileSuccess, setProfileSuccess] = useState('');

  // Change Password state (frontend-only until backend integration)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
    if (profileErrors[name]) {
      setProfileErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (profileSuccess) setProfileSuccess('');
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!profileForm.name.trim()) {
      nextErrors.name = 'Full name is required.';
    }
    if (!profileForm.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!isValidEmail(profileForm.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const goalNum = Number(profileForm.weeklyApplicationGoal);
    if (
      profileForm.weeklyApplicationGoal === '' ||
      !Number.isInteger(goalNum) ||
      goalNum < 1
    ) {
      nextErrors.weeklyApplicationGoal =
        'Weekly application goal must be a positive whole number.';
    }

    setProfileErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setProfileSuccess(
      'Profile changes validated locally (frontend-only preview; not persisted to backend yet).'
    );
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (passwordSuccess) setPasswordSuccess('');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!passwordForm.currentPassword) {
      nextErrors.currentPassword = 'Current password is required.';
    }
    if (!passwordForm.newPassword) {
      nextErrors.newPassword = 'New password is required.';
    } else if (passwordForm.newPassword.length < 8) {
      nextErrors.newPassword =
        'New password must be at least 8 characters long.';
    }
    if (!passwordForm.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your new password.';
    } else if (passwordForm.confirmPassword !== passwordForm.newPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setPasswordErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setPasswordSuccess(
      'Password validated locally (frontend-only preview; not persisted to backend yet).'
    );
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Profile & Settings
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Manage your personal information, weekly application goal, and password settings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Personal Information Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <User className="h-5 w-5 text-[#2563EB]" />
            <h3 className="text-base font-semibold text-slate-900">
              Personal Information
            </h3>
          </div>

          {profileSuccess && (
            <div
              role="status"
              className="mb-4 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-[#16A34A]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{profileSuccess}</span>
            </div>
          )}

          <form onSubmit={handleProfileSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="profile-name"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Full Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="profile-name"
                name="name"
                type="text"
                value={profileForm.name}
                onChange={handleProfileChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {profileErrors.name && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {profileErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Email Address <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="profile-email"
                name="email"
                type="email"
                value={profileForm.email}
                onChange={handleProfileChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {profileErrors.email && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {profileErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="profile-goal"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Weekly Application Goal <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="profile-goal"
                name="weeklyApplicationGoal"
                type="number"
                min="1"
                step="1"
                value={profileForm.weeklyApplicationGoal}
                onChange={handleProfileChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {profileErrors.weeklyApplicationGoal && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {profileErrors.weeklyApplicationGoal}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </section>

        {/* Change Password Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <Lock className="h-5 w-5 text-[#2563EB]" />
            <h3 className="text-base font-semibold text-slate-900">
              Change Password
            </h3>
          </div>

          {passwordSuccess && (
            <div
              role="status"
              className="mb-4 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-[#16A34A]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{passwordSuccess}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="currentPassword"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Current Password <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <input
                  id="currentPassword"
                  name="currentPassword"
                  type={showPasswords.current ? 'text' : 'password'}
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  className="w-full rounded-lg border border-slate-200 py-2 pl-3 pr-10 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPasswords((prev) => ({
                      ...prev,
                      current: !prev.current,
                    }))
                  }
                  aria-label={
                    showPasswords.current
                      ? 'Hide current password'
                      : 'Show current password'
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPasswords.current ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {passwordErrors.currentPassword && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {passwordErrors.currentPassword}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="newPassword"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                New Password <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <input
                  id="newPassword"
                  name="newPassword"
                  type={showPasswords.new ? 'text' : 'password'}
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  className="w-full rounded-lg border border-slate-200 py-2 pl-3 pr-10 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPasswords((prev) => ({ ...prev, new: !prev.new }))
                  }
                  aria-label={
                    showPasswords.new
                      ? 'Hide new password'
                      : 'Show new password'
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPasswords.new ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {passwordErrors.newPassword && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {passwordErrors.newPassword}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Confirm New Password <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPasswords.confirm ? 'text' : 'password'}
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  className="w-full rounded-lg border border-slate-200 py-2 pl-3 pr-10 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPasswords((prev) => ({
                      ...prev,
                      confirm: !prev.confirm,
                    }))
                  }
                  aria-label={
                    showPasswords.confirm
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPasswords.confirm ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {passwordErrors.confirmPassword && (
                <p className="mt-1 text-xs text-[#DC2626]">
                  {passwordErrors.confirmPassword}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Update Password
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
