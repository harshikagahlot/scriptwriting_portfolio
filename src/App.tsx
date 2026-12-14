import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { Navbar, NavSectionId } from './components/Navbar';
import { RevealSection } from './components/RevealSection';
import { ScriptSection } from './components/ScriptSection';
import { YouTubeAnalysisSection } from './components/YouTubeAnalysisSection';
import {
  ABOUT_CONTENT,
  CONTACT_CONTENT,
  HERO_CONTENT,
  SCRIPTS,
  WRITING_CONTENT,
} from './data/portfolioContent';
import { smoothScrollToId } from './utils/smoothScroll';

const SECTION_TO_NAV: { elementId: string; navId: NavSectionId | null }[] = [
  { elementId: 'hero', navId: null },
  { elementId: 'about', navId: 'about' },
  { elementId: 'scripts', navId: 'scripts' },
  { elementId: 'script-2', navId: 'scripts' },
  { elementId: 'script-3', navId: 'scripts' },
  { elementId: 'youtube-analysis', navId: 'youtube-analysis' },
  { elementId: 'writing', navId: 'writing' },
  { elementId: 'contact', navId: 'contact' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const anchorLine = Math.min(window.innerHeight * 0.35, 260);
      let current: NavSectionId | null = null;

      for (const entry of SECTION_TO_NAV) {
        const el = document.getElementById(entry.elementId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorLine) {
          current = entry.navId;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const isEmailConfigured =
    CONTACT_CONTENT.email.includes('@') && !CONTACT_CONTENT.email.startsWith('[');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111] overflow-x-clip">
        <Navbar activeSection={activeSection} />

        <main>
          {/* 1) HERO (white background) */}
          <RevealSection
            id="hero"
            background="white"
            ariaLabel="Introduction"
            immediate
            fullHeight
          >
            <div className="max-w-[780px]">
              <p className="text-[clamp(0.95rem,0.9rem+0.25vw,1.0625rem)] font-medium tracking-[0.02em] text-[#5A449E] mb-4">
                {HERO_CONTENT.name}
              </p>
              <h1 className="text-[clamp(1.875rem,1.35rem+2.3vw,3.25rem)] font-semibold tracking-tight leading-[1.15] text-[#111111] text-balance">
                {HERO_CONTENT.headline}
              </h1>
              <p className="mt-5 text-[clamp(1.03rem,0.98rem+0.28vw,1.156rem)] leading-[1.68] text-[#111111]/78 max-w-[64ch]">
                {HERO_CONTENT.subline}
              </p>
              <div className="mt-8 sm:mt-9">
                <a
                  href="#scripts"
                  onClick={(e) => smoothScrollToId(e, 'scripts')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[46px] rounded-lg bg-[#B9A7F0] hover:bg-[#aa95eb] active:bg-[#9c84e6] text-[#111111] text-[clamp(0.95rem,0.92rem+0.15vw,1rem)] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#5A449E]"
                >
                  <span>{HERO_CONTENT.ctaLabel}</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </RevealSection>

          {/* 2) ABOUT (lavender background) */}
          <RevealSection id="about" background="lavender" ariaLabel="About">
            <div className="w-full">
              <h2 className="text-[clamp(0.875rem,0.85rem+0.15vw,1rem)] font-semibold uppercase tracking-[0.1em] text-[#5A449E] mb-5">
                About
              </h2>
              <div className="space-y-4 text-[clamp(1.02rem,0.98rem+0.25vw,1.125rem)] leading-[1.7] text-[#111111] max-w-[68ch]">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 sm:mt-10 bg-white/85 border border-[#B9A7F0]/80 rounded-2xl p-5 sm:p-8 max-w-[760px]"
              >
                <h3 className="text-[clamp(1.2rem,1.1rem+0.45vw,1.375rem)] font-semibold text-[#111111] mb-4">
                  {ABOUT_CONTENT.processTitle}
                </h3>
                <div className="space-y-4 text-[clamp(0.98rem,0.94rem+0.2vw,1.0625rem)] leading-[1.68] text-[#111111]/90 max-w-[66ch]">
                  {ABOUT_CONTENT.processParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </motion.div>
            </div>
          </RevealSection>

          {/* 3, 4, 5) SCRIPTS 1–3 (alternating white, lavender, white) */}
          {SCRIPTS.map((script, index) => (
            <ScriptSection
              key={script.id}
              script={script}
              isFirstScript={index === 0}
              isLastScript={index === SCRIPTS.length - 1}
            />
          ))}

          {/* 6) YOUTUBE ANALYSIS (lavender background) */}
          <YouTubeAnalysisSection />

          {/* 7) OTHER WRITING (white background) */}
          <RevealSection id="writing" background="white" ariaLabel="Other writing">
            <div className="w-full">
              <h2 className="text-[clamp(1.625rem,1.35rem+1.2vw,2.125rem)] font-semibold tracking-tight text-[#111111] mb-6 sm:mb-7">
                {WRITING_CONTENT.heading}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
                {WRITING_CONTENT.cards.map((card, idx) => (
                  <motion.article
                    key={card.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="bg-[#EDE7FB]/35 border border-[#B9A7F0]/80 rounded-xl p-5 sm:p-7 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <h3 className="text-[clamp(1.125rem,1.05rem+0.3vw,1.25rem)] font-semibold leading-[1.4] text-[#111111]">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-[clamp(0.96875rem,0.94rem+0.15vw,1rem)] leading-[1.66] text-[#111111]/82 max-w-[62ch]">
                        {card.description}
                      </p>
                      {card.meta && (
                        <p className="mt-3 text-[0.90625rem] font-medium text-[#5A449E]">
                          {card.meta}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={card.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#B9A7F0] hover:bg-[#aa95eb] text-[#111111] text-[0.9375rem] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E]"
                      >
                        <span>{card.buttonLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </RevealSection>

          {/* 8) CONTACT (lavender background) */}
          <RevealSection id="contact" background="lavender" ariaLabel="Contact">
            <div className="w-full max-w-[68ch]">
              <h2 className="text-[clamp(1.75rem,1.4rem+1.6vw,2.5rem)] font-semibold tracking-tight text-[#111111]">
                {CONTACT_CONTENT.heading}
              </h2>
              <p className="mt-4 text-[clamp(1.02rem,0.98rem+0.25vw,1.125rem)] leading-[1.68] text-[#111111]">
                {CONTACT_CONTENT.text}
              </p>

              <dl className="mt-8 space-y-4 text-[clamp(1.02rem,0.98rem+0.22vw,1.125rem)] leading-[1.6]">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <dt className="text-[0.84375rem] font-semibold uppercase tracking-[0.08em] text-[#5A449E] min-w-[144px]">
                    Email
                  </dt>
                  <dd className="text-[#111111] min-w-0 break-words">
                    {isEmailConfigured ? (
                      <a
                        href={`mailto:${CONTACT_CONTENT.email}`}
                        className="underline decoration-[#5A449E]/60 underline-offset-4 hover:decoration-[#5A449E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E] rounded-sm break-all"
                      >
                        {CONTACT_CONTENT.email}
                      </a>
                    ) : (
                      <span>{CONTACT_CONTENT.email}</span>
                    )}
                  </dd>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <dt className="text-[0.84375rem] font-semibold uppercase tracking-[0.08em] text-[#5A449E] min-w-[144px]">
                    DEV Community
                  </dt>
                  <dd className="text-[#111111] min-w-0">
                    <a
                      href={CONTACT_CONTENT.devCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 max-w-full underline decoration-[#5A449E]/60 underline-offset-4 hover:decoration-[#5A449E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E] rounded-sm"
                    >
                      <span className="break-all">{CONTACT_CONTENT.devCommunity}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="mt-12 sm:mt-14 pt-7 border-t border-[#B9A7F0] text-[1rem] font-medium text-[#111111]/80">
                {CONTACT_CONTENT.closingName}
              </p>
            </div>
          </RevealSection>
        </main>
      </div>
    </MotionConfig>
  );
}
