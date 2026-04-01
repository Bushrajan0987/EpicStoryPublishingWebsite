import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils/index";
import { Button } from "../components/Button/Button";
import { PORTFOLIO_DATA, PORTFOLIO_CATEGORIES } from "../utils/portfoliodata";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header/Header";
import FinalCTASection from "../sections/Home/FinalCTASection";
import StartJourney from "../sections/InnerServices/StartJourney";
import useSEO from "../hooks/useSEO";

const startJourney = {
    title: "Start Your Book Audio Journey With Confidence",
    description: "Quality Book Audio can elevate your brand and message. Hire our professionals to shape your idea into something lasting that means as much to others as it does to you.",
    leftImage: "https://www.professionalwritershelp.com/images/cta-before.webp",
    rightImage: "https://www.professionalwritershelp.com/images/cta-img-1.webp",
    buttonText: "Request Free Consultation",
    email: "info@professionalwritershelp.com"
};

export default function Portfolio() {
    useSEO({
        title: "Our Portfolio | Featured Book Masterpieces",
        description: "Explore our curated collection of book masterpieces across multiple genres. See how we bring stories to life with precision and passion.",
        keywords: "book portfolio, published books, cover design examples, author success stories",
        canonical: "/portfolio"
    });
    const [activeCategory, setActiveCategory] = useState("Fiction");

    const filteredPortfolio = PORTFOLIO_DATA.filter(item => item.category === activeCategory);

    return (
        <div className="min-h-screen bg-white">
            {/* Gallery Hero */}
            <Header
                topLine={"OUR PORTFOLIO"}
                first_text={"Our"}
                second_text={"Portfolio"}
                desc={`A curated collection of masterpieces across multiple genres, each brought to life with precision and passion.`}
            />

            {/* Filter Section */}
            <section className="py-12 sticky top-20 bg-white/80 backdrop-blur-xl z-20 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-3">
                        {PORTFOLIO_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-8 py-3 rounded-full text-[13px] font-black uppercase tracking-widest border transition-all duration-500 ${activeCategory === cat
                                    ? "bg-[#E43D14] border-[#E43D14] text-white shadow-lg shadow-[#E43D14]/20 scale-105"
                                    : "bg-white border-gray-200 text-gray-500 hover:border-[#E43D14] hover:text-[#E43D14]"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
                        <AnimatePresence mode="wait">
                            {filteredPortfolio.map((book) => (
                                <motion.div
                                    key={book.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    className="group"
                                >
                                    <Link to={createPageUrl(`Portfolio-Details?id=${book.id}`)}>
                                        <div className="relative aspect-[3/4.5] rounded-[40px] overflow-hidden shadow-2xl shadow-gray-200/50 bg-gray-100 border border-gray-100">
                                            <img
                                                src={book.image}
                                                alt={book.title}
                                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                            />

                                            {/* Hover Overlay */}
                                            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-10 text-center translate-y-4 group-hover:translate-y-0">
                                                <div className="w-12 h-1 bg-[#E43D14] mb-8 rounded-full" />
                                                <h3 className="text-3xl font-black text-white mb-3 tracking-tight leading-tight">{book.title}</h3>
                                                <p className="text-[#E43D14] text-sm font-black uppercase tracking-[0.2em] mb-2">{book.category}</p>
                                                <p className="text-gray-400 text-xs italic mb-10 opacity-80">by {book.author}</p>

                                                <Button
                                                    className="w-full bg-white text-gray-900 border-0 hover:bg-[#E43D14] hover:text-white transition-all duration-300 font-black uppercase tracking-widest text-[11px] py-5 rounded-2xl shadow-xl"
                                                >
                                                    View Masterpiece
                                                </Button>
                                            </div>

                                            {/* Static Badge */}
                                            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg group-hover:opacity-0 transition-opacity">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-900">{book.author}</p>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredPortfolio.length === 0 && (
                        <div className="py-40 text-center">
                            <h3 className="text-2xl font-bold text-gray-400">No projects found in this category.</h3>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */} 
           <StartJourney data={startJourney} />

            {/* <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
                <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl sm:text-6xl font-black mb-8 tracking-tighter">
                        Ready to Join Our <span className="text-[#E43D14]">Portfolio?</span>
                    </h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
                        Your story deserves to be celebrated. Let's work together to create your next bestseller.
                    </p>
                    <Link to={createPageUrl("Contact")}>
                        <Button className="px-12 py-8 rounded-2xl text-sm font-black uppercase tracking-[0.2em] hover:scale-105 transition-transform bg-[#E43D14]">
                            Start Your Legend
                        </Button>
                    </Link>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#E43D14] opacity-[0.03] rounded-full blur-[120px]" />
            </section> */}

            {/* Final Cta */}
            <FinalCTASection />
        </div>
    );
}