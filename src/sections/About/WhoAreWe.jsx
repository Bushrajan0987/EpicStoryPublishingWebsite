import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils/index";
import { Heading } from "../../components/Common/Heading";
import { Button } from "../../components/Button/Button";
import { COLORS } from "../../utils/colors";
import WhoAreWeImg from "../../assets/about.png";

export default function WhoAreWe({
  headingText = "WHO",
  headingHighlight = "ARE WE?",
  headingHighlightClass = "text-[#E43D14]",
  imageSrc = WhoAreWeImg,
  children,
}) {
  const description = [
    "The idea of Epic Story Publishing started with a small group of passionate writers and designers who bonded over their love for storytelling. What began as helping friends with manuscripts soon turned into a professional network of industry experts dedicated to creative excellence.",
    "Today, we are a global network helping authors bring their visions to life across every genre. With over 30 specialized services and a commitment to affordable, high-quality publishing, we provide the support you need to turn your story into a masterpiece."
  ];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="relative z-10">
            <Heading
              level="h2"
              text={headingText}
              highlight={headingHighlight}
              highlightClassName={headingHighlightClass}
              className="mb-10"
            />

            {children ? (
              children
            ) : (
              <>
                <div className="space-y-6 mb-12">
                  {description.map((para, index) => (
                    <p key={index} className="text-gray-600 text-lg leading-relaxed font-medium">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link to={createPageUrl("Contact")}>
                    <Button
                      className="px-10 py-7 rounded-2xl text-[13px] font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all"
                      style={{ backgroundColor: COLORS.primary }}
                    >
                      Request Free Consultation
                    </Button>
                  </Link>
                  <Link to={createPageUrl("Contact")}>
                    <Button
                      variant="outline"
                      className="px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg border-2 hover:text-white transition-all duration-300 font-bold"
                      style={{ borderColor: COLORS.primary, color: COLORS.primary }}
                    >
                      Let's Get Started
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Image Content */}
          <div className="relative">
            <img
              src={imageSrc}
              alt="Section Illustration"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
