import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageSquare, Send } from "lucide-react";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";
import { Button } from "../../components/Button/Button";

export default function FinalCTASection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        alert("Thank you! Our experts will contact you soon.");
    };

    const benefits = [
        "100% Ownership of Your Rights",
        "Expert Team of Award-Winning Writers",
        "Fastest Turnaround in the Industry",
        "Global Distribution to Amazon & Beyond"
    ];

    return (
        <section className="py-16  bg-white relative overflow-hidden min-h-[70vh] flex items-center">
            {/* Background Accents */}
            <div
                className="absolute top-0 right-0 w-1/2 h-full bg-gray-50/50 -z-10"
                style={{ clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)" }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column - Content */}
                    <div className="relative">
                        <span
                            className="inline-block px-4 py-1.5 mb-6 text-[10px] font-bold tracking-widest text-white uppercase rounded-full"
                            style={{ backgroundColor: COLORS.secondary }}
                        >
                            READY TO BEGIN?
                        </span>

                        <Heading
                            level="h2"
                            text="Build Your Global"
                            highlight="Literary Legacy"
                            subtext="Your story deserves to be told with excellence. Let’s collaborate to transform your manuscript into a world-class masterpiece."
                            className="mb-8"
                        />

                        <div className="space-y-4 mt-8">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-center gap-3 group">
                                    <div
                                        className="w-8 h-8 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
                                        style={{ backgroundColor: `${COLORS.primary}10`, color: COLORS.primary }}
                                    >
                                        <CheckCircle2 size={16} weight="bold" />
                                    </div>
                                    <span className="text-base font-semibold text-gray-700">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-6 rounded-2xl border border-gray-100 bg-gray-50/50 flex items-center gap-5 max-w-sm">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <img
                                        key={i}
                                        src={`https://i.pravatar.cc/100?img=${i + 10}`}
                                        alt="Author"
                                        className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                                    />
                                ))}
                            </div>
                            <div>
                                <div className="text-base font-bold text-gray-900 leading-none mb-1">2,500+ Authors</div>
                                <div className="text-xs text-gray-500 font-medium whitespace-nowrap">Have already taken the first step</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Form */}
                    <div className="relative">
                        {/* <div className="absolute -inset-4 bg-gray-100/50 rounded-[40px] -z-10 blur-2xl" /> */}

                        <div className="bg-white p-6 sm:p-10 rounded-[32px] shadow-2xl shadow-gray-200/40 border border-gray-100">
                            <div className="mb-8 text-center lg:text-left">
                                <h3 className="text-2xl font-bold text-gray-900 mb-1">Request a Quote</h3>
                                <p className="text-gray-500 text-sm font-medium">Get a personalized publishing plan within 24h.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pl-1">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Carter"
                                            className="w-full px-5 py-3.5 bg-gray-50 border-0 rounded-xl focus:ring-2 transition-all outline-none text-sm"
                                            style={{ "--tw-ring-color": COLORS.primary }}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pl-1">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full px-5 py-3.5 bg-gray-50 border-0 rounded-xl focus:ring-2 transition-all outline-none text-sm"
                                            style={{ "--tw-ring-color": COLORS.primary }}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pl-1">Your Message</label>
                                    <textarea
                                        placeholder="Tell us about your project..."
                                        rows="3"
                                        className="w-full px-5 py-3.5 bg-gray-50 border-0 rounded-xl focus:ring-2 transition-all outline-none resize-none text-sm"
                                        style={{ "--tw-ring-color": COLORS.primary }}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    ></textarea>
                                </div>

                                <Button
                                    className="w-full py-4 text-base shadow-lg shadow-[#E43D14]/20"
                                    style={{ backgroundColor: COLORS.primary }}
                                    type="submit"
                                >
                                    SEND MESSAGE
                                    <Send size={18} className="ml-2" />
                                </Button>

                                <p className="text-center text-[10px] text-gray-400 font-medium pt-2">
                                    By clicking "Send Message", you agree to our <a href="#" className="underline hover:text-gray-600 transition-colors">Privacy Policy</a>
                                </p>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}