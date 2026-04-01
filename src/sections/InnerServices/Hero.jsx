import React from "react";
import { COLORS } from "../../utils/colors";

const Hero = ({ data }) => {
    if (!data) return null;

    // Helper to split description and insert highlighted text
    const renderDescription = () => {
        if (!data.descriptionHighlight) return data.description;
        
        const parts = data.description.split(data.descriptionHighlight);
        if (parts.length < 2) return data.description;
        
        return (
            <>
                {parts[0]}
                <span style={{ color: COLORS.primary }}>{data.descriptionHighlight}</span>
                {parts[1]}
            </>
        );
    };

    return (
        <section className="relative px-6 py-16 lg:px-16 bg-[#0c0c0e]">
            {/* Dark background overlay, assuming there might be an image behind it in a real setup */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_left,_var(--tw-gradient-stops))] from-[#1d1d1f] to-[#0c0c0e]"></div>

            <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">

                {/* Left Content */}
                <div className="w-full text-white space-y-8">
                    <h1 className="text-4xl md:text-5xl ">
                        {data.title1} <br />
                        <span style={{ color: COLORS.primary }} className="font-bold">{data.titleHighlight}</span> {data.title2}
                    </h1>

                    <p className="text-gray-300 text-lg md:text-xl max-w-3xl font-sans leading-relaxed">
                        {renderDescription()}
                    </p>

                    <div>
                        <button
                            className="font-sans font-semibold py-3 px-8 rounded-md text-base transition-all hover:scale-105 active:scale-95 text-white"
                            style={{
                                backgroundColor: COLORS.primary,
                                boxShadow: `0 0 25px 2px ${COLORS.primary}80` // Strong glowing effect like in screenshot
                            }}
                        >
                            {data.buttonText}
                        </button>
                    </div>

                    {/* Features List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 pt-1 font-serif text-xl">
                        {data.features?.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 7L0 13.9282L0 0.0717969L12 7Z" fill={COLORS.primary} />
                                </svg>
                                <span className="font-medium text-gray-100">{feature}</span>
                            </div>
                        ))}
                    </div>

                    {/* Logos Area */}
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-6 pt-2 opacity-80">
                        {/* Amazon text logo */}
                        <div className="flex flex-col items-center leading-none">
                            <span className="text-[22px] font-sans font-bold tracking-tighter">amazon</span>
                        </div>
                        {/* Google Books text logo */}
                        <div className="flex items-end gap-1">
                            <span className="text-2xl font-serif">Google</span>
                            <span className="text-[10px] font-sans font-semibold mb-1">Books</span>
                        </div>
                        {/* Alibris text logo */}
                        <div className="flex flex-col items-center">
                            <span className="text-xl font-serif lowercase italic tracking-wide">alibris</span>
                        </div>
                        {/* Barnes & Noble text logo */}
                        <div className="flex flex-col items-center">
                            <span className="text-lg font-serif tracking-widest uppercase">Barnes <br className="hidden" /> <span className="text-sm text-center block">&amp; Noble</span></span>
                        </div>
                        {/* Ingram text logo */}
                        <div className="flex flex-col items-center">
                            <span className="text-3xl font-sans font-semibold uppercase tracking-widest mt-1">Ingram</span>
                        </div> 
                    </div>
                </div>

                {/* Right Content - Form */}
                <div className="w-full max-w-[450px] mx-auto lg:ml-auto lg:mr-0">
                    <div
                        className="bg-black/40 backdrop-blur-md p-8 rounded-sm outline outline-1"
                        style={{ outlineColor: COLORS.primary }}
                    >
                        <div className="text-center mb-8">
                            <h3
                                className="font-bold text-base md:text-lg tracking-wider uppercase mb-1"
                                style={{ color: COLORS.primary }}
                            >
                                Activate this offer
                            </h3>
                            <p className="text-white font-bold text-[22px] md:text-[26px] leading-tight uppercase font-sans">
                                To avail more discount <br />
                                on <span className="font-bold font-sans">ghostwriting prices!</span>
                            </p>
                        </div>

                        <form className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="ENTER YOUR NAME"
                                    className="w-full p-4 focus:outline-none text-[13px] font-sans tracking-wide"
                                    style={{ backgroundColor: COLORS.white, color: COLORS.textMain }}
                                />
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="ENTER YOUR EMAIL"
                                    className="w-full p-4 focus:outline-none text-[13px] font-sans tracking-wide"
                                    style={{ backgroundColor: COLORS.white, color: COLORS.textMain }}
                                />
                            </div>
                            <div>
                                <input
                                    type="tel"
                                    placeholder="ENTER YOUR PHONE"
                                    className="w-full p-4 focus:outline-none text-[13px] font-sans tracking-wide"
                                    style={{ backgroundColor: COLORS.white, color: COLORS.textMain }}
                                />
                            </div>
                            <div>
                                <textarea
                                    placeholder="ENTER YOUR MESSAGE"
                                    rows="3"
                                    className="w-full p-4 focus:outline-none text-[13px] font-sans tracking-wide resize-none"
                                    style={{ backgroundColor: COLORS.white, color: COLORS.textMain }}
                                ></textarea>
                            </div>

                            {/* Blue Gradient Button from Screenshot */}
                            <button
                                type="submit"
                                className="w-full text-white font-bold text-xl py-4 rounded-sm transition-all hover:opacity-90 mt-2 shadow-[inset_0px_1px_1px_rgba(255,255,255,0.3)]"
                                style={{
                                    background: 'linear-gradient(to bottom, #516A8C, #1E2B3E)',
                                    border: '1px solid #1E2B3E'
                                }}
                            >
                                GET A FREE QUOTE
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
