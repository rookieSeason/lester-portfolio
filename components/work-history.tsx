"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const experiences = [
  {
    id: "01",
    role: "Content Moderator",
    company: "Accenture, Inc.",
    period: "Dec 2025 — Present",
    location: "Philippines",
    description:
      "Responsible for reviewing and evaluating online content to ensure compliance with platform policies and community guidelines.",
    responsibilities: [
      "Review and moderate user-generated content.",
      "Apply platform policies and content guidelines.",
      "Maintain accuracy and consistency when evaluating content.",
      "Handle sensitive content while following established procedures.",
    ],
    technologies: [
      "Content Moderation",
      "Policy Compliance",
      "Quality Assurance",
    ],
  },
  {
    id: "02",
    role: "Junior Web Developer",
    company: "In1Go Technologies, Inc.",
    period: "Sep 2023 — Nov 2024",
    location: "Philippines",
    description:
      "Worked on web application development, contributing to frontend interfaces, backend APIs, and database integration.",
    responsibilities: [
      "Developed user interfaces using React and JavaScript.",
      "Built REST APIs using Node.js and Express.",
      "Worked with SQL databases and Sequelize ORM.",
      "Tested API endpoints using Postman.",
      "Debugged application issues and improved existing features.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "SQL",
      "Postman",
    ],
  },
  {
    id: "03",
    role: "Graphic Design Intern",
    company: "Phosclay Chemical Manufacturing",
    period: "Mar 2023 - Jun 2023",
    location: "Philippines",
    description:
      "Completed on-the-job training as a graphic designer, creating visual materials and developing design skills using Canva.",
    responsibilities: [
      "Created graphic materials and visual content using Canva.",
      "Designed layouts for digital and promotional materials.",
      "Applied basic principles of typography, color, and visual composition.",
      "Incorporated feedback and revisions to improve design outputs.",
    ],
    technologies: ["Canva", "Graphic Design", "Visual Design", "Layout Design"],
  },
  {
    id: "04",
    role: "Capstone Web Developer",
    company: "Undergrad Capstone Project",
    period: "Apr 2021 — Dec 2022",
    location: "Philippines",
    description:
      "Collaborated in developing a capstone project, applying software development principles to build an application and solve a real-world problem.",
    responsibilities: [
      "Contributed to application design and development.",
      "Worked on frontend and backend implementation.",
      "Integrated application components and database functionality.",
      "Participated in debugging and testing.",
      "Collaborated with team members throughout the development process.",
    ],
    technologies: ["JavaScript", "HTML", "PHP", "SQL", "Bootstrap"],
  },
];

export default function WorkHistory() {
  return (
    <section
      id="work"
      className="mx-auto w-full min-h-screen max-w-7xl px-6 py-24 md:px-10 lg:py-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* LEFT CONTENT */}
        <div className="flex flex-col lg:sticky lg:top-32 lg:h-fit">
          <span className="mb-5 text-sm font-medium tracking-[0.25em] text-primary uppercase">
            Career Journey
          </span>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Where I've
            <br />
            <span className="text-primary">worked.</span>
          </h2>

          <p className="mt-6 max-w-md leading-7 text-muted-foreground">
            A look into my professional journey, the roles I've taken, and the
            skills I've developed through experience.
          </p>

          <div className="mt-12 hidden lg:block">
            <p className="text-sm text-muted-foreground">
              Always learning. Always improving.
            </p>
          </div>
        </div>

        {/* RIGHT ACCORDION */}
        <div>
          <Accordion multiple={false} defaultValue={[]} className="w-full">
            {experiences.map((experience) => (
              <AccordionItem
                key={experience.id}
                value={experience.id}
                className="border-b py-3"
              >
                <AccordionTrigger className="py-6 text-left hover:no-underline">
                  <div className="flex flex-1 items-center gap-5 pr-4">
                    <span className="text-sm text-muted-foreground">
                      {experience.id}
                    </span>

                    <div className="flex-1">
                      <h3 className="text-lg font-semibold sm:text-xl">
                        {experience.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {experience.company}
                      </p>
                    </div>

                    <span className="hidden text-xs text-muted-foreground sm:block">
                      {experience.period}
                    </span>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pb-8 pl-9">
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {experience.period} · {experience.location}
                      </p>
                      <p className="mt-4 leading-7 text-muted-foreground">
                        {experience.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-3 text-sm font-semibold">
                        Responsibilities
                      </h4>
                      <ul className="space-y-3">
                        {experience.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-6 text-muted-foreground"
                          >
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-3 text-sm font-semibold">
                        Skills & Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
