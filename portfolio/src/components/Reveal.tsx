import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  entrance?: boolean;
};

export default function Reveal({ children, className, delay = 0, entrance = false }: Props) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: entrance ? 14 : 24 }}
      animate={entrance ? { opacity: 1, y: 0 } : undefined}
      whileInView={entrance ? undefined : { opacity: 1, y: 0 }}
      viewport={entrance ? undefined : { once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
