"use client";

import { useEffect, useRef, useState } from 'react';

export default function ScrollAnimation({ 
  children, 
  direction = 'fadeUp', 
  delay = 0,
  duration = 800,
  className = '',
  distance = 50
}) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px',
      }
    );

    const currentElement = elementRef.current;

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
      observer.disconnect();
    };
  }, []);

  const getAnimationStyles = () => {
    if (!isVisible) {
      switch (direction) {
        case 'fadeUp':
          return { 
            opacity: 0, 
            transform: `translateY(${distance}px)`,
            filter: 'blur(4px)'
          };
        case 'fadeDown':
          return { 
            opacity: 0, 
            transform: `translateY(-${distance}px)`,
            filter: 'blur(4px)'
          };
        case 'fadeLeft':
          return { 
            opacity: 0, 
            transform: `translateX(${distance}px)`,
            filter: 'blur(4px)'
          };
        case 'fadeRight':
          return { 
            opacity: 0, 
            transform: `translateX(-${distance}px)`,
            filter: 'blur(4px)'
          };
        case 'slideLeft':
          return { 
            opacity: 0, 
            transform: `translateX(${distance * 2}px) rotateY(-15deg)`,
            filter: 'blur(2px)'
          };
        case 'slideRight':
          return { 
            opacity: 0, 
            transform: `translateX(-${distance * 2}px) rotateY(15deg)`,
            filter: 'blur(2px)'
          };
        case 'slideUp':
          return { 
            opacity: 0, 
            transform: `translateY(${distance * 2}px) rotateX(15deg)`,
            filter: 'blur(2px)'
          };
        case 'slideDown':
          return { 
            opacity: 0, 
            transform: `translateY(-${distance * 2}px) rotateX(-15deg)`,
            filter: 'blur(2px)'
          };
        case 'rotateIn':
          return { 
            opacity: 0, 
            transform: `rotate(-10deg) scale(0.9)`,
            filter: 'blur(3px)'
          };
        case 'rotateOut':
          return { 
            opacity: 0, 
            transform: `rotate(10deg) scale(0.9)`,
            filter: 'blur(3px)'
          };
        case 'scale':
          return { 
            opacity: 0, 
            transform: 'scale(0.85)',
            filter: 'blur(2px)'
          };
        case 'zoom':
          return { 
            opacity: 0, 
            transform: 'scale(0.8)',
            filter: 'blur(3px)'
          };
        case 'flipHorizontal':
          return { 
            opacity: 0, 
            transform: 'rotateY(90deg) scale(0.9)',
            filter: 'blur(2px)'
          };
        case 'flipVertical':
          return { 
            opacity: 0, 
            transform: 'rotateX(90deg) scale(0.9)',
            filter: 'blur(2px)'
          };
        case 'fade':
          return { 
            opacity: 0,
            filter: 'blur(2px)'
          };
        default:
          return { 
            opacity: 0, 
            transform: `translateY(${distance}px)`,
            filter: 'blur(4px)'
          };
      }
    }
    
    return { 
      opacity: 1, 
      transform: 'translateY(0) translateX(0) rotateY(0) rotateX(0) scale(1)',
      filter: 'blur(0px)'
    };
  };

  return (
    <div 
      ref={elementRef}
      className={className}
      style={{ 
        ...getAnimationStyles(),
        transition: `all ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
        transitionDelay: `${delay}ms`,
        willChange: 'transform, opacity, filter',
        backfaceVisibility: 'hidden',
        perspective: '1000px',
      }}
    >
      {children}
    </div>
  );
}
