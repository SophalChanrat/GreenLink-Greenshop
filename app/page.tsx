'use client';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ShopPage from './components/ShopPage';
import CommunityPage from './components/CommunityPage';
import AboutPage from './components/AboutPage';

export type Page = 'home' | 'shop' | 'community' | 'about';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');

  const navigate = (page: Page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar activePage={activePage} onNavigate={navigate} />
      <main>
        {activePage === 'home'      && <HomePage onNavigate={navigate} />}
        {activePage === 'shop'      && <ShopPage />}
        {activePage === 'community' && <CommunityPage onNavigate={navigate} />}
        {activePage === 'about'     && <AboutPage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </>
  );
}
