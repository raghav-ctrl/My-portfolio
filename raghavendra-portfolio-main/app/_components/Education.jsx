'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_EDUCATION } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef } from 'react';
import { GraduationCap, MapPin, Calendar, Trophy } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Education = () => {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 60%',
                    end: 'bottom 50%',
                    toggleActions: 'restart none none reverse',
                    scrub: 1,
                },
            });

            tl.from('.education-item', {
                y: 60,
                opacity: 0,
                stagger: 0.3,
            });
        },
        { scope: containerRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 50%',
                    end: 'bottom 20%',
                    scrub: 1,
                },
            });

            tl.to(containerRef.current, {
                y: -150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    return (
        <section className="py-section" id="education">
            <div className="container" ref={containerRef}>
                <SectionTitle 
                    title="Education" 
                    icon={<GraduationCap size={28} className="text-primary" strokeWidth={1.5} />}
                />

                <div className="grid gap-14">
                    {MY_EDUCATION.map((item) => (
                        <div key={item.degree} className="education-item">
                            <div className="flex items-center gap-3 mb-2">
                                <GraduationCap
                                    size={22}
                                    className="text-primary"
                                    strokeWidth={1.5}
                                />
                                <p className="text-xl text-muted-foreground">
                                    {item.institution}
                                </p>
                            </div>
                            <p className="text-5xl font-anton leading-none mt-3.5 mb-3">
                                {item.degree}
                            </p>
                            <div className="flex flex-wrap gap-6 text-lg text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <Calendar size={16} strokeWidth={1.5} />
                                    {item.duration}
                                </span>
                                <span className="flex items-center gap-2">
                                    <MapPin size={16} strokeWidth={1.5} />
                                    {item.location}
                                </span>
                                {item.grade && (
                                    <span className="flex items-center gap-2 text-primary font-medium">
                                        <Trophy size={16} strokeWidth={1.5} />
                                        {item.grade}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
