import { skillGroups } from "@/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--line)] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-10 text-center">
            <h2 className="font-display text-4xl font-semibold md:text-4xl">Skills</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {skillGroups.map((group) => (
            <Reveal key={group.title}>
              <h3 className="mb-5 font-mono text-lg uppercase tracking-widest text-[var(--primary-light)]">
                {group.title}
              </h3>
              {group.items.map((item) => (
                <div key={item.name} className="mb-4">
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-medium">{item.name}</span>
                    <span className="font-mono text-xs text-[var(--text-soft)]">{item.note}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--panel-soft)]">
                    <div
                      className="h-full rounded-full bg-[var(--primary)]"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
