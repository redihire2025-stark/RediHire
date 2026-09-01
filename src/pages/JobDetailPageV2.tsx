import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, ClipboardList, Award, ArrowLeft, ExternalLink } from 'lucide-react';

const JobDetailPageV2: React.FC = () => {
  const { state } = useLocation();
  const job = state?.job;

  const [form, setForm] = useState({ name: '', email: '', resume: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Application submitted for ${job.title}!`);
  };

  if (!job) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Job Not Found</h1>
        <p className="mb-8 text-gray-600">This listing may have been removed or the link has expired.</p>
        <Link to="/carrerspage" className="btn btn-primary">
          View All Openings
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-[80vh]">
      <section className="relative overflow-hidden bg-white pt-24 pb-10">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-primary/15 rounded-full blur-3xl" />
        </div>
        <div className="container px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <Link to="/carrerspage" className="inline-flex items-center text-gray-500 hover:text-primary transition-colors mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Careers
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            {job.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 text-sm text-gray-600"
          >
            <span className="flex items-center gap-2">
              <Briefcase size={16} className="text-primary" />
              {job.type || 'Full Time'}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              {job.location || 'Remote / Hybrid'}
            </span>
          </motion.div>
        </div>
      </section>

      <section className="container px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-8">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Role Overview</h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                {job.description ||
                  'We are looking for a skilled professional to join our team and contribute to our mission of innovation and excellence. The ideal candidate will be experienced in their domain, passionate about their work, and ready to collaborate with cross-functional teams to achieve business goals.'}
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <ClipboardList size={18} className="text-primary" />
                Key Responsibilities
              </h2>
              <ul className="list-disc ml-5 space-y-2 text-sm text-gray-700">
                <li>Lead and execute assigned projects or initiatives effectively.</li>
                <li>Collaborate with internal and external stakeholders.</li>
                <li>Ensure quality standards and timely delivery.</li>
                <li>Maintain documentation and compliance as required.</li>
              </ul>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Award size={18} className="text-primary" />
                Desired Skills & Qualifications
              </h2>
              <ul className="list-disc ml-5 space-y-2 text-sm text-gray-700">
                <li>Relevant experience in the given domain (technical or business).</li>
                <li>Excellent problem-solving and analytical skills.</li>
                <li>Strong communication and teamwork abilities.</li>
                <li>Ability to work independently with minimal supervision.</li>
              </ul>
            </motion.section>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit sticky top-24"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Apply for this Position</h2>
            {job.applyUrl ? (
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full text-center bg-primary text-white py-2.5 rounded-lg hover:bg-primary-dark transition"
              >
                Apply on RhirePro <ExternalLink className="w-4 h-4" />
              </motion.a>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Full Name"
                  className="w-full border border-gray-200 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border border-gray-200 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="w-full border border-gray-200 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  onChange={(e) => setForm({ ...form, resume: e.target.files?.[0]?.name || '' })}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-primary text-white py-2.5 rounded-lg hover:bg-primary-dark transition"
                >
                  Submit Application
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default JobDetailPageV2;
