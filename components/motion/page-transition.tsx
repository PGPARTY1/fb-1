'use client';

import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from '@/lib/motion';

type Props = {
  children: React.ReactNode;
};

// Lightweight route-level transitions; respects prefers-reduced-motion.
export default function PageTransition({ children }: Props) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const variants = reduceMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 8, filter: 'blur(4px)' },
        animate: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.16, ease: 'easeOut' },
        },
        exit: {
          opacity: 0,
          y: -8,
          filter: 'blur(3px)',
          transition: { duration: 0.14, ease: 'easeIn' },
        },
      };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={variants}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

