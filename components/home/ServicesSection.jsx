import React from 'react';
import Section from '../ui/Section';

export const SERVICES = [
    { title: 'Business websites', text: 'A fast, mobile-friendly site that shows what you do and makes it easy for customers to reach you.' },
    { title: 'Web apps and MVPs', text: 'A working first version of your idea or internal tool: screens, backend, database and deployment.' },
    { title: 'iOS apps', text: 'Native iPhone apps in SwiftUI, with the backend they need.' },
    { title: 'AI features and LLM integration', text: 'LLM features, document search (RAG) and model testing, added to your web or iOS app.' },
];

const ServicesSection = () => (
    <Section id="services" title="Services" href="/contact" linkText="Tell me about your project">
        <div className="grid gap-8 md:grid-cols-2">
            {SERVICES.map((service, i) => (
                <div key={service.title} className={`border-t-2 border-accent-light pt-5 ${i % 2 === 1 ? 'rise' : 'reveal'}`}>
                    <h3 className="mb-3 font-serif text-2xl font-semibold">{service.title}</h3>
                    <p className="leading-relaxed text-stone-600 dark:text-stone-400">{service.text}</p>
                </div>
            ))}
        </div>
    </Section>
);

export default ServicesSection;
