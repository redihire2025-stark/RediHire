import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import ServicesPageV1 from './ServicesPageV1';
import ServicesPageV2 from './ServicesPageV2';

const ServicesPage: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <ServicesPageV1 /> : <ServicesPageV2 />;
};

export default ServicesPage;
