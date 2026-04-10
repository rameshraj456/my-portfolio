"use client";

import { useEffect, useMemo, useState } from "react";

const site = {
  name: "Rajpurohit Ramesh",
  role: "AI Engineer",
  bio: "Analytical software engineer focused on AI systems, backend APIs, and scalable product development.",
  email: "rameshraj2455@gmail.com",
  github: "https://github.com/rameshraj456",
  linkedin: "https://www.linkedin.com/in/ramesh-raj-purohit-746251285",
  resumeLink: "/resume.pdf",
  leetcode: "https://leetcode.com/u/ramesh_raj19/",
  code360: "https://www.naukri.com/code360/profile/0773bbcf-b23c-447c-b177-922c1c5bec49",
  gfg: "https://www.geeksforgeeks.org/profile/ramesh_raj19?tab=activity",
};

const featuredProjects = [
  {
    title: "Home Price Predictor",
    slug: "home-price-predictor",
    category: "Machine Learning",
    description:
      "End-to-end ML web app for Bangalore home price prediction with model inference, preprocessing, and a clean front-end.",
    stack: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Amazoan Web Clone",
    slug: "amazoanwebclone",
    category: "Full-Stack",
    description:
      "MERN-style e-commerce clone with client-server separation, secure auth flow, and deployment-ready structure.",
    stack: ["JavaScript", "React", "Express", "Node.js", "MongoDB"],
  },
];

const certificates = [
  {
    title: "OCI 2025 Certified Generative AI Professional",
    meta: "Oracle Cloud Infrastructure",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=4CAC72B023A20DB891E15E4328768235A1AB77FF0E64625BDBA15C664E3BCDBF",
  },
  {
    title: "OCI 2025 Certified AI Foundations Associate",
    meta: "Oracle Cloud Infrastructure",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=BA91784F31EC97B0A17D643B586B525B111EF0DEE0E06356C307811F5355269C",
  },
];

const skillClusters = [
  {
    label: "AI Engineering",
    items: ["LangGraph", "LLM workflows", "RAG", "Prompt orchestration"],
  },
  {
    label: "Backend",
    items: ["FastAPI", "REST APIs", "Microservices", "Deployment"],
  },
  {
    label: "Programming",
    items: ["Python", "C++", "JavaScript", "Problem solving"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Oracle SQL", "Schema design", "Optimization"],
  },
];

const stats = [
  ["700+", "DSA problems solved"],
  ["2", "Featured projects"],
  ["2", "Oracle certifications"],
  ["Top 1%", "TS EAMCET rank"],
];

function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-[0.3em] text-white/45">{eyebrow}</div>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-4 text-base leading-7 text-white/65 md:text-lg">{subtitle}</p> : null}
    </div>
  );
}

function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs text-white/75">
      {children}
    </span>
  );
}

