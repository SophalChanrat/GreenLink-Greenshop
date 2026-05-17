import Image from 'next/image';
import styles from './HomePage.module.css';

type Page = 'home' | 'shop' | 'community' | 'dashboard' | 'about';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const NF5_ITEMS = [
  { letter: 'N', label: 'Nature',    heading: 'What is it made of?',  desc: 'Composition, origin & chemistry — not marketing claims' },
  { letter: 'F', label: 'Function',  heading: 'What is it used for?', desc: 'Performance matched to use case: hot, cold, oily, liquid' },
  { letter: 'F', label: 'Flow',      heading: 'Where does it go?',    desc: 'Infrastructure-aware: compost, recycle, or landfill reality' },
  { letter: 'F', label: 'Failure',   heading: 'Where does it break?', desc: 'Risk modes exposed: mold, contamination, microplastics' },
  { letter: 'F', label: 'Footprint', heading: 'What is the impact?',  desc: 'Carbon, pollution persistence, resource renewability' },
];

const SOLUTIONS = [
  {
    num: '01',
    title: 'Verified Eco-Packaging Marketplace',
    desc: 'Only suppliers meeting GreenLink verification tiers. Every product scored across Nature, Function, Flow, Failure & Footprint using the NF5 framework.',
    link: 'Explore Shop',
    page: 'shop' as Page,
  },
  {
    num: '02',
    title: 'Material Intelligence Engine',
    desc: 'Every product linked to real end-of-life outcomes. See intended flow vs. actual Cambodia disposal reality. No greenwashing — only infrastructure-aware classification.',
    link: 'View NF5 Framework',
    page: null,
  },
  {
    num: '03',
    title: 'Impact Transparency Dashboard',
    desc: 'Businesses see real plastic avoided and CO₂ impact. ESG-ready reporting for café partners, restaurants, and corporate buyers. Export for sustainability reports.',
    link: 'View Dashboard',
    page: 'dashboard' as Page,
  },
  {
    num: '04',
    title: 'GreenLink Verified Badge',
    desc: 'Credible sustainability recognition. Businesses earn their badge by meeting verified purchasing thresholds. Displayed in the Green Community map by district.',
    link: 'Explore Community',
    page: 'community' as Page,
  },
];

const STATS = [
  { val: '247',  lbl: 'NF5-verified products' },
  { val: '84',   lbl: 'Verified businesses' },
  { val: '4.2t', lbl: 'Plastic avoided / month' },
  { val: '0',    lbl: 'Tier 3 products listed' },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className="section-eyebrow">Cambodia&apos;s First Verified Eco-Packaging Platform</div>
          <h1 className={styles.heroTitle}>
            Packaging that&apos;s<br />
            <em>actually</em> good<br />
            for Cambodia
          </h1>
          <p className={styles.heroSub}>
            GreenLink verifies eco-packaging materials and measures their real environmental
            impact within Cambodia&apos;s waste system — not just marketing claims.
          </p>
          <div className={styles.heroActions}>
            <button className="btn-primary" onClick={() => onNavigate('shop')}>
              Explore Green Shop →
            </button>
            <button className="btn-outline" onClick={() => onNavigate('community')}>
              View Community
            </button>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImgWrap}>
            <Image
              src="/hero.png"
              alt="Eco-friendly packaging products"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className={styles.heroImgOverlay} />
          </div>
          <div className={styles.heroCards}>
            {[
              { title: 'Verified Products', val: '247', lbl: 'NF5 Classified' },
              { title: 'Green Businesses',  val: '84',  lbl: 'Phnom Penh' },
              { title: 'Plastic Avoided',   val: '4.2t',lbl: 'This month' },
              { title: 'CO₂ Impact',        val: '12t', lbl: 'Avoided (est.)' },
            ].map((c, i) => (
              <div className={styles.heroCard} key={i}>
                <div className={styles.heroCardVal}>{c.val}</div>
                <div className={styles.heroCardTitle}>{c.title}</div>
                <div className={styles.heroCardLbl}>{c.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="section">
        <div className="container">
          <div className="section-eyebrow">Our Platform</div>
          <h2 className="section-title">Four solutions.<br /><em>One mission.</em></h2>
          <p className="section-sub">
            Real circularity tracking built for Cambodia&apos;s infrastructure reality — not theoretical eco-claims.
          </p>
          <div className={styles.solutionsGrid}>
            {SOLUTIONS.map((s, i) => (
              <div
                className={`${styles.solCard} ${s.page ? styles.solCardClickable : ''}`}
                key={i}
                onClick={s.page ? () => onNavigate(s.page!) : undefined}
              >
                <div className={styles.solNum}>{s.num}</div>
                <div className={styles.solTitle}>{s.title}</div>
                <div className={styles.solDesc}>{s.desc}</div>
                <button
                  className={styles.solLink}
                  onClick={s.page ? (e) => { e.stopPropagation(); onNavigate(s.page!); } : undefined}
                >
                  {s.link} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="stats-strip">
        {STATS.map((s, i) => (
          <div className="strip-stat" key={i}>
            <div className="strip-val">{s.val}</div>
            <div className="strip-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* NF5 */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-eyebrow">How It Works</div>
          <h2 className="section-title">The <em>NF5</em> standard</h2>
          <p className="section-sub">
            Every product on GreenLink is classified through five material intelligence lenses before it reaches the marketplace.
          </p>
          <div className={styles.nf5Grid}>
            {NF5_ITEMS.map((n, i) => (
              <div className={styles.nf5Card} key={i}>
                <div className={styles.nf5Letter}>{n.letter}</div>
                <div className={styles.nf5Label}>{n.label}</div>
                <div className={styles.nf5Heading}>{n.heading}</div>
                <div className={styles.nf5Desc}>{n.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED IMAGE STRIP */}
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.featuredGrid}>
            <div className={styles.featuredText}>
              <div className="section-eyebrow">Why GreenLink</div>
              <h2 className="section-title">Real products.<br /><em>Real impact.</em></h2>
              <p className="section-sub">
                Every item in our marketplace has been physically verified and classified. We work directly
                with suppliers in Cambodia to ensure authenticity and environmental accuracy.
              </p>
              <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button className="btn-primary" onClick={() => onNavigate('shop')}>Browse Products →</button>
                <button className="btn-outline" onClick={() => onNavigate('about')}>Learn More</button>
              </div>
            </div>
            <div className={styles.featuredImgWrap}>
              <Image
                src="/products.png"
                alt="Eco-friendly packaging product range"
                fill
                style={{ objectFit: 'cover', borderRadius: '20px' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
