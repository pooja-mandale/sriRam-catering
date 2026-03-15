import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <img src={logo} alt="sriRam Catering" className="h-12 w-auto" />
              <span className="text-2xl font-serif font-bold">
                sriRam <span className="text-gold-500">Catering & Events</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-xs">
              Exceptional catering services for Weddings, Birthdays, and Half Saree events. We provide customized Veg & Non-Veg menus for all occasions.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/sriram_catering_vlog?igsh=Mm90NzRzZWdiYWs0" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-gold-500 font-serif">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-gold-500 font-serif">Our Specialties</h4>
            <ul className="space-y-4">
              <li className="text-gray-400">Traditional Indian Wedding</li>
              <li className="text-gray-400">Corporate Lunch & Dinner</li>
              <li className="text-gray-400">Private Gala Events</li>
              <li className="text-gray-400">Destination Wedding Catering</li>
              <li className="text-gray-400">Cocktail Party Service</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-gold-500 font-serif">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold-500 shrink-0" size={20} />
                <span className="text-gray-400">kanithiroad, beside babu textiles, gajuwaka, Visakhapatnam-26</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold-500 shrink-0" size={20} />
                <span className="text-gray-400">+91 99126 24819, 94946 66068</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gold-500 shrink-0" size={20} />
                <span className="text-gray-400">contact@sriramcatering.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} sriRam Catering & Events. All rights reserved.</p>
          <p className="mt-2 md:mt-0 text-gray-500 italic">
            Developed & Designed by <span className="text-gold-500 font-bold">Pooja Mandale</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
