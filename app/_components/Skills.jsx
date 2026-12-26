'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_STACK } from '@/lib/data';
import { animateAlternatingCards } from '@/lib/scrollAnimations';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import {
    Cloud,
    Code2,
    Database,
    HardDrive,
    Layers3,
    Network,
    Server,
    Terminal,
    Wrench,
    Zap,
} from 'lucide-react';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CATEGORY_META = {
    cloud: { icon: Cloud, label: 'Cloud' },
    database: { icon: Database, label: 'Database' },
    frontend: { icon: Layers3, label: 'Frontend' },
    backend: { icon: Server, label: 'Backend' },
    tools: { icon: Wrench, label: 'Tools' },
};

const SKILL_ICON_MAP = {
    lambda: Zap,
    s3: HardDrive,
    gateway: Network,
    sql: Database,
    python: Terminal,
    fastapi: Zap,
};

const Skills = () => {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            animateAlternatingCards('[data-skill-row]', {
                desktopX: 110,
                mobileX: 40,
                y: 16,
                rotation: 2,
                duration: 0.7,
                scope: containerRef.current,
            });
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
                        I build web apps with React and serverless backends on AWS.
                    </p>
                    <div className="glass-pill">Full-stack &amp; cloud</div>
                </div>

                {/* Compact skill rows */}
                <div className="skill-rows-container">
                    {entries.map(([key, value]) => {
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
                                    {value.map((item) => {
                                        const FallbackIcon =
                                            SKILL_ICON_MAP[item.iconKey] || Code2;

                                        return (
                                            <div
                                                className="skill-chip"
                                                key={item.name}
                                            >
                                                <span className="skill-chip-icon">
                                                    {item.icon ? (
                                                        <Image
                                                            src={item.icon}
                                                            alt={item.name}
                                                            width={24}
                                                            height={24}
                                                            className="max-h-6 w-auto"
                                                        />
                                                    ) : (
                                                        <FallbackIcon
                                                            size={18}
                                                            strokeWidth={1.8}
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                </span>
                                                <span className="skill-chip-name">{item.name}</span>
                                            </div>
                                        );
                                    })}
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
