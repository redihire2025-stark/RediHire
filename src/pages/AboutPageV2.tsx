import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Rocket } from 'lucide-react';
import StatCounter from '../components/StatCounter';
import { aboutStats, coreValues, teamMembers } from '../data/aboutContent';
import PageHeroV2 from '../components/v2/PageHeroV2';
import CTASectionV2 from '../components/v2/CTASectionV2';

const valueIcons = [Target, Lightbulb, Users];

const AboutPageV2: React.FC = () => {
  return (
    <div>
      <PageHeroV2
        eyebrow="About Us"
        title="The people and story behind Redihire"
        subtitle="Founded in 2024 to bridge the gap between talent, technology, and opportunity — here's our mission, our values, and the team driving it forward."
      />

      {/* Story + Mission/Vision */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2024, REDIHIRE was established with a vision to bridge the gap between talent, technology, and opportunity. We specialize in SAP services, RPA automation, digital transformation, staffing, and full-scale web and app development, empowering organizations to achieve operational excellence.
              </p>
              <p className="text-gray-600 mb-4">
                At REDIHIRE, we don't just connect talent with the right opportunities — we also drive innovation through end-to-end project development and digital marketing strategies that enhance visibility and growth. Our creative division leads in next-gen gaming development, crafting immersive and cutting-edge experiences powered by the latest technologies.
              </p>
              <p className="text-gray-600">
                Driven by innovation and a commitment to excellence, we empower businesses and individuals to thrive in the digital era — shaping the future through smart automation, digital innovation, and strategic workforce solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Our team"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-primary to-red-700 text-white p-8 rounded-2xl shadow-md"
            >
              <Rocket className="w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-white/85 text-sm">
                To empower businesses with innovative technology solutions that drive growth, improve efficiency, and create competitive advantage.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-neutral-800 to-neutral-950 text-white p-8 rounded-2xl shadow-md"
            >
              <Target className="w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Our Vision</h3>
              <p className="text-white/85 text-sm">
                To be the global leader in providing transformative technology solutions that enable businesses to thrive in the digital age.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section bg-primary bg-opacity-10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Impact</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Numbers that speak for our success and commitment to excellence</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutStats.map((stat, index) => (
              <StatCounter key={index} value={stat.value} label={stat.label} suffix={stat.suffix} icon={stat.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide our actions and decisions every day</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => {
              const Icon = valueIcons[index % valueIcons.length];
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-white p-8 rounded-2xl shadow-md border border-gray-100"
                >
                  <motion.div
                    className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-7 h-7" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Board / Team */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Board</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The people steering Redihire's mission and growth</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm p-6 text-center"
              >
                <motion.img
                  src={member.image}
                  alt={member.name}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                  className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-gray-100"
                />
                <h3 className="font-bold mt-4">{member.name}</h3>
                <p className="text-primary text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASectionV2
        title="Ready to work with us?"
        subtitle="Reach out to us today to discover how our innovative technology solutions can drive your business growth and success."
        primary={{ to: '/contact', label: 'Get in Touch' }}
      />
    </div>
  );
};

export default AboutPageV2;
