import { Users, Award, Clock, ThumbsUp } from 'lucide-react';

export const aboutStats = [
  { value: 12, label: 'Clients Worldwide', icon: <Users className="w-full h-full" /> },
  { value: 5, label: 'Products Delivered', icon: <Award className="w-full h-full" /> },
  { value: 24, label: '24/7 Support', icon: <Clock className="w-full h-full" />, suffix: '/7' },
  { value: 99, label: 'Satisfaction Rate', icon: <ThumbsUp className="w-full h-full" />, suffix: '%' },
];

export const teamMembers = [
  { name: 'Charan', role: 'Board Member', image: '/Logo/profile.webp', bio: ' ' },
  { name: 'Chandra', role: 'Board Member', image: '/Logo/C.png', bio: ' ' },
  { name: 'Mahesh Lakshman', role: 'Board Member', image: '/Logo/M.png', bio: ' ' },
  { name: 'Rohit Sai', role: 'Board Member', image: '/Logo/SA.png', bio: ' ' },
];

export const coreValues = [
  {
    title: 'Excellence',
    description:
      'We are committed to delivering the highest quality in everything we do, continuously striving to exceed expectations and set new industry standards. While embracing innovation, we also preserve traditional values, ensuring integrity, trust, and excellence in every aspect of our work.',
  },
  {
    title: 'Innovation',
    description:
      'We foster a culture of innovation, constantly exploring new ideas and technologies to drive progress. By challenging the status quo and embracing creativity, we develop groundbreaking solutions that solve complex challenges. Our forward-thinking approach keeps us ahead in a fast-evolving world.',
  },
  {
    title: 'Collaboration',
    description:
      'We believe in the power of teamwork and collaboration, bringing together like-minded individuals to drive success. By working closely with our clients and partners, we harness collective expertise and effort to achieve shared goals and create lasting value.',
  },
];
