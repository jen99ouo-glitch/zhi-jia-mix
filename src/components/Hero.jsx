import { lazy, Suspense } from 'react';
import { useDesktopDither } from '../hooks/useDesktopDither';
import { scrollToSection } from '../utils/scrollToSection';
import { Sticker } from './Sticker';

const Dither = lazy(() => import('./react-bits/Dither'));

export function Hero() {
  const canUseDither = useDesktopDither();

  return (
    <section className="hero section-shell reveal" id="top">
      {canUseDither && (
        <div className="hero-dither" aria-hidden="true">
          <Suspense fallback={null}>
            <Dither
              waveColor={[0.98, 0.45, 0.9]}
              disableAnimation={false}
              enableMouseInteraction={true}
              mouseRadius={0.35}
              colorNum={2.4}
              pixelSize={5}
              waveAmplitude={0.38}
              waveFrequency={2.8}
              waveSpeed={0.018}
            />
          </Suspense>
        </div>
      )}
      <div className="hero-fallback" aria-hidden="true" />
      <Sticker className="sticker-a">✦</Sticker>
      <Sticker className="sticker-b">♡</Sticker>
      <Sticker className="sticker-c">✧</Sticker>

      <div className="hero-inner">
        <div className="hero-copy">
          <div className="soft-pill">Pink Y2K · AI Nail Mood Studio</div>
          <h1>
            <span>指尖也可以</span>
            <strong>自由 Mix</strong>
          </h1>
          <p>
            A pink Y2K AI nail design app for mixing styles, colors, and cute decorative elements.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#styles" onClick={(event) => {
              event.preventDefault();
              scrollToSection('styles');
            }}>Start Mixing</a>
            <a className="btn btn-ghost" href="#features" onClick={(event) => {
              event.preventDefault();
              scrollToSection('features');
            }}>Explore Features</a>
          </div>
        </div>

        <figure className="hero-visual" aria-label="指甲 Mix app experience overview">
          <div className="mockup-orbit" aria-hidden="true" />
          <div className="hero-visual-frame">
            <img src="/landing/phone-mockup-main.png" alt="指甲 Mix app phone mockups" loading="eager" />
          </div>
        </figure>
      </div>
    </section>
  );
}
