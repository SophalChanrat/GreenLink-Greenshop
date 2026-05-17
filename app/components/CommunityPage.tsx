'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from './CommunityPage.module.css';

const DISTRICTS = [
  { count: 18, name: 'Daun Penh',    khmer: 'ដូនពេញ · Central District',     plastic: '380kg', badges: 12, hue: '142' },
  { count: 14, name: 'Chamkar Mon',  khmer: 'ចំការមន · BKK1 Area',            plastic: '290kg', badges: 9,  hue: '162' },
  { count: 11, name: 'Toul Kork',    khmer: 'ទួលគោក · North District',        plastic: '220kg', badges: 8,  hue: '152' },
  { count:  9, name: 'Sen Sok',      khmer: 'សែនសុខ · North-West District',   plastic: '160kg', badges: 7,  hue: '170' },
  { count:  8, name: 'Mean Chey',    khmer: 'មានជ័យ · South District',         plastic: '140kg', badges: 5,  hue: '185' },
  { count:  6, name: 'Por Sen Chey', khmer: 'ពោធ៍សែនជ័យ · West District',   plastic: '95kg',  badges: 4,  hue: '145' },
];

const MEMBERS = [
  { img: '/cafe.png',     name: 'The Green Cup',    type: 'Café · Daun Penh District',  badges: ['badge-verified','badge-t1'], badgeLabels: ['GreenLink Verified','Tier 1 Only'], plastic: '580kg', co2: '1.7t' },
  { img: '/cafe.png',     name: 'Phnom Sips',       type: 'Café & Drinks · Chamkar Mon', badges: ['badge-verified','badge-t2'], badgeLabels: ['GreenLink Verified','Tier 1 + 2'], plastic: '420kg', co2: '1.3t' },
  { img: '/cafe.png',     name: 'Rooftop Brews',    type: 'Restaurant · Toul Kork',     badges: ['badge-verified','badge-t1'], badgeLabels: ['GreenLink Verified','Tier 1 Only'], plastic: '240kg', co2: '720kg' },
  { img: '/products.png', name: 'Khmer Bowl Co.',   type: 'Food Stall · Mean Chey',     badges: ['badge-new','badge-t1'],      badgeLabels: ['New Member','Tier 1 Only'],         plastic: '110kg', co2: '330kg' },
  { img: '/cafe.png',     name: 'Bamboo Bites',     type: 'Restaurant · Sen Sok',       badges: ['badge-verified','badge-t1'], badgeLabels: ['GreenLink Verified','Tier 1 Only'], plastic: '195kg', co2: '585kg' },
  { img: '/products.png', name: 'Eco Boulangerie',  type: 'Bakery & Café · Por Sen Chey',badges: ['badge-new','badge-t2'],     badgeLabels: ['New Member','Tier 1 + 2'],          plastic: '78kg',  co2: '234kg' },
];

type FilterTab = 'all' | 'badge' | 'cafe' | 'restaurant' | 'shop';

