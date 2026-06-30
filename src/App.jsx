import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductIntro } from './components/ProductIntro';
import { StyleSection } from './components/StyleSection';
import { ElementMixSection } from './components/ElementMixSection';
import { ProcessSection } from './components/ProcessSection';
import { CommunitySection } from './components/CommunitySection';
import { ShowcaseSection } from './components/ShowcaseSection';
import CaseStudySection from './components/CaseStudySection';
import { CTASection } from './components/CTASection';
import { useRevealMotion } from './hooks/useRevealMotion';

export default function App() {
  useRevealMotion();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductIntro />
        <StyleSection />
        <ElementMixSection />
        <ProcessSection />
        <CommunitySection />
        <ShowcaseSection />
        <CaseStudySection />
        <CTASection />
      </main>
    </>
  );
}
