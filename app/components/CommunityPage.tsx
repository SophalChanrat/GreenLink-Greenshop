'use client';
import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Users, Leaf, Award, ArrowRight, Star, Filter } from 'lucide-react';
import type { Page } from '../page';

const DISTRICTS = [
  { count: 18, name: 'Daun Penh',    khmer: 'ដូនពេញ · Central District',     plastic: '380kg', badges: 12, hue: 142 },
  { count: 14, name: 'Chamkar Mon',  khmer: 'ចំការមន · BKK1 Area',            plastic: '290kg', badges: 9,  hue: 162 },
  { count: 11, name: 'Toul Kork',    khmer: 'ទួលគោក · North District',        plastic: '220kg', badges: 8,  hue: 152 },
  { count:  9, name: 'Sen Sok',      khmer: 'សែនសុខ · North-West District',   plastic: '160kg', badges: 7,  hue: 170 },
  { count:  8, name: 'Mean Chey',    khmer: 'មានជ័យ · South District',         plastic: '140kg', badges: 5,  hue: 185 },
  { count:  6, name: 'Por Sen Chey', khmer: 'ពោធ៍សែនជ័យ · West District',   plastic: '95kg',  badges: 4,  hue: 145 },
];

const MEMBERS = [
  { img: '/cafe.png',     name: 'The Green Cup',    type: 'Café · Daun Penh',   badges: ['GreenLink Verified','Tier 1 Only'], bTypes: ['verified','t1'], plastic: '580kg', co2: '1.7t',  cat: 'cafe' },
  { img: '/cafe.png',     name: 'Phnom Sips',       type: 'Café · Chamkar Mon', badges: ['GreenLink Verified','Tier 1+2'],   bTypes: ['verified','t2'], plastic: '420kg', co2: '1.3t',  cat: 'cafe' },
  { img: '/cafe.png',     name: 'Rooftop Brews',    type: 'Restaurant · Toul Kork', badges: ['GreenLink Verified','Tier 1 Only'], bTypes: ['verified','t1'], plastic: '240kg', co2: '720kg', cat: 'restaurant' },
  { img: '/products.png', name: 'Khmer Bowl Co.',   type: 'Food Stall · Mean Chey', badges: ['New Member','Tier 1 Only'],   bTypes: ['new','t1'], plastic: '110kg', co2: '330kg', cat: 'other' },
  { img: '/cafe.png',     name: 'Bamboo Bites',     type: 'Restaurant · Sen Sok',   badges: ['GreenLink Verified','Tier 1 Only'], bTypes: ['verified','t1'], plastic: '195kg', co2: '585kg', cat: 'restaurant' },
  { img: '/products.png', name: 'Eco Boulangerie',  type: 'Bakery · Por Sen Chey',  badges: ['New Member','Tier 1+2'],      bTypes: ['new','t2'], plastic: '78kg',  co2: '234kg', cat: 'other' },
];

const badgeStyle: Record<string, string> = {
  verified: 'bg-green-100 text-green-800 border border-green-200',
  t1:       'bg-emerald-50 text-emerald-700 border border-emerald-200',
  t2:       'bg-amber-50 text-amber-700 border border-amber-200',
  new:      'bg-teal-50 text-teal-700 border border-teal-200',
};

type FilterTab = 'all' | 'badge' | 'cafe' | 'restaurant';

