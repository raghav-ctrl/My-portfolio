'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const Preloader = () => {
    const preloaderRef = useRef(null);

    useGSAP(
        () => {
            const finishPreloader = () => {
                if (typeof window !== 'undefined') {
                    window.__portfolioPreloaderDone = true;
                    window.dispatchEvent(new Event('portfolio:preloader-complete'));
                }
            };

            const prefersReducedMotion =
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (prefersReducedMotion) {
                gsap.set(preloaderRef.current, {
                    autoAlpha: 0,
                    display: 'none',
                    pointerEvents: 'none',
                });
                finishPreloader();
                return;
            }

            if (typeof window !== 'undefined') {
                window.__portfolioPreloaderDone = false;
            }

            const tl = gsap.timeline({
                defaults: {
                    ease: 'power1.inOut',
                },
                onComplete: finishPreloader,
            });

            tl.to('.name-text span', {
                y: 0,
                stagger: { amount: 0.6, from: 'center' },
                duration: 0.8,
                ease: 'back.out(1.7)',
            });

            tl.to('.preloader-item', {
                delay: 0.8,
                y: '-100%',
                duration: 0.8,
                stagger: { amount: 0.4, from: 'center' },
                ease: 'power3.inOut',
            })
                .to('.name-text', { scale: 1.2, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, '<')
                .to(
                    preloaderRef.current,
                    {
                        autoAlpha: 0,
                        display: 'none',
                        pointerEvents: 'none',
                    },
                    '<0.5',
                );
        },
        { scope: preloaderRef },
    );

    return (
        <div className="fixed inset-0 z-[99] flex" data-preloader ref={preloaderRef}>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>

            {/* Welcome Text (center) */}
            <div className="name-text flex flex-col items-center justify-center w-full text-[13vw] lg:text-[140px] tracking-tight font-anton text-white text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none">
                <div className="overflow-hidden">
                    {"RAGHAVENDRA".split('').map((char, index) => (
                        <span key={`top-${index}`} className="inline-block translate-y-full">
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    ))}
                </div>
                <div className="overflow-hidden mt-2">
                    {"PORTFOLIO".split('').map((char, index) => (
                        <span key={`bottom-${index}`} className="inline-block translate-y-full">
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    ))}
                </div>
            </div>

            {/* Removed second line per request */}
        </div>
    );
};

export default Preloader;

