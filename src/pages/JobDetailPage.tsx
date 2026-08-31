// components/JobDetailPage.tsx
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { MapPin, Briefcase, ClipboardList, Award } from "lucide-react";


const JobDetailPage: React.FC = () => {
  const { state } = useLocation();
  const job = state?.job;

  const [form, setForm] = useState({ name: "", email: "", resume: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Application submitted for ${job.title}!`);
  };

  if (!job) {
    return (
      <div className="text-center py-20 text-gray-700">
        Job details not found.
      </div>
    );
  }

  return (
    <>
      <div className="bg-gray-50 py-12 px-6 min-h-[80vh]">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-lg border border-gray-200">
          {/* Header */}
          <h1 className="text-3xl font-bold text-red-600 mb-3">{job.title}</h1>
          <div className="flex flex-wrap gap-4 text-gray-600 mb-6 text-sm">
            <span className="flex items-center gap-2">
              <Briefcase size={18} className="text-red-600" />
              {job.type || "Full Time"}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={18} className="text-red-600" />
              {job.location || "Remote / Hybrid"}
            </span>
          </div>

          {/* Role Overview */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Role Overview
            </h2>
            <p className="text-gray-800 leading-relaxed">
              {job.description ||
                "We are looking for a skilled professional to join our team and contribute to our mission of innovation and excellence. The ideal candidate will be experienced in their domain, passionate about their work, and ready to collaborate with cross-functional teams to achieve business goals."}
            </p>
          </section>

          {/* Key Responsibilities */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <ClipboardList size={18} className="text-red-600" />
              Key Responsibilities
            </h2>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              <li>Lead and execute assigned projects or initiatives effectively.</li>
              <li>Collaborate with internal and external stakeholders.</li>
              <li>Ensure quality standards and timely delivery.</li>
              <li>Maintain documentation and compliance as required.</li>
            </ul>
          </section>

          {/* Skills & Qualifications */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Award size={18} className="text-red-600" />
              Desired Skills & Qualifications
            </h2>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              <li>Relevant experience in the given domain (technical or business).</li>
              <li>Excellent problem-solving and analytical skills.</li>
              <li>Strong communication and teamwork abilities.</li>
              <li>Ability to work independently with minimal supervision.</li>
            </ul>
          </section>

          {/* Application */}
          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Apply for this Position
            </h2>
            {job.applyUrl ? (
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
              >
                Apply on RhirePro
              </a>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Full Name"
                  className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  onChange={(e) =>
                    setForm({ ...form, resume: e.target.files?.[0]?.name || "" })
                  }
                />
                <button
                  type="submit"
                  className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default JobDetailPage;
