"use client";

import { useState } from "react";
import PortfolioTile from "./PortfolioTile";
import Reveal from "./Reveal";
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
} from "@/lib/site-config";

export default function PortfolioGrid() {
  const [active, setActive] = useState<PortfolioCategory | "All">("All");

  const items =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(["All", ...portfolioCategories] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
              active === cat
                ? "border-accent bg-accent text-white shadow-sm shadow-accent/25"
                : "border-border bg-surface text-ink-muted hover:border-accent/40 hover:text-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.slug} delay={Math.min(i, 5) * 60}>
            <PortfolioTile item={item} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
