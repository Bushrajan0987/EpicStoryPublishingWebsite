import HeroSection from "../sections/Home/HeroSection";
import StatsSection from "../sections/Home/StatsSection";
import ServicesSection from "../sections/Home/ServicesSection";
import PortfolioSection from "../sections/Home/PortfolioSection";
import ProcessSection from "../sections/Home/ProcessSection";
import TestimonialsSection from "../sections/Home/TestimonialsSection";
import AwardsSection from "../sections/Home/AwardsSection";
import BlogSection from "../sections/Home/BlogSection";
import FinalCTASection from "../sections/Home/FinalCTASection";
import PublishingPlatformsMarquee from "../components/Marque/Marque";
import { Target, Palette, Sparkles, Rocket } from "lucide-react";
import useSEO from "../hooks/useSEO";

export default function Home() {
    useSEO({
        title: "Epic Story Publishing | Expert Book Writing Services",
        description: "Begin your journey from manuscript to masterpiece. We provide professional book writing, editing, and publishing for authors today.",
        keywords: "book publishing, ghostwriting, book design, author services, epic story publishing",
        canonical: "/"
    });

    const process = [
        {
            step: "01",
            title: "Discovery Phase",
            desc: "First, we start by comprehensively analyzing your business needs, your target clients, and your market niche for the formulation of an appropriate strategy for your project.",
            icon: Target,
            features: [
                "Comprehensive market research and analysis",
                "Competitor landscape evaluation",
                "Target audience identification",
                "Strategic planning workshops",
                "Project roadmap development"
            ]
        },
        {
            step: "02",
            title: "Concept & Design",
            desc: "Our creative team transforms your vision into stunning visual designs. We craft every detail with precision, ensuring your brand story comes to life in the most captivating way.",
            icon: Palette,
            features: [
                "Custom UI/UX design for your brand",
                "Interactive prototypes and wireframes",
                "Visual identity and branding elements",
                "Design system creation",
                "User flow optimization"
            ]
        },
        {
            step: "03",
            title: "Development & Refine",
            desc: "We build your product with cutting-edge technology and refine every interaction. Through iterative testing and feedback, we perfect each feature until it exceeds expectations.",
            icon: Sparkles,
            features: [
                "Agile development methodology",
                "Regular progress updates and demos",
                "Quality assurance and testing",
                "Performance optimization",
                "Client feedback implementation"
            ]
        },
        {
            step: "04",
            title: "Launch & Deliver",
            desc: "Time to make an impact! We deploy your masterpiece to the world, ensure smooth operations, and provide ongoing support to guarantee your continued success.",
            icon: Rocket,
            features: [
                "Seamless deployment process",
                "Go-live support and monitoring",
                "Post-launch maintenance",
                "Performance tracking and analytics",
                "Ongoing technical support"
            ]
        },
    ];
    return (
        <div>
            {/* 1. Hero Section  */}
            <HeroSection />

            {/* 2. Publishing Platforms Marquee */}
            <PublishingPlatformsMarquee />

            {/* 3. Services Showcase */}
            <ServicesSection />

            {/* 4. Portfolio Showcase */}
            <PortfolioSection />

            {/* 5. Process Timeline */}
            <ProcessSection process={process} />

            {/* 6. Animated Stats Counter */}
            <StatsSection />

            {/* 7. Testimonials Carousel */}
            <TestimonialsSection />

            {/* 8. Awards & Recognition */}
            <AwardsSection />

            {/* 10. Blog Preview */}
            <BlogSection />

            {/* 11. Final CTA */}
            <FinalCTASection />
        </div>


    );
}