import OurServicesCard from "../../components/services-card/Our-Services";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";

export default function ServicesSection() {

    return (
        <>
            <style>{`
                .services-card {
                    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .services-card:hover {
                    transform: translateY(-20px) scale(1.05);
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                }

                .services-card-overlay {
                    opacity: 0;
                    transition: opacity 0.5s ease;
                }

                .services-card:hover .services-card-overlay {
                    opacity: 0.1;
                }

                .services-title {
                    transition: color 0.3s ease;
                }

                .services-cta-btn {
                    transition: all 0.3s ease;
                }

                .services-cta-btn:hover {
                    box-shadow: 0 20px 40px ${COLORS.primary}4D;
                }

                .services-cta-arrow {
                    transition: transform 0.3s ease;
                }

                .services-cta-btn:hover .services-cta-arrow {
                    transform: translateX(12px);
                }
            `}</style>

            <section className="py-16 bg-white relative overflow-hidden border-t border-gray-100">
                <div className="absolute inset-0 opacity-[0.03]">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle, ${COLORS.primary} 1px, transparent 1px)`,
                        backgroundSize: "50px 50px"
                    }} />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-12 gap-8 items-start">
                        {/* Text Content - 4 columns on large screens, 12 on mobile */}
                        <div className="col-span-12 lg:col-span-4 text-center lg:text-left mb-10 sm:mb-10 lg:mb-0">
                            <span className="inline-block px-5 py-2 mb-6 text-xs font-bold tracking-widest text-white uppercase rounded-full" style={{ backgroundColor: COLORS.secondary }}>
                                WHAT WE OFFER
                            </span>

                            <Heading
                                level="h2"
                                text="Our Premium"
                                highlight="Services"
                                subtext="Comprehensive publishing solutions crafted by industry experts to bring your vision to life."
                            />

                            {/* Feature List */}
                            <div className="space-y-4 mt-8">
                                <div className="flex items-center gap-3 justify-center lg:justify-start group">
                                    <div className="w-2 h-2 rounded-full transition-transform group-hover:scale-150" style={{ backgroundColor: COLORS.primary }}></div>
                                    <span className="text-gray-700 font-medium tracking-tight">Expert Design Team</span>
                                </div>
                                <div className="flex items-center gap-3 justify-center lg:justify-start group">
                                    <div className="w-2 h-2 rounded-full transition-transform group-hover:scale-150" style={{ backgroundColor: COLORS.primary }}></div>
                                    <span className="text-gray-700 font-medium tracking-tight">Fast Market Turnaround</span>
                                </div>
                                <div className="flex items-center gap-3 justify-center lg:justify-start group">
                                    <div className="w-2 h-2 rounded-full transition-transform group-hover:scale-150" style={{ backgroundColor: COLORS.primary }}></div>
                                    <span className="text-gray-700 font-medium tracking-tight">Premium Quality Guarantee</span>
                                </div>
                            </div>
                        </div>

                        {/* Services Card - 8 columns on large screens, 12 on mobile */}
                        <div className="col-span-12 lg:col-span-8">
                            <OurServicesCard />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}