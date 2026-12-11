import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

const MOTION_ELEMENTS = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
};

export function BulgeBox({
  as = 'div',
  scale = 1.028,
  tilt = 2.4,
  className = '',
  children,
}) {
  const prefersReducedMotion = useReducedMotion();
  const boxRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isCentered, setIsCentered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawSheenX = useMotionValue(50);
  const rawSheenY = useMotionValue(50);

  const springConfig = { stiffness: 280, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const sheenX = useSpring(rawSheenX, springConfig);
  const sheenY = useSpring(rawSheenY, springConfig);

  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${sheenX}% ${sheenY}%, rgba(161, 161, 170, 0.16), transparent 70%)`;

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setIsCentered(false);
      return undefined;
    }

    const mediaQuery = window.matchMedia(
      '(hover: none), (pointer: coarse), (max-width: 767px)'
    );

    let observer = null;

    const setupObserver = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }

      if (!mediaQuery.matches || !boxRef.current) {
        setIsCentered(false);
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsCentered(entry.isIntersecting);
          }
        },
        {
          root: null,
          rootMargin: '-40% 0px -40% 0px',
          threshold: 0,
        }
      );

      observer.observe(boxRef.current);
    };

    setupObserver();
    mediaQuery.addEventListener('change', setupObserver);

    return () => {
      mediaQuery.removeEventListener('change', setupObserver);
      if (observer) {
        observer.disconnect();
      }
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch' || !boxRef.current) {
      return;
    }

    const rect = boxRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

    if (tilt > 0) {
      rawRotateY.set((nx - 0.5) * tilt * 2);
      rawRotateX.set((0.5 - ny) * tilt * 2);
    }

    rawSheenX.set(nx * 100);
    rawSheenY.set(ny * 100);
    if (!isHovered) {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawSheenX.set(50);
    rawSheenY.set(50);
  };

  const isBulged = !prefersReducedMotion && (isHovered || isCentered);
  const Component = MOTION_ELEMENTS[as] || motion.div;

  return (
    <Component
      ref={boxRef}
      data-bulged={isBulged ? 'true' : 'false'}
      onPointerEnter={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              scale: isBulged ? scale : 1,
              y: isBulged ? -3 : 0,
            }
      }
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 24,
        mass: 0.65,
      }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: 900,
              rotateX: tilt > 0 ? rotateX : 0,
              rotateY: tilt > 0 ? rotateY : 0,
              zIndex: isBulged ? 10 : 0,
            }
      }
      className={`relative overflow-hidden transition-[border-color,box-shadow] duration-200 data-[bulged=true]:border-zinc-400 dark:data-[bulged=true]:border-zinc-600 data-[bulged=true]:shadow-[0_18px_38px_-16px_rgba(0,0,0,0.14)] dark:data-[bulged=true]:shadow-[0_18px_38px_-16px_rgba(0,0,0,0.55)] ${className}`}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          animate={{ opacity: isBulged ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
        />
      )}
      {children}
    </Component>
  );
}
