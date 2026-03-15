import React from 'react';
import { motion } from 'framer-motion';
import new1 from '../assets/new1.jpg';
import new2 from '../assets/new2.jpg';
import new3 from '../assets/new3.jpg';
import new4 from '../assets/new4.jpg';
import new5 from '../assets/new5.jpg';
import new6 from '../assets/new6.jpg';

const Gallery = () => {
  const images = [
    { src: new1, alt: 'Grand Celebration', size: 'col-span-2 row-span-1' },
    { src: new2, alt: 'Exquisite Plating', size: 'col-span-1 row-span-1' },
    { src: new3, alt: 'Traditional Buffet', size: 'col-span-1 row-span-2' },
    { src: new4, alt: 'Corporate Dining', size: 'col-span-1 row-span-1' },
    { src: new5, alt: 'Luxury Events', size: 'col-span-1 row-span-1' },
    { src: new6, alt: 'Bespoke Catering', size: 'col-span-2 row-span-1' },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-bold tracking-widest uppercase text-sm mb-4 block">Visual Journey</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-4">Our Culinary Gallery</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-3xl group h-80 shadow-lg`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <p className="text-white font-serif text-xl font-bold border-b-2 border-gold-500 pb-2">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.instagram.com/sriram_catering_vlog?igsh=Mm90NzRzZWdiYWs0" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-white text-charcoal border-2 border-gray-100 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
            <span>Follow Us on Instagram</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
