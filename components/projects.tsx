"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";

const projects = [
  {
    id: "01",
    title: "Login Automation",
    category: "Test Automation",
    year: "2025",
    overview:
      "An automated login testing project built to validate authentication functionality and verify different login scenarios. The project focuses on identifying potential issues and ensuring that the login process behaves as expected.",
    features: [
      "Automated valid and invalid login scenarios",
      "Validated login functionality and error handling",
      "Implemented reusable automation scripts",
      "Organized test scenarios for easier maintenance",
    ],
    technologies: ["JavaScript", "Selenium", "Edge WebDriver"],
    github: "https://github.com/rookieSeason/login-automation-selenium",
  },
  {
    id: "02",
    title: "E-commerce Testing",
    category: "Test Automation",
    year: "2025",
    overview:
      "An e-commerce automation project focused on testing essential shopping workflows. It covers the user journey from authentication and product selection to cart management and checkout.",
    features: [
      "Automated login and logout functionality",
      "Tested product selection and cart management",
      "Validated checkout workflow",
      "Applied Page Object Model for test organization",
    ],
    technologies: ["JavaScript", "Cypress", "Page Object Model"],
    github: "https://github.com/rookieSeason/login-automation-cypress",
  },
  {
    id: "03",
    title: "Capstone Project",
    category: "Web Development",
    year: "2022",
    overview:
      "An academic capstone project focused on developing a web-based application. It provided hands-on experience in application development, implementing functional features, and working with database integration.",
    features: [
      "Developed application user interfaces",
      "Implemented application functionality",
      "Integrated database operations",
      "Collaborated on application development",
    ],
    technologies: ["React", "Node.js", "Express", "SQL"],
    github: "",
  },
];

export default function Projects() {
  const [activeProjectId, setActiveProjectId] = useState<string[]>([]);
  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden px-6 py-24 sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          {/* LEFT SIDE: PROJECT LIST */}
          <div className="order-2 min-w-0 lg:order-1">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-sm font-semibold tracking-widest uppercase">
                Project List
              </h3>

              <span className="text-xs text-muted-foreground">
                {projects.length} Projects
              </span>
            </div>

            <Accordion
              multiple={false}
              value={activeProjectId}
              onValueChange={(value) => {
                setActiveProjectId(value as string[]);
              }}
            >
              {projects.map((project) => (
                <AccordionItem
                  key={project.id}
                  value={project.id}
                  className="border-b border-border"
                >
                  {/* PROJECT TITLE */}
                  <AccordionTrigger className="py-6 text-left hover:no-underline">
                    <div className="flex flex-1 items-center gap-4 pr-4">
                      <span className="text-sm text-muted-foreground">
                        {project.id}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-base font-semibold transition-colors sm:text-lg">
                          {project.title}
                        </h4>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {project.category} · {project.year}
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>

                  {/* PROJECT DETAILS */}
                  <AccordionContent className="pb-6 pl-10">
                    {/* OVERVIEW */}
                    <div>
                      <h5 className="mb-2 text-xs font-semibold tracking-widest uppercase">
                        Overview
                      </h5>

                      <p className="text-sm leading-7 text-muted-foreground">
                        {project.overview}
                      </p>
                    </div>

                    {/* KEY FEATURES */}
                    <div className="mt-6">
                      <h5 className="mb-3 text-xs font-semibold tracking-widest uppercase">
                        Key Features
                      </h5>

                      <ul className="space-y-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-3 text-sm leading-6 text-muted-foreground"
                          >
                            <span className="text-primary">—</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* TECHNOLOGIES */}
                    <div className="mt-6">
                      <h5 className="mb-3 text-xs font-semibold tracking-widest uppercase">
                        Technologies
                      </h5>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* GITHUB LINK */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
                      >
                        <SiGithub className="size-4" />
                        View on GitHub
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <p className="mt-6 text-xs leading-6 text-muted-foreground">
              Explore my projects by selecting an item from the archive.
            </p>
          </div>

          {/* RIGHT SIDE: SECTION HEADER */}
          <div className="order-1 min-w-0 lg:order-2">
            <div className="mb-16">
              <span className="mb-4 inline-block rounded-md border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-widest text-primary uppercase">
                Portfolio
              </span>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                What I've <span className="text-primary">Built.</span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                A curated collection of my work across web development, software
                testing, and test automation. Each project highlights my
                hands-on experience in building applications, exploring testing
                methodologies, solving technical challenges, and developing
                practical solutions. Select a project to explore its overview,
                key features, and the technologies and tools used throughout its
                development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
