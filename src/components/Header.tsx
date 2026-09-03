import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { servicesList } from '../data/servicesListContent';

const services = servicesList.map((s) => ({ name: s.title, path: `/services/${s.id}`, icon: s.icon }));

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'Careers', path: '/carrerspage' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOverlayOpen, setServicesOverlayOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOverlayOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOverlayOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  const isActive = (path: string) => location.pathname === path;
  const isServicesActive = location.pathname.includes('/services');

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-md' : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto flex items-center justify-between py-2 px-6 lg:px-16">
        <Link to="/" className="flex items-center">
          <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}>
            <img src="/Logo/v2logo.png" alt="Redihire Global Services" className="w-40 h-auto" loading="eager" decoding="async" fetchpriority="high" />
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-2">
          <NavLink to="/" label="Home" active={isActive('/')} />

          <div ref={servicesRef} className="relative">
            <button
              className="relative px-3 py-2 font-medium flex items-center text-gray-700 hover:text-primary transition-colors"
              onClick={() => setServicesOverlayOpen(!servicesOverlayOpen)}
            >
              Services
              <motion.span animate={{ rotate: servicesOverlayOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="ml-1 w-4 h-4" />
              </motion.span>
              {isServicesActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full"
                />
              )}
            </button>

            <AnimatePresence>
              {servicesOverlayOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-[min(560px,90vw)] bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 z-50 overflow-hidden"
                >
                  <div className="grid grid-cols-2 gap-1">
                    {services.map((service, index) => (
                      <motion.div
                        key={service.path}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.03 }}
                      >
                        <Link
                          to={service.path}
                          className="group flex items-start gap-3 rounded-xl p-3 hover:bg-primary/5 transition-colors"
                        >
                          <span className="w-9 h-9 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="w-4 h-4">{service.icon}</span>
                          </span>
                          <span className="text-sm font-medium text-gray-800 group-hover:text-primary transition-colors leading-tight pt-1.5">
                            {service.name}
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                  <Link
                    to="/services"
                    className="mt-2 flex items-center justify-between rounded-xl px-3 py-2.5 bg-gray-50 hover:bg-primary/5 transition-colors text-sm font-semibold text-primary"
                  >
                    View all services
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navItems.slice(1).map((item) => (
            <NavLink key={item.path} to={item.path} label={item.name} active={isActive(item.path)} />
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="container py-4 space-y-1">
              <MobileLink to="/" label="Home" onClick={() => setMobileMenuOpen(false)} />

              <div>
                <button
                  className="flex items-center justify-between w-full py-2 text-gray-800 hover:text-primary"
                  onClick={() => setServicesOverlayOpen(!servicesOverlayOpen)}
                >
                  Services
                  <motion.span animate={{ rotate: servicesOverlayOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {servicesOverlayOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="pl-4 border-l-2 border-primary overflow-hidden"
                    >
                      {services.map((service) => (
                        <Link
                          key={service.path}
                          to={service.path}
                          className="block py-1.5 text-gray-600 hover:text-primary"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navItems.slice(1).map((item) => (
                <MobileLink key={item.path} to={item.path} label={item.name} onClick={() => setMobileMenuOpen(false)} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const NavLink: React.FC<{ to: string; label: string; active: boolean }> = ({ to, label, active }) => (
  <Link to={to} className="relative px-3 py-2 font-medium text-gray-700 hover:text-primary transition-colors">
    {label}
    {active && (
      <motion.span
        layoutId="nav-underline"
        className="absolute -bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full"
      />
    )}
  </Link>
);

const MobileLink: React.FC<{ to: string; label: string; onClick: () => void }> = ({ to, label, onClick }) => (
  <Link to={to} className="block py-2 text-gray-800 hover:text-primary" onClick={onClick}>
    {label}
  </Link>
);

export default Header;
