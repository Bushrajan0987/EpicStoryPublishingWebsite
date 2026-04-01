import React, { useState, useEffect } from "react";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: "Sarah Mitchell",
            role: "Bestselling Author",
            text: "Epic Story Publishing transformed my manuscript into a stunning book that exceeded all expectations. The attention to detail and creative vision is unmatched in the industry!",
            book: "The Silent Echo",
        },
        {
            name: "James Rodriguez",
            role: "First-Time Author",
            text: "From the initial consultation to the final product, every step was seamless. They truly understand what it takes to make a book stand out in today's market.",
            book: "Love in Paris",
        },
        {
            name: "Thompson",
            role: "Self-Published Author",
            text: "The cover design they created tripled my book sales! Their team combines artistic talent with market knowledge perfectly.",
            book: "Ancient Wisdom",
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    return (
        <section className="py-16 bg-[#F9FAFB] relative overflow-hidden border-y border-gray-100 font-sans">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/50 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-white/50 to-transparent pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 sm:mb-24">
                    <span className="inline-block px-4 py-1.5 mb-6 text-[11px] font-bold tracking-[0.2em] text-[#E43D14] uppercase bg-[#E43D14]/5 rounded-full border border-[#E43D14]/10">
                        Author Success
                    </span>
                    <Heading
                        level="h2"
                        text="What Authors"
                        highlight="Say"
                        align="center"
                        className="mb-6"
                    />
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
                        Real stories from authors who transformed their manuscripts into world-class publications with our team.
                    </p>
                </div>

                <div className="relative min-h-[400px]">
                    <div className="relative overflow-hidden">
                        <div
                            className="flex transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1)"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {testimonials.map((t, i) => (
                                <div key={i} className="min-w-full px-4 sm:px-12 flex flex-col items-center text-center">
                                    <div className="mb-8 text-[#E43D14]/20 flex justify-center">
                                        <Quote size={64} fill="currentColor" strokeWidth={0} />
                                    </div>
                                    <blockquote className="text-2xl sm:text-3xl md:text-3xl font-medium text-gray-900 mb-10 leading-[1.4] tracking-tight max-w-4xl mx-auto italic">
                                        "{t.text}"
                                    </blockquote>

                                    <div className="flex flex-col items-center">
                                        <div className="h-0.5 w-12 bg-[#E43D14] mb-6 rounded-full" />
                                        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-1">{t.name}</h3>
                                        <p className="text-sm font-bold text-[#E43D14] uppercase tracking-[0.1em]">{t.role}</p>
                                        <p className="text-sm text-gray-400 mt-1 italic">Author of "{t.book}"</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Dots */}
                    <div className="flex justify-center mt-16 gap-3">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentIndex(i)}
                                className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex
                                        ? "w-10 bg-[#E43D14]"
                                        : "w-4 bg-gray-200 hover:bg-gray-300"
                                    }`}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}