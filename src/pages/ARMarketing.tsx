import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Camera, Package, BarChart, Sparkles } from 'lucide-react';
import CTA from '../components/ui/CTA';

const ARMarketing: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    { icon: Camera, title: 'Virtual Try-On', description: 'Biarkan pelanggan mencoba produk seperti kacamata, makeup, atau pakaian secara virtual.' },
    { icon: Package, title: 'Visualisasi Produk 3D', description: 'Tampilkan produk Anda dalam 3D di lingkungan nyata pelanggan melalui kamera smartphone.' },
    { icon: BarChart, title: 'Peningkatan Konversi', description: 'Tingkatkan kepercayaan pelanggan dan kurangi keraguan, yang mengarah pada tingkat konversi lebih tinggi.' },
    { icon: Sparkles, title: 'Pengalaman Interaktif', description: 'Ciptakan kampanye pemasaran yang imersif dan tak terlupakan yang membedakan brand Anda.' },
  ];

  const industries = ['Fashion', 'Furnitur', 'Kosmetik', 'Otomotif', 'Retail'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="bg-purple-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Smartphone className="mx-auto h-16 w-16 text-purple-600 mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Pemasaran Augmented Reality (AR)</h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Hadirkan produk Anda ke dunia nyata pelanggan. Ciptakan pengalaman belanja yang imersif dan tingkatkan penjualan dengan teknologi AR.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Masa Depan Pengalaman Belanja</h2>
            <p className="mt-4 text-lg text-gray-600">Solusi AR yang mendorong engagement dan penjualan.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-gray-50 rounded-lg"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AR Demo Visualization */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="w-72 h-[32rem] bg-gray-800 rounded-3xl p-3 shadow-2xl mx-auto">
                <div className="w-full h-full bg-black rounded-2xl overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=600&fit=crop"
                    alt="AR Product View"
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="text-white text-3xl font-bold"
                    >
                      [3D Model]
                    </motion.div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="text-white font-semibold">Lihat di Ruangan Anda</div>
                    <div className="text-white/70 text-sm">Arahkan kamera untuk memulai</div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Sparkles className="h-12 w-12 text-purple-600 mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Lebih dari Sekadar Gambar</h2>
              <p className="text-gray-600 mb-6">
                Teknologi AR kami memungkinkan pelanggan untuk memvisualisasikan produk di rumah mereka sebelum membeli. Ini mengurangi tingkat pengembalian barang dan meningkatkan kepuasan pelanggan secara signifikan.
              </p>
              <h3 className="text-xl font-semibold mb-4">Cocok untuk Industri:</h3>
              <div className="flex flex-wrap gap-3">
                {industries.map((industry) => (
                  <span key={industry} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {industry}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <CTA />
    </motion.div>
  );
};

export default ARMarketing;
