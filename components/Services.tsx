import { Search, Users, Briefcase, Star, Clock, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Direct Hire Solutions",
    desc: "We identify and place the right permanent talent for your critical roles, ensuring long-term team success.",
  },
  {
    icon: Users,
    title: "Recruitment Expertise",
    desc: "Leverage our deep industry knowledge and extensive network to find exceptional candidates fast.",
  },
  {
    icon: Briefcase,
    title: "Temp-to-Hire",
    desc: "Evaluate candidates on the job before making a permanent commitment — reduce hiring risk.",
  },
  {
    icon: Clock,
    title: "Temporary Staffing",
    desc: "Scale your workforce up or down with flexible staffing solutions tailored to your business cycles.",
  },
  {
    icon: Star,
    title: "Executive Search",
    desc: "Confidential executive recruitment for C-suite and senior leadership positions across industries.",
  },
  {
    icon: CheckCircle,
    title: "Contract Staffing",
    desc: "Specialized contract professionals for project-based or skills-gap work without long-term obligations.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#F8F9FA] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Comprehensive Staffing Solutions
          </h2>
          <p className="text-gray-500 leading-relaxed">
            From direct hire to executive search, we offer end-to-end recruitment services that
            align talent with opportunity.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors duration-200">
                  <Icon
                    size={22}
                    className="text-orange-500 group-hover:text-white transition-colors duration-200"
                    strokeWidth={1.7}
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
