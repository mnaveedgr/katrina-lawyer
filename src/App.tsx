/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutView } from './components/AboutView';
import { BlogView } from './components/BlogView';
import { ContactView } from './components/ContactView';
import { FinancingModal } from './components/FinancingModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { PageId } from './data/firmData';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [financingOpen, setFinancingOpen] = useState(false);

  const handleNavigate = (page: PageId, service?: string) => {
    if (service !== undefined) {
      setPreselectedService(service);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0D131D]">
      <Header activePage={activePage} onNavigate={(page) => handleNavigate(page)} />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenFinancing={() => setFinancingOpen(true)}
          />
        )}
        {activePage === 'about' && (
          <AboutView
            onNavigate={handleNavigate}
            onOpenFinancing={() => setFinancingOpen(true)}
          />
        )}
        {activePage === 'services' && <ServicesView onNavigate={handleNavigate} />}
        {activePage === 'blog' && <BlogView onNavigate={handleNavigate} />}
        {activePage === 'contact' && <ContactView preselectedService={preselectedService} />}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />

      <FinancingModal
        isOpen={financingOpen}
        onClose={() => setFinancingOpen(false)}
        onNavigateContact={handleNavigate}
      />
    </div>
  );
}
