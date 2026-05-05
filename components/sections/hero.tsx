'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden bg-slate-50">
      {/* 1. Background Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Parallax Background Image */}
        <motion.div 
          style={{ y: y1 }} 
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/landing/hero.webp"
            alt="Premium Laundry Service"
            fill
            className="object-cover object-center brightness-[1.02] contrast-[1.01]"
            priority
            sizes="100vw"
          />
        </motion.div>
        
        {/* Soft Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/80 to-white pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_white_80%)] pointer-events-none" />

        {/* Floating Decorative Elements (Bubbles Concept) - Rendered only on client to avoid hydration mismatch */}
        {mounted && [...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-indigo-200/10 blur-3xl will-change-[transform,filter] pointer-events-none"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              scale: Math.random() * 1 + 0.5
            }}
            animate={{
              y: ["-10%", "110%"],
            }}
            transition={{
              duration: Math.random() * 20 + 30,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              width: Math.random() * 400 + 200 + "px",
              height: Math.random() * 400 + 200 + "px",
            }}
          />
        ))}
      </div>

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ opacity }}
          className="flex flex-col items-center text-center"
        >
          {/* Badge */}
          <motion.div 
            variants={itemVariants} 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-indigo-100/50 text-indigo-600 text-sm font-bold mb-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <div className="p-1 bg-indigo-600 rounded-full">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="tracking-wide uppercase text-[10px] lg:text-xs">Premium Care Experience</span>
          </motion.div>
          
          {/* Main Title */}
          <motion.h1 
            variants={itemVariants} 
            className="text-6xl lg:text-[100px] font-black text-slate-900 leading-[0.95] tracking-tight mb-10"
          >
            Bersih Sempurna, <br />
            <span className="relative">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-500 to-indigo-400">
                Tanpa Ribet.
              </span>
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1.2, duration: 1, ease: "circOut" }}
                className="absolute bottom-4 left-0 h-4 bg-indigo-100/60 -z-10 rounded-full"
              />
            </span>
          </motion.h1>
          
          {/* Description */}
          <motion.p 
            variants={itemVariants} 
            className="text-lg lg:text-2xl text-slate-600 mb-14 leading-relaxed max-w-2xl font-medium"
          >
            Solusi laundry modern dengan teknologi <span className="text-indigo-600">Deep Clean AI</span>. 
            Pakaian Anda kembali seperti baru, wangi tahan lama, dan diantar sampai depan pintu.
          </motion.p>
          
          {/* CTAs */}
          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row items-center gap-8"
          >
            <Button 
              size="lg" 
              className="group relative overflow-hidden rounded-full px-12 h-18 text-xl gap-3 bg-indigo-600 hover:bg-indigo-700 text-white shadow-[0_20px_50px_rgba(79,70,229,0.3)] transition-all hover:scale-105 active:scale-95"
            >
              <span>Mulai Berlangganan</span>
              <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Button>
            
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>Express 12 Jam</span>
              </div>
              <p className="text-sm text-slate-500 font-medium">Gratis Antar Jemput Sekota</p>
            </div>
          </motion.div>

          {/* Social Proof / Stats */}
          <motion.div 
            variants={itemVariants} 
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-slate-200/60 pt-12 w-full max-w-4xl"
          >
            {[
              { label: 'Pelanggan Puas', value: '5000+' },
              { label: 'Cabang Kota', value: '12' },
              { label: 'Pakaian Dicuci', value: '1M+' },
              { label: 'Rating Google', value: '4.9/5' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-2xl lg:text-3xl font-black text-slate-900">{stat.value}</span>
                <span className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Bottom Wave/Curve */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-full h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.86,103,119.34,115,184,108.6,235.43,103.49,271.67,70,321.39,56.44Z" fill="#ffffff"></path>
        </svg>
      </div>
    </section>
  );
}
