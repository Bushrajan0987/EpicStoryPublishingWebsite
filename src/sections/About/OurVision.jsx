import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils/index";
import { Heading } from "../../components/Common/Heading";
import { Button } from "../../components/Button/Button";
import { COLORS } from "../../utils/colors";
import OurVisionImg from "../../assets/vision.jpg";

export default function OurVision() {
  const description = [
    "At Epic Story, our vision is to empower every voice through innovative publishing, ensuring that every story has the chance to resonate globally with professional excellence and artistic integrity.",
    "We aspire to be the catalyst for creative growth, helping authors transform their manuscripts into award-winning masterpieces that leave a lasting impact on the world of literature."
  ];

  return (
    <section className="pt-16 md:pt-0 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src={OurVisionImg}
              alt="Our Vision Illustration"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Text Content (Right on Desktop) */}
          <div className="relative z-10 order-1 lg:order-2">
            <Heading
              level="h2"
              text="OUR"
              highlight="VISION"
              highlightClassName="text-[#E43D14]"
              className="mb-10"
            />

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
                  Join Our Journey
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
