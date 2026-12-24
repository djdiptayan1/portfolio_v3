import React from 'react';
import Link from 'next/link';
import { ArrowRight, FileText, MessageCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { whatsappUrl } from '../../lib/contact';

const HeroSection = ({ resumeUrl }) => {
    const { darkMode } = useTheme();
    const primary = `flex items-center gap-2 px-8 py-3 transition-colors text-sm uppercase tracking-widest font-bold ${darkMode
        ? 'bg-stone-100 text-stone-900 hover:bg-white'
        : 'bg-stone-900 text-white hover:bg-black'}`;
    const secondary = `flex items-center gap-2 px-8 py-3 border transition-colors text-sm uppercase tracking-widest font-bold ${darkMode
        ? 'border-stone-700 text-stone-300 hover:border-stone-500'
        : 'border-stone-300 text-stone-600 hover:border-stone-900'}`;

    return (
        <section className="space-y-8 md:space-y-10 py-12 md:py-20 border-b border-dashed border-stone-300/30">
            <div className="space-y-6">
                <p className={`text-xl font-serif italic ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    Diptayan Jash · Full-stack developer
                </p>
                <h1 className={`text-4xl md:text-6xl font-serif font-medium tracking-tight leading-tight ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    I build websites and web apps that help your business get work done.
                </h1>
                <p className={`text-lg md:text-xl font-light leading-relaxed max-w-2xl ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    Based in Bengaluru. From idea to live product, including design, backend and deployment.
                    Available for freelance projects.
                </p>
            </div>

            <div className="flex flex-wrap gap-4">
                {whatsappUrl ? (
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={primary}>
                        Message me on WhatsApp <MessageCircle size={16} />
                    </a>
                ) : (
                    <Link href="/contact" className={primary}>
                        Start a project <ArrowRight size={16} />
                    </Link>
                )}
                <a href="#client-work" className={secondary}>See client work</a>
                {resumeUrl && (
                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={secondary}>
                        Resume <FileText size={16} />
                    </a>
                )}
            </div>
        </section>
    );
};

export default HeroSection;
