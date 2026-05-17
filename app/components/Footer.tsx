import Image from 'next/image';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import type { Page } from '../page';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative bg-gradient-to-br from-green-950 via-green-950 to-teal-950 text-white overflow-hidden border-t border-white/5">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-green-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Top section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <Image
                src="/GreenLink_NoBG_Green_Croped.png"
                alt="GreenLink"
                width={130}
                height={36}
                className="object-contain brightness-0 invert opacity-90"
              />
            </div>
            <p className="text-green-100/60 text-sm leading-relaxed max-w-sm mb-8">
              Cambodia&apos;s first verified eco-packaging marketplace. Infrastructure-aware.
              Honest about impact. Built for real circularity.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-900/60 border border-green-700/40 text-green-300">
                <MapPin size={11} />
                Phnom Penh, KH
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-teal-900/50 border border-teal-700/40 text-teal-300">
                NF5 Certified
              </span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-green-400 mb-5 font-mono">Platform</p>
            <ul className="space-y-3">
              {[
                { label: 'Green Shop', page: 'shop' as Page },
                { label: 'GreenLink Community', page: 'community' as Page },
                { label: 'About Us', page: 'about' as Page },
                { label: 'NF5 Framework', page: null },
              ].map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => item.page && onNavigate(item.page)}
                    className="text-sm text-green-100/60 hover:text-white transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                  >
                    {item.label}
                    {item.page && (
                      <ArrowUpRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-green-400" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-green-400 mb-5 font-mono">Contact</p>
            <ul className="space-y-3">
              <li>
                <a href="mailto:hello@greenlink.kh" className="flex items-center gap-3 text-sm text-green-100/60 hover:text-white transition-all duration-300 hover:translate-x-1">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Mail size={14} className="text-green-400 flex-shrink-0" />
                  </div>
                  hello@greenlink.kh
                </a>
              </li>
              <li>
                <span className="flex items-center gap-3 text-sm text-green-100/60">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <MapPin size={14} className="text-green-400 flex-shrink-0" />
                  </div>
                  Phnom Penh, Cambodia
                </span>
              </li>
              {['Supplier Inquiry', 'Press & Media'].map(item => (
                <li key={item}>
                  <button className="text-sm text-green-100/60 hover:text-white transition-all duration-300 hover:translate-x-1">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40 font-mono">
            © 2026 GreenLink. All rights reserved.
          </p>
          <p className="text-xs text-white/40 font-mono">
            Built for Cambodia&apos;s waste reality. Not greenwashing.
          </p>
        </div>
      </div>
    </footer>
  );
}
