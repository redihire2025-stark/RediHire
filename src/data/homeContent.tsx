import {
  Users, Code, Gamepad2, BarChart3, Zap, DollarSign,
  BarChart, Shield, Clock, Users2, Award, ThumbsUp,
  Database,
  Cpu,
  Megaphone,
  Wallet
} from 'lucide-react';

export const services = [
  {
    title: 'SAP Services',
    description: 'Empowering enterprises with end-to-end SAP implementation, integration, and support for smarter operations.',
    icon: <Database className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/services/sap-services',
  },
  {
    title: 'RPA Automation',
    description: 'Automate repetitive processes and enhance efficiency with our intelligent Robotic Process Automation solutions.',
    icon: <Cpu className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/services/rpa-automation',
  },
  {
    title: 'Digital Transformation',
    description: 'Accelerate business growth with next-gen digital transformation strategies and solutions.',
    icon: <BarChart3 className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/services/digital-transformation',
  },
  {
    title: 'Gaming',
    description: 'Designing and developing immersive, next-level gaming experiences powered by innovation.',
    icon: <Gamepad2 className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/services/gaming',
  },
  {
    title: 'Web & App Development',
    description: 'Building high-performance web and mobile applications tailored to your business needs.',
    icon: <Code className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/services/web-app-development',
  },
  {
    title: 'Staffing',
    description: 'Connecting top talent with global opportunities through strategic staffing and workforce solutions.',
    icon: <Users className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/services/staffing',
  },
  {
    title: 'Digital Marketing',
    description: 'Boost your online presence and reach with performance-driven digital marketing campaigns.',
    icon: <Megaphone className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/services/digital-marketing',
  },
  {
    title: 'Payroll Services',
    description: 'Accurate, compliant, and on-time payroll management handled end-to-end so you can focus on your business.',
    icon: <Wallet className="w-full h-full" />,
    imageUrl:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/services/payroll-services',
  },
];

export const features = [
  {
    id: 1,
    title: 'Achieve Faster Growth',
    description: 'Unlock your company’s potential with strategic and scalable enterprise solutions.',
    icon: <Zap className="w-full h-full" />,
    animation: { type: 'pulse', duration: 2 },
  },
  {
    id: 2,
    title: 'Empower ERP & SAP Efficiency',
    description: 'Streamline enterprise operations with our SAP and ERP integration services for smarter business management.',
    icon: <Database className="w-full h-full" />,
    animation: { type: 'rotate', duration: 4 },
  },
  {
    id: 3,
    title: 'Automate with RPA',
    description: 'Eliminate repetitive tasks and boost productivity with intelligent RPA automation solutions.',
    icon: <Cpu className="w-full h-full" />,
    animation: { type: 'bounce', duration: 2.5 },
  },
  {
    id: 4,
    title: 'Optimize Costs',
    description: 'Reduce operational expenses and maximize ROI through process automation and digital efficiency.',
    icon: <DollarSign className="w-full h-full" />,
    animation: { type: 'pulse', duration: 2.5 },
  },
  {
    id: 5,
    title: 'Drive Digital Transformation',
    description: 'Transform your business with next-gen digital solutions that enhance agility and innovation.',
    icon: <BarChart className="w-full h-full" />,
    animation: { type: 'rise', duration: 3 },
  },
  {
    id: 6,
    title: 'Ensure Security & Compliance',
    description: 'Protect critical business data with enterprise-grade security and regulatory compliance solutions.',
    icon: <Shield className="w-full h-full" />,
    animation: { type: 'pulse', duration: 3 },
  },
];

export const stats = [
  { value: 12, label: 'Clients Worldwide', icon: <Users2 className="w-full h-full" /> },
  { value: 6, label: 'Products Delivered', icon: <Award className="w-full h-full" /> },
  { value: 24, label: '24/7 Support', icon: <Clock className="w-full h-full" />, suffix: '/7' },
  { value: 99, label: 'Satisfaction Rate', icon: <ThumbsUp className="w-full h-full" />, suffix: '%' },
];

