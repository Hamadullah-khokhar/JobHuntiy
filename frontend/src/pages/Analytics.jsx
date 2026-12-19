import {
  Award,
  BarChart3,
  Briefcase,
  CalendarRange,
  Send,
  TrendingUp,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import StatusDistributionChart from '../components/analytics/StatusDistributionChart';
import WeeklyActivityChart from '../components/analytics/WeeklyActivityChart';
import StatCard from '../components/dashboard/StatCard';
import { useApplications } from '../context/ApplicationsContext';

const ALL_STATUSES = [
  'Wishlist',
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Withdrawn',
];

function getWeekStart(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  return d;
}

function formatWeekLabel(date) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function Analytics() {
  const { applications } = useApplications();

  const metrics = useMemo(() => {
    const total = applications.length;
    const submitted = applications.filter((app) => app.status !== 'Wishlist');
    const submittedCount = submitted.length;

    const interviewOrOfferCount = submitted.filter(
      (app) => app.status === 'Interview' || app.status === 'Offer'
    ).length;
    const offerCount = submitted.filter((app) => app.status === 'Offer').length;

    const interviewRate =
      submittedCount > 0
        ? ((interviewOrOfferCount / submittedCount) * 100).toFixed(1)
        : '0.0';

    const offerRate =
      submittedCount > 0
        ? ((offerCount / submittedCount) * 100).toFixed(1)
        : '0.0';

    let avgPerWeek = '0.0';
    const validSubmittedDates = submitted
      .map((app) => new Date(`${app.applicationDate}T00:00:00`))
      .filter((d) => !Number.isNaN(d.getTime()));

    if (submittedCount > 0 && validSubmittedDates.length > 0) {
      const firstDate = new Date(
        Math.min(...validSubmittedDates.map((d) => d.getTime()))
      );
      const now = new Date();
      const msPerWeek = 7 * 24 * 60 * 60 * 1000;
      const activeWeeks = Math.max(1, Math.ceil((now - firstDate) / msPerWeek));
      avgPerWeek = (submittedCount / activeWeeks).toFixed(1);
    } else if (submittedCount > 0) {
      avgPerWeek = submittedCount.toFixed(1);
    }

    return {
      total,
      submittedCount,
      interviewRate,
      offerRate,
      avgPerWeek,
    };
  }, [applications]);

  const statusDistribution = useMemo(() => {
    return ALL_STATUSES.map((status) => ({
      status,
      count: applications.filter((app) => app.status === status).length,
    }));
  }, [applications]);

  const weeklyActivity = useMemo(() => {
    const submitted = applications.filter(
      (app) => app.status !== 'Wishlist' && app.applicationDate
    );

    const countsByWeek = new Map();
    submitted.forEach((app) => {
      const parsed = new Date(`${app.applicationDate}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) return;
      const weekStart = getWeekStart(parsed);
      const key = weekStart.toISOString().split('T')[0];
      countsByWeek.set(key, (countsByWeek.get(key) || 0) + 1);
    });

    const currentWeekStart = getWeekStart(new Date());
    const weeks = [];
    for (let i = 5; i >= 0; i -= 1) {
      const weekDate = new Date(currentWeekStart);
      weekDate.setDate(currentWeekStart.getDate() - i * 7);
      const key = weekDate.toISOString().split('T')[0];
      weeks.push({
        weekLabel: formatWeekLabel(weekDate),
        count: countsByWeek.get(key) || 0,
      });
    }

    return weeks;
  }, [applications]);

  if (applications.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Track your application volume, status distribution, and conversion rates.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <BarChart3 className="h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            No application data yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-[#64748B]">
            Add job applications to populate your status distribution, weekly activity, and conversion metrics.
          </p>
          <Link
            to="/applications"
            className="mt-5 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Go to Applications
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Track your application volume, status distribution, and conversion rates.
        </p>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Total Applications"
          value={metrics.total}
          description="Across all six statuses"
          icon={Briefcase}
          iconBgClass="bg-blue-50 text-[#2563EB]"
        />
        <StatCard
          title="Submitted"
          value={metrics.submittedCount}
          description="Excludes Wishlist"
          icon={Send}
          iconBgClass="bg-slate-100 text-slate-700"
        />
        <StatCard
          title="Interview Rate"
          value={`${metrics.interviewRate}%`}
          description="Interview + Offer / Submitted"
          icon={TrendingUp}
          iconBgClass="bg-amber-50 text-[#D97706]"
        />
        <StatCard
          title="Offer Rate"
          value={`${metrics.offerRate}%`}
          description="Offers / Submitted"
          icon={Award}
          iconBgClass="bg-green-50 text-[#16A34A]"
        />
        <StatCard
          title="Avg / Week"
          value={metrics.avgPerWeek}
          description="Submitted per active week"
          icon={CalendarRange}
          iconBgClass="bg-blue-50 text-[#2563EB]"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <StatusDistributionChart data={statusDistribution} />
        <WeeklyActivityChart
          data={weeklyActivity}
          hasSubmitted={metrics.submittedCount > 0}
        />
      </div>
    </div>
  );
}
