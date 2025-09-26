import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

const CTA: React.FC<CTAProps> = ({
  title = "Siap Mengubah Bisnis Anda?",
  description = "Diskusikan kebutuhan Anda dengan tim ahli kami dan dapatkan demo gratis yang disesuaikan untuk bisnis Anda.",
  buttonText = "Minta Demo Gratis",
  buttonLink = "/#contact"
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-blue-600"
    >
      <div className="max-w-7xl mx-auto text-center py-16 px-4 sm:px-6 lg:py-20 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          <span className="block">{title}</span>
        </h2>
        <p className="mt-4 text-lg leading-6 text-blue-100">
          {description}
        </p>
        <Link
          to={buttonLink}
          className="mt-8 w-full inline-flex items-center justify-center px-8 py-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-blue-600 bg-white hover:bg-blue-50 sm:w-auto group"
        >
          {buttonText}
          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.section>
  );
};

export default CTA;
