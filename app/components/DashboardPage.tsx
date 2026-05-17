'use client';
import { useState } from 'react';
import styles from './DashboardPage.module.css';

const PARTNER_DATA: Record<string, { units: string; plastic: string; co2: string; tier1: string }> = {
  greenCup:  { units: '4,200', plastic: '580kg', co2: '1.7t',  tier1: '81%' },
  phnomSips: { units: '2,800', plastic: '420kg', co2: '1.3t',  tier1: '64%' },
  rooftop:   { units: '1,900', plastic: '240kg', co2: '720kg', tier1: '74%' },
  all:       { units: '8,900', plastic: '1.24t', co2: '3.7t',  tier1: '74%' },
};

const ORDERS = [
  { id: '#GL-2026-0341', product: 'Bagasse Round Bowl 750ml', matCls: 'badge-t1', mat: 'Bagasse',    tierCls: styles.tier1Tag, tier: 'T1', qty: '500 units', plastic: '5.0 kg',  co2: '15.0 kg',  statusCls: styles.statusDelivered, status: 'Delivered' },
  { id: '#GL-2026-0338', product: 'Palm Leaf Plate 10"',       matCls: 'badge-t1', mat: 'Palm leaf',  tierCls: styles.tier1Tag, tier: 'T1', qty: '300 units', plastic: '6.6 kg',  co2: '19.8 kg',  statusCls: styles.statusDelivered, status: 'Delivered' },
  { id: '#GL-2026-0335', product: 'Bamboo Fiber Cup 12oz',     matCls: 'badge-t1', mat: 'Bamboo',    tierCls: styles.tier1Tag, tier: 'T1', qty: '800 units', plastic: '8.0 kg',  co2: '24.0 kg',  statusCls: styles.statusTransit,   status: 'In Transit' },
  { id: '#GL-2026-0330', product: 'PET Clear Cup 16oz',        matCls: 'badge-teal',mat: 'PET',      tierCls: styles.tier2Tag, tier: 'T2', qty: '200 units', plastic: '2.0 kg',  co2: '4.0 kg',   statusCls: styles.statusDelivered, status: 'Delivered' },
];

const IMPACT_BARS = [
  { name: 'Bagasse Bowls',    value: '320kg avoided', pct: 82, color: 'linear-gradient(90deg,#86efac,#22c55e)' },
  { name: 'Palm Leaf Plates', value: '145kg avoided', pct: 62, color: 'linear-gradient(90deg,#4ade80,#22c55e)' },
  { name: 'Bamboo Cups',      value: '90kg avoided',  pct: 46, color: 'linear-gradient(90deg,#86efac,#4ade80)' },
  { name: 'Molded Pulp',      value: '68kg avoided',  pct: 34, color: 'linear-gradient(90deg,#0d9488,#14b8a6)' },
  { name: 'Aluminum Cans',    value: '42kg avoided',  pct: 22, color: 'linear-gradient(90deg,#0e7490,#0891b2)' },
];

const MONTHS = [
  { lbl: 'OCT', h: 40,  color: 'linear-gradient(180deg,#86efac,#4ade80)' },
  { lbl: 'NOV', h: 55,  color: 'linear-gradient(180deg,#4ade80,#22c55e)' },
  { lbl: 'DEC', h: 65,  color: 'linear-gradient(180deg,#22c55e,#16a34a)' },
  { lbl: 'JAN', h: 72,  color: 'linear-gradient(180deg,#16a34a,#15803d)' },
  { lbl: 'FEB', h: 80,  color: 'linear-gradient(180deg,#15803d,#166534)' },
  { lbl: 'MAR', h: 100, color: 'linear-gradient(180deg,#0d9488,#0f766e)' },
];

type PartnerKey = 'greenCup' | 'phnomSips' | 'rooftop' | 'all';

