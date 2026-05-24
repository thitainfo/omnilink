import { MapPin, Clock, DollarSign, ArrowUpRight } from "lucide-react";

const jobs = [
  {
    title: "Senior Software Engineer",
    company: "TechVision Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$140k – $180k",
    tags: ["React", "Node.js", "AWS"],
    badge: "bg-blue-100 text-blue-700",
  },
  {
    title: "Financial Analyst",
    company: "Capital Partners LLC",
    location: "New York, NY",
    type: "Full-time",
    salary: "$95k – $120k",
    tags: ["Excel", "SQL", "CFA"],
    badge: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "UX/UI Designer",
    company: "Creative Studio Co.",
    location: "Remote",
    type: "Contract",
    salary: "$85k – $110k",
    tags: ["Figma", "Prototyping", "Design Systems"],
    badge: "bg-purple-100 text-purple-700",
  },
  {
    title: "Operations Manager",
    company: "Logistics Pro",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$80k – $100k",
    tags: ["Supply Chain", "Leadership", "ERP"],
    badge: "bg-orange-100 text-orange-700",
  },
];

export default function Jobs() {
  return (
    <section id="jobs" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-3">
            <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
              Job Posts
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              Explore Open Opportunities
            </h2>
          </div>
          <a
            href="#"
            className="shrink-0 text-sm font-semibold text-orange-500 hover:text-orange-600 inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            View All Jobs <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Job cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          {jobs.map((job) => (
            <div
              key={job.title + job.company}
              className="group bg-white border border-gray-100 hover:border-orange-200 hover:shadow-md rounded-2xl p-6 transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                {/* Company avatar */}
                <div className={`w-11 h-11 rounded-xl ${job.badge} flex items-center justify-center text-xs font-extrabold shrink-0`}>
                  {job.company.slice(0, 2).toUpperCase()}
                </div>
                <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  {job.type}
                </span>
              </div>

              <div className="mt-4 space-y-1">
                <h3 className="text-base font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-150">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-500 font-medium">{job.company}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} className="text-orange-400" /> {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} className="text-orange-400" /> {job.type}
                </span>
                <span className="flex items-center gap-1.5">
                  <DollarSign size={12} className="text-orange-400" /> {job.salary}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors cursor-pointer">
                  Apply Now →
                </button>
                <button className="text-xs text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                  Save Job
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
