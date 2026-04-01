// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { createPageUrl } from "../utils/index";
// import {
//     Palette,
//     Sparkles,
//     FileEdit,
//     Layout,
//     Rocket,
//     TrendingUp,
//     ArrowRight,
//     CheckCircle,
// } from "lucide-react";
// import { Card, CardContent } from "../components/Card/Card";
// import { Button } from "../components/Button/Button";

// export default function Services() {
//     const services = [
//         {
//             icon: Palette,
//             title: "Book Design",
//             tagline: "Beautiful Interior Layouts",
//             description:
//                 "Professional interior design with custom typography, chapter layouts, and formatting that makes your content shine.",
//             features: [
//                 "Custom typography selection",
//                 "Chapter and section design",
//                 "Page layout optimization",
//                 "Print and digital formats",
//             ],
//             color: "from-[#E43D12] to-[#D6536D]",
//         },
//         {
//             icon: Sparkles,
//             title: "Cover Design",
//             tagline: "Eye-Catching Book Covers",
//             description:
//                 "Stunning covers that capture attention and convert browsers into readers. Professional designs that stand out in any marketplace.",
//             features: [
//                 "Original artwork and design",
//                 "Multiple concepts to choose from",
//                 "Print and ebook formats",
//                 "Unlimited revisions",
//             ],
//             color: "from-[#D6536D] to-[#FFA2B6]",
//         },
//         {
//             icon: FileEdit,
//             title: "Editing Services",
//             tagline: "Polish Your Manuscript",
//             description:
//                 "Comprehensive editing services from developmental editing to final proofreading. We ensure your content is flawless.",
//             features: [
//                 "Developmental editing",
//                 "Copy editing",
//                 "Proofreading",
//                 "Style consistency check",
//             ],
//             color: "from-[#FFA2B6] to-[#EFB11D]",
//         },
//         {
//             icon: Layout,
//             title: "Formatting",
//             tagline: "Perfect Text Flow",
//             description:
//                 "Professional formatting for all ebook platforms. Ensure your book looks perfect on every device and reader.",
//             features: [
//                 "EPUB and MOBI formats",
//                 "Kindle optimization",
//                 "Interactive table of contents",
//                 "Image optimization",
//             ],
//             color: "from-[#EFB11D] to-[#E43D12]",
//         },
//         {
//             icon: Rocket,
//             title: "Publishing",
//             tagline: "Launch Your Book",
//             description:
//                 "End-to-end publishing services. We handle everything from ISBN registration to distribution across major platforms.",
//             features: [
//                 "ISBN registration",
//                 "Platform distribution",
//                 "Metadata optimization",
//                 "Publication guidance",
//             ],
//             color: "from-[#E43D12] to-[#FFA2B6]",
//         },
//         {
//             icon: TrendingUp,
//             title: "Marketing",
//             tagline: "Reach Your Readers",
//             description:
//                 "Strategic marketing services to help your book reach its target audience and maximize sales potential.",
//             features: [
//                 "Launch strategy",
//                 "Social media marketing",
//                 "Book promotion campaigns",
//                 "Reader engagement",
//             ],
//             color: "from-[#D6536D] to-[#EFB11D]",
//         },
//     ];

//     const packages = [
//         {
//             name: "Starter",
//             price: "$299",
//             description: "Perfect for first-time authors",
//             features: [
//                 "Basic interior design",
//                 "Simple cover design",
//                 "1 revision round",
//                 "EPUB format",
//             ],
//         },
//         {
//             name: "Professional",
//             price: "$599",
//             description: "Most popular choice",
//             features: [
//                 "Premium interior design",
//                 "Custom cover design",
//                 "3 revision rounds",
//                 "All digital formats",
//                 "Basic marketing package",
//             ],
//             popular: true,
//         },
//         {
//             name: "Premium",
//             price: "$999",
//             description: "For serious authors",
//             features: [
//                 "Luxury interior design",
//                 "Bespoke cover design",
//                 "Unlimited revisions",
//                 "All formats (print + digital)",
//                 "Full editing service",
//                 "Complete marketing package",
//             ],
//         },
//     ];

