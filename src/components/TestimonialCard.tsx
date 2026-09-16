import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  testimonial: string;
  rating: number;
  imageUrl: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  role,
  company,
  testimonial,
  rating,
  imageUrl,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="relative bg-white rounded-3xl shadow-xl shadow-gray-200/60 border border-gray-100 p-8 h-full overflow-hidden"
    >
      <Quote className="absolute -top-2 -right-2 w-24 h-24 text-primary/5 rotate-6" strokeWidth={1} />

      <div className="relative flex mb-5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}
          />
        ))}
      </div>

      <p className="relative text-gray-700 leading-relaxed mb-8">&ldquo;{testimonial}&rdquo;</p>

      <div className="relative flex items-center pt-6 border-t border-gray-100">
        <div className="p-0.5 rounded-full bg-gradient-to-br from-primary to-purple-500 mr-4">
          <img
            src={imageUrl}
            alt={name}
            className="w-12 h-12 rounded-full object-cover border-2 border-white"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">{name}</h3>
          <p className="text-gray-500 text-sm">{role}, {company}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;