'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from './ShopPage.module.css';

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
  meta: { flow: string; risk: string; kh: string; t_flow: string; t_risk: string };
}

const PRODUCTS: Product[] = [
  { id: 'GL-001', img: '/bagasse-bowl.png',  name: 'Bagasse Round Bowl 750ml',   supplier: 'EcoWrap Supplier · Phnom Penh',   tier: '1', mat: 'bagasse',  use: 'hot soup', flow: 'compost',  price: '$0.18', chips: ['Bagasse','95°C Max','Home compost','Low carbon'],   meta: { flow: 'Community compost → backyard', risk: 'Mold if stored wet',      kh: '72% composted',            t_flow: 't1', t_risk: 't1' } },
  { id: 'GL-002', img: '/palm-leaf.png',     name: 'Palm Leaf Plate 10"',         supplier: 'LeafPack Co. · Kampong Cham',     tier: '1', mat: 'palm',     use: 'dry oily', flow: 'compost',  price: '$0.22', chips: ['Palm leaf','120°C Max','Home compost','Oil resistant'],meta: { flow: 'Backyard compost',             risk: 'Methane if landfill',      kh: '68% composted',            t_flow: 't1', t_risk: 't1' } },
  { id: 'GL-003', img: '/bamboo-cup.png',    name: 'Bamboo Fiber Cup 12oz',       supplier: 'GreenViet · Cross-border',        tier: '1', mat: 'bamboo',   use: 'hot',      flow: 'compost',  price: '$0.31', chips: ['Bamboo fiber','100°C Max','Home compost'],              meta: { flow: 'Backyard compost',             risk: 'Mold if stored damp',      kh: '65% composted',            t_flow: 't1', t_risk: 't3' } },
  { id: 'GL-004', img: '/products.png',      name: 'Molded Pulp Clamshell',       supplier: 'EcoPulp KH · Phnom Penh',        tier: '1', mat: 'pulp',     use: 'oily',     flow: 'compost',  price: '$0.25', chips: ['Recycled pulp','Oil resistant','Home compost'],         meta: { flow: 'Community compost',            risk: 'Weak under long moisture', kh: '70% composted',            t_flow: 't1', t_risk: 't2' } },
  { id: 'GL-005', img: '/banana-leaf.png',   name: 'Banana Leaf Food Wrap',       supplier: 'KhmerLeaf · Kandal Province',    tier: '1', mat: 'banana',   use: 'dry',      flow: 'compost',  price: '$0.08', chips: ['Banana leaf','Room temp','Home compost'],               meta: { flow: 'Backyard compost',             risk: 'Short shelf life',         kh: 'Very low footprint',       t_flow: 't1', t_risk: 't2' } },
  { id: 'GL-006', img: '/products.png',      name: 'PET Clear Cup 16oz',          supplier: 'RecyclePlast · Phnom Penh',       tier: '2', mat: 'pet',      use: 'cold',     flow: 'recycle',  price: '$0.12', chips: ['PET plastic','Cold only','Informal recycle'],           meta: { flow: 'Waste picker network',         risk: 'Downcycling, microplastic', kh: '55% recycled',             t_flow: 't2', t_risk: 't2' } },
  { id: 'GL-007', img: '/products.png',      name: 'Aluminum Can 330ml',          supplier: 'MetalKH · Phnom Penh',            tier: '2', mat: 'aluminum', use: 'cold',     flow: 'recycle',  price: '$0.28', chips: ['Aluminum','Cold only','High recycling'],                meta: { flow: 'Strong KH informal market',    risk: 'High mfg energy',          kh: '88% recycled',             t_flow: 't1', t_risk: 't2' } },
  { id: 'GL-008', img: '/bagasse-bowl.png',  name: 'Bagasse Soup Container 500ml',supplier: 'EcoWrap Supplier · Phnom Penh',   tier: '1', mat: 'bagasse',  use: 'soup',     flow: 'compost',  price: '$0.21', chips: ['Bagasse','Liquid-safe','Home compost'],                 meta: { flow: 'Community compost',            risk: 'Mold after 6h wet',        kh: 'Best for hot foods',       t_flow: 't1', t_risk: 't2' } },
  { id: 'GL-009', img: '/products.png',      name: 'rPET Cutlery Set',            supplier: 'GreenCutlery · Thailand import',  tier: '2', mat: 'pet',      use: 'cutlery',  flow: 'recycle',  price: '$0.09', chips: ['Recycled PET','Utensils','Recyclable'],                 meta: { flow: 'Informal recycling',           risk: 'Downcycling limit',        kh: 'Better than virgin plastic',t_flow: 't2', t_risk: 't2' } },
];