//     return (
//         <div className="min-h-screen">
//             {/* Hero Section */}
//             <section className="relative py-32 bg-gradient-to-br from-[#EBE9E1] via-white to-[#FFA2B6]/20 overflow-hidden">
//                 <motion.div
//                     className="absolute top-20 right-10 w-72 h-72 bg-[#E43D12]/20 rounded-full blur-3xl"
//                     animate={{ scale: [1, 1.2, 1] }}
//                     transition={{ duration: 8, repeat: Infinity }}
//                 />
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         className="text-center max-w-4xl mx-auto"
//                     >
//                         <h1 className="text-5xl md:text-7xl font-bold mb-6">
//                             Our <span className="gradient-text">Services</span>
//                         </h1>
//                         <p className="text-xl text-gray-600 leading-relaxed">
//                             Comprehensive ebook publishing solutions tailored to your needs.
//                             From design to distribution, we've got you covered.
//                         </p>
//                     </motion.div>
//                 </div>
//             </section>

//             {/* Services Grid */}
//             <section className="py-24 bg-white">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//                         {services.map((service, index) => (
//                             <motion.div
//                                 key={index}
//                                 initial={{ opacity: 0, y: 30 }}
//                                 whileInView={{ opacity: 1, y: 0 }}
//                                 viewport={{ once: true }}
//                                 transition={{ delay: index * 0.1 }}
//                             >
//                                 <Card className="h-full hover:shadow-2xl transition-all duration-300 border-none group">
//                                     <CardContent className="p-8">
//                                         <div
//                                             className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
//                                         >
//                                             {React.createElement(service.icon, { className: "w-8 h-8 text-white" })}
//                                         </div>
//                                         <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
//                                         <p className="text-[#D6536D] font-medium mb-4">{service.tagline}</p>
//                                         <p className="text-gray-600 mb-6">{service.description}</p>
//                                         <ul className="space-y-3">
//                                             {service.features.map((feature, idx) => (
//                                                 <li key={idx} className="flex items-start gap-2">
//                                                     <CheckCircle className="w-5 h-5 text-[#E43D12] flex-shrink-0 mt-0.5" />
//                                                     <span className="text-gray-700">{feature}</span>
//                                                 </li>
//                                             ))}
//                                         </ul>
//                                     </CardContent>
//                                 </Card>
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Process Section */}
//             <section className="py-24 bg-gradient-to-b from-white to-[#EBE9E1]">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="text-center mb-16"
//                     >
//                         <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h2>
//                         <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//                             Simple steps from manuscript to published book
//                         </p>
//                     </motion.div>

//                     <div className="max-w-4xl mx-auto">
//                         {[
//                             {
//                                 step: "1",
//                                 title: "Consultation",
//                                 desc: "Share your vision, goals, and manuscript with us",
//                             },
//                             {
//                                 step: "2",
//                                 title: "Design & Development",
//                                 desc: "Our team creates beautiful designs tailored to your content",
//                             },
//                             {
//                                 step: "3",
//                                 title: "Review & Refine",
//                                 desc: "You review and we refine until it's perfect",
//                             },
//                             {
//                                 step: "4",
//                                 title: "Finalization",
//                                 desc: "Final approval and file preparation",
//                             },
//                             {
//                                 step: "5",
//                                 title: "Publication",
//                                 desc: "Launch your book to the world",
//                             },
//                         ].map((item, index) => (
//                             <motion.div
//                                 key={index}
//                                 initial={{ opacity: 0, x: -30 }}
//                                 whileInView={{ opacity: 1, x: 0 }}
//                                 viewport={{ once: true }}
//                                 transition={{ delay: index * 0.1 }}
//                                 className="flex gap-6 mb-8 last:mb-0"
//                             >
//                                 <div className="flex-shrink-0">
//                                     <div className="w-16 h-16 bg-gradient-to-br from-[#E43D12] to-[#D6536D] rounded-full flex items-center justify-center text-white text-2xl font-bold">
//                                         {item.step}
//                                     </div>
//                                 </div>
//                                 <div className="flex-1 pt-3">
//                                     <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
//                                     <p className="text-gray-600 text-lg">{item.desc}</p>
//                                 </div>
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Pricing Packages */}
//             <section className="py-24 bg-white">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="text-center mb-16"
//                     >
//                         <h2 className="text-4xl md:text-5xl font-bold mb-4">Pricing Packages</h2>
//                         <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//                             Flexible packages to suit every author's needs and budget
//                         </p>
//                     </motion.div>

