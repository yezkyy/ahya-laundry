'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ShoppingCart, MessageSquare, Calculator, Package } from 'lucide-react';

export default function OrderForm() {
  const [weight, setWeight] = useState<string>('');
  const [total, setTotal] = useState<number>(0);
  const [orderCode, setOrderCode] = useState<string>('');

  useEffect(() => {
    const w = parseFloat(weight) || 0;
    setTotal(w * 15000); // Premium rate
    if (w > 0 && !orderCode) {
      setOrderCode('ORD-' + Math.random().toString(36).substring(2, 9).toUpperCase());
    } else if (w === 0) {
      setOrderCode('');
    }
  }, [weight, orderCode]);

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[40px] shadow-2xl overflow-hidden"
          >
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-3 p-10 lg:p-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Pesan Sekarang</h2>
                <p className="text-slate-500 mb-10">Isi detail di bawah untuk memesan layanan kami.</p>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">Nama Lengkap</label>
                      <Input placeholder="John Doe" className="bg-white/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">No. WhatsApp</label>
                      <Input placeholder="0812..." className="bg-white/50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Alamat Penjemputan</label>
                    <Input placeholder="Jl. Raya No. 123..." className="bg-white/50" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">Estimasi Berat (kg)</label>
                      <Input 
                        type="number" 
                        placeholder="0" 
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="bg-white/50" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">Paket Layanan</label>
                      <select className="flex h-12 w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                        <option>Premium (15k/kg)</option>
                        <option>Regular (10k/kg)</option>
                        <option>Express (25k/kg)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button className="flex-1 rounded-2xl gap-2 h-14 text-lg">
                      <ShoppingCart className="w-5 h-5" /> Pesan Sekarang
                    </Button>
                    <Button variant="whatsapp" className="flex-1 rounded-2xl gap-2 h-14 text-lg">
                      <MessageSquare className="w-5 h-5" /> WhatsApp
                    </Button>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 bg-indigo-600 p-10 lg:p-12 text-white flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                    <Calculator className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Ringkasan Pesanan</h3>
                  <p className="text-indigo-100 text-sm mb-10">Berikut adalah estimasi biaya untuk pesanan Anda.</p>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-indigo-100 border-b border-indigo-500/50 pb-4">
                      <span>Harga per kg</span>
                      <span className="font-semibold text-white">Rp 15.000</span>
                    </div>
                    <div className="flex justify-between items-center text-indigo-100 border-b border-indigo-500/50 pb-4">
                      <span>Total Berat</span>
                      <span className="font-semibold text-white">{weight || 0} kg</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-lg">Total Bayar</span>
                      <span className="text-3xl font-black">Rp {total.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                {orderCode && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 p-4 bg-white/10 rounded-2xl border border-white/20"
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <Package className="w-4 h-4 text-indigo-200" />
                      <span className="text-xs uppercase tracking-wider text-indigo-200">Kode Pesanan</span>
                    </div>
                    <p className="text-xl font-mono font-bold">{orderCode}</p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
