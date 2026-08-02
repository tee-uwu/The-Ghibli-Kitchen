import { useState, useEffect } from "react";
import { audioEngine } from "@/lib/audioSynthesis";

const QUOTES = [
  "May all your bacon burn!",
  "Here's another curse: may your soup simmer to perfection!",
  "Don't let the fire go out, human!",
  "Mmm! That smells like Sophie's cooking!",
  "I'm a powerful fire demon, but even I love this dish!",
  "Keep stirring! Don't let it stick!",
  "Delicious! Add an extra pinch of butter for me!",
];

export function CalciferCompanion({ completedCount, totalCount }: { completedCount?: number; totalCount?: number }) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (completedCount !== undefined && totalCount !== undefined && completedCount > 0) {
      if (completedCount === totalCount) {
        setBubbleVisible(true);
        audioEngine.playSparkle();
      }
    }
  }, [completedCount, totalCount]);

  const handleClick = () => {
    audioEngine.playSparkle();
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    setBubbleVisible(true);
  };

  const currentQuote =
    completedCount !== undefined && totalCount !== undefined && completedCount === totalCount
      ? "All ingredients gathered! The feast begins! ✨"
      : QUOTES[quoteIndex];

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end sm:bottom-6 sm:right-6">
      {/* Speech bubble */}
      {bubbleVisible && (
        <div className="animate-fade-up mb-2 max-w-56 rounded-2xl border border-border bg-card/95 p-3 shadow-lifted backdrop-blur text-xs">
          <div className="flex items-start justify-between gap-1">
            <p className="font-hand text-sm leading-snug text-foreground">
              "{currentQuote}"
            </p>
            <button
              onClick={() => setBubbleVisible(false)}
              className="text-muted-foreground hover:text-foreground text-[10px] leading-none px-1"
              aria-label="Dismiss quote"
            >
              ✕
            </button>
          </div>
          <span className="font-sans text-[10px] text-accent font-semibold block mt-1">
            — Calcifer
          </span>
        </div>
      )}

      {/* Calcifer character button */}
      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Talk to Calcifer"
        className={`group relative grid h-12 w-12 place-items-center rounded-full border border-accent/40 bg-card shadow-lifted transition-all hover:scale-110 active:scale-95 ${
          isHovered ? "ring-4 ring-accent/30" : ""
        }`}
      >
        <svg viewBox="0 0 48 48" className="h-9 w-9">
          {/* Flame Body */}
          <path
            d="M 24 4
               C 28 10, 34 13, 36 19
               C 39 25, 41 30, 39 37
               C 37 44, 31 46, 24 46
               C 17 46, 11 44, 9 37
               C 7 30, 9 25, 12 19
               C 14 13, 20 10, 24 4 Z"
            fill="#ff5722"
          />
          {/* Core */}
          <path
            d="M 24 16
               C 30 16, 33 21, 32 29
               C 31 37, 28 41, 24 41
               C 20 41, 17 37, 16 29
               C 15 21, 18 16, 24 16 Z"
            fill="#ffca28"
          />
          {/* Eyes */}
          <ellipse cx="19" cy="26" rx="3.5" ry="4.5" fill="#ffffff" />
          <circle cx="20" cy="25" r="2.2" fill="#212121" />
          <circle cx="21" cy="24" r="0.8" fill="#ffffff" />

          <ellipse cx="29" cy="26" rx="3.5" ry="4.5" fill="#ffffff" />
          <circle cx="30" cy="25" r="2.2" fill="#212121" />
          <circle cx="31" cy="24" r="0.8" fill="#ffffff" />

          {/* Cheerful Smile */}
          <path
            d="M 21.5 33 Q 24 37 26.5 33"
            fill="none"
            stroke="#b71c1c"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
