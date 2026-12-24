import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import PaperCard from '../ui/PaperCard';

export const SERVICES = [
    { title: 'Business websites', text: 'A fast, mobile-friendly site that shows what you do and makes it easy for customers to reach you.' },
    { title: 'Web apps and MVPs', text: 'A working first version of your idea or internal tool: screens, backend, database and deployment.' },
    { title: 'iOS apps', text: 'Native iPhone apps in SwiftUI, with the backend they need.' },
];

const STEPS = [
    ['Talk', 'You tell me the problem. I ask questions.'],
    ['Plan', 'You get a written scope, price and timeline, including what is not covered.'],
    ['Build', 'I share progress as I go, so you can change course early.'],
    ['Launch', 'I deploy it and hand everything over.'],
];

const ServicesSection = () => {
    const { darkMode } = useTheme();
    const heading = `text-3xl md:text-4xl font-serif mb-12 ${darkMode ? 'text-stone-100' : 'text-stone-900'}`;
    const title = `text-xl font-medium font-serif mb-2 ${darkMode ? 'text-stone-100' : 'text-stone-800'}`;
    const body = `text-sm leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`;

    return (
        <>
            <section id="services" className="py-16 md:py-24 border-t border-dashed border-stone-300/30 scroll-mt-20">
                <h2 className={heading}>Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {SERVICES.map((service) => (
                        <PaperCard key={service.title} hoverEffect={false} className="p-6">
                            <h3 className={title}>{service.title}</h3>
                            <p className={body}>{service.text}</p>
                        </PaperCard>
                    ))}
                </div>
                <Link href="/contact" className={`inline-flex items-center gap-2 mt-8 text-sm uppercase tracking-widest font-bold hover:underline underline-offset-4 ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
                    Tell me about your project <ArrowRight size={14} />
                </Link>
            </section>

            <section className="py-16 md:py-24 border-t border-dashed border-stone-300/30">
                <h2 className={heading}>How it works</h2>
                <ol className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {STEPS.map(([name, text], i) => (
                        <li key={name}>
                            <h3 className={title}>{i + 1}. {name}</h3>
                            <p className={body}>{text}</p>
                        </li>
                    ))}
                </ol>
            </section>
        </>
    );
};

export default ServicesSection;
