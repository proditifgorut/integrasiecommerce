import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-blue-400 mb-4">TechFlow</h3>
            <p className="text-xs text-blue-300 mb-2">Solutions</p>
            <p className="text-gray-300 mb-4">
              Memberdayakan bisnis dengan solusi teknologi terdepan untuk integrasi marketplace, 
              payment gateway, dan pemasaran AR.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2">
              <li><Link to="/integrasi-marketplace" className="text-gray-300 hover:text-blue-400 transition-colors">Integrasi Marketplace</Link></li>
              <li><Link to="/payment-gateway" className="text-gray-300 hover:text-blue-400 transition-colors">Payment Gateway</Link></li>
              <li><Link to="/pemasaran-ar" className="text-gray-300 hover:text-blue-400 transition-colors">Pemasaran AR</Link></li>
              <li><a href="/#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Solusi Kustom</a></li>
              <li><a href="/#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Konsultasi Digital</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-2">
              <li><a href="/#about" className="text-gray-300 hover:text-blue-400 transition-colors">Tentang Kami</a></li>
              <li><a href="/#portfolio" className="text-gray-300 hover:text-blue-400 transition-colors">Studi Kasus</a></li>
              <li><a href="/#testimonials" className="text-gray-300 hover:text-blue-400 transition-colors">Testimoni</a></li>
              <li><a href="/#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Kontak</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Karir</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <a href="mailto:info@techflow.co.id" className="text-gray-300 hover:text-blue-400 transition-colors">
                  info@techflow.co.id
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <a href="tel:+6281234567890" className="text-gray-300 hover:text-blue-400 transition-colors">
                  +62 812-3456-7890
                </a>
              </div>
              <div className="flex items-center">
                <MessageCircle className="h-5 w-5 text-green-400 mr-3" />
                <a href="https://wa.me/6281234567890" className="text-gray-300 hover:text-green-400 transition-colors">
                  WhatsApp
                </a>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} TechFlow Solutions. Semua hak dilindungi.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Kebijakan Privasi</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Syarat & Ketentuan</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
