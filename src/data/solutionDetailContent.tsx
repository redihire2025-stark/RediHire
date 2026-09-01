import { Building2, Building, Rocket } from 'lucide-react';

export const solutionDetails = {
  'enterprise': {
    title: 'Enterprise Solutions',
    description: 'Comprehensive technology solutions designed for large organizations with complex needs.',
    icon: <Building2 className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Our enterprise solutions are designed to address the complex needs of large organizations. We understand that enterprises require robust, scalable, and secure solutions that can handle large volumes of data and users. Our team of experts works closely with your organization to understand your specific requirements and deliver solutions that drive efficiency, productivity, and growth.',
    benefits: [
      'Streamlined business processes and improved efficiency',
      'Enhanced data security and compliance',
      'Scalable solutions that grow with your business',
      'Integrated systems for better data flow and decision-making',
      'Reduced operational costs and improved ROI',
    ],
    offerings: [
      {
        title: 'Enterprise Resource Planning (ERP)',
        description: 'Integrate and manage your core business processes with our comprehensive ERP solutions.',
      },
      {
        title: 'Customer Relationship Management (CRM)',
        description: 'Manage customer interactions and relationships to improve customer satisfaction and retention.',
      },
      {
        title: 'Business Intelligence & Analytics',
        description: 'Gain insights from your data to make informed business decisions and identify opportunities.',
      },
      {
        title: 'Cloud Infrastructure',
        description: 'Leverage the power of cloud computing for improved scalability, reliability, and cost-efficiency.',
      },
      {
        title: 'Cybersecurity Solutions',
        description: 'Protect your organization from cyber threats with our comprehensive security solutions.',
      },
    ],
  },
  'small-business': {
    title: 'Small Business Solutions',
    description: 'Affordable and scalable solutions tailored for small to medium-sized businesses.',
    icon: <Building className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Our small business solutions are designed to help small to medium-sized businesses leverage technology to grow and compete effectively. We understand that small businesses have unique challenges and limited resources. That\'s why we offer affordable, scalable solutions that provide the functionality you need without unnecessary complexity or cost.',
    benefits: [
      'Affordable solutions with flexible pricing models',
      'Quick implementation and minimal disruption',
      'Scalable solutions that grow with your business',
      'Improved efficiency and productivity',
      'Enhanced customer experience and satisfaction',
    ],
    offerings: [
      {
        title: 'Business Management Software',
        description: 'Streamline your operations with integrated software for accounting, inventory, and more.',
      },
      {
        title: 'E-commerce Solutions',
        description: 'Sell your products online with our user-friendly and secure e-commerce platforms.',
      },
      {
        title: 'Digital Marketing',
        description: 'Reach more customers and grow your business with our digital marketing services.',
      },
      {
        title: 'IT Support & Management',
        description: 'Get reliable IT support and management services to keep your business running smoothly.',
      },
      {
        title: 'Payment Processing',
        description: 'Accept payments securely and efficiently with our payment processing solutions.',
      },
    ],
  },
  'startup': {
    title: 'Startup Solutions',
    description: 'Innovative and cost-effective solutions to help startups grow and scale quickly.',
    icon: <Rocket className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Our startup solutions are designed to help new businesses launch and scale quickly. We understand that startups need to move fast, validate their ideas, and adapt to market feedback. Our team of experts works closely with founders to develop and implement solutions that enable rapid growth while keeping costs under control.',
    benefits: [
      'Rapid development and deployment',
      'Cost-effective solutions with flexible pricing',
      'Scalable architecture to accommodate growth',
      'Technical expertise and guidance',
      'Focus on core business while we handle the technology',
    ],
    offerings: [
      {
        title: 'MVP Development',
        description: 'Quickly build and launch a Minimum Viable Product to validate your idea and attract investors.',
      },
      {
        title: 'Scalable Infrastructure',
        description: 'Build a technical foundation that can scale as your business grows.',
      },
      {
        title: 'Growth Hacking',
        description: 'Implement data-driven strategies to acquire and retain users quickly and cost-effectively.',
      },
      {
        title: 'Investor Pitch Preparation',
        description: 'Get help preparing your technical pitch and demo for investor presentations.',
      },
      {
        title: 'Agile Development',
        description: 'Adopt agile methodologies to quickly respond to market feedback and changing requirements.',
      },
    ],
  },
};

export type SolutionSlug = keyof typeof solutionDetails;
