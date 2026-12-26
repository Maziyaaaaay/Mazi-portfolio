import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Award, ExternalLink } from "lucide-react";
import type { Project } from "@/types";
import { PROJECTS, SITE } from "@/lib/constants";
import { asset } from "@/lib/asset";
import PosterFrame from "@/components/ui/PosterFrame";
import Footer from "@/components/sections/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

function findProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  const title = `${project.title} | ${SITE.shortName}`;
  const url = `${SITE.url}/work/${project.slug}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: project.description,
      siteName: SITE.shortName,
      ...(project.image && {
        images: [{ url: project.image, alt: project.imageAlt ?? project.title }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      ...(project.image && { images: [project.image] }),
    },
  };
}

const CASE_FIELDS = [
  ["brief", "Brief"],
  ["approach", "Approach"],
  ["outcome", "Outcome"],
  ["credits", "Credits"],
] as const;

function Media({ project }: { project: Project }) {
  const video = project.video;
  if (video?.kind === "file") {
    return (
      <video
        src={asset(video.src)}
        poster={project.image ? asset(project.image) : undefined}
        controls
        playsInline
        preload="none"
        className="h-full w-full bg-black object-contain"
      />
    );
  }
  if (video) {
    const url =
      video.kind === "youtube"
        ? `https://www.youtube-nocookie.com/embed/${video.id}?rel=0`
        : `https://player.vimeo.com/video/${video.id}`;
    return (
      <iframe
        src={url}
        title={project.title}
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="h-full w-full bg-black"
      />
    );
  }
  if (project.image) {
    return (
      <Image
        src={asset(project.image)}
        alt={project.imageAlt ?? project.title}
        fill
        priority
        sizes="(min-width: 1024px) 1024px, 100vw"
        className="object-cover"
      />
    );
  }
  return project.poster ? <PosterFrame poster={project.poster} /> : null;
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const url = `${SITE.url}/work/${project.slug}`;
  const others = PROJECTS.filter((p) => p.slug !== project.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      url,
      ...(project.image && { image: `${SITE.url}${project.image}` }),
      genre: project.categoryLabel,
      creator: { "@type": "Person", name: SITE.name, url: SITE.url },
      ...(project.video?.kind === "youtube" && {
        video: {
          "@type": "VideoObject",
          name: project.title,
          description: project.description,
          embedUrl: `https://www.youtube-nocookie.com/embed/${project.video.id}`,
          contentUrl: `https://www.youtube.com/watch?v=${project.video.id}`,
          thumbnailUrl: `https://i.ytimg.com/vi/${project.video.id}/maxresdefault.jpg`,
          ...(project.video.uploaded && {
            uploadDate: project.video.uploaded,
          }),
        },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Work",
          item: `${SITE.url}/#work`,
        },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <header className="relative z-10 border-b border-line">
        <nav
          className="container-cine flex h-16 items-center justify-between md:h-[72px]"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="flex min-h-11 items-center font-display text-2xl tracking-[0.2em] text-cream transition-colors duration-300 hover:text-gold"
            aria-label="Mazin KP — home"
          >
            MAZIN&nbsp;KP
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/#work"
              className="flex min-h-11 items-center gap-2 font-body text-sm uppercase tracking-[0.1em] text-cream transition-colors duration-300 hover:text-gold"
            >
              <ArrowLeft size={15} aria-hidden />
              All work
            </Link>
            <Link
              href="/#contact"
              className="hidden rounded-full border border-gold px-5 py-2 font-body text-xs font-medium uppercase tracking-[0.15em] text-gold transition-colors duration-300 hover:bg-gold hover:text-void sm:block"
            >
              Let&apos;s Connect
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative z-10">
        <article className="container-cine section-pad">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-faint">
              {project.categoryLabel}
            </p>
            <span className="rounded-full border border-gold/40 px-3 py-0.5 font-mono text-xs uppercase tracking-[0.2em] text-gold">
              {project.status}
            </span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(44px,8vw,112px)] leading-[0.92] text-cream">
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-muted">
            {project.description}
          </p>

          {project.award && (
            <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-gold">
              <Award size={12} aria-hidden />
              {project.award}
            </p>
          )}

          <div className="relative mt-10 aspect-video w-full max-w-5xl overflow-hidden rounded-sm border border-line bg-black">
            <Media project={project} />
          </div>

          {project.caseStudy && (
            <dl className="mt-12 grid max-w-5xl gap-x-10 gap-y-8 border-t border-line pt-10 md:grid-cols-2">
              {CASE_FIELDS.map(([key, label]) => {
                const value = project.caseStudy?.[key];
                if (!value) return null;
                return (
                  <div
                    key={key}
                    className={key === "brief" ? "md:col-span-2" : undefined}
                  >
                    <dt>
                      <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-gold-dim">
                        {label}
                      </h2>
                    </dt>
                    <dd className="mt-3 max-w-3xl font-body text-base leading-relaxed text-cream/85">
                      {value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          )}

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-body text-sm font-semibold uppercase tracking-[0.12em] text-void transition-colors duration-300 hover:bg-cream"
            >
              Start a project like this
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold px-7 py-3.5 font-body text-sm font-semibold uppercase tracking-[0.12em] text-gold transition-colors duration-300 hover:bg-gold/10"
              >
                Visit live
                <ExternalLink size={14} aria-hidden />
              </a>
            )}
          </div>
        </article>

        <aside
          className="container-cine border-t border-line py-14"
          aria-label="More work"
        >
          <h2 className="font-display text-4xl tracking-wide text-cream">
            MORE WORK
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="flex min-h-11 items-center justify-between gap-4 border-b border-line py-3 font-body text-base text-cream transition-colors duration-300 hover:text-gold"
                >
                  {p.title}
                  <ArrowRight size={15} aria-hidden className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </main>

      <Footer />
    </>
  );
}
