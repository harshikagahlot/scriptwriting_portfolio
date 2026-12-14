import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnalysisBlock,
  AnalysisCard,
  YOUTUBE_ANALYSIS_CONTENT,
} from '../data/portfolioContent';
import { RevealSection } from './RevealSection';

function AnalysisBlockRenderer({ block }: { block: AnalysisBlock }) {
  if (block.type === 'callout') {
    return (
      <div className="bg-[#EDE7FB]/55 border border-[#B9A7F0]/80 rounded-xl p-4 sm:p-6">
        {block.label && (
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-[#5A449E] mb-2">
            {block.label}
          </p>
        )}
        {block.text && (
          <p className="text-[clamp(1rem,0.96rem+0.18vw,1.0625rem)] leading-[1.68] text-[#111111] max-w-[66ch]">
            {block.text}
          </p>
        )}
      </div>
    );
  }

  if (block.type === 'quote') {
    return (
      <div className="bg-[#EDE7FB]/45 border border-[#B9A7F0]/75 rounded-xl p-4 sm:p-6 space-y-3">
        {block.label && (
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-[#5A449E]">
            {block.label}
          </p>
        )}
        {block.quotes && (
          <div className="space-y-2">
            {block.quotes.map((quote) => (
              <p
                key={quote}
                className="text-[clamp(1.0625rem,1rem+0.25vw,1.125rem)] font-semibold leading-[1.55] text-[#111111]"
              >
                {quote}
              </p>
            ))}
          </div>
        )}
        {block.text && (
          <p className="text-[clamp(0.96875rem,0.94rem+0.15vw,1rem)] leading-[1.66] text-[#111111]/80 max-w-[66ch]">
            {block.text}
          </p>
        )}
      </div>
    );
  }

  if (block.type === 'bullets') {
    return (
      <div>
        {block.label && (
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-[#5A449E] mb-3">
            {block.label}
          </p>
        )}
        <ul className="space-y-2.5 max-w-[66ch]">
          {block.items?.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[clamp(1rem,0.96rem+0.18vw,1.0625rem)] leading-[1.66] text-[#111111]"
            >
              <span
                aria-hidden="true"
                className="mt-[0.62em] w-1.5 h-1.5 shrink-0 bg-[#5A449E] rotate-45"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (block.type === 'numbered') {
    return (
      <div>
        {block.label && (
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-[#5A449E] mb-3.5">
            {block.label}
          </p>
        )}
        <ol className="space-y-3 max-w-[66ch]">
          {block.items?.map((item, idx) => (
            <li
              key={item}
              className="flex items-start gap-3.5 text-[clamp(1rem,0.96rem+0.18vw,1.0625rem)] leading-[1.66] text-[#111111]"
            >
              <span className="tabular-nums text-[0.875rem] font-semibold text-[#5A449E] min-w-[22px] pt-[0.2em]">
                {idx + 1}.
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="max-w-[66ch]">
      {block.label && (
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-[#5A449E] mb-2">
          {block.label}
        </p>
      )}
      {block.text && (
        <p className="text-[clamp(1rem,0.96rem+0.18vw,1.0625rem)] leading-[1.68] text-[#111111]">
          {block.text}
        </p>
      )}
    </div>
  );
}

interface StickyDeckCardProps {
  card: AnalysisCard;
  index: number;
  total: number;
  onSelect: () => void;
}

function StickyDeckCard({ card, index, total, onSelect }: StickyDeckCardProps) {
  const angle = index % 2 === 0 ? -1.5 : 1.5;
  const stickyTopPx = 88 + index * 10;

  return (
    <motion.div
      style={{
        top: `${stickyTopPx}px`,
        zIndex: 10 + index,
      }}
      initial={{ opacity: 0, y: 44, scale: 0.96, rotate: angle * 1.2 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: angle }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{
        y: -4,
        scale: 1.01,
        rotate: 0,
        transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
      }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`sticky w-full max-w-[440px] mx-auto ${
        index < total - 1 ? 'mb-14 sm:mb-16' : 'mb-2'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="w-full min-h-[210px] sm:min-h-[225px] text-left bg-white border border-[#B9A7F0] hover:border-[#5A449E]/65 rounded-2xl p-5 sm:p-7 shadow-[0_10px_28px_rgba(90,68,158,0.12)] hover:shadow-[0_16px_38px_rgba(90,68,158,0.18)] flex flex-col justify-between gap-4 sm:gap-5 cursor-pointer transition-[border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#5A449E]"
      >
        <div>
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="tabular-nums text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[#5A449E]">
              {card.number} / 0{total}
            </span>
            <span className="text-[0.8125rem] font-medium text-[#5A449E]">
              Click to open
            </span>
          </div>
          <h3 className="text-[clamp(1.1875rem,1.1rem+0.38vw,1.375rem)] font-semibold tracking-tight leading-[1.3] text-[#111111] text-balance">
            {card.heading}
          </h3>
        </div>

        <p className="text-[clamp(0.9375rem,0.91rem+0.15vw,0.96875rem)] leading-[1.58] text-[#111111]/78">
          {card.preview}
        </p>
      </button>
    </motion.div>
  );
}

export function YouTubeAnalysisSection() {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [viewAllOpen, setViewAllOpen] = useState(false);
  const deckContainerRef = useRef<HTMLDivElement>(null);

  const cards = YOUTUBE_ANALYSIS_CONTENT.cards;
  const selectedIndex = cards.findIndex((c) => c.id === selectedCardId);
  const selectedCard = selectedIndex >= 0 ? cards[selectedIndex] : null;

  const openCard = (id: string) => {
    setViewAllOpen(false);
    setSelectedCardId(id);
    if (deckContainerRef.current) {
      deckContainerRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  };

  const closeReader = () => {
    setSelectedCardId(null);
  };

  const goPrev = () => {
    if (selectedIndex > 0) {
      setSelectedCardId(cards[selectedIndex - 1].id);
    }
  };

  const goNext = () => {
    if (selectedIndex >= 0 && selectedIndex < cards.length - 1) {
      setSelectedCardId(cards[selectedIndex + 1].id);
    }
  };

  return (
    <RevealSection
      id="youtube-analysis"
      background="lavender"
      ariaLabel="YouTube Analysis"
    >
      <div className="w-full">
        <header className="pb-7 border-b border-[#B9A7F0]">
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[#5A449E] mb-2.5">
            {YOUTUBE_ANALYSIS_CONTENT.label}
          </p>
          <h2 className="text-[clamp(1.75rem,1.4rem+1.6vw,2.5rem)] font-semibold tracking-tight text-[#111111] text-balance">
            {YOUTUBE_ANALYSIS_CONTENT.heading}
          </h2>
          <p className="mt-3.5 text-[clamp(1.02rem,0.98rem+0.25vw,1.125rem)] leading-[1.68] text-[#111111]/85 max-w-[66ch]">
            {YOUTUBE_ANALYSIS_CONTENT.intro}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[0.9375rem] text-[#111111]/75">
              <span>Channel: </span>
              <a
                href={YOUTUBE_ANALYSIS_CONTENT.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#5A449E] underline decoration-[#B9A7F0] underline-offset-4 hover:text-[#111111] hover:decoration-[#5A449E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E] rounded-sm"
              >
                <span>{YOUTUBE_ANALYSIS_CONTENT.channelHandle}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </p>

            <button
              type="button"
              onClick={() => {
                setSelectedCardId(null);
                setViewAllOpen((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-[#5A449E] underline decoration-[#B9A7F0] underline-offset-4 hover:text-[#111111] hover:decoration-[#5A449E] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E] rounded-sm"
            >
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{viewAllOpen ? 'Back to stacked deck' : 'Read all expanded'}</span>
            </button>
          </div>
        </header>

        {/* Compact card index bar so every observation 01-07 is reachable anytime */}
        <div
          ref={deckContainerRef}
          className="mt-6 mb-8 flex flex-wrap items-center justify-between gap-3"
        >
          <p className="text-[0.9375rem] text-[#111111]/75">
            {selectedCard
              ? 'Reading observation card'
              : viewAllOpen
                ? 'Showing all seven observations'
                : 'Scroll to stack the cards, or pick any card to open:'}
          </p>
          <div
            role="group"
            aria-label="Select observation card"
            className="flex flex-wrap items-center gap-1.5"
          >
            {cards.map((card) => {
              const isActive = selectedCardId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() =>
                    isActive ? closeReader() : openCard(card.id)
                  }
                  aria-pressed={isActive}
                  className={`tabular-nums px-3 py-1.5 min-w-[40px] min-h-[40px] rounded-md text-[0.875rem] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E] ${
                    isActive
                      ? 'bg-[#5A449E] text-white'
                      : 'bg-white/85 text-[#111111] border border-[#B9A7F0]/80 hover:bg-white hover:border-[#5A449E]'
                  }`}
                >
                  {card.number}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedCard ? (
            <motion.article
              key={`reader-${selectedCard.id}`}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[760px] mx-auto bg-white border border-[#5A449E]/55 rounded-2xl p-5 sm:p-9 shadow-[0_16px_44px_rgba(90,68,158,0.14)]"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#B9A7F0]/60">
                <div>
                  <p className="tabular-nums text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[#5A449E] mb-2">
                    Observation {selectedCard.number} of 0{cards.length}
                  </p>
                  <h3 className="text-[clamp(1.25rem,1.1rem+0.65vw,1.625rem)] font-semibold tracking-tight leading-[1.3] text-[#111111] text-balance">
                    {selectedCard.heading}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeReader}
                  aria-label="Close card and return to stacked layout"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#EDE7FB] hover:bg-[#B9A7F0]/50 text-[#111111] text-[0.875rem] font-semibold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Back to stack</span>
                </button>
              </div>

              <div className="py-6 space-y-5">
                {selectedCard.blocks.map((block, blockIdx) => (
                  <AnalysisBlockRenderer
                    key={`${selectedCard.id}-${blockIdx}`}
                    block={block}
                  />
                ))}
              </div>

              <div className="pt-5 border-t border-[#B9A7F0]/45 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={selectedIndex === 0}
                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#B9A7F0] text-[0.90625rem] font-medium text-[#111111] hover:bg-[#EDE7FB]/60 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E]"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={selectedIndex === cards.length - 1}
                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#B9A7F0] text-[0.90625rem] font-medium text-[#111111] hover:bg-[#EDE7FB]/60 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E]"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={closeReader}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#B9A7F0] hover:bg-[#aa95eb] text-[#111111] text-[0.90625rem] font-semibold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Return to stack</span>
                </button>
              </div>
            </motion.article>
          ) : viewAllOpen ? (
            <motion.div
              key="all-open"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 max-w-[760px] mx-auto"
            >
              {cards.map((card) => (
                <article
                  key={card.id}
                  className="bg-white border border-[#B9A7F0] rounded-2xl p-5 sm:p-8 shadow-[0_6px_24px_rgba(90,68,158,0.08)]"
                >
                  <div className="pb-5 border-b border-[#B9A7F0]/55">
                    <p className="tabular-nums text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[#5A449E] mb-2">
                      Observation {card.number}
                    </p>
                    <h3 className="text-[clamp(1.1875rem,1.1rem+0.45vw,1.4375rem)] font-semibold tracking-tight leading-[1.32] text-[#111111] text-balance">
                      {card.heading}
                    </h3>
                  </div>
                  <div className="pt-5 space-y-5">
                    {card.blocks.map((block, blockIdx) => (
                      <AnalysisBlockRenderer
                        key={`${card.id}-all-${blockIdx}`}
                        block={block}
                      />
                    ))}
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="stacked-deck"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pt-2 pb-4 px-3 sm:px-2"
            >
              <div className="relative">
                {cards.map((card, index) => (
                  <StickyDeckCard
                    key={card.id}
                    card={card}
                    index={index}
                    total={cards.length}
                    onSelect={() => openCard(card.id)}
                  />
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => openCard(cards[0].id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#B9A7F0] hover:bg-[#aa95eb] text-[#111111] text-[0.9375rem] font-semibold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E]"
                >
                  <span>Start reading from card 01</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 pt-8 border-t border-[#B9A7F0] max-w-[66ch]">
          <h3 className="text-[clamp(1.25rem,1.12rem+0.55vw,1.5rem)] font-semibold tracking-tight text-[#111111] mb-3">
            {YOUTUBE_ANALYSIS_CONTENT.takeaway.heading}
          </h3>
          <p className="text-[clamp(1.02rem,0.98rem+0.25vw,1.125rem)] leading-[1.7] text-[#111111]">
            {YOUTUBE_ANALYSIS_CONTENT.takeaway.text}
          </p>
        </div>
      </div>
    </RevealSection>
  );
}
