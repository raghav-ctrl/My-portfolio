'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Download, MoveUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';

const COLORS = [
    'bg-yellow-500 text-black',
    'bg-blue-500 text-white',
    'bg-teal-500 text-black',
    'bg-indigo-500 text-white',
    'bg-emerald-500 text-white',
    'bg-purple-500 text-white',
    'bg-rose-500 text-white',
    'bg-orange-500 text-black',
];

const MENU_LINKS = [
    {
        name: 'Home',
        url: '/',
    },
    {
        name: 'About Me',
        url: '/#about-me',
    },
    {
        name: 'Skills',
        url: '/#my-stack',
    },
    {
        name: 'Education',
        url: '/#education',
    },
    {
        name: 'Certifications',
        url: '/#certifications',
    },
    {
        name: 'Experience',
        url: '/#my-experience',
    },
    {
        name: 'Projects',
        url: '/#selected-projects',
    },
    {
        name: 'Contact',
        url: '/#contact',
    },
];

import { useLenis } from 'lenis/react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();
    const lenis = useLenis();

    const handleNavClick = (url) => {
        setIsMenuOpen(false);
        if (url.startsWith('/#') || url === '/') {
            const targetId = url === '/' ? 'banner' : url.substring(2);
            const element = document.getElementById(targetId);
            if (element && lenis) {
                lenis.scrollTo(element, { duration: 1.2, offset: -20 });
                return;
            }
        }
        router.push(url);
    };

    return (
        <>
            <div className="sticky top-0 z-[60]">
                <button
                    type="button"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    className={cn(
                        'group size-12 absolute top-5 right-5 md:right-10 z-[60] rounded-full',
                    )}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span
                        className={cn(
                            'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 -translate-y-[5px] ',
                            {
                                'rotate-45 -translate-y-1/2': isMenuOpen,
                                'md:group-hover:rotate-12': !isMenuOpen,
                            },
                        )}
                    ></span>
                    <span
                        className={cn(
                            'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 translate-y-[5px] ',
                            {
                                '-rotate-45 -translate-y-1/2': isMenuOpen,
                                'md:group-hover:-rotate-12': !isMenuOpen,
                            },
                        )}
                    ></span>
                </button>
            </div>

            <div
                className={cn(
                    'overlay fixed inset-0 z-[40] bg-black/70 transition-all duration-150',
                    {
                        'opacity-0 invisible pointer-events-none': !isMenuOpen,
                    },
                )}
                onClick={() => setIsMenuOpen(false)}
            ></div>

            <div
                className={cn(
                    'fixed top-0 right-0 h-[100dvh] max-h-[100dvh] w-[500px] max-w-[calc(100vw-1.5rem)] sm:max-w-[calc(100vw-3rem)] transform translate-x-full transition-transform duration-700 z-[50] overflow-y-auto overflow-x-hidden gap-y-10 py-10 pb-16',
                    'flex flex-col lg:justify-center',
                    { 'translate-x-0': isMenuOpen, 'pointer-events-none': !isMenuOpen },
                )}
            >
                <div
                    className={cn(
                        'fixed inset-0 scale-150 translate-x-1/2 rounded-[50%] bg-background-light duration-700 delay-150 z-[-1]',
                        {
                            'translate-x-0': isMenuOpen,
                        },
                    )}
                ></div>

                <div className="grow flex md:items-center w-full max-w-[320px] px-6 sm:px-0 mx-auto">
                    <div className="flex gap-10 lg:justify-between max-lg:flex-col w-full">
                        <div className="max-lg:order-2">
                            <p className="text-muted-foreground mb-5 md:mb-8">
                                SOCIAL
                            </p>
                            <ul className="space-y-3">
                                {SOCIAL_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-lg capitalize hover:underline"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="">
                            <p className="text-muted-foreground mb-5 md:mb-8">
                                MENU
                            </p>
                            <ul className="space-y-3">
                                {MENU_LINKS.map((link, idx) => (
                                    <li key={link.name}>
                                        <button
                                            onClick={() => handleNavClick(link.url)}
                                            className="group text-xl flex items-center gap-3"
                                        >
                                            <span
                                                className={cn(
                                                    'size-3.5 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-[200%] transition-all',
                                                    COLORS[idx],
                                                )}
                                            >
                                                <MoveUpRight
                                                    size={8}
                                                    className="scale-0 group-hover:scale-100 transition-all"
                                                />
                                            </span>
                                            {link.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-[320px] px-6 sm:px-0 mx-auto space-y-5">
                    <a
                        href="/resume.pdf"
                        download
                        onClick={() => setIsMenuOpen(false)}
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-background transition hover:bg-primary hover:text-primary-foreground"
                    >
                        <Download size={14} strokeWidth={2} aria-hidden="true" />
                        Download resume
                    </a>

                    <div>
                        <p className="text-muted-foreground mb-3">GET IN TOUCH</p>
                        <a href={`mailto:${GENERAL_INFO.email}`} className="break-all hover:underline">
                            {GENERAL_INFO.email}
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;

