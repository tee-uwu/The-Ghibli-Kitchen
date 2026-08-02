import { useState, useEffect } from "react";
import { BookOpen, Check, Star } from "lucide-react";

export function RecipeNotes({ slug }: { slug: string }) {
  const [note, setNote] = useState("");
  const [rating, setRating] = useState(0);
  const [saved, setSaved] = useState(false);

  const storageKey = `ghibli-kitchen:notes:${slug}`;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.note) setNote(parsed.note);
        if (parsed.rating) setRating(parsed.rating);
      }
    } catch {}
  }, [slug]);

  const handleSave = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ note, rating }));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {}
  };

  return (
    <div className="mt-8 rounded-2xl border border-border bg-background/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-accent" />
          <h3 className="font-display text-sm font-semibold text-foreground">
            Chef's Tasting Diary & Notes
          </h3>
        </div>

        {/* 5-Star Rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => {
                setRating(star);
                try {
                  localStorage.setItem(storageKey, JSON.stringify({ note, rating: star }));
                } catch {}
              }}
              className="p-0.5 text-muted-foreground transition-transform hover:scale-110"
              aria-label={`Rate ${star} stars`}
            >
              <Star
                className={`h-4 w-4 ${
                  star <= rating ? "fill-amber-400 text-amber-400" : "text-border"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your tweaks, memories, or pairing ideas (e.g. Added honey, pairs heavenly with hojicha tea)..."
        rows={2}
        className="mt-3 w-full rounded-xl border border-input bg-card p-3 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
      />

      <div className="mt-2 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-soft transition-colors hover:bg-secondary"
        >
          {saved ? <Check className="h-3 w-3 text-primary" /> : null}
          {saved ? "Saved to Diary" : "Save Note"}
        </button>
      </div>
    </div>
  );
}
