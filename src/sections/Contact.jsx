import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    eventType: 'Wedding Ceremony',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hello Sriram Catering! I'd like to make an inquiry:%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Event Type:* ${formData.eventType}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/919912624819?text=${whatsappMessage}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info Side */}
          <div className="lg:w-1/3">
            <span className="text-gold-600 font-bold tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-8">Contact Our Team</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gold-50 p-4 rounded-2xl text-gold-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal mb-1">Phone</h4>
                  <p className="text-gray-600">+91 99126 24819</p>
                  <p className="text-gray-600">+91 94946 66068</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold-50 p-4 rounded-2xl text-gold-500">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal mb-1">Email</h4>
                  <p className="text-gray-600">contact@sriramcatering.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold-50 p-4 rounded-2xl text-gold-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal mb-1">Location</h4>
                  <p className="text-gray-600">Kanithiroad, Beside Babu Textiles,<br />Gajuwaka, Visakhapatnam-26</p>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/919912624819" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl font-bold hover:brightness-110 transition-all shadow-lg active:scale-95"
              >
                <MessageSquare size={20} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Map and Form Side */}
          <div className="lg:w-2/3 space-y-8">
            <div className="h-[400px] rounded-3xl overflow-hidden shadow-inner border border-gray-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.672583842426!2d83.2081708!3d17.685128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a396eb009230553%3A0xe5f8661bd11d38d4!2sGajuwaka%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1710345678901!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="bg-gray-50 p-8 md:p-12 rounded-3xl">
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-8 text-center md:text-left">Send Us a Message</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-charcoal">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your Name" 
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500 transition-colors" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-charcoal">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 00000 00000" 
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500 transition-colors" 
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-charcoal">Event Type</label>
                  <select 
                    value={formData.eventType}
                    onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500 transition-colors appearance-none"
                  >
                    <option>Wedding Ceremony</option>
                    <option>Catering Contract</option>
                    <option>Birthday Party</option>
                    <option>Half Saree Ceremony</option>
                    <option>Other Gathering</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-charcoal">Message</label>
                  <textarea 
                    rows="4" 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us about your event..." 
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  ></textarea>
                </div>
                <button type="submit" className="md:col-span-2 flex items-center justify-center gap-2 bg-charcoal text-white py-4 rounded-xl font-bold hover:bg-black transition-all active:scale-95">
                  Send Inquiry on WhatsApp <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
