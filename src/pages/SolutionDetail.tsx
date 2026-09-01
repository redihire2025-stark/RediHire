import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import SolutionDetailV1 from './SolutionDetailV1';
import SolutionDetailV2 from './SolutionDetailV2';

const SolutionDetail: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <SolutionDetailV1 /> : <SolutionDetailV2 />;
};

export default SolutionDetail;
