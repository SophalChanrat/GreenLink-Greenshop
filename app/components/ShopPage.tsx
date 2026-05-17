'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Search, SlidersHorizontal, CheckCircle, ChevronDown, X } from 'lucide-react';

interface Product {
  id: string;
  img: string;
  name: string;
  supplier: string;
  tier: '1' | '2';
  mat: string;
  use: string;
  flow: string;
  price: string;
  chips: string[];
  meta: { flow: string; risk: string; kh: string; t_flow: 'green' | 'amber' | 'red'; t_risk: 'green' | 'amber' | 'red' };
}

const PRODUCTS: Product[] = [
  { id: 'GL-001', img: '/bagasse-bowl.png', name: 'Bagasse Round Bowl 750ml', supplier: 'EcoWrap Supplier · Phnom Penh', tier: '1', mat: 'bagasse', use: 'hot soup', flow: 'compost', price: '$0.18', chips: ['Bagasse', '95°C Max', 'Home compost', 'Low carbon'], meta: { flow: 'Community compost → backyard', risk: 'Mold if stored wet', kh: '72% composted', t_flow: 'green', t_risk: 'green' } },
  { id: 'GL-002', img: '/palm-leaf.png', name: 'Palm Leaf Plate 10"', supplier: 'LeafPack Co. · Kampong Cham', tier: '1', mat: 'palm', use: 'dry oily', flow: 'compost', price: '$0.22', chips: ['Palm leaf', '120°C Max', 'Home compost', 'Oil resistant'], meta: { flow: 'Backyard compost', risk: 'Methane if landfill', kh: '68% composted', t_flow: 'green', t_risk: 'green' } },
  { id: 'GL-003', img: '/bamboo-cup.png', name: 'Bamboo Fiber Cup 12oz', supplier: 'GreenViet · Cross-border', tier: '1', mat: 'bamboo', use: 'hot', flow: 'compost', price: '$0.31', chips: ['Bamboo fiber', '100°C Max', 'Home compost'], meta: { flow: 'Backyard compost', risk: 'Mold if stored damp', kh: '65% composted', t_flow: 'green', t_risk: 'red' } },
  { id: 'GL-004', img: '/products.png', name: 'Molded Pulp Clamshell', supplier: 'EcoPulp KH · Phnom Penh', tier: '1', mat: 'pulp', use: 'oily', flow: 'compost', price: '$0.25', chips: ['Recycled pulp', 'Oil resistant', 'Home compost'], meta: { flow: 'Community compost', risk: 'Weak under long moisture', kh: '70% composted', t_flow: 'green', t_risk: 'amber' } },
  { id: 'GL-005', img: '/banana-leaf.png', name: 'Banana Leaf Food Wrap', supplier: 'KhmerLeaf · Kandal Province', tier: '1', mat: 'banana', use: 'dry', flow: 'compost', price: '$0.08', chips: ['Banana leaf', 'Room temp', 'Home compost'], meta: { flow: 'Backyard compost', risk: 'Short shelf life', kh: 'Very low footprint', t_flow: 'green', t_risk: 'amber' } },
  { id: 'GL-006', img: '/products.png', name: 'PET Clear Cup 16oz', supplier: 'RecyclePlast · Phnom Penh', tier: '2', mat: 'pet', use: 'cold', flow: 'recycle', price: '$0.12', chips: ['PET plastic', 'Cold only', 'Informal recycle'], meta: { flow: 'Waste picker network', risk: 'Downcycling, microplastic', kh: '55% recycled', t_flow: 'amber', t_risk: 'amber' } },
  { id: 'GL-007', img: '/products.png', name: 'Aluminum Can 330ml', supplier: 'MetalKH · Phnom Penh', tier: '2', mat: 'aluminum', use: 'cold', flow: 'recycle', price: '$0.28', chips: ['Aluminum', 'Cold only', 'High recycling'], meta: { flow: 'Strong KH informal market', risk: 'High mfg energy', kh: '88% recycled', t_flow: 'green', t_risk: 'amber' } },
  { id: 'GL-008', img: '/bagasse-bowl.png', name: 'Bagasse Soup Container 500ml', supplier: 'EcoWrap Supplier · Phnom Penh', tier: '1', mat: 'bagasse', use: 'soup', flow: 'compost', price: '$0.21', chips: ['Bagasse', 'Liquid-safe', 'Home compost'], meta: { flow: 'Community compost', risk: 'Mold after 6h wet', kh: 'Best for hot foods', t_flow: 'green', t_risk: 'amber' } },
  { id: 'GL-009', img: '/products.png', name: 'rPET Cutlery Set', supplier: 'GreenCutlery · Thailand import', tier: '2', mat: 'pet', use: 'cutlery', flow: 'recycle', price: '$0.09', chips: ['Recycled PET', 'Utensils', 'Recyclable'], meta: { flow: 'Informal recycling', risk: 'Downcycling limit', kh: 'Better than virgin plastic', t_flow: 'amber', t_risk: 'amber' } },
];

