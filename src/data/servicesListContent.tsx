import { Users, Code, Gamepad2, BarChart3, TrendingUp, Cpu, Server, Wallet } from 'lucide-react';

export const servicesList = [
  {
    id: 'sap-services',
    title: 'SAP Services',
    description:
      'Empower your business with end-to-end SAP solutions. RediHire delivers implementation, enhancement, and support services to optimize operations and maximize SAP ROI.',
    icon: <Server className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: [
      'SAP Implementation (S/4HANA, ECC, SuccessFactors, Ariba, Business One)',
      'SAP Enhancement & Upgrades',
      'Custom Development (ABAP, Fiori/UI5)',
      'Integration Services',
      'Performance Optimization',
      'Support & Maintenance (L1–L3, AMS)',
      'Staff Augmentation',
      'Project-Based Consulting',
      'Managed Services',
    ],
  },
  {
    id: 'rpa-automation',
    title: 'RPA Automation',
    description:
      'Automate repetitive tasks, enhance productivity, and drive digital transformation with RediHire’s intelligent RPA solutions built for efficiency and scalability.',
    icon: <Cpu className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    features: [
      'RPA Development',
      'Process Assessment',
      'Architecture Design',
      'Bot Deployment',
      'System Integration',
      'Workflow Optimization',
      'Testing & QA',
      'Monitoring & Support',
      'Rapid Implementation ',
    ],
  },
  {
    id: 'digital-transformations',
    title: 'Digital Transformations',
    description: 'Transform your business with innovative digital solutions and strategies.',
    icon: <BarChart3 className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'Business Process Automation',
      'Cloud Migration',
      'Digital Strategy',
      'Legacy System Modernization',
      'Data Analytics',
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    description:
      'Innovative game development services, including immersive experiences, educational simulations, and AR/VR gaming, tailored for diverse audiences.',
    icon: <Gamepad2 className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'Immersive Games',
      'Autistic Games',
      'EdTech Simulations',
      'Mobile Gaming',
      'AR/VR Games',
      'Game Platforms',
    ],
  },
  {
    id: 'web-app-development',
    title: 'Web & App Development',
    description: 'Custom web and mobile applications built with the latest technologies.',
    icon: <Code className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'Web Applications',
      'Mobile Apps',
      'E-commerce Solutions',
      'Progressive Web Apps',
      'Custom Software',
    ],
  },
  {
    id: 'staffing',
    title: 'Staffing',
    description: 'Find the perfect talent for your organization with our comprehensive staffing solutions.',
    icon: <Users className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'IT Staffing',
      'Non-IT Staffing',
      'Permanent Staffing',
      'Contract Staffing',
      'HeadHunting',
      'End-to-End Staffing Solutions',
    ],
  },
  {
    id: 'payroll-services',
    title: 'Payroll Services',
    description:
      'Accurate, compliant, and on-time payroll management so you can focus on growing your business while RediHire handles the complexities of pay, tax, and compliance.',
    icon: <Wallet className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: [
      'Payroll Processing',
      'Statutory Compliance (PF, ESI, PT, TDS)',
      'Tax Filing & Deductions',
      'Employee Benefits Administration',
      'Payslip & Reports Generation',
      'Multi-State & Multi-Country Payroll',
      'Contractor & Freelancer Payments',
      'Payroll Audits & Reconciliation',
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Boost your online presence and reach your target audience with our digital marketing services.',
    icon: <TrendingUp className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1533750516457-a7f992034fec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'SEO Optimization',
      'Social Media Marketing',
      'Content Marketing',
      'Email Campaigns',
      'PPC Advertising',
    ],
  },
];
