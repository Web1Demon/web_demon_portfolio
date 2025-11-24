import React, { type ReactNode, Suspense } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

interface LazySectionProps {
  children: ReactNode;
  fallback?: ReactNode;
  threshold?: number;
  rootMargin?: string;
}

const LazySection: React.FC<LazySectionProps> = ({ 
  children, 
  fallback = <div className="min-h-[400px] flex items-center justify-center"><div className="animate-pulse text-secondary">Loading...</div></div>,
  threshold = 0.1,
  rootMargin = '100px'
}) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold, rootMargin, triggerOnce: true });

  return (
    <div ref={ref}>
      {isIntersecting ? (
        <Suspense fallback={fallback}>
          {children}
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
};

export default LazySection;
