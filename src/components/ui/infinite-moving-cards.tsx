"use client";

import { cn } from "@/lib/utils";
import React from "react";
import Image from "next/image";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: { name: string; iconUrl: string }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const animationDuration =
    speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s";
  const animationDirection = direction === "left" ? "forwards" : "reverse";

  return (
    <div
      className={cn(
        "scroller relative z-20 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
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
          "flex min-w-full shrink-0 gap-8 py-4 w-max flex-nowrap animate-scroll motion-reduce:animate-none",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{ willChange: "transform" }}
      >
        {items.map((item, idx) => (
          <li
            className="w-[170px] max-w-full relative rounded-2xl border border-b-0 flex-shrink-0 border-slate-700 px-8 py-6 md:w-[200px] bg-card/50 flex flex-col items-center justify-center gap-4 grayscale hover:grayscale-0 transition-colors duration-300"
            key={`${item.name}-${idx}`}
          >
            <div className="relative w-16 h-16">
              <Image
                src={item.iconUrl}
                alt={item.name}
                fill
                sizes="64px"
                className="object-contain"
              />
            </div>
            <span className="text-sm font-medium text-center text-foreground leading-tight">
              {item.name}
            </span>
          </li>
        ))}
        {items.map((item, idx) => (
          <li
            aria-hidden="true"
            className="w-[170px] max-w-full relative rounded-2xl border border-b-0 flex-shrink-0 border-slate-700 px-8 py-6 md:w-[200px] bg-card/50 flex flex-col items-center justify-center gap-4 grayscale hover:grayscale-0 transition-colors duration-300"
            key={`${item.name}-dup-${idx}`}
          >
            <div className="relative w-16 h-16">
              <Image
                src={item.iconUrl}
                alt=""
                fill
                sizes="64px"
                className="object-contain"
              />
            </div>
            <span className="text-sm font-medium text-center text-foreground leading-tight">
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
