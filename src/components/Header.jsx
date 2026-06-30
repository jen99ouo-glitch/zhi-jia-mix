import { useState } from 'react';
import { navItems } from '../data/landingData';
import { scrollToSection } from '../utils/scrollToSection';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    setIsMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`site-nav ${isMenuOpen ? 'is-open' : ''}`}>
      <a className="brand-lockup" href="#top" aria-label="指甲 Mix home" onClick={(event) => {
        event.preventDefault();
        handleNavClick('top');
      }}>
        <span className="brand-sigil">Mix</span>
        <span>指甲 Mix</span>
      </a>
      <button
        className="nav-menu-button"
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((current) => !current)}
      >
        <span />
        <span />
      </button>
      <nav aria-label="Primary navigation">
        {navItems.map(([label, id]) => (
          <a
            href={`#${id}`}
            key={id}
            onClick={(event) => {
              event.preventDefault();
              handleNavClick(id);
            }}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
