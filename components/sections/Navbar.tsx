'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'Layanan', href: '#layanan' },
  { name: 'Harga', href: '#harga' },
  { name: 'Cara Kerja', href: '#cara-kerja' },
  { name: 'Tracking', href: '#tracking' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.nav
        initial={false}
        animate={{
          width: isScrolled ? '92%' : '100%',
          maxWidth: isScrolled ? '1200px' : '100%',
          top: isScrolled ? 16 : 0,
          borderRadius: isScrolled ? 80 : 0,
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0)',
          paddingTop: isScrolled ? '10px' : '24px',
          paddingBottom: isScrolled ? '10px' : '24px',
          boxShadow: isScrolled ? '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' : 'none',
          backdropFilter: isScrolled ? 'blur(16px)' : 'blur(0px)',
          border: isScrolled ? '1px solid rgba(226, 232, 240, 0.8)' : '1px solid rgba(226, 232, 240, 0)',
        }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 20,
          mass: 1,
        }}
        className="pointer-events-auto relative px-6 md:px-8 will-change-[width,top,padding,border-radius,background-color,backdrop-filter]"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <motion.div 
              animate={{ scale: isScrolled ? 0.9 : 1 }}
              className="relative w-12 h-12 flex items-center justify-center transition-transform group-hover:scale-110"
            >
              <Image 
                src="/images/logo.png" 
                alt="Ahya Laundry Logo" 
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavItem key={link.name} href={link.href} name={link.name} />
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <Button 
                size="sm" 
                variant={isScrolled ? "primary" : "outline"}
                className={cn(
                  "rounded-full px-6 transition-all duration-300",
                  !isScrolled && "bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20"
                )}
                onClick={() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Order Sekarang
              </Button>
            </div>

            <button
              className="md:hidden p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 mt-4 mx-2 md:hidden bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
            >
              <div className="p-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-slate-900 p-3 rounded-2xl hover:bg-slate-50 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <Button 
                  className="w-full h-14 rounded-2xl" 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Order Sekarang
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}

function NavItem({ href, name }: { href: string; name: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors group"
    >
      <span className="relative z-10">{name}</span>
      {isHovered && (
        <motion.div
          layoutId="nav-pill"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="absolute inset-0 bg-blue-50 rounded-full -z-0"
        />
      )}
      {/* Subtle underline for mobile or extra visual */}
      <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
    </Link>
  );
}
