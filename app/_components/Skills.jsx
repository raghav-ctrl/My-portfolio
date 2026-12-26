'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_STACK } from '@/lib/data';
import { animateAlternatingCards } from '@/lib/scrollAnimations';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import { Cloud, Code2, Database, Layers3, Server, Wrench } from 'lucide-react';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CATEGORY_META = {
    cloud: { icon: Cloud, label: 'Cloud' },
    database: { icon: Database, label: 'Database' },
    frontend: { icon: Layers3, label: 'Frontend' },
    backend: { icon: Server, label: 'Backend' },
    tools: { icon: Wrench, label: 'Tools' },
};

const Skills = () => {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            animateAlternatingCards('[data-skill-row]', {
                desktopX: 120,
                mobileX: 48,
                y: 20,
                rotation: 2.5,
                duration: 0.75,
                scope: containerRef.current,
            });

            gsap.fromTo(
                '[data-skill-chip]',
                { y: 14, opacity: 0, scale: 0.92 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.45,
                    ease: 'back.out(1.4)',
                    stagger: 0.02,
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

    const entries = Object.entries(MY_STACK);

    return (
        <section className="themed-section section-skills-theme" id="my-stack" ref={containerRef}>
            <div className="container">
                <SectionTitle
                    title="My Stack"
                    icon={<Code2 size={28} className="text-primary" strokeWidth={1.6} />}
                />

                <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <p className="section-lead">
                        I work across interfaces, APIs, cloud, and delivery tooling,
                        with an emphasis on polished frontend systems and scalable
                        product architecture.
                    </p>
                    <div className="glass-pill">Modern frontend + cloud-ready execution</div>
                </div>

                {/* Compact skill rows */}
                <div className="skill-rows-container">
                    {entries.map(([key, value], index) => {
                        const meta = CATEGORY_META[key];
                        const Icon = meta.icon;

                        return (
                            <div
                                className="skill-row"
                                data-skill-row
                                key={key}
                            >
                                {/* Category label */}
                                <div className="skill-row-label">
                                    <div className="skill-row-icon-wrap">
                                        <Icon size={20} strokeWidth={1.6} />
                                    </div>
                                    <span className="skill-row-category">{meta.label}</span>
                                </div>

                                {/* Divider */}
                                <div className="skill-row-divider" aria-hidden="true" />

                                {/* Chips */}
                                <div className="skill-row-chips">
                                    {value.map((item) => (
                                        <div
                                            className="skill-chip"
                                            data-skill-chip
                                            key={item.name}
                                        >
                                            <span className="skill-chip-icon">
                                                <Image
                                                    src={item.icon}
                                                    alt={item.name}
                                                    width={24}
                                                    height={24}
                                                    className="max-h-6 w-auto"
                                                />
                                            </span>
                                            <span className="skill-chip-name">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;
