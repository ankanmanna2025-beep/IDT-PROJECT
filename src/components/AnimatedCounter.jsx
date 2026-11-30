import React, { useEffect, useState } from 'react';
import { CURRENCIES } from '../utils/storage';

export default function AnimatedCounter({
  value = 0,
  currency = 'INR',
  isCurrency = true,
  suffix = '',
  duration = 750,
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const startValue = displayValue;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(startValue + (target - startValue) * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!isCurrency) {
    return (
      <span>
        {Math.round(displayValue).toLocaleString('en-IN')}
        {suffix}
      </span>
    );
  }

  const curr = CURRENCIES[currency] || CURRENCIES.INR;
  const converted = displayValue * curr.rate;
  const formatted = new Intl.NumberFormat(curr.locale, {
    style: 'currency',
    currency: curr.code,
    maximumFractionDigits: curr.code === 'INR' ? 0 : 2,
  }).format(converted);

  return <span>{formatted}</span>;
}
