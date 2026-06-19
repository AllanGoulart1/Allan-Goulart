"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export function Typewriter({
  phrases,
  typingSpeed = 45,
  deletingSpeed = 25,
  pauseDuration = 2000,
}: TypewriterProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex];

  useEffect(() => {
    if (!deleting && charCount === currentPhrase.length) {
      const timeout = setTimeout(() => setDeleting(true), pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (deleting && charCount === 0) {
      const timeout = setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(
      () => setCharCount((c) => c + (deleting ? -1 : 1)),
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [charCount, deleting, currentPhrase, pauseDuration, typingSpeed, deletingSpeed, phrases.length]);

  const typed = currentPhrase.slice(0, charCount);
  const prefixLength = currentPhrase.indexOf(" ") + 1;
  const prefixPart = typed.slice(0, prefixLength);
  const restPart = typed.slice(prefixLength);

  return (
    <>
      <span className="text-foreground">{prefixPart}</span>
      <span className="text-primary">{restPart}</span>
      <span className="ml-0.5 animate-pulse">|</span>
    </>
  );
}
