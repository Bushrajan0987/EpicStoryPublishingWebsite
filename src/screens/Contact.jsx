import React, { useState } from "react";
import { COLORS } from "../utils/colors";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "../components/Button/Button";
import Header from "../components/Header/Header";
import useSEO from "../hooks/useSEO";

export default function Contact() {
    useSEO({
        title: "Contact Epic Story Publishing | Start Your Book Now",
        description: "Ready to transform your manuscript into a bestseller? Contact Epic Story Publishing today. We are here to help bring your vision to life.",
        keywords: "contact publisher, book publishing inquiry, hire book designer, author support",
        canonical: "/contact"
    });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        agreeToTerms: false
    });
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setSubmitted(true);

        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                name: "",
                email: "",
                phone: "",
                message: "",
                agreeToTerms: false
            });
        }, 5000);
    };

    return (
        <div className="min-h-screen overflow-hidden bg-white">
            <style>{`
                .gradient-text {
                    background: ${COLORS.primary};
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .form-card {
                    background: white;
                    border-radius: 24px;
                    padding: 60px 50px;
                   box-shadow: rgba(0, 0, 0, 0.25) 0px 25px 50px -12px;
                }

                .input-wrapper {
                    margin-bottom: 32px;
                }

                .input-label {
                    display: block;
                    font-size: 13px;
                    font-weight: 600;
                    color: #1f2937;
                    margin-bottom: 8px;
                }

                .input-field {
                    width: 100%;
                    padding: 0 0 12px 0;
                    border: none;
                    border-bottom: 2px solid #e5e7eb;
                    background: transparent;
                    font-size: 16px;
                    outline: none;
                    color: #1a202c;
                    transition: all 0.3s ease;
                }

                .input-field::placeholder {
                    color: #9ca3af;
                }

                .input-field:focus {
                    border-bottom-color: ${COLORS.primary};
                }

                .textarea-field {
                    width: 100%;
                    padding: 0 0 12px 0;
                    border: none;
                    border-bottom: 2px solid #e5e7eb;
                    background: transparent;
                    font-size: 16px;
                    outline: none;
                    resize: none;
                    min-height: 80px;
                    font-family: inherit;
                    color: #1a202c;
                }

                .textarea-field::placeholder {
                    color: #9ca3af;
                }

                .textarea-field:focus {
                    border-bottom-color: ${COLORS.primary};
                }

                .checkbox-wrapper {
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    margin: 30px 0;
                }

                .checkbox-input {
                    width: 20px;
                    height: 20px;
                    border: 2px solid #d1d5db;
                    border-radius: 4px;
                    cursor: pointer;
                    flex-shrink: 0;
                    margin-top: 2px;
                    appearance: none;
                    position: relative;
                    transition: all 0.2s ease;
                }

                .checkbox-input:checked {
                    background: ${COLORS.primary};
                    border-color: ${COLORS.primary};
                }

                .checkbox-input:checked::after {
                    content: '';
                    position: absolute;
                    left: 6px;
                    top: 2px;
                    width: 5px;
                    height: 10px;
                    border: solid white;
                    border-width: 0 2px 2px 0;
                    transform: rotate(45deg);
                }

                .checkbox-label {
                    font-size: 13px;
                    color: #6b7280;
                    line-height: 1.5;
                }

                .checkbox-label a {
                    color: ${COLORS.primary};
                    text-decoration: underline;
                }

                .disclaimer-text {
                    font-size: 11px;
                    color: #6b7280;
                    line-height: 1.6;
                    margin-top: 24px;
                }

                .floating-circles {
                    position: absolute;
                    width: 120px;
                    height: 120px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, rgba(228, 61, 18, 0.1), rgba(214, 83, 109, 0.1));
                }

                .circle-1 {
                    top: 10%;
                    left: 5%;
                    width: 80px;
                    height: 80px;
                }

                .circle-2 {
                    top: 15%;
                    left: 15%;
                    width: 40px;
                    height: 40px;
                    background: rgba(228, 61, 18, 0.2);
                }

                /* Success Animation */
                .success-container {
                    animation: fadeInScale 0.6s ease-out;
                }

                @keyframes fadeInScale {
                    0% {
                        opacity: 0;
                        transform: scale(0.8);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                .check-icon {
                    animation: checkPop 0.6s ease-out;
                }

                @keyframes checkPop {
                    0% {
                        transform: scale(0);
                        opacity: 0;
                    }
                    50% {
                        transform: scale(1.2);
                    }
                    100% {
                        transform: scale(1);
                        opacity: 1;
                    }
                }

                /* Confetti Animation */
                .confetti {
                    position: absolute;
                    width: 10px;
                    height: 10px;
                    background: ${COLORS.primary};
                    animation: confettiFall 3s ease-out forwards;
                }

                @keyframes confettiFall {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(500px) rotate(720deg);
                        opacity: 0;
                    }
                }

                .confetti:nth-child(2n) {
                    background: ${COLORS.secondary};
                }

                .confetti:nth-child(3n) {
                    background: ${COLORS.primary};
                }

                .confetti:nth-child(4n) {
                    background: ${COLORS.secondary};
                }

                @media (max-width: 1024px) {
                    .form-card {
                        padding: 40px 30px;
                    }
                }
            `}</style>

            <Header
                topLine={"Let's Start Your Publishing Journey"}
                first_text={"Get In"}
                second_text={"Touch"}
                desc={`Ready to transform your manuscript into a bestseller?
                        We're here to help bring your vision to life.`}
            />

            <section className="py-20 sm:py-32 bg-[#F9FAFB] relative overflow-hidden">
                <div className="floating-circles circle-1" />
                <div className="floating-circles circle-2" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Side - Heading */}
                        <div className="relative z-10">
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-8">
                                Let's Bring Your{" "}
                                <span className="gradient-text">Story</span>{" "}
                                to Life Together
                            </h1>
                            <p className="text-xl text-gray-600 mb-6">
                                Have a manuscript ready to transform into a masterpiece? We're here to help every step of the way.
                            </p>
                            <p className="text-lg text-gray-700">
                                Reach out via the form or email us directly at{" "}
                                <a href="mailto:hello@epicstory.com" className="gradient-text font-semibold hover:underline">
                                    hello@epicstory.com
                                </a>
                            </p>
                        </div>

                        {/* Right Side - Contact Form */}
                        <div className="relative z-10">
                            <div className="form-card">
                                {submitted ? (
                                    <div className="text-center py-12 success-container relative">
                                        {/* Confetti */}
                                        {[...Array(20)].map((_, i) => (
                                            <div
                                                key={i}
                                                className="confetti"
                                                style={{
                                                    left: `${Math.random() * 100}%`,
                                                    top: `-20px`,
                                                    animationDelay: `${Math.random() * 0.5}s`,
                                                    animationDuration: `${2 + Math.random() * 2}s`
                                                }}
                                            />
                                        ))}
                                        
                                        <div className="check-icon inline-block mb-6">
                                            <div 
                                                className="w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-xl"
                                                style={{ backgroundColor: COLORS.primary }}
                                            >
                                                <CheckCircle className="w-16 h-16 text-white" strokeWidth={3} />
                                            </div>
                                        </div>
                                        <h3 className="text-4xl font-black mb-4 text-gray-900">Thank You!</h3>
                                        <p className="text-lg text-gray-600 mb-3">
                                            We've received your message successfully
                                        </p>
                                        <p className="text-base text-gray-500">
                                            We'll get back to you within 24 hours
                                        </p>
                                    </div>
                                ) : (
                                    <div>
                                        <div className="input-wrapper">
                                            <label className="input-label">Full Name*</label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="John Doe"
                                                className="input-field"
                                            />
                                        </div>

                                        <div className="input-wrapper">
                                            <label className="input-label">Email Address*</label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="John.Doe@Gmail.Com"
                                                className="input-field"
                                            />
                                        </div>

                                        <div className="input-wrapper">
                                            <label className="input-label">Message*</label>
                                            <textarea
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                placeholder="Write About Your Project"
                                                className="textarea-field"
                                            />
                                        </div>

                                        <div className="checkbox-wrapper">
                                            <input
                                                type="checkbox"
                                                checked={formData.agreeToTerms}
                                                onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                                                className="checkbox-input"
                                            />
                                            <label className="checkbox-label">
                                                I agree to the <a href="#">Privacy Policy</a> and <a href="#">Terms & Conditions</a>.
                                            </label>
                                        </div>

                                        <Button onClick={handleSubmit} size="lg" disabled={isSubmitting}>
                                            {isSubmitting ? "SUBMITTING..." : "SUBMIT"}
                                        </Button>

                                        <p className="disclaimer-text">
                                            By providing a telephone number and submitting this form you are consenting to be contacted by SMS text message. Message & data rates may apply. Message frequency may vary. Reply Help for more information. You can reply STOP to opt-out of further messaging.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}