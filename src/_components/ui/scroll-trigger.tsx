import { useEffect, useRef } from 'react';

interface ScrollTriggerProps {
  onReach: () => void;
}

export function ScrollTrigger({ onReach }: ScrollTriggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) onReach();
      },
      { rootMargin: '200px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [onReach]);

  return <div ref={ref} aria-hidden="true" className="h-px" />;
}
