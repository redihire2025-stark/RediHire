import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { solutionDetails, type SolutionSlug } from '../data/solutionDetailContent';

const SolutionDetailV1: React.FC = () => {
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
      {/* Hero Section */}
      <section className="relative py-20 bg-primary">
        <div className="container relative z-10 px-4">
          <Link to="/solutions" className="inline-flex items-center text-white mb-6 hover:underline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Solutions
          </Link>

          <div className="flex flex-col md:flex-row items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="md:w-2/3 mb-8 md:mb-0 md:pr-8"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                {currentSolution.title}
              </h1>

              <p className="text-xl mb-8 text-white">
                {currentSolution.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:w-1/3 flex justify-center"
            >
              <div className="w-32 h-32 bg-white bg-opacity-10 rounded-full flex items-center justify-center text-white p-6">
                {currentSolution.icon}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={currentSolution.imageUrl}
                  alt={currentSolution.title}
                  className="w-full h-80 object-cover rounded-lg mb-8"
                 loading="lazy" decoding="async" />

                <h2 className="text-2xl font-bold mb-4">Overview</h2>
                <p className="text-gray-600 mb-8">
                  {currentSolution.longDescription}
                </p>

                <h2 className="text-2xl font-bold mb-4">Our Offerings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {currentSolution.offerings.map((offering, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
                    >
                      <h3 className="text-xl font-bold mb-2">{offering.title}</h3>
                      <p className="text-gray-600">{offering.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-gray-100 rounded-lg p-6 sticky top-24"
              >
                <h2 className="text-2xl font-bold mb-4">Benefits</h2>
                <ul className="space-y-3 mb-8">
                  {currentSolution.benefits.map((benefit, index) => (
                    <li key={index} className="flex">
                      <CheckCircle className="w-6 h-6 text-primary mr-2 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="btn btn-primary w-full text-center">
                  Get Started
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Contact us today to discuss how our {currentSolution.title} can help your business grow and succeed.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SolutionDetailV1;
