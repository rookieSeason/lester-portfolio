"use client";

import {
  Code2,
  Workflow,
  Pencil,
  Palette,
  Gamepad,
  Basketball,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMysql,
  SiPostman,
  SiSelenium,
  SiCypress,
  SiGit,
} from "@icons-pack/react-simple-icons";

// Floating interest icons
const techIcons = [
  {
    Icon: Code2,
    name: "Coding",
    style: "float-slow",
    position: "translate-y-4",
  },
  {
    Icon: Workflow,
    name: "Automation",
    style: "float-slow",
    position: "-translate-y-3",
  },
  {
    Icon: Pencil,
    name: "Drawing",
    style: "float-slow",
    position: "translate-y-6",
  },
  {
    Icon: Palette,
    name: "UI/UX Design",
    style: "float-slow",
    position: "translate-y-1",
  },
  {
    Icon: Gamepad,
    name: "Gaming",
    style: "float-slow",
    position: "translate-y-3",
  },
  {
    Icon: Basketball,
    name: "Sports",
    style: "float-slow",
    position: "translate-y-1",
  },
];

// Technology icons
const technologies = [
  { Icon: SiJavascript, name: "JavaScript" },
  { Icon: SiReact, name: "React" },
  { Icon: SiNextdotjs, name: "Next.js" },
  { Icon: SiNodedotjs, name: "Node.js" },
  { Icon: SiMysql, name: "SQL / MySQL" },
  { Icon: SiPostman, name: "Postman" },
  { Icon: SiSelenium, name: "Selenium" },
  { Icon: SiCypress, name: "Cypress" },
  { Icon: SiGit, name: "Git" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden px-6 py-24 sm:px-10 lg:px-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* LEFT: Floating Interest Icons */}
        <div className="order-2 relative mx-auto w-full max-w-lg lg:order-1">
          <div className="absolute inset-10 rounded-full bg-primary/10 blur-[90px]" />

          <div className="relative grid grid-cols-3 gap-4 sm:gap-6">
            {techIcons.map(({ Icon, name, style, position }, index) => (
              <div
                key={name}
                className={`group flex aspect-square items-center justify-center ${position}`}
              >
                <div
                  className={`floating-icon ${style} flex h-full w-full max-w-28 items-center justify-center rounded-2xl border border-border/70 bg-card/80 shadow-lg backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:bg-primary/10`}
                  style={{ animationDelay: `${index * 0.18}s` }}
                  title={name}
                >
                  <div className="flex flex-col items-center gap-3">
                    <Icon className="h-7 w-7 text-primary sm:h-9 sm:w-9" />
                    <span className="text-[10px] font-medium text-muted-foreground sm:text-xs">
                      {name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-xs tracking-[0.3em] text-muted-foreground uppercase">
            Building • Testing • Improving
          </p>
        </div>

        {/* RIGHT: About Me */}
        <div className="order-1 flex flex-col items-start lg:order-2">
          <span className="mb-4 rounded-md border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-widest text-primary uppercase">
            Get to know me
          </span>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            About <span className="text-primary">Me.</span>
          </h2>

          <p className="mt-8 text-md leading-relaxed text-muted-foreground sm:text-lg">
            Hi! I'm{" "}
            <span className="font-semibold text-foreground">Lester</span>, a
            technology enthusiast with a background in web development and a
            growing passion for software quality assurance.
          </p>

          <p className="mt-5 leading-8 text-muted-foreground">
            My journey started in web development, where I worked with frontend
            interfaces, backend APIs, and databases. That experience helped me
            understand how applications are built and how their different
            components work together.
          </p>

          <p className="mt-5 leading-8 text-muted-foreground">
            Currently working in Content Moderation, developing attention to
            detail, analytical thinking, and problem-solving skills. With a
            background in web development, I'm pursuing my goal of becoming a QA
            Automation Engineer by continuously learning software testing, API
            testing, and test automation. I aim to combine my development
            experience and testing knowledge to build reliable, quality-driven
            software.
          </p>

          {/* TECHNOLOGIES & TOOLS */}
          <div className="mt-8 w-full">
            <h3 className="mb-5 text-sm font-semibold tracking-widest uppercase">
              Technologies & Tools
            </h3>

            <TooltipProvider>
              <div className="flex flex-wrap gap-3">
                {technologies.map(({ Icon, name }) => (
                  <Tooltip key={name}>
                    <TooltipTrigger
                      className="group flex h-14 w-14 items-center justify-center rounded-xl border border-border/70 bg-card/80 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/10 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={name}
                    >
                      <Icon className="h-6 w-6 text-muted-foreground transition-colors duration-300 group-hover:text-primary" />
                    </TooltipTrigger>

                    <TooltipContent
                      side="top"
                      className="border-border bg-popover text-popover-foreground"
                    >
                      <p className="text-xs font-medium">{name}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </TooltipProvider>
          </div>

          {/* STATUS */}
          <div className="mt-10 flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">
              Always learning. Always improving.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
