import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Briefcase, Users, Star, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { fetchRedihireJobs } from "../lib/rhireproJobs";

type Job = {
  title: string;
  type: string;
  location: string;
  description: string;
  applyUrl?: string;
};

type Category = "technology" | "business" | "publicServices";

interface CareersPageProps {
  jobOpenings: Record<Category, Job[]>;
}

const JOBS_PER_PAGE = 10;

const CareersPage: React.FC<CareersPageProps> = ({ }) => {
  const navigate = useNavigate();
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem('jobOpenings') || '{}');
    const manualJobs: Job[] = [
      ...(savedJobs.technology || []),
      ...(savedJobs.business || []),
      ...(savedJobs.publicServices || []),
    ];
    setAllJobs(manualJobs);

    fetchRedihireJobs().then((rhireproJobs) => {
      setAllJobs([
        ...rhireproJobs.technology,
        ...rhireproJobs.business,
        ...rhireproJobs.publicServices,
        ...manualJobs,
      ]);
    });
  }, []);

  const filteredJobs = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return allJobs;
    return allJobs.filter((job) => job.title.toLowerCase().includes(term));
  }, [allJobs, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / JOBS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredJobs.length]);

  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * JOBS_PER_PAGE;
    return filteredJobs.slice(start, start + JOBS_PER_PAGE);
  }, [filteredJobs, currentPage]);

  const handleJobClick = (job: Job) => {
    if (job.applyUrl) {
      window.open(job.applyUrl, "_blank", "noopener,noreferrer");
      return;
    }
    navigate(`/job/${encodeURIComponent(job.title)}`, { state: { job } });
  };

  return (
    <div style={{ backgroundColor: "red", color: "black" }}>
      {/* Hero Section */}
      <section className="relative py-20 text-white text-center">
        <div className="container px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Join Our Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg max-w-xl mx-auto"
          >
            Explore opportunities and become a part of our mission to innovate
            and inspire.
          </motion.p>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section className="py-16 bg-white">
        <div className="container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Why Work With Us?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded shadow-md">
              <Briefcase className="mx-auto text-red-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">
                Challenging Projects
              </h3>
              <p className="text-gray-700">
                Work on cutting-edge projects that make a real impact across
                industries.
              </p>
            </div>
            <div className="p-6 bg-gray-100 rounded shadow-md">
              <Users className="mx-auto text-red-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">
                Collaborative Culture
              </h3>
              <p className="text-gray-700">
                Join a team that values growth, creativity, and mutual respect.
              </p>
            </div>
            <div className="p-6 bg-gray-100 rounded shadow-md">
              <Star className="mx-auto text-red-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Career Growth</h3>
              <p className="text-gray-700">
                Grow your career with training, mentorship, and advancement
                opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-md mx-auto mb-10 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 h-5 w-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search jobs by title..."
              className="w-full pl-10 pr-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {filteredJobs.length > 0 ? (
            <>
              <ul className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-12">
                {paginatedJobs.map((job, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-white/20"
                  >
                    <button
                      onClick={() => handleJobClick(job)}
                      className="w-full text-left py-4 text-lg text-white hover:text-red-400 transition"
                    >
                      {job.title}
                    </button>
                  </motion.li>
                ))}
              </ul>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-10">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:text-red-400 transition"
                  >
                    <ChevronLeft size={18} /> Prev
                  </button>
                  <span className="text-white text-sm">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:text-red-400 transition"
                  >
                    Next <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="text-center text-white">
              {allJobs.length > 0 ? "No jobs match your search." : "No openings currently available."}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
