import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-8 text-center">
            <h2 className="font-display text-4xl font-semibold md:text-4xl">Contact</h2>
          </div>
          <div className="mx-auto max-w-md rounded-xl border border-[var(--line)] bg-[var(--panel)] p-8 text-center md:p-12">
            <h3 className="mb-2 font-display text-xl font-semibold">Let&apos;s connect</h3>
            <p className="mb-6 text-sm text-[var(--text-soft)]">
              เปิดรับโอกาสฝึกงาน/สหกิจศึกษาด้าน Data Science, AI และ Mobile Development
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a href="mailto:26march2547@example.com" aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text-soft)] transition hover:border-[var(--primary)] hover:text-[var(--primary-light)]">
                <Mail className="h-5 w-5" />
              </a>
              <a href="https://github.com/Khachaphak" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text-soft)] transition hover:border-[var(--primary)] hover:text-[var(--primary-light)]">
                <FaGithub className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/pak_khachaphak/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text-soft)] transition hover:border-[var(--primary)] hover:text-[var(--primary-light)]">
                <FaInstagram className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/PakKachaphak" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text-soft)] transition hover:border-[var(--primary)] hover:text-[var(--primary-light)]">
                <FaFacebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}