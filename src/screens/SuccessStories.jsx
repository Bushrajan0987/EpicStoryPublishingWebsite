import React, { useState } from "react";
import { CardContent, Card } from "../components/Card/Card";
import { COLORS } from "../utils/colors";
import { ArrowRight, Award, BookOpen, CheckCircle2, DollarSign, Globe, Quote, Target, Users } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import FinalCTASection from "../sections/Home/FinalCTASection";
import Header from "../components/Header/Header";
import useSEO from "../hooks/useSEO";

export default function SuccessStories() {
  useSEO({
    title: "Author Success Stories | Epic Story Publishing",
    description: "Discover real author success stories and testimonials. See how we've helped writers transform their manuscripts into bestselling books and global brands.",
    keywords: "author success stories, book publishing testimonials, bestseller case studies, author branding success",
    canonical: "/successStories"
  });
  const [selectedAuthor, setSelectedAuthor] = useState(0);

  const authors = [
    {
      name: "Dr. Sarah Mitchell",
      title: "NYT Bestselling Author",
      book: "The Psychology of Success",
      genre: "Self-Help",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      bookCover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=450&fit=crop",
      bio: "Clinical psychologist turned bestselling author. After 15 years in private practice, Sarah decided to share her transformative methods with the world. Her evidence-based approach has helped millions achieve lasting personal transformation.",
      stats: {
        copiesSold: "1.2M+",
        revenue: "$3.8M",
        rating: "4.9",
        countries: "67",
      },
      journey: "Sarah came to us with a manuscript that had been rejected by 23 publishers. We saw the potential in her work and redesigned her entire approach. We created a stunning visual identity, developed a strategic marketing plan, and helped her self-publish with confidence. Within 6 months, her book hit the New York Times bestseller list and stayed there for 8 consecutive weeks.",
      testimonial: "EpicStory didn't just publish my book – they transformed my entire career trajectory. The professional design and strategic marketing opened doors I never imagined possible. I went from unknown to bestselling author in less than a year.",
      achievements: [
        "New York Times Bestseller for 8 consecutive weeks",
        "Featured on Oprah's Book Club 2023",
        "Translated into 34 languages worldwide",
        "Over 500 speaking engagements globally",
        "Licensed content to major corporations",
        "Developed into online course with 50K+ students",
      ],
      impact: {
        before: "Rejected by 23 publishers, earning $0 from writing",
        after: "Multi-million dollar author with global impact",
      },
    },
    {
      name: "Marcus Chen",
      title: "Tech Entrepreneur & Author",
      book: "Building Digital Empires",
      genre: "Business",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      bookCover: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&h=450&fit=crop",
      bio: "Former Silicon Valley executive who built three unicorn startups. Marcus wanted to share his proven frameworks with the next generation of entrepreneurs. His strategic insights have helped thousands build successful digital businesses.",
      stats: {
        copiesSold: "850K+",
        revenue: "$2.4M",
        rating: "4.8",
        countries: "52",
      },
      journey: "Marcus had incredible content but needed help structuring and designing a book that matched his premium brand. We created a luxury design that reflects his high-end consulting practice and positioned him as the go-to expert in digital business strategy.",
      testimonial: "The attention to detail and premium finish of my book has become my best business card. It's opened doors to Fortune 500 clients and speaking opportunities worldwide. The ROI has been absolutely incredible.",
      achievements: [
        "Wall Street Journal Bestseller",
        "Top 10 Business Books 2023",
        "Harvard Business Review featured author",
        "TEDx Speaker with 3 viral talks",
        "Corporate training adopted by 200+ companies",
        "Consulting fees increased 400% post-publication",
      ],
      impact: {
        before: "Struggling to scale consulting business",
        after: "7-figure author brand with Fortune 500 clients",
      },
    },
    {
      name: "Elena Rodriguez",
      title: "International Fiction Author",
      book: "Shadows of Barcelona",
      genre: "Literary Fiction",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      bookCover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=450&fit=crop",
      bio: "Award-winning novelist from Spain. Elena's rich storytelling captures the essence of Mediterranean culture and complex human relationships. Her literary voice has captivated readers across continents and cultures.",
      stats: {
        copiesSold: "620K+",
        revenue: "$1.9M",
        rating: "4.9",
        countries: "43",
      },
      journey: "Elena needed a publisher who understood international markets. We helped her navigate multi-language releases and built a global fanbase from day one. Our strategic approach to international distribution made her an overnight sensation across Europe and Latin America.",
      testimonial: "They understood my vision for reaching readers worldwide. The multilingual launch strategy was flawless, and the cover design transcends cultural boundaries. I'm now living my dream as an international author.",
      achievements: [
        "International Dublin Literary Award Winner",
        "Translated into 28 languages simultaneously",
        "Amazon Editors' Pick 2023",
        "Film rights optioned by Netflix",
        "Featured in The New York Times Book Review",
        "Invited to 15 international literary festivals",
      ],
      impact: {
        before: "Regional author with limited reach",
        after: "International literary sensation with film deal",
      },
    },
    {
      name: "Dr. James Patterson",
      title: "Medical Expert & Health Author",
      book: "The Longevity Code",
      genre: "Health & Wellness",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      bookCover: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=300&h=450&fit=crop",
      bio: "Harvard-trained physician specializing in preventive medicine. Dr. Patterson has spent 20 years researching longevity and optimal health. His evidence-based approach combines cutting-edge science with practical lifestyle strategies.",
      stats: {
        copiesSold: "950K+",
        revenue: "$2.8M",
        rating: "4.9",
        countries: "58",
      },
      journey: "Dr. Patterson needed credibility and scientific presentation. We designed a book that balances medical authority with accessibility, appealing to both healthcare professionals and general readers seeking practical health guidance.",
      testimonial: "The design perfectly balances scientific credibility with mainstream appeal. My book is now recommended by doctors worldwide and taught in medical schools. It's become the definitive resource in preventive health.",
      achievements: [
        "Medical Book of the Year 2023",
        "Featured in JAMA (Journal of American Medical Association)",
        "Recommended by 500+ medical institutions",
        "WHO Health Initiative Partner",
        "Created supplementary medical education curriculum",
        "Keynote speaker at major medical conferences",
      ],
      impact: {
        before: "Private practice physician with local impact",
        after: "Global health authority influencing millions",
      },
    },
  ];

  const overallStats = [
    { number: "2,847", label: "Authors Published", icon: Users },
    { number: "$67M+", label: "Author Revenue", icon: DollarSign },
    { number: "18.5M", label: "Books Sold", icon: BookOpen },
    { number: "142", label: "Countries Reached", icon: Globe },
  ];

  const currentAuthor = authors[selectedAuthor];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Hero Section */}
      <Header
        topLine={"Let's Start Your Publishing Journey"}
        first_text={"Success "}
        second_text={"Stories"}
        desc={`Real authors. Real results. Real transformations.
                        Discover how we've helped create bestselling success stories.`}
      />

      {/* Overall Stats */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {overallStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 sm:w-20 h-16 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  {React.createElement(stat.icon, { className: "w-8 sm:w-10 h-8 sm:h-10 text-white" })}
                </motion.div>
                <div className="text-4xl sm:text-5xl font-black mb-2" style={{ color: COLORS.primary }}>
                  {stat.number}
                </div>
                <p className="text-sm sm:text-base text-gray-700 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Bento Box Layout - Screenshot Style */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#F9FAFB]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAuthor}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* LEFT COLUMN - 8 cols */}
              <div className="lg:col-span-8 space-y-6">
                {/* Top Row - Author Image + Name */}
                <div className="grid grid-cols-12 gap-6">
                  {/* Author Image - 4 cols */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="col-span-12 sm:col-span-5"
                  >
                    <Card className="border-none shadow-xl bg-white overflow-hidden h-full">
                      <div className="relative aspect-square">
                        <img
                          src={currentAuthor.image}
                          alt={currentAuthor.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <span
                            className="inline-block px-3 py-1 text-white text-xs font-bold rounded-full mb-2"
                            style={{ backgroundColor: COLORS.primary }}
                          >
                            {currentAuthor.genre}
                          </span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>

                  {/* Author Name & Title - 8 cols */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="col-span-12 sm:col-span-7"
                  >
                    <Card className="border-none shadow-xl bg-white h-full">
                      <CardContent className="p-8 flex flex-col justify-center h-full">
                        <h2 className="text-3xl sm:text-4xl font-black mb-3 text-gray-900">
                          {currentAuthor.name}
                        </h2>
                        <p className="text-lg font-semibold mb-4" style={{ color: COLORS.primary }}>
                          {currentAuthor.title}
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                          {currentAuthor.bio}
                        </p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-4 gap-3">
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-xl font-black" style={{ color: COLORS.primary }}>{currentAuthor.stats.copiesSold}</div>
                            <div className="text-[10px] text-gray-600 font-medium">Sold</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-xl font-black" style={{ color: COLORS.primary }}>{currentAuthor.stats.revenue}</div>
                            <div className="text-[10px] text-gray-600 font-medium">Revenue</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-xl font-black" style={{ color: COLORS.primary }}>{currentAuthor.stats.rating}★</div>
                            <div className="text-[10px] text-gray-600 font-medium">Rating</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-xl font-black" style={{ color: COLORS.primary }}>{currentAuthor.stats.countries}</div>
                            <div className="text-[10px] text-gray-600 font-medium">Countries</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Bottom Row - Book Cover + Success Story */}
                <div className="grid grid-cols-12 gap-6">
                  {/* Book Cover & About - 5 cols */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="col-span-12 sm:col-span-5"
                  >
                    <Card className="border-none shadow-xl bg-white overflow-hidden h-full">
                      <div className="p-6">
                        <img
                          src={currentAuthor.bookCover}
                          alt={currentAuthor.book}
                          className="w-full aspect-[2/3] object-cover rounded-xl shadow-2xl mb-4"
                        />
                        <h3 className="text-xl font-black mb-2 text-gray-900">
                          {currentAuthor.book}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                          {currentAuthor.genre} • {currentAuthor.stats.rating} Rating
                        </p>

                        {/* Before/After */}
                        <div className="space-y-3">
                          <div className="p-3 bg-red-50 border-l-4 border-red-400 rounded">
                            <p className="text-xs font-bold text-red-600 mb-1">BEFORE</p>
                            <p className="text-xs text-gray-700">{currentAuthor.impact.before}</p>
                          </div>
                          <div className="p-3 bg-green-50 border-l-4 border-green-400 rounded">
                            <p className="text-xs font-bold text-green-600 mb-1">AFTER</p>
                            <p className="text-xs text-gray-700">{currentAuthor.impact.after}</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>

                  {/* Success Journey & Achievements - 7 cols */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="col-span-12 sm:col-span-7"
                  >
                    <Card className="border-none shadow-xl bg-white h-full">
                      <CardContent className="p-8">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLORS.primary }}>
                            <Target className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-2xl font-black">Success Journey</h3>
                        </div>

                        <p className="text-gray-700 leading-relaxed mb-6">
                          {currentAuthor.journey}
                        </p>

                        {/* Testimonial */}
                        <div
                          className="relative p-6 rounded-xl mb-6 border-l-4"
                          style={{ borderLeftColor: COLORS.primary, backgroundColor: `${COLORS.primary}0D` }}
                        >
                          <Quote className="absolute top-4 right-4 w-8 h-8 opacity-10" style={{ color: COLORS.primary }} />
                          <p className="text-sm italic text-gray-800 leading-relaxed mb-3">
                            "{currentAuthor.testimonial}"
                          </p>
                          <p className="text-sm font-bold text-gray-900">— {currentAuthor.name}</p>
                        </div>

                        {/* Achievements */}
                        <div>
                          <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Award className="w-5 h-5" style={{ color: COLORS.primary }} />
                            Major Achievements
                          </h4>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {currentAuthor.achievements.slice(0, 6).map((achievement, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + index * 0.05 }}
                                className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                              >
                                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: COLORS.primary }} />
                                <span className="text-xs text-gray-700 leading-snug">{achievement}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>

              {/* RIGHT COLUMN - Author List - 4 cols */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-4"
              >
                <Card className="border-none shadow-xl bg-white sticky top-24">
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-black mb-6 flex items-center gap-2">
                      <Users className="w-6 h-6" style={{ color: COLORS.primary }} />
                      Featured Authors
                    </h3>

                    <div className="space-y-4">
                      {authors.map((author, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setSelectedAuthor(index)}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          className={`w-full text-left p-4 rounded-xl transition-all ${selectedAuthor === index
                            ? "text-white shadow-lg"
                            : "bg-gray-50 hover:bg-gray-100"
                            }`}
                          style={selectedAuthor === index ? { backgroundColor: COLORS.primary } : {}}
                        >
                          <div className="flex items-center gap-4">
                            <img
                              src={author.image}
                              alt={author.name}
                              className="w-16 h-16 rounded-lg object-cover border-2 border-white shadow-md"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className={`font-bold text-sm mb-1 truncate ${selectedAuthor === index ? "text-white" : "text-gray-900"
                                }`}>
                                {author.name}
                              </h4>
                              <p className={`text-xs mb-1 truncate ${selectedAuthor === index ? "text-white/80" : "text-gray-600"
                                }`}>
                                {author.title}
                              </p>
                              <p className={`text-xs font-semibold truncate ${selectedAuthor === index ? "text-white" : ""
                                }`} style={selectedAuthor === index ? {} : { color: COLORS.primary }}>
                                {author.book}
                              </p>
                            </div>
                            {selectedAuthor === index && (
                              <ArrowRight className="w-5 h-5 flex-shrink-0" />
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      {/* FinalCta */}
      <FinalCTASection />
    </div>
  );
}