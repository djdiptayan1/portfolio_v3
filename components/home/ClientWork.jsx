import React from 'react';
import Section from '../ui/Section';
import PaperCard from '../ui/PaperCard';

// Screenshots and live links come from the projects API; the client-facing copy lives here.
export const CLIENTS = [
    {
        slug: 'axcelz',
        name: 'axcelZ',
        need: 'Small labs needed to screen compounds without writing code.',
        built: 'A web app that turns a CSV of molecules into a ranked shortlist with an evidence sheet.',
    },
    {
        slug: 'ctrcr-website',
        name: 'CTRCR, National Law University Mumbai',
        need: 'A university research centre needed a website its own team could update.',
        built: 'A Next.js website with an Express backend and a custom CMS.',
    },
    {
        slug: 'jcrm-website',
        name: 'JCRM, rice manufacturer',
        need: 'A manufacturer needed to show its products online.',
        built: 'A website that sets out the product range and services, so buyers can see them before they call.',
    },
];

const ClientWork = ({ projects = [] }) => (
    <Section id="client-work" title="Client work">
        <div className="grid gap-6 md:grid-cols-2">
            {CLIENTS.map((client, i) => {
                const project = projects.find((p) => p.slug === client.slug);
                const lead = i === 0;
                return (
                    <PaperCard key={client.slug} className={`flex flex-col ${lead ? 'reveal md:col-span-2 md:grid md:grid-cols-12' : i === 2 ? 'rise' : 'reveal'}`}>
                        {project?.coverImage && (
                            <div className={`aspect-[16/10] overflow-clip ${lead ? 'md:col-span-8' : ''}`}>
                                <img src={project.coverImage} alt={`${client.name} website`} width="1440" height="900" loading="lazy"
                                    className="h-full w-full object-cover object-top" />
                            </div>
                        )}
                        <div className={`flex grow flex-col gap-3 p-6 ${lead ? 'md:col-span-4 md:justify-center md:p-8' : ''}`}>
                            <h3 className="font-serif text-2xl font-semibold md:text-3xl">{client.name}</h3>
                            <p className="text-sm text-stone-600 dark:text-stone-400">{client.need}</p>
                            <p className="leading-relaxed">{client.built}</p>
                            {project?.website && (
                                <a href={project.website} target="_blank" rel="noopener noreferrer"
                                    className="mt-auto pt-2 font-medium underline underline-offset-4 md:mt-2">
                                    Visit site<span className="sr-only"> of {client.name}</span>
                                </a>
                            )}
                        </div>
                    </PaperCard>
                );
            })}
        </div>
    </Section>
);

export default ClientWork;
