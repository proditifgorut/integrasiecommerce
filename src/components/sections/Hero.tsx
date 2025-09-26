import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const features = [
    'Integrasi 10+ Marketplace',
    'Payment Gateway Aman',
    'Teknologi AR Canggih'
  ];

  return (
    <section id="home" className="relative pt-16 bg-gradient-to-br from-blue-50 via-white to-gray-50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
              Solusi Teknologi Terpercaya #1 di Indonesia
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Satu Platform,{' '}
              <span className="text-blue-600">Semua Solusi Digital</span>{' '}
              Bisnis Anda
            </h1>
            
            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
              Sederhanakan bisnis Anda dengan solusi teknologi komprehensif. 
              Dari integrasi marketplace hingga pemasaran AR, kami siap membantu Anda.
            </p>

            <div className="flex flex-col space-y-3 mt-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="flex items-center"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold flex items-center justify-center group shadow-lg hover:shadow-xl"
              >
                Coba Sekarang
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-200 font-semibold flex items-center justify-center"
              >
                <Play className="mr-2 h-5 w-5" />
                Tonton Demo
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop"
                alt="Solusi Teknologi TechFlow"
                className="rounded-2xl shadow-2xl"
              />
              
              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute -top-6 -right-6 bg-blue-600 text-white p-4 rounded-xl shadow-lg"
              >
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-sm">Uptime</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border"
              >
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-600">Klien Bahagia</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute top-1/2 -left-8 bg-green-500 text-white p-3 rounded-lg shadow-lg"
              >
                <div className="text-lg font-bold">24/7</div>
                <div className="text-xs">Support</div>
              </motion.div>
            </div>
            
            {/* Background Decorations */}
            <div className="absolute top-4 left-4 w-72 h-72 bg-blue-100 rounded-full opacity-50 -z-10 animate-pulse"></div>
            <div className="absolute bottom-4 right-4 w-48 h-48 bg-blue-200 rounded-full opacity-30 -z-10 animate-pulse"></div>
          </motion.div>
        </div>
      </div>

      {/* Trusted Companies */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <p className="text-center text-gray-600 mb-8">Dipercaya oleh 500+ perusahaan terkemuka</p>
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
          <div className="text-2xl font-bold text-gray-400">Shopee</div>
          <div className="text-2xl font-bold text-gray-400">Tokopedia</div>
          <div className="text-2xl font-bold text-gray-400">Lazada</div>
          <div className="text-2xl font-bold text-gray-400">Bukalapak</div>
          <div className="text-2xl font-bold text-gray-400">Blibli</div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
