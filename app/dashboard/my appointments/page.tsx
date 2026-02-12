export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Patient Appointments</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
          + Schedule New
        </button>
      </div>
      <div className="bg-white border border-slate-200 rounded-3xl h-[60vh] flex items-center justify-center text-slate-400 border-dashed">
        List of appointments will appear here...
      </div>
    </div>
  );
}