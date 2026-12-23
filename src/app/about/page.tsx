"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Server, Sparkles, GraduationCap, MapPin, Mail, Github, Linkedin } from "lucide-react";
import { WarpBackground } from "@/components/ui/warp-background";
import AboutMeHub from "@/components/sections/AboutMeHub";
import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "Designing and building modern, scalable web applications with Next.js, React, TypeScript, Node.js, and Python backed by PostgreSQL and MongoDB.",
  },
  {
    icon: Server,
    title: "DevOps & Infrastructure",
    description:
      "Automating deployments, containerization, CI/CD pipelines, Nginx reverse proxies, and Linux server operations for reliable production systems.",
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description:
      "Applying LLMs and intelligent automation to solve real-world problems—powering platforms like TchOn and Algo Tutor with practical AI workflows.",
  },
  {
    icon: GraduationCap,
    title: "Teaching & Mentorship",
    description:
      "Helping students master programming, algorithms, and Cameroon GCE examinations through classroom teaching and tools like EduCam.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24">
      <section className="relative overflow-hidden py-20 md:py-28">
        <WarpBackground className="border-none rounded-none p-0 bg-transparent">
          <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-6 rounded-3xl border border-border/60 bg-background/85 backdrop-blur-xl p-8 md:p-14 shadow-2xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" />
                {portfolioData.personal.location}
              </div>

              <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                {portfolioData.personal.name}
              </h1>

              <p className="text-lg md:text-xl font-medium text-primary/90">
                {portfolioData.personal.title}
              </p>

              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                {portfolioData.personal.bio}
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link href="/contact">
                  <Button className="gap-2">
                    Get in Touch <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/resume">
                  <Button variant="outline">View Resume</Button>
                </Link>
                <Link href="https://github.com/LimaJuni" target="_blank">
                  <Button variant="outline" className="gap-2">
                    <Github className="w-4 h-4" /> GitHub
                  </Button>
                </Link>
                <Link
                  href="https://www.linkedin.com/in/ewear-lima-junior"
                  target="_blank"
                >
                  <Button variant="outline" className="gap-2">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </Button>
                </Link>
                <Link href={`mailto:${portfolioData.personal.email}`}>
                  <Button variant="ghost" className="gap-2">
                    <Mail className="w-4 h-4" /> {portfolioData.personal.email}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </WarpBackground>
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
            Core Focus
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            What I Build & Teach
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur-sm p-8 hover:border-primary/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                <pillar.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <AboutMeHub />
    </main>
  );
}
