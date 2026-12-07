"use client";

import { useState } from "react";
import { Kinetic } from "@/components/ui/Kinetic";
import { elementGroups, elements, type StackElement } from "@/content/profile";
import { useFinePointer } from "@/lib/hooks";

const listUses = (uses: string[]) =>
  uses.length <= 1 ? uses.join("") : `${uses.slice(0, -1).join(", ")} and ${uses[uses.length - 1]}`;

/** The tools, by kind. Pointing at one says where she used it. */
export function Stack() {
  const [active, setActive] = useState<StackElement | null>(null);
  const fine = useFinePointer();

  return (
    <section id="stack" aria-labelledby="stack-title" className="relative px-5 py-24 sm:px-8 md:py-36 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Kinetic
            id="stack-title"
            className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.92] tracking-[-0.03em] text-ink md:col-span-7"
          >
            Tools I use
          </Kinetic>
          <p
            aria-live="polite"
            className="min-h-[3.2em] max-w-[36ch] text-[1.0625rem] leading-[1.6] text-ink-soft md:col-span-4 md:col-start-9"
          >
            {active
              ? active.usedIn.length
                ? `${active.name}: used in ${listUses(active.usedIn)}.`
                : `${active.name}.`
              : fine
                ? "Point at a tool to see where I used it."
                : "Tap a tool to see where I used it."}
          </p>
        </div>

        <div className="mt-14 md:mt-20">
          {elementGroups.map((g) => (
            <div key={g} className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:gap-10 md:py-9">
              <h3 className="pt-2 text-[0.9375rem] text-muted md:col-span-3">{g}</h3>
              <ul className="flex flex-wrap gap-x-[0.5em] gap-y-1 font-display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] tracking-[-0.02em] md:col-span-9">
                {elements
                  .filter((e) => e.group === g)
                  .map((e) => (
                    <li key={e.n}>
                      <span
                        tabIndex={0}
                        onPointerEnter={() => setActive(e)}
                        onPointerLeave={() => setActive(null)}
                        onFocus={() => setActive(e)}
                        onBlur={() => setActive(null)}
                        className={`cursor-default outline-none transition-colors duration-300 focus-visible:text-accent ${
                          active?.n === e.n ? "text-accent" : active ? "text-ink/35" : "text-ink"
                        }`}
                      >
                        {e.name}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
