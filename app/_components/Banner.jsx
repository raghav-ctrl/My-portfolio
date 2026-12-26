'use client';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Download } from 'lucide-react';
import React, { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);

    useGSAP(
        () => {
            const prefersReducedMotion =
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            const desktopEntrance = gsap.utils.toArray('.desktop-card-entrance', sectionRef.current);
            const desktopScroll = gsap.utils.toArray('.desktop-card-scroll', sectionRef.current);
            const desktopFloat = gsap.utils.toArray('.desktop-card-float', sectionRef.current);

            const mobileEntrance = gsap.utils.toArray('.mobile-card-entrance', sectionRef.current);
            const mobileScroll = gsap.utils.toArray('.mobile-card-scroll', sectionRef.current);
            const mobileFloat = gsap.utils.toArray('.mobile-card-float', sectionRef.current);

            const allEntrance = [...desktopEntrance, ...mobileEntrance];
            const allScroll = [...desktopScroll, ...mobileScroll];
            const allFloat = [...desktopFloat, ...mobileFloat];

            if (prefersReducedMotion) {
                gsap.set([...allEntrance, ...allScroll, ...allFloat], {
                    x: 0,
                    y: 0,
                    opacity: 1,
                });
                gsap.set('.banner-title-line, .scroll-indicator', {
                    y: 0,
                    opacity: 1,
                });
                return;
            }

            const getDesktopEntranceOffset = () =>
                Math.max(window.innerWidth * 0.55, 520);
            const getMobileEntranceOffset = () =>
                Math.max(window.innerWidth * 0.5, 220);

            const getDesktopScrollTravel = () =>
                Math.max(window.innerWidth * 0.72, 680);
            const getMobileScrollTravel = () =>
                Math.max(window.innerWidth * 0.55, 200);

            let hasStarted = false;
            let failsafeTimer = null;
            const idleTweens = [];
            let entranceTl = null;

            const startIdleFloat = () => {
                if (idleTweens.length > 0) return;

                desktopFloat.forEach((el, index) => {
                    const tween = gsap.to(el, {
                        y: index === 0 ? -8 : 8,
                        duration: index === 0 ? 3.2 : 3.7,
                        ease: 'sine.inOut',
                        repeat: -1,
                        yoyo: true,
                    });
                    idleTweens.push(tween);
                });

                mobileFloat.forEach((el, index) => {
                    const tween = gsap.to(el, {
                        y: index === 0 ? -4 : 4,
                        duration: index === 0 ? 3.0 : 3.4,
                        ease: 'sine.inOut',
                        repeat: -1,
                        yoyo: true,
                    });
                    idleTweens.push(tween);
                });
            };

            const setEntranceOffscreen = () => {
                desktopEntrance.forEach((el, index) => {
                    const dir = index === 0 ? -1 : 1;
                    gsap.set(el, {
                        x: dir * getDesktopEntranceOffset(),
                        opacity: 0,
                    });
                });
                mobileEntrance.forEach((el, index) => {
                    const dir = index === 0 ? -1 : 1;
                    gsap.set(el, {
                        x: dir * getMobileEntranceOffset(),
                        opacity: 0,
                    });
                });
                gsap.set('.scroll-indicator', { y: 16, opacity: 0 });
            };

            const playEntrance = () => {
                if (hasStarted) return;
                hasStarted = true;
                if (failsafeTimer) {
                    clearTimeout(failsafeTimer);
                    failsafeTimer = null;
                }

                // Always make sure the hero title is visible immediately
                gsap.set('.banner-title-line', { y: 0, opacity: 1 });

                // If the user refreshed midway down the page, skip the entrance so
                // scroll scrubbing positions the cards accurately when scrolling back up.
                if (window.scrollY > 80) {
                    gsap.set(allEntrance, { x: 0, opacity: 1 });
                    gsap.set('.scroll-indicator', { y: 0, opacity: 1 });
                    startIdleFloat();
                    ScrollTrigger.refresh();
                    return;
                }

                entranceTl = gsap.timeline({
                    defaults: { ease: 'power3.out' },
                });

                // Both cards float in together from left and right (1.2s ease-out)
                // and settle beside the text without meeting in the center.
                entranceTl.addLabel('cardsIn', 0);

                desktopEntrance.forEach((el, index) => {
                    const dir = index === 0 ? -1 : 1;
                    entranceTl.fromTo(
                        el,
                        { x: dir * getDesktopEntranceOffset(), opacity: 0 },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 1.2,
                            ease: 'power3.out',
                        },
                        'cardsIn',
                    );
                });

                mobileEntrance.forEach((el, index) => {
                    const dir = index === 0 ? -1 : 1;
                    entranceTl.fromTo(
                        el,
                        { x: dir * getMobileEntranceOffset(), opacity: 0 },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 1.2,
                            ease: 'power3.out',
                        },
                        'cardsIn',
                    );
                });

                entranceTl.call(startIdleFloat, [], 'cardsIn+=1.2');

                entranceTl.fromTo(
                    '.scroll-indicator',
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.45 },
                    'cardsIn+=0.9',
                );
            };

            // Scroll layer (scrubbed): left card travels RIGHT, right card travels LEFT,
            // crossing at slightly different heights and fading out as the hero ends.
            // Scrolling back up reverses the exact same path back to resting position.
            const desktopScrollTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom 15%',
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            desktopScroll.forEach((el, index) => {
                const travelDir = index === 0 ? 1 : -1;
                const heightOffset = index === 0 ? -52 : 52;
                desktopScrollTl.fromTo(
                    el,
                    { x: 0, y: 0, opacity: 1 },
                    {
                        x: () => travelDir * getDesktopScrollTravel(),
                        y: heightOffset,
                        opacity: 0,
                        ease: 'none',
                    },
                    0,
                );
            });

            const mobileScrollTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom 20%',
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            mobileScroll.forEach((el, index) => {
                const travelDir = index === 0 ? 1 : -1;
                const heightOffset = index === 0 ? -24 : 24;
                mobileScrollTl.fromTo(
                    el,
                    { x: 0, y: 0, opacity: 1 },
                    {
                        x: () => travelDir * getMobileScrollTravel(),
                        y: heightOffset,
                        opacity: 0,
                        ease: 'none',
                    },
                    0,
                );
            });

            // Subtle scroll fade out for the hero headline
            gsap.to('.banner-title', {
                y: -90,
                opacity: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            // Keep "ASPIRING SOFTWARE ENGINEER" always visible immediately — only
            // the cards wait for the "Raghavendra Portfolio" preloader to finish.
            gsap.set('.banner-title-line', { y: 0, opacity: 1 });

            const preloaderEl = document.querySelector('[data-preloader]');
            const isPreloaderActive =
                preloaderEl &&
                window.getComputedStyle(preloaderEl).display !== 'none' &&
                parseFloat(window.getComputedStyle(preloaderEl).opacity) > 0;

            if (window.scrollY > 80 || window.__portfolioPreloaderDone || !isPreloaderActive) {
                playEntrance();
            } else {
                setEntranceOffscreen();
                window.addEventListener('portfolio:preloader-complete', playEntrance, {
                    once: true,
                });
                // Failsafe in case dev HMR interrupts the preloader callback
                failsafeTimer = setTimeout(playEntrance, 4500);
            }

            return () => {
                window.removeEventListener('portfolio:preloader-complete', playEntrance);
                if (failsafeTimer) clearTimeout(failsafeTimer);
                entranceTl?.kill();
                idleTweens.forEach((tween) => tween.kill());
            };
        },
        { scope: sectionRef, dependencies: [] },
    );

    return (
        <section className="relative overflow-hidden hero-bg" id="banner" ref={sectionRef}>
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

                {/* Resume button — accessible on desktop and mobile */}
                <div className="absolute bottom-[190px] sm:bottom-[210px] md:bottom-24 left-1/2 -translate-x-1/2 z-[14]">
                    <a
                        href="/resume.pdf"
                        download
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-background shadow-lg transition hover:bg-primary hover:text-primary-foreground"
                    >
                        <Download size={14} strokeWidth={2} aria-hidden="true" />
                        Download resume
                    </a>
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

            {/* Floating White Cards — Desktop (flanking outer edges of text, separate wrappers for entrance / scroll / float) */}
            <div className="hidden md:block absolute inset-0 pointer-events-none z-[5]">
                {/* Left Card: Developed By */}
                <div className="pointer-events-auto absolute top-1/2 left-[clamp(14px,3vw,56px)] -translate-y-1/2 z-[12] md:scale-[0.82] lg:scale-100 origin-left will-change-transform">
                    <div className="desktop-card-entrance will-change-transform">
                        <div className="desktop-card-scroll will-change-transform">
                            <div className="desktop-card-float will-change-transform">
                                <div style={{ transform: 'rotate(-6deg)' }}>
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
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Card: Academics & Exp */}
                <div className="pointer-events-auto absolute top-1/2 right-[clamp(14px,3vw,56px)] -translate-y-1/2 z-[12] md:scale-[0.82] lg:scale-100 origin-right will-change-transform">
                    <div className="desktop-card-entrance will-change-transform">
                        <div className="desktop-card-scroll will-change-transform">
                            <div className="desktop-card-float will-change-transform">
                                <div style={{ transform: 'rotate(5deg)' }}>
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
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile: Cards scaled down beside each other at the bottom */}
            <div className="md:hidden absolute bottom-6 sm:bottom-8 left-0 right-0 px-3 z-[5] max-w-md mx-auto pointer-events-none">
                <div className="flex gap-3 justify-between pointer-events-auto">
                    {/* Mobile Card 1 */}
                    <div className="flex-1 scale-[0.94] origin-left">
                        <div className="mobile-card-entrance will-change-transform">
                            <div className="mobile-card-scroll will-change-transform">
                                <div className="mobile-card-float will-change-transform">
                                    <div style={{ transform: 'rotate(-2deg)' }}>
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
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Card 2 */}
                    <div className="flex-1 scale-[0.94] origin-right">
                        <div className="mobile-card-entrance will-change-transform">
                            <div className="mobile-card-scroll will-change-transform">
                                <div className="mobile-card-float will-change-transform">
                                    <div style={{ transform: 'rotate(2deg)' }}>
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
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
