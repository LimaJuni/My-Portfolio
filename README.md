<div align="center">

# Ewear Lima Augustine tah Junior

### Software Engineer · DevOps Engineer · AI Engineer

**Building intelligent software, automating infrastructure, and developing scalable digital solutions.**

Yaoundé, Cameroon

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./THIRD_PARTY_NOTICES.md)

[![GitHub](https://img.shields.io/badge/GitHub-LimaJuni-181717?style=flat-square&logo=github)](https://github.com/LimaJuni)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ewear_Lima_Junior-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/ewear-lima-junior)
[![Email](https://img.shields.io/badge/Email-tahjunior028%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:tahjunior028@gmail.com)

<br />

<img src="./public/assets/projects-screenshots/tchon/cover.jpg" alt="TchOn AI Platform Preview" width="48%" />
<img src="./public/assets/projects-screenshots/algotutor/cover.jpg" alt="Algo Tutor Preview" width="48%" />

</div>

---

## About

Software Engineer specializing in **DevOps engineering**, **AI integration**, and **full-stack application development**. Passionate about designing, building, deploying, and maintaining modern software solutions.

Experienced in working with cloud infrastructure, backend systems, databases, containerization, automation, and AI-powered applications. Focused on solving real-world problems through technology, building scalable systems, and exploring innovative approaches to software engineering.

---

## Architecture & Routes

This portfolio blends the strongest open-source components from two MIT-licensed Next.js 16 portfolios—[`Naresh-Khatri/3d-portfolio`](https://github.com/Naresh-Khatri/3d-portfolio) and [`Arfazrll/PersonalBlog`](https://github.com/Arfazrll/PersonalBlog)—unified into a single production application.

| Route | Highlights | Source |
| :--- | :--- | :--- |
| **`/`** | Hero section, interactive **3D Keyboard** skills showcase, Experience timeline, Featured Projects, Explore hub, and quick Contact form | `3d-portfolio` + `PersonalBlog` |
| **`/about`** | WarpBackground bio hero, core engineering & teaching pillars, and navigation hub | `PersonalBlog` |
| **`/gallery`** | Editorial `ManifestoHero`, `CleanFilmGrid` visual archive, `GLSLHills` shader, and engineering showcase | `PersonalBlog` |
| **`/achievements`** | `CertificateHeroScroll` parallax collage, `FallingText` physics, and searchable/filterable milestone archive | `PersonalBlog` |
| **`/resume`** | Embedded interactive PDF viewer (`react-pdf`) with direct download and full-tab preview | `PersonalBlog` |
| **`/contact`** | Interactive 3D physics **Lanyard** ID badge (`@react-three/rapier`), marquee social cards, FAQ accordion, and contact form | `PersonalBlog` |

---

## Featured Projects

<table>
  <tr>
    <td width="50%">
      <h3>TchOn</h3>
      <p><strong>AI &amp; EdTech</strong> — AI-powered educational document generation platform helping educators craft structured lesson plans, quizzes, rubrics, and study guides.</p>
      <img src="./public/assets/projects-screenshots/tchon/cover.jpg" alt="TchOn" width="100%" />
    </td>
    <td width="50%">
      <h3>EduCam</h3>
      <p><strong>EdTech Platform</strong> — Cameroon-focused GCE O-Level &amp; A-Level examination preparation platform with past papers, mock simulators, and readiness analytics.</p>
      <img src="./public/assets/projects-screenshots/educam/cover.jpg" alt="EduCam" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>Algo Tutor</h3>
      <p><strong>AI &amp; Computer Science</strong> — AI-assisted programming education platform pairing visual algorithm execution graphs with step-by-step tutoring hints.</p>
      <img src="./public/assets/projects-screenshots/algotutor/cover.jpg" alt="Algo Tutor" width="100%" />
    </td>
    <td width="50%">
      <h3>CloudCore Infrastructure</h3>
      <p><strong>DevOps &amp; Cloud</strong> — Containerized multi-service deployments, automated CI/CD pipelines, Nginx reverse proxies, and cluster observability dashboards.</p>
      <img src="./public/assets/projects-screenshots/devops-infra/cover.jpg" alt="CloudCore Infrastructure" width="100%" />
    </td>
  </tr>
</table>

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript
- **Styling & UI:** Tailwind CSS 3.4, Radix UI / shadcn/ui, `lucide-react`, `Space Grotesk` + `Unbounded` typography
- **3D & Motion:** Three.js, React Three Fiber, `@react-three/drei`, `@react-three/rapier`, `@chibi3d/runtime`, GSAP, Framer Motion / Motion, Lenis smooth scroll, `matter-js`
- **Features:** `react-pdf` viewer, `next-intl` i18n provider, `next-themes` dark/light mode, Resend & Nodemailer contact API routes

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.9.0`
- **pnpm** `>= 10` (recommended)

### Local Development

```bash
git clone https://github.com/LimaJuni/My-Portfolio.git
cd My-Portfolio
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm typecheck
pnpm build
pnpm start
```

### Optional Environment Variables

Copy `.env.example` to `.env.local` if you want to enable email delivery or analytics:

```env
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_GA_ID=
UMAMI_SITE_ID=
```

*(The portfolio builds and runs cleanly even without `.env.local` configured.)*

---

## Easy Customization

| What to update | Where to edit |
| :--- | :--- |
| Name, bio, tagline, social links | `src/data/config.ts` & `src/data/portfolio.ts` |
| Featured projects & screenshots | `src/data/projects.tsx` & `public/assets/projects-screenshots/` |
| Experience & 3D keyboard skills | `src/data/constants.ts` |
| Resume PDF | Replace `public/resume.pdf` with your latest CV |
| Gallery visuals | Add/remove images in `public/gallery/` |
| Achievement certificates | Replace SVGs in `public/certificates/` & update `src/data/portfolio.ts` |
| 3D Lanyard ID card artwork | Replace `public/lanyard/desain-kartu.jpg` |

---

## Credits & License

Built with MIT-licensed open-source code from:

- **[Naresh-Khatri/3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio)** — MIT License (`LICENSE_3D_PORTFOLIO`)
- **[Arfazrll/PersonalBlog](https://github.com/Arfazrll/PersonalBlog)** — MIT License (`LICENSE_PERSONAL_BLOG`)

See [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) for full attribution details.

---

<div align="center">
  <sub>Made by <strong>Ewear Lima Augustine tah Junior</strong> · Yaoundé, Cameroon</sub>
</div>
