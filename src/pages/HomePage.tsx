import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import HomePageV1 from './HomePageV1';
import HomePageV2 from './HomePageV2';

const HomePage: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <HomePageV1 /> : <HomePageV2 />;
};

export default HomePage;
