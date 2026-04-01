import React from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram } from "lucide-react";
import { Heading } from "../../components/Common/Heading";
import Person1 from "../../assets/person-1.jpg";
import Person2 from "../../assets/person-2.jpg";
import Person3 from "../../assets/person-3.jpg";


const TEAM = [
  {
    name: "Alex Grinfield",
    role: "programming guru",
    img: Person1,
    y: "-lg:translate-y-12"
  },
  {
    name: "Ann Richmond",
    role: "creative leader",
    img: Person2,
    y: "lg:translate-y-0"
  },
  {
    name: "Jeffrey Brown",
    role: "manager",
    img: Person3,
    y: "lg:translate-y-12"
  }
];

export default function ExpertTeam() {
  return (
    <section className="pt-16 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Component */}
        <div className="text-center mb-18">
          <Heading
            level="h2"
            text="OUR"
            highlight="EXPERT TEAM"
            highlightClassName="text-[#E43D14]"
            subtext="Meet the minds behind the masterpieces. A collective of industry veterans dedicated to your success."
          />
        </div>
      </div>
      <div className="relative">
        {/* Horizontal Orange Bar */}
        <div className="absolute top-1/2 left-0 w-full h-24 bg-[#E43D14] -translate-y-1/2 z-0 hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 items-center relative z-10">
            {TEAM.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex flex-col items-center lg:items-start ${member.y}`}
              >
                {/* Image Section */}
                <div className="w-full aspect-[4/5] bg-gray-100 overflow-hidden mb-6 shadow-2xl">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                {/* Content Section */}
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl font-black text-gray-900 mb-1 uppercase tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 mb-4 capitalize">
                    {member.role}
                  </p>

                  {/* Social Icons */}
                  <div className="flex gap-4 justify-center lg:justify-start">
                    <a href="#" className="text-[#E43D14] hover:text-gray-900 transition-colors">
                      <Facebook size={18} />
                    </a>
                    <a href="#" className="text-[#E43D14] hover:text-gray-900 transition-colors">
                      <Twitter size={18} />
                    </a>
                    <a href="#" className="text-[#E43D14] hover:text-gray-900 transition-colors">
                      <Instagram size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section >
  );
}
