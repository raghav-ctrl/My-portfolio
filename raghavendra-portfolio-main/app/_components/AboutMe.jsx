'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 70%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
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

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 relative z-10">
                    <div className="md:col-span-6 lg:col-span-5 slide-up-and-fade">
                        {/* Premium Card 1 */}
                        <div className="hero-card-white !w-full !h-auto !min-h-[380px] flex flex-col justify-between">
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

                    <div className="md:col-span-6 lg:col-span-7 slide-up-and-fade mt-0 md:mt-12">
                        {/* Premium Card 2 */}
                        <div className="hero-card-white !w-full !h-auto !min-h-[380px] flex flex-col justify-between">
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

