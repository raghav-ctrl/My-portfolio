'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
    useLenis(() => {
        ScrollTrigger.update();
    });

    useEffect(() => {
        ScrollTrigger.refresh();
    }, []);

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
