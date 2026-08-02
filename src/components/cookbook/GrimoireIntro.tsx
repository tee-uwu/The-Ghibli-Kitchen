import { useEffect, useState, useRef } from "react";
import { Sparkles, Feather } from "lucide-react";

interface GrimoireIntroProps {
  onComplete?: () => void;
}

export function GrimoireIntro({ onComplete }: GrimoireIntroProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(true); // default true for SSR safety
  const [isMounted, setIsMounted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsMounted(true);
    // Check session storage to only show once per visit unless triggered
    const hasSeen = sessionStorage.getItem("ghibli_grimoire_intro_seen");
    if (!hasSeen) {
      setIsDismissed(false);
      // Auto-trigger opening after a cozy brief pause so user can appreciate the book
      timerRef.current = setTimeout(() => {
        handleOpen();
      }, 1400);
    } else {
      setIsDismissed(true);
    }

    const onReplay = () => {
      setIsDismissed(false);
      setIsOpen(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        handleOpen();
      }, 1400);
    };

    window.addEventListener("replay-grimoire-intro", onReplay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener("replay-grimoire-intro", onReplay);
    };
  }, []);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    sessionStorage.setItem("ghibli_grimoire_intro_seen", "true");

    // Allow the 3D page flip and light burst animation to complete before removing from DOM
    setTimeout(() => {
      setIsDismissed(true);
      onComplete?.();
    }, 1800);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    sessionStorage.setItem("ghibli_grimoire_intro_seen", "true");
    setIsDismissed(true);
    onComplete?.();
  };

  if (!isMounted || isDismissed) return null;

  return (
    <div
      onClick={handleOpen}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none transition-opacity duration-1000 ${
        isOpen ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(32, 26, 21, 0.96) 0%, rgba(16, 13, 11, 0.99) 100%)",
        backdropFilter: "blur(16px)",
      }}
      aria-label="Welcome Grimoire Intro"
      role="dialog"
    >
      {/* Ambient Floating Dust Motes / Hearth Embers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-200/40 blur-[1px] animate-pulse"
            style={{
              width: `${(i % 3) * 2 + 3}px`,
              height: `${(i % 3) * 2 + 3}px`,
              top: `${(i * 19) % 95}%`,
              left: `${(i * 23) % 95}%`,
              animationDuration: `${3 + (i % 4)}s`,
              animationDelay: `${(i * 0.4) % 3}s`,
            }}
          />
        ))}
      </div>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 z-50 text-xs tracking-widest uppercase font-medium text-amber-200/60 hover:text-amber-100 transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-amber-500/20 backdrop-blur-md"
      >
        Skip intro
      </button>

      {/* 3D Grimoire Perspective Scene */}
      <div
        className="relative flex items-center justify-center"
        style={{ perspective: "2200px" }}
      >
        {/* Warm Backlight Halo when opening */}
        <div
          className={`absolute w-[440px] h-[580px] rounded-full bg-amber-400/30 blur-3xl transition-all duration-1000 pointer-events-none ${
            isOpen ? "scale-150 opacity-100" : "scale-75 opacity-30"
          }`}
        />

        {/* Book Container */}
        <div
          className={`relative w-[310px] h-[430px] sm:w-[380px] sm:h-[510px] rounded-r-2xl transition-transform duration-1000 ease-out ${
            isOpen ? "scale-110 translate-y-2" : "hover:scale-[1.02] shadow-2xl"
          }`}
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {/* Gilded Book Spine (Left Edge) */}
          <div
            className="absolute left-0 top-0 bottom-0 w-8 -translate-x-full rounded-l-md"
            style={{
              background:
                "linear-gradient(90deg, #12211b 0%, #1e3a30 45%, #2a5243 70%, #1a3328 100%)",
              boxShadow: "inset 0 0 10px rgba(0,0,0,0.8), -8px 12px 24px rgba(0,0,0,0.6)",
              borderLeft: "2px solid rgba(212, 175, 55, 0.4)",
            }}
          >
            {/* Spine Ribs */}
            {[20, 40, 60, 80].map((pos) => (
              <div
                key={pos}
                className="absolute left-0 right-0 h-1.5 bg-amber-600/40 border-y border-amber-400/30"
                style={{ top: `${pos}%` }}
              />
            ))}
          </div>

          {/* Book Stack / Gilded Gold Pages Layers Behind */}
          <div
            className="absolute inset-0 rounded-r-2xl"
            style={{
              background:
                "linear-gradient(135deg, #f7f1e3 0%, #eddcc2 50%, #dfcaa9 100%)",
              boxShadow:
                "14px 14px 40px rgba(0,0,0,0.7), inset -4px 0 12px rgba(180, 140, 90, 0.3)",
              borderRight: "6px solid #d4af37",
              borderBottom: "5px solid #c59b27",
            }}
          >
            {/* Layered Paper Edge Lines */}
            <div className="absolute right-0 top-0 bottom-0 w-3 opacity-30 bg-repeat-y bg-[linear-gradient(to_bottom,#8c734b_1px,transparent_2px)] bg-[size:100%_4px]" />

            {/* Inner First Page Content revealed as cover opens */}
            <div className="p-8 sm:p-12 h-full flex flex-col justify-between text-stone-800">
              <div className="text-center pt-4">
                <div className="w-10 h-10 mx-auto mb-3 text-amber-700/70">
                  <Feather className="w-full h-full stroke-[1.5]" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-stone-900 tracking-wide">
                  The Ghibli Kitchen
                </h3>
                <p className="font-hand text-lg text-amber-800/80 mt-1">
                  Table of Hearth & Magic
                </p>
                <div className="w-24 h-px bg-amber-700/30 mx-auto mt-4" />
              </div>

              <div className="space-y-3 py-4 text-xs sm:text-sm font-serif text-stone-600 text-center italic leading-relaxed">
                <p>
                  "No matter how many weapons you have, no matter how great your technology might be, the world cannot live without love."
                </p>
                <p className="font-hand text-base text-stone-700 not-italic">
                  Step in, take a seat by the fire.
                </p>
              </div>

              <div className="text-center pb-2">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-900/60 font-sans font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin" style={{ animationDuration: "8s" }} />
                  Opening Grimoire...
                </div>
              </div>
            </div>
          </div>

          {/* Red Silk Ribbon Bookmark */}
          <div
            className="absolute top-0 left-16 w-5 h-[115%] rounded-b-md shadow-md z-20 pointer-events-none transition-transform duration-700"
            style={{
              background: "linear-gradient(90deg, #991b1b 0%, #b91c1c 50%, #7f1d1d 100%)",
              boxShadow: "2px 4px 10px rgba(0,0,0,0.5)",
              transform: isOpen ? "rotate(15deg) translateY(10px)" : "none",
            }}
          />

          {/* Turning Cover Page (3D Flip) */}
          <div
            className="absolute inset-0 rounded-r-2xl origin-left transition-transform duration-1000 ease-in-out"
            style={{
              transformStyle: "preserve-3d",
              transform: isOpen ? "rotateY(-140deg)" : "rotateY(0deg)",
              boxShadow: isOpen
                ? "-10px 10px 30px rgba(0,0,0,0.5)"
                : "5px 5px 25px rgba(0,0,0,0.7)",
            }}
          >
            {/* FRONT OF THE COVER (Leather, Gold Foil, Filigree) */}
            <div
              className="absolute inset-0 rounded-r-2xl p-7 sm:p-9 flex flex-col justify-between backface-hidden"
              style={{
                background:
                  "radial-gradient(circle at 50% 30%, #244638 0%, #173328 65%, #0f221a 100%)",
                border: "2px solid rgba(212, 175, 55, 0.4)",
                boxShadow: "inset 0 0 40px rgba(0, 0, 0, 0.7)",
              }}
            >
              {/* Embossed Stitched Border */}
              <div className="absolute inset-3 sm:inset-4 rounded-r-xl border border-dashed border-amber-400/40 pointer-events-none" />

              {/* Corner Filigree Ornaments (SVG Art) */}
              <svg className="absolute top-5 left-5 w-8 h-8 text-amber-300/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 12V4h8 M4 4c4 4 8 0 8 0 M4 4c0 4 0 8 0 8" />
              </svg>
              <svg className="absolute top-5 right-5 w-8 h-8 text-amber-300/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 12V4h-8 M20 4c-4 4-8 0-8 0 M20 4c0 4 0 8 0 8" />
              </svg>
              <svg className="absolute bottom-5 left-5 w-8 h-8 text-amber-300/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 12v8h8 M4 20c4-4 8 0 8 0 M4 20c0-4 0-8 0-8" />
              </svg>
              <svg className="absolute bottom-5 right-5 w-8 h-8 text-amber-300/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 12v8h-8 M20 20c-4-4-8 0-8 0 M20 20c0-4 0-8 0-8" />
              </svg>

              {/* Header Title Section */}
              <div className="text-center pt-3 sm:pt-5 z-10">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-amber-300/80 font-sans font-semibold mb-1">
                  Studio Ghibli
                </p>
                <div className="w-12 h-px bg-amber-400/40 mx-auto my-2" />
                <h1 className="font-display text-2xl sm:text-4xl text-amber-100 font-bold tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                  The Kitchen Grimoire
                </h1>
                <p className="font-hand text-lg sm:text-xl text-amber-200/90 mt-1">
                  Recipes of Hearth & Wonder
                </p>
              </div>

              {/* Center Medallion (Hand-Drawn Ghibli Kettle & Hearth Flame Emblem) */}
              <div className="my-auto flex justify-center items-center z-10">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-amber-400/40 p-2.5 flex items-center justify-center bg-black/20 shadow-inner">
                  <div className="w-full h-full rounded-full border border-amber-300/30 flex items-center justify-center p-3">
                    {/* SVG Hearth Kettle & Magic Embers Emblem */}
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full text-amber-300 fill-current drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                    >
                      {/* Cast iron kettle body */}
                      <path
                        d="M30,55 Q50,75 70,55 Q68,42 50,42 Q32,42 30,55 Z"
                        fill="currentColor"
                        opacity="0.9"
                      />
                      {/* Kettle lid */}
                      <ellipse cx="50" cy="42" rx="14" ry="4" fill="currentColor" />
                      <circle cx="50" cy="37" r="3" fill="currentColor" />
                      {/* Kettle handle */}
                      <path
                        d="M34,44 C34,22 66,22 66,44"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      {/* Spout */}
                      <path
                        d="M68,52 Q78,46 76,38 Q72,40 66,48 Z"
                        fill="currentColor"
                      />
                      {/* Hearth flame underneath */}
                      <path
                        d="M44,78 Q48,68 50,70 Q52,68 56,78 Q50,82 44,78 Z"
                        fill="#f59e0b"
                      />
                      <path
                        d="M36,79 Q42,71 44,74 Q46,71 52,80 Q44,84 36,79 Z"
                        fill="#d97706"
                      />
                      {/* Gentle steam curls */}
                      <path
                        d="M74,34 Q78,28 73,22 M78,30 Q83,24 79,18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Bottom Cover Footer */}
              <div className="text-center pb-2 z-10">
                <p className="font-serif italic text-xs sm:text-sm text-amber-200/70">
                  "Illustrated & Sizzled by Hand"
                </p>
                <div className="mt-2 text-[10px] tracking-widest uppercase text-amber-400/50">
                  Vol. I • Feast of the Spirit World
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle Bottom Prompt */}
      <div className="mt-8 sm:mt-10 flex flex-col items-center gap-2 text-center pointer-events-none">
        <div className="flex items-center gap-2 text-amber-200/80 font-hand text-xl sm:text-2xl animate-bounce">
          <span>Click anywhere to open</span>
        </div>
        <p className="text-xs tracking-wider uppercase text-amber-400/40 font-mono">
          Studio Ghibli Culinary Collection
        </p>
      </div>
    </div>
  );
}
