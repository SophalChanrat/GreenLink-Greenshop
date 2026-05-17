'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

type Page = 'home' | 'shop' | 'community' | 'dashboard' | 'about';

interface NavbarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links: { id: Page; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Green Shop' },
    { id: 'community', label: 'Community' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'about', label: 'About' },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <button className={styles.logo} onClick={() => handleNav('home')}>
          <div className={styles.logoMark}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="url(#logoGrad)" />
              <path d="M8 18C8 13 13 9 19 10C19 15 14 20 8 18Z" fill="white" fillOpacity="0.9" />
              <path d="M9 19C12 14 17 11 19 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#16a34a" />
                  <stop offset="1" stopColor="#0d9488" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className={styles.logoText}>GreenLink</span>
        </button>

        {/* Desktop Nav */}
        <ul className={styles.links}>
          {links.map(link => (
            <li key={link.id}>
              <button
                className={`${styles.navLink} ${activePage === link.id ? styles.active : ''}`}
                onClick={() => handleNav(link.id)}
              >
                {link.label}
                {activePage === link.id && <span className={styles.activeDot} />}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className={styles.cta} onClick={() => handleNav('shop')}>
          Shop Now
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Mobile Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${mobileOpen ? styles.bar1Open : ''}`} />
          <span className={`${styles.bar} ${mobileOpen ? styles.bar2Open : ''}`} />
          <span className={`${styles.bar} ${mobileOpen ? styles.bar3Open : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {links.map(link => (
            <button
              key={link.id}
              className={`${styles.mobileLink} ${activePage === link.id ? styles.mobileLinkActive : ''}`}
              onClick={() => handleNav(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button className={`${styles.cta} ${styles.mobileCta}`} onClick={() => handleNav('shop')}>
            Shop Now →
          </button>
        </div>
      )}
    </nav>
  );
}
