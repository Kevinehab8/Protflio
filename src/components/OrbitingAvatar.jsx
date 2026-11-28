import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function OrbitingAvatar() {
  const [imgSrc, setImgSrc] = useState(personalInfo.avatar || '/kevin.jpg');

  useEffect(() => {
    setImgSrc(personalInfo.avatar || '/kevin.jpg');
  }, [personalInfo.avatar]);

  // Resilient image loading: tries avatar -> /kevin.jpg -> /Kevin .jpg -> fallback
  const handleImageError = () => {
    if (imgSrc !== '/kevin.jpg') {
      setImgSrc('/kevin.jpg');
    } else if (imgSrc !== '/Kevin .jpg') {
      setImgSrc('/Kevin .jpg');
    } else {
      setImgSrc('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop');
    }
  };

  return (
    <div className="relative w-[290px] h-[290px] sm:w-[380px] sm:h-[380px] md:w-[420px] md:h-[420px] flex items-center justify-center group-orbit select-none my-2 sm:my-0">
      
      {/* Ambient background glow behind the photo */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* 3D Tilted Orbit Track Guide Ring (visual depth) */}
      <div className="absolute w-[275px] h-[120px] sm:w-[350px] sm:h-[150px] md:w-[380px] md:h-[160px] rounded-[100%] border border-dashed border-blue-400/30 dark:border-blue-500/25 pointer-events-none transform -rotate-1" />

      {/* Center Profile Picture with Glowing Ring (Z-Index: 15) */}
      <div 
        className="relative p-1.5 sm:p-2 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 shadow-2xl shadow-blue-500/30"
        style={{ zIndex: 15 }}
      >
        <div className="w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full overflow-hidden bg-slate-900 border-4 border-white dark:border-[#0d1424] relative shadow-inner">
          <img
            src={imgSrc}
            alt={personalInfo.name}
            onError={handleImageError}
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
          />
          
          {/* Subtle gradient overlay at bottom of photo */}
          <div className="absolute inset-x-0 bottom-0 h-14 sm:h-16 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Floating status pill under photo */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-slate-900/90 text-white border border-blue-500/40 shadow-lg flex items-center gap-1.5 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Eng. Kevin Ehab</span>
        </div>
      </div>

      {/* 3D Orbiting Logos (Glide In Front and Behind Photo) */}

      {/* 1. React.js (Cyan) - Delay: 0s */}
      <div 
        className="absolute inset-0 m-auto w-fit h-fit orbit-3d-item pointer-events-auto"
        style={{ animationDelay: '0s' }}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-cyan-400/50 shadow-xl shadow-cyan-500/25 backdrop-blur-md hover:scale-110 transition-transform cursor-pointer">
          <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center">
            <svg className="w-full h-full animate-spin-slow" viewBox="-11.5 -10.23174 23 20.46348">
              <circle cx="0" cy="0" r="2.05" fill="#00d8ff" />
              <g stroke="#00d8ff" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100">
            React
          </span>
        </div>
      </div>

      {/* 2. Node.js (Emerald) - Delay: -4s */}
      <div 
        className="absolute inset-0 m-auto w-fit h-fit orbit-3d-item pointer-events-auto"
        style={{ animationDelay: '-4s' }}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-emerald-400/50 shadow-xl shadow-emerald-500/25 backdrop-blur-md hover:scale-110 transition-transform cursor-pointer">
          <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7.2v10.4L12 22.8l9-5.2V7.2L12 2z" fill="#22c55e" fillOpacity="0.25" stroke="#22c55e" strokeWidth="1.5"/>
              <path d="M12 6.5L6.5 9.7v5.6l5.5 3.2 5.5-3.2V9.7L12 6.5z" fill="#22c55e"/>
              <circle cx="12" cy="12.5" r="1.5" fill="white"/>
            </svg>
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100">
            Node.js
          </span>
        </div>
      </div>

      {/* 3. Next.js (Purple/Black) - Delay: -8s */}
      <div 
        className="absolute inset-0 m-auto w-fit h-fit orbit-3d-item pointer-events-auto"
        style={{ animationDelay: '-8s' }}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-purple-400/50 shadow-xl shadow-purple-500/25 backdrop-blur-md hover:scale-110 transition-transform cursor-pointer">
          <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 flex items-center justify-center bg-black rounded-lg p-0.5 sm:p-1">
            <svg className="w-full h-full" viewBox="0 0 180 180" fill="none">
              <circle cx="90" cy="90" r="90" fill="black"/>
              <path d="M149.508 157.438L69.147 54H54V125.97H66.2136V69.3831L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z" fill="white"/>
              <rect x="115" y="54" width="12" height="72" fill="white"/>
            </svg>
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100">
            Next.js
          </span>
        </div>
      </div>

    </div>
  );
}