//                     <div className="grid md:grid-cols-3 gap-8">
//                         {packages.map((pkg, index) => (
//                             <motion.div
//                                 key={index}
//                                 initial={{ opacity: 0, y: 30 }}
//                                 whileInView={{ opacity: 1, y: 0 }}
//                                 viewport={{ once: true }}
//                                 transition={{ delay: index * 0.1 }}
//                             >
//                                 <Card
//                                     className={`h-full hover:shadow-2xl transition-all duration-300 border-2 ${pkg.popular
//                                         ? "border-[#E43D12] shadow-xl scale-105"
//                                         : "border-transparent"
//                                         }`}
//                                 >
//                                     {pkg.popular && (
//                                         <div className="bg-gradient-to-r from-[#E43D12] to-[#D6536D] text-white text-center py-2 font-semibold">
//                                             Most Popular
//                                         </div>
//                                     )}
//                                     <CardContent className="p-8">
//                                         <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
//                                         <p className="text-gray-600 mb-6">{pkg.description}</p>
//                                         <div className="mb-6">
//                                             <span className="text-5xl font-bold gradient-text">{pkg.price}</span>
//                                         </div>
//                                         <ul className="space-y-3 mb-8">
//                                             {pkg.features.map((feature, idx) => (
//                                                 <li key={idx} className="flex items-start gap-2">
//                                                     <CheckCircle className="w-5 h-5 text-[#E43D12] flex-shrink-0 mt-0.5" />
//                                                     <span className="text-gray-700">{feature}</span>
//                                                 </li>
//                                             ))}
//                                         </ul>
//                                         <Link to={createPageUrl("Contact")}>
//                                             <Button
//                                                 className={`w-full py-6 text-lg ${pkg.popular
//                                                     ? "bg-gradient-to-r from-[#E43D12] to-[#D6536D]"
//                                                     : "bg-gray-900 hover:bg-gray-800"
//                                                     }`}
//                                             >
//                                                 Choose Plan
//                                                 <ArrowRight className="w-5 h-5 ml-2" />
//                                             </Button>
//                                         </Link>
//                                     </CardContent>
//                                 </Card>
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* CTA Section */}
//             <section className="py-24 bg-gradient-to-r from-[#E43D12] via-[#D6536D] to-[#FFA2B6] text-white relative overflow-hidden">
//                 <motion.div
//                     className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
//                     animate={{ scale: [1, 1.2, 1] }}
//                     transition={{ duration: 10, repeat: Infinity }}
//                 />
//                 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
//                     <motion.h2
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="text-4xl md:text-5xl font-bold mb-6"
//                     >
//                         Ready to Get Started?
//                     </motion.h2>
//                     <motion.p
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.2 }}
//                         className="text-xl mb-8 opacity-90"
//                     >
//                         Contact us today for a free consultation and quote
//                     </motion.p>
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.4 }}
//                     >
//                         <Link to={createPageUrl("Contact")}>
//                             <Button className="px-8 py-6 text-lg bg-white text-[#E43D12] hover:bg-gray-100">
//                                 Get Free Quote
//                                 <ArrowRight className="w-5 h-5 ml-2" />
//                             </Button>
//                         </Link>
//                     </motion.div>
//                 </div>
//             </section>
//         </div>
//     );
// }