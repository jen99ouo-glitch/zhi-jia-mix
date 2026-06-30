import { mixElements } from '../data/landingData';
import { SectionHeading } from './SectionHeading';

export function ElementMixSection() {
  return (
    <section className="section-shell split-section reveal" id="elements">
      <div className="split-copy">
        <SectionHeading
          eyebrow="Element mix"
          title="像挑选水玻璃贴片一样组合美甲元素"
          copy="Build your nail mood with charms, shine, and soft Y2K effects."
        />
        <div className="tag-cloud" aria-label="Element tags">
          {mixElements.map((element) => (
            <span className="element-chip" key={element.name}>
              <i aria-hidden="true">{element.icon}</i>
              {element.name}
            </span>
          ))}
        </div>
      </div>
      <figure className="preview-frame">
        <img src="/landing/element-mix-preview.png" alt="Element Mix selection module" loading="lazy" />
      </figure>
    </section>
  );
}
