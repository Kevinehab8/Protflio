import React from 'react';
import { services } from '../data/portfolioData';
import { Layers, Code, Server, Smartphone } from 'lucide-react';

export default function Services() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-blue-500" />;
      case 'Code': return <Code className="w-6 h-6 text-indigo-500" />;
      case 'Server': return <Server className="w-6 h-6 text-emerald-500" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-cyan-500" />;
      default: return <Layers className="w-6 h-6 text-blue-500" />;
    }
  };

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase font-bold tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            What I Bring To The Table
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Services & Solutions
          </p>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3">
            High-standard engineering tailored to create real impact for products, startups, and enterprises.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-lg hover:border-blue-500/50 hover:-translate-y-1.5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center mb-5 shadow-inner">
                  {getIcon(service.icon)}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                <a
                  href="#contact"
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Discuss a project &rarr;</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

