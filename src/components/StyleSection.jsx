import { useEffect, useRef, useState } from 'react';
import { nailStyles } from '../data/landingData';
import { scrollToSection } from '../utils/scrollToSection';
import { SectionHeading } from './SectionHeading';
import { StyleModal } from './StyleModal';

export function StyleSection() {
  const [activeStyle, setActiveStyle] = useState(null);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const closeTimerRef = useRef(null);
  const triggerRef = useRef(null);

  const closeStyleModal = (afterClose) => {
    setIsModalClosing(true);
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveStyle(null);
      setIsModalClosing(false);
      if (afterClose) {
        requestAnimationFrame(afterClose);
      } else {
        requestAnimationFrame(() => triggerRef.current?.focus());
      }
    }, 240);
  };

  useEffect(() => {
    if (!activeStyle) return undefined;

    document.body.classList.add('modal-open');

    return () => {
      document.body.classList.remove('modal-open');
      window.clearTimeout(closeTimerRef.current);
    };
  }, [activeStyle]);

  return (
    <section className="section-shell style-section reveal" id="styles">
      <SectionHeading
        eyebrow="Style selection"
        title="Pick a nail mood before the Mix starts"
        copy="Eight polished Y2K style cards designed for fast scanning, soft hover glow, and portfolio-ready visual rhythm."
      />
      <div className="style-grid">
        {nailStyles.map((style) => (
          <button
            className="style-card"
            key={style.name}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setIsModalClosing(false);
              setActiveStyle(style);
            }}
            aria-label={`View ${style.name} style details`}
          >
            <div className="style-image">
              <img src={style.src} alt={`${style.name} nail style`} loading="lazy" />
              <span className="view-cue">View Details</span>
            </div>
            <div className="style-meta">
              <strong>{style.name}</strong>
              <span>{style.note}</span>
            </div>
          </button>
        ))}
      </div>
      {activeStyle ? (
        <StyleModal
          style={activeStyle}
          isClosing={isModalClosing}
          onClose={() => closeStyleModal()}
          onUseStyle={() => closeStyleModal(() => scrollToSection('elements'))}
          onStartMix={() => closeStyleModal(() => scrollToSection('styles'))}
        />
      ) : null}
    </section>
  );
}
