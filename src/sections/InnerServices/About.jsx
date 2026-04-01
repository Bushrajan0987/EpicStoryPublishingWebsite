import React from 'react';
import { COLORS } from '../../utils/colors';

const About = ({ serviceName }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl  md:leading-[1.1] text-[#1A1A1A] tracking-tight font-medium">
            Begin Your Creative Journey <br/> <span style={{ color: COLORS.primary }}>With Supportive Songwriters for Hire</span>
          </h2>
          
          <div className="space-y-6 text-[17px] leading-relaxed text-[#4B5563]">
            <p>
              When you hire a songwriter, you take the first step toward turning your thoughts into a real and lasting song. Even if you have never written music before, we help you find the right words and feeling. We talk with you about your tone and message, then begin writing with care. Through our songwriting services, your ideas stay at the center and your voice is always heard, respected, and included from the first step to the final version.
            </p>
            <p>
              The right song can say things that are often hard to put into plain words. That's why working with the right lyricist for hire matters. Our experienced songwriters understand how to help you turn emotion into music, much like how we guide stories through our <span style={{ color: COLORS.primary }} className="font-medium">script writing services</span>. Whether you're looking to create something deeply personal or something simple and meaningful, we help you get there.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button className="bg-[#2E3C4E] text-white px-8 py-3.5 rounded-md font-bold text-sm transition-all hover:bg-[#1a2330] shadow-md">
              Let's Get Started
            </button>
            <button 
              style={{ backgroundColor: COLORS.primary }} 
              className="text-white px-8 py-3.5 rounded-md font-bold text-sm transition-all hover:opacity-90 shadow-md"
            >
              Request Free Consultation
            </button>
          </div>
        </div>

        {/* Right Content - Image Placeholder */}
        <div className="w-full lg:w-1/2">
          <div className="rounded-2xl overflow-hidden shadow-xl bg-gray-100 relative group">
             {/* We use a relevant unsplash placeholder for the songwriting notebook vibe */}
             <img 
              src="https://www.careersinmusic.com/wp-content/uploads/2014/10/songwriter.jpg" 
              alt="Songwriting" 
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105" 
             />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
