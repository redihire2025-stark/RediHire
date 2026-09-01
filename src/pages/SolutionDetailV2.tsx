import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { solutionDetails, type SolutionSlug } from '../data/solutionDetailContent';
import PageHeroV2 from '../components/v2/PageHeroV2';
import CTASectionV2 from '../components/v2/CTASectionV2';

const SolutionDetailV2: React.FC = () => {
  const { solution } = useParams<{ solution: string }>();
  const currentSolution = solution ? solutionDetails[solution as SolutionSlug] : null;

  if (!currentSolution) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Solution Not Found</h1>
        <p className="mb-8">The solution you're looking for doesn't exist or has been moved.</p>
        <Link to="/solutions" className="btn btn-primary">
          View All Solutions
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeroV2
        eyebrow="Solution"
        title={currentSolution.title}
        subtitle={currentSolution.description}
        backTo={{ to: '/solutions', label: 'Back to Solutions' }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="w-20 h-20 mx-auto bg-primary text-white rounded-2xl p-4 shadow-lg"
        >
          {currentSolution.icon}
        </motion.div>
      </PageHeroV2>

      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                src={currentSolution.imageUrl}
                alt={currentSolution.title}
                className="w-full h-80 object-cover rounded-2xl mb-8 shadow-md"
               loading="lazy" decoding="async" />

              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-gray-600 mb-8">{currentSolution.longDescription}</p>

              <h2 className="text-2xl font-bold mb-4">Our Offerings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {currentSolution.offerings.map((offering, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                  >
                    <h3 className="text-lg font-bold mb-2 text-primary">{offering.title}</h3>
                    <p className="text-gray-600 text-sm">{offering.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-md p-6 sticky top-24"
              >
                <h2 className="text-xl font-bold mb-4">Benefits</h2>
                <ul className="space-y-3 mb-8">
                  {currentSolution.benefits.map((benefit, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      className="flex"
                    >
                      <CheckCircle className="w-5 h-5 text-primary mr-2 shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>

                <Link to="/contact" className="btn btn-primary w-full text-center block">
                  Get Started
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CTASectionV2
        title="Ready to transform your business?"
        subtitle={`Contact us today to discuss how our ${currentSolution.title} can help your business grow and succeed.`}
        primary={{ to: '/contact', label: 'Contact Us' }}
      />
    </div>
  );
};

export default SolutionDetailV2;
