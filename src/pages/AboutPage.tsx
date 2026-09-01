import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import AboutPageV1 from './AboutPageV1';
import AboutPageV2 from './AboutPageV2';

const AboutPage: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <AboutPageV1 /> : <AboutPageV2 />;
};

export default AboutPage;
