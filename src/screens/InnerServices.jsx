import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import Hero from '../sections/InnerServices/Hero';
import WhoAreWe from '../sections/About/WhoAreWe';
import Trust from '../sections/InnerServices/Trust';
import StartJourney from '../sections/InnerServices/StartJourney';
import Skills from '../sections/InnerServices/Skills';
import Process from '../sections/About/AboutProcess';
import Reviews from '../sections/Home/TestimonialsSection';
import CTA from '../sections/Home/FinalCTASection'; 
import { COLORS } from '../utils/colors';
import { SERVICES_DATA } from '../utils/innerServiceData';
import useSEO from '../hooks/useSEO';

const InnerServices = () => {
    const { slug } = useParams();
    const [loading, setLoading] = useState(true);
    const [renderedSlug, setRenderedSlug] = useState(slug);
    
    // Fetch data for the current slug. If not found, you can optionally fallback or return a 404/NotFound component.
    const pageData = SERVICES_DATA[slug];

    // Dynamic SEO Metadata
    useSEO({
        title: pageData?.meta?.title,
        description: pageData?.meta?.description,
        keywords: pageData?.meta?.keywords,
        canonical: pageData?.meta?.canonical || `/services/${slug}`
    });

    useEffect(() => {
        // Scroll to top whenever the URL slug changes
        window.scrollTo(0, 0);
        
        setLoading(true);
        setRenderedSlug(slug);
        
        // Wait before showing content
        const timer = setTimeout(() => {
            setLoading(false);
        }, 200);

        return () => clearTimeout(timer);
    }, [slug]);

    if (!pageData) {
        // Fallback for unknown slugs. You can also redirect to a custom 404 page.
        return <div className="min-h-screen flex items-center justify-center text-2xl font-bold">Service Not Found</div>;
    }

    // Modern Loading Spinner Screen
    if (loading) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white">
                <div 
                  className="w-14 h-14 border-4 border-gray-100 rounded-full animate-spin mb-5"
                  style={{ borderTopColor: COLORS.primary }}
                ></div>
                <p className="text-[#2B3A50] font-bold text-[17px] tracking-wide">
                   Loading...
                </p>
            </div>
        );
    }

    return (
        <div style={{ animation: "fadeIn 0.6s ease-in-out" }}>
            <style>{`
              @keyframes fadeIn {
                from { opacity: 0; transform: translateY(5px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `}</style>
            <Hero data={pageData.hero} />

            <WhoAreWe 
              headingText={pageData.about.headingText}
              headingHighlight={pageData.about.headingHighlight}
              imageSrc={pageData.about.imageSrc}
            >
              <div className="space-y-6 text-[17px] leading-relaxed text-[#4B5563] mb-12">
                <p>{pageData.about.content.paragraph1}</p>
                <p>
                  {pageData.about.content.paragraph2Part1}
                  <span style={{ color: COLORS.primary }} className="font-medium">
                    {pageData.about.content.paragraph2Highlight}
                  </span>
                  {pageData.about.content.paragraph2Part2}
                </p>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button className="bg-[#2E3C4E] text-white px-8 py-3.5 rounded-md font-bold text-sm transition-all hover:bg-[#1a2330] shadow-md">
                  {pageData.about.button1Text}
                </button>
                <button 
                  style={{ backgroundColor: COLORS.primary }} 
                  className="text-white px-8 py-3.5 rounded-md font-bold text-sm transition-all hover:opacity-90 shadow-md"
                >
                  {pageData.about.button2Text}
                </button>
              </div>
            </WhoAreWe>

            <Trust data={pageData.trust} />
            <StartJourney data={pageData.startJourney} />
            <Skills data={pageData.skills} />

            <Process />
            <Reviews />
            <CTA />
           
        </div>
    )
}

export default InnerServices;