function NavButton({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition ${
        active ? "bg-white text-black" : "text-white/70 hover:bg-white/5 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function Header({ path }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/80 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <button onClick={() => navigate("/")} className="text-left">
          <div className="text-sm font-semibold tracking-[0.22em] text-white">{site.name}</div>
          <div className="mt-1 text-xs text-white/50">{site.role}</div>
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          <NavButton active={path === "/"} onClick={() => navigate("/")}>Home</NavButton>
          <NavButton active={path === "/projects" || path.startsWith("/projects/")} onClick={() => navigate("/projects")}>Projects</NavButton>
          <NavButton active={path === "/skills"} onClick={() => navigate("/skills")}>Skills</NavButton>
          <NavButton active={path === "/about"} onClick={() => navigate("/about")}>About</NavButton>
          <NavButton active={path === "/certificates"} onClick={() => navigate("/certificates")}>Certificates</NavButton>
          <NavButton active={path === "/contact"} onClick={() => navigate("/contact")}>Contact</NavButton>
          <a
            href={site.resumeLink}
            className="ml-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.02] hover:bg-white/90"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.22),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.18),_transparent_25%),linear-gradient(to_bottom,_#050816,_#070b14_50%,_#050816)]" />
      <div className="absolute left-[-80px] top-40 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
      <div className="absolute right-[-60px] top-28 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-6 md:py-24">
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/75">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Open to AI/Software roles
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-white md:text-7xl md:leading-[0.95]">
            Building AI systems with clean backend engineering and sharp product thinking.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            I design software that feels modern, works reliably, and scales well. My focus is on AI workflows,
            backend APIs, database systems, and practical engineering that solves real problems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/projects")}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-white/90"
            >
              Explore Projects
            </button>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/8"
            >
              GitHub Profile
            </a>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(([value, label]) => (
              <GlassCard key={label} className="p-5">
                <div className="text-3xl font-semibold text-white">{value}</div>
                <div className="mt-1 text-sm text-white/55">{label}</div>
              </GlassCard>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full border border-white/10 bg-white/[0.04] blur-0" />
          <GlassCard className="relative overflow-hidden p-6 md:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(14,165,233,0.22),transparent_30%)]" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-white/50">Portfolio Snapshot</div>
                  <div className="mt-2 text-2xl font-semibold text-white">AI Engineer</div>
                </div>
                <div className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  Available
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {[
                  ["FastAPI", "Production APIs"],
                  ["LangGraph", "Agent workflows"],
                  ["Python + C++", "Core engineering"],
                  ["PostgreSQL + Oracle SQL", "Data systems"],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
                    <div className="text-sm font-medium text-white">{title}</div>
                    <div className="mt-1 text-xs leading-6 text-white/55">{text}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                <div className="text-xs uppercase tracking-[0.25em] text-white/40">Current Focus</div>
                <p className="mt-3 text-lg leading-8 text-white/75">
                  AI-assisted backend systems, model workflows, and thoughtful user experiences.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow="Selected Work"
        title="Projects that show range, depth, and execution."
        subtitle="Each project page can highlight the problem, approach, tech stack, and outcomes in a way recruiters can scan quickly."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <GlassCard key={project.slug} className="group p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-white/40">{project.category}</div>
                <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">{project.title}</h3>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-white/55">
                0{index + 1}
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/65">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate(`/projects/${project.slug}`)}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-white/90"
              >
                Open Case Study
              </button>
              <a
                href={project.slug === "home-price-predictor" ? "https://github.com/rameshraj456/home-price-predictor" : "https://github.com/rameshraj456/AmazoanWebClone"}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/8"
              >
                View GitHub
              </a>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function ProjectDetailPage({ slug }) {
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) return <div className="mx-auto max-w-4xl px-4 py-16 text-white">Project not found.</div>;

  const content =
    slug === "home-price-predictor"
      ? {
          overview:
            "An end-to-end home price prediction app that combines data preprocessing, ML inference, and a polished web interface.",
          bullets: [
            "Built with a Flask backend and a trained model pipeline.",
            "Highlights feature engineering, prediction serving, and deployment-ready structure.",
            "A great project to explain your ML workflow in interviews.",
          ],
        }
      : {
          overview:
            "A full-stack e-commerce clone that demonstrates frontend structure, backend integration, and practical UI engineering.",
          bullets: [
            "Shows MERN stack implementation and component-driven UI.",
            "Useful for discussing auth flow, state handling, and API integration.",
            "Strong proof of hands-on product development ability.",
          ],
        };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <button onClick={() => navigate("/projects")} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75 hover:bg-white/8">
        ← Back to Projects
      </button>

      <GlassCard className="mt-6 p-6 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-white/40">Case Study</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-6xl">{project.title}</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/65">{content.overview}</p>

            <div className="mt-8 space-y-3">
              {content.bullets.map((item) => (
                <div key={item} className="rounded-[1.25rem] border border-white/10 bg-black/20 p-4 text-white/75">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <GlassCard className="p-6">
              <div className="text-sm uppercase tracking-[0.22em] text-white/40">GitHub</div>
              <a href={slug === "home-price-predictor" ? "https://github.com/rameshraj456/home-price-predictor" : "https://github.com/rameshraj456/AmazoanWebClone"} target="_blank" rel="noreferrer" className="mt-4 block break-all text-base text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                {slug === "home-price-predictor" ? "github.com/rameshraj456/home-price-predictor" : "github.com/rameshraj456/AmazoanWebClone"}
              </a>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="text-sm uppercase tracking-[0.22em] text-white/40">What this proves</div>
              <ul className="mt-4 space-y-3 text-white/70">
                <li>• Solid software engineering fundamentals</li>
                <li>• Ability to build and ship usable systems</li>
                <li>• Comfortable with both backend logic and UI structure</li>
              </ul>
            </GlassCard>
          </div>
        </div>
      </GlassCard>
    </section>
  );
}

function SkillsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow="Core Strengths"
        title="Skills presented like a real product page, not a resume dump."
        subtitle="Keep the design structured and easy to scan. Recruiters should understand your stack in a few seconds."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {skillClusters.map((group) => (
          <GlassCard key={group.label} className="p-6">
            <h3 className="text-xl font-semibold text-white">{group.label}</h3>
            <div className="mt-5 space-y-3">
              {group.items.map((item) => (
                <div key={item} className="rounded-[1.25rem] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow="About"
        title="A crisp professional story with confidence and clarity."
        subtitle="This section should sound human, direct, and technical enough to make your profile memorable."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <GlassCard className="p-6 md:p-8">
          <p className="text-base leading-8 text-white/70 md:text-lg">
            {site.bio} I enjoy building AI-powered experiences, backend systems, and interfaces that feel modern,
            responsive, and useful. My work blends software engineering fundamentals with a practical product mindset.
          </p>
          <p className="mt-4 text-base leading-8 text-white/70 md:text-lg">
            I like taking projects from idea to deployment, with attention to structure, readability, and real-world usability.
          </p>
        </GlassCard>

        <GlassCard className="p-6 md:p-8">
          <div className="text-xs uppercase tracking-[0.24em] text-white/40">Quick Highlights</div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              "AI workflows",
              "Backend APIs",
              "ML deployment",
              "Database design",
              "Problem solving",
              "Clean UI systems",
            ].map((item) => (
              <div key={item} className="rounded-[1.25rem] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75">
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function CertificatesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow="Certificates"
        title="Credentials that support the AI profile."
        subtitle="The certificate section should look premium and build trust fast."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {certificates.map((cert) => (
          <GlassCard key={cert.title} className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-white/40">{cert.meta}</div>
                <h3 className="mt-3 text-2xl font-semibold text-white">{cert.title}</h3>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-white/55">
                Verified
              </div>
            </div>
            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-white/90"
            >
              View Badge
            </a>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function ResumePage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow="Resume"
        title="Keep the resume page simple, elegant, and useful."
        subtitle="Recruiters should be able to download your PDF immediately without friction."
      />
      <GlassCard className="mt-10 p-6 md:p-8">
        <p className="max-w-3xl text-base leading-8 text-white/70 md:text-lg">
          Your resume PDF is ready to be linked here. Put the file at <code className="rounded bg-black/30 px-2 py-1">public/resume.pdf</code>.
        </p>
        <a
          href={site.resumeLink}
          className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-white/90"
        >
          Download Resume
        </a>
      </GlassCard>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow="Contact"
        title="Make it easy to reach you."
        subtitle="A clean contact block finishes the portfolio with polish and makes the whole site feel complete."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <GlassCard className="p-6 md:p-8">
          <div className="space-y-4 text-white/75">
            <div>Email: <a className="underline decoration-white/30 underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></div>
            <div>GitHub: <a className="underline decoration-white/30 underline-offset-4" href={site.github} target="_blank" rel="noreferrer">{site.github}</a></div>
            <div>LinkedIn: <a className="underline decoration-white/30 underline-offset-4" href={site.linkedin} target="_blank" rel="noreferrer">{site.linkedin}</a></div>
            <div>LeetCode: <a className="underline decoration-white/30 underline-offset-4" href={site.leetcode} target="_blank" rel="noreferrer">{site.leetcode}</a></div>
            <div>Code 360: <a className="underline decoration-white/30 underline-offset-4" href={site.code360} target="_blank" rel="noreferrer">{site.code360}</a></div>
            <div>GeeksforGeeks: <a className="underline decoration-white/30 underline-offset-4" href={site.gfg} target="_blank" rel="noreferrer">{site.gfg}</a></div>
          </div>
        </GlassCard>

        <GlassCard className="p-6 md:p-8">
          <div className="text-xs uppercase tracking-[0.24em] text-white/40">Best next step</div>
          <h3 className="mt-3 text-3xl font-semibold text-white">Add screenshots and small case study text.</h3>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/65">
            That will make the portfolio feel far more premium and help recruiters understand your projects quickly.
          </p>
          <button
            onClick={() => navigate("/projects")}
            className="mt-8 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-white/90"
          >
            See Projects Again
          </button>
        </GlassCard>
      </div>
    </section>
  );
}

export default function Page() {
  const [path, setPath] = useState("/");

  useEffect(() => {
    const sync = () => setPath(window.location.pathname || "/");
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const view = useMemo(() => {
    if (path === "/" || path === "") return <Hero />;
    if (path === "/projects") return <ProjectsPage />;
    if (path === "/projects/home-price-predictor") return <ProjectDetailPage slug="home-price-predictor" />;
    if (path === "/projects/amazoanwebclone") return <ProjectDetailPage slug="amazoanwebclone" />;
    if (path === "/skills") return <SkillsPage />;
    if (path === "/about") return <AboutPage />;
    if (path === "/certificates") return <CertificatesPage />;
    if (path === "/resume") return <ResumePage />;
    if (path === "/contact") return <ContactPage />;
    return <Hero />;
  }, [path]);

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <Header path={path} />
      <main>{view}</main>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between md:px-6">
          <div>© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
          <div className="flex flex-wrap gap-4">
            <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={`mailto:${site.email}`} className="hover:text-white">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
