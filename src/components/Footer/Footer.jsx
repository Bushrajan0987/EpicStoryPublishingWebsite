import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, Github } from "lucide-react";
import { COLORS } from "../../utils/colors";
import logo from "../../assets/logo5.png";

export default function PremiumFooter() {
    const categories = [
        {
            title: "Ghostwriting",
            links: [
                { name: "Story Writing", path: "/services/story-writing" },
                { name: "Song Writing", path: "/services/song-writing" },
                { name: "Memoir Writing", path: "/services/memoir-writing" },
                { name: "Ebook Writing", path: "/services/ebook-writing" },
            ]
        },
        {
            title: "Fiction & Novels",
            links: [
                { name: "Action Adventure", path: "/services/action-adventure" },
                { name: "Fantasy Writing", path: "/services/fantasy-writing" },
                { name: "Sci-Fi writing", path: "/services/sci-fi-writing" },
                { name: "Horror Writing", path: "/services/horror-writing" },
            ]
        },
        {
            title: "Editing & Design",
            links: [
                { name: "Book Editing", path: "/services/book-editing" },
                { name: "Formatting", path: "/services/book-formatting" },
                { name: "Proofreading", path: "/services/book-proofreading" },
                { name: "Cover Design", path: "/services/book-cover-design" },
            ]
        },
        {
            title: "Publishing",
            links: [
                { name: "Amazon Publishing", path: "/AmazonBookPublishing" },
                { name: "Book Marketing", path: "/BookMarketing" },
                { name: "Distribution", path: "/services/book-distribution" },
                { name: "Author Website", path: "/services/author-website-design" },
            ]
        }
    ];

    const companyLinks = [
        { name: "About Us", path: "/About" },
        { name: "Portfolio", path: "/Portfolio" },
        { name: "Success Stories", path: "/SuccessStories" },
        { name: "Contact Us", path: "/Contact" },
    ];

    return (
        <footer className="bg-[#0D0D0D] text-white pt-16 pb-10 border-t border-white/5 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Top Section: Brand & Newsletter */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5 items-center">
                    <div className="lg:col-span-4">
                        <Link to="/" className="inline-block mb-6">
                            <img src={logo} alt="Epic Story Publishing" className="h-20 w-auto" />
                        </Link>
                        <p className="text-gray-400 text-[14px] leading-relaxed max-w-sm">
                            We transform your vision into literary masterpieces. From ghostwriting to global distribution, we handle it all with precision.
                        </p>
                    </div>

                    <div className="lg:col-span-8 bg-white/5 p-8 rounded-[32px] border border-white/10 relative overflow-hidden group">
                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div>
                                <h3 className="text-xl font-bold mb-2">Join our writing community</h3>
                                <p className="text-gray-400 text-sm">Get publishing tips, industry news & exclusive offers monthly.</p>
                            </div>
                            <div className="flex w-full md:w-auto gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="px-6 py-4 bg-black/40 border border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-[#E43D14] transition-all w-full md:w-64"
                                />
                                <button className="px-8 py-4 bg-[#E43D14] rounded-2xl text-sm font-bold hover:bg-[#c93512] transition-colors whitespace-nowrap">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Middle Section: Granular Links */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 py-16">
                    {categories.map((cat, i) => (
                        <div key={i} className={i === 0 ? "lg:col-span-1" : ""}>
                            <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] text-white mb-8">{cat.title}</h4>
                            <ul className="space-y-4">
                                {cat.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.path}
                                            className="text-[13px] text-gray-400 hover:text-white transition-all flex items-center gap-2 group whitespace-nowrap"
                                        >
                                            <span className="text-[10px] text-[#E43D14] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all">▶</span>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div>
                        <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] text-white mb-8">Company</h4>
                        <ul className="space-y-4">
                            {companyLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-[13px] text-gray-400 hover:text-white transition-all flex items-center gap-2 group whitespace-nowrap"
                                    >
                                        <span className="text-[10px] text-[#E43D14] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all">▶</span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Contact & Social Section */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10 py-10 border-y border-white/5">
                    <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-center">
                        <div className="flex items-center gap-3">
                            <Mail size={18} className="text-[#E43D14]" />
                            <span className="text-[14px] font-medium">hello@epicstorypublishing.com</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone size={18} className="text-[#E43D14]" />
                            <span className="text-[14px] font-medium">+1 (347) 901-5034</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin size={18} className="text-[#E43D14]" />
                            <span className="text-[14px] font-medium">Suite 405, Broadway, NY</span>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        {[Instagram, Facebook, Twitter, Linkedin, Github].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#E43D14] hover:text-white hover:border-[#E43D14] transition-all duration-300"
                            >
                                <Icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Final Bar */}
                <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[12px] text-gray-500 font-medium tracking-widest uppercase">
                        &copy; {new Date().getFullYear()} EPIC STORY PUBLISHING. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-8">
                        {["Privacy Policy", "Terms", "Refund"].map((item) => (
                            <Link
                                key={item}
                                to="#"
                                className="text-[11px] text-gray-500 hover:text-white transition-colors font-bold tracking-[0.15em] uppercase"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}