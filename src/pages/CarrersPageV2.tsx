import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Users, Rocket, ChevronLeft, ChevronRight, Search, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useJobListings, type Job } from '../hooks/useJobListings';
import PageHeroV2 from '../components/v2/PageHeroV2';

const JOBS_PER_PAGE = 9;

const perks = [
  { icon: Briefcase, title: 'Challenging Projects', description: 'Work on cutting-edge projects that make a real impact across industries.' },
  { icon: Users, title: 'Collaborative Culture', description: 'Join a team that values growth, creativity, and mutual respect.' },
  { icon: Rocket, title: 'Career Growth', description: 'Grow your career with training, mentorship, and advancement opportunities.' },
];

const CarrersPageV2: React.FC = () => {
  const navigate = useNavigate();
  const allJobs = useJobListings();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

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
      window.open(job.applyUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(`/job/${encodeURIComponent(job.title)}`, { state: { job } });
  };

  return (
    <div>
      <PageHeroV2
        eyebrow="Careers"
        title="Join our team"
        subtitle="Explore opportunities and become a part of our mission to innovate and inspire."
      >
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search jobs by title..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </PageHeroV2>

      {/* Why Work With Us */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {perks.map((perk, index) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center"
              >
                <motion.div
                  className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <perk.icon className="w-7 h-7" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2">{perk.title}</h3>
                <p className="text-gray-600 text-sm">{perk.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="section bg-gray-50">
        <div className="container">
          {filteredJobs.length > 0 ? (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage + searchTerm}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {paginatedJobs.map((job, index) => (
                    <motion.button
                      key={`${job.title}-${index}`}
                      onClick={() => handleJobClick(job)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: (index % JOBS_PER_PAGE) * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="text-left bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
                    >
                      <h3 className="text-lg font-bold mb-3">{job.title}</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" /> {job.type || 'Full Time'}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" /> {job.location || 'Flexible'}
                        </span>
                      </div>
                      <span className="inline-flex items-center text-primary text-sm font-medium">
                        View details <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                      </span>
                    </motion.button>
                  ))}
                </motion.div>
              </AnimatePresence>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-12">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed hover:text-primary transition"
                  >
                    <ChevronLeft size={18} /> Prev
                  </button>
                  <span className="text-gray-600 text-sm">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed hover:text-primary transition"
                  >
                    Next <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="text-center text-gray-600">
              {allJobs.length > 0 ? 'No jobs match your search.' : 'No openings currently available.'}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default CarrersPageV2;
