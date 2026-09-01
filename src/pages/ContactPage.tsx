import React from 'react';
import { useDesignVersion } from '../context/DesignVersionContext';
import ContactPageV1 from './ContactPageV1';
import ContactPageV2 from './ContactPageV2';

const ContactPage: React.FC = () => {
  const { version } = useDesignVersion();
  return version === 'v1' ? <ContactPageV1 /> : <ContactPageV2 />;
};

export default ContactPage;
