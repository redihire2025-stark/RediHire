import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { ecosystemProducts, upcomingProducts } from '../data/homeContent';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'Career', path: '/carrerspage' },
];

const serviceLinks = [
  { name: 'SAP Services', path: '/services/sap-services' },
  { name: 'RPA Automation', path: '/services/rpa-automation' },
  { name: 'Digital Transformations', path: '/services/digital-transformations' },
  { name: 'Gaming', path: '/services/gaming' },
  { name: 'Web & App Development', path: '/services/web-app-development' },
  { name: 'Staffing', path: '/services/staffing' },
  { name: 'Digital Marketing', path: '/services/digital-marketing' },
  { name: 'Payroll Services', path: '/services/payroll-services' },
];

const allProducts = [...ecosystemProducts, ...upcomingProducts];
const FOOTER_PRODUCT_LIMIT = 4;
const ecosystemLinks = allProducts.slice(0, FOOTER_PRODUCT_LIMIT).map(({ name, url }) => ({ name, url }));

const socials = [
  { icon: Facebook, url: 'https://www.facebook.com/share/19jUuJv7x1/?mibextid=wwXIfr' },
  { icon: Twitter, url: 'https://x.com/c2c2025?s=21' },
  { icon: Instagram, url: 'https://www.instagram.com/redihire?igsh=MTNjZTZ1YmVjMjRnaQ==' },
  { icon: Linkedin, url: 'https://www.linkedin.com/company/redihire' },
];

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-neutral-900 to-black text-white">
      <div className="container py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5"
        >
          {/* Company Info */}
          <div className="lg:col-span-2">
            <img src="/Logo/footerv2logo.png" alt="Redihire Global Services" className="w-48 h-auto mb-6"  loading="lazy" decoding="async" />
            <p className="mb-5 text-gray-400 text-sm max-w-xs">
              From automation to innovation — empowering businesses with SAP, RPA, digital transformation, gaming, web, staffing, and marketing excellence.
            </p>
            <div className="flex space-x-3">
              {socials.map(({ icon: Icon, url }, index) => (
                <motion.a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-gray-300 hover:bg-primary hover:text-white transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-300">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors text-sm" onClick={scrollTop}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-300">Our Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors text-sm" onClick={scrollTop}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem + Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-300">Our Products</h3>
            <ul className="space-y-2 mb-6">
              {ecosystemLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                    <ExternalLink className="ml-1.5 w-3 h-3" />
                  </a>
                </li>
              ))}
              {allProducts.length > FOOTER_PRODUCT_LIMIT && (
                <li>
                  <a
                    href="/#ecosystem"
                    className="inline-flex items-center text-primary hover:text-white transition-colors text-sm font-medium"
                  >
                    View all products
                  </a>
                </li>
              )}
            </ul>

            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-300">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400">L.B. Nagar, Hyderabad, Telangana</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-primary shrink-0" />
                <span className="text-gray-400">+91-8977787091</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-primary shrink-0" />
                <span className="text-gray-400">sales@Redihire.com</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="py-4 text-center text-gray-500 text-sm border-t border-white/10">
        <div className="container">
          <p>© {new Date().getFullYear()} Redihire. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
