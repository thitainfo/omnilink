
const team = [
  {
    name: "Sameer Rizvi",
    role: "Senior Consultant",
    initials: "SR",
    bg: "bg-orange-100",
    text: "text-orange-700",
    accent: "from-orange-50",
  },
  {
    name: "Arshin Kulkarni",
    role: "VP, Finance",
    initials: "AK",
    bg: "bg-blue-100",
    text: "text-blue-700",
    accent: "from-blue-50",
  },
  {
    name: "Rachin Ravindra",
    role: "Senior Consultant",
    initials: "RR",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    accent: "from-emerald-50",
  },
];

export default function Team() {
  return (
    <section id="projects" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
            Our Team
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Get to Know Our Professionals
          </h2>
          <p className="text-gray-500 leading-relaxed">
            We take pride in fostering a collaborative environment where innovation thrives and
            clients receive personalized attention at every step.
          </p>
        </div>

        {/* Team cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="group bg-white rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow duration-200 overflow-hidden"
            >
              {/* Avatar area */}
              <div className={`bg-gradient-to-b ${member.accent} to-white h-40 flex items-end justify-center pb-0`}>
                <div
                  className={`w-24 h-24 rounded-full ${member.bg} ${member.text} text-2xl font-extrabold flex items-center justify-center ring-4 ring-white shadow-md`}
                >
                  {member.initials}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 text-center space-y-2 pt-4">
                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-500 font-medium">{member.role}</p>

                {/* Social links */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-orange-500 flex items-center justify-center transition-colors duration-150 cursor-pointer group/btn"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover/btn:text-white" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </button>
                  <button
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-orange-500 flex items-center justify-center transition-colors duration-150 cursor-pointer group/btn"
                    aria-label={`${member.name} X / Twitter`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover/btn:text-white" aria-hidden="true">
                      <path d="M4 4l16 16M4 20 20 4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
