import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import SolutionsPageV1 from './SolutionsPageV1';
import SolutionsPageV2 from './SolutionsPageV2';

const SolutionsPage: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <SolutionsPageV1 /> : <SolutionsPageV2 />;
};

export default SolutionsPage;