export default function DashboardPage() {
  const [activePartner, setActivePartner] = useState<PartnerKey>('greenCup');
  const data = PARTNER_DATA[activePartner];

  const kpis = [
    { id: 'units',   val: data.units,   lbl: 'Total Units Ordered',  trend: '↑ +12% vs last month' },
    { id: 'plastic', val: data.plastic, lbl: 'Plastic Avoided',      trend: '↑ +8% vs last month' },
    { id: 'co2',     val: data.co2,     lbl: 'CO₂ Avoided (est.)',   trend: 'Based on Tier 1 mix' },
    { id: 'tier1',   val: data.tier1,   lbl: 'Tier 1 Product Ratio', trend: 'Badge Eligible' },
  ];

  const partners = [
    { key: 'greenCup' as PartnerKey, label: 'The Green Cup' },
    { key: 'phnomSips' as PartnerKey, label: 'Phnom Sips' },
    { key: 'rooftop' as PartnerKey, label: 'Rooftop Brews' },
    { key: 'all' as PartnerKey, label: 'All Partners' },
  ];

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <div className="section-eyebrow">Partner Impact Dashboard</div>
          <h1 className="section-title">Real-time <em>ESG reporting</em></h1>
          <p className="section-sub">
            Verified eco-packaging impact across Cambodia&apos;s waste system. Export-ready for sustainability reports.
          </p>

          <div className={styles.partnerSelector}>
            {partners.map(p => (
              <button
                key={p.key}
                className={`${styles.partnerTab} ${activePartner === p.key ? styles.partnerTabActive : ''}`}
                onClick={() => setActivePartner(p.key)}
              >{p.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.main}>
          {/* KPIs */}
          <div className={styles.kpis}>
            {kpis.map((k, i) => (
              <div className={styles.kpiCard} key={i}>
                <div className={styles.kpiVal}>{k.val}</div>
                <div className={styles.kpiLabel}>{k.lbl}</div>
                <div className={styles.kpiTrend}>{k.trend}</div>
              </div>
            ))}
          </div>

          {/* Two-col */}
          <div className={styles.twoCol}>
            {/* Impact Bars */}
            <div className={styles.dashCard}>
              <div className={styles.cardTitle}>
                Impact by Product Category
                <span className={styles.cardSub}>Mar 2026</span>
              </div>
              <div className={styles.impactBars}>
                {IMPACT_BARS.map((b, i) => (
                  <div className={styles.barRow} key={i}>
                    <div className={styles.barMeta}>
                      <span className={styles.barName}>{b.name}</span>
                      <span className={styles.barValue}>{b.value}</span>
                    </div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ width: `${b.pct}%`, background: b.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Donut + Monthly */}
            <div className={styles.dashCard}>
              <div className={styles.cardTitle}>Product Tier Mix</div>
              <div className={styles.donutWrap}>
                <svg width="150" height="150" viewBox="0 0 150 150">
                  <circle cx="75" cy="75" r="58" fill="none" stroke="#22c55e" strokeWidth="24"
                    strokeDasharray="297 67" strokeDashoffset="0" transform="rotate(-90 75 75)" />
                  <circle cx="75" cy="75" r="58" fill="none" stroke="#ca8a04" strokeWidth="24"
                    strokeDasharray="67 297" strokeDashoffset="-297" transform="rotate(-90 75 75)" />
                  <text x="75" y="71" textAnchor="middle" fontFamily="Playfair Display" fontSize="24" fontWeight="700" fill="#0f2a1a">81%</text>
                  <text x="75" y="86" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="9" fill="#6b9e7a" letterSpacing="0.5">TIER 1</text>
                </svg>
                <div className={styles.tierLegend}>
                  {[
                    { color: '#22c55e', label: 'Tier 1 — Compostable', val: '81%', vc: '#16a34a' },
                    { color: '#ca8a04', label: 'Tier 2 — Recyclable',  val: '19%', vc: '#ca8a04' },
                    { color: '#dc2626', label: 'Tier 3 — Avoided',     val: '0%',  vc: '#dc2626' },
                  ].map((t, i) => (
                    <div className={styles.legendItem} key={i}>
                      <div className={styles.legendDot} style={{ background: t.color }} />
                      <span>{t.label}</span>
                      <strong style={{ marginLeft: 'auto', color: t.vc }}>{t.val}</strong>
                    </div>
                  ))}
                  <div className={styles.badgeStatus}>Badge Status: Eligible — 80%+ Tier 1 achieved</div>
                </div>
              </div>

              <div className={styles.monthlyChart}>
                <div className={styles.monthlyTitle}>Monthly Order Volume</div>
                <div className={styles.barChart}>
                  {MONTHS.map((m, i) => (
                    <div key={i} className={styles.monthBar} style={{ height: `${m.h}%`, background: m.color }} />
                  ))}
                </div>
                <div className={styles.monthLabels}>
                  {MONTHS.map((m, i) => <div key={i} className={styles.monthLabel}>{m.lbl}</div>)}
                </div>
              </div>
            </div>
          </div>

          {/* Order Table */}
          <div className={`${styles.dashCard} ${styles.tableWrap}`}>
            <div className={styles.cardTitle}>Recent Orders</div>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Order ID</th><th>Product</th><th>Material</th><th>Tier</th>
                    <th>Qty</th><th>Plastic Avoided</th><th>CO₂ Saved</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ORDERS.map((o, i) => (
                    <tr key={i}>
                      <td><span className={styles.orderId}>{o.id}</span></td>
                      <td>{o.product}</td>
                      <td><span className={`badge ${o.matCls}`}>{o.mat}</span></td>
                      <td><span className={`${styles.tierTag} ${o.tierCls}`}>{o.tier}</span></td>
                      <td>{o.qty}</td>
                      <td style={{ color: 'var(--g6)', fontWeight: 600 }}>{o.plastic}</td>
                      <td style={{ color: 'var(--teal)', fontWeight: 600 }}>{o.co2}</td>
                      <td><span className={`${styles.orderStatus} ${o.statusCls}`}>{o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cert + Waste Flow */}
          <div className={styles.twoCol}>
            {/* Certificate */}
            <div className={styles.certWidget}>
              <div className={styles.certSeal}>
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="30" fill="url(#certGrad)" />
                  <path d="M32 18l3.3 10h10.5L37.5 34.8l3.3 10L32 39l-8.8 5.8 3.3-10L18.2 28h10.5L32 18z" fill="white" />
                  <defs>
                    <linearGradient id="certGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#16a34a" /><stop offset="1" stopColor="#0d9488" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className={styles.certTitle}>GreenLink Verified</div>
              <div className={styles.certPartner}>The Green Cup</div>
              <div className={styles.certSub}>Verified eco-packaging business · Phnom Penh · March 2026</div>
              <div className={styles.certBadgeRow}>
                {['Tier 1: 81%','580kg Avoided','1.7t CO₂ Saved','6 Months'].map((b, i) => (
                  <span key={i} className={styles.certBadge}>{b}</span>
                ))}
              </div>
              <button className={styles.certBtn}>Download Certificate →</button>
            </div>

            {/* Waste Flow */}
            <div className={styles.dashCard}>
              <div className={styles.cardTitle}>Cambodia Waste Flow Reality</div>
              <div className={styles.wasteFlow}>
                {[
                  { label: 'Your packaging → Compost',  pct: 72, display: '72%', vc: 'var(--g6)',  bc: 'linear-gradient(90deg,var(--g5),var(--g6))' },
                  { label: 'PET → Informal recycling',  pct: 55, display: '55%', vc: 'var(--t2)',  bc: 'linear-gradient(90deg,#fbbf24,#d97706)' },
                  { label: 'Landfill (avoided by you)', pct: 22, display: '-78%',vc: 'var(--t3)',  bc: 'linear-gradient(90deg,#f87171,#ef4444)' },
                ].map((w, i) => (
                  <div className={styles.wasteRow} key={i}>
                    <div className={styles.wasteBarWrap}>
                      <div className={styles.wasteLabelRow}>
                        <span>{w.label}</span>
                        <strong style={{ color: w.vc }}>{w.display}</strong>
                      </div>
                      <div className={styles.barTrack}>
                        <div className={styles.barFill} style={{ width: `${w.pct}%`, background: w.bc }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.wasteInsight}>
                <strong style={{ color: 'var(--g7)' }}>Insight:</strong>{' '}
                Your packaging choices prevent an estimated{' '}
                <strong>78% landfill rate</strong> compared to conventional plastic alternatives in Cambodia.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
