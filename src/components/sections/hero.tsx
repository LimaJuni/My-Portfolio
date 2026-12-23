import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Github, Linkedin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-32 sm:pb-16 md:px-20 lg:px-24 xl:px-28 md:pt-28 md:pb-16"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.06}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  Hi, I am
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={0.14}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "-ml-[4px] leading-[1.02] text-transparent text-slate-800 text-left",
                        "font-bold text-5xl md:text-6xl lg:text-7xl xl:text-8xl",
                        "cursor-default text-edge-outline font-display "
                      )}
                    >
                      Ewear
                      <br className="md:block" />
                      Lima Jr.
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    {config.author}
                  </TooltipContent>
                </Tooltip>
              </Blur>
              <Blur animate={!isLoading} delay={0.22}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-sm sm:text-base md:text-lg text-slate-600 dark:text-zinc-300",
                    "cursor-default bg-clip-text"
                  )}
                >
                  {config.tagline}
                </p>
              </Blur>
              <Blur animate={!isLoading} delay={0.3}>
                <p
                  className={cn(
                    "md:self-start mt-2 max-w-md text-xs sm:text-sm text-slate-500 dark:text-zinc-400",
                    "cursor-default"
                  )}
                >
                  {config.subtagline} · {config.location}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link href={"/resume"} className="flex-1">
                <Box animate={!isLoading} delay={0.38}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={20} />
                    <p>View Resume</p>
                  </Button>
                </Box>
              </Link>
              <div className="md:self-start flex gap-3">
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <Link href={"/contact"}>
                      <Button
                        variant={"outline"}
                        className="block w-full overflow-hidden"
                      >
                        Hire Me
                      </Button>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>Let&apos;s build something great!</p>
                  </TooltipContent>
                </Tooltip>
                <div className="flex items-center h-full gap-2">
                  <Link
                    href={config.social.github}
                    target="_blank"
                    className="cursor-can-hover"
                    aria-label="GitHub"
                  >
                    <Button variant={"outline"}>
                      <SiGithub size={20} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    className="cursor-can-hover"
                    aria-label="LinkedIn"
                  >
                    <Button variant={"outline"}>
                      <SiLinkedin size={20} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