export default function CommunityPage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filtered = MEMBERS.filter(m => {
    if (activeTab === 'all') return true;
    if (activeTab === 'badge') return m.bTypes.includes('verified');
    if (activeTab === 'cafe') return m.cat === 'cafe';
    if (activeTab === 'restaurant') return m.cat === 'restaurant';
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ─── HERO HEADER ────────────────────────── */}
      <div className="relative bg-gradient-to-br from-green-950 via-green-900 to-teal-900 overflow-hidden">
        {/* Background texture matching home */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #22c55e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #0d9488 0%, transparent 40%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-12 md:pt-40 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-green-400 font-mono mb-4">GreenLink Community</p>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
                Green businesses<br />across <em className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 italic">Phnom Penh</em>
              </h1>
              <p className="text-green-200/70 max-w-lg text-lg leading-relaxed mb-8">
                Cafés and restaurants verified for eco-friendly packaging use. Earn your GreenLink badge
                by meeting purchasing thresholds.
              </p>
              <div className="flex gap-3 flex-wrap">
                {[
                  { Icon: Users, val: '84 Members', color: 'text-green-300 bg-green-500/20 border-green-400/30' },
                  { Icon: Award, val: '52 Badge Holders', color: 'text-teal-300 bg-teal-500/20 border-teal-400/30' },
                  { Icon: MapPin, val: '12 Districts', color: 'text-green-300 bg-green-500/20 border-green-400/30' },
                  { Icon: Leaf, val: '1.2t / Month', color: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/30' },
                ].map(({ Icon, val, color }, i) => (
                  <div key={i} className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border backdrop-blur-sm ${color}`}>
                    <Icon size={14} strokeWidth={2.2} />
                    {val}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-72 rounded-3xl overflow-hidden shadow-2xl shadow-green-950/50">
              <Image src="/district.png" alt="Phnom Penh districts" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex gap-2 flex-wrap">
                  {DISTRICTS.slice(0, 4).map(d => (
                    <span key={d.name} className="px-2.5 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-semibold text-white shadow-lg">
                      {d.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── DISTRICT GRID ──────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-green-600 font-mono mb-2">By District</p>
              <h2 className="font-display text-3xl font-bold text-green-950">
                Phnom Penh <em className="text-green-600">districts</em>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {DISTRICTS.map((d, i) => (
              <div
                key={i}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:shadow-green-900/8 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div
                  className="h-28 relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, hsl(${d.hue},70%,88%), hsl(${d.hue},65%,78%))` }}
                >
                  <Image src="/district.png" alt={d.name} fill className="object-cover opacity-30 group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute bottom-2 left-2">
                    <span className="px-2 py-0.5 bg-white/85 backdrop-blur-sm rounded-full text-xs font-bold text-green-900 shadow-sm">
                      {d.count}
                    </span>
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="font-display text-sm font-bold text-green-950 mb-0.5">{d.name}</div>
                  <div className="text-[10px] text-gray-400 mb-2 leading-snug">{d.khmer.split('·')[1]?.trim()}</div>
                  <div className="flex flex-col gap-0.5">
                    <div className="text-[10px] text-gray-500">
                      <span className="font-bold text-green-700">{d.plastic}</span> avoided
                    </div>
                    <div className="text-[10px] text-gray-500">
                      <span className="font-bold text-teal-700">{d.badges}</span> badges
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MEMBER DIRECTORY ───────────────────── */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            {/* Directory header */}
            <div className="flex items-end justify-between px-8 pt-8 pb-6 border-b border-gray-100 flex-wrap gap-4">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-green-600 font-mono mb-2">Member Directory</p>
                <h2 className="font-display text-3xl font-bold text-green-950">
                  Verified <em className="text-green-600">businesses</em>
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Filter size={14} className="text-gray-400" />
                {[
                  { v: 'all', l: 'All' },
                  { v: 'badge', l: 'Badge Holders' },
                  { v: 'cafe', l: 'Cafés' },
                  { v: 'restaurant', l: 'Restaurants' },
                ].map(tab => (
                  <button
                    key={tab.v}
                    onClick={() => setActiveTab(tab.v as FilterTab)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                      activeTab === tab.v
                        ? 'bg-green-700 text-white border-green-700 shadow-sm'
                        : 'bg-white text-gray-500 border-gray-200 hover:border-green-400 hover:text-green-700'
                    }`}
                  >
                    {tab.l}
                  </button>
                ))}
              </div>
            </div>

            {/* Members list */}
            <div className="divide-y divide-gray-50">
              {filtered.map((m, i) => (
                <div key={i} className="flex items-center gap-5 px-4 md:px-8 py-5 hover:bg-gray-50/70 transition-colors duration-150 group">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm">
                    <Image src={m.img} alt={m.name} width={56} height={56} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <span className="font-display font-bold text-green-950">{m.name}</span>
                      <div className="flex gap-1.5">
                        {m.badges.map((b, bi) => (
                          <span key={bi} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${badgeStyle[m.bTypes[bi]]}`}>
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">{m.type}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-8 text-sm text-right">
                    <div>
                      <div className="font-bold text-green-700 font-display">{m.plastic}</div>
                      <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wide">Plastic avoided</div>
                    </div>
                    <div>
                      <div className="font-bold text-teal-700 font-display">{m.co2}</div>
                      <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wide">CO₂ saved</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── BADGE CTA ──────────────────────────── */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-teal-700 rounded-3xl px-8 lg:px-14 py-14 shadow-2xl shadow-green-900/30">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-400/10 rounded-full translate-y-1/2 -translate-x-1/4" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                    <Star size={22} className="text-yellow-300" fill="currentColor" />
                  </div>
                  <div className="text-xs font-mono font-semibold tracking-widest text-green-300 uppercase">GreenLink Badge Program</div>
                </div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
                  Earn the <em className="text-green-300 not-italic font-bold">GreenLink Verified</em> badge
                </h2>
                <p className="text-green-100/70 leading-relaxed mb-6">
                  Join our verified community by meeting packaging thresholds: 80%+ Tier 1 products,
                  3 months consecutive purchasing, and impact reporting enabled.
                </p>
                <div className="flex gap-2 flex-wrap mb-8">
                  {[
                    '80%+ Tier 1 Products',
                    'Impact Reporting Active',
                    '3 Months Consecutive',
                  ].map(item => (
                    <span key={item} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-green-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <div className="text-sm font-semibold text-white mb-4">Badge requirements</div>
                  {[
                    { label: 'Tier 1 product ratio', val: '80%+', met: true },
                    { label: 'Consecutive months', val: '3 months', met: true },
                    { label: 'Impact reporting', val: 'Active', met: true },
                    { label: 'Tier 3 products', val: 'Zero', met: true },
                  ].map((req, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
                      <span className="text-sm text-green-100/80">{req.label}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${req.met ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                        {req.val}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onNavigate('about')}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-white text-green-800 font-bold rounded-full hover:bg-green-50 transition-all duration-200 hover:-translate-y-0.5 shadow-xl hover:shadow-white/20"
                >
                  Learn About Verification
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
