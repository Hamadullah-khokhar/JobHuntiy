import { Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4">
      <div className="mb-6 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white">
          <Briefcase className="h-5 w-5" />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">
          JobTrack
        </span>
      </div>

      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Registration page placeholder. Authentication will be implemented later.
        </p>

        <div className="mt-6 flex items-center justify-between text-sm">
          <Link to="/login" className="font-medium text-[#2563EB] hover:underline">
            Already have an account?
          </Link>
          <Link to="/dashboard" className="font-medium text-[#64748B] hover:text-slate-900">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
