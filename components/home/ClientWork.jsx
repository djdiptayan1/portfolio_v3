import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import PaperCard from '../ui/PaperCard';

// Screenshots and live links come from the projects API; the client-facing copy lives here.
export const CLIENTS = [
    {
        slug: 'ctrcr-website',
        name: 'CTRCR, National Law University Mumbai',
        need: 'A research centre needed a site to publish its research and engage the academic and legal community.',
        built: 'A Next.js website with an Express backend and a custom CMS for controlled content updates.',
    },
    {
        slug: 'jcrm-website',
        name: 'JCRM, rice manufacturer',
        need: 'A manufacturing company needed an online presence to show its products and services.',
        built: 'A responsive website that works across phones, tablets and desktops.',
    },
];

const ClientWork = ({ projects = [] }) => {
    const { darkMode } = useTheme();

    return (
        <section id="client-work" className="py-16 md:py-24 scroll-mt-20">
            <h2 className={`text-3xl md:text-4xl font-serif mb-12 ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>Client Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {CLIENTS.map((client) => {
                    const project = projects.find((p) => p.slug === client.slug);
                    return (
                        <PaperCard key={client.slug} hoverEffect={false}>
                            {project?.coverImage && (
                                <img src={project.coverImage} alt={`${client.name} website`} className="w-full h-56 object-cover object-top" />
                            )}
                            <div className="p-6 space-y-3">
                                <h3 className={`text-xl font-medium font-serif ${darkMode ? 'text-stone-100' : 'text-stone-800'}`}>{client.name}</h3>
                                <p className={`text-sm leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>{client.need}</p>
                                <p className={`text-sm leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>{client.built}</p>
                                {project?.website && (
                                    <a href={project.website} target="_blank" rel="noopener noreferrer"
                                        className={`inline-flex items-center gap-2 text-sm hover:underline ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
                                        Visit site <ExternalLink size={14} />
                                    </a>
                                )}
                            </div>
                        </PaperCard>
                    );
                })}
            </div>
        </section>
    );
};

export default ClientWork;
