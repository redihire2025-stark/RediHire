import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import ServiceDetailV1 from './ServiceDetailV1';
import ServiceDetailV2 from './ServiceDetailV2';

const ServiceDetail: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <ServiceDetailV1 /> : <ServiceDetailV2 />;
};

export default ServiceDetail;
