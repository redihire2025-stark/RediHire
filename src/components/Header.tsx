import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import HeaderV1 from './HeaderV1';
import HeaderV2 from './HeaderV2';

export const Header: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <HeaderV1 /> : <HeaderV2 />;
};

export default Header;
