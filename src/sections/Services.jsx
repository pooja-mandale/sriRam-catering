import React from 'react';
import { motion } from 'framer-motion';
import weddingImg from '../assets/new3.jpg';
import corporateImg from '../assets/new4.jpg';
import privateImg from '../assets/new5.jpg';
import { ChefHat, GlassWater, PartyPopper } from 'lucide-react';

const services = [
  {
    title: 'Wedding Events',
    description: 'Transform your special day into a royal feast with our bespoke wedding menus featuring traditional flavors.',
    image: weddingImg,
    icon: <PartyPopper className="text-gold-500" size={32} />,
  },
  {
    title: 'Catering & Cooking Contract',
    description: 'Professional large-scale catering and cooking contracts for all your major events and gatherings.',
    image: corporateImg,
    icon: <ChefHat className="text-gold-500" size={32} />,
  },
  {
    title: 'Birthday & Half Saree Events',
    description: 'Specialized menu planning for birthday parties and traditional half saree ceremonies.',
    image: privateImg, 
    icon: <GlassWater className="text-gold-500" size={32} />,
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gold-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-600 font-bold tracking-widest uppercase text-sm mb-4 block">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-4">Our Premium Services</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-gold-200"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white font-serif text-2xl font-bold">
                  {service.title}
                </div>
              </div>
              <div className="p-8">
                <div className="mb-6">{service.icon}</div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <button className="text-charcoal font-bold flex items-center gap-2 group-hover:text-gold-600 transition-colors">
                  Explore Menu <span>→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
