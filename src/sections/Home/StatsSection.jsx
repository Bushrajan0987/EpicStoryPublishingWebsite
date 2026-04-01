import React, { useState, useEffect, useRef } from "react";
import { BookOpen, Star, Users, Award } from "lucide-react";
import { COLORS } from "../../utils/colors";

export default function StatsSection() {
    const [isVisible, setIsVisible] = useState(false);
    const [counts, setCounts] = useState({
        books: 0,
        satisfaction: 0,
        team: 0,
        years: 0
    });

    const sectionRef = useRef(null);

    const stats = [
        { key: 'books', number: 2500, suffix: '+', label: "Books Published", icon: BookOpen },
        { key: 'satisfaction', number: 98.5, suffix: '%', label: "Client Satisfaction", icon: Star },
        { key: 'team', number: 120, suffix: '+', label: "Expert Team", icon: Users },
        { key: 'years', number: 18, suffix: '+', label: "Years Excellence", icon: Award },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;

        stats.forEach(stat => {
            let currentStep = 0;
            const increment = stat.number / steps;

            const timer = setInterval(() => {
                currentStep++;
                const value = Math.min(increment * currentStep, stat.number);

                setCounts(prev => ({
                    ...prev,
                    [stat.key]: stat.key === 'satisfaction' ? value.toFixed(1) : Math.floor(value)
                }));

                if (currentStep >= steps) {
                    clearInterval(timer);
                }
            }, interval);
        });
    }, [isVisible]);

    return (
        <>
            <section ref={sectionRef} className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card text-center group">
                                <h3 className="text-4xl sm:text-5xl md:text-7xl font-black mb-2 sm:mb-3" style={{ color: COLORS.primary }}>
                                    {counts[stat.key]}{stat.suffix}
                                </h3>
                                <p className="text-sm sm:text-lg text-gray-500 font-bold uppercase tracking-widest">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}