export const testimonials = [
  {
    name: 'Pranav',
    role: 'HR Manager',
    company: 'Kronocode LLC',
    testimonial:
      'RediHire delivered a seamless project setup with excellent support in deployment, DNS, and email configuration. Their clear step-by-step guidance and understanding of our constraints made the collaboration smooth and reliable',
    rating: 5,
    imageUrl: '/Logo/profile.webp',
  },
  {
    name: 'Samar Shoham',
    role: 'CEO s Founder',
    company: 'Malayaj Solutions',
    testimonial: 'Redihire strategic approach to talent acquisition transformed our hiring process',
    rating: 5,
    imageUrl: '/Logo/profile.webp',
  },
  {
    name: 'Aadra Sundar',
    role: 'Executive',
    company: 'Awign Solutions',
    testimonial: 'Redihire innovative approach to project development provided us with a competitive edge',
    rating: 5,
    imageUrl: '/Logo/profile.webp',
  },
  {
    name: ' Raja Chereddy',
    role: ' CEO s Founder',
    company: 'Connectrz',
    testimonial: 'The partnership with Redihire has been instrumental in scaling our operations.',
    rating: 5,
    imageUrl: '/Logo/profile.webp',
  },
];

export const locations = [
  { name: 'Hyderabad', imageUrl: '/Logo/hitex.png' },
  { name: 'Mangalagiri', imageUrl: '/Logo/Krishna.png' },
  {
    name: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
];

export const clientLogos = [
  { logo: '/Logo/Clients/connectraz.png' },
  { logo: '/Logo/Clients/awign.png' },
  { logo: '/Logo/Clients/malayaj.png' },
  { logo: '/Logo/Clients/quicksilver.png' },
  { logo: '/Logo/Clients/kcs.png' },
  { logo: '/Logo/Clients/cbspl.png' },
  { logo: '/Logo/Clients/jpitstaffing.jpg' },
  { logo: '/Logo/Clients/witqualis.png' },
  { logo: '/Logo/Clients/innoscales.png' },
];

// Sibling products under the Redihire umbrella, with brand colors pulled
// from each product's own logo so the ecosystem section reads as "family
// of products" rather than a plain logo strip.
export const ecosystemProducts = [
  {
    name: 'RhirePro',
    tagline: 'Recruitment platform — post jobs, find talent',
    logo: '/Logo/Rhirepro.png',
    url: 'https://www.rhirepro.com/',
    gradient: 'from-red-600 to-neutral-900',
  },
  {
    name: 'Lutii Studios',
    tagline: 'Game development & interactive experiences',
    logo: '/Logo/Lutti.png',
    url: 'https://www.luttistudios.in',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    name: 'EatUp',
    tagline: 'Food delivery, made simple',
    logo: '/Logo/Eatup.png',
    url: 'https://eatups.netlify.app/',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    name: 'RediOps',
    tagline: 'MCP dashboard — monitors products, databases & server health',
    logo: '/Logo/RediOps.png',
    url: 'https://rediops-mcp.netlify.app/status',
    gradient: 'from-neutral-800 to-amber-600',
  },
  {
    name: 'TalentLens',
    tagline: 'Resume ATS scorer & JD match checker',
    logo: '/Logo/TalentLens.png',
    url: 'https://talentlensats.netlify.app/',
    gradient: 'from-violet-600 to-purple-500',
  },
];

export const upcomingProducts = [
  {
    name: 'Claim Sense AI',
    tagline: 'AI-powered document comparison & claims review',
    logo: '/Logo/Claimsense.png',
    url: 'https://claim-sense-ai.netlify.app/',
    gradient: 'from-blue-600 to-emerald-500',
    badge: 'Coming Soon',
  },
  {
    name: 'R Learn',
    tagline: 'Skill-updating platform for professionals',
    logo: '/Logo/R_learn_new.png',
    url: 'https://r-learn-platform.netlify.app/signin',
    gradient: 'from-indigo-600 to-violet-600',
    badge: '75% Live',
  },
];
