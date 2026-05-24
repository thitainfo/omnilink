import Link from "next/link";
import { Calendar, User, ArrowUpRight } from "lucide-react";

const posts = [
  {
    id: 1,
    category: "Talent Acquisition",
    title: "The Staffing Strategist: Your Guide to Talent Acquisition",
    excerpt:
      "Welcome to our blog, where we share valuable insights, tips, and industry news to help you navigate the ever-changing world of staffing and recruitment.",
    date: "December 30, 2024",
    author: "Rekojam",
    bg: "bg-orange-50",
    accent: "text-orange-500",
  },
  {
    id: 2,
    category: "Industry Trends",
    title: "The Staffing Strategist: Your Guide to Talent Acquisition",
    excerpt:
      "Welcome to our blog, where we share valuable insights, tips, and industry news to empower both employers and job seekers.",
    date: "November 28, 2024",
    author: "Rekojam",
    bg: "bg-blue-50",
    accent: "text-blue-500",
  },
  {
    id: 3,
    category: "Career Advice",
    title: "How to Build a Standout Resume in 2025",
    excerpt:
      "Your resume is your first impression. Learn how to craft a resume that catches the eye of top recruiters and hiring managers.",
    date: "October 15, 2024",
    author: "OmniLink",
    bg: "bg-emerald-50",
    accent: "text-emerald-600",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-[#F8F9FA] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
            Our Blog
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Flash Your Source for Industry Updates
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Our blog serves as a valuable resource for both job seekers and employers, offering
            insightful articles, industry trends, and expert tips on everything from resumes to hiring.
          </p>
        </div>

        {/* Posts grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow duration-200"
            >
              {/* Post image placeholder */}
              <div className={`${post.bg} h-44 flex items-center justify-center relative overflow-hidden`}>
                <svg viewBox="0 0 400 176" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
                  <rect width="400" height="176" fill="transparent" />
                  <rect x="60" y="40" width="280" height="96" rx="8" fill="white" opacity="0.5" />
                  <rect x="80" y="60" width="160" height="12" rx="6" fill="currentColor" opacity="0.3" />
                  <rect x="80" y="82" width="120" height="10" rx="5" fill="currentColor" opacity="0.2" />
                  <rect x="80" y="100" width="200" height="10" rx="5" fill="currentColor" opacity="0.2" />
                </svg>
                <span className={`absolute top-4 left-4 text-xs font-semibold ${post.accent} bg-white px-3 py-1 rounded-full shadow-sm`}>
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    {post.author}
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-orange-500 transition-colors duration-150">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{post.excerpt}</p>

                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors duration-150 cursor-pointer mt-1"
                >
                  Read More
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
