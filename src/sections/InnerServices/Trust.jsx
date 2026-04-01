import React from 'react';
import { COLORS } from '../../utils/colors';
import { MonitorDot, FileMusic, CircleDollarSign } from 'lucide-react';

// Simple mapping to support dynamic icons from JSON strings
const ICON_MAP = {
  MonitorDot: MonitorDot,
  FileMusic: FileMusic,
  CircleDollarSign: CircleDollarSign
};

const Trust = ({ data }) => {
  if (!data) return null;

  const renderDescription = () => {
    if (!data.descriptionHighlight) {
       return data.descriptionPart1 ? data.descriptionPart1 + (data.descriptionPart2 || "") : "";
    }
    return (
      <>
        {data.descriptionPart1}
        <span style={{ color: COLORS.primary }}>{data.descriptionHighlight}</span>
        {data.descriptionPart2}
      </>
    );
  };

  return (
    <section className="relative py-16 bg-[#1a1a1a]">
      {/* Background Image / Pattern Placeholder */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'
        }}
      >
        <div className="absolute inset-0 bg-[#111822]/80 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative max-w-7xl md:max-w-[100%] mx-auto z-10 px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left side empty for background image focus */}
        <div className="hidden lg:block"></div>

        {/* White Box on the right */}
        <div className="bg-white p-7 sm:p-14 lg:p-10 w-full shadow-2xl rounded-sm">

          <h2 className="text-[34px] md:text-4xl lg:text-[44px] text-[#1A1A1A] md:leading-[1.1] font-bold mb-6">
            {data.headingText} <span style={{ color: COLORS.primary }}>{data.headingHighlight}</span>
          </h2>

          <p className="text-[#4B5563] mb-10 text-base md:text-lg">
            {renderDescription()}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {data.features?.map((feature, index) => {
              const IconComp = ICON_MAP[feature.icon] || MonitorDot; // Fallback
              return (
                <div key={index} className="flex flex-col items-center text-center p-5 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.06)] rounded-sm border border-gray-100 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="w-16 h-16 rounded-full bg-[#2B3A50] flex items-center justify-center mb-5 border-4 border-[#2B3A50]/10 shadow-[0_0_0_4px_white_inset]">
                    <IconComp className="w-7 h-7 text-white stroke-[1.5]" />
                  </div>
                  <h4 className="font-serif font-bold text-[#1A1A1A] text-[15px] leading-snug break-words" dangerouslySetInnerHTML={{ __html: feature.text }}></h4>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-[#2E3C4E] text-white px-8 py-3.5 rounded-md font-bold text-sm transition-all hover:bg-[#1a2330] shadow-md">
              {data.button1Text}
            </button>
            <button
              style={{ backgroundColor: COLORS.primary }}
              className="text-white px-8 py-3.5 rounded-md font-bold text-sm transition-all hover:opacity-90 shadow-md"
            >
              {data.button2Text}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Trust;
