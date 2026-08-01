'use client';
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
            gsap.from('.slide-up-and-fade', {
                y: 80,
                opacity: 0,
                duration: 1.2,
                ease: 'power4.out',
                stagger: 0.15,
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse',
                },
            });

            // Card entrance: Left card flies from left (-180px), right card flies from right (+180px)
            const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

            gsap.from('[data-about-card-left]', {
                x: isMobile ? -60 : -180,
                y: 40,
                rotate: isMobile ? -4 : -8,
                opacity: 0,
                scale: 0.92,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: cardsGridRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
            });

            gsap.from('[data-about-card-right]', {
                x: isMobile ? 60 : 180,
                y: 40,
                rotate: isMobile ? 4 : 8,
                opacity: 0,
                scale: 0.92,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: cardsGridRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
            });

            // Gentle parallax lift (vertical motion + soft tilt, keeping cards 100% inside container boundaries)
            const scrubTl = gsap.timeline({
                scrollTrigger: {
                    trigger: cardsGridRef.current,
                    start: 'top 80%',
                    end: 'bottom top',
                    scrub: 1,
                },
            });

            scrubTl.to(
                '[data-about-card-left]',
                {
                    y: -50,
                    rotate: -4,
                    ease: 'none',
                },
                0,
            );

            scrubTl.to(
                '[data-about-card-right]',
                {
                    y: -30,
                    rotate: 4,
                    ease: 'none',
                },
                0,
            );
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
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-anton uppercase text-foreground leading-[1.05] max-w-5xl tracking-tight">
                        Architecting Scalable Solutions at the Intersection of Cloud, AI, and Design.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 relative z-10" ref={cardsGridRef}>
                    <div className="md:col-span-6 lg:col-span-5" data-about-card-left>
                        {/* Premium Card 1 */}
                        <div className="hero-card-white !w-full !h-auto !min-h-[380px] flex flex-col justify-between float-card-1">
                            <div>
                                <div className="hero-card-dot" style={{ background: 'hsl(var(--primary))' }}></div>
                                <h4 className="hero-card-label">TECHNICAL FOUNDATION</h4>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-6">
                                    As an Electronics and Computer Engineering graduate, I specialize in building production-grade frontend ecosystems and robust cloud infrastructures. My technical foundation is backed by five intensive internships, extensive AWS & IBM cloud certifications, and published Scopus-indexed research.
                                </p>
                            </div>
                            
                            <div className="mt-10 flex items-end justify-between">
                                <h3 className="hero-card-monogram text-6xl">EXP</h3>
                                <p className="hero-card-contact-label">(05 INTERNSHIPS)</p>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-6 lg:col-span-7 mt-0 md:mt-12" data-about-card-right>
                        {/* Premium Card 2 */}
                        <div className="hero-card-white !w-full !h-auto !min-h-[380px] flex flex-col justify-between float-card-2">
                            <div>
                                <div className="hero-card-dot" style={{ background: 'hsl(var(--secondary))' }}></div>
                                <h4 className="hero-card-label">MULTI-DISCIPLINARY APPROACH</h4>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-6">
                                    Beyond code, I bring a unique multi-disciplinary approach—combining deep expertise in software architecture, data engineering, and creative visual design to deliver measurable business impact. I am a self-driven communicator and a natural leader eager to build scalable and innovative digital ecosystems.
                                </p>
                            </div>
                            
                            <div className="mt-10 flex items-end justify-between">
                                <h3 className="hero-card-monogram text-6xl">VISION</h3>
                                <p className="hero-card-contact-label">(SCALABILITY)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;

