import React from "react";
import { useLocation, Link } from "react-router-dom";
import { createPageUrl } from "../utils/index";
import { motion } from "framer-motion";
import { BookOpen, Calendar, User, Star, Award } from "lucide-react";
import { Button } from "../components/Button/Button";
import { COLORS } from "../utils/colors";
import { PORTFOLIO_DATA } from "../utils/portfoliodata";
import FinalCTASection from "../sections/Home/FinalCTASection";
import useSEO from "../hooks/useSEO";

export default function PortfolioDetails() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const bookId = searchParams.get("id");

  // Find book from PORTFOLIO_DATA
  const book = PORTFOLIO_DATA.find((b) => b.id === parseInt(bookId)) || PORTFOLIO_DATA[0];

  // Dynamic SEO Metadata
  useSEO({
    title: `${book.title} | Portfolio | Epic Story Publishing`,
    description: book.description ? book.description.substring(0, 160) : `Check out ${book.title}, a ${book.category} masterpiece published by Epic Story Publishing.`,
    keywords: `${book.category}, ${book.author}, book portfolio, published work`,
    canonical: `/Portfolio-Details?id=${book.id}`
  });

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-16">

      {/* Book Details */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
            {/* Book Cover */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                style={{ perspective: "1000px" }}
              >
                <div
                  className="aspect-[3/4.2] rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden border border-gray-100 bg-gray-100"
                >
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
              <motion.div
                animate={{ rotate: [0, 5, 0, -5, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 10, repeat: Infinity }}
                className="absolute -bottom-10 -right-10 w-64 h-64 rounded-full blur-[100px] opacity-10 -z-10"
                style={{ backgroundColor: COLORS.primary }}
              />
            </motion.div>

            {/* Book Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span
                className="inline-block px-5 py-2 text-white rounded-full text-[11px] font-black tracking-widest uppercase mb-8"
                style={{ backgroundColor: COLORS.primary }}
              >
                {book.category}
              </span>

              <h1 className="text-3xl md:text-5xl font-black mb-8 font-medium tracking-tight text-gray-900">
                {book.title}
              </h1>

              <div className="flex flex-wrap gap-8 mb-10 text-gray-500 border-b border-gray-200 pb-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Author</p>
                    <p className="font-bold text-gray-900">{book.author}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Year</p>
                    <p className="font-bold text-gray-900">{book.year}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Pages</p>
                    <p className="font-bold text-gray-900">{book.pages}</p>
                  </div>
                </div>
              </div>

              <div className="prose prose-lg max-w-none mb-12">
                <h3 className="text-xl font-black mb-4 uppercase tracking-widest text-gray-900">The Masterpiece</h3>
                <p className="text-xl text-gray-600 leading-relaxed font-medium">
                  {book.description}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-10 mb-12">
                <div>
                  <h3 className="text-sm font-black mb-4 uppercase tracking-widest text-gray-400">Services Provided</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.services.map((service, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-xs font-bold"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-black mb-4 uppercase tracking-widest text-gray-400">Hardcover Details</h3>
                  <p className="text-gray-900 font-bold">ISBN: {book.isbn}</p>
                </div>
              </div>
              <Link to={createPageUrl("Contact")}>
                <Button className="w-full sm:w-auto px-12 py-8 rounded-2xl text-[13px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-[#E43D14]/20 hover:scale-105 transition-transform">
                  Start Your Masterpiece
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Author Testimonial */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-12 h-1 bg-[#E43D14] mx-auto mb-8 rounded-full" />
            <h2 className="text-3xl font-black text-gray-900">Author Testimony</h2>
          </div>
          <div className="relative">
            <span className="absolute -top-10 -left-10 text-[180px] font-black text-gray-100 -z-10 leading-none">“</span>
            <p className="text-3xl sm:text-4xl text-gray-900 font-medium leading-relaxed mb-12 relative z-10 text-center">
              {book.testimonial}
            </p>
            <div className="flex flex-col items-center gap-4">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-xl"
                style={{ backgroundColor: COLORS.primary }}
              >
                {book.author.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="text-center">
                <p className="font-black text-xl text-gray-900 uppercase tracking-widest">{book.author}</p>
                <p className="text-[#E43D14] font-bold text-sm uppercase tracking-widest mt-1">Acclaimed Author</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More From Portfolio */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6 text-center sm:text-left">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">
                Explore <span className="text-[#E43D14]">Similar</span> Projects
              </h2>
            </div>
            <Link to={createPageUrl("Portfolio")}>
              <Button variant="outline" className="border-2 rounded-xl h-14 px-8 font-black uppercase tracking-widest text-[11px] border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white">
                View Gallery
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PORTFOLIO_DATA
              .filter((b) => b.category === book.category && b.id !== book.id)
              .slice(0, 4)
              .map((otherBook, index) => (
                <Link key={index} to={createPageUrl(`Portfolio-Details?id=${otherBook.id}`)}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="group"
                  >
                    <div className="relative aspect-[3/4.5] rounded-3xl overflow-hidden shadow-xl bg-white border border-gray-100">
                      <img
                        src={otherBook.image}
                        alt={otherBook.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                        <h3 className="text-white font-bold text-lg mb-2">{otherBook.title}</h3>
                        <p className="text-[#E43D14] font-bold text-xs uppercase tracking-widest">View Details</p>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Cta Section */}
      <FinalCTASection />

    </div>
  );
}
