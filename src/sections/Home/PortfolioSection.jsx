import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils/index";
import { Button } from "../../components/Button/Button";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";
import { PORTFOLIO_DATA, PORTFOLIO_CATEGORIES } from "../../utils/portfoliodata";

export default function PortfolioSection() {
    const [activeCategory, setActiveCategory] = useState("Fiction");

    const filteredPortfolio = PORTFOLIO_DATA.filter(item => item.category === activeCategory);

    return (
        <>
            <style>{`
                .portfolio-book-card {
                    transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                    transform-style: preserve-3d;
                }

                .portfolio-book-card:hover {
                    transform: translateY(-10px) scale(1.02);
                }

                .portfolio-overlay {
                    opacity: 0;
                    transition: all 0.4s ease;
                    transform: translateY(20px);
                }

                .portfolio-book-card:hover .portfolio-overlay {
                    opacity: 1;
                    transform: translateY(0);
                }

                .filter-btn {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .filter-btn:hover:not(.active) {
                    border-color: ${COLORS.primary};
                    color: ${COLORS.primary};
                }
            `}</style>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="inline-block px-5 py-2 mb-6 text-xs font-bold tracking-widest text-white uppercase rounded-full" style={{ backgroundColor: COLORS.secondary }}>
                            OUR WORK
                        </span>
                        <Heading
                            level="h2"
                            text="Featured"
                            highlight="Portfolio"
                            align="center"
                            className="mb-6"
                        />
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
                            Discover the diverse range of masterpieces we've helped authors bring to life across multiple genres.
                        </p>
                    </div>

                    {/* Filter Categories */}
                    <div className="flex flex-wrap justify-center gap-3 mb-16">
                        {PORTFOLIO_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`filter-btn px-6 py-2.5 rounded-full text-[13px] font-bold border transition-all duration-300 ${activeCategory === cat
                                    ? "bg-[#E43D14] border-[#E43D14] text-white active"
                                    : "bg-transparent border-gray-200 text-gray-500 hover:border-[#E43D14] hover:text-[#E43D14]"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
                        {filteredPortfolio.map((book) => (
                            <div key={book.id} className="portfolio-book-card group">
                                <div className="relative aspect-[3/4.5] rounded-[32px] overflow-hidden shadow-2xl shadow-gray-200/50 bg-gray-100 border border-gray-100">
                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Overlay */}
                                    <div className="portfolio-overlay absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-8 text-center">
                                        <div className="w-12 h-0.5 bg-[#E43D14] mb-6 rounded-full" />
                                        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{book.title}</h3>
                                        <p className="text-[#E43D14] text-sm font-bold uppercase tracking-widest mb-1">{book.category}</p>
                                        <p className="text-gray-400 text-xs italic mb-8">by {book.author}</p>

                                        <Link to={createPageUrl(`Portfolio-Details?id=${book.id}`)} className="w-full">
                                            <Button
                                                className="w-full bg-white text-gray-900 border-0 hover:bg-[#E43D14] hover:text-white transition-all duration-300 font-extrabold uppercase tracking-widest text-[11px] py-4 rounded-2xl"
                                            >
                                                Explore Masterpiece
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 text-center">
                        <Link to={createPageUrl("Portfolio")}>
                            <Button
                                variant="outline"
                                className="px-10 py-5 rounded-2xl border-2 font-extrabold tracking-widest text-[12px]"
                                style={{ borderColor: COLORS.primary, color: COLORS.primary }}
                            >
                                VIEW ENTIRE PORTFOLIO
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}