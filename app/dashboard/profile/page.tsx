export default function ProfilePage() {
  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Doctor Profile</h1>
      <div className="bg-white border border-slate-200 rounded-3xl p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 bg-slate-100 rounded-full border-4 border-white shadow-md overflow-hidden">
            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200" alt="Dr" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Dr. Alex Smith</h2>
            <p className="text-slate-500">Senior Cardiologist</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-12 bg-slate-50 rounded-xl border border-slate-100"></div>
          <div className="h-12 bg-slate-50 rounded-xl border border-slate-100"></div>
        </div>
      </div>
    </div>
  );
}