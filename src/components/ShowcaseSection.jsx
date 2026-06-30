import { SectionHeading } from './SectionHeading';

export function ShowcaseSection() {
  return (
    <section className="section-shell showcase reveal" id="showcase">
      <SectionHeading
        eyebrow="App showcase"
        title="A portfolio-ready pink Y2K product experience"
        copy="Core app moments, polished for portfolio review."
        align="center"
      />
      <figure className="showcase-frame">
        <img src="/landing/app-showcase.png" alt="指甲 Mix App UI showcase" loading="lazy" />
        <figcaption className="showcase-callout callout-result">
          <span>Result Detail</span>
          <strong>Dream Cat-Eye Princess</strong>
          <p>Style tags, elements, palette and action buttons in one clear result card.</p>
        </figcaption>
        <figcaption className="showcase-callout callout-style">
          <span>Style Cards</span>
          <strong>Fast mood picking</strong>
          <p>Scanable nail cards with soft hover glow and tap-to-detail behavior.</p>
        </figcaption>
      </figure>
    </section>
  );
}
