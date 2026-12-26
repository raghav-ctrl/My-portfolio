'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
    const [reducedMotion, setReducedMotion] = useState(false);

    useLenis(() => {
        if (!reducedMotion) {
            ScrollTrigger.update();
        }
    });

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mediaQuery.matches);

        const handleChange = (event) => setReducedMotion(event.matches);
        mediaQuery.addEventListener('change', handleChange);
        ScrollTrigger.refresh();

        return () => {
            mediaQuery.removeEventListener('change', handleChange);
        };
    }, []);

    if (reducedMotion) {
        return <>{children}</>;
    }

    return (
        <ReactLenis
            root
            options={{
                lerp: 0.1,
                duration: 1.2,
                smoothWheel: true,
                wheelMultiplier: 1,
                touchMultiplier: 1.8,
                syncTouch: true,
            }}
        >
            {children}
        </ReactLenis>
    );
}
