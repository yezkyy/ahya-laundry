'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Wind, Zap, Star, Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

const services = [
  {
    title: 'Cuci Kiloan',
    desc: 'Solusi cerdas harian dengan proses higienis & deterjen ramah lingkungan.',
    icon: <Shirt className="w-6 h-6" />,
    image: '/images/services/Cuci Kiloan.jpg',
    features: ['Higienis', 'Setrika Uap']
  },
  {
    title: 'Dry Cleaning',
    desc: 'Perawatan eksklusif untuk bahan halus guna menjaga serat tetap sempurna.',
    icon: <Wind className="w-6 h-6" />,
    image: '/images/services/Dry Cleaning.jpg',
    features: ['Anti Kerut', 'Bahan Jas']
  },
  {
    title: 'Cuci Sepatu',
    desc: 'Teknik deep cleaning yang mengembalikan kilau sepatu favorit Anda.',
    icon: <Star className="w-6 h-6" />,
    image: '/images/services/Cuci Sepatu.jpg',
    features: ['Deep Clean', 'Un-yellowing']
  },
  {
    title: 'Express 6 Jam',
    desc: 'Layanan super kilat untuk kebutuhan mendesak. Selesai tepat waktu.',
    icon: <Zap className="w-6 h-6" />,
    image: '/images/services/express.jpg',
    features: ['Kilat 6 Jam', 'Garansi']
  }
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="layanan" className="py-32 bg-slate-50 relative overflow-hidden">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[120px] -z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[100px] -z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-600/5 backdrop-blur-md border border-indigo-200/50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Selection</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-black text-slate-900 leading-[1.1] mb-8"
          >
            Layanan Terbaik <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Pilihan Keluarga.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg lg:text-xl font-medium leading-relaxed"
          >
            Kami menggabungkan seni perawatan kain tradisional dengan teknologi modern <br className="hidden lg:block" /> 
            untuk memberikan hasil pembersihan yang tak tertandingi.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -15 }}
              onClick={() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative h-[500px] rounded-[48px] overflow-hidden cursor-pointer shadow-2xl shadow-slate-200/50"
            >
              {/* Background Image */}
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                {/* Floating Icon */}
                <div className="absolute top-10 left-10 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-2xl transition-all duration-500 group-hover:bg-indigo-600 group-hover:scale-110">
                  {service.icon}
                </div>

                {/* Text Content */}
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-black text-white mb-4 leading-none">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    {service.desc}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                    {service.features.map((feature, fIdx) => (
                      <span key={fIdx} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white uppercase tracking-wider">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button Inside Card */}
                  <div className="flex items-center gap-3 text-white font-bold text-sm">
                    <span className="w-10 h-[2px] bg-indigo-500" />
                    <span>PESAN SEKARANG</span>
                    <ArrowUpRight className="w-5 h-5 text-indigo-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Shine Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Decorative Element */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 pt-10 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <Image 
                    src={`https://i.pravatar.cc/100?img=${i+10}`} 
                    alt="user" 
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-sm font-bold text-slate-600">
              <span className="text-indigo-600">2,500+</span> Pelanggan puas bulan ini
            </p>
          </div>
          <button className="px-8 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-50 transition-colors shadow-sm">
            Bandingkan Semua Layanan
          </button>
        </motion.div>
      </div>
    </section>
  );
}
