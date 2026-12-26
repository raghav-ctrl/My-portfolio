'use client';
import { animateAlternatingCards } from '@/lib/scrollAnimations';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef(null);
    const cardsGridRef = React.useRef(null);

    useGSAP(
        () => {
            const prefersReducedMotion =
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (!prefersReducedMotion) {
                gsap.fromTo(
                    '.slide-up-and-fade',
                    { y: 40 },
                    {
                        y: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        stagger: 0.1,
                        scrollTrigger: {
                            trigger: container.current,
                            start: 'top 90%',
                            end: 'bottom 10%',
                            toggleActions: 'play reverse play reverse',
                        },
                    },
                );
            }

            animateAlternatingCards('[data-about-card]', {
                desktopX: 140,
                mobileX: 48,
                y: 26,
                rotation: 4,
                duration: 0.85,
                scope: cardsGridRef.current,
            });
        },
        { scope: container, dependencies: [] },
    );

    return (
        <section className="relative overflow-hidden hero-bg py-24 md:py-32" id="about-me">
            <div className="container relative z-10" ref={container}>
                <div className="mb-16 slide-up-and-fade">
                    <div className="inline-flex items-center gap-3 mb-6">
                        <div className="w-2 h-2 rounded-full bg-[hsl(var(--hero-text))]"></div>
                        <p className="hero-card-label m-0 text-[hsl(var(--hero-text))]">WHO AM I</p>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-anton uppercase text-foreground leading-[1.05] max-w-5xl tracking-tight">
                        I build web apps with React and serverless backends on AWS.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 relative z-10" ref={cardsGridRef}>
                    <div className="md:col-span-6 lg:col-span-5" data-about-card>
                        <div className="hero-card-white !w-full !h-auto !min-h-[340px] flex flex-col justify-between float-card-1">
                            <div>
                                <div className="hero-card-dot" style={{ background: 'hsl(var(--primary))' }}></div>
                                <h4 className="hero-card-label">TECHNICAL FOUNDATION</h4>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-6">
                                    I build web apps with React and serverless backends on AWS. My background as an Electronics and Computer Engineering graduate is backed by five internships, AWS &amp; IBM cloud certifications, and published Scopus-indexed research.
                                </p>
                            </div>

                            <div className="mt-10 flex items-end justify-between">
                                <h3 className="hero-card-monogram text-5xl sm:text-6xl">EXP</h3>
                                <p className="hero-card-contact-label">(05 INTERNSHIPS)</p>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-6 lg:col-span-7 mt-0 md:mt-12" data-about-card>
                        <div className="hero-card-white !w-full !h-auto !min-h-[340px] flex flex-col justify-between float-card-2">
                            <div>
                                <div className="hero-card-dot" style={{ background: 'hsl(var(--secondary))' }}></div>
                                <h4 className="hero-card-label">MULTI-DISCIPLINARY APPROACH</h4>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-6">
                                    Beyond code, I combine software development, data engineering, and UI design to solve practical problems clearly and reliably.
                                </p>
                            </div>

                            <div className="mt-10 flex items-end justify-between">
                                <h3 className="hero-card-monogram text-5xl sm:text-6xl">BUILD</h3>
                                <p className="hero-card-contact-label">(WEB + CLOUD)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
