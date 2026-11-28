import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowRight, Download, Send, Sparkles } from 'lucide-react';
import OrbitingAvatar from './OrbitingAvatar';

export default function Hero() {
  return (
    <section className="relative pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
      {/* Background ambient glow circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-5 sm:right-10 w-[250px] sm:w-[350px] h-[250px] sm:h-[350px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          
          {/* Left Column - Intro & Actions */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{personalInfo.availability}</span>
            </div>

            {/* Headline */}
            <div className="space-y-2 sm:space-y-3">
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2] sm:leading-[1.15]">
                Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
              </h1>
              <p className="text-lg sm:text-2xl font-bold text-slate-700 dark:text-slate-300">
                Full-Stack Web Developer
              </p>
            </div>

            {/* Subtitle / Bio */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Crafting scalable, high-performance web applications from clean UI frontends to secure backend APIs. Specializing in <span className="font-semibold text-blue-600 dark:text-blue-400">React.js, Next.js, Node.js</span>, and modern web architectures.
            </p>

            {/* Tech pills row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2 pt-1">
              {['React.js', 'Next.js', 'Node.js', 'React Router', 'Bootstrap', 'HTML5/CSS3', 'Tailwind CSS'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons - Mobile Optimized */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-3 sm:pt-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-600/30 group text-sm sm:text-base"
              >
                <span>Explore Projects</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition-all shadow-sm text-sm sm:text-base"
              >
                <Send size={18} />
                <span>Contact Me</span>
              </a>

              <a
                href={encodeURI(personalInfo.resumeUrl)}
                download="Kevin_Ehab_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm sm:text-base"
                title="View / Download Resume"
              >
                <Download size={18} />
                <span>Resume / CV</span>
              </a>
            </div>
          </div>

          {/* Right Column - Orbiting Photo with Tech Badges */}
          <div className="lg:col-span-5 flex justify-center items-center py-2 sm:py-6">
            <OrbitingAvatar />
          </div>

        </div>
      </div>
    </section>
  );
}

