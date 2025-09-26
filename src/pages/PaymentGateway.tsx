import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Shield, Zap, QrCode, Smartphone, Globe } from 'lucide-react';
import CTA from '../components/ui/CTA';

const PaymentGateway: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    { icon: Shield, title: 'Keamanan Berlapis', description: 'Sistem keamanan terenkripsi dan sertifikasi PCI-DSS untuk melindungi setiap transaksi.' },
    { icon: CreditCard, title: 'Metode Pembayaran Lengkap', description: 'Terima pembayaran dari kartu kredit/debit, e-wallet, virtual account, dan QRIS.' },
    { icon: Zap, title: 'Transaksi Cepat & Andal', description: 'Proses pembayaran instan dengan uptime server 99.9% untuk pengalaman pelanggan terbaik.' },
    { icon: Smartphone, title: 'Dashboard Real-time', description: 'Pantau semua transaksi masuk, kelola refund, dan dapatkan laporan lengkap.' },
  ];

  const paymentMethods = [
    { name: 'Visa', type: 'Card' },
    { name: 'Mastercard', type: 'Card' },
    { name: 'GoPay', type: 'E-Wallet' },
    { name: 'OVO', type: 'E-Wallet' },
    { name: 'QRIS', type: 'QR' },
    { name: 'BCA VA', type: 'VA' },
    { name: 'Mandiri VA', type: 'VA' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="bg-green-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <CreditCard className="mx-auto h-16 w-16 text-green-600 mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Payment Gateway</h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Terima pembayaran online dengan aman, cepat, dan mudah. Solusi lengkap untuk semua kebutuhan transaksi bisnis Anda.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Solusi Pembayaran Andal</h2>
            <p className="mt-4 text-lg text-gray-600">Dibangun untuk keamanan, kecepatan, dan kemudahan.</p>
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
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Dukung Semua Metode Pembayaran Populer</h2>
            <p className="mt-4 text-lg text-gray-600">Berikan fleksibilitas pembayaran kepada pelanggan Anda.</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {paymentMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-3"
              >
                {method.type === 'QR' && <QrCode className="h-6 w-6 text-gray-700" />}
                {method.type === 'Card' && <CreditCard className="h-6 w-6 text-blue-600" />}
                {method.type === 'E-Wallet' && <Smartphone className="h-6 w-6 text-purple-600" />}
                {method.type === 'VA' && <Globe className="h-6 w-6 text-green-600" />}
                <span className="font-semibold text-gray-800">{method.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Security Focus */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Shield className="h-12 w-12 text-green-600 mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Keamanan adalah Prioritas Utama</h2>
              <p className="text-gray-600 mb-6">
                Kami menerapkan standar keamanan tertinggi untuk melindungi bisnis dan pelanggan Anda. Dari enkripsi end-to-end hingga sistem deteksi fraud canggih, kami menjaga setiap transaksi tetap aman.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center"><Shield className="h-5 w-5 text-green-500 mr-2" /> Sertifikasi PCI-DSS Level 1</li>
                <li className="flex items-center"><Shield className="h-5 w-5 text-green-500 mr-2" /> Enkripsi AES-256</li>
                <li className="flex items-center"><Shield className="h-5 w-5 text-green-500 mr-2" /> Sistem Deteksi Anomali</li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="w-64 h-64 bg-green-100 rounded-full flex items-center justify-center">
                <Shield className="w-32 h-32 text-green-500" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
    </motion.div>
  );
};

export default PaymentGateway;
