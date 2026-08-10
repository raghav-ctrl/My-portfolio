'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_STACK } from '@/lib/data';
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
            gsap.from('[data-skill-row]', {
                y: 30,
                opacity: 0,
                duration: 0.7,
                ease: 'power3.out',
                stagger: 0.1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse',
                },
            });

            gsap.from('[data-skill-chip]', {
                y: 16,
                opacity: 0,
                scale: 0.9,
                duration: 0.5,
                ease: 'back.out(1.4)',
                stagger: 0.025,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 68%',
                    toggleActions: 'play none none reverse',
                },
            });
        },
        { scope: containerRef, dependencies: [] },
    );

    const entries = Object.entries(MY_STACK);

    return (
        <section className="hero-bg themed-section" id="my-stack" ref={containerRef}>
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
