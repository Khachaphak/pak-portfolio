"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { roles } from "@/data";

function useTypingEffect(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = deleting ? 35 : 65;

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setWordIndex((i) => i + 1);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

export default function Hero() {
  const typed = useTypingEffect(roles);

  return (
    <section
      id="home"
      className="grid-bg border-b border-[var(--line)] px-6 py-24"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="mb-3 block font-mono text-xs uppercase tracking-[0.15em] text-[var(--primary-light)]">
            Cooperative Education Portfolio
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
            Khahchaphak
          </h1>
          <p className="mt-4 h-8 font-mono text-lg text-[var(--primary-light)]">
            {typed}
            <span className="animate-pulse">▍</span>
          </p>
          <p className="mt-5 max-w-[52ch] text-[var(--text-soft)]">
            "Fourth-year Computer Science student at Bangkok University with a strong passion for software development 
            and problem-solving through code. Skilled in Web & Mobile Application development, I am actively seeking an internship opportunity 
            where I can apply my technical expertise to real-world projects and continuously learn from a professional team."
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Python", "HTML", "Flutter", "UX/UI"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-1 font-mono text-xs text-[var(--text-soft)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
          <Image
            onDragStart={(e) => e.preventDefault()}
            src="/profile/image_profile.jpeg"
            alt="รูปโปรไฟล์"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
