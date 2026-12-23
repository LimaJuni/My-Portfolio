import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  react: brand("React", "react-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  openai: brand("AI / LLMs", "openai-mono.svg"),
  linux: brand("Linux", "linux-mono.svg"),
  nginx: brand("Nginx", "nginx-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "tchon",
    category: "AI & EdTech",
    title: "TchOn",
    src: `${BASE_PATH}/tchon/cover.jpg`,
    screenshots: ["cover.jpg"],
    live: "https://github.com/LimaJuni",
    github: "https://github.com/LimaJuni",
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.docker,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            <strong>TchOn</strong> is an AI-powered educational document
            generation platform engineered to help teachers and educators craft
            structured lesson plans, assessments, quizzes, rubrics, and study
            guides in a fraction of the usual preparation time.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 font-mono text-sm">
            <li>
              AI-assisted generation of curriculum-aligned lesson plans,
              worksheets, and quiz banks with export-ready formatting.
            </li>
            <li>
              Clean educator workspace with customizable tone, difficulty, and
              class duration settings.
            </li>
            <li>
              Built with scalable backend APIs, persistent document storage, and
              containerized deployment workflows.
            </li>
          </ul>
          <div className="mt-6">
            <SlideShow images={[`${BASE_PATH}/tchon/cover.jpg`]} />
          </div>
        </div>
      );
    },
  },
  {
    id: "educam",
    category: "EdTech Platform",
    title: "EduCam",
    src: `${BASE_PATH}/educam/cover.jpg`,
    screenshots: ["cover.jpg"],
    live: "https://github.com/LimaJuni",
    github: "https://github.com/LimaJuni",
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.prisma,
        PROJECT_SKILLS.docker,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            <strong>EduCam</strong> is a Cameroon-focused GCE examination
            preparation platform designed to empower O-Level and A-Level
            students with organized past papers, mock exam simulators, syllabus
            tracking, and performance analytics.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 font-mono text-sm">
            <li>
              Tailored for the Cameroon GCE curriculum across Mathematics,
              Physics, Computer Science, and Chemistry.
            </li>
            <li>
              Interactive exam readiness overview showing syllabus coverage,
              mock averages, and targeted study streaks.
            </li>
            <li>
              Engineered for fast loading and responsive access on both desktop
              and mobile devices.
            </li>
          </ul>
          <div className="mt-6">
            <SlideShow images={[`${BASE_PATH}/educam/cover.jpg`]} />
          </div>
        </div>
      );
    },
  },
  {
    id: "algotutor",
    category: "AI & Computer Science",
    title: "Algo Tutor",
    src: `${BASE_PATH}/algotutor/cover.jpg`,
    screenshots: ["cover.jpg"],
    live: "https://github.com/LimaJuni",
    github: "https://github.com/LimaJuni",
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.mongo,
        PROJECT_SKILLS.docker,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            <strong>Algo Tutor</strong> is an AI-assisted programming education
            platform that pairs a clean coding workspace and visual algorithm
            execution graphs with a step-by-step AI tutor to help students truly
            understand problem solving rather than memorizing solutions.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 font-mono text-sm">
            <li>
              Visualizes call stacks, recursion trees, and graph traversals
              step-by-step alongside Python code.
            </li>
            <li>
              Context-aware AI tutor delivers progressive hints, explanations,
              and debugging nudges.
            </li>
            <li>
              Built directly out of real classroom mentoring needs in Yaoundé.
            </li>
          </ul>
          <div className="mt-6">
            <SlideShow images={[`${BASE_PATH}/algotutor/cover.jpg`]} />
          </div>
        </div>
      );
    },
  },
  {
    id: "devops-infra",
    category: "DevOps & Cloud",
    title: "CloudCore Infrastructure",
    src: `${BASE_PATH}/devops-infra/cover.jpg`,
    screenshots: ["cover.jpg"],
    live: "https://github.com/LimaJuni",
    github: "https://github.com/LimaJuni",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.python,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            <strong>CloudCore Infrastructure</strong> represents my DevOps and
            infrastructure engineering work: containerized multi-service
            deployments, automated CI/CD pipelines, reverse-proxy networking,
            observability, and resilient Linux server operations.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 space-y-2 font-mono text-sm">
            <li>
              Dockerized application stacks with Nginx reverse proxying, SSL
              automation, and zero-downtime rollout patterns.
            </li>
            <li>
              CI/CD automation pipelines enforcing builds, linting, and smooth
              environment promotion.
            </li>
            <li>
              Infrastructure monitoring covering resource utilization, container
              health, and real-time log aggregation.
            </li>
          </ul>
          <div className="mt-6">
            <SlideShow images={[`${BASE_PATH}/devops-infra/cover.jpg`]} />
          </div>
        </div>
      );
    },
  },
];

export default projects;
