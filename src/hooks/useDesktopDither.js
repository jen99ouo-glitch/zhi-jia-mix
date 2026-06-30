import { useEffect, useState } from 'react';

export function useDesktopDither() {
  const [canUseDither, setCanUseDither] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setCanUseDither(desktopQuery.matches && !reducedMotionQuery.matches);
    };

    update();
    desktopQuery.addEventListener('change', update);
    reducedMotionQuery.addEventListener('change', update);

    return () => {
      desktopQuery.removeEventListener('change', update);
      reducedMotionQuery.removeEventListener('change', update);
    };
  }, []);

  return canUseDither;
}
