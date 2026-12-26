import TransitionLink from '@/components/TransitionLink';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

const Project = ({ index, project, isActive, onMouseEnter }) => {
    return (
        <div
            className={cn(
                'group themed-panel hover-lift p-3 md:p-4',
                isActive && 'border-white/95 shadow-[0_40px_90px_rgba(79,33,49,0.16)]',
            )}
            onMouseEnter={() => onMouseEnter(project.slug)}
        >
            <TransitionLink href={`/projects/${project.slug}`} className="block">
                <div className="project-media">
                    {project.thumbnail ? (
                        <Image
                            src={project.thumbnail}
                            alt={project.title}
                            width={800}
                            height={560}
                            className="h-36 w-full object-cover"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-36 items-center justify-center px-4 text-center">
                            <span className="font-anton text-xl uppercase leading-none text-foreground">
                                {project.title}
                            </span>
                        </div>
                    )}

                    <div className="absolute left-4 top-4 z-10">
                        <span className="glass-pill bg-white/72 px-3 py-2 text-[0.62rem]">
                            {project.year}
                        </span>
                    </div>

                    <div className="absolute right-4 top-4 z-10">
                        <span className="icon-badge h-11 w-11 rounded-full bg-white/88">
                            <ArrowUpRight size={18} strokeWidth={1.8} />
                        </span>
                    </div>
                </div>

                <div className="mt-3 flex items-start gap-3">
                    <span className="project-index !text-lg">
                        _{String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                        <h4 className="font-anton text-xl leading-none tracking-[-0.02em] text-white group-hover:text-indigo-400 transition-colors">
                            {project.title}
                        </h4>

                        <p className="mt-2 text-xs leading-5 text-slate-300 line-clamp-2">
                            {project.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 4).map((tech) => (
                                <span
                                    key={tech}
                                    className="surface-meta bg-white/10 text-indigo-200 border-indigo-500/20 text-[0.6rem] uppercase tracking-[0.18em] px-2 py-1"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </TransitionLink>

            {(project.liveUrl || project.sourceCode) && (
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500 px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-indigo-400"
                        >
                            <ExternalLink size={12} strokeWidth={2} />
                            Live Demo
                        </a>
                    )}
                    {project.sourceCode && (
                        <a
                            href={project.sourceCode}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-white/10 px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-indigo-100 transition hover:bg-white/20"
                        >
                            <Github size={12} strokeWidth={2} />
                            View Code
                        </a>
                    )}
                </div>
            )}
        </div>
    );
};

export default Project;
