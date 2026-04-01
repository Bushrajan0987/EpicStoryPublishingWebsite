import React from "react";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";

export default function ProcessSection({ process }) {
    return (
        <>
            <style>{`
                .process-section-wrapper {
                    background: #fdfdfd;
                    padding: 8rem 0;
                    position: relative;
                }

                .process-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 1.5rem;
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 4rem;
                    align-items: center;
                }

                @media (min-width: 1024px) {
                    .process-container {
                        grid-template-columns: 5fr 7fr;
                        gap: 6rem;
                    }
                }

                .sticky-heading {
                    position: sticky;
                    top: 10rem;
                    align-self: start;
                    height: fit-content;
                }

                .cards-wrapper {
                    position: relative;
                }

                .card-item {
                    position: sticky;
                    height: 580px;
                    margin-bottom: 24px;
                }

                .card-item:nth-child(1) { top: 10rem; }
                .card-item:nth-child(2) { top: 11rem; }
                .card-item:nth-child(3) { top: 12rem; }
                .card-item:nth-child(4) { top: 13rem; }

                .card-content {
                    height: 100%;
                    background: white;
                    border-radius: 2rem;
                    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.05);
                    border: 1px solid #f3f4f6;
                    overflow: hidden;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    padding: 4rem;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-start;
                }

                .card-content:hover {
                    box-shadow: 0 30px 70px rgba(0, 0, 0, 0.08);
                }

                .step-number-bg {
                    font-size: 200px;
                    line-height: 1;
                    font-weight: 950;
                    opacity: 0.03;
                    position: absolute;
                    right: 0px !important;
                    top: -20px;
                    user-select: none;
                    pointer-events: none;
                    color: ${COLORS.secondary};
                }

                .feature-list {
                    list-style: none;
                    padding: 0;
                    margin: 2.5rem 0 0 0;
                }

                .feature-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    margin-bottom: 1rem;
                    font-size: 1.0625rem;
                    color: #4B5563;
                    font-weight: 500;
                }

                .feature-bullet {
                    width: 8px;
                    height: 8px;
                    background: ${COLORS.primary};
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                @media (max-width: 1023px) {
                    .card-item {
                        position: relative !important;
                        top: 0 !important;
                        height: auto;
                        margin-bottom: 2rem;
                    }

                    .sticky-heading {
                        position: relative;
                        top: 0;
                    }

                    .step-number-bg {
                        font-size: 140px;
                    }

                    .card-content {
                        padding: 2.5rem;
                    }
                }
            `}</style>

            <section className="process-section-wrapper border-t border-gray-100">
                <div className="process-container">
                    {/* Left - Sticky Heading */}
                    <div className="sticky-heading">
                        <span className="inline-block px-5 py-2 mb-6 text-xs font-bold tracking-widest text-white uppercase rounded-full" style={{ backgroundColor: COLORS.secondary }}>
                            OUR PROCESS
                        </span>
                        <Heading
                            level="h2"
                            text="Our Systematic"
                            highlight="Process"
                            subtext="From initial concept to global publication, we follow a rigorous 4-step framework to ensure your book's success."
                            align="left"
                            className="mb-10"
                            highlightClassName="mt-4"
                        />
                    </div>

                    {/* Right - Stacking Cards */}
                    <div className="cards-wrapper">
                        {process.map((item, index) => (
                            <div key={index} className="card-item">
                                <div className="card-content">
                                    <div className="step-number-bg">{item.step}</div>

                                    <div className="relative z-10">

                                        <h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6 tracking-tight">
                                            {item.title}
                                        </h3>

                                        <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                                            {item.desc}
                                        </p>

                                        <ul className="feature-list">
                                            {item.features.map((feature, idx) => (
                                                <li key={idx} className="feature-item">
                                                    <div className="feature-bullet"></div>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}