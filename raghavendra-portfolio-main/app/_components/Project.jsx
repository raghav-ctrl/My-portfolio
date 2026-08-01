import TransitionLink from '@/components/TransitionLink';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

const Project = ({ index, project, isActive, onMouseEnter }) => {
    return (
        <TransitionLink
            href={`/projects/${project.slug}`}
            className={cn(
                'group block themed-panel hover-lift p-3 md:p-4',
                isActive && 'border-white/95 shadow-[0_40px_90px_rgba(79,33,49,0.16)]',
            )}
            onMouseEnter={() => onMouseEnter(project.slug)}
        >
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
    );
};

export default Project;
