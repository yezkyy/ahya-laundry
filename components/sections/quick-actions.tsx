'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, Tag } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    {
      title: 'Pesan Sekarang',
      desc: 'Cuci pakaian Anda dalam hitungan detik',
      icon: <ShoppingBag className="w-6 h-6" />,
      color: 'bg-blue-500',
      shadow: 'shadow-blue-200'
    },
    {
      title: 'Cek Harga',
      desc: 'Lihat daftar harga layanan kami',
      icon: <Tag className="w-6 h-6" />,
      color: 'bg-indigo-500',
      shadow: 'shadow-indigo-200'
    },
    {
      title: 'Lacak Order',
      desc: 'Pantau status laundry Anda real-time',
      icon: <Search className="w-6 h-6" />,
      color: 'bg-slate-700',
      shadow: 'shadow-slate-200'
    }
  ];

  return (
    <section className="py-12 relative z-20 -mt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {actions.map((action, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/40 backdrop-blur-xl border border-white/40 rounded-[32px] shadow-xl transition-shadow group-hover:shadow-2xl group-hover:shadow-indigo-100/50" />
              <div className="relative p-8 flex items-center gap-6">
                <div className={`${action.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${action.shadow} group-hover:scale-110 transition-transform`}>
                  {action.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{action.title}</h3>
                  <p className="text-slate-500 text-sm">{action.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
