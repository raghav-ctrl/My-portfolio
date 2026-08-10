import ContactForm from '@/components/ContactForm';
import { GENERAL_INFO } from '@/lib/data';
import { GitFork, Mail, Star } from 'lucide-react';

async function getRepoStats() {
    try {
        const repoStats = await fetch(
            'https://api.github.com/repos/raghav-ctrl/portfolio',
            {
                next: {
                    revalidate: 60 * 60,
                },
            },
        );

        if (!repoStats.ok) {
            return {
                stargazers_count: null,
                forks_count: null,
            };
        }

        const data = await repoStats.json();

        return {
            stargazers_count: data.stargazers_count ?? null,
            forks_count: data.forks_count ?? null,
        };
    } catch {
        return {
            stargazers_count: null,
            forks_count: null,
        };
    }
}

const Footer = async () => {
    const { stargazers_count, forks_count } = await getRepoStats();

    return (
        <footer className="section-footer-theme themed-section pb-12 pt-24 text-center" id="contact">
            <div className="container">
                <div className="mx-auto mb-12 max-w-4xl">
                    <div className="glass-pill mx-auto w-fit">
                        <Mail size={14} strokeWidth={1.8} />
                        Contact + collaboration
                    </div>
                    <h2 className="mt-6 font-anton text-[clamp(3rem,8vw,6rem)] uppercase leading-[0.9] tracking-[-0.04em] text-foreground">
                        Have a project in mind?
                    </h2>
                    <p className="section-lead mx-auto mt-5 text-center">
                        The same hero-inspired visual system now carries through the
                        final section, so reaching out feels like part of the product
                        experience instead of an afterthought.
                    </p>
                </div>

                <div className="mx-auto my-12 max-w-5xl">
                    <ContactForm />
                </div>

                <div className="mt-10 flex flex-col items-center gap-4">
                    <p className="section-overline">Direct email</p>
                    <a
                        href={`mailto:${GENERAL_INFO.email}`}
                        className="font-anton text-3xl hover:underline sm:text-4xl"
                    >
                        {GENERAL_INFO.email}
                    </a>

                    <a
                        href="https://github.com/raghav-ctrl/portfolio"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground transition hover:text-foreground"
                    >
                        <span className="glass-pill bg-white/72">Design & built by T. Raghavendra Rahul</span>
                        {stargazers_count !== null && forks_count !== null && (
                            <>
                                <span className="surface-meta bg-white/72">
                                    <Star size={15} strokeWidth={1.8} />
                                    {stargazers_count}
                                </span>
                                <span className="surface-meta bg-white/72">
                                    <GitFork size={15} strokeWidth={1.8} />
                                    {forks_count}
                                </span>
                            </>
                        )}
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
