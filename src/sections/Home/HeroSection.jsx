import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils/index";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "../../components/Button/Button";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";
import ImageOne from "../../assets/hero.png"
export default function HeroSection() {
    return (
        <>
            <style>{`
                .hero-cta-btn:hover .hero-cta-arrow {
                    transform: translateX(8px);
                }

                .hero-cta-arrow {
                    transition: transform 0.3s ease;
                }
            `}</style>

            <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 lg:py-0 bg-[#F9FAFB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div>
                            <Heading
                                level="h1"
                                text="Transform Your Story"
                                highlight="into a Masterpiece"
                                subtext="Unlock the full potential of your manuscript with world-class design, award-winning covers, and the global publishing support your masterpiece deserves."
                                highlightClassName="mt-4"
                            />

                            <div className="flex flex-wrap gap-4 mt-10">
                                <Link to={createPageUrl("Services")} aria-label="Explore our publishing services">
                                    <Button
                                        className="hero-cta-btn px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg hover:shadow-xl transition-all duration-300"
                                        style={{ backgroundColor: COLORS.primary }}
                                    >
                                        <span className="flex items-center font-bold text-white">
                                            Explore Services
                                            <ArrowRight className="hero-cta-arrow w-5 h-5 ml-2" />
                                        </span>
                                    </Button>
                                </Link>
                                <Link to={createPageUrl("Contact")} aria-label="Get a free quote for your book project">
                                    <Button
                                        variant="outline"
                                        className="px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg border-2 hover:text-white transition-all duration-300 font-bold"
                                        style={{ borderColor: COLORS.primary, color: COLORS.primary }}
                                    >
                                        Get Free Quote
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* SEO Optimized Image Display */}
                        <div className="relative hidden lg:block">
                            <div className="relative">
                                <img
                                    src={ImageOne}
                                    alt="Professional Book Design and Cover Illustration Showcase"
                                    className="w-full h-full object-contain transition-transform duration-500 lg:scale-115 lg:origin-right group-hover:scale-[1.3]"
                                    loading="eager"
                                    fetchPriority="high"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}