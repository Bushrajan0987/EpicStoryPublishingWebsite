import React, { useRef, useState } from "react";
import { COLORS } from "../../utils/colors";
import hoverImage from "../../assets/02.jpg";
import { useMotionValue, motion, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { MoveUpRight } from "lucide-react";

const Services_Array = [
    {
        category: "Design",
        services: [
            {
                title: "Ghost Writing",
                logo: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop",
            },
            {
                title: "Fiction Writing",
                logo: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?q=80&w=800&auto=format&fit=crop",
            },
            {
                title: "Book Editing",
                logo: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop",
            },
            {
                title: "Book Marketing",
                logo: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop",
            },
            {
                title: "Amazon Publishing",
                logo: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=800&auto=format&fit=crop",
            }
        ]
    },
]

const OurServicesCard = () => {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState("Design");
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const top = useTransform(mouseYSpring, [0.5, -0.5], ["40%", "60%"]);
    const left = useTransform(mouseXSpring, [0.5, -0.5], ["60%", "70%"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    return (
        <div>
            {Services_Array.map(
                (category) =>
                    activeCategory === category.category && (
                        <div key={category.category} className="fields">
                            {category.services.map((field, idx) => (
                                <motion.div
                                    key={idx}
                                    onMouseMove={handleMouseMove}
                                    onMouseEnter={() => setHoveredIndex(idx)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    onClick={() => navigate(field.title === "Amazon Publishing" ? "/amazon-book-publishing" : field.title === "Book Marketing" ? "/book-marketing" : "/services")}
                                    initial="initial"
                                    whileHover="whileHover"
                                    className="group relative flex items-center justify-between border-b border-gray-200 py-6 md:py-8 cursor-pointer overflow-visible"
                                >
                                    <div className="relative z-10">
                                        <motion.span
                                            variants={{
                                                initial: { x: 0 },
                                                whileHover: { x: 10 },
                                            }}
                                            transition={{
                                                type: "spring",
                                                staggerChildren: 0.02,
                                            }}
                                            className={`relative z-10 block text-3xl md:text-4xl font-semibold transition-colors duration-300 ${hoveredIndex === idx ? "text-[#E43D14]" : "text-gray-900"}`}
                                            style={{
                                                lineHeight: "1",
                                                letterSpacing: "-0.02em"
                                            }}
                                        >
                                            {field.title.split("").map((l, i) => (
                                                <motion.span
                                                    key={i}
                                                    variants={{
                                                        initial: { x: 0 },
                                                        whileHover: { x: 5 },
                                                    }}
                                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                                    className="inline-block"
                                                >
                                                    {l === " " ? "\u00A0" : l}
                                                </motion.span>
                                            ))}
                                        </motion.span>
                                    </div>


                                    <motion.img
                                        style={{
                                            top,
                                            left,
                                            translateX: "-50%",
                                            translateY: "-50%",
                                        }}
                                        variants={{
                                            initial: { scale: 0, rotate: "-10deg", opacity: 0 },
                                            whileHover: { scale: 1, rotate: "5deg", opacity: 1 },
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 250,
                                            damping: 25
                                        }}
                                        src={field.logo}
                                        className="absolute z-0 h-32 w-48 rounded-2xl object-cover shadow-2xl border-4 border-white pointer-events-none md:h-56 md:w-80"
                                        alt={field.title}
                                    />

                                    <motion.div
                                        variants={{
                                            initial: { x: 20, opacity: 0 },
                                            whileHover: { x: 0, opacity: 1 },
                                        }}
                                        transition={{ type: "spring" }}
                                        className="relative z-10"
                                    >
                                        <div className="p-3 bg-gray-50 rounded-full group-hover:bg-[#E43D14]/10 transition-colors">
                                            <MoveUpRight className="w-6 h-6 text-gray-400 group-hover:text-[#E43D14] transition-colors" />
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    )
            )}
        </div>
    );
};

export default OurServicesCard;