import { Award, Bell, Briefcase, CalendarClock } from 'lucide-react';
import { useState } from 'react';
import PendingFollowUps from '../components/dashboard/PendingFollowUps';
import RecentApplications from '../components/dashboard/RecentApplications';
import StatCard from '../components/dashboard/StatCard';
import UpcomingInterviews from '../components/dashboard/UpcomingInterviews';
import WeeklyGoal from '../components/dashboard/WeeklyGoal';
import {
  mockApplications,
  mockFollowUps,
  mockInterviews,
  mockWeeklyGoal,
} from '../data/dashboardData';

export default function Dashboard() {
  const [followUps, setFollowUps] = useState(mockFollowUps);

  const handleToggleFollowUp = (id) => {
    setFollowUps((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  // KPI calculations matching PROJECT_REQUIREMENTS.md & UI_UX_DESIGN.md
  const totalApplications = mockApplications.length;
  const activeInterviews = mockApplications.filter(
    (app) => app.status === 'Interview'
  ).length;
  const offers = mockApplications.filter(
    (app) => app.status === 'Offer'
  ).length;
  const pendingFollowUps = followUps.filter((item) => !item.isCompleted).length;

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Overview of your job search KPIs, upcoming interviews, and pending follow-up reminders.
        </p>
      </div>

      {/* Four KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={totalApplications}
          description="Across all six statuses"
          icon={Briefcase}
          iconBgClass="bg-blue-50 text-[#2563EB]"
        />
        <StatCard
          title="Active Interviews"
          value={activeInterviews}
          description="Applications in Interview stage"
          icon={CalendarClock}
          iconBgClass="bg-amber-50 text-[#D97706]"
        />
        <StatCard
          title="Offers"
          value={offers}
          description="Applications with Offer status"
          icon={Award}
          iconBgClass="bg-green-50 text-[#16A34A]"
        />
        <StatCard
          title="Pending Follow-ups"
          value={pendingFollowUps}
          description="Incomplete reminders"
          icon={Bell}
          iconBgClass="bg-red-50 text-[#DC2626]"
        />
      </div>

      {/* Two-column section: Upcoming Interviews & Pending Follow-ups */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UpcomingInterviews interviews={mockInterviews} />
        <PendingFollowUps
          followUps={followUps}
          onToggleComplete={handleToggleFollowUp}
        />
      </div>

      {/* Recent Applications & Weekly Goal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentApplications applications={mockApplications} />
        </div>
        <div>
          <WeeklyGoal
            submittedThisWeek={mockWeeklyGoal.submittedThisWeek}
            weeklyApplicationGoal={mockWeeklyGoal.weeklyApplicationGoal}
          />
        </div>
      </div>
    </div>
  );
}