const riskColor: Record<string, string> = {
  green: 'text-green-700',
  amber: 'text-amber-700',
  red:   'text-red-600',
};

type FilterState = { search: string; tier: string; mat: string; use: string; flow: string; nf5: string };

export default function ShopPage() {
  const [filters, setFilters] = useState<FilterState>({ search: '', tier: 'all', mat: '', use: '', flow: '', nf5: 'all' });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const set = (patch: Partial<FilterState>) => setFilters(f => ({ ...f, ...patch }));
  const clearFilter = (key: keyof FilterState) => set({ [key]: key === 'tier' || key === 'nf5' ? 'all' : '' });

  const filtered = PRODUCTS.filter(p => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.mat.toLowerCase().includes(q) && !p.supplier.toLowerCase().includes(q)) return false;
    }
    if (filters.nf5 === 'fiber' && p.tier !== '1') return false;
    if (filters.nf5 === 'recyclable' && p.tier !== '2') return false;
    if (filters.nf5 === 'hot' && !p.use.includes('hot')) return false;
    if (filters.nf5 === 'cold' && !p.use.includes('cold')) return false;
    if (filters.nf5 === 'oily' && !p.use.includes('oily')) return false;
    if (filters.tier !== 'all' && p.tier !== filters.tier) return false;
    if (filters.mat && p.mat !== filters.mat) return false;
    if (filters.use && !p.use.includes(filters.use)) return false;
    if (filters.flow && p.flow !== filters.flow) return false;
    return true;
  });

  const nf5Filters = [
    { v: 'all', l: 'All' },
    { v: 'fiber', l: 'Natural Fiber' },
    { v: 'recyclable', l: 'Recyclable' },
    { v: 'hot', l: 'Hot Food' },
    { v: 'cold', l: 'Cold Beverage' },
    { v: 'oily', l: 'Oily Food' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ─── HERO HEADER ────────────────────────── */}
      <div className="relative bg-gradient-to-br from-green-950 via-green-900 to-teal-900 overflow-hidden">
        {/* Background texture matching home */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #22c55e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #0d9488 0%, transparent 40%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-12 md:pt-40 md:pb-20">
          <p className="text-xs font-semibold tracking-widest uppercase text-green-400 font-mono mb-3">Green Shop</p>
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Verified <em className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 italic">Eco-Packaging</em>
          </h1>
          <p className="text-green-200/70 max-w-xl text-lg mb-8">
            Every product NF5-classified and GreenLink-verified. Only Tier 1 & Tier 2 materials — no greenwashing.
          </p>

          {/* NF5 filter strip */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-mono font-medium text-green-300/60 uppercase tracking-wider flex-shrink-0">NF5 Filter:</span>
            {nf5Filters.map(btn => (
              <button
                key={btn.v}
                onClick={() => set({ nf5: btn.v })}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-sm transition-all duration-200 ${
                  filters.nf5 === btn.v
                    ? 'bg-green-500 text-white border-green-400 shadow-lg shadow-green-500/20'
                    : 'bg-white/10 text-green-100/80 border-white/20 hover:border-green-400/50 hover:text-white hover:bg-white/20'
                }`}
              >
                {btn.l}
              </button>
            ))}
          </div>
        </div>
      </div>


      {/* Layout */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className={`flex-shrink-0 ${sidebarOpen ? 'w-full lg:w-64' : 'w-full lg:w-12'} transition-all duration-300`}>
            <div className="sticky top-24 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              {/* Sidebar header */}
              <div 
                className="flex items-center justify-between px-5 py-4 border-b border-gray-100 cursor-pointer"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <div className={`flex items-center gap-2 text-sm font-semibold text-green-900 ${!sidebarOpen ? 'lg:hidden' : ''}`}>
                  <SlidersHorizontal size={15} className="text-green-600" />
                  Filters
                </div>
                <div className="p-1.5 rounded-lg text-gray-400">
                  {sidebarOpen ? (
                    <X size={15} />
                  ) : (
                    <>
                      <ChevronDown size={15} className="lg:hidden" />
                      <SlidersHorizontal size={15} className="hidden lg:block" />
                    </>
                  )}
                </div>
              </div>

              {sidebarOpen && (
                <div className="p-5 space-y-6">
                  {/* Tier */}
                  <div>
                    <p className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-widest mb-3">Verification Tier</p>
                    {[
                      { v: 'all', l: 'All Tiers', dot: 'bg-gradient-to-r from-green-500 to-teal-500' },
                      { v: '1',   l: 'Tier 1 — Compostable', dot: 'bg-green-500' },
                      { v: '2',   l: 'Tier 2 — Recyclable',  dot: 'bg-amber-500' },
                    ].map(item => (
                      <button
                        key={item.v}
                        onClick={() => set({ tier: item.v })}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all duration-150 mb-1 ${
                          filters.tier === item.v ? 'bg-green-50 text-green-800 font-semibold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.dot}`} />
                        {item.l}
                        {filters.tier === item.v && <CheckCircle size={13} className="ml-auto text-green-600" />}
                      </button>
                    ))}
                  </div>

                  {/* Material */}
                  <div>
                    <p className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-widest mb-3">Material</p>
                    <div className="space-y-1">
                      {['bagasse', 'bamboo', 'palm', 'banana', 'pulp', 'pet', 'aluminum'].map(m => (
                        <button
                          key={m}
                          onClick={() => set({ mat: filters.mat === m ? '' : m })}
                          className={`w-full text-left px-3 py-2 rounded-xl text-sm capitalize transition-all duration-150 ${
                            filters.mat === m ? 'bg-green-50 text-green-800 font-semibold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                          }`}
                        >
                          {m === 'pet' ? 'PET' : m.charAt(0).toUpperCase() + m.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Use Case */}
                  <div>
                    <p className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-widest mb-3">Use Case</p>
                    <div className="space-y-1">
                      {[
                        { v: 'hot', l: 'Hot beverage' }, { v: 'cold', l: 'Cold beverage' },
                        { v: 'soup', l: 'Soup / liquid' }, { v: 'oily', l: 'Oily food' },
                        { v: 'dry', l: 'Dry food' }, { v: 'cutlery', l: 'Cutlery' },
                      ].map(item => (
                        <button
                          key={item.v}
                          onClick={() => set({ use: filters.use === item.v ? '' : item.v })}
                          className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-150 ${
                            filters.use === item.v ? 'bg-green-50 text-green-800 font-semibold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                          }`}
                        >
                          {item.l}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Flow */}
                  <div>
                    <p className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-widest mb-3">Cambodia Flow</p>
                    <div className="space-y-1">
                      {[
                        { v: 'compost', l: 'Home Compostable' },
                        { v: 'recycle', l: 'Informally Recycled' },
                      ].map(item => (
                        <button
                          key={item.v}
                          onClick={() => set({ flow: filters.flow === item.v ? '' : item.v })}
                          className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-150 ${
                            filters.flow === item.v ? 'bg-green-50 text-green-800 font-semibold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                          }`}
                        >
                          {item.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-100 transition-all">
                <Search size={15} className="text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search products, materials..."
                  value={filters.search}
                  onChange={e => set({ search: e.target.value })}
                  className="flex-1 text-sm outline-none bg-transparent text-gray-700 placeholder-gray-400"
                />
                {filters.search && (
                  <button onClick={() => set({ search: '' })} className="text-gray-300 hover:text-gray-500">
                    <X size={13} />
                  </button>
                )}
              </div>
              <div className="text-sm text-gray-400 font-mono flex-shrink-0">
                {filtered.length} results
              </div>
            </div>

            {/* NF5 Panel */}
            <div className="bg-gradient-to-br from-green-50 to-teal-50 border border-green-200/60 rounded-2xl p-5 mb-6">
              <p className="text-xs font-mono font-semibold text-green-700 uppercase tracking-widest mb-4">
                NF5 Material Intelligence — Every product classified across 5 lenses
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {[
                  { l: 'N', n: 'Nature', d: 'Composition & origin' },
                  { l: 'F', n: 'Function', d: 'Use case match' },
                  { l: 'F', n: 'Flow', d: 'End-of-life path' },
                  { l: 'F', n: 'Failure', d: 'Risk if mismanaged' },
                  { l: 'F', n: 'Footprint', d: 'Real impact score' },
                ].map((item, i) => (
                  <div key={i} className="bg-white/70 rounded-xl p-3 text-center border border-green-100/60 backdrop-blur-sm">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-600 to-teal-600 text-white flex items-center justify-center mx-auto mb-2 text-sm font-bold font-display">
                      {item.l}
                    </div>
                    <div className="text-xs font-semibold text-green-900 mb-1">{item.n}</div>
                    <div className="text-[10px] text-gray-400 leading-tight">{item.d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Products grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map(p => (
                  <div
                    key={p.id}
                    className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-green-900/8 hover:-translate-y-1.5 transition-all duration-300 group"
                  >
                    {/* Product image */}
                    <div className="relative h-48 overflow-hidden bg-green-50">
                      <Image
                        src={p.img}
                        alt={p.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Tier badge */}
                      <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold shadow-md backdrop-blur-sm ${
                          p.tier === '1'
                            ? 'bg-green-600/90 text-white'
                            : 'bg-amber-500/90 text-white'
                        }`}>
                          {p.tier === '1' ? 'Tier 1 — Compostable' : 'Tier 2 — Recyclable'}
                        </span>
                      </div>
                      {/* Verified badge */}
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-white/90 text-green-700 shadow-sm backdrop-blur-sm">
                          <CheckCircle size={11} className="text-green-500" strokeWidth={2.5} />
                          Verified
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="text-[10px] font-mono text-gray-300 mb-1 tracking-wider">{p.id}</div>
                      <h3 className="font-display text-[15px] font-bold text-green-950 leading-snug mb-1">{p.name}</h3>
                      <p className="text-xs text-gray-400 mb-3">{p.supplier}</p>

                      {/* Chips */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {p.chips.map((c, ci) => (
                          <span key={ci} className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-50 text-green-700 border border-green-200/60">
                            {c}
                          </span>
                        ))}
                      </div>

                      {/* Meta info */}
                      <div className="bg-gray-50 rounded-xl p-3 mb-4 space-y-1">
                        <p className="text-[11px] text-gray-500">
                          <span className={`font-semibold ${riskColor[p.meta.t_flow]}`}>Flow: </span>
                          {p.meta.flow}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          <span className={`font-semibold ${riskColor[p.meta.t_risk]}`}>Risk: </span>
                          {p.meta.risk}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          <span className="font-semibold text-green-700">KH: </span>
                          {p.meta.kh}
                        </p>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-display text-2xl font-bold text-green-800">{p.price}</span>
                          <span className="text-xs text-gray-400 ml-1">/unit</span>
                        </div>
                        <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-full transition-all duration-200 hover:shadow-md hover:shadow-green-600/25">
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-5">
                  <Search size={28} className="text-green-300" />
                </div>
                <h3 className="font-display text-xl font-bold text-green-950 mb-2">No products found</h3>
                <p className="text-gray-400 text-sm max-w-xs">Try adjusting your filters or search term to find what you&apos;re looking for.</p>
                <button
                  onClick={() => setFilters({ search: '', tier: 'all', mat: '', use: '', flow: '', nf5: 'all' })}
                  className="mt-6 px-5 py-2 border border-green-200 text-green-700 rounded-full text-sm font-semibold hover:bg-green-50 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
