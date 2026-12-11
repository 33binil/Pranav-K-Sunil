import { motion, useReducedMotion } from 'motion/react';

export function Reveal({ children, delay = 0, className = '', y = 18 }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
  stagger = 0.07,
  delay = 0,
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion();
  const Component = as === 'ul' ? motion.ul : motion.div;

  if (prefersReducedMotion) {
    const Plain = as === 'ul' ? 'ul' : 'div';
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className = '', y = 14, as = 'div' }) {
  const prefersReducedMotion = useReducedMotion();
  const Component = as === 'li' ? motion.li : motion.div;

  if (prefersReducedMotion) {
    const Plain = as === 'li' ? 'li' : 'div';
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Component
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
