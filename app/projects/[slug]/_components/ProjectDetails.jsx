'use client';
import parse from 'html-react-parser';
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
    const galleryImages = project.images.length
        ? project.images
        : [project.longThumbnail || project.thumbnail].filter(Boolean);

    useGSAP(
        () => {
            gsap.from('[data-project-intro]', {
                y: 50,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',
                stagger: 0.12,
            });

            if (galleryImages.length > 0) {
                gsap.from('[data-project-media]', {
                    y: 80,
                    opacity: 0,
                    scale: 0.96,
                    duration: 1,
                    ease: 'power3.out',
                    stagger: 0.14,
                    delay: 0.15,
                });
            }
        },
        { scope: containerRef, dependencies: [] },
    );

    useGSAP(
        () => {
            if (galleryImages.length > 0) {
                gsap.utils.toArray('[data-project-media]').forEach((panel) => {
                    gsap.fromTo(
                        panel,
                        {
                            y: 40,
                        },
                        {
                            y: -40,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: panel,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: true,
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

                <div className="grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
                    <div className="xl:sticky xl:top-24 xl:h-fit">
                        <div className="themed-panel p-7 md:p-10">
                            <p className="section-overline" data-project-intro>
                                Selected project
                            </p>

                            <div
                                className="mt-4 flex items-start justify-between gap-4"
                                data-project-intro
                            >
                                <h1 className="font-anton text-[clamp(3rem,7vw,6rem)] leading-[0.88] tracking-[-0.04em] text-foreground">
                                    {project.title}
                                </h1>

                                <div className="flex gap-3">
                                    {project.sourceCode && (
                                        <a
                                            href={project.sourceCode}
                                            target="_blank"
                                            rel="noreferrer noopener"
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
                                            rel="noreferrer noopener"
                                            className="group icon-badge h-12 w-12 rounded-full transition hover:bg-primary"
                                        >
                                            <ExternalLink
                                                size={20}
                                                className="transition-colors group-hover:text-white"
                                            />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="info-grid mt-8">
                                <div className="info-card" data-project-intro>
                                    <p className="info-card-label">Year</p>
                                    <div className="mt-4 flex items-center gap-3 text-muted-foreground">
                                        <CalendarDays size={18} strokeWidth={1.8} />
                                        <span className="info-card-value mt-0 text-[2rem]">
                                            {project.year}
                                        </span>
                                    </div>
                                </div>

                                <div className="info-card" data-project-intro>
                                    <p className="info-card-label">Tech stack</p>
                                    <div className="mt-4 flex items-start gap-3 text-muted-foreground">
                                        <Layers3 size={18} strokeWidth={1.8} />
                                        <span className="text-sm leading-7">
                                            {project.techStack.join(', ')}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 space-y-8">
                                <div data-project-intro>
                                    <p className="section-overline">Description</p>
                                    <div className="markdown-text mt-4 text-base leading-8 text-muted-foreground">
                                        {parse(project.description)}
                                    </div>
                                </div>

                                {project.role && (
                                    <div data-project-intro>
                                        <p className="section-overline">My role</p>
                                        <div className="markdown-text mt-4 text-base leading-8 text-muted-foreground">
                                            {parse(project.role)}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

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
                                        alt={`${project.title} preview ${index + 1}`}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <a
                                        href={image}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="absolute right-4 top-4 z-10 icon-badge h-12 w-12 rounded-full bg-white/78 opacity-0 transition-all duration-300 group-hover:opacity-100"
                                    >
                                        <ExternalLink size={18} strokeWidth={1.8} />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectDetails;
