"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "@/data";
import Reveal from "./Reveal";

export default function Projects() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="projects" className="border-b border-[var(--line)] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-10 text-center">
            <h2 className="font-display text-4xl font-semibold md:text-4xl">Projects</h2>
          </div>
        </Reveal>

        <div className="flex flex-col gap-5">
          {projects.map((p) => (
            <Reveal key={p.title}>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <p className="text-sm text-[var(--text-soft)]">{p.role}</p>
                  </div>
                  <span className="whitespace-nowrap rounded-md bg-[var(--primary)]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[var(--primary-light)]">
                    {p.badge}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-soft)]">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-[var(--panel-soft)] px-2.5 py-1 font-mono text-xs text-[var(--text-soft)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {p.images && p.images.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {p.images.map((src) => (
                      <button
                        key={src} 
                        onClick={() => setLightbox({ src, alt: p.title })}
                        onDragStart={(e) => e.preventDefault()}
                        className="group relative aspect-video overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--panel-soft)]"
                      >
                        <Image
                          src={src}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition group-hover:scale-105 group-hover:opacity-90"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {p.video && (
                  <div className="mt-4">
                    <video
                      controls
                      className="w-full rounded-lg border border-[var(--line)] bg-black"
                    >
                      <source src={p.video} type="video/mp4" />
                      เบราว์เซอร์ของคุณไม่รองรับการเล่นวิดีโอ
                    </video>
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
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}