export default function CommunityPage({ onNavigate }: { onNavigate: (p: 'dashboard') => void }) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filteredMembers = MEMBERS.filter(m => {
    if (activeTab === 'all') return true;
    if (activeTab === 'badge') return m.badges.includes('badge-verified');
    if (activeTab === 'cafe') return m.type.toLowerCase().includes('café') || m.type.toLowerCase().includes('cafe');
    if (activeTab === 'restaurant') return m.type.toLowerCase().includes('restaurant');
    if (activeTab === 'shop') return m.type.toLowerCase().includes('shop');
    return true;
  });

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <div className="section-eyebrow">GreenLink Community</div>
          <h1 className="section-title">Green businesses across<br /><em>Phnom Penh</em></h1>
          <p className="section-sub">
            Cafés and restaurants verified for eco-friendly packaging use. Earn your GreenLink badge by meeting purchasing thresholds.
          </p>
          <div className={styles.communityChips}>
            <span className="chip chip-green">84 Verified Members</span>
            <span className="chip chip-teal">52 Badge Holders</span>
            <span className="chip chip-green">12 Districts Active</span>
            <span className="chip chip-teal">1.2t Plastic Avoided / Month</span>
          </div>
        </div>
      </div>

      {/* District Grid */}
      <div className="section">
        <div className="container">
          <div className="section-eyebrow">By District</div>
          <h2 className="section-title" style={{ marginBottom: 36 }}>Phnom Penh <em>districts</em></h2>
          <div className={styles.districtGrid}>
            {DISTRICTS.map((d, i) => (
              <div className={styles.districtCard} key={i}>
                <div
                  className={styles.districtMap}
                  style={{ background: `linear-gradient(135deg, hsl(${d.hue},72%,88%), hsl(${d.hue},65%,78%))` }}
                >
                  <Image src="/district.png" alt={d.name} fill style={{ objectFit: 'cover', opacity: 0.35 }} />
                  <div className={styles.districtCount}>{d.count} members</div>
                </div>
                <div className={styles.districtBody}>
                  <div className={styles.districtName}>{d.name}</div>
                  <div className={styles.districtKhmer}>{d.khmer}</div>
                  <div className={styles.districtStats}>
                    <div className={styles.dStat}><strong>{d.plastic}</strong> Plastic avoided</div>
                    <div className={styles.dStat}><strong>{d.badges}</strong> Badge holders</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Member Directory */}
      <div className="section section-alt">
        <div className="container">
          <div className={styles.memberListHeader}>
            <div>
              <div className="section-eyebrow">Member Directory</div>
              <h2 className="section-title">Verified <em>businesses</em></h2>
            </div>
            <div className={styles.filterRow}>
              {[
                { v: 'all', l: 'All' },
                { v: 'badge', l: 'Badge Holders' },
                { v: 'cafe', l: 'Cafés' },
                { v: 'restaurant', l: 'Restaurants' },
              ].map(btn => (
                <button
                  key={btn.v}
                  className={`sort-btn ${activeTab === btn.v ? 'active' : ''}`}
                  onClick={() => setActiveTab(btn.v as FilterTab)}
                >{btn.l}</button>
              ))}
            </div>
          </div>

          <div className={styles.membersGrid}>
            {filteredMembers.map((m, i) => (
              <div className={styles.memberCard} key={i}>
                <div className={styles.memberAvatar}>
                  <Image src={m.img} alt={m.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.memberInfo}>
                  <div className={styles.memberName}>{m.name}</div>
                  <div className={styles.memberType}>{m.type}</div>
                  <div className={styles.memberBadges}>
                    {m.badges.map((b, bi) => (
                      <span key={bi} className={`badge ${b}`}>{m.badgeLabels[bi]}</span>
                    ))}
                  </div>
                  <div className={styles.memberImpact}>
                    <span><strong>{m.plastic}</strong> plastic avoided</span>
                    <span><strong>{m.co2}</strong> CO₂ saved</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Badge CTA */}
          <div className={styles.badgeCta}>
            <div className={styles.badgeCtaIcon}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="22" fill="url(#badgeGrad)" />
                <path d="M24 14l2.5 7.5H34l-6.5 4.5 2.5 7.5L24 29l-6 4.5 2.5-7.5L14 21.5h7.5L24 14z" fill="white" />
                <defs>
                  <linearGradient id="badgeGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#16a34a" />
                    <stop offset="1" stopColor="#0d9488" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className={styles.badgeCtaContent}>
              <div className={styles.badgeCtaTitle}>Earn the <em>GreenLink Verified</em> badge</div>
              <p className={styles.badgeCtaDesc}>
                Join our verified community by meeting packaging thresholds: 80%+ Tier 1 products, 3 months consecutive purchasing, and impact reporting enabled on your dashboard.
              </p>
              <div className={styles.badgeCtaChips}>
                <span className="chip chip-green">80%+ Tier 1 Products</span>
                <span className="chip chip-teal">Impact Reporting Active</span>
                <span className="chip chip-green">3 Months Consecutive</span>
              </div>
            </div>
            <button className="btn-primary" onClick={() => onNavigate('dashboard')}>
              View My Dashboard →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