const TIER_CONFIG = {
  '1': { cls: styles.tier1Tag, text: 'Tier 1', sub: 'Compostable' },
  '2': { cls: styles.tier2Tag, text: 'Tier 2', sub: 'Recyclable' },
};

type FilterState = {
  nf5: string;
  tier: string;
  mat: string;
  use: string;
  flow: string;
  search: string;
};

export default function ShopPage() {
  const [filters, setFilters] = useState<FilterState>({ nf5: 'all', tier: 'all', mat: '', use: '', flow: '', search: '' });
  const [activeNF5, setActiveNF5] = useState('all');
  const [activeTier, setActiveTier] = useState('all');

  const updateFilter = (patch: Partial<FilterState>) => setFilters(f => ({ ...f, ...patch }));

  const filtered = PRODUCTS.filter(p => {
    if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase()) && !p.supplier.toLowerCase().includes(filters.search.toLowerCase()) && !p.mat.toLowerCase().includes(filters.search.toLowerCase())) return false;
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

  const setNF5 = (v: string) => { setActiveNF5(v); updateFilter({ nf5: v }); };
  const setTier = (v: string) => { setActiveTier(v); updateFilter({ tier: v }); };
  const setSidebarMat = (v: string) => updateFilter({ mat: filters.mat === v ? '' : v });
  const setSidebarUse = (v: string) => updateFilter({ use: filters.use === v ? '' : v });
  const setSidebarFlow = (v: string) => updateFilter({ flow: filters.flow === v ? '' : v });

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <div className="section-eyebrow">Green Shop</div>
          <h1 className="section-title">Verified <em>Eco-Packaging</em></h1>
          <p className="section-sub">
            Every product NF5-classified and GreenLink-verified. Only Tier 1 & Tier 2 materials listed — no greenwashing.
          </p>
        </div>
      </div>

      {/* NF5 Filter Strip */}
      <div className={styles.filterStrip}>
        <div className="container">
          <div className={styles.filterStripInner}>
            <span className={styles.filterLabel}>NF5 Filter:</span>
            {[
              { v: 'all', l: 'All Materials' },
              { v: 'fiber', l: 'Natural Fiber (Tier 1)' },
              { v: 'recyclable', l: 'Recyclable (Tier 2)' },
              { v: 'hot', l: 'Hot Food' },
              { v: 'cold', l: 'Cold Beverage' },
              { v: 'oily', l: 'Oily Food' },
            ].map(b => (
              <button
                key={b.v}
                className={`sort-btn ${activeNF5 === b.v ? 'active' : ''}`}
                onClick={() => setNF5(b.v)}
              >{b.l}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="container">
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarSection}>
              <div className={styles.sidebarTitle}>Verification Tier</div>
              {[{ v: 'all', l: 'All Tiers' }, { v: '1', l: 'Tier 1 — Compostable' }, { v: '2', l: 'Tier 2 — Recyclable' }].map(item => (
                <div
                  key={item.v}
                  className={`${styles.filterItem} ${activeTier === item.v ? styles.filterItemActive : ''}`}
                  onClick={() => setTier(item.v)}
                >
                  <div className={styles.filterDot} style={{ background: item.v === 'all' ? 'linear-gradient(135deg,#22c55e,#0d9488)' : item.v === '1' ? 'var(--t1)' : 'var(--t2)' }} />
                  {item.l}
                  {item.v !== 'all' && <span className={`${styles.miniTag} ${item.v === '1' ? styles.miniTagT1 : styles.miniTagT2}`}>{item.v === '1' ? 'Compostable' : 'Recyclable'}</span>}
                </div>
              ))}
            </div>

            <div className={styles.sidebarSection}>
              <div className={styles.sidebarTitle}>Material (Nature)</div>
              {[
                { v: 'bagasse', l: 'Bagasse' }, { v: 'bamboo', l: 'Bamboo' }, { v: 'palm', l: 'Palm Leaf' },
                { v: 'banana', l: 'Banana Leaf' }, { v: 'pulp', l: 'Molded Pulp' }, { v: 'pet', l: 'PET' }, { v: 'aluminum', l: 'Aluminum' },
              ].map(item => (
                <div
                  key={item.v}
                  className={`${styles.filterItem} ${filters.mat === item.v ? styles.filterItemActive : ''}`}
                  onClick={() => setSidebarMat(item.v)}
                >{item.l}</div>
              ))}
            </div>

            <div className={styles.sidebarSection}>
              <div className={styles.sidebarTitle}>Use Case (Function)</div>
              {[
                { v: 'hot', l: 'Hot beverage' }, { v: 'cold', l: 'Cold beverage' }, { v: 'soup', l: 'Soup / liquid food' },
                { v: 'oily', l: 'Oily / fried food' }, { v: 'dry', l: 'Dry food' }, { v: 'cutlery', l: 'Cutlery / utensils' },
              ].map(item => (
                <div
                  key={item.v}
                  className={`${styles.filterItem} ${filters.use === item.v ? styles.filterItemActive : ''}`}
                  onClick={() => setSidebarUse(item.v)}
                >{item.l}</div>
              ))}
            </div>

            <div className={styles.sidebarSection}>
              <div className={styles.sidebarTitle}>Cambodia Flow</div>
              {[
                { v: 'compost', l: 'Home Compostable' }, { v: 'recycle', l: 'Informally Recycled' },
              ].map(item => (
                <div
                  key={item.v}
                  className={`${styles.filterItem} ${filters.flow === item.v ? styles.filterItemActive : ''}`}
                  onClick={() => setSidebarFlow(item.v)}
                >{item.l}</div>
              ))}
            </div>
          </aside>

          {/* Main */}
          <main className={styles.main}>
            {/* Toolbar */}
            <div className={styles.toolbar}>
              <div className={styles.searchBox}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="7" cy="7" r="5" stroke="#6b9e7a" strokeWidth="1.5" />
                  <path d="M11 11l3 3" stroke="#6b9e7a" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  placeholder="Search products, materials..."
                  value={filters.search}
                  onChange={e => updateFilter({ search: e.target.value })}
                />
              </div>
              <div className={styles.sortRow}>
                <button className={`sort-btn active`}>Best Match</button>
                <button className="sort-btn">Price Low</button>
                <button className="sort-btn">Tier 1 First</button>
              </div>
            </div>

            {/* NF5 Panel */}
            <div className={styles.nf5Panel}>
              <div className={styles.nf5PanelTitle}>NF5 Material Intelligence — Every product classified across 5 lenses</div>
              <div className={styles.nf5Lenses}>
                {[
                  ['N','Nature','Composition & origin'],
                  ['F','Function','Use case match'],
                  ['F','Flow','End-of-life path'],
                  ['F','Failure','Risk if mismanaged'],
                  ['F','Footprint','Real impact score'],
                ].map(([l, n, d], i) => (
                  <div className={styles.lens} key={i}>
                    <div className={styles.lensLetter}>{l}</div>
                    <div className={styles.lensName}>{n}</div>
                    <div className={styles.lensDesc}>{d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            {filtered.length > 0 ? (
              <div className={styles.productsGrid}>
                {filtered.map(p => {
                  const tc = TIER_CONFIG[p.tier];
                  return (
                    <div className={styles.productCard} key={p.id}>
                      <div className={styles.productImg}>
                        <Image src={p.img} alt={p.name} fill style={{ objectFit: 'cover' }} />
                        <div className={styles.productBadges}>
                          <span className={`${styles.tierBadge} ${tc.cls}`}>{tc.text} — {tc.sub}</span>
                          <span className={styles.verifiedBadge}>Verified</span>
                        </div>
                      </div>
                      <div className={styles.productBody}>
                        <div className={styles.productId}>{p.id}</div>
                        <div className={styles.productName}>{p.name}</div>
                        <div className={styles.productSupplier}>{p.supplier}</div>
                        <div className={styles.chipRow}>
                          {p.chips.map((c, ci) => (
                            <span className={styles.nf5Chip} key={ci}>{c}</span>
                          ))}
                        </div>
                        <div className={styles.productMeta}>
                          <span><strong style={{ color: `var(--${p.meta.t_flow})` }}>Flow:</strong> {p.meta.flow}</span>
                          <span><strong style={{ color: `var(--${p.meta.t_risk})` }}>Risk:</strong> {p.meta.risk}</span>
                          <span><strong style={{ color: 'var(--t1)' }}>KH:</strong> {p.meta.kh}</span>
                        </div>
                        <div className={styles.productFooter}>
                          <div className={styles.productPrice}>{p.price} <span>/unit</span></div>
                          <button className={styles.addBtn}>+ Add</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={styles.noResults}>
                <div className={styles.noResultsIcon}>
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="20" stroke="#86efac" strokeWidth="2" />
                    <path d="M16 24C16 19 20 15 26 16C26 21 22 26 16 24Z" fill="#bbf7d0" />
                    <path d="M17 25C20 20 24 17 26 16" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className={styles.noResultsTitle}>No products match that filter</div>
                <div className={styles.noResultsSub}>Try a different material or use case</div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
