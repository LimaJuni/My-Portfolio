"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, User, Images, Award, FileText } from "lucide-react";

const PreviewCard = ({
  title,
  subtitle,
  description,
  href,
  icon: Icon,
  index,
}: {
  title: string;
  subtitle: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="group relative pointer-events-auto"
    >
      <Link href={href} className="block h-full">
        <div className="relative h-full p-8 md:p-10 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-md border border-black/10 dark:border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:bg-white dark:hover:bg-zinc-900 group-hover:border-primary/40">
          <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03] pointer-events-none group-hover:opacity-[0.07] transition-opacity duration-500">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col h-full space-y-5">
            <div className="flex items-start justify-between">
              <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 shadow-sm border border-black/5 dark:border-white/10 group-hover:scale-110 transition-transform duration-500">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <ArrowUpRight className="w-5 h-5 text-primary" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground group-hover:text-primary transition-colors duration-500">
                {subtitle}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-tight leading-none font-display">
                {title}
              </h3>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default function AboutMeHub() {
  const sectionRef = useRef<HTMLElement>(null);

  const items = [
    {
      title: "About Me",
      subtitle: "Bio & Mission",
      description:
        "Learn more about my work across software engineering, DevOps automation, AI integration, and teaching in Yaoundé, Cameroon.",
      href: "/about",
      icon: User,
    },
    {
      title: "Gallery",
      subtitle: "Visual Archive",
      description:
        "Explore curated snapshots of teaching labs, AI & EdTech builds, and infrastructure systems in action.",
      href: "/gallery",
      icon: Images,
    },
    {
      title: "Achievements",
      subtitle: "Credentials & Honors",
      description:
        "Browse certifications, engineering milestones, and academic mentorship highlights with interactive physics.",
      href: "/achievements",
      icon: Award,
    },
    {
      title: "Resume",
      subtitle: "Interactive CV",
      description:
        "View and download my full resume directly in the embedded PDF viewer.",
      href: "/resume",
      icon: FileText,
    },
  ];

  return (
    <section
      id="explore"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
            Explore More
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            Beyond the Code
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item, idx) => (
            <PreviewCard key={item.title} {...item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
