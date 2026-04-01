import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ChevronDown, ChevronRight } from "lucide-react";
import { COLORS } from "../../utils/colors";
import logoImage from "../../assets/logo4.png"
const SideDrawer = ({ isOpen, onClose, navItems }) => {
    const [openMenus, setOpenMenus] = React.useState({});

    // Lock body scroll when drawer is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const toggleMenu = (name) => {
        setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
    };

    return (
        <div
            className={`fixed inset-0 z-[2000] transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            {/* Drawer */}
            <div className={`absolute right-0 top-0 h-full w-[320px] bg-white shadow-2xl transition-transform duration-350 ease-out transform ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                <div className="flex flex-col h-full bg-white relative">
                    {/* Header */}
                    <div className="p-6 flex justify-between items-center border-b border-gray-100">
                        <img src={logoImage} alt="logo" className="h-18" />

                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto px-6 py-8 space-y-4 custom-scrollbar">
                        {navItems.map((item, idx) => (
                            <div key={idx} className="border-b border-gray-50 pb-3">
                                {item.isMega ? (
                                    <>
                                        <button
                                            onClick={() => toggleMenu(item.name)}
                                            className="w-full flex justify-between items-center py-2 text-[17px] font-bold text-gray-900"
                                        >
                                            {item.name}
                                            <ChevronDown
                                                size={18}
                                                className={`transition-transform duration-300 text-[#E43D14] ${openMenus[item.name] ? "rotate-180" : ""}`}
                                            />
                                        </button>
                                        <div className={`mt-2 space-y-4 pl-2 overflow-hidden transition-all duration-300 ${openMenus[item.name] ? "max-h-[3000px] opacity-100 pb-4" : "max-h-0 opacity-0"}`}>
                                            {item.categories && item.categories.map((cat, catIdx) => (
                                                <div key={catIdx} className="space-y-2">
                                                    <h4 className="text-[11px] font-bold tracking-widest text-[#E43D14] uppercase opacity-80">
                                                        {cat.title}
                                                    </h4>
                                                    <div className="space-y-1.5 pl-3 border-l-2 border-gray-100/50">
                                                        {cat.items.map((subItem, subIdx) => (
                                                            <Link
                                                                key={subIdx}
                                                                to={subItem.path}
                                                                className="block py-1.5 text-[14px] font-semibold text-gray-600 hover:text-[#E43D14] transition-colors"
                                                                onClick={onClose}
                                                            >
                                                                {subItem.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <Link
                                        to={item.path}
                                        className="block py-2 text-[17px] font-bold text-gray-900"
                                        onClick={onClose}
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                        <Link to="/Contact" onClick={onClose}>
                            <button
                                className="w-full py-4 text-[13px] font-black text-white rounded-xl shadow-xl shadow-[#E43D14]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                style={{ backgroundColor: COLORS.primary }}
                            >
                                GET STARTED NOW
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SideDrawer;
