import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import food1 from '../assets/new2.jpg';

const About = () => {
  const perks = [
    { title: 'Veg & Non-Veg', desc: 'Customized menus for every taste' },
    { title: 'Visakhapatnam', desc: 'Serving across Gajuwaka and beyond' },
    { title: 'Quality First', desc: 'Bespoke menus for your grand events' },
  ];

  return (
    <section id="about" className="py-24 bg-[#FDFDFD] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <img src={food1} alt="Bespoke Catering" className="w-full h-[600px] object-cover" />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 z-20 bg-charcoal text-white p-10 rounded-full w-48 h-48 flex flex-col items-center justify-center border-8 border-[#FDFDFD] shadow-xl">
              <span className="text-4xl font-serif font-bold text-gold-500">100%</span>
              <span className="text-xs uppercase tracking-widest text-center mt-2 font-bold">Pure &<br />Hygenic</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <span className="text-gold-600 font-bold tracking-widest uppercase text-sm block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal leading-tight">
                Sriram Catering & Events: <br />
                <span className="text-gold-500 italic">Excellence</span> on Every Plate
              </h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              Serving Visakhapatnam with pride, Sriram Catering & Events is dedicated to making your special moments truly unforgettable. From traditional <b>Half Saree events</b> and <b>Grand Weddings</b> to <b>Birthday parties</b> and <b>Catering contracts</b>, we bring passion and perfection to every dish.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-4">
              {perks.map((perk, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-gold-50 p-3 rounded-xl text-gold-500">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal">{perk.title}</h4>
                    <p className="text-gray-500 text-sm mt-1">{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-charcoal text-white px-10 py-5 rounded-2xl font-bold hover:bg-black transition-all shadow-xl active:scale-95 group">
              Start Planning Your Menu
              <span className="ml-2 group-hover:ml-4 transition-all inline-block">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
