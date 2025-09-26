import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, RefreshCw, Package, BarChart2, CheckCircle, ArrowRight } from 'lucide-react';
import CTA from '../components/ui/CTA';

const MarketplaceIntegration: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    { icon: RefreshCw, title: 'Sinkronisasi Real-Time', description: 'Stok, harga, dan pesanan disinkronkan secara otomatis di semua channel.' },
    { icon: Package, title: 'Manajemen Terpusat', description: 'Kelola semua produk dan pesanan dari satu dashboard yang intuitif.' },
    { icon: BarChart2, title: 'Analitik Mendalam', description: 'Dapatkan wawasan berharga tentang performa penjualan di setiap marketplace.' },
    { icon: ShoppingCart, title: 'Jangkauan Luas', description: 'Terhubung dengan mudah ke marketplace terkemuka di Indonesia dan dunia.' },
  ];

  const processSteps = [
    { title: 'Hubungkan Akun', description: 'Sambungkan toko marketplace Anda dengan beberapa klik.' },
    { title: 'Sinkronisasi Produk', description: 'Impor dan sinkronkan semua produk Anda ke platform kami.' },
    { title: 'Kelola Terpusat', description: 'Mulai kelola pesanan, stok, dan laporan dari satu tempat.' },
  ];

  const supportedMarketplaces = ['Shopee', 'Tokopedia', 'Lazada', 'Bukalapak', 'Blibli', 'Amazon'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="bg-blue-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ShoppingCart className="mx-auto h-16 w-16 text-blue-600 mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Integrasi Marketplace</h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Kelola semua toko online Anda dari satu platform. Otomatiskan sinkronisasi produk, stok, dan pesanan untuk efisiensi maksimal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Fitur Unggulan</h2>
            <p className="mt-4 text-lg text-gray-600">Alat canggih untuk menyederhanakan operasional e-commerce Anda.</p>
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
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Proses Integrasi Mudah</h2>
            <p className="mt-4 text-lg text-gray-600">Mulai dalam 3 langkah sederhana.</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-4 h-full w-px bg-gray-300 hidden md:block" />
            {processSteps.map((step, index) => (
              <div key={index} className="md:flex items-center justify-center md:space-x-8 mb-12">
                <div className="md:w-1/2 text-center md:text-right mb-4 md:mb-0">
                  {index % 2 === 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                      className="p-6 bg-white rounded-lg shadow-md"
                    >
                      <h3 className="text-xl font-semibold text-blue-600 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </motion.div>
                  )}
                </div>
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto">
                    {index + 1}
                  </div>
                </div>
                <div className="md:w-1/2 text-center md:text-left mt-4 md:mt-0">
                  {index % 2 !== 0 && (
                     <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                      className="p-6 bg-white rounded-lg shadow-md"
                    >
                      <h3 className="text-xl font-semibold text-blue-600 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </motion.div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Marketplaces */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-gray-600 mb-8">
            Terintegrasi dengan Marketplace Terkemuka
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
            {supportedMarketplaces.map((name) => (
              <div key={name} className="text-2xl font-bold text-gray-500">{name}</div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </motion.div>
  );
};

export default MarketplaceIntegration;
