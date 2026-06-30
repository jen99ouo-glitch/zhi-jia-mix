import { useEffect, useRef } from 'react';

function DetailChips({ title, items, variant = 'tag' }) {
  return (
    <div className="detail-group">
      <p>{title}</p>
      <div className={`detail-chip-row ${variant === 'color' ? 'is-colors' : ''}`}>
        {items.map((item) => (
          <span key={item}>
            {variant === 'color' && <i aria-hidden="true" />}
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StyleModal({ style, isClosing, onClose, onUseStyle, onStartMix }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = modalRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className={`style-modal ${isClosing ? 'is-closing' : ''}`} role="dialog" aria-modal="true" aria-labelledby="style-modal-title">
      <button className="modal-backdrop" type="button" aria-label="Close style details" onClick={onClose} />
      <div className="style-modal-card" ref={modalRef}>
        <button className="modal-close" type="button" aria-label="Close style details" onClick={onClose} ref={closeButtonRef}>
          <span aria-hidden="true">×</span>
        </button>
        <div className="modal-image-wrap">
          <img src={style.src} alt={`${style.name} nail style large preview`} loading="lazy" />
        </div>
        <div className="modal-copy">
          <p className="modal-eyebrow">Style detail</p>
          <h3 id="style-modal-title">{style.name}</h3>
          <p className="modal-description">{style.description}</p>
          <DetailChips title="Style tags" items={style.tags} />
          <DetailChips title="Elements included" items={style.tags.slice(1)} />
          <DetailChips title="Color palette" items={style.colors} variant="color" />
          <div className="modal-actions">
            <a className="btn btn-primary" href="#elements" onClick={(event) => {
              event.preventDefault();
              onUseStyle();
            }}>Use this style</a>
            <a className="btn btn-ghost" href="#styles" onClick={(event) => {
              event.preventDefault();
              onStartMix();
            }}>Start Mix</a>
          </div>
        </div>
      </div>
    </div>
  );
}
