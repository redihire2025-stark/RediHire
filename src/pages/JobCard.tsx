// components/JobCard.tsx
import React from "react";
import { MapPin, Briefcase, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Job = {
  title: string;
  type: string;
  location: string;
  description: string;
  applyUrl?: string;
};

interface JobCardProps {
  job: Job;
  index: number;
}

const JobCard: React.FC<JobCardProps> = ({ job, index }) => {
  const navigate = useNavigate();

  const shortDesc =
    job.description.length > 140
      ? job.description.substring(0, 140) + "..."
      : job.description;

  const handleViewDetails = () => {
    navigate(`/job/${encodeURIComponent(job.title)}`, { state: { job } });
  };

  return (
    <div
      className="bg-white w-[320px] h-[340px] sm:w-[340px] rounded-2xl shadow-md hover:shadow-xl border border-gray-200 hover:border-red-400 transition-all duration-300 flex flex-col justify-between cursor-pointer"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col justify-between h-full p-6">
        {/* Job Title */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {job.title}
          </h3>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center text-gray-600 text-sm mb-3 gap-3">
            <span className="flex items-center gap-1">
              <Briefcase size={16} className="text-red-600" />
              {job.type || "Full Time"}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={16} className="text-red-600" />
              {job.location || "Flexible"}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={16} className="text-red-600" />
              Recently Posted
            </span>
          </div>

          {/* Short Description */}
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-3 mb-4">
            {shortDesc}
          </p>
        </div>

        {/* CTA */}
        <div className="mt-auto">
          <button
            onClick={handleViewDetails}
            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-medium text-sm"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
