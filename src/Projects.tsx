"use client";

import Image from "next/image";
import { GRAIN, IBM_TINT } from "@/components/coverEffects";

export default function Projects() {
  const projects = [
    {
      id: 7,
      title: "IBM",
      year: "2026",
      description: "Real-time messaging platform for pro sports fans",
      // No poster frame yet; the video plays as soon as it loads
      image: "",
      video: "/ibm-hype.mp4",
      tint: IBM_TINT,
      grain: true,
      link: "/ibm",
    },
    {
      id: 8,
      title: "Colalex",
      year: "2026",
      description: "HackerRank-style 3D modelling and spatial design assessments",
      image: "/colalex-poster.jpg",
      // Looping clip of a bolt being built; the image above shows while it loads
      video: "/colalex-hero.mp4",
      link: "/colalex",
    },
    {
      id: 1,
      title: "Agely",
      year: "2025",
      description: "Virtual web agent for the elderly ($4,500 winner)",
      image: "/Agely.jpg",
      link: "/agely",
    },
    {
      id: 3,
      title: "Vibe Compose",
      year: "2025",
      description: "Open-source notation coding agent and interface",
      image: "/VibeCompose.jpg", // Using available images
      // Dark cover: lift it more under the hover veil
      darkCover: true,
      link: "/vibecompose",
    },
    {
      id: 6,
      title: "Wundr",
      year: "2025",
      description:
        "AI game design studio for parents and kids to co-create educational games",
      image: "/wundr-poster.webp",
      // Looping animation; the image above shows while it loads
      video: "/wundr-hero-loop.mp4",
      link: "/wundr",
    },
    {
      id: 2,
      title: "CIBC",
      year: "2025",
      description: "Building CIBC's mobile banking app with 9M+ users",
      image: "/CIBC3.jpg",
      darkCover: true,
      link: "https://apps.apple.com/ca/app/cibc-mobile-banking/id351448953",
    },
    {
      id: 4,
      title: "Autumn",
      year: "2024",
      description: "Fullstack product engineering for 600k VC-backed startup",
      image: "/autumnimage.jpg",
      darkCover: true,
      link: "https://www.autumn.co/",
    },
  ];

  type Project = (typeof projects)[number];

  const setCursorHover = (isHovering: boolean) =>
    document.dispatchEvent(
      new CustomEvent("projectHover", { detail: { isHovering } })
    );

  // Track the cursor inside a cover so the colour reveal opens from it
  const trackCursor = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  // Two columns of different widths that together form a clean rectangle:
  // left (narrower) holds the even projects with fixed shapes and sets the
  // height; right (wider) holds the odd ones, which stretch by weight so both
  // columns end on the same line. Tile heights differ, so rows never line up.
  const columns = [
    projects.filter((_, i) => i % 2 === 0),
    projects.filter((_, i) => i % 2 === 1),
  ];
  const layout: Record<string, { aspect: string; grow?: number }> = {
    IBM: { aspect: "16 / 10" },
    Agely: { aspect: "4 / 3" },
    Wundr: { aspect: "16 / 10" },
    Autumn: { aspect: "4 / 3" },
    // Right column: the aspect is only used on mobile, grow sets the share
    Colalex: { aspect: "16 / 10", grow: 1.15 },
    "Vibe Compose": { aspect: "3 / 2", grow: 1 },
    // Wide 3:2 shot; smallest share so its sides aren't cropped
    CIBC: { aspect: "3 / 2", grow: 0.85 },
  };

  const renderCard = (project: Project) => {
    const { aspect, grow } = layout[project.title];
    const external = project.link.startsWith("http");
    return (
      <a
        key={project.id}
        href={project.link}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="work-card"
        data-stretch={grow ? "" : undefined}
        // Mobile: one column back in the original order
        style={
          {
            order: projects.indexOf(project),
            "--grow": grow,
          } as React.CSSProperties
        }
        onMouseEnter={() => setCursorHover(true)}
        onMouseLeave={() => setCursorHover(false)}
      >
        <div
          className="work-cover"
          style={{
            aspectRatio: aspect,
            background: "tint" in project ? project.tint : undefined,
          }}
          onMouseEnter={trackCursor}
          onMouseMove={trackCursor}
        >
          {"video" in project && project.video ? (
            <video
              src={project.video}
              poster={project.image || undefined}
              autoPlay
              loop
              muted
              playsInline
              aria-label={project.title}
              className="work-media"
              style={{
                mixBlendMode: "tint" in project ? "screen" : undefined,
              }}
            />
          ) : (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="work-media"
            />
          )}
          {"grain" in project && project.grain && (
            <div
              aria-hidden="true"
              className="work-grain"
              style={{ backgroundImage: GRAIN }}
            />
          )}
          {/* Dark dot-screen veil; a circle of colour opens from the cursor on hover */}
          <div
            aria-hidden="true"
            className="work-veil"
            data-dark-cover={"darkCover" in project || undefined}
          />
        </div>
        <div className="work-caption">
          <div className="work-caption-row">
            <span className="work-title">{project.title}</span>
            <span className="work-year">{project.year}</span>
          </div>
          <p className="work-desc">{project.description}</p>
        </div>
      </a>
    );
  };

  return (
    <div className="projects-grid">
      {columns.map((list, col) => (
        <div key={col} className="work-column">
          {list.map(renderCard)}
        </div>
      ))}
    </div>
  );
}
