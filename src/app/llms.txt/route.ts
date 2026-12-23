import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (source: ${p.github})` : "";
    return `- [${p.title}](${p.live}): ${p.category}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    config.subtagline,
    `Location: ${config.location}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Experience",
    "",
    ...experience,
    "## Pages",
    "",
    `- [About](/about)`,
    `- [Gallery](/gallery)`,
    `- [Achievements](/achievements)`,
    `- [Resume](/resume)`,
    `- [Contact](/contact)`,
    "",
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
