import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, BookOpen, ChevronDown } from "lucide-react";
import { COLORS } from "../../utils/colors";
import { NAV_ITEMS } from "../../utils/navItems";
import MegaMenu from "./MegaMenu";
import SideDrawer from "./SideDrawer";
import logoImage from "../../assets/logo4.png"
const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [activeMega, setActiveMega] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setActiveMega(null);
    }, [location.pathname]);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 h-20 flex items-center border-b ${isScrolled ? "bg-white shadow-xl border-gray-100" : "bg-white/95 backdrop-blur-md border-gray-200"
                    }`}
            >
                <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center relative h-full">
                    {/* Brand Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group shrink-0">
                        <img src={logoImage} alt="logo" className="h-18" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-0 h-full overflow-visible">
                        {NAV_ITEMS.map((item, idx) => (
                            <div
                                key={idx}
                                className="relative flex items-center h-full group/nav"
                                onMouseEnter={() => item.isMega && setActiveMega(item.name)}
                                onMouseLeave={() => setActiveMega(null)}
                            >
                                <Link
                                    to={item.path}
                                    className={`px-3 xl:px-3 py-2 text-[12px] xl:text-[14px] font-semibold tracking-tight transition-all flex items-center gap-1.5 leading-none h-full relative whitespace-nowrap ${(location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path)))
                                        ? "text-[#E43D14]"
                                        : "text-gray-800 hover:text-[#E43D14]"
                                        }`}
                                >
                                    {item.name.toUpperCase()}
                                    {item.isMega && <ChevronDown size={14} className={`opacity-20 transition-transform duration-300 ${activeMega === item.name ? "rotate-180" : ""}`} />}
                                </Link>

                                {item.isMega && (
                                    <MegaMenu
                                        item={item}
                                        isVisible={activeMega === item.name}
                                        onMouseEnter={() => setActiveMega(item.name)}
                                        onMouseLeave={() => setActiveMega(null)}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTA and Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <Link to="/Contact" className="hidden lg:block">
                            <button
                                className="px-6 xl:px-8 py-3.5 text-[11px] font-black tracking-[0.1em] text-white rounded-md transition-all hover:bg-[#c43211] shadow-xl shadow-[#E43D14]/20 cursor-pointer whitespace-nowrap"
                                style={{ backgroundColor: COLORS.primary }}
                            >
                                GET STARTED
                            </button>
                        </Link>

                        <button
                            onClick={() => setIsDrawerOpen(true)}
                            className="p-2 lg:hidden transition-all text-gray-900 hover:bg-gray-100 rounded-lg cursor-pointer"
                        >
                            <Menu size={32} />
                        </button>
                    </div>
                </div>
            </nav>

            <SideDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                navItems={NAV_ITEMS}
            />
        </>
    );
};

export default Navbar;