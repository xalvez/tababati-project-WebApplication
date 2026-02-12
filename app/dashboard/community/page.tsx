export default function CommunityHub() {
  const posts = [
    {
      id: 1,
      author: "Dr. Sarah Jenkins",
      specialty: "Neurology",
      content: "Just read a fascinating study on neuroplasticity in post-stroke recovery. Has anyone implemented the new VR protocols yet?",
      likes: 24,
      comments: 8,
      time: "2h ago"
    },
    {
      id: 2,
      author: "Dr. James Wong",
      specialty: "Pediatrics",
      content: "Looking for recommendations for a child-friendly clinic management software that integrates well with telehealth.",
      likes: 12,
      comments: 15,
      time: "5h ago"
    }
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
      {/* Main Feed */}
      <div className="xl:col-span-3 space-y-6">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Community Hub</h1>
            <p className="text-slate-500">Connect and share insights with fellow practitioners</p>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
            Start Discussion
          </button>
        </header>

        {/* Post Input (Visual Only) */}
        <div className="bg-white border border-slate-200 rounded-3xl p-4 flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold">A</div>
          <input 
            type="text" 
            placeholder="Share an update or ask a question..." 
            className="flex-1 bg-slate-50 border-none rounded-2xl py-3 px-5 text-sm outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Feed Posts */}
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white border border-slate-200 rounded-3xl p-6 hover:border-blue-200 transition-colors shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-slate-100 rounded-full overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${post.id}`} alt="avatar" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{post.author}</h3>
                    <p className="text-xs text-blue-600 font-semibold">{post.specialty}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 font-medium">{post.time}</span>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">
                {post.content}
              </p>
              <div className="flex gap-6 border-t border-slate-50 pt-4">
                <button className="flex items-center gap-2 text-slate-400 hover:text-blue-600 text-sm font-medium transition-colors">
                  <span>👍</span> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-slate-400 hover:text-blue-600 text-sm font-medium transition-colors">
                  <span>💬</span> {post.comments} Comments
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar - Suggested Communities */}
      <div className="hidden xl:block space-y-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-4">Top Communities</h2>
          <div className="space-y-4">
            {["Cardiology Hub", "Digital Health", "Medical Ethics"].map((group) => (
              <div key={group} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-xs group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    ⚕️
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{group}</span>
                </div>
                <span className="text-xs text-blue-600 opacity-0 group-hover:opacity-100 font-bold">Join</span>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-slate-500 hover:text-blue-600 font-bold border border-slate-100 rounded-xl hover:bg-slate-50 transition-all">
            Browse All
          </button>
        </div>
      </div>
    </div>
  );
}