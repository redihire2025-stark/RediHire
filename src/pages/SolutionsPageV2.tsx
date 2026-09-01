import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { solutionsList } from '../data/solutionsListContent';
import PageHeroV2 from '../components/v2/PageHeroV2';
import CTASectionV2 from '../components/v2/CTASectionV2';

const SolutionsPageV2: React.FC = () => {
  return (
    <div>
      <PageHeroV2
        eyebrow="Our Solutions"
        title="Solutions shaped around your business size"
        subtitle="Whether you're an enterprise, a small business, or a fast-moving startup, we tailor the technology to fit — not the other way around."
      />

      <section className="section bg-gray-50">
        <div className="container space-y-6">
          {solutionsList.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row"
            >
              <div className="md:w-2/5 relative h-56 md:h-auto overflow-hidden">
                <img src={solution.imageUrl} alt={solution.title} className="w-full h-full object-cover"  loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r" />
                <motion.div
                  className="absolute bottom-4 left-4 w-12 h-12 text-white bg-primary rounded-lg p-2.5"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {solution.icon}
                </motion.div>
              </div>

              <div className="p-8 md:w-3/5 flex flex-col">
                <h2 className="text-2xl font-bold mb-3">{solution.title}</h2>
                <p className="text-gray-600 mb-5">{solution.description}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-start text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/solutions/${solution.id}`}
                  className="inline-flex items-center text-primary font-medium mt-auto group"
                >
                  Learn More
                  <ArrowRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASectionV2
        title="Find the right solution for your business"
        subtitle="Contact us today to discuss how our solutions can address your specific business challenges."
        primary={{ to: '/contact', label: 'Contact Us' }}
      />
    </div>
  );
};

export default SolutionsPageV2;
