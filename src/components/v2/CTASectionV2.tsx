import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface CTASectionV2Props {
  title: string;
  subtitle: string;
  primary: { to: string; label: string };
  secondary?: { to: string; label: string };
}

const CTASectionV2: React.FC<CTASectionV2Props> = ({ title, subtitle, primary, secondary }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-neutral-900">
      <div className="container text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-white/80 max-w-2xl mx-auto mb-8"
        >
          {subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link to={primary.to} className="btn bg-white text-primary hover:bg-gray-100 inline-block">
              {primary.label}
            </Link>
          </motion.div>
          {secondary && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                to={secondary.to}
                className="btn border border-white text-white hover:bg-white hover:text-primary inline-block"
              >
                {secondary.label}
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default CTASectionV2;
