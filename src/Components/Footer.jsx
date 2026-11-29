import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-12 pb-8 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl text-primary-600">💊</span> {/* Will replace this pill with icon in Navbar/GetProduct too, but for branding consistency keeping simple or using icon */}
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                Medimart
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Demo storefront with sample listings only. No real orders, payments, or medical service.
            </p>
          </div>
          
          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 text-sm transition-colors">Home</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-primary-500 mt-0.5" />
                <a href="https://maps.google.com/?q=Nairobi+Kenya" target="_blank" rel="noopener noreferrer" className="hover:text-primary-500 transition-colors">Nairobi, Kenya</a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary-500" />
                <a href="tel:+254141402525" className="hover:text-primary-500 transition-colors">+254141402525</a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary-500" />
                <a href="mailto:fidelcedricodoyo@gmail.com" className="hover:text-primary-500 transition-colors">fidelcedricodoyo@gmail.com</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-4">Stay Connected</h4>
            <div className="flex space-x-4">
              <a
                href="https://www.youtube.com/@askodoyo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all text-slate-600 dark:text-slate-400"
                title="Fidel Cedric Odoyo on YouTube"
              >
                <YoutubeIcon />
              </a>
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">@askodoyo</p>
          </div>
        </div>
        
        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-center">
          <p className="text-slate-500 dark:text-slate-500 text-xs">
            © {new Date().getFullYear()} Medimart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
