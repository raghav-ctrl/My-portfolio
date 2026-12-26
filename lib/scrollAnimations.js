import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates a list of cards so even cards float in from the left and odd cards
 * float in from the right when scrolled into view — both top-to-bottom and
 * bottom-to-top. Uses transform-only motion so text stays readable immediately.
 */
export function animateAlternatingCards(
    targets,
    {
        desktopX = 120,
        mobileX = 48,
        y = 20,
        rotation = 2.5,
        duration = 0.75,
        start = 'top 92%',
        end = 'bottom 8%',
        scope,
    } = {},
) {
    const items = gsap.utils.toArray(targets, scope);
    if (!items.length) return;

    const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        gsap.set(items, { x: 0, y: 0, rotation: 0, opacity: 1 });
        return;
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const distance = isMobile ? mobileX : desktopX;
    const tilt = isMobile ? rotation * 0.6 : rotation;

    items.forEach((item, index) => {
        const direction = index % 2 === 0 ? -1 : 1;

        gsap.fromTo(
            item,
            {
                x: direction * distance,
                y,
                rotation: direction * tilt,
                opacity: 1,
            },
            {
                x: 0,
                y: 0,
                rotation: 0,
                opacity: 1,
                duration,
                ease: 'power3.out',
                overwrite: 'auto',
                scrollTrigger: {
                    trigger: item,
                    start,
                    end,
                    toggleActions: 'play reverse play reverse',
                    invalidateOnRefresh: true,
                },
            },
        );
    });
}
