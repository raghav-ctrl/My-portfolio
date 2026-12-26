'use client';
import parse from 'html-react-parser';
import { GENERAL_INFO } from '@/lib/data';
import TransitionLink from '@/components/TransitionLink';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ArrowLeft, CalendarDays, ExternalLink, Github, Layers3 } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ProjectDetails = ({ project }) => {
    const containerRef = useRef(null);
    const galleryImages = project.images?.length
        ? project.images
        : [project.longThumbnail || project.thumbnail].filter(Boolean);
    const resultText = project.result || project.results;

    useGSAP(
        () => {
            const prefersReducedMotion =
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (prefersReducedMotion) return;

            gsap.fromTo(
                '[data-project-intro]',
                { y: 24 },
                {
                    y: 0,
                    duration: 0.65,
                    ease: 'power3.out',
                    stagger: 0.08,
                },
            );

            if (galleryImages.length > 0) {
                gsap.utils.toArray('[data-project-media]').forEach((panel) => {
                    gsap.fromTo(
                        panel,
                        { y: 28 },
                        {
                            y: -28,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: panel,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: true,
                                invalidateOnRefresh: true,
                            },
                        },
                    );
                });
            }
        },
        { scope: containerRef, dependencies: [] },
    );

    return (
        <section className="hero-bg themed-section overflow-hidden pb-20 pt-8">
            <div className="container" ref={containerRef}>
                <TransitionLink
                    back
                    href="/"
                    className="glass-pill mb-10 inline-flex items-center gap-2 bg-white/72"
                >
                    <ArrowLeft size={16} strokeWidth={1.8} />
                    Back to home
                </TransitionLink>

                <div
                    className={
                        galleryImages.length > 0
                            ? 'grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]'
                            : 'mx-auto max-w-4xl'
                    }
                >
                    <div className={galleryImages.length > 0 ? 'xl:sticky xl:top-24 xl:h-fit' : ''}>
                        <div className="themed-panel p-5 sm:p-7 md:p-10">
                            <p className="section-overline" data-project-intro>
                                Selected project
                            </p>

                            <div
                                className="mt-4 flex flex-wrap items-start justify-between gap-4"
                                data-project-intro
                            >
                                <div className="min-w-0 flex-1">
                                    <h1 className="font-anton text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.9] tracking-[-0.04em] text-foreground break-words">
                                        {project.title}
                                    </h1>
                                    {project.subtitle && (
                                        <p className="mt-3 text-base font-medium text-muted-foreground">
                                            {project.subtitle}
                                        </p>
                                    )}
                                </div>

                                {(project.sourceCode || project.liveUrl) && (
                                    <div className="flex shrink-0 gap-3">
                                        {project.sourceCode && (
                                            <a
                                                href={project.sourceCode}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="View Code on GitHub"
                                                className="group icon-badge h-12 w-12 rounded-full transition hover:bg-primary"
                                            >
                                                <Github
                                                    size={20}
                                                    className="transition-colors group-hover:text-white"
                                                />
                                            </a>
                                        )}
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="Open Live Demo"
                                                className="group icon-badge h-12 w-12 rounded-full transition hover:bg-primary"
                                            >
                                                <ExternalLink
                                                    size={20}
                                                    className="transition-colors group-hover:text-white"
                                                />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>

                            {(project.liveUrl || project.sourceCode) && (
                                <div className="mt-6 flex flex-wrap items-center gap-3" data-project-intro>
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition hover:opacity-90"
                                        >
                                            <ExternalLink size={15} strokeWidth={2} />
                                            Live Demo
                                        </a>
                                    )}
                                    {project.sourceCode && (
                                        <a
                                            href={project.sourceCode}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white/75 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition hover:bg-white"
                                        >
                                            <Github size={15} strokeWidth={2} />
                                            View Code
                                        </a>
                                    )}
                                </div>
                            )}

                            {project.demoLoginNote && (
                                <p className="mt-4 text-sm text-muted-foreground" data-project-intro>
                                    {project.demoLoginNote}{' '}
                                    <a
                                        href={`mailto:${GENERAL_INFO.email}`}
                                        className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                                    >
                                        {GENERAL_INFO.email}
                                    </a>
                                </p>
                            )}

                            <div className="info-grid mt-8">
                                {project.year && (
                                    <div className="info-card" data-project-intro>
                                        <p className="info-card-label">Year</p>
                                        <div className="mt-4 flex items-center gap-3 text-muted-foreground">
                                            <CalendarDays size={18} strokeWidth={1.8} />
                                            <span className="info-card-value mt-0 text-[2rem]">
                                                {project.year}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {project.techStack?.length > 0 && (
                                    <div className="info-card" data-project-intro>
                                        <p className="info-card-label">Tech stack</p>
                                        <div className="mt-4 flex items-start gap-3 text-muted-foreground">
                                            <Layers3 size={18} strokeWidth={1.8} className="mt-1 shrink-0" />
                                            <span className="text-sm leading-7">
                                                {project.techStack.join(', ')}
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="mt-8 space-y-8">
                                {project.problem && (
                                    <div data-project-intro>
                                        <p className="section-overline">Problem</p>
                                        <p className="mt-4 text-base leading-8 text-muted-foreground">
                                            {project.problem}
                                        </p>
                                    </div>
                                )}

                                {project.approach && (
                                    <div data-project-intro>
                                        <p className="section-overline">Approach</p>
                                        <p className="mt-4 text-base leading-8 text-muted-foreground">
                                            {project.approach}
                                        </p>
                                    </div>
                                )}

                                {resultText && (
                                    <div data-project-intro>
                                        <p className="section-overline">Result</p>
                                        <p className="mt-4 text-base leading-8 text-muted-foreground">
                                            {resultText}
                                        </p>
                                    </div>
                                )}

                                {!project.problem && !project.approach && project.description && (
                                    <div data-project-intro>
                                        <p className="section-overline">Overview</p>
                                        <div className="markdown-text mt-4 text-base leading-8 text-muted-foreground">
                                            {parse(project.description)}
                                        </div>
                                    </div>
                                )}

                                {project.role && (
                                    <div data-project-intro>
                                        <p className="section-overline">
                                            {project.roleTitle || 'My role'}
                                        </p>
                                        <div className="markdown-text mt-4 text-base leading-8 text-muted-foreground">
                                            {parse(project.role)}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {galleryImages.length > 0 && (
                        <div className="grid gap-4">
                            {galleryImages.map((image, index) => (
                                <article
                                    className="gallery-card group"
                                    data-project-media
                                    key={`${image}-${index}`}
                                >
                                    <div className="relative aspect-[4/3]">
                                        <Image
                                            src={image}
                                            alt={`${project.title} screenshot ${index + 1}`}
                                            fill
                                            sizes="(max-width: 1279px) 100vw, 50vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        <a
                                            href={image}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Open ${project.title} screenshot ${index + 1} in new tab`}
                                            className="absolute right-4 top-4 z-10 icon-badge h-11 w-11 rounded-full bg-white/85 opacity-100 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
                                        >
                                            <ExternalLink size={18} strokeWidth={1.8} />
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProjectDetails;
