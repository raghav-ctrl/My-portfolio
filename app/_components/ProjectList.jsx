'use client';
import SectionTitle from '@/components/SectionTitle';
import { GENERAL_INFO, PROJECTS } from '@/lib/data';
import { animateAlternatingCards } from '@/lib/scrollAnimations';
import { cn } from '@/lib/utils';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ExternalLink, FolderGit2, Github } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import Project from './Project';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ProjectList = () => {
    const containerRef = useRef(null);
    const [selectedProject, setSelectedProject] = useState(PROJECTS[0]?.slug);

    const previewProject =
        PROJECTS.find((project) => project.slug === selectedProject) ||
        PROJECTS[0];

    useGSAP(
        () => {
            animateAlternatingCards('[data-project-card]', {
                desktopX: 110,
                mobileX: 45,
                y: 26,
                rotation: 3,
                duration: 0.8,
                scope: containerRef.current,
            });

            gsap.fromTo(
                '[data-project-preview]',
                { x: 90, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.85,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 85%',
                        end: 'bottom 15%',
                        toggleActions: 'play reverse play reverse',
                    },
                },
            );
        },
        { scope: containerRef, dependencies: [] },
    );

    const handleMouseEnter = (slug) => {
        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
            return;
        }

        setSelectedProject(slug);
    };

    return (
        <section className="section-projects-theme themed-section" id="selected-projects" ref={containerRef}>
            <div className="container">
                <SectionTitle
                    title="Selected Projects"
                    icon={<FolderGit2 size={28} className="text-primary" strokeWidth={1.6} />}
                />

                <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <p className="section-lead">
                        Selected work across commerce, AI, IoT, and digital product
                        experiences, presented with the same editorial energy as the
                        hero section.
                    </p>
                    <div className="glass-pill">
                        <span className="hidden lg:inline">Hover a card to update the live board</span>
                        <span className="lg:hidden">Tap a project card to view details</span>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-start">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-2">
                        {PROJECTS.map((project, index) => (
                            <div data-project-card key={project.slug}>
                                <Project
                                    index={index}
                                    isActive={project.slug === previewProject.slug}
                                    onMouseEnter={handleMouseEnter}
                                    project={project}
                                />
                            </div>
                        ))}
                    </div>

                    <aside className="hidden lg:block lg:sticky lg:top-24" data-project-preview>
                        <div className="themed-panel p-5 md:p-6">
                            <div className="project-preview-visual">
                                {PROJECTS.map((project) => (
                                    project.thumbnail ? (
                                        <Image
                                            src={project.thumbnail}
                                            alt={project.title}
                                            width={720}
                                            height={920}
                                            className={cn(
                                                'absolute inset-0 h-full w-full object-cover transition-all duration-700',
                                                project.slug === previewProject.slug
                                                    ? 'scale-100 opacity-100'
                                                    : 'scale-110 opacity-0',
                                            )}
                                            key={project.slug}
                                        />
                                    ) : (
                                        <div
                                            key={project.slug}
                                            className={cn(
                                                'absolute inset-0 flex items-center justify-center px-8 text-center transition-all duration-700',
                                                project.slug === previewProject.slug
                                                    ? 'scale-100 opacity-100'
                                                    : 'scale-110 opacity-0',
                                            )}
                                        >
                                            <span className="font-anton text-5xl uppercase leading-none text-foreground/30">
                                                {project.title}
                                            </span>
                                        </div>
                                    )
                                ))}

                                <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white">
                                    <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/70">
                                        Highlighted project
                                    </p>
                                    <h3 className="mt-3 font-anton text-4xl leading-none tracking-[-0.03em]">
                                        {previewProject.title}
                                    </h3>
                                </div>
                            </div>

                            <div className="mt-6 space-y-4">
                                <div className="flex flex-wrap gap-2">
                                    <span className="surface-meta bg-white/72 text-[0.68rem] uppercase tracking-[0.2em]">
                                        {previewProject.year}
                                    </span>
                                    {previewProject.techStack.slice(0, 2).map((tech) => (
                                        <span
                                            className="surface-meta bg-white/72 text-[0.68rem] uppercase tracking-[0.2em]"
                                            key={tech}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {previewProject.subtitle && (
                                    <p className="text-sm font-medium text-indigo-200">
                                        {previewProject.subtitle}
                                    </p>
                                )}

                                <p className="section-lead max-w-none text-[0.95rem] leading-7">
                                    {previewProject.description}
                                </p>

                                {previewProject.results && (
                                    <p className="rounded-xl border border-indigo-400/20 bg-white/5 px-3.5 py-2.5 text-xs leading-6 text-slate-200">
                                        {previewProject.results}
                                    </p>
                                )}

                                {(previewProject.liveUrl || previewProject.sourceCode) && (
                                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                        {previewProject.liveUrl && (
                                            <a
                                                href={previewProject.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-indigo-400"
                                            >
                                                <ExternalLink size={14} strokeWidth={2} />
                                                Live Demo
                                            </a>
                                        )}
                                        {previewProject.sourceCode && (
                                            <a
                                                href={previewProject.sourceCode}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-indigo-100 transition hover:bg-white/20"
                                            >
                                                <Github size={14} strokeWidth={2} />
                                                View Code
                                            </a>
                                        )}
                                    </div>
                                )}

                                {previewProject.demoLoginNote && (
                                    <p className="text-xs leading-5 text-slate-400">
                                        {previewProject.demoLoginNote}{' '}
                                        <a
                                            href={`mailto:${GENERAL_INFO.email}`}
                                            className="text-indigo-300 underline underline-offset-2 hover:text-indigo-200"
                                        >
                                            {GENERAL_INFO.email}
                                        </a>
                                    </p>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
};

export default ProjectList;
