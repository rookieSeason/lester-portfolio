"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { SiGithub, SiFacebook, SiInstagram } from "react-icons/si";
import { ImLinkedin } from "react-icons/im";
import { FaDiscord } from "react-icons/fa";

const socials = [
  { name: "GitHub", icon: SiGithub, url: "https://github.com/rookieSeason" },
  { name: "LinkedIn", icon: ImLinkedin, url: "https://linkedin.com/" },
  { name: "Facebook", icon: SiFacebook, url: "https://facebook.com/" },
  { name: "Instagram", icon: SiInstagram, url: "https://instagram.com/" },
  { name: "Discord", icon: FaDiscord, url: "" },
];

const images = [
  {
    src: "/profile1.jpg",
    alt: "Profile image 1",
  },
  {
    src: "/profile2.jpg",
    alt: "Profile image 2",
  },
];

export default function Hero() {
  return (
    <section className="min-h-svh flex items-center py-16 md:py-20">
      <div className="container mx-auto w-full px-5 sm:px-8 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT: INTRODUCTION */}
          <div className="flex flex-col items-start space-y-5">
            <p className="text-xs sm:text-sm text-muted-foreground tracking-[0.2em]">
              HELLO, I'M
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
              Lester John
              <br />
              Gatpolintan
            </h1>

            <h2 className="text-base sm:text-lg text-muted-foreground">
              Content Moderator | Former Web Developer | QA Automation
              Enthusiast
            </h2>

            <p className="max-w-md text-xs sm:text-base text-muted-foreground leading-relaxed">
              Currently working in Content Moderation, with a background in Web
              Development and hands-on experience in QA Automation. Passionate
              about technology, software quality, automated testing, and
              creating reliable digital experiences.
            </p>

            <div className="flex items-center gap-x-4">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT: CAROUSEL */}
          <div className="w-full min-w-0 flex justify-center">
            <Carousel
              opts={{
                align: "center",
                loop: true,
                watchDrag: false,
              }}
              className="w-full max-w-2xl mx-auto"
            >
              <CarouselContent>
                <CarouselItem className="basis-full">
                  <div className="relative h-112.5 w-full">
                    {images.map((image, index) => (
                      <div
                        key={image.src}
                        className={`absolute w-44 md:w-60
                  ${
                    index === 0
                      ? "left-[10%] top-[10%] animate-float -rotate-12"
                      : "right-[10%] bottom-[10%] animate-float-delayed rotate-12"
                  }`}
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full aspect-3/4 rounded-2xl object-cover shadow-2xl"
                        />
                      </div>
                    ))}
                  </div>
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}
