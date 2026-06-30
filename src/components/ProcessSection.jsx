import { processSteps } from '../data/landingData';
import { SectionHeading } from './SectionHeading';

export function ProcessSection() {
  return (
    <section className="section-shell ai-flow reveal">
      <SectionHeading
        eyebrow="AI generate flow"
        title="从灵感到结果，是一条轻盈发光的 Mix 路径"
        copy="The interaction stays playful and clear: select, layer, generate, then keep the look or remix it again."
        align="center"
      />
      <div className="flow-line" aria-label="AI generation process">
        {processSteps.map(([label, step], index) => (
          <article className="flow-card" key={label}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{label}</p>
            <h3>{step}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
