import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, Send, Calendar, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
    timeline: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        budget: '',
        message: '',
        timeline: ''
      });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Telepon',
      value: '+62 812-3456-7890',
      action: 'tel:+6281234567890',
      color: 'blue'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@techflow.co.id',
      action: 'mailto:info@techflow.co.id',
      color: 'blue'
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      value: '+62 812-3456-7890',
      action: 'https://wa.me/6281234567890',
      color: 'green'
    },
    {
      icon: MapPin,
      title: 'Alamat',
      value: 'Jl. Teknologi No. 123, Jakarta Selatan',
      action: '#',
      color: 'blue'
    }
  ];
  
  const colorClasses: { [key: string]: { bg: string; text: string; hoverBg: string } } = {
    blue: {
      bg: 'bg-blue-100',
      text: 'text-blue-600',
      hoverBg: 'group-hover:bg-blue-600',
    },
    green: {
      bg: 'bg-green-100',
      text: 'text-green-600',
      hoverBg: 'group-hover:bg-green-600',
    },
  };

  const benefits = [
    'Konsultasi gratis 30 menit',
    'Analisis kebutuhan mendalam',
    'Proposal solusi kustom',
    'Demo produk real-time'
  ];

  if (isSubmitted) {
    return (
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-12 shadow-lg"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pesan Terkirim!</h2>
            <p className="text-xl text-gray-600 mb-6">
              Terima kasih atas minat Anda. Tim kami akan menghubungi Anda dalam 24 jam.
            </p>
            <div className="text-sm text-gray-500">
              Redirecting in 3 seconds...
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Minta Demo Gratis
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Siap mentransformasi bisnis Anda? Hubungi tim ahli kami untuk demo yang 
            dipersonalisasi dan konsultasi gratis.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Form Konsultasi</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="john@perusahaan.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Perusahaan
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="PT. Perusahaan Anda"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="+62 812-3456-7890"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Layanan yang Diminati
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Pilih layanan</option>
                      <option value="marketplace">Integrasi Marketplace</option>
                      <option value="payment">Payment Gateway</option>
                      <option value="ar">Pemasaran AR</option>
                      <option value="custom">Solusi Kustom</option>
                      <option value="all">Semua Layanan</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget (Opsional)
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Pilih range budget</option>
                      <option value="10-50">Rp 10-50 Juta</option>
                      <option value="50-100">Rp 50-100 Juta</option>
                      <option value="100-500">Rp 100-500 Juta</option>
                      <option value="500+">Rp 500 Juta+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                    Timeline Proyek
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Pilih timeline</option>
                    <option value="urgent">Segera (&lt; 1 bulan)</option>
                    <option value="short">1-3 bulan</option>
                    <option value="medium">3-6 bulan</option>
                    <option value="long">6+ bulan</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Ceritakan tentang proyek Anda
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Ceritakan kebutuhan dan tantangan bisnis Anda..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold flex items-center justify-center group"
                >
                  Minta Demo Gratis
                  <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Hubungi Kami</h3>
              <p className="text-gray-600 mb-8">
                Ada pertanyaan tentang layanan kami? Tim kami siap membantu Anda menemukan 
                solusi sempurna untuk kebutuhan bisnis Anda.
              </p>
            </div>

            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const classes = colorClasses[method.color] || colorClasses.blue;
                return (
                  <motion.a
                    key={index}
                    href={method.action}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 group"
                  >
                    <div className={`w-12 h-12 ${classes.bg} rounded-lg flex items-center justify-center mr-4 ${classes.hoverBg} group-hover:scale-110 transition-all duration-300`}>
                      <method.icon className={`h-6 w-6 ${classes.text} group-hover:text-white transition-colors duration-300`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{method.title}</h4>
                      <p className="text-gray-600">{method.value}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Benefits */}
            <div className="bg-blue-600 text-white p-6 rounded-2xl">
              <h4 className="font-bold text-lg mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Yang Anda Dapatkan
              </h4>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 mr-3 text-blue-200" />
                    <span className="opacity-90 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-green-200">
              <div className="flex items-center mb-4">
                <MessageSquare className="h-6 w-6 text-green-600 mr-3" />
                <h4 className="font-bold text-gray-900">Butuh Respon Cepat?</h4>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                Hubungi langsung via WhatsApp untuk response dalam 15 menit
              </p>
              <a
                href="https://wa.me/6281234567890"
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold block text-center"
              >
                Chat WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
