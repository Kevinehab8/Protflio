import React from 'react';
import { personalInfo, stats } from '../data/portfolioData';
import { Award, Zap, Code, Laptop, Check } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      title: "Full-Stack Vision",
      desc: "Bridging seamless interactive frontends with scalable, robust Node.js backend services.",
      icon: <Laptop className="w-5 h-5 text-blue-500" />
    },
    {
      title: "Clean Architecture",
      desc: "Writing modular, self-documenting code with reusable components and separation of concerns.",
      icon: <Code className="w-5 h-5 text-indigo-500" />
    },
    {
      title: "Performance First",
      desc: "Optimizing bundle sizes, API responses, and database queries for maximum responsiveness.",
      icon: <Zap className="w-5 h-5 text-amber-500" />
    },
    {
      title: "Engineering Discipline",
      desc: "Structured problem-solving, attention to detail, and a focus on maintainable long-term solutions.",
      icon: <Award className="w-5 h-5 text-emerald-500" />
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-100/60 dark:bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase font-bold tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Get To Know Me
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            About Eng. Kevin Ehab
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio text */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Engineering web experiences that are fast, intuitive, and scalable.
            </h3>

            {personalInfo.aboutText.map((paragraph, index) => (
              <p key={index} className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                {paragraph}
              </p>
            ))}

            {/* Core Pillars List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-md text-center group hover:border-blue-500/50 transition-all hover:-translate-y-1"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

