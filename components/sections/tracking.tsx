'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Search, Package, Clock, CheckCircle2 } from 'lucide-react';

export default function Tracking() {
  const [orderId, setOrderId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSearch = () => {
    if (!orderId) return;
    setIsSearching(true);
    // Dummy search logic
    setTimeout(() => {
      setResult({
        id: orderId.toUpperCase(),
        status: 'dicuci', // proses, dicuci, selesai
        customer: 'Budi Santoso',
        lastUpdate: '10 Menit yang lalu',
        items: '5.2 kg - Paket Premium'
      });
      setIsSearching(false);
    }, 1500);
  };

  const statusStyles: any = {
    proses: { bg: 'bg-blue-100', text: 'text-blue-600', label: 'Sedang Diproses' },
    dicuci: { bg: 'bg-yellow-100', text: 'text-yellow-600', label: 'Sedang Dicuci' },
    selesai: { bg: 'bg-green-100', text: 'text-green-600', label: 'Selesai & Siap Antar' }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Lacak Pesanan Anda</h2>
          <p className="text-slate-500 text-lg mb-12">
            Masukkan kode pesanan Anda untuk melihat status terbaru secara real-time.
          </p>

          <div className="relative flex flex-col sm:flex-row gap-4 mb-16">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input 
                placeholder="Contoh: ORD-X123456" 
                className="pl-12 h-16 rounded-2xl bg-slate-50 border-slate-200 text-lg focus:ring-indigo-600"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              />
            </div>
            <Button 
              size="lg" 
              className="h-16 px-10 rounded-2xl text-lg shadow-lg shadow-indigo-100"
              onClick={handleSearch}
              isLoading={isSearching}
            >
              Lacak Sekarang
            </Button>
          </div>

          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/40 backdrop-blur-xl border border-slate-100 rounded-[40px] p-8 md:p-12 shadow-2xl text-left relative overflow-hidden"
              >
                {/* Decorative background shape */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] z-0 will-change-[filter]" />

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold tracking-wider uppercase">
                          Order ID: {result.id}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900">{result.customer}</h3>
                    </div>
                    <div className={`px-6 py-3 rounded-2xl font-bold ${statusStyles[result.status].bg} ${statusStyles[result.status].text}`}>
                      {statusStyles[result.status].label}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <Package className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Rincian Item</p>
                        <p className="text-slate-700 font-semibold">{result.items}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Update Terakhir</p>
                        <p className="text-slate-700 font-semibold">{result.lastUpdate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Estimasi Selesai</p>
                        <p className="text-slate-700 font-semibold">Besok, 10:00 AM</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar dummy */}
                  <div className="mt-12">
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '65%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-indigo-600 rounded-full"
                      />
                    </div>
                    <div className="flex justify-between mt-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <span>Penjemputan</span>
                      <span className="text-indigo-600">Pencucian</span>
                      <span>Pengantaran</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
