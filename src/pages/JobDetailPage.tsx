import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import JobDetailPageV1 from './JobDetailPageV1';
import JobDetailPageV2 from './JobDetailPageV2';

const JobDetailPage: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <JobDetailPageV1 /> : <JobDetailPageV2 />;
};

export default JobDetailPage;
