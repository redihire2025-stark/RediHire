import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface PageHeroV2Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backTo?: { to: string; label: string };
  children?: React.ReactNode;
}

const blobTransition = (duration: number, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  repeatType: 'mirror' as const,
  ease: 'easeInOut',
});

const PageHeroV2: React.FC<PageHeroV2Props> = ({ eyebrow, title, subtitle, backTo, children }) => {
  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={blobTransition(10)}
        />
        <motion.div
          className="absolute top-1/3 -right-24 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
          animate={{ x: [0, -20, 0], y: [0, -15, 0] }}
          transition={blobTransition(12, 1)}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"
          animate={{ x: [0, 15, 0], y: [0, -10, 0] }}
          transition={blobTransition(14, 2)}
        />
      </div>

      <div className="container px-4 text-center">
        {backTo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <Link to={backTo.to} className="inline-flex items-center text-gray-500 hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {backTo.label}
            </Link>
          </motion.div>
        )}

        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6"
          >
            {eyebrow}
          </motion.span>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PageHeroV2;
