import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ManifestoStrip } from './components/ManifestoStrip';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAuthorSection } from './components/ProcessAuthorSection';
import { ProjectBuilderSection } from './components/ProjectBuilderSection';
import { FaqFooterSection } from './components/FaqFooterSection';
import type { ServiceId } from './data/siteContent';

export function App() {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['site']);

  function handleToggleService(id: ServiceId) {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleSelectFromServiceCard(id: ServiceId) {
    setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar />
      <main id="conteudo-principal">
        <Hero />
        <ManifestoStrip />
        <ServicesSection onSelectService={handleSelectFromServiceCard} />
        <PortfolioSection />
        <ProcessAuthorSection />
        <ProjectBuilderSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
        />
        <FaqFooterSection />
      </main>
    </div>
  );
}

export default App;
