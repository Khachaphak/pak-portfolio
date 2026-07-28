"use client";

import { useState } from "react";
import Image from "next/image";
import { User, GraduationCap, Heart } from "lucide-react";
import Reveal from "./Reveal";
import Carousel from "./Carousel";

const aboutSlides = [
  {
    image: "/profile/photo1.jpg",
    icon: User,
    caption: "Hello World!",
    text1: "Name: Khachaphak Cheepsattayakorn \n Nickname: Pak \n Age: 22 \n Birthdate: 26/03/2004 \n Gender: Male \n Nationality: Thai \n Interested Occupation: Web Developer",
  },
  {
    image: "/profile/photo2.jpg",
    icon: GraduationCap,
    caption: "Education",
    text1: "Daruna Ratchaburi School 2016 - 2019 \n Bangkok Business College 2020 - 2022  \n Bangkok University 2023 - present \n - School of Information Technology and Innovation \n - Major : Computer Science \n - (GPA) : 3.32",
  },
  {
    image: "/profile/photo3.jpg",
    icon: Heart,
    caption: "Hobbies",
    text1: "Workout \n Coding \n Watch movies \n Play sports \n Play games \n Traveling \n drawing",
  },
];

export default function About() {
  const [active, setActive] = useState(0);
  const current = aboutSlides[active] ?? aboutSlides[0];

  return (
    <section id="about" className="border-b border-[var(--line)] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-semibold md:text-4xl">About Me</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <Carousel
              onChange={setActive}
              showArrows={false}
              autoPlay 
              interval={3000}
              loop              
              slides={aboutSlides.map((s, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[var(--panel)]"
                >
                  <Image
                    src={s.image}
                    alt={s.caption}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={i === 0}
                  />
                </div>
              ))}
            />
          </Reveal>
          <Reveal>
            <div key={active} className="fade-swap">
              <h3 className="mb-3 ml-20 flex items-center gap-2 font-display text-3xl font-mono text-[var(--primary-light)]">
                <current.icon className="h-6 w-6" />
                {current.caption}
              </h3>              
              <p className="mb-3 ml-20 whitespace-pre-line text-xl text-[var(--text-soft)]">{current.text1}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}