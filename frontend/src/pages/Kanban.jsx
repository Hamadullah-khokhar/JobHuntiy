export default function Kanban() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Kanban Board</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Visualize and update your job application pipeline across all six stages.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-[#64748B]">
          Six-column Kanban board (Wishlist, Applied, Interview, Offer, Rejected, Withdrawn) will appear here.
        </p>
      </div>
    </div>
  );
}
