'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Wijaya',
      role: 'Ibu Rumah Tangga',
      content: 'Layanan yang sangat memuaskan! Pakaian kembali dalam keadaan wangi, rapi, dan bersih. Sangat terbantu dengan fitur antar jemputnya.',
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
      name: 'Reza Artamevia',
      role: 'Professional',
      content: 'Express laundry-nya beneran cepet! Cuma 6 jam baju jas saya sudah siap dipakai lagi untuk meeting penting. Sangat recommended.',
      avatar: 'https://i.pravatar.cc/150?u=reza'
    },
    {
      name: 'Andi Pratama',
      role: 'Mahasiswa',
      content: 'Harganya bersahabat buat kantong mahasiswa, tapi kualitasnya gak murahan. Packingnya rapi banget kayak baru beli baju baru.',
      avatar: 'https://i.pravatar.cc/150?u=andi'
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-[100px] z-0 will-change-[filter]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-[100px] z-0 will-change-[filter]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Apa Kata Mereka?</h2>
          <p className="text-slate-500 text-lg">
            Kepuasan pelanggan adalah prioritas utama kami. Berikut adalah pengalaman mereka menggunakan layanan Ahya Laundry.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-[40px] shadow-xl shadow-slate-200/50 relative group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-slate-600 leading-relaxed mb-8 italic">
                "{item.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
