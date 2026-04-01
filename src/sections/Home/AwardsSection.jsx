import React, { useState } from "react";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";

export default function AwardsSection() {
    const [activeAward, setActiveAward] = useState(0);

    const awards = [
        {
            title: "Best Design Agency",
            year: "2023",
            description: "Recognized for exceptional design innovation"
        },
        {
            title: "Publishing Excellence",
            year: "2022",
            description: "Outstanding contribution to publishing industry"
        },
        {
            title: "Innovation Award",
            year: "2021",
            description: "Leading digital transformation initiatives"
        },
        {
            title: "Client Choice",
            year: "2020",
            description: "Top rated by client satisfaction surveys"
        },
    ];

    return (
        <>
            <style>{`
                .award-item {
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    cursor: pointer;
                    position: relative;
                    border-left: 4px solid transparent;
                }

                .award-item.active {
                    border-left-color: ${COLORS.primary};
                    background: ${COLORS.primary}10;
                    transform: translateX(8px);
                }

                .award-item:hover:not(.active) {
                    background: ${COLORS.primary}05;
                    transform: translateX(4px);
                }

                .trophy-container {
                    transform: rotate(-15deg);
                    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
                }

                .trophy-container.celebrating {
                    animation: celebrate 0.8s ease-out;
                }

                @keyframes celebrate {
                    0% { transform: rotate(-15deg) scale(1); }
                    25% { transform: rotate(-10deg) scale(1.05); }
                    50% { transform: rotate(-20deg) scale(1.1); }
                    75% { transform: rotate(-10deg) scale(1.05); }
                    100% { transform: rotate(-15deg) scale(1); }
                }

                .confetti-particle {
                    position: absolute;
                    width: 10px;
                    height: 10px;
                    pointer-events: none;
                }

                .confetti-burst {
                    animation: confettiBurst 1.2s ease-out forwards;
                }

                @keyframes confettiBurst {
                    0% {
                        transform: translate(0, 0) rotate(0deg) scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(var(--tx), var(--ty)) rotate(720deg) scale(0);
                        opacity: 0;
                    }
                }

                .sparkle-star {
                    animation: sparkleStar 1.5s ease-in-out infinite;
                }

                @keyframes sparkleStar {
                    0%, 100% { 
                        transform: scale(0) rotate(0deg);
                        opacity: 0;
                    }
                    50% { 
                        transform: scale(1) rotate(180deg);
                        opacity: 1;
                    }
                }

                .trophy-glow {
                    filter: drop-shadow(0 0 30px ${COLORS.primary}40);
                }
            `}</style>

            <section className="py-16 bg-white relative overflow-hidden border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center">
                        <span className="inline-block px-5 py-2 mb-6 text-xs font-bold tracking-widest text-white uppercase rounded-full" style={{ backgroundColor: COLORS.secondary }}>
                            AWARDS & RECOGNITION
                        </span>
                    </div>
                    <Heading
                        level="h2"
                        text="Awards &"
                        highlight="Recognition"
                        subtext="Industry-leading excellence in book design and publishing."
                        align="center"
                        className="mb-12 sm:mb-20"
                        highlightClassName="mt-4"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Left Side - Awards List */}
                        <div className="space-y-4 lg:order-1 order-2">
                            {awards.map((award, index) => (
                                <div
                                    key={index}
                                    className={`award-item p-6 rounded-r-xl ${activeAward === index ? 'active' : ''}`}
                                    onClick={() => setActiveAward(index)}
                                    onMouseEnter={() => setActiveAward(index)}
                                >
                                    <div className="flex items-start gap-6">
                                        <div className={`text-4xl sm:text-5xl font-black transition-all duration-300 ${activeAward === index ? 'scale-110' : 'text-gray-200'
                                            }`} style={{ color: activeAward === index ? COLORS.primary : undefined }}>
                                            {award.year}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className={`text-xl sm:text-2xl font-bold mb-2 transition-colors ${activeAward === index ? 'text-gray-900' : 'text-gray-700'}`}>
                                                {award.title}
                                            </h3>
                                            <p className={`text-sm sm:text-base transition-colors ${activeAward === index ? 'text-gray-600' : 'text-gray-500'}`}>
                                                {award.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right Side - Trophy with Celebrations */}
                        <div className="flex justify-center items-center relative lg:order-2 order-1" style={{ minHeight: '600px' }}>
                            {/* Celebration Elements */}
                            <div className="absolute inset-0 pointer-events-none">
                                {/* Confetti Particles */}
                                {[...Array(15)].map((_, i) => (
                                    <div
                                        key={`confetti-${i}-${activeAward}`}
                                        className="confetti-particle confetti-burst"
                                        style={{
                                            left: '50%',
                                            top: '40%',
                                            backgroundColor: i % 2 === 0 ? COLORS.primary : COLORS.secondary,
                                            borderRadius: i % 2 === 0 ? '50%' : '2px',
                                            '--tx': `${Math.cos(i * 24 * Math.PI / 180) * 200}px`,
                                            '--ty': `${Math.sin(i * 24 * Math.PI / 180) * 200}px`,
                                            animationDelay: `${i * 0.05}s`
                                        }}
                                    />
                                ))}

                                {/* Sparkle Stars */}
                                {[...Array(6)].map((_, i) => {
                                    const angle = (i * 60) * Math.PI / 180;
                                    const radius = 160;
                                    const x = 50 + Math.cos(angle) * radius / 6;
                                    const y = 40 + Math.sin(angle) * radius / 6;
                                    return (
                                        <div
                                            key={`star-${i}-${activeAward}`}
                                            className="sparkle-star absolute"
                                            style={{
                                                left: `${x}%`,
                                                top: `${y}%`,
                                                animationDelay: `${i * 0.2}s`
                                            }}
                                        >
                                            <svg width="24" height="24" viewBox="0 0 20 20">
                                                <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill={COLORS.primary} opacity="0.4" />
                                            </svg>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Trophy */}
                            <div className={`trophy-container celebrating trophy-glow`} key={activeAward}>
                                <svg width="500" height="550" viewBox="0 0 500 550" fill="none">
                                    {/* Main Cup Body */}
                                    <path d="M140 150 L155 310 L345 310 L360 150 Z" fill={COLORS.primary} />
                                    <ellipse cx="250" cy="150" rx="110" ry="25" fill={COLORS.primary} />
                                    <ellipse cx="250" cy="310" rx="95" ry="20" fill={COLORS.primary} />

                                    {/* Left Handle */}
                                    <path d="M140 190 Q70 190 70 260 Q70 310 140 310"
                                        stroke={COLORS.primary}
                                        strokeWidth="15"
                                        fill="none"
                                        strokeLinecap="round" />

                                    {/* Right Handle */}
                                    <path d="M360 190 Q430 190 430 260 Q430 310 360 310"
                                        stroke={COLORS.primary}
                                        strokeWidth="15"
                                        fill="none"
                                        strokeLinecap="round" />

                                    {/* Trophy Stem */}
                                    <rect x="225" y="310" width="50" height="110" fill={COLORS.primary} rx="4" />

                                    {/* Base Platform */}
                                    <rect x="160" y="420" width="180" height="40" fill={COLORS.secondary} rx="4" />
                                    <rect x="150" y="460" width="200" height="15" fill={COLORS.secondary} rx="4" opacity="0.9" />

                                    {/* Dynamic Award Plate */}
                                    <rect x="185" y="360" width="130" height="45" fill="white" rx="4" opacity="0.95" />

                                    {/* Award Year */}
                                    <text x="250" y="385" fontSize="22" fontWeight="bold" fill={COLORS.secondary} textAnchor="middle" style={{ fontFamily: 'sans-serif' }}>
                                        {awards[activeAward].year}
                                    </text>

                                    {/* Award Title */}
                                    <text x="250" y="400" fontSize="10" fontWeight="medium" fill={COLORS.secondary} textAnchor="middle" opacity="0.8" style={{ fontFamily: 'sans-serif' }}>
                                        {awards[activeAward].title.toUpperCase()}
                                    </text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}