import { useEffect, useState } from 'react';

export default function ContrastToggle() {
  const [high, setHigh] = useState(false);
  useEffect(() => {
    const root = document.querySelector('[data-contrast]');
    if (root) root.setAttribute('data-contrast', high ? 'high' : 'normal');
  }, [high]);
  return (
    <button aria-label="Toggle high contrast" className="btn-secondary" onClick={() => setHigh((v) => !v)}>
      {high ? 'Contrast: High' : 'Contrast: Normal'}
    </button>
  );
}


