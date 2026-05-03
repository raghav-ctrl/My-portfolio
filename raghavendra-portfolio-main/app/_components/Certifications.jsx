'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_CERTIFICATIONS } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef } from 'react';
import { Award, Building2, Calendar, Cloud, ShieldCheck, Cpu, Database, Code, AreaChart, Briefcase } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Certifications = () => {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            });

            tl.fromTo(
                '.cert-item',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="py-section" id="certifications">
            <div className="container" ref={containerRef}>
                <SectionTitle 
                    title="Certifications" 
                    icon={<Award size={28} className="text-primary" strokeWidth={1.5} />}
                />

                <div className="grid md:grid-cols-2 gap-8">
                    {MY_CERTIFICATIONS.map((cert) => {
                        const searchString = (cert.name + ' ' + cert.issuer).toLowerCase();
                        let IconComponent = Award;

                        if (searchString.includes('aws') || searchString.includes('cloud')) {
                            IconComponent = Cloud;
                        } else if (searchString.includes('cyber') || searchString.includes('security')) {
                            IconComponent = ShieldCheck;
                        } else if (searchString.includes('artificial intelligence') || searchString.includes('machine learning') || searchString.includes('ai ')) {
                            IconComponent = Cpu;
                        } else if (searchString.includes('data') || searchString.includes('nosql')) {
                            IconComponent = Database;
                        } else if (searchString.includes('web') || searchString.includes('software')) {
                            IconComponent = Code;
                        } else if (searchString.includes('matlab') || searchString.includes('math')) {
                            IconComponent = AreaChart;
                        } else if (searchString.includes('project management')) {
                            IconComponent = Briefcase;
                        }

                        return (
                            <div
                                key={cert.name}
                                className="cert-item relative group p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] overflow-hidden"
                            >
                                {/* Premium Glassmorphism Glowing Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                                
                                <div className="flex items-start gap-4 relative z-10">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-300">
                                        <IconComponent
                                            size={24}
                                            className="text-primary"
                                            strokeWidth={1.5}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-medium leading-tight mb-2 group-hover:text-primary transition-colors duration-300">
                                            {cert.name}
                                        </h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1.5">
                                                <Building2 size={14} strokeWidth={1.5} />
                                                {cert.issuer}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Calendar size={14} strokeWidth={1.5} />
                                                {cert.year}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
