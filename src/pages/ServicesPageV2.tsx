import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { servicesList } from '../data/servicesListContent';
import PageHeroV2 from '../components/v2/PageHeroV2';
import CTASectionV2 from '../components/v2/CTASectionV2';

const ServicesPageV2: React.FC = () => {
  return (
    <div>
      <PageHeroV2
        eyebrow="What We Do"
        title="Services built to move your business forward"
        subtitle="Comprehensive technology solutions tailored to meet your business needs — from enterprise systems to next-gen product development."
      />

      {/* Services Grid */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl shadow-md overflow-hidden flex flex-col"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
                  <motion.div
                    className="absolute bottom-4 left-4 w-11 h-11 text-white bg-primary rounded-lg p-2.5"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {service.icon}
                  </motion.div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">{service.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {service.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {feature.length > 24 ? `${feature.slice(0, 24)}…` : feature}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/services/${service.id}`}
                    className="inline-flex items-center text-primary font-medium mt-auto group/link"
                  >
                    Learn More
                    <ArrowRight className="ml-1.5 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASectionV2
        title="Ready to get started?"
        subtitle="Contact us today to discuss how our services can help your business grow and succeed."
        primary={{ to: '/contact', label: 'Contact Us' }}
      />
    </div>
  );
};

export default ServicesPageV2;
