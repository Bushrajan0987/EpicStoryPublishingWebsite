import { Heading } from "../../components/Common/Heading";
import ProcessImage from "../../assets/process.jpg";
export default function AboutProcess() {
  return (
    <section className="py-16 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Heading
            level="h2"
            text="OUR"
            highlight="PROCESS"
            highlightClassName="text-[#E43D14]"
            subtext="A professional, end-to-end journey meticulously crafted for your success."
          />
        </div>
        <div className="relative">
          <img src={ProcessImage} alt="Process" className="w-full" />
        </div>

      </div>
    </section>
  );
}
