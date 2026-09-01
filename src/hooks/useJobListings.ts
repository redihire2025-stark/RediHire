import { useEffect, useState } from 'react';
import { fetchRedihireJobs } from '../lib/rhireproJobs';

export type Job = {
  title: string;
  type: string;
  location: string;
  description: string;
  applyUrl?: string;
};

export function useJobListings(): Job[] {
  const [allJobs, setAllJobs] = useState<Job[]>([]);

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

  return allJobs;
}
