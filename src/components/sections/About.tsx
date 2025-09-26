import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Lightbulb, Award, Calendar, Globe } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Users, value: '50+', label: 'Tim Ahli' },
    { icon: Target, value: '500+', label: 'Proyek Selesai' },
    { icon: Calendar, value: '5+', label: 'Tahun Pengalaman' },
    { icon: Award, value: '99%', label: 'Kepuasan Klien' },
  ];

  const values = [
    {
      icon: Globe,
      title: 'Inovasi Berkelanjutan',
      description: 'Selalu mengikuti perkembangan teknologi terbaru untuk memberikan solusi terdepan.'
    },
    {
      icon: Users,
      title: 'Tim Berpengalaman',
      description: 'Didukung oleh tim ahli teknologi dengan pengalaman bertahun-tahun di industri.'
    },
    {
      icon: Award,
      title: 'Kualitas Terjamin',
      description: 'Komitmen terhadap kualitas tinggi dalam setiap solusi yang kami berikan.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Tentang TechFlow Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Kami adalah tim ahli teknologi yang berdedikasi untuk mentransformasi 
            bisnis melalui solusi digital inovatif.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Cerita Kami</h3>
            <p className="text-gray-600 mb-4">
              Didirikan pada tahun 2020, TechFlow Solutions lahir dari visi sederhana: menjembatani 
              kesenjangan antara operasional bisnis tradisional dan teknologi canggih. Para pendiri 
              kami menyadari tantangan yang dihadapi bisnis dalam era transformasi digital.
            </p>
            <p className="text-gray-600 mb-6">
              Saat ini, kami mengkhususkan diri dalam tiga bidang utama: integrasi marketplace, 
              payment gateway yang aman, dan solusi pemasaran AR yang inovatif. Tim kami yang 
              terdiri dari 50+ ahli bekerja tanpa lelah untuk memberikan solusi yang mendorong 
              pertumbuhan bisnis nyata.
            </p>
            
            <div className="space-y-4">
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-semibold text-gray-900 mb-2">Misi Kami</h4>
                <p className="text-gray-600">Memberdayakan bisnis dengan teknologi yang menyederhanakan operasi dan mempercepat pertumbuhan.</p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-semibold text-gray-900 mb-2">Visi Kami</h4>
                <p className="text-gray-600">Menjadi mitra teknologi terdepan untuk bisnis yang bertransisi ke masa depan digital.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
              alt="Tim TechFlow Solutions"
              className="rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
              <div className="text-lg font-bold">2020</div>
              <div className="text-sm">Didirikan</div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
                <value.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
