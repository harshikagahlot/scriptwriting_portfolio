import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealSectionProps {
  id: string;
  background: 'white' | 'lavender';
  ariaLabel?: string;
  immediate?: boolean;
  fullHeight?: boolean;
  children: ReactNode;
}

export function RevealSection({
  id,
  background,
  ariaLabel,
  immediate = false,
  fullHeight = false,
  children,
}: RevealSectionProps) {
  const bgClass = background === 'lavender' ? 'bg-[#EDE7FB]' : 'bg-white';
  const heightClass = fullHeight
    ? 'min-h-[calc(100svh-4rem)] flex flex-col justify-center py-12 sm:py-16 lg:py-20'
    : 'py-12 sm:py-16 lg:py-24';

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`w-full ${bgClass} ${heightClass} px-5 sm:px-8 lg:px-10`}
    >
      {immediate ? (
        <div className="max-w-[920px] w-full mx-auto">{children}</div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[920px] w-full mx-auto"
        >
          {children}
        </motion.div>
      )}
    </section>
  );
}
