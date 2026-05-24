import Link from "next/link";
import Image from "next/image";

const logos = [
  { name: "Cockroach Labs", abbr: "CRL" },
  { name: "Razorpay", abbr: "RZP" },
  { name: "Microsoft Office", abbr: "MSO" },
  { name: "Workday", abbr: "WKD" },
  { name: "GitHub", abbr: "GH" },
  { name: "FanRuan", abbr: "FRN" },
];

export default function Hero() {
  return (
    <section className="bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="space-y-8">
            {/* Badge */}
            <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
              Staffing Power Your Success
            </span>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
              Growth Exceptional Talent Let&apos;s Build Success Together
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-lg">
              Our tailored staffing solutions streamline the hiring process, saving you time and
              resources while ensuring the perfect fit.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#jobs"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors duration-150 cursor-pointer"
              >
                Start Your Search
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                  <path d="M2 7.5h11M9 3l4 4.5-4 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/#about"
                className="inline-flex items-center gap-2 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-semibold px-6 py-3 rounded-md transition-colors duration-150 cursor-pointer"
              >
                Discover More
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                  <path d="M2 7.5h11M9 3l4 4.5-4 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: Image + floating card */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Background circle */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 lg:w-[420px] lg:h-[420px] rounded-full bg-orange-100 -z-0" />

            {/* Hero image */}
            <div className="relative z-10 w-full max-w-sm lg:max-w-md">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-orange-50">
                <div className="absolute inset-0 flex items-end justify-center pb-0">
                  {/* Illustrated placeholder — professionals silhouettes */}
                  <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    {/* Background shapes */}
                    <ellipse cx="240" cy="310" rx="220" ry="20" fill="#FED7AA" opacity="0.4" />
                    {/* Person 1 (left) */}
                    <rect x="60" y="120" width="80" height="200" rx="40" fill="#FED7AA" />
                    <circle cx="100" cy="100" r="38" fill="#FDBA74" />
                    <rect x="68" y="155" width="64" height="10" rx="5" fill="#FB923C" opacity="0.5" />
                    {/* Person 2 (center) */}
                    <rect x="180" y="80" width="90" height="240" rx="45" fill="#E2E8F0" />
                    <circle cx="225" cy="58" r="42" fill="#CBD5E1" />
                    <rect x="192" y="120" width="66" height="10" rx="5" fill="#94A3B8" opacity="0.5" />
                    {/* Person 3 (right) */}
                    <rect x="320" y="110" width="80" height="210" rx="40" fill="#FEF3C7" />
                    <circle cx="360" cy="90" r="38" fill="#FDE68A" />
                    <rect x="328" y="148" width="64" height="10" rx="5" fill="#FCD34D" opacity="0.5" />
                  </svg>
                </div>
              </div>

              {/* Floating team card */}
              <div className="absolute -bottom-4 -left-6 bg-white shadow-xl rounded-xl px-5 py-4 flex items-center gap-4 z-20">
                <div className="flex -space-x-2">
                  {[
                    { bg: "bg-orange-200", text: "text-orange-700" },
                    { bg: "bg-blue-200", text: "text-blue-700" },
                    { bg: "bg-pink-200", text: "text-pink-700" },
                    { bg: "bg-emerald-200", text: "text-emerald-700" },
                  ].map((c, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded-full ${c.bg} ${c.text} text-xs font-bold flex items-center justify-center ring-2 ring-white`}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center ring-2 ring-white">
                    +
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">We Have Awesome Team</p>
                  <p className="text-xs text-gray-400">500+ Placements</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Logo strip */}
      <div className="bg-gray-900 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-8 lg:gap-14" aria-label="Trusted by companies">
            {logos.map((l) => (
              <li key={l.name} className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-150">
                <span className="text-white font-bold text-sm tracking-wide">{l.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
