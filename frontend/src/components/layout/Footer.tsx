"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎭</span>
              </div>
              <span className="font-playfair font-bold text-xl text-white">
                Baju Adat
              </span>
            </div>
            <p className="text-sm mb-4">
              Platform terpercaya untuk penyewaan pakaian adat dan tradisional Indonesia.
              Lestarikan budaya dengan gaya modern.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-500 smooth-transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-500 smooth-transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-500 smooth-transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Link Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/catalog" className="hover:text-primary-500 smooth-transition">
                  Katalog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-500 smooth-transition">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary-500 smooth-transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary-500 smooth-transition">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary-500 smooth-transition">
                  Kebijakan Privasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-white mb-4">Kategori</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/catalog?category=pengantin" className="hover:text-primary-500 smooth-transition">
                  Pakaian Pengantin
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=tari" className="hover:text-primary-500 smooth-transition">
                  Pakaian Tari
                </Link>
              </li>
              <li>
                <Link href="/catalog?region=jawa" className="hover:text-primary-500 smooth-transition">
                  Baju Adat Jawa
                </Link>
              </li>
              <li>
                <Link href="/catalog?region=bali" className="hover:text-primary-500 smooth-transition">
                  Baju Adat Bali
                </Link>
              </li>
              <li>
                <Link href="/catalog?region=sumatera" className="hover:text-primary-500 smooth-transition">
                  Baju Adat Sumatera
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Kontak Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Jl. Budaya Nusantara No. 123<br />
                  Jakarta Pusat, DKI Jakarta 10110
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span className="text-sm">+62 812 3456 7890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span className="text-sm">info@bajuadat.com</span>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm mb-2">Jam Operasional:</p>
              <p className="text-sm">Senin - Sabtu: 09.00 - 18.00 WIB</p>
              <p className="text-sm">Minggu: Tutup</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            &copy; {currentYear} Baju Adat Nusantara. All rights reserved.
          </p>
          <p className="mt-2 text-gray-400">
            Made with ❤️ for Indonesian Culture
          </p>
        </div>
      </div>
    </footer>
  );
}
