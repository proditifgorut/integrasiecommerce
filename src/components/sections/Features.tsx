import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, TrendingUp, Clock, Smartphone, Monitor } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Otomatisasi Canggih',
      description: 'Sederhanakan operasi Anda dengan otomatisasi cerdas yang mengurangi pekerjaan manual dan meningkatkan efisiensi.'
    },
    {
      icon: Shield,
      title: 'Keamanan Transaksi',
      description: 'Protokol keamanan tingkat bank memastikan transaksi dan data pelanggan Anda tetap terlindungi setiap saat.'
    },
    {
      icon: TrendingUp,
      title: 'Pertumbuhan Bisnis',
      description: 'Insights berbasis data dan tools yang membantu Anda mengembangkan bisnis dan meningkatkan revenue streams.'
    },
    {
      icon: Clock,
      title: 'Support 24/7',
      description: 'Dukungan teknis dan monitoring 24 jam untuk memastikan sistem Anda berjalan dengan lancar.'
    }
  ];

  const arFeatures = [
    'Visualisasi Produk 3D Real-time',
    'Virtual Try-on Technology',
    'Interactive Product Showcase',
    'Cross-platform Compatibility'
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Mengapa Memilih TechFlow?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Platform kami menggabungkan teknologi terdepan dengan desain yang user-friendly 
            untuk memberikan hasil luar biasa bagi bisnis Anda.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-2xl mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-10 w-10 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* AR Demo Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Rasakan Inovasi AR</h3>
              <p className="text-xl mb-8 opacity-90">
                Lihat bagaimana teknologi AR kami mentransformasi pengalaman belanja dengan 
                visualisasi produk 3D yang interaktif.
              </p>
              
              <div className="space-y-3 mb-8">
                {arFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span className="opacity-90">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold">
                Coba Demo AR
              </button>
            </div>
            
            <div className="relative">
              <div className="flex justify-center space-x-4">
                {/* Mobile View */}
                <div className="relative">
                  <div className="w-48 h-96 bg-gray-900 rounded-3xl p-2 shadow-2xl">
                    <div className="w-full h-full bg-black rounded-2xl overflow-hidden relative">
                      <img
                        src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&h=400&fit=crop"
                        alt="AR Demo Mobile"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <Smartphone className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-2">
                        <div className="text-white text-xs">AR Mode Active</div>
                        <div className="text-white/70 text-xs">Tap to interact</div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-pulse"></div>
                </div>

                {/* Desktop View */}
                <div className="relative hidden md:block">
                  <div className="w-64 h-40 bg-gray-900 rounded-xl p-2 shadow-2xl">
                    <div className="w-full h-full bg-black rounded-lg overflow-hidden relative">
                      <img
                        src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=200&fit=crop"
                        alt="AR Demo Desktop"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <Monitor className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-1/4 -left-4 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div className="text-white text-sm font-semibold">360° View</div>
              </div>
              <div className="absolute bottom-1/4 -right-4 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div className="text-white text-sm font-semibold">Try On</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
