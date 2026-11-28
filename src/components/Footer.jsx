import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Github, Linkedin, Mail, MessageSquare, ArrowUp, Code2 } from 'lucide-react';

export default function Footer() {
  const cleanWa = (personalInfo.whatsapp || '').replace(/\D/g, '');
  const waNumber = cleanWa.startsWith('0') ? '2' + cleanWa : cleanWa;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#070b16] border-t border-slate-200 dark:border-slate-800/80 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Code2 size={18} />
            </div>
            <div>
              <span className="font-extrabold text-base text-slate-900 dark:text-white">
                Eng. Kevin <span className="text-blue-600 dark:text-blue-400">Ehab</span>
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Full-Stack Web Developer &bull; Clean Code & Modern Architecture
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-blue-600 hover:border-blue-400 transition-all shadow-sm"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-blue-600 hover:border-blue-400 transition-all shadow-sm"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`https://wa.me/${waNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Chat"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-400 transition-all shadow-sm"
            >
              <MessageSquare size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send Email"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-blue-600 hover:border-blue-400 transition-all shadow-sm"
            >
              <Mail size={18} />
            </a>

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-blue-600 hover:border-blue-400 transition-all shadow-sm ml-2"
              title="Back to Top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
          <p>
            &copy; {new Date().getFullYear()} Eng. Kevin Ehab. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Built with <span className="text-blue-500 font-semibold">React</span>,{' '}
            <span className="text-cyan-500 font-semibold">Tailwind CSS</span> &{' '}
            <span className="text-emerald-500 font-semibold">Node.js</span> ecosystem.
          </p>
        </div>
      </div>
    </footer>
  );
}

