import React from 'react';
import { COLORS } from '../../utils/colors';
import { Laptop, Eye, CircleDollarSign, FileText } from 'lucide-react';

const ICON_MAP = {
  Laptop: Laptop,
  Eye: Eye,
  CircleDollarSign: CircleDollarSign,
  FileText: FileText
};

const Skills = ({ data }) => {
  if (!data) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        
        {/* Centered Heading */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-[34px] md:text-4xl lg:text-[44px] font-bold text-[#1A1A1A] leading-[1.15] tracking-tight">
            {data.headingText} 
            {data.headingHighlight && <span style={{ color: COLORS.primary }}>{data.headingHighlight}</span>} 
            {data.headingEnd}
          </h2>
        </div>

        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 lg:gap-x-10">
          
          {data.features?.map((feature, index) => {
             const IconComp = ICON_MAP[feature.icon] || Laptop;
             return (
               <div key={index} className="flex flex-col text-left group">
                 <div className="mb-5 flex justify-start">
                   <IconComp className="w-[50px] h-[50px] text-[#2B3A50] stroke-1" />
                 </div>
                 <h4 className="text-[19px] font-bold text-[#1A1A1A] mb-4 group-hover:text-[#E43D14] transition-colors pr-4">
                   {feature.title}
                 </h4>
                 <div className="h-[2px] bg-[#2B3A50]/20 w-full mb-5"></div>
                 <p className="text-[#4B5563] text-[15px] leading-relaxed">
                   {feature.description}
                 </p>
               </div>
             )
          })}

        </div>
      </div>
    </section>
  );
};

export default Skills;
