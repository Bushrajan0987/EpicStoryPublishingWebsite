import React, { useState, useEffect } from 'react';
import { COLORS } from "../../utils/colors";
import { ChevronUp } from 'lucide-react';

export default function ScrollToTopBtn() {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const toggleVisibility = () => {
            const scrolled = window.pageYOffset;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (scrolled / windowHeight) * 100;

            setScrollProgress(progress);

            if (scrolled > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            <style>{`
                .scroll-to-top-wrapper {
                    position: fixed;
                    bottom: 2rem;
                    right: 2rem;
                    z-index: 1000;
                }

                .scroll-to-top-btn {
                    position: relative;
                    width: 60px;
                    height: 60px;
                    cursor: pointer;
                    background: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 8px 30px ${COLORS.primary}40; /* 25% opacity */
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    animation: slideInUp 0.5s ease-out;
                }

                .scroll-to-top-btn::before {
                    content: '';
                    position: absolute;
                    inset: -3px;
                    background: ${COLORS.primary};
                    border-radius: 50%;
                    z-index: -1;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .scroll-to-top-btn:hover::before {
                    opacity: 1;
                }

                .scroll-to-top-btn:hover {
                    transform: translateY(-8px) scale(1.05);
                    box-shadow: 0 15px 40px ${COLORS.primary}59; /* 35% opacity */
                }

                .scroll-to-top-btn:active {
                    transform: translateY(-5px) scale(1);
                }

                /* Progress Ring */
                .progress-ring {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    transform: rotate(-90deg);
                }

                .progress-ring-circle {
                    stroke: url(#scrollGradient);
                    stroke-width: 3;
                    fill: transparent;
                    stroke-linecap: round;
                    transition: stroke-dashoffset 0.1s linear;
                }

                /* Icon Styles */
                .scroll-icon {
                    background: ${COLORS.primary};
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    transition: transform 0.3s ease;
                }

                .scroll-to-top-btn:hover .scroll-icon {
                    animation: arrowPulse 0.6s ease-in-out;
                }

                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px) scale(0.8);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes arrowPulse {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    25% {
                        transform: translateY(-8px);
                    }
                    50% {
                        transform: translateY(-4px);
                    }
                    75% {
                        transform: translateY(-6px);
                    }
                }

                /* Ripple Effect on Click */
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: ${COLORS.primary}4D; /* 30% opacity */
                    transform: scale(0);
                    animation: rippleEffect 0.6s ease-out;
                    pointer-events: none;
                }

                @keyframes rippleEffect {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }

                /* Tooltip */
                .scroll-tooltip {
                    position: absolute;
                    right: 75px;
                    top: 50%;
                    transform: translateY(-50%) translateX(10px);
                    background: ${COLORS.primary};
                    color: white;
                    padding: 8px 16px;
                    border-radius: 8px;
                    font-size: 14px;
                    font-weight: 600;
                    white-space: nowrap;
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px ${COLORS.primary}4D; /* 30% opacity */
                }

                .scroll-tooltip::after {
                    content: '';
                    position: absolute;
                    right: -6px;
                    top: 50%;
                    transform: translateY(-50%);
                    border-left: 6px solid ${COLORS.primary};
                    border-top: 6px solid transparent;
                    border-bottom: 6px solid transparent;
                }

                .scroll-to-top-wrapper:hover .scroll-tooltip {
                    opacity: 1;
                    visibility: visible;
                    transform: translateY(-50%) translateX(0);
                }

                /* Mobile Responsive */
                @media (max-width: 768px) {
                    .scroll-to-top-wrapper {
                        bottom: 1.5rem;
                        right: 1.5rem;
                    }

                    .scroll-to-top-btn {
                        width: 50px;
                        height: 50px;
                    }

                    .scroll-tooltip {
                        display: none;
                    }
                }
            `}</style>

            {isVisible && (
                <div className="scroll-to-top-wrapper">
                    <div className="scroll-tooltip">Back to Top</div>
                    <button
                        onClick={(e) => {
                            scrollToTop();
                            // Create ripple effect
                            const ripple = document.createElement('span');
                            ripple.classList.add('ripple');
                            ripple.style.width = ripple.style.height = '60px';
                            ripple.style.left = ripple.style.top = '0';
                            e.currentTarget.appendChild(ripple);
                            setTimeout(() => ripple.remove(), 600);
                        }}
                        className="scroll-to-top-btn"
                        aria-label="Scroll to top"
                    >
                        {/* Progress Ring */}
                        <svg className="progress-ring" width="60" height="60">
                            <defs>
                                <linearGradient id="scrollGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor={COLORS.primary} />
                                    <stop offset="100%" stopColor={COLORS.primary} />
                                </linearGradient>
                            </defs>
                            <circle
                                className="progress-ring-circle"
                                cx="30"
                                cy="30"
                                r="26"
                                strokeDasharray={`${2 * Math.PI * 26}`}
                                strokeDashoffset={`${2 * Math.PI * 26 * (1 - scrollProgress / 100)}`}
                            />
                        </svg>

                        {/* Icon */}
                        <ChevronUp className="scroll-icon w-7 h-7" strokeWidth={2.5} />
                    </button>
                </div>
            )}
        </>
    );
}