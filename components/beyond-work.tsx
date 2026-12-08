"use client";

import Image from "next/image";
import {
  Gamepad2,
  Basketball,
  Palette,
  Guitar,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const hobbies = [
  {
    number: "01",
    title: "Gaming",
    description:
      "I enjoy competitive games, strategy, and the challenge of constantly improving.",
    category: "COMPETITION",
    image: "/gaming.jpg",
    icon: Gamepad2,
  },
  {
    number: "02",
    title: "Basketball",
    description:
      "A way to stay active, improve my skills, and enjoy the game. Always learning something new on the court.",
    category: "SPORTS",
    image: "/sports.jpg",
    icon: Basketball,
  },
  {
    number: "03",
    title: "Art & Design",
    description:
      "I appreciate visual creativity, drawing, and UI/UX design. I enjoy turning ideas into something meaningful.",
    category: "CREATIVITY",
    image: "/arts.jpg",
    icon: Palette,
  },

  {
    number: "04",
    title: "Music",
    description:
      "Playing acoustic guitar and enjoying music is one of my favorite ways to slow down and unwind.",
    category: "LIFESTYLE",
    image: "/music.jpg",
    icon: Guitar,
  },
  {
    number: "05",
    title: "Personal Growth",
    description:
      "Learning, reflecting, and discovering new perspectives. I believe growth happens beyond the workplace, too.",
    category: "PERSONAL",
    image: "/growth.jpg",
    icon: Sparkles,
  },
];

export default function BeyondWork() {
  return (
    <section
      id="beyond-work"
      className="relative min-h-screen w-full py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-[0.85fr_1.5fr] md:gap-16 lg:px-10">
        {/* LEFT SIDE */}
        <div className="flex flex-col md:sticky md:top-32 md:h-fit">
          <span className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            A little about me
          </span>

          <h2 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Beyond
            <br />
            <span className="text-primary">Work.</span>
          </h2>

          <div className="mt-8 max-w-sm space-y-5">
            <p className="text-base leading-7 text-muted-foreground">
              There&apos;s more to me than the work I do. Outside my
              professional life, I enjoy exploring different interests, staying
              creative, and finding new ways to challenge myself.
            </p>

            <p className="text-sm leading-6 text-muted-foreground">
              These are the little things that make life interesting and keep me
              inspired.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-muted-foreground">
            <span className="h-px w-10 bg-border" />
            Life beyond the screen
          </div>
        </div>

        {/* RIGHT SIDE - SINGLE COLUMN */}
        <div className="flex flex-col gap-8">
          {hobbies.map((hobby, index) => {
            const Icon = hobby.icon;

            return (
              <article
                key={hobby.number}
                className="group overflow-hidden rounded-4xl border border-border/60 bg-card transition-all duration-500 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-xl"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* RECTANGULAR IMAGE */}
                <div className="relative aspect-16/4 w-full overflow-hidden bg-muted sm:aspect-16/4">
                  <Image
                    src={hobby.image}
                    alt={hobby.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 65vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-70" />

                  <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md">
                    <Icon size={18} strokeWidth={1.7} />
                  </div>

                  <span className="absolute bottom-5 right-5 text-xs font-medium tracking-widest text-white/80">
                    {hobby.number}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="space-y-3 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground">
                      {hobby.category}
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground"
                    />
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight">
                    {hobby.title}
                  </h3>

                  <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                    {hobby.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
