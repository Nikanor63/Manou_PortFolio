"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import gsap from "gsap";

// ——— Infos perso (à modifier ici, un seul endroit) ———
const EMAIL = "louaprincemmanuel@gmail.com";
const GITHUB_URL = "https://github.com/Nikanor63";
const LINKEDIN_URL = ""; // ← colle ton lien LinkedIn ici, le bouton apparaîtra tout seul

type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  role: string;
  stack: string[];
  status: string;
  year: string;
  tone: string;
  shape: string;
  href?: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "BaraShap",
    type: "Plateforme d’emploi en ligne",
    description:
      "Un site qui permet de trouver du travail en ligne en codant. J’ai participé à sa création en équipe.",
    role: "Développement du frontend",
    stack: ["Next.js", "React", "Tailwind"],
    status: "EN LIGNE",
    year: "2025",
    tone: "bg-[#2854c5] text-white",
    shape: "",
    href: "https://barashap.com",
  },
  {
    number: "02",
    name: "BaraShap V2 · Éditeur de CV",
    type: "Éditeur visuel & templates",
    description:
      "Créer son CV directement sur le site, seul ou avec l’aide de l’IA. J’ai conçu un éditeur inspiré de Canva, avec mon propre style : placement libre des blocs, templates et personnalisation.",
    role: "Conception de l’éditeur et du frontend",
    stack: ["Next.js", "React", "IA"],
    status: "EN COURS",
    year: "2026",
    tone: "bg-[var(--coral)] text-[var(--ink)]",
    shape: "art-shape-coral",
  },
  {
    number: "03",
    name: "Réservation d’hôtel",
    type: "Application full-stack",
    description:
      "Mon terrain d’entraînement pour le backend : API, base de données, authentification et gestion des réservations.",
    role: "Conception et développement complets",
    stack: ["Next.js", "API", "Base de données"],
    status: "EN COURS",
    year: "2026",
    tone: "bg-[var(--cream)] text-[var(--ink)]",
    shape: "",
  },
  {
    number: "04",
    name: "Projet backend",
    type: "Apprentissage & architecture",
    description:
      "Un projet pour maîtriser le backend en autoformation. Il sera détaillé ici dès qu’il sera finalisé.",
    role: "Projet personnel",
    stack: ["Backend"],
    status: "À VENIR",
    year: "2026",
    tone: "bg-[var(--surface-2)] text-[var(--foreground)]",
    shape: "",
  },
];

