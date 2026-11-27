"use client";

import { cn } from "@/lib/utils";
import React from "react";
import Image from "next/image";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: { name: string; iconUrl: string }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  if (!items || items.length === 0) return null;

  const animationDuration =
    speed === "fast" ? "25s" : speed === "normal" ? "40s" : "65s";
  const animationDirection = direction === "left" ? "normal" : "reverse";

  // Ensure enough items to fill wide viewports seamlessly before duplicating
  const baseItems =
    items.length < 6
      ? Array.from({ length: Math.ceil(6 / items.length) }, () => items).flat()
      : items;

  const renderCard = (
    item: { name: string; iconUrl: string },
    key: string,
    isDuplicate = false
  ) => (
    <li
      aria-hidden={isDuplicate || undefined}
      key={key}
      className="group relative flex-shrink-0 rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm px-7 py-5 flex items-center gap-4 transition-all duration-300 hover:border-primary/50 hover:bg-card/80 hover:shadow-[0_0_24px_-5px_hsl(var(--primary)/0.35)]"
    >
      <div className="relative w-12 h-12 rounded-xl bg-background/70 border border-border/40 p-2 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
        <div className="relative w-full h-full">
          <Image
            src={item.iconUrl}
            alt={isDuplicate ? "" : item.name}
            fill
            sizes="48px"
            loading="lazy"
            className="object-contain"
          />
        </div>
      </div>
      <span className="text-base font-semibold text-foreground/90 group-hover:text-foreground whitespace-nowrap tracking-tight transition-colors">
        {item.name}
      </span>
    </li>
  );

  return (
    <div
      className={cn(
        "scroller relative z-20 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className
      )}
      style={
        {
          "--animation-duration": animationDuration,
          "--animation-direction": animationDirection,
        } as React.CSSProperties
      }
    >
      <ul
        className={cn(
          "flex min-w-full shrink-0 gap-5 py-2 w-max flex-nowrap animate-scroll motion-reduce:animate-none",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{ willChange: "transform" }}
      >
        {baseItems.map((item, idx) =>
          renderCard(item, `${item.name}-${idx}`, false)
        )}
        {baseItems.map((item, idx) =>
          renderCard(item, `${item.name}-dup-${idx}`, true)
        )}
      </ul>
    </div>
  );
};
