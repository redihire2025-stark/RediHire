import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import FooterV1 from './FooterV1';
import FooterV2 from './FooterV2';

export const Footer: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <FooterV1 /> : <FooterV2 />;
};

export default Footer;
