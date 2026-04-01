import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils/index";
import {
  Layout as LayoutIcon,
  CheckCircle,
  ArrowRight,
  BookOpen,
  Palette,
  Type,
  Grid,
  Layers,
  FileText,
} from "lucide-react";
import { Button } from "../components/Button/Button";
import { Card, CardContent } from "../components/Card/Card";
import { COLORS } from "../utils/colors";
import useSEO from "../hooks/useSEO";

export default function BookDesign() {
  useSEO({
    title: "Professional Book Design & Interior Layout Services",
    description: "Transform your manuscript into a beautifully designed book. We offer professional interior layouts, typography, and visual elements for print and digital publishing.",
    keywords: "book design, interior layout, book typography, professional book designer, multi-format publishing",
    canonical: "/BookDesign"
  });
  const features = [
    {
      icon: Type,
      title: "Typography Mastery",
      description: "Perfect font selection and spacing for optimal readability",
    },
    {
      icon: Grid,
      title: "Layout Design",
      description: "Professional chapter layouts and page composition",
    },
    {
      icon: Layers,
      title: "Multi-Format",
      description: "Optimized for both print and digital publishing",
    },
    {
      icon: Palette,
      title: "Visual Elements",
      description: "Custom graphics, illustrations, and decorative elements",
    },
  ];

  const process = [
    { step: "01", title: "Content Analysis", desc: "We study your manuscript structure" },
    { step: "02", title: "Style Selection", desc: "Choose typography and layout style" },
    { step: "03", title: "Design Creation", desc: "Professional interior design" },
    { step: "04", title: "Revisions", desc: "Refine until perfect" },
    { step: "05", title: "Final Delivery", desc: "Print & digital ready files" },
  ];

  const packages = [
    {
      name: "Essential",
      price: "$299",
      features: [
        "Basic interior layout",
        "Standard typography",
        "1 revision round",
        "EPUB format",
        "7-day delivery",
      ],
    },
    {
      name: "Professional",
      price: "$599",
      popular: true,
      features: [
        "Premium interior design",
        "Custom typography",
        "3 revision rounds",
        "All digital formats",
        "Print-ready PDF",
        "5-day delivery",
      ],
    },
    {
      name: "Premium",
      price: "$999",
      features: [
        "Luxury interior design",
        "Bespoke typography",
        "Unlimited revisions",
        "All formats",
        "Custom illustrations",
        "3-day delivery",
        "Dedicated designer",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 bg-[#F9FAFB] overflow-hidden" style={{ borderBottom: `1px solid ${COLORS.primary}1A` }}>
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-5"
          style={{ backgroundColor: COLORS.primary }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-xl mb-8"
              >
                <LayoutIcon className="w-5 h-5" style={{ color: COLORS.primary }} />
                <span className="text-sm font-bold text-gray-800">PROFESSIONAL SERVICE</span>
              </motion.div>

              <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none">
                Book
                <span className="block gradient-text">Design</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Transform your manuscript into a beautifully designed book with professional interior layouts,
                perfect typography, and stunning visual elements that engage readers.
              </p>

              <div className="flex gap-4">
                <Link to={createPageUrl("Contact")}>
                  <Button className="px-8 py-6 text-lg">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button variant="outline" className="px-8 py-6 text-lg" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>
                  View Portfolio
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -20, 0], rotateY: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="aspect-[3/4] rounded-3xl shadow-2xl flex items-center justify-center"
                style={{ backgroundColor: COLORS.primary }}
              >
                <BookOpen className="w-48 h-48 text-white" />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-50 blur-2xl"
                style={{ backgroundColor: COLORS.secondary }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-black mb-4">What's Included</h2>
            <p className="text-xl text-gray-600">Comprehensive book design services</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-none">
                  <CardContent className="p-8 text-center">
                    <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                        style={{ backgroundColor: COLORS.primary }}
                    >
                      {React.createElement(feature.icon, { className: "w-8 h-8 text-white" })}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gradient-to-b from-white to-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-black mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">From manuscript to masterpiece</p>
          </motion.div>

          <div className="space-y-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-6"
              >
                <div
                    className="flex-shrink-0 w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl"
                    style={{ backgroundColor: COLORS.primary }}
                >
                  {item.step}
                </div>
                <Card className="flex-1 hover:shadow-xl transition-all duration-300 border-none">
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-black mb-4">Pricing Packages</h2>
            <p className="text-xl text-gray-600">Choose the perfect plan for your book</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full hover:shadow-2xl transition-all duration-300 border-2 ${pkg.popular ? "scale-105" : "border-transparent"
                  }`} style={pkg.popular ? { borderColor: COLORS.primary } : {}}>
                  {pkg.popular && (
                    <div
                        className="text-white text-center py-2 font-bold"
                        style={{ backgroundColor: COLORS.primary }}
                    >
                      Most Popular
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-4">{pkg.name}</h3>
                    <div className="mb-6">
                      <span className="text-5xl font-black gradient-text">{pkg.price}</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5" style={{ color: COLORS.primary }} />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to={createPageUrl("Contact")}>
                      <Button 
                        className="w-full py-6"
                        style={pkg.popular ? { backgroundColor: COLORS.primary } : { backgroundColor: '#111827' }}
                      >
                        Choose Plan
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-white" style={{ backgroundColor: COLORS.primary }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-black mb-6">Ready to Design Your Book?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's create a stunning interior that your readers will love
          </p>
          <Link to={createPageUrl("Contact")}>
            <Button 
                className="px-12 py-7 text-xl bg-white hover:bg-gray-100"
                style={{ color: COLORS.primary }}
            >
              Start Your Project
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}