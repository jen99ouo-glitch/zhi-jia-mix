import { scrollToSection } from '../utils/scrollToSection';

export function CTASection() {
  return (
    <section className="final-cta reveal">
      <img src="/landing/cta-background.png" alt="" aria-hidden="true" loading="lazy" />
      <div>
        <p>指甲 Mix</p>
        <h2>Ready to create your next nail mood?</h2>
        <a className="btn btn-primary" href="#top" onClick={(event) => {
          event.preventDefault();
          scrollToSection('top');
        }}>Start Your Mix</a>
      </div>
    </section>
  );
}
