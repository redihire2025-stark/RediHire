import { Building2, Building, Rocket } from 'lucide-react';

export const solutionsList = [
  {
    id: 'enterprise',
    title: 'Enterprise Solutions',
    description: 'Comprehensive technology solutions designed for large organizations with complex needs.',
    icon: <Building2 className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'Enterprise Resource Planning (ERP)',
      'Customer Relationship Management (CRM)',
      'Business Intelligence & Analytics',
      'Cloud Infrastructure',
      'Cybersecurity Solutions',
    ],
  },
  {
    id: 'small-business',
    title: 'Small Business Solutions',
    description: 'Affordable and scalable solutions tailored for small to medium-sized businesses.',
    icon: <Building className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'Business Management Software',
      'E-commerce Solutions',
      'Digital Marketing',
      'IT Support & Management',
      'Payment Processing',
    ],
  },
  {
    id: 'startup',
    title: 'Startup Solutions',
    description: 'Innovative and cost-effective solutions to help startups grow and scale quickly.',
    icon: <Rocket className="w-full h-full" />,
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: [
      'MVP Development',
      'Scalable Infrastructure',
      'Growth Hacking',
      'Investor Pitch Preparation',
      'Agile Development',
    ],
  },
];
