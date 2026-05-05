'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Truck, Droplets, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      title: 'Pesan Online',
      desc: 'Pilih layanan & jadwal jemput melalui website atau WhatsApp.',
      icon: <Smartphone className="w-6 h-6" />,
      color: 'bg-blue-500'
    },
    {
      title: 'Kurir Jemput',
      desc: 'Kurir kami akan menjemput pakaian kotor Anda di lokasi.',
      icon: <Truck className="w-6 h-6" />,
      color: 'bg-indigo-500'
    },
    {
      title: 'Proses Cuci',
      desc: 'Pakaian dicuci profesional dengan deterjen ramah lingkungan.',
      icon: <Droplets className="w-6 h-6" />,
      color: 'bg-blue-400'
    },
    {
      title: 'Antar Bersih',
      desc: 'Pakaian kembali bersih, rapi, dan harum tepat waktu.',
      icon: <Sparkles className="w-6 h-6" />,
      color: 'bg-indigo-600'
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Cara Kerja Kami</h2>
          <p className="text-slate-500 text-lg">
            Proses laundry yang simpel dan transparan, dirancang khusus untuk menghemat waktu berharga Anda.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-100 z-0">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="relative mb-8 flex justify-center">
                  <div className={`w-24 h-24 rounded-full ${step.color} text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110 duration-500`}>
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center text-xs font-bold text-slate-400">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed px-4">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
