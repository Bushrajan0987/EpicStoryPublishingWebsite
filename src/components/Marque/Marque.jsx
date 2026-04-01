import { COLORS } from "../../utils/colors";
import { Heading } from "../Common/Heading";

export default function PublishingPlatformsMarquee() {
  const publishingPlatforms = [
    {
      name: "Amazon KDP",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 20 L50 50 L70 35 Z" fill={COLORS.primary} />
          <path d="M20 60 Q50 55 80 60" stroke={COLORS.primary} strokeWidth="4" fill="none" />
          <circle cx="85" cy="58" r="2" fill={COLORS.primary} />
        </svg>
      )
    },
    {
      name: "IngramSpark",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="20" fill={COLORS.primary} opacity="0.1" />
          <circle cx="50" cy="50" r="12" fill={COLORS.primary} />
          <path d="M50 30 L60 50 L50 70 L40 50 Z" fill="white" opacity="0.8" />
        </svg>
      )
    },
    {
      name: "Draft2Digital",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="35" y="30" width="30" height="40" fill={COLORS.primary} rx="3" />
          <line x1="42" y1="40" x2="58" y2="40" stroke="white" strokeWidth="2" />
          <line x1="42" y1="50" x2="58" y2="50" stroke="white" strokeWidth="2" />
          <line x1="42" y1="60" x2="52" y2="60" stroke="white" strokeWidth="2" />
        </svg>
      )
    },
    {
      name: "Lulu",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="40" cy="45" r="15" fill={COLORS.primary} opacity="0.6" />
          <circle cx="60" cy="45" r="15" fill={COLORS.primary} opacity="0.8" />
          <path d="M30 55 Q50 70 70 55" stroke={COLORS.primary} strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      )
    },
    {
      name: "BookBaby",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M30 40 L30 60 L45 60 Q52 60 52 52 Q52 44 45 44 L30 44 M45 44 Q52 44 52 36 Q52 28 45 28 L30 28 L30 44" fill={COLORS.primary} stroke={COLORS.primary} strokeWidth="2" />
          <circle cx="70" cy="45" r="8" fill={COLORS.primary} opacity="0.4" />
        </svg>
      )
    },
    {
      name: "Kobo Writing Life",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="30" y="30" width="40" height="40" fill={COLORS.secondary} rx="8" />
          <path d="M45 40 L55 50 L45 60 M55 40 L65 50 L55 60" stroke={COLORS.primary} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      name: "Apple Books",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="25" fill={COLORS.primary} />
          <path d="M40 35 L45 50 L35 50 Z M50 35 Q50 45 60 50 L45 50" fill="white" />
          <rect x="38" y="55" width="24" height="3" fill="white" rx="1.5" />
        </svg>
      )
    },
    {
      name: "Barnes & Noble Press",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="30" y="25" width="40" height="50" fill={COLORS.primary} rx="3" />
          <text x="50" y="55" fontSize="24" fill="white" textAnchor="middle" fontWeight="bold">B&amp;N</text>
        </svg>
      )
    },
    {
      name: "Reedsy",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M35 40 L50 30 L65 40 L65 60 L50 70 L35 60 Z" fill={COLORS.primary} opacity="0.8" />
          <circle cx="50" cy="50" r="8" fill="white" />
          <path d="M45 48 L48 51 L55 44" stroke={COLORS.primary} strokeWidth="2" fill="none" />
        </svg>
      )
    },
    {
      name: "Notion Press",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="35" y="30" width="30" height="40" fill="white" stroke={COLORS.primary} strokeWidth="2" rx="2" />
          <rect x="40" y="35" width="20" height="3" fill={COLORS.primary} />
          <rect x="40" y="42" width="20" height="3" fill={COLORS.primary} />
          <rect x="40" y="49" width="15" height="3" fill={COLORS.primary} />
        </svg>
      )
    },
    {
      name: "Partridge Publishing",
      icon: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M30 60 Q40 30 50 50 Q60 30 70 60" fill={COLORS.primary} stroke={COLORS.secondary} strokeWidth="2" />
          <circle cx="45" cy="45" r="3" fill={COLORS.secondary} />
          <circle cx="55" cy="45" r="3" fill={COLORS.secondary} />
        </svg>
      )
    }
  ];

  // Duplicate for seamless loop
  const duplicatedPlatforms = [...publishingPlatforms, ...publishingPlatforms];

  return (
    <section className="py-16 bg-white relative overflow-hidden border-b border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block px-5 py-2 mb-6 text-xs font-bold tracking-widest text-white uppercase rounded-full" style={{ backgroundColor: COLORS.secondary }}>
            PUBLISHING PARTNERS
          </span>
          <Heading
            level="h2"
            text="Trusted"
            highlight="Platforms"
            subtext="We work with leading publishing platforms worldwide"
            align="center"
          />
        </div>

        <div className="relative mt-5">
          <div className="overflow-hidden">
            <style>{`
              @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .marquee-content {
                animation: marquee 30s linear infinite;
              }
              .marquee-content:hover {
                animation-play-state: paused;
              }
            `}</style>

            <div className="flex marquee-content items-center gap-16">
              {duplicatedPlatforms.map((platform, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center gap-4 transition-all duration-300 opacity-60 hover:opacity-100 hover:scale-105"
                >
                  <div className="w-14 h-14">
                    {platform.icon}
                  </div>
                  <span className="text-gray-900 font-bold text-xl whitespace-nowrap">
                    {platform.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}