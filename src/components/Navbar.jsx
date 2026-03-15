import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Instagram, Facebook } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 max-w-[75%] sm:max-w-none">
            <img src={logo} alt="sriRam Catering" className="h-8 md:h-12 w-auto flex-shrink-0" />
            <span className={`text-md sm:text-lg md:text-xl font-serif font-bold truncate leading-tight ${scrolled ? 'text-charcoal' : 'text-white'}`}>
              sriRam <span className="text-gold-500 hidden sm:inline">Catering & Events</span>
              <span className="text-gold-500 sm:hidden"> Catering</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                  scrolled ? 'text-charcoal' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center space-x-4">
              <a href="https://www.instagram.com/sriram_catering_vlog?igsh=Mm90NzRzZWdiYWs0" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-gold-500/10 transition-colors">
                <Instagram size={20} className={scrolled ? 'text-charcoal' : 'text-white'} />
              </a>
              <a
                href="tel:+919912624819"
                className="flex items-center gap-2 bg-gold-500 text-white px-5 py-2.5 rounded-full font-medium hover:bg-gold-600 transition-all shadow-lg shadow-gold-500/20"
              >
                <Phone size={18} />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-charcoal' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-charcoal hover:text-gold-500 border-b border-gray-100 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center gap-4 pt-4">
                 <a
                  href="tel:+919912624819"
                  className="flex-1 flex items-center justify-center gap-2 bg-gold-500 text-white px-5 py-3 rounded-xl font-medium"
                >
                  <Phone size={18} />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
