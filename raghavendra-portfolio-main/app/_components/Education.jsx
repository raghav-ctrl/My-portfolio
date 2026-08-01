'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_EDUCATION } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Calendar, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Education = () => {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            gsap.from('[data-edu-item]', {
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.18,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse',
                },
            });

            gsap.from('.timeline-line-fill', {
                scaleY: 0,
                duration: 1.4,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse',
                },
            });
        },
        { scope: containerRef, dependencies: [] },
    );

    return (
        <section className="section-edu-theme themed-section" id="education" ref={containerRef}>
            <div className="container">
                <SectionTitle
                    title="Education"
                    icon={
                        <GraduationCap
                            size={28}
                            className="text-primary"
                            strokeWidth={1.6}
                        />
                    }
                />

                <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <p className="section-lead">
                        My academic path blends electronics, computation, and software
                        thinking, which is why the work naturally moves between systems,
                        interfaces, and applied engineering.
                    </p>
                    <div className="glass-pill">Academic rigor + applied product thinking</div>
                </div>

                {/* Timeline Layout */}
                <div className="edu-timeline">
                    {/* Vertical line */}
                    <div className="edu-timeline-track" aria-hidden="true">
                        <div className="timeline-line-fill" />
                    </div>

                    {MY_EDUCATION.map((item, index) => (
                        <div className="edu-timeline-item" data-edu-item key={item.degree}>
                            {/* Node */}
                            <div className="edu-timeline-node" aria-hidden="true">
                                <span className="edu-node-number">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="edu-timeline-content">
                                <div className="edu-timeline-header">
                                    <h3 className="edu-degree">{item.degree}</h3>
                                    <div className="edu-institution">
                                        <GraduationCap size={15} strokeWidth={1.6} className="edu-inst-icon" />
                                        {item.institution}
                                    </div>
                                </div>

                                <div className="edu-meta-row">
                                    <span className="edu-meta-chip">
                                        <Calendar size={13} strokeWidth={1.8} />
                                        {item.duration}
                                    </span>
                                    <span className="edu-meta-chip">
                                        <MapPin size={13} strokeWidth={1.8} />
                                        {item.location}
                                    </span>
                                    {item.grade && (
                                        <span className="edu-meta-chip edu-meta-grade">
                                            <Trophy size={13} strokeWidth={1.8} />
                                            {item.grade}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
