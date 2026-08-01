'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_CERTIFICATIONS } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef, useState } from 'react';
import {
    AreaChart,
    Award,
    Briefcase,
    Building2,
    Calendar,
    ChevronDown,
    ChevronUp,
    Cloud,
    Code,
    Cpu,
    Database,
    ExternalLink,
    ShieldCheck,
} from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Certifications = () => {
    const containerRef = useRef(null);
    const [showAll, setShowAll] = useState(false);
    const displayedCerts = showAll
        ? MY_CERTIFICATIONS
        : MY_CERTIFICATIONS.slice(0, 6);

    const { contextSafe } = useGSAP(
        () => {
            const certItems = gsap.utils.toArray('.cert-card');

            gsap.fromTo(
                certItems,
                {
                    y: 40,
                    opacity: 0,
                    scale: 0.97,
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 82%',
                        toggleActions: 'play none none none',
                    },
                },
            );
        },
        { scope: containerRef, dependencies: [showAll] },
    );

    const handleToggle = contextSafe(() => {
        const nextState = !showAll;

        if (nextState) {
            setShowAll(true);
            setTimeout(() => {
                const allItems = gsap.utils.toArray('.cert-card');
                const newItems = allItems.slice(6);

                gsap.fromTo(
                    newItems,
                    {
                        y: 30,
                        opacity: 0,
                        scale: 0.95,
                    },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: 'back.out(1.7)',
                    },
                );
            }, 10);
        } else {
            setShowAll(false);
            containerRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });

    return (
        <section
            className="section-certs-theme themed-section py-24"
            id="certifications"
        >
            <div className="container relative z-10" ref={containerRef}>
                <SectionTitle
                    title="Certifications"
                    icon={<Award size={30} className="text-purple-600" strokeWidth={1.6} />}
                />

                <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <p className="section-lead">
                        Certifications support the story behind the work: cloud
                        fundamentals, AI curiosity, data thinking, and consistent
                        investment in practical technical depth.
                    </p>
                    <div className="glass-pill">
                        {MY_CERTIFICATIONS.length} total credentials
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {displayedCerts.map((cert) => {
                        const searchString = `${cert.name} ${cert.issuer}`.toLowerCase();
                        let IconComponent = Award;
                        let badgeColorClass = "bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white";

                        if (
                            searchString.includes('aws') ||
                            searchString.includes('cloud')
                        ) {
                            IconComponent = Cloud;
                            badgeColorClass = "bg-amber-100 text-amber-600 group-hover:bg-amber-500 group-hover:text-white";
                        } else if (
                            searchString.includes('cyber') ||
                            searchString.includes('security')
                        ) {
                            IconComponent = ShieldCheck;
                            badgeColorClass = "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white";
                        } else if (
                            searchString.includes('artificial intelligence') ||
                            searchString.includes('machine learning') ||
                            searchString.includes('ai ')
                        ) {
                            IconComponent = Cpu;
                            badgeColorClass = "bg-violet-100 text-violet-600 group-hover:bg-violet-600 group-hover:text-white";
                        } else if (
                            searchString.includes('data') ||
                            searchString.includes('nosql')
                        ) {
                            IconComponent = Database;
                            badgeColorClass = "bg-cyan-100 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white";
                        } else if (
                            searchString.includes('web') ||
                            searchString.includes('software')
                        ) {
                            IconComponent = Code;
                            badgeColorClass = "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white";
                        } else if (
                            searchString.includes('matlab') ||
                            searchString.includes('math')
                        ) {
                            IconComponent = AreaChart;
                            badgeColorClass = "bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white";
                        } else if (searchString.includes('project management')) {
                            IconComponent = Briefcase;
                            badgeColorClass = "bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white";
                        }

                        return (
                            <div
                                className="cert-card group relative flex flex-col justify-between rounded-[1.5rem] p-6 transition-all duration-300"
                                key={cert.name}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-4">
                                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 shadow-sm ${badgeColorClass}`}>
                                            <IconComponent size={20} strokeWidth={1.8} />
                                        </div>
                                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                            {cert.year}
                                        </span>
                                    </div>

                                    <h3 className="text-[1.05rem] font-bold leading-snug text-foreground/90 transition-colors duration-300 group-hover:text-purple-700">
                                        {cert.name}
                                    </h3>
                                    
                                    <p className="mt-2 text-xs font-medium text-muted-foreground">
                                        {cert.issuer}
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-wider text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                    Verify credential
                                    <ExternalLink size={10} strokeWidth={2.5} />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {MY_CERTIFICATIONS.length > 6 && (
                    <div className="mt-20 flex justify-center">
                        <button
                            className="glass-pill group bg-white/72 px-6 py-4 text-sm tracking-[0.2em] transition-all duration-500 hover:bg-primary hover:text-white"
                            onClick={handleToggle}
                        >
                            {showAll ? (
                                <>
                                    Show fewer
                                    <ChevronUp
                                        size={18}
                                        className="transition-transform group-hover:-translate-y-1"
                                    />
                                </>
                            ) : (
                                <>
                                    View all certifications ({MY_CERTIFICATIONS.length})
                                    <ChevronDown
                                        size={18}
                                        className="transition-transform group-hover:translate-y-1"
                                    />
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Certifications;
