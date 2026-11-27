'use client';

import { useState, useEffect } from 'react';

export function HeroTyping({ title }: { title: string }) {
  const [displayedTitle, setDisplayedTitle] = useState(title);
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delay = 2000;

  useEffect(() => {
    let ticker: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedTitle === title) {
      ticker = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && displayedTitle === '') {
      setIsDeleting(false);
    } else {
      ticker = setTimeout(() => {
        setDisplayedTitle((prev) =>
          isDeleting
            ? title.substring(0, prev.length - 1)
            : title.substring(0, prev.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(ticker);
  }, [displayedTitle, isDeleting, title]);

  return (
    <p
      className="
        mt-2 text-xl md:text-2xl text-primary font-medium
        h-[3.2rem] md:h-[2.4rem]
        flex items-center
        overflow-hidden
      "
    >
      <span>{displayedTitle}</span>
      <span className="animate-typing-blink typing-cursor ml-1" aria-hidden="true">|</span>
    </p>
  );
}
