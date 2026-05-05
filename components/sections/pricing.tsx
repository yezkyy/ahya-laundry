'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export default function Pricing() {
  const plans = [
    {
      name: 'Regular',
      price: '10k',
      unit: '/kg',
      features: ['Cuci & Lipat', 'Selesai 2 Hari', 'Parfum Standar', 'Antar Jemput (Min 5kg)'],
      isFeatured: false
    },
    {
      name: 'Premium',
      price: '15k',
      unit: '/kg',
      features: ['Cuci, Setrika & Lipat', 'Selesai 1 Hari', 'Parfum Premium', 'Antar Jemput Gratis', 'Packing Exclusive'],
      isFeatured: true
    },
    {
      name: 'Express',
      price: '25k',
      unit: '/kg',
      features: ['Cuci, Setrika & Lipat', 'Selesai 6 Jam', 'Parfum Premium', 'Prioritas Utama', 'Antar Jemput Cepat'],
      isFeatured: false
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Pilih Paket Laundry Anda</h2>
          <p className="text-slate-500 text-lg">
            Harga transparan tanpa biaya tersembunyi. Pilih paket yang paling sesuai dengan kebutuhan Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-10 rounded-[40px] ${
                plan.isFeatured 
                ? "bg-white shadow-[0_40px_80px_-15px_rgba(79,70,229,0.2)] border-2 border-indigo-600 z-10 scale-105" 
                : "bg-white/60 backdrop-blur-xl border border-white shadow-xl shadow-slate-200/50"
              }`}
            >
              {plan.isFeatured && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold tracking-wider uppercase">
                  Paling Populer
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">Rp {plan.price}</span>
                  <span className="text-slate-500 font-medium">{plan.unit}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-slate-600">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.isFeatured ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-400"}`}>
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.isFeatured ? 'primary' : 'outline'} 
                className={cn(
                  "w-full rounded-2xl py-6",
                  !plan.isFeatured && "bg-transparent border-slate-200 hover:border-indigo-600 hover:text-indigo-600"
                )}
              >
                Pilih Paket
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-indigo-50/50 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <Info className="w-5 h-5 text-indigo-600" />
          <p className="text-indigo-900 text-sm font-medium">
            Menerima pencucian item satuan (Jas, Karpet, Gorden, Sepatu, dll). <button className="underline decoration-indigo-300 hover:text-indigo-700">Lihat Pricelist Lengkap</button>
          </p>
        </div>
      </div>
    </section>
  );
}
