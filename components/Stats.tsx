import { FileText, Award, Users } from "lucide-react";

const stats = [
  { icon: FileText, value: "100%", label: "Clients", bg: "bg-orange-50", iconColor: "text-orange-500" },
  { icon: Award, value: "100%", label: "Team Advisors", bg: "bg-gray-50", iconColor: "text-gray-600" },
  { icon: Users, value: "100+", label: "Years Experience", bg: "bg-gray-50", iconColor: "text-gray-600" },
];

export default function Stats() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Stats column */}
        <div className="space-y-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className={`${s.bg} rounded-xl p-6 flex items-center gap-6 border border-gray-100`}
              >
                <div className={`${s.iconColor} shrink-0`}>
                  <Icon size={40} strokeWidth={1.4} />
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-gray-900">{s.value}</p>
                  <p className="text-sm font-medium text-gray-500 mt-0.5">{s.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why Choose Us column */}
        <div className="space-y-6">
          {/* Image placeholder */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
            <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <rect width="480" height="360" fill="#F1F5F9" />
              {/* Table */}
              <rect x="120" y="200" width="240" height="12" rx="6" fill="#CBD5E1" />
              <rect x="140" y="212" width="200" height="100" rx="4" fill="#E2E8F0" />
              {/* People around table */}
              <circle cx="180" cy="170" r="30" fill="#FDE68A" />
              <rect x="155" y="200" width="50" height="40" rx="8" fill="#FDBA74" />
              <circle cx="300" cy="150" r="30" fill="#FBCFE8" />
              <rect x="275" y="180" width="50" height="50" rx="8" fill="#F9A8D4" />
              <circle cx="390" cy="175" r="26" fill="#BAE6FD" />
              <rect x="368" y="200" width="44" height="40" rx="8" fill="#7DD3FC" />
              {/* Tablet in hand */}
              <rect x="285" y="165" width="30" height="40" rx="4" fill="#1E293B" />
              <rect x="288" y="168" width="24" height="34" rx="2" fill="#38BDF8" />
            </svg>
          </div>
        </div>
      </div>

      {/* Why Choose Us (right side full-width row on large screens) */}
      <div className="mt-12 grid lg:grid-cols-2 gap-12 items-center">
        <div className="hidden lg:block" /> {/* spacer */}
        <div className="space-y-6">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Choose Excellence Elevate Your Hiring Experience
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Our team of industry experts is dedicated to understanding your unique needs and
            delivering tailored solutions that propel your business forward.
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
            {[
              "Range Of Services",
              "Professional Expertise",
              "Online Resources",
              "Client Success Stories",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="9" fill="#F97316" />
                  <path d="M5 9l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors duration-150 cursor-pointer"
          >
            About Us
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path d="M2 7.5h11M9 3l4 4.5-4 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
