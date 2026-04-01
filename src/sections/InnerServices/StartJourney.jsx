import React from 'react';
import { COLORS } from '../../utils/colors';

const StartJourney = ({ data }) => {
  if (!data) return null;

  return (
    <section className="py-16 bg-[#314660] relative overflow-hidden ">
      <div className="max-w-7xl mx-auto px-4 lg:px-10 grid grid-cols-1 lg:grid-cols-[20%_1fr_20%] items-center justify-between z-10 relative gap-10">

        {/* Left Book Image */}
        <div className="hidden lg:block w-full relative">
          <img
            src={data.leftImage || "https://www.professionalwritershelp.com/images/cta-before.webp"}
            alt="Book Reference"
            className="w-full h-[200px] object-contain transform -translate-x-4 scale-110"
          />
        </div>

        {/* Center Content */}
        <div className="text-center md:text-left space-y-4 lg:space-y-5 flex flex-col justify-center">

          <h2 className="text-2xl md:text-3xl lg:text-[38px] text-white font-medium leading-[1.1] tracking-tight">
            {data.title}
          </h2>

          <p className="text-gray-200 text-base sm:text-lg font-normal leading-relaxed">
            {data.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 sm:gap-6 pt-4">
            <button className="bg-gray-200 text-[#111827] px-8 py-3.5 rounded-md font-bold text-[15px] transition-all hover:bg-white hover:-translate-y-1 shadow-md border-0 cursor-pointer">
              {data.buttonText}
            </button>
            <a
              href={`mailto:${data.email}`}
              className="text-white font-bold text-lg lg:mt-2 transition-all hover:opacity-80 decoration-2 underline-offset-4"
            >
              {data.email}
            </a>
          </div>

        </div>

        {/* Right Stack of Books Image */}
        <div className="hidden lg:flex w-full items-center justify-center relative">
          <img
            src={data.rightImage || "https://www.professionalwritershelp.com/images/cta-img-1.webp"}
            alt="Books Stack"
            className="w-full h-[200px] object-contain transform translate-x-4 scale-110"
          />
        </div>

      </div>
    </section>
  );
};

export default StartJourney;
