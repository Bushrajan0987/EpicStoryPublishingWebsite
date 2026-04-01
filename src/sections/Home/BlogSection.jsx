import React from "react";
import { Palette, Rocket, TrendingUp, ArrowRight, Calendar, Clock } from "lucide-react";
import { Heading } from "../../components/Common/Heading";
import { COLORS } from "../../utils/colors";

export default function BlogSection() {
    const blogArticles = [
        {
            title: "10 Tips for Book Cover Design",
            category: "Design",
            icon: Palette,
            excerpt: "Learn the essential principles of creating eye-catching book covers that sell.",
            date: "Oct 15, 2024",
            readTime: "5 min read",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
        },
        {
            title: "Self-Publishing Guide 2024",
            category: "Publishing",
            icon: Rocket,
            excerpt: "Everything you need to know about publishing your book independently.",
            date: "Oct 12, 2024",
            readTime: "8 min read",
            image: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=80"
        },
        {
            title: "Marketing Your Ebook",
            category: "Marketing",
            icon: TrendingUp,
            excerpt: "Proven strategies to boost your ebook sales and reach more readers.",
            date: "Oct 10, 2024",
            readTime: "6 min read",
            image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=80"
        },
    ];

    return (
        <>
            <style>{`
                .blog-card {
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    background: white;
                    border-radius: 20px;
                    overflow: hidden;
                    border: 1px solid #f3f4f6;
                }

                .blog-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
                }

                .blog-image-container {
                    position: relative;
                    height: 240px;
                    overflow: hidden;
                    background: #f9fafb;
                }

                .blog-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.6s ease;
                }

                .blog-card:hover .blog-image {
                    transform: scale(1.05);
                }

                .blog-icon-wrapper {
                    position: absolute;
                    top: 16px;
                    right: 16px;
                    width: 44px;
                    height: 44px;
                    background: white;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                }

                .blog-category {
                    position: absolute;
                    bottom: 16px;
                    left: 16px;
                    padding: 6px 14px;
                    background: ${COLORS.secondary}E6;
                    backdrop-filter: blur(8px);
                    border-radius: 30px;
                    font-size: 11px;
                    font-weight: 700;
                    color: white;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .blog-title {
                    font-size: 1.25rem;
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 12px;
                    line-height: 1.4;
                    transition: color 0.3s ease;
                    letter-spacing: -0.02em;
                }

                .blog-card:hover .blog-title {
                    color: ${COLORS.primary};
                }

                .blog-excerpt {
                    font-size: 0.9375rem;
                    color: #4B5563;
                    line-height: 1.6;
                    margin-bottom: 20px;
                }

                .blog-meta {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 20px;
                    padding-bottom: 20px;
                    border-bottom: 1px solid #f3f4f6;
                }

                .blog-meta-item {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13px;
                    color: #9CA3AF;
                    font-weight: 500;
                }

                .blog-read-more {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    color: ${COLORS.primary};
                    font-weight: 700;
                    font-size: 14px;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }

                .blog-card:hover .blog-read-more {
                    gap: 12px;
                }
            `}</style>

            <section className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center">
                        <span className="inline-block px-5 py-2 mb-6 text-xs font-bold tracking-widest text-white uppercase rounded-full" style={{ backgroundColor: COLORS.secondary }}>
                            PUBLISHING INSIGHTS
                        </span>
                    </div>
                    <Heading
                        level="h2"
                        text="Publishing"
                        highlight="Insights"
                        subtext="Expert tips, trends, and strategies from the world of modern publishing."
                        align="center"
                        className="mb-12 sm:mb-20"
                        highlightClassName="mt-4"
                    />

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogArticles.map((article, index) => (
                            <div key={index} className="blog-card">
                                <div className="blog-image-container">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="blog-image"
                                    />
                                    <div className="blog-icon-wrapper">
                                        {React.createElement(article.icon, {
                                            className: "w-5 h-5",
                                            style: { color: COLORS.primary }
                                        })}
                                    </div>
                                    <span className="blog-category">{article.category}</span>
                                </div>

                                <div className="p-6">
                                    <h3 className="blog-title">{article.title}</h3>
                                    <p className="blog-excerpt">{article.excerpt}</p>

                                    <div className="blog-meta">
                                        <div className="blog-meta-item">
                                            <Calendar className="w-4 h-4" />
                                            <span>{article.date}</span>
                                        </div>
                                        <div className="blog-meta-item">
                                            <Clock className="w-4 h-4" />
                                            <span>{article.readTime}</span>
                                        </div>
                                    </div>

                                    <div className="blog-read-more">
                                        Read Article
                                        <ArrowRight className="w-4 h-4" />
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