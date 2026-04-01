import Header from "../components/Header/Header";
import WhoAreWe from "../sections/About/WhoAreWe";
import OurVision from "../sections/About/OurVision";
import AboutProcess from "../sections/About/AboutProcess";
import ExpertTeam from "../sections/About/ExpertTeam";
import FinalCTASection from "../sections/Home/FinalCTASection";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Header
        topLine={"ABOUT US"}
        first_text={"About"}
        second_text={"Epic Story"}
        desc={` We're a team of passionate designers, editors, and publishing experts
              dedicated to transforming manuscripts into beautifully crafted books
              that captivate readers worldwide.`}
      />
      {/* Who Are We */}
      <WhoAreWe />

      {/* Our Process */}
      <AboutProcess />

      {/* Our Vision */}
      <OurVision />

      {/* Our Expert Team */}
      <ExpertTeam />

      {/* Final CTA Section */}
      <FinalCTASection />
    </div>
  );
}