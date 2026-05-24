import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { SITE, CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Contact Us — ${SITE.name}`,
  description: `Get in touch with ${SITE.name}. We are here to help you find the right staffing solutions or your next career opportunity.`,
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Page header */}
        <section className="bg-[#F8F9FA] py-10 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
              Contact
            </h1>
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-sm text-gray-400"
            >
              <Link
                href="/"
                className="hover:text-gray-700 transition-colors cursor-pointer"
              >
                {SITE.name} Site
              </Link>
              <ChevronRight size={14} />
              <span className="text-gray-500 font-medium">
                Recruiting Agency
              </span>
              <ChevronRight size={14} />
              <span className="text-orange-500 font-medium">Contact</span>
            </nav>
          </div>
        </section>

        {/* Contact content */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left: Info */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
                    Contact Us
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                    Get in Touch Lets Start the Conversation
                  </h2>
                  <p className="text-gray-500 leading-relaxed">
                    We are here to help you find the right staffing solutions
                    for your needs. Whether you are a company looking to hire
                    top talent or a candidate seeking your next career
                    opportunity, our experienced team is ready to assist.
                  </p>
                </div>

                {/* Contact cards */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-[#F8F9FA] rounded-xl p-4 border border-gray-100">
                    <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-0.5">
                        Give Us a Call
                      </p>
                      <a
                        href={CONTACT.phoneHref}
                        className="text-base font-bold text-gray-900 hover:text-orange-500 transition-colors cursor-pointer"
                      >
                        {CONTACT.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-[#F8F9FA] rounded-xl p-4 border border-gray-100">
                    <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center shrink-0">
                      <Mail size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-0.5">
                        Send us Mail
                      </p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="text-base font-bold text-gray-900 hover:text-orange-500 transition-colors cursor-pointer"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <ContactForm />
            </div>
          </div>
        </section>

        {/* Map placeholder */}
        <section aria-label="Office location map">
          <div className="w-full h-72 bg-gray-200 relative overflow-hidden">
            <svg
              viewBox="0 0 1440 288"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="1440" height="288" fill="#E5E7EB" />
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={`h${i}`}
                  x1="0"
                  y1={i * 24}
                  x2="1440"
                  y2={i * 24}
                  stroke="#D1D5DB"
                  strokeWidth="1"
                />
              ))}
              {Array.from({ length: 30 }).map((_, i) => (
                <line
                  key={`v${i}`}
                  x1={i * 48}
                  y1="0"
                  x2={i * 48}
                  y2="288"
                  stroke="#D1D5DB"
                  strokeWidth="1"
                />
              ))}
              <path d="M0 144 L1440 144" stroke="#FFFFFF" strokeWidth="3" />
              <path d="M720 0 L720 288" stroke="#FFFFFF" strokeWidth="3" />
              <path
                d="M0 90 L600 90 L720 144 L1440 144"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <path d="M360 0 L360 288" stroke="#F3F4F6" strokeWidth="1.5" />
              <path d="M1080 0 L1080 288" stroke="#F3F4F6" strokeWidth="1.5" />
              <circle cx="720" cy="144" r="14" fill="#F97316" />
              <circle cx="720" cy="144" r="6" fill="white" />
              <line
                x1="720"
                y1="158"
                x2="720"
                y2="175"
                stroke="#F97316"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white shadow-lg rounded-xl px-5 py-3 flex items-center gap-3 -mt-8">
                <div className="w-3 h-3 rounded-full bg-orange-500 shrink-0" />
                <span className="text-sm font-semibold text-gray-900">
                  {CONTACT.mapLabel}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Newsletter />
      <Footer />
    </>
  );
}
