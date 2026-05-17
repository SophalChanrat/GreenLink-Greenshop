'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowRight, ShoppingBag } from 'lucide-react';
import type { Page } from '../page';

interface NavbarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const links: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Green Shop' },
  { id: 'community', label: 'Community' },
  { id: 'about', label: 'About' },
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDarkHero = activePage === 'home' || activePage === 'about';
  const useWhiteText = isDarkHero && !scrolled;

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 md:top-4 inset-x-0 z-50 transition-all duration-500 md:px-6 ${
        scrolled ? 'translate-y-0' : 'translate-y-0'
      }`}
    >
      <div 
      
        className={`max-w-7xl mx-auto px-6 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:border border-b border-green-100/50 md:rounded-full py-1'
            : 'bg-white/60 md:bg-white/10 backdrop-blur-md md:rounded-full md:border border-white/20 py-2 md:py-0'
        }`}
      >
        <div className="flex items-center justify-between h-16 md:h-20 gap-4 md:gap-8">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 flex-shrink-0 group"
          >
            <Image
              src="/GreenLink_NoBG_Green_Croped.png"
              alt="GreenLink"
              width={110}
              height={30}
              className={`object-contain transition-transform duration-200 group-hover:scale-[1.03] ${useWhiteText ? 'brightness-0 invert' : ''}`}
              priority
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center justify-center gap-1 flex-1">
            {links.map(link => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activePage === link.id
                    ? (useWhiteText ? 'text-white bg-white/20' : 'text-green-700 bg-green-50')
                    : (useWhiteText ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60')
                }`}
              >
                {link.label}
                {activePage === link.id && (
                  <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${useWhiteText ? 'bg-white' : 'bg-green-500'}`} />
                )}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3 ml-auto">
            <button
              onClick={() => handleNav('shop')}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full shadow-md transition-all duration-200 hover:-translate-y-0.5 ${
                useWhiteText
                  ? 'bg-white text-green-900 hover:bg-green-50 shadow-black/10'
                  : 'bg-green-600 hover:bg-green-700 text-white shadow-green-600/25 hover:shadow-green-600/30'
              }`}
            >
              <ShoppingBag size={15} strokeWidth={2.2} />
              Shop Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden ml-auto p-2 rounded-lg transition-colors ${
              useWhiteText ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-green-100 bg-white/98 backdrop-blur-xl px-6 py-4 flex flex-col gap-1 shadow-lg">
          {links.map(link => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activePage === link.id
                  ? 'bg-green-50 text-green-700 font-semibold'
                  : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('shop')}
            className="mt-3 flex items-center justify-center gap-2 px-5 py-3 bg-green-600 text-white text-sm font-semibold rounded-full shadow-md"
          >
            <ShoppingBag size={15} />
            Shop Now
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </header>
  );
}
