import { useState } from "react";
import { audioEngine } from "@/lib/audioSynthesis";

interface Sprite {
  id: number;
  x: number; // percentage
  y: number; // percentage
  size: number;
  delay: number;
  dur: number;
}

const INITIAL_SPRITES: Sprite[] = [
  { id: 1, x: 8, y: 18, size: 28, delay: 0, dur: 7 },
  { id: 2, x: 92, y: 24, size: 32, delay: 2, dur: 9 },
  { id: 3, x: 4, y: 65, size: 24, delay: 4, dur: 8 },
  { id: 4, x: 94, y: 78, size: 30, delay: 1, dur: 10 },
];

export function SootSprites() {
  const [candies, setCandies] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

  const handleSpriteClick = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    audioEngine.playSparkle();

    const colors = ["#ffca28", "#f48fb1", "#80deea", "#c5e1a5", "#ce93d8"];
    const rect = e.currentTarget.getBoundingClientRect();
    const newCandies = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i,
      x: rect.left + rect.width / 2 + (Math.random() * 30 - 15),
      y: rect.top + rect.height / 2 + (Math.random() * 30 - 15),
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setCandies((prev) => [...prev, ...newCandies]);
    setTimeout(() => {
      setCandies((prev) => prev.filter((c) => !newCandies.includes(c)));
    }, 1200);
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
        {INITIAL_SPRITES.map((sprite) => (
          <div
            key={sprite.id}
            style={{
              left: `${sprite.x}%`,
              top: `${sprite.y}%`,
              animationDuration: `${sprite.dur}s`,
              animationDelay: `${sprite.delay}s`,
            }}
            className="animate-drift pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-125"
            onClick={(e) => handleSpriteClick(e, sprite.id)}
            title="A curious soot sprite! Click to give a star candy ⭐"
          >
            <svg
              width={sprite.size}
              height={sprite.size}
              viewBox="0 0 40 40"
              className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
            >
              {/* Fuzzy body spikes */}
              <circle cx="20" cy="20" r="14" fill="#18181b" />
              <circle cx="10" cy="16" r="5" fill="#18181b" />
              <circle cx="30" cy="16" r="5" fill="#18181b" />
              <circle cx="12" cy="26" r="5" fill="#18181b" />
              <circle cx="28" cy="26" r="5" fill="#18181b" />
              <circle cx="20" cy="8" r="4.5" fill="#18181b" />
              <circle cx="20" cy="32" r="4.5" fill="#18181b" />

              {/* Big cute eyes */}
              <ellipse cx="15" cy="18" rx="4" ry="5" fill="#ffffff" />
              <circle cx="16" cy="18" r="2.2" fill="#09090b" />
              <circle cx="17" cy="16.8" r="0.8" fill="#ffffff" />

              <ellipse cx="25" cy="18" rx="4" ry="5" fill="#ffffff" />
              <circle cx="26" cy="18" r="2.2" fill="#09090b" />
              <circle cx="27" cy="16.8" r="0.8" fill="#ffffff" />
            </svg>
          </div>
        ))}
      </div>

      {/* Floating star candies (Konpeito) effect */}
      {candies.map((candy) => (
        <div
          key={candy.id}
          style={{
            left: candy.x,
            top: candy.y,
            backgroundColor: candy.color,
          }}
          className="pointer-events-none fixed z-50 h-3 w-3 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-sm shadow-sm"
        />
      ))}
    </>
  );
}
