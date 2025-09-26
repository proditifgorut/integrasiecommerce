import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, CreditCard, Smartphone, Settings, BarChart3, Headphones } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: ShoppingCart,
      title: 'Integrasi Marketplace',
      description: 'Sinkronisasi produk, inventaris, dan pesanan secara seamless di berbagai platform termasuk Shopee, Tokopedia, Lazada, Amazon, dan lainnya.',
      features: [
        'Sinkronisasi inventaris real-time',
        'Pemrosesan pesanan otomatis',
        'Manajemen produk multi-platform',
        'Dashboard analitik performa'
      ],
      color: 'blue',
      link: '/integrasi-marketplace'
    },
    {
      icon: CreditCard,
      title: 'Payment Gateway',
      description: 'Solusi pembayaran online yang aman dan cepat mendukung e-wallet, virtual account, kartu kredit, dan teknologi QRIS.',
      features: [
        'Beragam metode pembayaran',
        'Keamanan tingkat bank',
        'Monitoring transaksi real-time',
        'Deteksi & pencegahan fraud'
      ],
      color: 'green',
      link: '/payment-gateway'
    },
    {
      icon: Smartphone,
      title: 'Pemasaran AR',
      description: 'Fitur augmented reality interaktif untuk visualisasi produk 3D, virtual try-on, dan pengalaman belanja yang enhanced.',
      features: [
        'Visualisasi produk 3D',
        'Teknologi virtual try-on',
        'Demo produk interaktif',
        'Engagement pelanggan enhanced'
      ],
      color: 'purple',
      link: '/pemasaran-ar'
    },
    {
      icon: Settings,
      title: 'Solusi Kustom',
      description: 'Pengembangan solusi teknologi yang disesuaikan dengan kebutuhan spesifik bisnis Anda.',
      features: [
        'Analisis kebutuhan mendalam',
        'Desain arsitektur khusus',
        'Implementasi bertahap',
        'Training & dokumentasi'
      ],
      color: 'orange',
      link: '#contact'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Dashboard komprehensif untuk memantau performa bisnis dan mendapatkan insights yang actionable.',
      features: [
        'Real-time dashboard',
        'Report otomatis',
        'Forecasting & prediksi',
        'Custom metrics'
      ],
      color: 'indigo',
      link: '#contact'
    },
    {
      icon: Headphones,
      title: 'Support & Maintenance',
      description: 'Dukungan teknis 24/7 dan maintenance berkelanjutan untuk memastikan sistem berjalan optimal.',
      features: [
        'Support 24/7',
        'Monitoring proaktif',
        'Update berkala',
        'Backup & recovery'
      ],
      color: 'red',
      link: '#contact'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-600 hover:bg-blue-600',
      green: 'bg-green-100 text-green-600 hover:bg-green-600',
      purple: 'bg-purple-100 text-purple-600 hover:bg-purple-600',
      orange: 'bg-orange-100 text-orange-600 hover:bg-orange-600',
      indigo: 'bg-indigo-100 text-indigo-600 hover:bg-indigo-600',
      red: 'bg-red-100 text-red-600 hover:bg-red-600'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Layanan Kami
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Solusi teknologi komprehensif yang dirancang untuk mempercepat pertumbuhan bisnis 
            dan meningkatkan pengalaman pelanggan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${getColorClasses(service.color)} rounded-2xl mb-6 transition-all duration-300 group-hover:text-white`}>
                <service.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
              
              <ul className="space-y-3 mb-6">
                {service.features.slice(0, 2).map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                to={service.link}
                onClick={service.link.startsWith('#') ? scrollToContact : undefined}
                className="w-full text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold mt-auto"
              >
                Pelajari Lebih Lanjut
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center bg-blue-600 rounded-3xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">Butuh Solusi Khusus?</h3>
          <p className="text-xl mb-8 opacity-90">
            Konsultasikan kebutuhan bisnis Anda dengan tim ahli kami
          </p>
          <a href="#contact" onClick={scrollToContact} className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold">
            Konsultasi Gratis
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
