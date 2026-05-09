"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Calendar, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-white via-primary-50 to-primary-100">
        <div className="absolute inset-0 bg-[url('/patterns/batik-pattern.png')] opacity-5"></div>
        
        <div className="container mx-auto px-4 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Sewa Baju Adat
              <span className="text-gradient block mt-2">Nusantara</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Lestarikan budaya Indonesia dengan menyewa pakaian adat berkualitas 
              untuk acara pernikahan, pesta, atau kebutuhan lainnya
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary-500 hover:bg-primary-600 text-gray-900 font-semibold"
                asChild
              >
                <Link href="/catalog">
                  Jelajahi Katalog
                </Link>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary-500 text-gray-900 hover:bg-primary-50"
                asChild
              >
                <Link href="/about">
                  Tentang Kami
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary-500 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan layanan terbaik untuk pengalaman sewa baju adat yang mudah dan menyenangkan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-2xl hover-lift"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-semibold text-xl text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Siap Menyewa Baju Adat?
            </h2>
            <p className="text-gray-800 text-lg mb-8 max-w-2xl mx-auto">
              Daftar sekarang dan dapatkan akses ke koleksi lengkap pakaian adat dari seluruh Indonesia
            </p>
            <Button 
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100 font-semibold"
              asChild
            >
              <Link href="/register">
                Daftar Sekarang
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    icon: Search,
    title: "Katalog Lengkap",
    description: "Koleksi pakaian adat dari berbagai daerah di Indonesia dengan foto berkualitas tinggi"
  },
  {
    icon: Calendar,
    title: "Booking Mudah",
    description: "Sistem pemesanan online yang praktis dengan kalender ketersediaan real-time"
  },
  {
    icon: Shield,
    title: "Aman & Terpercaya",
    description: "Pembayaran aman dengan berbagai metode dan jaminan kualitas produk"
  },
  {
    icon: Star,
    title: "Layanan Terbaik",
    description: "Customer service responsif dan pengiriman tepat waktu untuk kepuasan Anda"
  }
];
