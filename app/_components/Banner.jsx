'use client';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React, { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const containerRef = useRef(null);

    // Title entrance animation — text enters first, then cards fly in after ~5s
    useGSAP(
        () => {
            const masterTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            // Step 1: Background title lines slide in (visible for ~5 seconds before cards)
            masterTl.from('.banner-title-line', {
                y: 120,
                opacity: 0,
                duration: 1.2,
                stagger: 0.25,
            });

            // Pause so the background text is visible alone for a few seconds
            masterTl.addLabel('textVisible', '+=2.5');

            // Step 2: Cards fly in slowly from the far edges (tilted)
            const cards = containerRef.current?.querySelectorAll('.desktop-card');
            if (cards && cards.length > 0) {
                // Left card flies in from far left
                masterTl.from(
                    cards[0],
                    {
                        x: -1400,
                        y: 400,
                        rotation: -50,
                        opacity: 0,
                        duration: 2.2,
                        ease: 'power2.out',
                    },
                    'textVisible'
                );

                // Right card flies in from far right (slight stagger)
                if (cards.length > 1) {
                    masterTl.from(
                        cards[1],
                        {
                            x: 1400,
                            y: 400,
                            rotation: 50,
                            opacity: 0,
                            duration: 2.2,
                            ease: 'power2.out',
                        },
                        'textVisible+=0.3'
                    );
                }

                // Step 2b: Cards settle to a noticeable tilt
                masterTl.to(
                    cards[0],
                    {
                        rotation: -8,
                        duration: 1.0,
                        ease: 'power2.out',
                    },
                    '-=0.8'
                );
                if (cards.length > 1) {
                    masterTl.to(
                        cards[1],
                        {
                            rotation: 5,
                            duration: 1.0,
                            ease: 'power2.out',
                        },
                        '<'
                    );
                }
            }

            // Step 3: Scroll indicator fades in
            masterTl.from('.scroll-indicator', { y: 20, opacity: 0, duration: 0.5 }, '-=0.5');
        },
        { scope: containerRef, dependencies: [] },
    );

    // Cards scroll animation (Pinned)
    useGSAP(
        () => {
            const wrappers = containerRef.current?.querySelectorAll('.desktop-card');
            if (!wrappers || wrappers.length === 0) return;

            const scrollEndPositions = [
                { y: -600, rotation: 15 },
                { y: -700, rotation: -15 },
            ];

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1,
                },
            });

            wrappers.forEach((wrapper, index) => {
                if (index >= scrollEndPositions.length) return;
                tl.to(
                    wrapper,
                    {
                        y: scrollEndPositions[index].y,
                        rotation: scrollEndPositions[index].rotation,
                        ease: 'none',
                    },
                    0,
                );
            });

            // Add CSS-based floating animation classes instead of GSAP infinite tweens
            // This avoids 6 concurrent GSAP tweens (3 per card × 2 cards)
            wrappers.forEach((wrapper, i) => {
                const card = wrapper.querySelector('.hero-card-white');
                if (card) {
                    card.classList.add(i === 0 ? 'float-card-1' : 'float-card-2');
                }
            });
        },
        { scope: containerRef, dependencies: [] },
    );

    // Scroll fade out for title text
    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.to('.banner-title', { y: -100, opacity: 0 });
        },
        { scope: containerRef, dependencies: [] },
    );

    return (
        <section className="relative overflow-hidden hero-bg" id="banner">
            <div
                className="container h-[100svh] min-h-[560px] md:min-h-[700px] flex items-center justify-center relative"
                ref={containerRef}
            >
                {/* Giant Background Typography */}
                <div className="absolute inset-0 z-[1] flex flex-col justify-center items-center px-4 md:px-8 pointer-events-none select-none">
                    <h1 className="banner-title w-full">
                        <span className="banner-title-line hero-title-text block text-center">
                            ASPIRING
                        </span>
                        <span className="banner-title-line hero-title-text block text-center">
                            SOFTWARE
                        </span>
                        <span className="banner-title-line hero-title-text block text-center">
                            ENGINEER
                        </span>
                    </h1>
                </div>

                {/* Floating White Cards — Desktop */}
                <div className="hidden md:block absolute inset-0 pointer-events-none z-[5]">
                    {/* Card 1: About / Developed By */}
                    <div
                        className="hero-parallax-wrapper desktop-card pointer-events-auto absolute z-[12]"
                        style={{
                            top: '12%',
                            left: '8%',
                        }}
                    >
                        <div className="hero-card-white">
                            <div className="flex flex-col h-full">
                                <div className="flex-1">
                                    <div className="hero-card-dot"></div>
                                    <h4 className="hero-card-label">DEVELOPED BY</h4>
                                    <p className="hero-card-sublabel">
                                        (T. RAGHAVENDRA RAHUL)
                                    </p>

                                    <div className="hero-card-links">
                                        {SOCIAL_LINKS.map((link) => (
                                            <a
                                                key={link.name}
                                                href={link.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="hero-card-link-item"
                                            >
                                                {link.name.toUpperCase()} @
                                                {link.url
                                                    .split('/')
                                                    .filter(Boolean)
                                                    .pop()
                                                    .toUpperCase()}
                                            </a>
                                        ))}
                                        <span className="hero-card-link-item normal-case">
                                            {GENERAL_INFO.email}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <p className="hero-card-action">ACTION</p>
                                    <span className="hero-card-arrow">↓</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Contact / Profile */}
                    <div
                        className="hero-parallax-wrapper desktop-card pointer-events-auto absolute z-[12]"
                        style={{
                            top: '6%',
                            right: '5%',
                        }}
                    >
                        <div className="hero-card-white">
                            <div className="flex flex-col h-full">
                                <div className="flex-1">
                                    <div className="hero-card-dot"></div>
                                    <h4 className="hero-card-label">ACADEMICS & EXP</h4>
                                    <p className="hero-card-sublabel mt-2.5 mb-3 text-[10px] normal-case leading-snug opacity-80">
                                        Multi-disciplinary ECM (Electronics and Computer Engineering) graduate combining software development, cloud computing, and creative design expertise.
                                    </p>

                                    <div className="hero-card-links">
                                        <span className="hero-card-link-item">
                                            CGPA 8.5 / 10
                                        </span>
                                        <span className="hero-card-link-item">
                                            5 INTERNSHIPS
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-auto flex items-end justify-between">
                                    <h3 className="hero-card-monogram">TRR</h3>
                                    <p className="hero-card-contact-label">(PROFILE)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile: Cards at bottom */}
                <div className="md:hidden absolute bottom-4 sm:bottom-6 left-0 right-0 px-4 z-[5] max-w-md mx-auto">
                    <div className="flex gap-3 justify-center">
                        {/* Mobile Card 1 */}
                        <div className="hero-parallax-wrapper flex-1" style={{ transform: 'rotate(-2deg)' }}>
                            <div className="hero-card-white hero-card-mobile flex flex-col justify-between">
                                <div>
                                    <div className="hero-card-dot" style={{ background: 'hsl(var(--primary))' }}></div>
                                    <h4 className="hero-card-label text-[11px] sm:text-xs">DEVELOPED BY</h4>
                                    <p className="hero-card-sublabel text-[10px] text-muted-foreground mt-0.5 mb-1.5">(T.R. RAHUL)</p>
                                </div>
                                <div className="hero-card-links">
                                    <span className="hero-card-link-item text-[9px] truncate block">
                                        GITHUB @RAGHAV-CTRL
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Card 2 */}
                        <div className="hero-parallax-wrapper flex-1" style={{ transform: 'rotate(2deg)' }}>
                            <div className="hero-card-white hero-card-mobile flex flex-col justify-between">
                                <div>
                                    <div className="hero-card-dot" style={{ background: 'hsl(var(--secondary))' }}></div>
                                    <h4 className="hero-card-label text-[11px] sm:text-xs">ACADEMICS & EXP</h4>
                                    <p className="hero-card-sublabel text-[9px] text-muted-foreground mt-0.5 mb-1.5">5 INTERNSHIPS</p>
                                </div>
                                <div className="flex items-end justify-between">
                                    <h3 className="hero-card-monogram text-2xl sm:text-3xl">TRR</h3>
                                    <span className="text-[9px] font-semibold tracking-wider text-muted-foreground">PROFILE</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 z-[6] flex flex-col items-center gap-2 pointer-events-none max-md:hidden">
                    <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/50 font-medium">
                        Scroll
                    </span>
                    <div className="w-[1px] h-8 bg-foreground/30 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-foreground/80 animate-scroll-line"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
