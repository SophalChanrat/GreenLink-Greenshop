import Image from 'next/image';
import styles from './AboutPage.module.css';

type Page = 'home' | 'shop' | 'community' | 'dashboard' | 'about';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

const MISSION_CARDS = [
  { icon: 'flask', title: 'Material Intelligence',  desc: 'Every product classified through the NF5 framework — Nature, Function, Flow, Failure, Footprint. Real science, not marketing language.' },
  { icon: 'flag',  title: 'Cambodia-First',         desc: "We classify materials based on Cambodia's actual waste infrastructure — not European standards that don't apply here. PLA isn't eco here. We say that clearly." },
  { icon: 'chart', title: 'Transparent Impact',     desc: 'Every café partner sees real data: plastic avoided, CO₂ impact, product tier ratios. No vague claims — only numbers you can trust and report.' },
  { icon: 'hand',  title: 'Community Driven',       desc: 'GreenLink Verified badges recognize businesses making genuine sustainable choices. The community map shows who\'s leading by district across Phnom Penh.' },
  { icon: 'leaf',  title: 'Supplier Accountability',desc: 'Suppliers must pass GreenLink verification before listing. Tier 3 products (PLA with no composting facility) are never listed. Standards matter.' },
  { icon: 'globe', title: 'Systems Thinking',       desc: "We connect material + infrastructure + behavior. That's how you move from 'eco packaging seller' to genuine waste intelligence platform." },
];

const ICON_SVGS: Record<string, React.ReactNode> = {
  flask: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 3h6M9 3v7l-4 8a1 1 0 00.89 1.45h12.22A1 1 0 0019 17l-4-7V3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9.5" cy="14.5" r="1" fill="currentColor"/><circle cx="13" cy="16" r="1" fill="currentColor"/></svg>,
  flag:  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1v21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chart: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M7 16l4-5 4 3 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  hand:  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 9V7a2 2 0 00-4 0v2M13 9V5a2 2 0 00-4 0v4M9 9v1a2 2 0 00-4 0V14a7 7 0 007 7h2a7 7 0 003-13.33V9a2 2 0 00-4 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  leaf:  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 21C5 21 7 12 12 9C17 6 21 5 21 5C21 5 21 9 18 13C15 17 10 19 5 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 21L10 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  globe: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/><path d="M3 12h18M12 3c-3 3-3 12 0 18M12 3c3 3 3 12 0 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
};

const ABOUT_STATS = [
  { val: 'NF5',  lbl: 'Classification Standard' },
  { val: '0',    lbl: 'Tier 3 Products Listed' },
  { val: '4.2t', lbl: 'Plastic Avoided/Month' },
  { val: '12',   lbl: 'Districts in Phnom Penh' },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.heroWrap}>
        <div className={styles.heroImgContainer}>
          <Image src="/about-team.png" alt="GreenLink team in Cambodia" fill style={{ objectFit: 'cover' }} />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroContent}>
          <div className="container">
            <div className="section-eyebrow" style={{ color: 'var(--g4)' }}>About GreenLink</div>
            <h1 className={styles.heroTitle}>
              Packaging that&apos;s <em style={{ color: 'var(--g4)' }}>honest</em><br />
              about its footprint
            </h1>
            <p className={styles.heroSub}>
              We&apos;re not a greenwashing platform. GreenLink builds material intelligence for
              Cambodia&apos;s actual waste infrastructure — because good intentions aren&apos;t enough.
            </p>
            <div className={styles.heroActions}>
              <button className="btn-primary" onClick={() => onNavigate('shop')}>Explore the Shop →</button>
              <button className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff' }} onClick={() => onNavigate('community')}>Join the Community</button>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Cards */}
      <section className="section">
        <div className="container">
          <div className="section-eyebrow">Our Principles</div>
          <h2 className="section-title">What we stand <em>for</em></h2>
          <div className={styles.missionGrid}>
            {MISSION_CARDS.map((m, i) => (
              <div className={styles.missionCard} key={i}>
                <div className={styles.missionIcon}>
                  {ICON_SVGS[m.icon]}
                </div>
                <div className={styles.missionTitle}>{m.title}</div>
                <div className={styles.missionDesc}>{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <div className="stats-strip">
        {ABOUT_STATS.map((s, i) => (
          <div className="strip-stat" key={i}>
            <div className="strip-val">{s.val}</div>
            <div className="strip-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Team section */}
      <section className="section section-alt">
        <div className="container">
          <div className={styles.teamGrid}>
            <div className={styles.teamText}>
              <div className="section-eyebrow">Our Story</div>
              <h2 className="section-title">Built in <em>Cambodia</em>,<br />for Cambodia</h2>
              <p className="section-sub" style={{ marginBottom: 24 }}>
                GreenLink was born from a simple frustration: &quot;eco-friendly&quot; products being sold
                in Phnom Penh that would take 500 years to break down in Cambodia&apos;s actual landfills.
              </p>
              <p className="section-sub">
                We built the NF5 framework to provide honest, infrastructure-aware classification.
                Not European composting standards. Not theoretical carbon math. Real answers for
                Cambodia&apos;s waste reality.
              </p>
            </div>
            <div className={styles.teamImgWrap}>
              <Image src="/about-team.png" alt="GreenLink team" fill style={{ objectFit: 'cover', borderRadius: '20px' }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
