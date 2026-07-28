import { certifications } from "@/data";
import Image from "next/image";
import Reveal from "./Reveal";
import Carousel from "./Carousel";

export default function Certifications() {
  return (
    <section id="certs" className="border-b border-[var(--line)] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-10 text-center">
            <h2 className="font-display text-4xl font-semibold md:text-4xl">Certificates</h2>
          </div>
        </Reveal>

        <Reveal>
          <Carousel
            peek
            showArrows={false}
            autoPlay
            interval={3000}
            loop
            slides={certifications.map((c, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]"
              >
                <Image
                  src={c.image}
                  alt={`ใบรับรองที่ ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={i === 0}
                />
              </div>
            ))}
          />
        </Reveal>
      </div>
    </section>
  );
}