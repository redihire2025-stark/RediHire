import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const contactInfo = [
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Our Location',
    details: ' Road no :3, Plot no :35 , Krishna Nagar Colony, Shivapuri Colony, L.B. Nagar, Hyderabad, Telangana 500035',
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Phone Number',
    details: '+91 8977787091,<br />+91 8977787092,<br />+91 8977787093.',
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email Address',
    details: 'sales@redihire.com',
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Working Hours',
    details: 'Monday - Friday: 9AM - 6PM',
  },
];

export const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d239.56627241965677!2d78.54194804574126!3d17.350882826052697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e1!3m2!1sen!2sin!4v1762067526873!5m2!1sen!2sin';

export const faqs = [
  {
    question: 'What services do you offer?',
    answer:
      'We offer a wide range of technology services including staffing, gaming, web and app development, digital transformations, and digital marketing. Each service is tailored to meet the specific needs of our clients.',
  },
  {
    question: 'How do I request a quote for my project?',
    answer:
      "You can request a quote by filling out the contact form on this page or by calling our office directly. We'll get back to you within 24 hours to discuss your project requirements and provide a detailed quote.",
  },
  {
    question: 'Do you work with clients internationally?',
    answer:
      'Yes, we work with clients globally. Our team is experienced in collaborating remotely and we have clients across North America, Europe, Asia, and Australia. We use various tools and processes to ensure smooth communication and project delivery regardless of location.',
  },
  {
    question: 'What is your typical project timeline?',
    answer:
      "Project timelines vary depending on the scope and complexity of the project. During our initial consultation, we'll discuss your requirements and provide an estimated timeline. We pride ourselves on delivering projects on time and within budget.",
  },
  {
    question: 'Do you provide ongoing support after project completion?',
    answer:
      'Yes, we offer various support and maintenance packages to ensure your solution continues to perform optimally after launch. Our team is available to provide technical support, updates, and enhancements as needed.',
  },
];
