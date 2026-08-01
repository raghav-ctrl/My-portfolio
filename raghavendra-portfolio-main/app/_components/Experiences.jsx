'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_EXPERIENCE } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Briefcase } from 'lucide-react';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Experiences = () => {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            // Each bar enters one by one as you scroll
            const items = gsap.utils.toArray('[data-experience-card]');

            const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

            items.forEach((item, index) => {
                const xOffset = isMobile ? (index % 2 === 0 ? -25 : 25) : (index % 2 === 0 ? -80 : 80);
                gsap.from(item, {
                    x: xOffset,
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 88%',
                        toggleActions: 'play none none reverse',
                    },
                });
            });
        },
        { scope: containerRef, dependencies: [] },
    );

    return (
        <section className="section-exp-theme themed-section" id="my-experience" ref={containerRef}>
            <div className="container">
                <SectionTitle
                    title="Experience"
                    icon={<Briefcase size={28} className="text-primary" strokeWidth={1.6} />}
                />

                <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <p className="section-lead">
                        My experience spans internships, independent work, and
                        multidisciplinary roles where technical delivery had to meet
                        real business outcomes.
                    </p>
                    <div className="glass-pill">Frontend, cloud, research, and operations</div>
                </div>

                <div className="space-y-5">
                    {MY_EXPERIENCE.map((item, index) => (
                        <article
                            className={cn(
                                'themed-panel hover-lift p-6 md:p-8',
                                index % 2 === 1 && 'lg:ml-16',
                            )}
                            data-experience-card
                            key={`${item.title}-${item.duration}`}
                        >
                            <div className="grid gap-5 md:grid-cols-[auto,1fr] md:items-start">
                                <div className="timeline-index">
                                    {String(index + 1).padStart(2, '0')}
                                </div>

                                <div>
                                    <p className="section-overline">{item.company}</p>
                                    <h3 className="panel-heading mt-4">{item.title}</h3>
                                    <p className="mt-4 text-base leading-7 text-muted-foreground">
                                        {item.duration}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experiences;
