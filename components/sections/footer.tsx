'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, X } from 'lucide-react';

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-24 pb-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-[80px] z-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                <span className="text-2xl font-black">A</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-slate-900">Ahya Laundry</span>
            </Link>
            <p className="text-slate-500 leading-relaxed text-lg">
              Solusi laundry modern dan terpercaya untuk gaya hidup sibuk Anda. Kami mengutamakan kualitas, kecepatan, dan hasil maksimal.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white hover:scale-110 transition-all duration-300">
                <InstagramIcon />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white hover:scale-110 transition-all duration-300">
                <FacebookIcon />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white hover:scale-110 transition-all duration-300">
                <X className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-lg mb-8">Navigasi Cepat</h4>
            <ul className="space-y-4">
              {['Home', 'Layanan', 'Harga', 'Cara Kerja', 'Tracking'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-slate-500 hover:text-indigo-600 transition-colors font-medium">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-lg mb-8">Layanan Kami</h4>
            <ul className="space-y-4">
              {['Laundry Kiloan Premium', 'Dry Cleaning', 'Cuci Sepatu & Tas', 'Express Service', 'Premium Care'].map((item) => (
                <li key={item}>
                  <Link href="#layanan" className="text-slate-500 hover:text-indigo-600 transition-colors font-medium">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-lg mb-8">Hubungi Kami</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-slate-500">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium leading-relaxed">Jl. Merdeka No. 123, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-4 text-slate-500">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-4 text-slate-500">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">halo@ahyalaundry.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} <span className="text-slate-900">Ahya Laundry</span>. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm font-bold text-slate-400 uppercase tracking-widest">
            <Link href="#" className="hover:text-indigo-600 transition-colors">T&C</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
