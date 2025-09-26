import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Building, MapPin } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Wijaya',
      position: 'CEO',
      company: 'EcoStore Indonesia',
      industry: 'E-commerce Startup',
      content: 'TechFlow benar-benar mentransformasi operasi bisnis kami. Integrasi marketplace menghemat waktu berjam-jam, dan penjualan kami meningkat 300% hanya dalam 3 bulan.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      location: 'Jakarta',
      results: '+300% Penjualan'
    },
    {
      name: 'Michael Tanoto',
      position: 'CTO',
      company: 'PayFast Digital',
      industry: 'Fintech Company',
      content: 'Solusi payment gateway-nya luar biasa. Keamanan, kecepatan, dan reliabilitas - semua yang kami butuhkan. Tim support mereka juga sangat responsif.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      location: 'Surabaya',
      results: '99.9% Uptime'
    },
    {
      name: 'Lisa Putri',
      position: 'Marketing Director',
      company: 'FashionHub Indonesia',
      industry: 'Fashion Retail',
      content: 'Fitur AR marketing-nya mengubah permainan! Pelanggan kami menyukai pengalaman virtual try-on, dan conversion rate kami tidak pernah setinggi ini.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      location: 'Bandung',
      results: '+150% Konversi'
    },
    {
      name: 'Budi Santoso',
      position: 'Founder',
      company: 'UMKM Digital',
      industry: 'Retail Traditional',
      content: 'Sebagai UMKM, kami sangat terbantu dengan solusi digital TechFlow. Sekarang kami bisa bersaing dengan toko-toko besar online.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      location: 'Yogyakarta',
      results: '+200% Efisiensi'
    },
    {
      name: 'Diana Chen',
      position: 'Operations Manager',
      company: 'LogiFlow',
      industry: 'Logistics',
      content: 'Integrasi sistem logistik dengan marketplace sangat membantu operasional kami. Waktu pengiriman berkurang drastis.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
      location: 'Medan',
      results: '-40% Waktu Kirim'
    },
    {
      name: 'Rizki Pratama',
      position: 'Product Manager',
      company: 'TechStartup Indo',
      industry: 'Technology',
      content: 'Solusi kustom yang mereka berikan sangat sesuai dengan kebutuhan spesifik startup kami. Highly recommended!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face',
      location: 'Bali',
      results: '+250% Growth'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Apa Kata Klien Kami
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Jangan hanya percaya kata-kata kami. Inilah yang dikatakan para pemimpin bisnis 
            tentang TechFlow Solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 relative hover:shadow-lg transition-shadow duration-300"
            >
              <div className="absolute top-6 right-6">
                <Quote className="h-6 w-6 text-blue-600/30" />
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.position}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Building className="h-3 w-3 mr-1" />
                      {testimonial.company}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-semibold text-green-600">{testimonial.results}</div>
                  <div className="flex items-center text-xs text-gray-500">
                    <MapPin className="h-3 w-3 mr-1" />
                    {testimonial.location}
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                  {testimonial.industry}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-8">Dipercaya oleh perusahaan terkemuka di seluruh Indonesia</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-60">
            <div className="text-2xl font-bold text-gray-400">Shopee</div>
            <div className="text-2xl font-bold text-gray-400">Tokopedia</div>
            <div className="text-2xl font-bold text-gray-400">Lazada</div>
            <div className="text-2xl font-bold text-gray-400">Bukalapak</div>
            <div className="text-2xl font-bold text-gray-400">Blibli</div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-4">Bergabunglah dengan 500+ Klien Bahagia</h3>
          <p className="text-xl mb-8 opacity-90">
            Mulai transformasi digital bisnis Anda hari ini
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold">
            Konsultasi Gratis Sekarang
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