const skills = ["NEXT.JS", "REACT", "REACT NATIVE", "TAILWIND CSS", "GSAP", "UI · UX (EN FORMATION)", "BACKEND (EN APPRENTISSAGE)"];

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setLoading(false), reduceMotion ? 0 : 1050);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (loading) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".reveal", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out", clearProps: "all" });
      gsap.fromTo(".portrait-frame", { y: 18, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 1, delay: 0.22, ease: "power3.out", clearProps: "all" });
    });
    return () => ctx.revert();
  }, [loading]);

  return (
    <main className="overflow-hidden">
      {loading && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--background)] px-5 py-6 sm:px-8 sm:py-7 lg:px-[max(32px,calc((100%_-_1320px)/2))]"
          aria-label="Chargement du portfolio"
          role="status"
        >
          <div className="flex items-center justify-between text-[9px] tracking-[.15em] text-[var(--muted)]">
            <span className="brand-mark">L.</span>
            <span>PORTFOLIO · 2026</span>
          </div>
          <div className="w-[min(520px,70vw)]">
            <span className="skeleton-line mb-5 block h-[9px] w-[35%]" />
            <span className="skeleton-line mb-5 block h-12 w-[88%] sm:h-16" />
            <span className="skeleton-line mb-5 block h-[10px] w-[62%]" />
            <span className="skeleton-line mt-7 block h-[42px] w-[145px]" />
          </div>
          <div className="flex items-center justify-between text-[9px] text-[var(--muted)]">
            <span>Un instant, je prépare mon univers</span>
            <span className="tracking-[.12em] text-[var(--coral)]">V1</span>
          </div>
          <div className="loading-progress absolute inset-x-0 bottom-0 h-0.5 bg-[var(--surface)]">
            <span className="block h-full w-full origin-left bg-[var(--coral)]" />
          </div>
        </div>
      )}

      <header className="relative z-10 mx-auto flex h-[76px] w-[calc(100%_-_36px)] max-w-[1320px] items-center justify-between border-b border-[var(--line)] sm:h-[92px] sm:w-[calc(100%_-_96px)]">
        <a href="#accueil" className="flex items-center gap-2.5 text-[9px] font-bold leading-[1.45] tracking-[.13em] sm:text-[10px]" aria-label="Accueil — Loua Prince Emmanuel">
          <span className="brand-mark">L.</span>
          <span>
            LOUA PRINCE EMMANUEL
            <br />
            <small className="text-[8px] font-normal tracking-[.1em] text-[var(--muted)]">DÉVELOPPEUR WEB · NEXT.JS & REACT NATIVE</small>
          </span>
        </a>
        <nav className="hidden items-center gap-10 text-xs text-[var(--muted)] sm:flex" aria-label="Navigation principale">
          <a className="transition-colors hover:text-[var(--coral)]" href="#projets">
            Projets <sup className="ml-0.5 text-[9px] text-[var(--coral)]">{String(projects.length).padStart(2, "0")}</sup>
          </a>
          <a className="transition-colors hover:text-[var(--coral)]" href="#apropos">À propos</a>
          <a className="transition-colors hover:text-[var(--coral)]" href="#contact">Contact</a>
        </nav>
        <button
          className="flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-transparent px-2.5 py-2 text-[10px] sm:px-3 sm:text-[11px]"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Passer au thème ${theme === "dark" ? "clair" : "sombre"}`}
        >
          <span className="text-base text-[var(--coral)]" aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
          <span>{theme === "dark" ? "Thème clair" : "Thème sombre"}</span>
        </button>
      </header>

      <section id="accueil" className="relative mx-auto grid min-h-[680px] w-[calc(100%_-_38px)] max-w-[1320px] grid-cols-1 items-center gap-4 py-16 sm:min-h-[min(790px,calc(100svh_-_92px))] sm:w-[calc(100%_-_96px)] sm:grid-cols-[1.03fr_.97fr] sm:gap-0 sm:px-[4%] sm:pb-20 sm:pl-[7%] sm:pt-[46px]">
        <div className="relative z-[1] pt-[5px]">
          <div className="reveal mb-6 flex items-center gap-[9px] text-[8px] font-bold tracking-[.16em] text-[var(--muted)] sm:text-[9px]">
            <span className="status-dot" /> DISPONIBLE POUR UN STAGE, UN EMPLOI OU UNE MISSION
          </div>
          <h1 className="reveal m-0 text-[clamp(54px,7vw,98px)] font-semibold leading-[.93] tracking-[-.075em]">
            Je crée des<br />
            <span className="display-serif">expériences</span>
            <br />
            qui ont du sens<span className="text-[var(--coral)]">.</span>
          </h1>
          <p className="reveal my-7 max-w-[430px] text-[13px] leading-[1.85] text-[var(--muted)] sm:text-sm">
            Moi c’est <strong className="font-semibold text-[var(--foreground)]">Loua Prince Emmanuel</strong>, développeur web spécialisé en{" "}
            <strong className="font-semibold text-[var(--foreground)]">Next.js</strong> et <strong className="font-semibold text-[var(--foreground)]">React Native</strong>. Je conçois des interfaces claires, soignées et pensées pour celles et ceux qui les utilisent.
          </p>
          <div className="reveal flex flex-wrap items-center gap-x-[26px] gap-y-4">
            <a className="inline-flex items-center gap-[22px] rounded-[3px] border border-[var(--blue)] bg-[var(--blue)] px-[18px] py-[15px] text-[11px] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--blue-deep)]" href="#projets">
              Découvrir mes projets <span className="text-base">↘</span>
            </a>
            <a className="text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--coral)]" href="#contact">
              Me contacter <span className="ml-1 text-[var(--coral)]">↓</span>
            </a>
          </div>
          <div className="mt-9 flex items-center gap-2.5 text-[8px] tracking-[.18em] text-[var(--muted)] sm:mt-[51px]">
            <span className="h-px w-[27px] bg-[var(--coral)]" /> DESIGN · CODE · CURIOSITÉ
          </div>
        </div>
        <div className="relative order-last grid h-[440px] min-h-[440px] place-items-center sm:order-none sm:h-full sm:min-h-[480px]">
          <div className="portrait-frame relative z-[1] h-[330px] w-[min(270px,68%)] bg-[var(--blue)] sm:h-[min(430px,65%)] sm:min-h-[340px] sm:w-[min(330px,70%)]">
            <div className="portrait-image relative h-full w-full overflow-hidden bg-[var(--surface-2)]">
              <Image src="/Photo/file_00000000c85471f49ac0d3297505e5b6.png" alt="Portrait de Loua Prince Emmanuel" fill priority sizes="(max-width: 760px) 80vw, 38vw" />
            </div>
            <div className="portrait-caption absolute inset-x-[14px] bottom-0 flex h-[43px] items-center justify-between text-[8px] leading-[1.4] tracking-[.12em] text-white">
              <span>DÉVELOPPEUR WEB<br />EN CONSTANTE PROGRESSION</span>
              <span>2026</span>
            </div>
          </div>
          <div className="orbit absolute h-[310px] w-[310px] rounded-full border border-[var(--line)] sm:h-[450px] sm:w-[450px]" />
          <div className="orbit orbit-dashed absolute h-[370px] w-[370px] rounded-full border border-dashed border-[var(--line)] opacity-55 sm:h-[520px] sm:w-[520px]" />
          <span className="floating-star absolute right-[5%] top-[12%] text-[57px] text-[var(--coral)] sm:right-[8%] sm:top-[15%]" aria-hidden="true">✳</span>
          <span className="floating-label absolute bottom-[15%] right-0 text-[8px] tracking-[.2em] text-[var(--muted)]">FAIT AVEC INTENTION</span>
        </div>
        <a className="absolute bottom-0 left-0 flex items-center gap-3.5 text-[8px] tracking-[.18em] text-[var(--muted)] sm:bottom-[34px] sm:left-[7%]" href="#projets">
          <span>FAIRE DÉFILER</span>
          <i className="scroll-line" />
        </a>
      </section>

      <section id="projets" className="bg-[var(--surface)] px-5 py-[76px] sm:px-8 sm:py-28 lg:px-[max(48px,calc((100%_-_1160px)/2))]">
        <div className="mb-7 flex flex-col items-start gap-4 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="section-kicker">01 — SÉLECTION</span>
            <h2 className="section-title">Des idées, <em>en mouvement.</em></h2>
          </div>
          <p className="m-0 mb-1 text-xs leading-[1.8] text-[var(--muted)]">
            Des projets réels, des défis techniques,<br />et beaucoup d’apprentissage.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-[18px]">
          {projects.map((project) => (
            <article className="min-w-0" key={project.number}>
              <div className={`relative grid h-[240px] place-items-center overflow-hidden sm:h-[260px] lg:h-[300px] ${project.tone}`}>
                <span className="absolute left-[17px] top-[17px] text-[8px] tracking-[.15em] opacity-80">
                  {project.number} / {String(projects.length).padStart(2, "0")}
                </span>
                <span className={`art-shape ${project.shape}`} />
                <span className="absolute bottom-[18px] left-[18px] text-[8px] leading-[1.5] tracking-[.15em]">{project.status}</span>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-[14px] top-[13px] grid h-[31px] w-[31px] place-items-center rounded-full border border-current transition-transform hover:rotate-45"
                    aria-label={`Visiter ${project.name}`}
                  >
                    ↗
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className="absolute right-[14px] top-[13px] grid h-[31px] w-[31px] place-items-center rounded-full border border-current transition-transform hover:rotate-45"
                    aria-label={`Parler de ${project.name}`}
                  >
                    ↗
                  </a>
                )}
              </div>
              <div className="px-0.5 py-[15px]">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="mb-1.5 text-[15px] font-medium">{project.name}</h3>
                    <span className="text-[10px] text-[var(--muted)]">{project.type}</span>
                  </div>
                  <span className="pt-[3px] text-[10px] text-[var(--muted)]">{project.year}</span>
                </div>
                <p className="mb-3 mt-3 text-xs leading-[1.8] text-[var(--muted)]">{project.description}</p>
                <p className="mb-3 text-[10px] tracking-[.06em] text-[var(--foreground)]">
                  <span className="text-[var(--coral)]">RÔLE —</span> {project.role}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span className="border border-[var(--line)] px-2 py-1 text-[8px] tracking-[.08em] text-[var(--muted)]" key={tech}>
                      {tech.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="apropos" className="mx-auto w-[calc(100%_-_40px)] py-[82px] sm:w-[calc(100%_-_64px)] sm:py-[122px] lg:w-[min(1160px,calc(100%_-_96px))] lg:pb-[135px]">
        <span className="section-kicker">02 — À PROPOS</span>
        <div className="mt-6 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1.2fr_.8fr] sm:gap-[9%]">
          <h2 className="section-title about-title">
            Un peu de <em>curiosité,</em>
            <br />
            beaucoup d’envie.
          </h2>
          <div className="pt-0 sm:pt-[22px]">
            <p className="mb-[15px] text-[13px] leading-[1.9] text-[var(--muted)]">
              Je suis développeur web autodidacte. Je construis des applications avec Next.js et React Native, en cherchant toujours une direction artistique soignée et une expérience simple à utiliser.
            </p>
            <p className="mb-[15px] text-[13px] leading-[1.9] text-[var(--muted)]">
              Mon plus gros défi à ce jour : créer un éditeur de CV à la Canva, avec mon propre style. En parallèle, je monte en compétences sur le backend et je termine en décembre ma formation UI/UX. Ce portfolio évoluera chaque mois, projet après projet.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span className="border border-[var(--line)] px-2.5 py-2 text-[8px] tracking-[.08em] text-[var(--muted)]" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="relative bg-[var(--blue)] px-[22px] pb-[18px] pt-[68px] text-white sm:px-8 sm:pt-[88px] lg:px-[max(48px,calc((100%_-_1160px)/2))]">
        <span className="section-kicker text-white/65">03 — CONTACT</span>
        <h2 className="section-title contact-title">
          On imagine<br />
          <em>la suite ?</em>
        </h2>
        <a className="inline-flex items-center gap-10 border-b border-white/55 pb-[11px] font-serif text-xl italic" href={`mailto:${EMAIL}`}>
          Écris-moi un mot <span className="text-lg not-italic text-[var(--coral)]">↗</span>
        </a>
        <p className="mt-4 text-xs text-white/70">{EMAIL}</p>
        <div className="mt-6 flex flex-wrap gap-6 text-[10px] tracking-[.13em]">
          <a className="border-b border-white/40 pb-1 transition-colors hover:text-[var(--coral)]" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
          {LINKEDIN_URL && (
            <a className="border-b border-white/40 pb-1 transition-colors hover:text-[var(--coral)]" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
          )}
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-3 border-t border-white/20 pt-6 text-[8px] tracking-[.13em] text-white/65 sm:mt-[85px]">
          <span>© 2026 · LOUA PRINCE EMMANUEL</span>
          <span>CRÉÉ AVEC CURIOSITÉ</span>
          <a className="text-white" href="#accueil">RETOUR EN HAUT ↑</a>
        </div>
      </footer>
    </main>
  );
}

