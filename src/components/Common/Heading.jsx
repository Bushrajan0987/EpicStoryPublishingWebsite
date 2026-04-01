import React from "react";
import { COLORS } from "../../utils/colors";

export function Heading({
    level = "h2",
    text,
    highlight,
    subtext,
    className = "",
    highlightClassName = "",
    subtextClassName = "",
    align = "left"
}) {
    const Tag = level;

    const styles = {
        h1: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight",
        h2: "text-3xl sm:text-4xl md:text-5xl font-extrabold",
        h3: "text-2xl sm:text-3xl md:text-4xl font-bold leading-snug",
    };

    const alignmentClasses = {
        left: "text-left",
        center: "text-center mx-auto",
        right: "text-right ml-auto"
    };

    return (
        <div className={`heading-container ${alignmentClasses[align]} ${className}`}>
            <Tag className={`${styles[level] || styles.h2} text-gray-900`}>
                {text}{" "}
                {highlight && (
                    <span style={{ color: COLORS.primary }} className={`block sm:inline ${highlightClassName}`}>
                        {highlight}
                    </span>
                )}
            </Tag>
            {subtext && (
                <p className={`mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed ${subtextClassName}`}>
                    {subtext}
                </p>
            )}
        </div>
    );
}
