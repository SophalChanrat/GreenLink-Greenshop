import styles from './Footer.module.css';

type Page = 'home' | 'shop' | 'community' | 'dashboard' | 'about';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.brandLogo}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="url(#fLogoGrad)" />
                <path d="M9 21C9 15 15 10 22 11C22 17 16 23 9 21Z" fill="white" fillOpacity="0.92" />
                <path d="M10 22C14 16 20 13 22 11" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                <defs>
                  <linearGradient id="fLogoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#16a34a" />
                    <stop offset="1" stopColor="#0d9488" />
                  </linearGradient>
                </defs>
              </svg>
              <span className={styles.brandName}>GreenLink</span>
            </div>
            <p className={styles.brandDesc}>
              Cambodia&apos;s first verified eco-packaging marketplace. Infrastructure-aware. Honest about impact. Built for real circularity.
            </p>
            <div className={styles.brandChips}>
              <span className="chip chip-green">KH Phnom Penh</span>
              <span className="chip chip-teal">NF5 Certified</span>
            </div>
          </div>

          {/* Platform */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Platform</div>
            <div className={styles.colLinks}>
              <button onClick={() => onNavigate('shop')}>Green Shop</button>
              <button onClick={() => onNavigate('community')}>GreenLink Community</button>
              <button onClick={() => onNavigate('dashboard')}>Partner Dashboard</button>
              <button>NF5 Framework</button>
            </div>
          </div>

          {/* Company */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Company</div>
            <div className={styles.colLinks}>
              <button onClick={() => onNavigate('about')}>About Us</button>
              <button>Our Mission</button>
              <button>Partner With Us</button>
              <button>Supplier Verification</button>
            </div>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Contact</div>
            <div className={styles.colLinks}>
              <button>hello@greenlink.kh</button>
              <button>Phnom Penh, Cambodia</button>
              <button>Supplier Inquiry</button>
              <button>Press & Media</button>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 GreenLink. All rights reserved.</span>
          <span>Built for Cambodia&apos;s waste reality. Not greenwashing.</span>
        </div>
      </div>
    </footer>
  );
}
