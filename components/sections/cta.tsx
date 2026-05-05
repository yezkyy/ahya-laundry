'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-500" />
      
      {/* Animated Shapes */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -top-1/2 -left-1/4 w-full h-full bg-white/10 rounded-full blur-[120px]" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-blue-400/20 rounded-full blur-[120px]" 
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[50px] p-12 md:p-20 text-center text-white"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 border border-white/30 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Siap Tampil Beda?</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight max-w-4xl mx-auto">
            Berikan Pakaian Anda <br className="hidden md:block" /> Perawatan Kelas Dunia
          </h2>
          
          <p className="text-indigo-100 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan ribuan pelanggan yang telah beralih ke layanan laundry premium kami. Bersih, cepat, dan terpercaya.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 rounded-2xl h-16 px-10 text-lg gap-2 shadow-2xl">
              Mulai Sekarang <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 rounded-2xl h-16 px-10 text-lg">
              Hubungi CS Kami
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
