import React from "react";
import { Link } from "react-router-dom";
import { COLORS } from "../../utils/colors";

const MegaMenu = ({ item, isVisible, onMouseEnter, onMouseLeave }) => {
    if (!item.isMega) return null;

    const isMoreMenu = item.name === "More";

    return (
        <div 
            className={`transition-all duration-300 transform z-[100] ${
                isMoreMenu 
                ? "absolute left-1/2 -translate-x-1/2 top-full w-[300px]" 
                : "fixed left-0 right-0 top-[80px] w-full"
            } ${
                isVisible ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"
            }`}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className={`${!isMoreMenu ? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" : ""}`}>
                <div className={`bg-white shadow-[0_40px_80px_rgba(0,0,0,0.15)] border-x border-b border-gray-100 rounded-b-2xl p-8 flex gap-8 ${isMoreMenu ? "flex-col p-6 shadow-[0_20px_40px_rgba(0,0,0,0.1)]" : ""}`}>
                    {item.categories && item.categories.map((category, idx) => (
                        <div key={idx} className={`space-y-4 ${category.title === "Ghostwriting" ? "min-w-[450px]" : "min-w-[200px] flex-1"}`}>
                            <h3 className="text-[14px] font-black tracking-widest text-[#E43D14] border-b border-gray-100 pb-2 mb-4 uppercase">
                                {category.title}
                            </h3>
                            <ul className={`grid gap-x-6 gap-y-2.5 ${category.title === "Ghostwriting" ? "grid-cols-2" : "grid-cols-1"}`}>
                                {category.items.map((subItem, subIdx) => (
                                    <li key={subIdx}>
                                        <Link
                                            to={subItem.path}
                                            className="group flex items-center gap-1.5 text-[12.5px] font-semibold text-gray-600 hover:text-[#E43D14] transition-all"
                                            onClick={onMouseLeave}
                                        >
                                            <span className="text-[9px] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">▶</span>
                                            <span className="leading-tight">{subItem.name}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MegaMenu;
