"use client";

import { useState } from "react";
import { activities } from "@/data";
import Reveal from "./Reveal";
import Image from "next/image";

export default function Activities() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="activities" className="border-b border-[var(--line)] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-6 text-center">
            <h2 className="font-display text-4xl font-semibold md:text-4xl">Activities</h2>
          </div>
        </Reveal>
        <div className="ml-1.5 border-l-2 border-[var(--line)] pl-7">
          {activities.map((a, i) => (
            <Reveal key={i}>
              <div className="relative mb-10">
                <span className="absolute -left-[34px] top-1 h-2.5 w-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--primary)]" />
                <p className="font-mono text-xs text-[var(--primary-light)]">
                  {a.date}
                </p>
                <p className="mt-0.5 font-semibold">{a.title}</p>

                {a.image && a.image.length > 0 && (
                  <div className="mt-3 grid max-w-xl grid-cols-2 gap-4">
                    {a.image.map((src) => (
                      <button
                        key={src}
                        onClick={() => setLightbox({ src, alt: a.title })}
                        onDragStart={(e) => e.preventDefault()}
                        className="group relative aspect-[210/297] overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--panel-soft)]"
                      >
                        <Image
                          src={src}
                          alt={a.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition group-hover:scale-105 group-hover:opacity-90"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
        >
          <button
            aria-label="ปิด"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 rounded-full bg-white/10 px-3.5 py-2 text-lg text-white hover:bg-white/20"
          >
            ✕
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-full max-h-[85vh] w-full max-w-4xl"
          >
            <Image src={lightbox.src} alt={lightbox.alt} fill className="object-contain" />
          </div>
        </div>
      )}
    </section>
  );
}