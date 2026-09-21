import { Users, Code, Gamepad2, BarChart3, TrendingUp, Cpu, Server, Wallet } from 'lucide-react';

export const serviceDetails = {
  'staffing': {
    title: 'Staffing Solutions',
    description: 'Find the perfect talent for your organization with our comprehensive staffing solutions.',
    icon: <Users className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Our staffing solutions are designed to help you find the right talent for your organization. We understand that finding the right people is crucial for your business success. Our team of experienced recruiters works closely with you to understand your requirements and find candidates who not only have the right skills but also fit your company culture.',
    benefits: [
      'Access to a large pool of pre-screened candidates',
      'Reduced time-to-hire and recruitment costs',
      'Flexible staffing options to meet your business needs',
      'Industry-specific expertise and knowledge',
      'Acess to large data of pre-screened freshers',
      'Comprehensive candidate assessment and verification',
    ],
    offerings: [
      {
        title: 'IT Staffing',
        description: 'Hire skilled IT professionals,to drive innovation and ensure the success of your projects.',
        titleClass: 'text-red-500 font-bold',
      },
      {
        title: 'Non-IT Staffing',
        description: 'Find top talent for non-technical roles across various industries.',
      },
      {
        title: 'Permanent Staffing',
        description: 'Recruit full-time employees who align with your company’s goals and culture.',
      },
      {
        title: 'Contract Staffing',
        description: 'Engage professionals on a contractual basis for short-term or project-based needs.',
      },
      {
        title: 'HeadHunting',
        description: 'Source and hire high-caliber professionals for leadership and specialized roles.',
      },
      {
        title: 'End-to-End Staffing Solutions',
        description: 'Comprehensive staffing services, from sourcing to onboarding, tailored to your business needs.',
      },
    ],
  },
  'gaming': {
    title: 'Gaming Solutions',
    description: 'Innovative game development services, including immersive experiences, educational simulations, and AR/VR gaming, tailored for diverse audiences.',
    icon: <Gamepad2 className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'We provide cutting-edge gaming solutions, from immersive experiences to educational STEM simulations and autistic-friendly games. Our expertise spans mobile gaming, AR/VR experiences, and custom gaming platforms, ensuring high performance and engagement. With a focus on innovation, inclusivity, and seamless performance, we bring your gaming vision to life across multiple platforms. ',
    benefits: [
      'Expertise in Game Development',
      'Cross-platform compatibility and optimization',
      'Engaging user experience and interface design',
      'Scalable architecture for growing player bases',
      'Customized Gaming Solutions',
      'Ongoing support and maintenance services',
      'Engaging User Experiences ',
    ],
    offerings: [
      {
        title: 'Immersive Games',
        description: 'Create deeply engaging and interactive gaming experiences using cutting-edge technology.',
      },
      {
        title: 'Autistic Games',
        description: 'Develop specialized games tailored for neurodivergent learners, supporting K-5 to 10th grade students with engaging and accessible gameplay.',
      },
      {
        title: 'EdTech Simulations',
        description: 'Deliver interactive STEM learning experiences through educational simulations for K-5 and 6th to 12th grade students.',
      },
      {
        title: 'Mobile Gaming',
        description: 'Build high-performance and engaging games optimized for iOS and Android platforms.',
      },
      {
        title: 'AR/VR Games',
        description: 'Create augmented and virtual reality games that offer immersive and innovative experiences.',
      },
      {
        title: 'Gaming Platforms',
        description: 'Develop and deploy custom gaming platforms and communities to enhance player engagement.',
      },
    ],
  },
  'web-app-development': {
    title: 'Web & App Development',
    description: 'Custom web and mobile applications built with the latest technologies.',
    icon: <Code className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Our web and app development services focus on creating custom solutions that address your specific business needs. We use the latest technologies and best practices to build scalable, secure, and user-friendly applications. Whether you need a simple website or a complex enterprise application, our team has the expertise to deliver high-quality solutions on time and within budget.',
    benefits: [
      'Custom solutions tailored to your specific requirements',
      'Responsive design for optimal user experience across devices',
      'Scalable architecture to accommodate growth',
      'Secure development practices and regular security updates',
      'Ongoing maintenance and support services',
    ],
    offerings: [
      {
        title: 'Web Applications',
        description: 'Develop custom web applications with modern frameworks and technologies.',
      },
      {
        title: 'Mobile Apps',
        description: 'Create native and cross-platform mobile applications for iOS and Android.',
      },
      {
        title: 'E-commerce Solutions',
        description: 'Build online stores and marketplaces with secure payment processing.',
      },
      {
        title: 'Progressive Web Apps',
        description: 'Develop fast, reliable, and engaging web applications that work offline.',
      },
      {
        title: 'Custom Software',
        description: 'Create bespoke software solutions to address your unique business challenges.',
      },
    ],
  },
  'digital-transformations': {
    title: 'Digital Transformations',
    description: 'Transform your business with innovative digital solutions and strategies.',
    icon: <BarChart3 className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Our digital transformation services help businesses adapt to the rapidly changing digital landscape. We work with you to identify opportunities for improvement and implement solutions that enhance efficiency, reduce costs, and improve customer experience. Our holistic approach ensures that your digital transformation journey is smooth and successful.',
    benefits: [
      'Improved operational efficiency and reduced costs',
      'Enhanced customer experience and engagement',
      'Data-driven decision making capabilities',
      'Increased agility and adaptability to market changes',
      'Competitive advantage through innovation',
    ],
    offerings: [
      {
        title: 'Business Process Automation',
        description: 'Automate repetitive tasks and workflows to improve efficiency and reduce errors.',
      },
      {
        title: 'Cloud Migration',
        description: 'Move your infrastructure and applications to the cloud for improved scalability and cost-efficiency.',
      },
      {
        title: 'Digital Strategy',
        description: 'Develop a comprehensive digital strategy aligned with your business goals.',
      },
      {
        title: 'Legacy System Modernization',
        description: 'Update and transform your legacy systems to modern, scalable architectures.',
      },
      {
        title: 'Data Analytics',
        description: 'Implement data analytics solutions to gain insights and make informed decisions.',
      },
    ],
  },
  'digital-marketing': {
    title: 'Digital Marketing',
    description: 'Boost your online presence and reach your target audience with our digital marketing services.',
    icon: <TrendingUp className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Our digital marketing services help businesses increase their online visibility, attract more customers, and grow their revenue. We use data-driven strategies and the latest marketing tools to create campaigns that deliver results. Our team of marketing experts works closely with you to understand your business goals and target audience, ensuring that our marketing efforts are aligned with your objectives.',
    benefits: [
      'Increased online visibility and brand awareness',
      'Higher website traffic and conversion rates',
      'Better ROI compared to traditional marketing',
      'Targeted marketing to reach your ideal customers',
      'Data-driven insights to optimize marketing strategies',
    ],
    offerings: [
      {
        title: 'SEO Optimization',
        description: 'Improve your website\'s visibility in search engine results to attract more organic traffic.',
      },
      {
        title: 'Social Media Marketing',
        description: 'Build and engage with your audience on social media platforms to increase brand awareness.',
      },
      {
        title: 'Content Marketing',
        description: 'Create valuable content that attracts and engages your target audience.',
      },
      {
        title: 'Email Campaigns',
        description: 'Design and implement effective email marketing campaigns to nurture leads and drive conversions.',
      },
      {
        title: 'PPC Advertising',
        description: 'Run targeted pay-per-click advertising campaigns to drive immediate traffic and conversions.',
      },
    ],
  },
  'rpa-automation': {
    title: 'RPA Automation',
    description:
      'Transform your business operations through intelligent automation. RediHire Global Services empowers organizations to achieve operational excellence using end-to-end Robotic Process Automation (RPA) solutions.',
    icon: <Cpu className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    longDescription:
      'At RediHire Global Services, we deliver intelligent Robotic Process Automation (RPA) solutions that redefine how organizations operate. Our comprehensive RPA services combine cutting-edge technology with deep domain expertise to streamline business processes, reduce operational costs, and accelerate digital transformation. From automation design to bot deployment and ongoing support, we provide complete lifecycle management that helps businesses scale efficiently and stay competitive in the digital era.',
    benefits: [
      'Reduce operational costs by up to 60%',
      'Eliminate manual errors with 99%+ accuracy',
      'Accelerate process execution by 70–90%',
      'Free up employees for high-value strategic tasks',
      'Scalable automation across departments and systems',
      'Platform agnostic — supports UiPath, Automation Anywhere, Blue Prism, Power Automate',
      'End-to-end lifecycle management from strategy to support',
      'Proactive 24/7 monitoring and optimization services',
    ],
    offerings: [
      {
        title: 'RPA Development',
        description:
          'We design and develop custom automation solutions tailored to your unique business challenges, enabling efficiency and scalability across your organization.',
      },
      {
        title: 'Process Assessment & Feasibility Analysis',
        description:
          'Identify automation-ready processes, evaluate ROI potential, and prioritize high-value opportunities for maximum impact.',
      },
      {
        title: 'Automation Design & Architecture',
        description:
          'Build scalable and robust RPA frameworks aligned with your business objectives and IT infrastructure.',
      },
      {
        title: 'Bot Development & Configuration',
        description:
          'Develop intelligent bots using leading RPA tools like UiPath, Automation Anywhere, Blue Prism, and Power Automate.',
      },
      {
        title: 'Integration Services',
        description:
          'Seamlessly integrate RPA bots with your existing enterprise systems, databases, and third-party applications.',
      },
      {
        title: 'Workflow Optimization',
        description:
          'Re-engineer business workflows for optimal automation efficiency and improved performance.',
      },
      {
        title: 'Testing & Quality Assurance',
        description:
          'Ensure reliable, error-free automation with rigorous testing protocols and validation mechanisms.',
      },
      {
        title: 'RPA Support & Maintenance',
        description:
          'Get continuous support, monitoring, and optimization to ensure maximum uptime and performance for all deployed automations.',
      },
      {
        title: 'Proactive Monitoring & Troubleshooting',
        description:
          'Real-time bot tracking, issue detection, and rapid resolution to minimize downtime.',
      },
      {
        title: 'Change Management & Documentation',
        description:
          'Smooth adaptation to evolving business processes with comprehensive documentation and team training.',
      },
      {
        title: 'Industries We Serve',
        description:
          'Banking & Financial Services, Healthcare, Insurance, Retail, Manufacturing, Telecom, and IT sectors benefit from our tailored RPA solutions.',
      },
      {
        title: 'Why Choose RediHire?',
        description:
          'Proven expertise in automation, rapid deployment (4–8 weeks), cost-effective models, and scalable enterprise automation programs.',
      },
    ],
  },
  'payroll-services': {
    title: 'Payroll Services',
    description:
      'Accurate, compliant, and on-time payroll management so you can focus on growing your business while RediHire handles the complexities of pay, tax, and compliance.',
    icon: <Wallet className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    longDescription:
      'RediHire Global Services offers end-to-end payroll management solutions that ensure your employees are paid accurately and on time, every time. We manage the full payroll lifecycle — from processing and statutory compliance to tax filing and reporting — so your HR and finance teams can focus on strategic priorities instead of administrative overhead. Our payroll experts stay current with evolving regulations, minimizing compliance risk while giving you complete visibility into your payroll operations.',
    benefits: [
      'Accurate, on-time payroll processing every cycle',
      'Reduced compliance risk with up-to-date statutory knowledge',
      'Significant reduction in payroll administration overhead',
      'Secure handling of sensitive employee and payment data',
      'Scalable support for growing and multi-location teams',
      'Transparent reporting and audit-ready documentation',
    ],
    offerings: [
      {
        title: 'Payroll Processing',
        description:
          'End-to-end payroll cycle management, including salary computation, disbursement, and payslip generation.',
      },
      {
        title: 'Statutory Compliance',
        description:
          'Manage PF, ESI, Professional Tax, TDS, and other statutory obligations to keep your business fully compliant.',
      },
      {
        title: 'Tax Filing & Deductions',
        description:
          'Accurate tax computation, deduction management, and timely filing to avoid penalties and ensure compliance.',
      },
      {
        title: 'Employee Benefits Administration',
        description:
          'Manage benefits, reimbursements, and deductions as part of a seamless payroll experience.',
      },
      {
        title: 'Multi-State & Multi-Country Payroll',
        description:
          'Handle payroll complexity across multiple states or countries with localized compliance expertise.',
      },
      {
        title: 'Contractor & Freelancer Payments',
        description:
          'Streamlined payment processing and documentation for contract and freelance workforce.',
      },
      {
        title: 'Payroll Audits & Reconciliation',
        description:
          'Regular audits and reconciliation to ensure accuracy, transparency, and audit readiness.',
      },
    ],
  },
  'sap-services': {
    title: 'SAP Services',
    description:
      'Empower your business with end-to-end SAP solutions. RediHire delivers implementation, enhancement, and support services to optimize operations and maximize SAP ROI.',
    icon: <Server className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    longDescription:
      'RediHire Global Services provides comprehensive SAP consulting and staffing solutions to help organizations maximize their SAP investments. Our services span SAP implementation, enhancement, and support, ensuring seamless business transformation, operational excellence, and measurable ROI.',
    benefits: [
      'Comprehensive SAP implementation and enhancement services',
      'Access to certified SAP consultants across all modules',
      'Proven experience in multiple industries: Manufacturing, Retail, BFSI, Healthcare, Oil & Gas',
      'Flexible delivery models: Onsite, Offsite, Hybrid, Managed Services',
      'ISO-certified processes and ITIL-aligned service management',
      '24/7 proactive support and system monitoring',
      'Optimized SAP solutions to reduce costs and increase efficiency',
      'End-to-end project lifecycle management and governance',
    ],
    offerings: [
      {
        title: 'SAP Implementation',
        description:
          'Deploy SAP S/4HANA, ECC, SuccessFactors, Ariba, Business One, and Fiori/UI5 solutions aligned to your business goals.',
      },
      {
        title: 'SAP Enhancement',
        description:
          'System upgrades, functional enhancements, custom ABAP/Fiori apps, integration services, and performance optimization.',
      },
      {
        title: 'SAP Support & Maintenance',
        description:
          'Level 1–3 support, AMS, patch management, monitoring, troubleshooting, and user training for seamless operations.',
      },
      {
        title: 'Staff Augmentation',
        description:
          'Access highly skilled SAP professionals on contract, contract-to-hire, or permanent engagement models.',
      },
      {
        title: 'Project-Based Consulting',
        description:
          'End-to-end project delivery with defined scope, timeline, budget, and guaranteed deliverables.',
      },
      {
        title: 'Managed Services',
        description:
          'Complete SAP operations management, 24/7 support, continuous optimization, and predictable costs.',
      },
    ],
  },
};

export type ServiceSlug = keyof typeof serviceDetails;
