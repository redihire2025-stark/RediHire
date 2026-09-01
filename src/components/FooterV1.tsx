import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const size: string = "text-sm";
export const FooterV1: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            {/* Logo Section */}
            <div className="mb-6 inline-block bg-white rounded-lg p-3">
              <img src="/Logo/v2logo.png" alt="Redihire Global Services" className="w-48 h-auto" />
            </div>

            <p className={`mb-4 text-gray-400 ${size}`}>
              From automation to innovation — empowering businesses with SAP, RPA, digital transformation, gaming, web, staffing, and marketing excellence.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/19jUuJv7x1/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://x.com/c2c2025?s=21" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://www.instagram.com/redihire?igsh=MTNjZTZ1YmVjMjRnaQ==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/company/redihire" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/carrerspage"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Career
                </Link>
              </li>
            </ul>
          </div>
          {/* SAP Services
RPA Automation
Digital Transformation
Gaming
Web & App Development 
Staffing 
Digital Marketing */}

          {/* Services */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/services/sap-services"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  SAP-Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/rpa-automation"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  RAP-Automation
                </Link>
              </li>
              <li>
                <Link
                  to="/services/digital-transformations"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Digital Transformations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/gaming"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Gaming
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-app-development"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Web & App Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/staffing"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Staffing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/digital-marketing"
                  className="text-gray-400 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Digital Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Road no:3, Plot no:35 , Krishna Nagar Colony, Shivapuri Colony, L.B. Nagar, Hyderabad, Telangana 500035
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-primary shrink-0" />
                <span className="text-gray-400">
                  +91-8977787091<br />
                  +91-8977787092<br />
                  +91-8977787093
                </span>
                <span className="text-gray-400"> </span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-primary shrink-0" />
                <span className="text-gray-400">sales@Redihire.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="py-4 text-center text-gray-500 bg-gray-950">
        <div className="container">
          <p>© {new Date().getFullYear()} Redihire. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterV1;
