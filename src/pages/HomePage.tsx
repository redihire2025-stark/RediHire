import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ServiceCard from '../components/ServiceCard';
import FeatureCard from '../components/FeatureCard';
import StatCounter from '../components/StatCounter';
import TestimonialCard from '../components/TestimonialCard';
import LocationCard from '../components/LocationCard';
import { ArrowRight, ExternalLink, ChevronDown } from 'lucide-react';
import {
  services,
  features,
  stats,
  testimonials,
  locations,
  clientLogos,
  ecosystemProducts,
  upcomingProducts,
} from '../data/homeContent';

const heroStats = [
  { value: '12+', label: 'Clients Worldwide' },
  { value: '6+', label: 'Products Delivered' },
  { value: '24/7', label: 'Support' },
  { value: '99%', label: 'Satisfaction' },
];

const AnimatedHeroStat: React.FC<{ value: string }> = ({ value }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  const match = value.match(/^(\d+)(.*)$/);
  const hasNumber = match !== null;
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    if (!isInView || !hasNumber) return;
    let frameId: number;
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, hasNumber, target]);

  return (
    <div ref={ref} className="text-2xl font-bold text-gray-900">
      {hasNumber ? count : value}
      {hasNumber && suffix}
    </div>
  );
};

const HomePage: React.FC = () => {
  const [flagshipProduct, ...otherProducts] = [...ecosystemProducts, ...upcomingProducts];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        {/* Soft gradient mesh background, gently drifting */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl will-change-transform"
            animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
            transition={{ duration: 12, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          />
          {/* Static (non-animated) to keep continuous compositing cost low */}
          <div className="absolute top-1/3 -right-24 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />
        </div>

        <div className="w-full max-w-[1600px] mx-auto px-4 pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div className="text-left lg:self-start">
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6"
              >
                Redi<span>hire</span> Global Services
              </motion.span>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
                }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900"
              >
                {['Innovate.', 'Automate.'].map((word) => (
                  <motion.span
                    key={word}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="inline-block mr-3"
                  >
                    {word}
                  </motion.span>
                ))}
                <br />
                <motion.span
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  className="inline-block text-primary mr-3"
                >
                  Elevate
                </motion.span>
                <motion.span
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  className="inline-block"
                >
                  your business.
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-gray-600 mb-8 max-w-2xl"
              >
                From SAP and RPA to staffing, gaming, and digital marketing — we build the
                technology and teams that power growing businesses, plus a family of products
                used every day: RhirePro, Lutii Studios, and EatUp.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-12"
              >
                <a href="#services" className="btn btn-primary inline-flex items-center">
                  Our Services <ArrowRight className="ml-2 w-4 h-4" />
                </a>
                <a href="/contact" className="btn btn-outline">
                  Get Started
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-lg"
              >
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <AnimatedHeroStat value={stat.value} />
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: full product lineup, bento-style */}
            <div className="hidden lg:grid grid-cols-2 gap-4 w-full max-w-xl">
              <motion.a
                href={flagshipProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ y: -4, scale: 1.015 }}
                className={`group relative overflow-hidden col-span-2 flex items-center gap-5 rounded-2xl shadow-xl bg-gradient-to-br ${flagshipProduct.gradient} p-6 text-white`}
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
                <motion.div
                  className="bg-white rounded-xl p-3 shrink-0"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <img src={flagshipProduct.logo} alt={flagshipProduct.name} className="h-10 w-auto object-contain" loading="eager" decoding="async" fetchpriority="high" />
                </motion.div>
                <div className="min-w-0">
                  <div className="font-bold text-lg">{flagshipProduct.name}</div>
                  <div className="text-sm text-white/85">{flagshipProduct.tagline}</div>
                </div>
                <ArrowRight className="ml-auto w-5 h-5 opacity-70 shrink-0 transition-transform group-hover:translate-x-1" />
              </motion.a>

              {otherProducts.map((product, index) => (
                <motion.a
                  key={product.name}
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 24, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className={`group relative overflow-hidden flex flex-col justify-between min-h-[132px] rounded-2xl shadow-lg bg-gradient-to-br ${product.gradient} p-4 text-white ${
                    otherProducts.length % 2 === 1 && index === otherProducts.length - 1 ? 'col-span-2' : ''
                  }`}
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
                  {'badge' in product && product.badge && (
                    <span className="absolute top-2.5 right-2.5 text-[10px] font-semibold bg-white/20 px-2 py-0.5 rounded-full">
                      {product.badge}
                    </span>
                  )}
                  <div className="bg-white rounded-lg p-2 w-fit">
                    <img src={product.logo} alt={product.name} className="h-6 w-auto object-contain" loading="lazy" decoding="async" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{product.name}</div>
                    <div className="text-xs text-white/80 line-clamp-2">{product.tagline}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="hidden md:flex justify-center pb-6 text-gray-400"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Trust strip: client logos, right under the hero */}
      <section className="py-12 border-y border-gray-100 bg-white">
        <div className="container">
          <p className="text-center text-sm uppercase tracking-wide text-gray-500 mb-8">
            Trusted by forward-thinking companies worldwide
          </p>
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 0, disableOnInteraction: false }}
            speed={4000}
            loop={true}
            grabCursor={true}
            slidesPerView={5}
            spaceBetween={30}
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 20 },
              640: { slidesPerView: 3, spaceBetween: 30 },
              1024: { slidesPerView: 5, spaceBetween: 40 },
            }}
            className="w-full"
          >
            {clientLogos.map((client, index) => (
              <SwiperSlide key={index} className="flex justify-center items-center">
                <img
                  src={client.logo}
                  alt={`Client ${index}`}
                  className="h-16 sm:h-20 object-contain opacity-70 hover:opacity-100 transition duration-300 ease-in-out grayscale hover:grayscale-0"
                 loading="lazy" decoding="async" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Provide</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Innovative technology solutions designed to align with your business needs and accelerate growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                imageUrl={service.imageUrl}
                link={service.link}
                delay={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Product Ecosystem</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Beyond services, we build and operate our own products — each with its own brand,
              team, and customers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystemProducts.map((product, index) => (
              <motion.a
                key={product.name}
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`rounded-2xl p-6 text-white bg-gradient-to-br ${product.gradient} shadow-lg flex flex-col`}
              >
                <div className="bg-white rounded-lg p-3 mb-4 w-fit">
                  <img src={product.logo} alt={product.name} className="h-8 w-auto object-contain"  loading="lazy" decoding="async" />
                </div>
                <h3 className="text-lg font-bold mb-1">{product.name}</h3>
                <p className="text-sm text-white/85 mb-4 flex-grow">{product.tagline}</p>
                <span className="inline-flex items-center text-sm font-medium">
                  Visit site <ExternalLink className="ml-1.5 w-3.5 h-3.5" />
                </span>
              </motion.a>
            ))}

            {upcomingProducts.map((product, index) => (
              <motion.a
                key={product.name}
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (ecosystemProducts.length + index) * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative rounded-2xl p-6 text-white bg-gradient-to-br ${product.gradient} shadow-lg flex flex-col`}
              >
                <span className="absolute top-4 right-4 text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">
                  {product.badge}
                </span>
                <div className="bg-white rounded-lg p-3 mb-4 w-fit">
                  <img src={product.logo} alt={product.name} className="h-8 w-auto object-contain"  loading="lazy" decoding="async" />
                </div>
                <h3 className="text-lg font-bold mb-1">{product.name}</h3>
                <p className="text-sm text-white/85 mb-4 flex-grow">{product.tagline}</p>
                <span className="inline-flex items-center text-sm font-medium">
                  Preview <ExternalLink className="ml-1.5 w-3.5 h-3.5" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-primary bg-opacity-10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Stats</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Success in Numbers - A Testament to Our Excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCounter
                key={index}
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                icon={stat.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section - clean grid instead of the marquee */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Solving Challenges, Creating Opportunities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our expertise ensures seamless solutions that turn challenges into business success.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              >
                <FeatureCard
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                  index={index}
                  isVisible={true}
                  animationType={feature.animation.type as 'rotate' | 'pulse' | 'bounce' | 'rise'}
                  animationDuration={feature.animation.duration}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Testimonials Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-sm order-2 lg:order-1"
            >
              <h3 className="text-2xl font-bold mb-6 text-center">What Our Clients Say</h3>

              <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                spaceBetween={30}
                slidesPerView={1}
              >
                {testimonials.map((testimonial, index) => (
                  <SwiperSlide key={index}>
                    <TestimonialCard
                      name={testimonial.name}
                      role={testimonial.role}
                      company={testimonial.company}
                      testimonial={testimonial.testimonial}
                      rating={testimonial.rating}
                      imageUrl={testimonial.imageUrl}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2024, REDIHIRE was established with a vision to bridge the gap between talent, technology, and opportunity. We specialize in SAP services, RPA automation, digital transformation, staffing, and full-scale web and app development, empowering organizations to achieve operational excellence.
              </p>
              <p className="text-gray-600 mb-4">
                At REDIHIRE, we don't just connect talent with the right opportunities — we also drive innovation through end-to-end project development and digital marketing strategies that enhance visibility and growth. Our creative division leads in next-gen gaming development, crafting immersive and cutting-edge experiences powered by the latest technologies.
              </p>
              <p className="text-gray-600 mb-10">
                Driven by innovation and a commitment to excellence, we empower businesses and individuals to thrive in the digital era — shaping the future through smart automation, digital innovation, and strategic workforce solutions.
              </p>
              <a href="/about" className="btn btn-primary">
                Learn More About Us
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Global Presence</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We serve clients worldwide with offices and operations in key locations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {locations.map((location, index) => (
              <LocationCard
                key={index}
                name={location.name}
                imageUrl={location.imageUrl}
                delay={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <motion.section
        className="py-20 bg-gradient-to-r from-primary via-red-700 to-neutral-900 bg-[length:200%_200%]"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Ready to build with us?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-white/80 max-w-2xl mx-auto mb-8"
          >
            Whether you need enterprise solutions or you're looking to join our team, we'd love to hear from you.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a href="/contact" className="btn bg-white text-primary hover:bg-gray-100">
              Contact Us
            </a>
            <a href="/carrerspage" className="btn border border-white text-white hover:bg-white hover:text-primary">
              View Careers
            </a>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;
