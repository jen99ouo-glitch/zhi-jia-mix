import {
  appScreens,
  brandAssets,
  caseProblems,
  caseSolutions,
  caseStudyOverview,
  designDecisions,
  featuredAppScreens,
  finalOutcomes,
  landingCaseModules,
  prototypeInteractions
} from '../data/landingData';
import { SectionHeading } from './SectionHeading';

function CaseListCard({ eyebrow, title, items }) {
  return (
    <article className="case-card">
      <p>{eyebrow}</p>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

export default function CaseStudySection() {
  return (
    <section className="section-shell case-study reveal is-visible" id="case-study">
      <SectionHeading
        eyebrow="Case Study"
        title="From product concept to interactive pink Y2K prototype"
        copy="A portfolio narrative for the full 指甲 Mix design system: product thinking, brand visuals, App UI, landing page and frontend prototype."
        align="center"
      />

      <div className="case-hero-panel">
        <div className="case-overview-copy">
          <span className="case-kicker">Project Overview</span>
          <h3>{caseStudyOverview.name}</h3>
          <p className="case-type">{caseStudyOverview.type}</p>
          <p>{caseStudyOverview.intro}</p>
        </div>
        <div className="case-role-board" aria-label="Project roles">
          {caseStudyOverview.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
      </div>

      <div className="case-narrative-grid">
        <CaseListCard
          eyebrow="Problem & Opportunity"
          title="Nail inspiration is abundant, but hard to mix."
          items={caseProblems}
        />
        <CaseListCard
          eyebrow="Solution"
          title="A playful AI flow for choosing, mixing and sharing."
          items={caseSolutions}
        />
      </div>

      <div className="design-decision-strip">
        <div>
          <span>Design Decision</span>
          <h3>Why this product looks and works this way</h3>
        </div>
        <div className="decision-list">
          {designDecisions.map((decision) => (
            <p key={decision}>{decision}</p>
          ))}
        </div>
      </div>

      <div className="case-block">
        <div className="case-block-heading">
          <span>Visual Identity</span>
          <h3>Brand foundations built for a soft-future nail app.</h3>
          <p>Color, logo, stickers, texture and component direction are treated as one coherent Y2K system instead of separate mood images.</p>
        </div>
        <div className="brand-board-grid">
          {brandAssets.map((asset, index) => (
            <figure className={index === 0 ? 'brand-asset-card is-featured' : 'brand-asset-card'} key={asset.title}>
              <img src={asset.src} alt={`指甲 Mix ${asset.title}`} loading="lazy" />
              <figcaption>
                <strong>{asset.title}</strong>
                <span>{asset.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="case-block app-ui-case">
        <div className="case-block-heading">
          <span>App UI Design</span>
          <h3>Core screens, interaction states and community moments.</h3>
          <p>Four hero screens show the strongest product moments first, followed by the complete app screen gallery.</p>
        </div>
        <div className="app-case-stage">
          <div className="featured-app-grid" aria-label="Featured App UI screens">
            {featuredAppScreens.map((screen, index) => (
              <figure className={index === 0 ? 'featured-app-card is-large' : 'featured-app-card'} key={screen.title}>
                <img src={screen.src} alt={`指甲 Mix ${screen.title} featured app screen`} loading="lazy" />
                <figcaption>
                  <strong>{screen.title}</strong>
                  <span>{screen.copy}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="app-screen-rail" aria-label="App UI screen gallery">
            {appScreens.map((screen) => (
              <figure className="app-screen-card" key={screen.title}>
                <img src={screen.src} alt={`指甲 Mix ${screen.title} app screen`} loading="lazy" />
                <figcaption>{screen.title}</figcaption>
              </figure>
            ))}
          </div>
          <div className="case-detail-callouts">
            <article>
              <span>Detail 01</span>
              <strong>Style selection logic</strong>
              <p>Large visual cards make nail moods easier to scan before mixing.</p>
            </article>
            <article>
              <span>Detail 02</span>
              <strong>Result actions</strong>
              <p>Tags, palette, favorite, share and regenerate actions stay grouped.</p>
            </article>
          </div>
        </div>
      </div>

      <div className="case-block">
        <div className="case-block-heading">
          <span>Landing Page Design</span>
          <h3>A promotional page that also works as a frontend prototype.</h3>
          <p>The website translates the app concept into a public-facing product story: Hero, features, styles, elements, community, showcase and final CTA.</p>
        </div>
        <div className="landing-case-layout">
          <figure className="landing-hero-card">
            <img src={landingCaseModules[0].src} alt="Landing page Hero module" loading="lazy" />
            <figcaption>
              <strong>{landingCaseModules[0].title}</strong>
              <span>{landingCaseModules[0].note}</span>
            </figcaption>
          </figure>
          <div className="landing-module-grid">
            {landingCaseModules.slice(1).map((module) => (
              <figure className="landing-module-card" key={module.title}>
              <img src={module.src} alt={`Landing page ${module.title} module`} loading="lazy" />
              <figcaption>
                <strong>{module.title}</strong>
                <span>{module.note}</span>
              </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <div className="case-two-column">
        <div className="case-block compact">
          <div className="case-block-heading">
            <span>Interaction Prototype</span>
            <h3>Lightweight web interactions for a polished review experience.</h3>
          </div>
          <div className="interaction-proof-grid">
            {prototypeInteractions.map((item) => (
              <article key={item.title}>
                <span>{item.status}</span>
                <strong>{item.title}</strong>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="case-block compact">
          <div className="case-block-heading">
            <span>Final Outcome</span>
            <h3>A complete student portfolio project from idea to prototype.</h3>
          </div>
          <div className="outcome-stack">
            {finalOutcomes.map((item, index) => (
              <span key={item}>
                <i>{String(index + 1).padStart(2, '0')}</i>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
