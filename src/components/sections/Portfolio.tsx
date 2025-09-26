import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, Users, ShoppingBag } from 'lucide-react';

const Portfolio: React.FC = () => {
  const cases = [
    {
      title: 'Integrasi E-commerce Raksasa',
      category: 'Integrasi Marketplace',
      description: 'Membantu retailer besar mengintegrasikan 5 marketplace, menghasilkan peningkatan penjualan online 300%.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      results: '+300% Pertumbuhan Penjualan',
      metrics: '5 Platform Terhubung',
      icon: ShoppingBag,
      stats: {
        revenue: 'Rp 15M+',
        orders: '10K+',
        platforms: '5'
      }
    },
    {
      title: 'Solusi Payment Fintech',
      category: 'Payment Gateway',
      description: 'Membangun sistem pembayaran komprehensif yang mendukung 15+ metode pembayaran dengan uptime 99.9%.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
      results: '99.9% Uptime',
      metrics: '15+ Metode Pembayaran',
      icon: TrendingUp,
      stats: {
        transactions: '1M+',
        uptime: '99.9%',
        methods: '15+'
      }
    },
    {
      title: 'Pengalaman Fashion AR',
      category: 'Pemasaran AR',
      description: 'Menciptakan teknologi virtual try-on yang meningkatkan conversion rate 150% untuk brand fashion.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      results: '+150% Konversi',
      metrics: '50K+ Virtual Try-ons',
      icon: Users,
      stats: {
        conversion: '+150%',
        users: '50K+',
        engagement: '+80%'
      }
    },
    {
      title: 'UMKM Digital Transformation',
      category: 'Solusi Kustom',
      description: 'Mentransformasi 100+ UMKM dengan solusi digital terintegrasi, meningkatkan efisiensi operasional 200%.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      results: '+200% Efisiensi',
      metrics: '100+ UMKM',
      icon: TrendingUp,
      stats: {
        businesses: '100+',
        efficiency: '+200%',
        satisfaction: '98%'
      }
    },
    {
      title: 'Platform Logistik Nasional',
      category: 'Integrasi Marketplace',
      description: 'Mengintegrasikan sistem logistik dengan 8 marketplace besar, mengurangi waktu pengiriman 40%.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop',
      results: '-40% Waktu Kirim',
      metrics: '8 Marketplace',
      icon: ShoppingBag,
      stats: {
        delivery: '-40%',
        orders: '5M+',
        coverage: '34 Provinsi'
      }
    },
    {
      title: 'Startup Fintech Payment',
      category: 'Payment Gateway',
      description: 'Membangun infrastruktur pembayaran untuk startup fintech dengan volume transaksi Rp 50M per bulan.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      results: 'Rp 50M/bulan',
      metrics: 'Volume Transaksi',
      icon: TrendingUp,
      stats: {
        volume: 'Rp 50M',
        growth: '+400%',
        users: '100K+'
      }
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Studi Kasus Sukses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Hasil nyata dari bisnis yang mempercayakan perjalanan transformasi digital mereka kepada kami.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {caseStudy.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                    <caseStudy.icon className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{caseStudy.title}</h3>
                <p className="text-gray-600 mb-4">{caseStudy.description}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                  {Object.entries(caseStudy.stats).map(([key, value], statIndex) => (
                    <div key={statIndex} className="text-center">
                      <div className="text-lg font-bold text-blue-600">{value}</div>
                      <div className="text-xs text-gray-500 capitalize">{key}</div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center text-green-600">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="font-semibold text-sm">{caseStudy.results}</span>
                  </div>
                  <span className="text-sm text-gray-500">{caseStudy.metrics}</span>
                </div>
                
                <button className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors">
                  Lihat Studi Kasus
                  <ExternalLink className="h-4 w-4 ml-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-blue-600 rounded-3xl p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-8">Pencapaian Kami</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Proyek Selesai</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Rp 100M+</div>
              <div className="text-blue-100">Revenue Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime Average</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
