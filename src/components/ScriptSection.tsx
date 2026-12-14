import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ScriptEntry,
  SCRIPTS_FOOTER_NOTES,
  SCRIPTS_INTRO,
} from '../data/portfolioContent';
import { RevealSection } from './RevealSection';

interface ScriptSectionProps {
  script: ScriptEntry;
  isFirstScript?: boolean;
  isLastScript?: boolean;
}

export function ScriptSection({
  script,
  isFirstScript = false,
  isLastScript = false,
}: ScriptSectionProps) {
  const dividerColor =
    script.background === 'lavender'
      ? 'border-[#B9A7F0]/75'
      : 'border-[#B9A7F0]/55';

  return (
    <RevealSection
      id={script.id}
      background={script.background}
      ariaLabel={`${script.label}: ${script.title}`}
    >
      <div className="w-full">
        {isFirstScript && (
          <div className="mb-10 sm:mb-14 lg:mb-16 bg-[#EDE7FB]/55 border border-[#B9A7F0] rounded-2xl p-5 sm:p-8 lg:p-10">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.11em] text-[#5A449E] mb-3">
              {SCRIPTS_INTRO.label}
            </p>
            <h2 className="text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] font-semibold tracking-tight leading-[1.2] text-[#111111] text-balance max-w-[26ch]">
              {SCRIPTS_INTRO.heading}
            </h2>
            <p className="mt-4 text-[clamp(1.02rem,0.98rem+0.25vw,1.125rem)] leading-[1.7] text-[#111111]/90 max-w-[66ch]">
              {SCRIPTS_INTRO.description}
            </p>
            <p className="mt-5 text-[clamp(0.9375rem,0.9rem+0.15vw,0.96875rem)] font-medium text-[#5A449E]">
              {SCRIPTS_INTRO.subline}
            </p>
          </div>
        )}

        <article className="w-full">
          <header className="pb-6 border-b border-[#B9A7F0]">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[#5A449E] mb-2.5">
              {script.label}
            </p>
            <h2 className="text-[clamp(1.75rem,1.4rem+1.6vw,2.5rem)] font-semibold tracking-tight text-[#111111] text-balance">
              {script.title}
            </h2>
            <p className="mt-2.5 text-[clamp(1.125rem,1.02rem+0.48vw,1.3125rem)] leading-[1.55] text-[#111111]/85 max-w-[66ch]">
              {script.subtitle}
            </p>
            <p className="mt-3 text-[clamp(0.9375rem,0.9rem+0.15vw,0.96875rem)] text-[#111111]/75">
              <span>Instagram: </span>
              <a
                href={script.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#5A449E] underline decoration-[#B9A7F0] underline-offset-4 hover:text-[#111111] hover:decoration-[#5A449E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E] rounded-sm"
              >
                <span>{script.instagramHandle}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </p>
          </header>

          <div className={`divide-y ${dividerColor}`}>
            {script.parts.map((part) => (
              <motion.div
                key={part.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="py-5 sm:py-6 first:pt-6"
              >
                <h3 className="text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[#5A449E] mb-2">
                  {part.label}
                </h3>
                <p className="text-[clamp(1.02rem,0.98rem+0.25vw,1.125rem)] leading-[1.7] text-[#111111] max-w-[66ch]">
                  {part.text}
                </p>
              </motion.div>
            ))}
          </div>

          {isLastScript && (
            <footer className="pt-7 mt-3 border-t border-[#B9A7F0]/70 space-y-2 text-[0.9375rem] leading-[1.65] text-[#111111]/75 max-w-[66ch]">
              <p>{SCRIPTS_FOOTER_NOTES.mediaCredit}</p>
              <p>{SCRIPTS_FOOTER_NOTES.draftingNote}</p>
            </footer>
          )}
        </article>
      </div>
    </RevealSection>
  );
}
