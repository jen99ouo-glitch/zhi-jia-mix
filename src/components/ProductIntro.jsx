import { introCards, projectRoles } from '../data/landingData';
import { SectionHeading } from './SectionHeading';

export function ProductIntro() {
  return (
    <section className="section-shell intro reveal" id="features">
      <SectionHeading
        eyebrow="Product intro"
        title={
          <>
            不是普通美甲图库，而是 <span className="title-gradient">AI 美甲混搭设计 App</span>
          </>
        }
        copy="Choose a mood. Mix the details. Generate your nail look."
      />
      <aside className="project-scope-card" aria-label="Project role and scope">
        <span>Project Role / Scope</span>
        <div>
          {projectRoles.map((role) => (
            <p key={role}>{role}</p>
          ))}
        </div>
      </aside>
      <div className="intro-grid">
        {introCards.map((card) => (
          <article className="glass-card intro-card" key={card.title}>
            <span>{card.mark}</span>
            <h3>{card.title}</h3>
            <p>{card.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
