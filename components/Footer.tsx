import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

const quickLinks = [
  "Direct Hire Solutions",
  "Recruitment Expertise",
  "Temp-to-Hire",
  "Temporary Staffing",
  "Executive Search",
  "Contract Staffing",
];

const company = [
  { label: "About Us", href: "/#about" },
  { label: "Job Posts", href: "/#jobs" },
  { label: "Our Projects", href: "/#projects" },
  { label: "Our Services", href: "/#services" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-sm">OL</span>
            </div>
            <span className="font-bold text-lg text-white tracking-tight">OmniLink</span>
          </Link>
          <p className="text-sm leading-relaxed">
            Our goal is to demystify the process, address your concerns, and empower you with the
            knowledge to embark on your career journey.
          </p>
          {/* Socials */}
          <div className="flex gap-3 pt-2">
            {[
              {
                label: "Facebook",
                path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
              },
              {
                label: "Twitter / X",
                path: "M4 4l16 16M4 20 20 4",
              },
              {
                label: "LinkedIn",
                path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M2 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0",
              },
              {
                label: "Instagram",
                path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
              },
            ].map(({ label, path }) => (
              <button
                key={label}
                aria-label={label}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-orange-500 flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300" aria-hidden="true">
                  <path d={path} />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link}>
                <Link
                  href="/#services"
                  className="text-sm hover:text-orange-400 transition-colors duration-150 cursor-pointer"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Get In Touch</h3>
          <ul className="space-y-2">
            {company.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm hover:text-orange-400 transition-colors duration-150 cursor-pointer"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Get In Touch</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm">
              <MapPin size={16} className="text-orange-500 shrink-0 mt-0.5" />
              <span>8706 Technology Forest Pl Suite 130-G, The Woodlands, TX 77S</span>
            </li>
            <li className="flex gap-3 text-sm">
              <Mail size={16} className="text-orange-500 shrink-0 mt-0.5" />
              <a
                href="mailto:Inframar@gmail.com"
                className="hover:text-orange-400 transition-colors duration-150"
              >
                Inframar@gmail.com
              </a>
            </li>
            <li className="flex gap-3 text-sm">
              <Phone size={16} className="text-orange-500 shrink-0 mt-0.5" />
              <a
                href="tel:+19124567890"
                className="hover:text-orange-400 transition-colors duration-150"
              >
                912-456-7890
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} OmniLink. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
