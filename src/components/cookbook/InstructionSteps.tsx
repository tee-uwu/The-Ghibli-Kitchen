import { Fragment } from "react";
import { Timer } from "lucide-react";
import type { Step } from "@/data/recipes";
import { useTimers } from "@/hooks/useTimers";

const TIME_PATTERN =
  /(\d+(?:\.\d+)?)\s*(hours?|hrs?|minutes?|mins?|seconds?|secs?)\b/gi;

function toSeconds(value: number, unit: string) {
  const u = unit.toLowerCase();
  if (u.startsWith("h")) return Math.round(value * 3600);
  if (u.startsWith("m")) return Math.round(value * 60);
  return Math.round(value);
}

function StepText({ text, stepLabel }: { text: string; stepLabel: string }) {
  const { startTimer } = useTimers();
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(TIME_PATTERN);

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const seconds = toSeconds(parseFloat(match[1]), match[2]);
    const phrase = match[0];
    parts.push(
      <button
        key={`${stepLabel}-${match.index}`}
        type="button"
        onClick={() => startTimer(`${stepLabel} · ${phrase}`, seconds)}
        className="mx-0.5 inline-flex items-center gap-1 rounded-full bg-honey/60 px-2 py-0.5 align-baseline text-[0.95em] font-semibold text-foreground underline decoration-accent/50 decoration-dotted underline-offset-2 transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:decoration-transparent"
      >
        <Timer className="h-3.5 w-3.5" aria-hidden />
        {phrase}
      </button>,
    );
    lastIndex = match.index + phrase.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));

  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{part}</Fragment>
      ))}
    </>
  );
}

export function InstructionSteps({ steps }: { steps: Step[] }) {
  return (
    <section aria-labelledby="method-heading" className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <h2 id="method-heading" className="font-display text-2xl text-foreground">
          Method
        </h2>
        <span className="font-hand text-lg text-accent">tap a time to set a timer</span>
      </div>

      <ol className="space-y-5">
        {steps.map((step, index) => (
          <li key={step.id} className="flex gap-4">
            <span className="font-display mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-secondary text-sm font-semibold text-secondary-foreground">
              {index + 1}
            </span>
            <p className="min-w-0 text-[0.95rem] leading-7 text-foreground/90">
              <StepText text={step.text} stepLabel={`Step ${index + 1}`} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
