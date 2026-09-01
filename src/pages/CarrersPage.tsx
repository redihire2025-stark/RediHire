import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import CarrersPageV1 from './CarrersPageV1';
import CarrersPageV2 from './CarrersPageV2';

type Category = 'technology' | 'business' | 'publicServices';

interface Job {
  title: string;
  type: string;
  location: string;
  description: string;
}

interface CareersPageProps {
  jobOpenings: Record<Category, Job[]>;
}

const CarrersPage: React.FC<CareersPageProps> = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <CarrersPageV1 /> : <CarrersPageV2 />;
};

export default CarrersPage;
