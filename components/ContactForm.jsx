'use client';

import { GENERAL_INFO } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Mail, Send } from 'lucide-react';
import { useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INITIAL_FORM = {
    name: '',
    email: '',
    company: '',
    message: '',
    website: '',
};

function buildMailtoHref(form) {
    const subject = GENERAL_INFO.emailSubject || "Let's collaborate on a project";
    const bodyLines = [
        'Hi Raghavendra Rahul,',
        '',
        form.message || GENERAL_INFO.emailBody || '',
        '',
        `Name: ${form.name || 'Your name'}`,
        `Email: ${form.email || 'your@email.com'}`,
        `Company: ${form.company || 'Not provided'}`,
    ];
    const params = new URLSearchParams({
        subject,
        body: bodyLines.join('\n'),
    });

    return `mailto:${GENERAL_INFO.email}?${params.toString()}`;
}

const baseFieldClasses =
    'w-full rounded-[1.4rem] border border-white/20 bg-white/10 px-4 py-3 text-base text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-400/20';

const ContactForm = () => {
    const containerRef = useRef(null);
    const [form, setForm] = useState(INITIAL_FORM);
    const [status, setStatus] = useState({
        type: 'idle',
        message: '',
        errors: {},
    });

    const isSubmitting = status.type === 'loading';

    useGSAP(
        () => {
            gsap.from('[data-contact-reveal]', {
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.08,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 84%',
                    toggleActions: 'play none none reverse',
                },
            });
        },
        { scope: containerRef, dependencies: [] },
    );

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));

        setStatus((current) => ({
            ...current,
            errors: {
                ...current.errors,
                [name]: '',
            },
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setStatus({
            type: 'loading',
            message: '',
            errors: {},
        });

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(form),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                setStatus({
                    type: 'error',
                    message:
                        data.message ||
                        'Something went wrong while sending your message.',
                    errors: data.errors || {},
                });
                return;
            }

            setStatus({
                type: 'success',
                message:
                    data.message ||
                    'Thanks for reaching out. I will get back to you soon.',
                errors: {},
            });
            setForm(INITIAL_FORM);
        } catch {
            setStatus({
                type: 'error',
                message:
                    'Network error. Please try again or use the email fallback.',
                errors: {},
            });
        }
    };

    return (
        <div className="themed-panel p-6 text-left sm:p-8" ref={containerRef}>
            <div
                className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
                data-contact-reveal
            >
                <div>
                    <p className="section-overline">Contact portal</p>
                    <h3 className="panel-heading mt-4">Send a message directly</h3>
                    <p className="panel-copy mt-4 max-w-2xl">
                        The contact experience now matches the rest of the portfolio:
                        editorial styling on the frontend, plus a real SMTP-backed
                        backend route behind the form.
                    </p>
                </div>

                <div className="glass-pill">
                    <Mail size={14} strokeWidth={1.8} />
                    SMTP powered inbox
                </div>
            </div>

            <form className="grid gap-4" onSubmit={handleSubmit}>
                <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                        id="website"
                        name="website"
                        value={form.website}
                        onChange={handleChange}
                        autoComplete="off"
                        tabIndex={-1}
                    />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div data-contact-reveal>
                        <label
                            className="mb-2 block text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"
                            htmlFor="name"
                        >
                            Name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={form.name}
                            onChange={handleChange}
                            className={baseFieldClasses}
                            placeholder="Your name"
                            autoComplete="name"
                        />
                        {status.errors.name && (
                            <p className="mt-2 text-sm text-destructive">
                                {status.errors.name}
                            </p>
                        )}
                    </div>

                    <div data-contact-reveal>
                        <label
                            className="mb-2 block text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"
                            htmlFor="email"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            className={baseFieldClasses}
                            placeholder="you@example.com"
                            autoComplete="email"
                        />
                        {status.errors.email && (
                            <p className="mt-2 text-sm text-destructive">
                                {status.errors.email}
                            </p>
                        )}
                    </div>
                </div>

                <div data-contact-reveal>
                    <label
                        className="mb-2 block text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"
                        htmlFor="company"
                    >
                        Company or project
                    </label>
                    <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        className={baseFieldClasses}
                        placeholder="Optional"
                        autoComplete="organization"
                    />
                    {status.errors.company && (
                        <p className="mt-2 text-sm text-destructive">
                            {status.errors.company}
                        </p>
                    )}
                </div>

                <div data-contact-reveal>
                    <label
                        className="mb-2 block text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"
                        htmlFor="message"
                    >
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows="6"
                        value={form.message}
                        onChange={handleChange}
                        className={`${baseFieldClasses} resize-y`}
                        placeholder="Tell me about the role, collaboration, or product you want to build."
                    />
                    {status.errors.message && (
                        <p className="mt-2 text-sm text-destructive">
                            {status.errors.message}
                        </p>
                    )}
                </div>

                <div
                    className="flex flex-col gap-3 pt-2 lg:flex-row lg:items-center lg:justify-between"
                    data-contact-reveal
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 font-anton text-sm uppercase tracking-[0.2em] text-background transition hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            <Send size={16} strokeWidth={1.8} />
                            {isSubmitting ? 'Sending...' : 'Send message'}
                        </button>

                        <a
                            href={buildMailtoHref(form)}
                            className="text-sm font-medium text-muted-foreground underline-offset-4 transition hover:text-primary hover:underline"
                        >
                            Prefer email? Open your mail app instead
                        </a>
                    </div>

                    {status.message && (
                        <p
                            className={`text-sm ${
                                status.type === 'error'
                                    ? 'text-destructive'
                                    : 'text-muted-foreground'
                            }`}
                            role="status"
                        >
                            {status.message}
                        </p>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
