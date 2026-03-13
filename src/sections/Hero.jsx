import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, ArrowRight } from 'lucide-react';
import heroImg from '../assets/new1.jpg';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Enhanced Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-105"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
            <div className="flex justify-center mb-6">
              <span className="px-6 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs md:text-sm font-bold tracking-[0.2em] uppercase backdrop-blur-md">
                Exquisite Taste, Exceptional Service
              </span>
            </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
            Sriram <br />
            <span className="text-gold-500">Catering & Events</span>
          </h1>
          
          <p className="text-gray-200 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Serving customized Veg & Non-Veg menus for Weddings, Birthdays, and Half Saree ceremonies across Visakhapatnam.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 bg-gold-500 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-gold-600 transition-all shadow-xl shadow-gold-500/30 w-full sm:w-auto justify-center"
            >
              Book Your Event <ArrowRight size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#services"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-xl font-bold hover:bg-white/20 transition-all w-full sm:w-auto justify-center"
            >
              Our Services
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Gradient at Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#FDFDFD] to-transparent" />
    </section>
  );
};

export default Hero;
