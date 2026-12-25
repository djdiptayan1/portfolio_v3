import React from 'react';
import Section from '../ui/Section';
import PaperCard from '../ui/PaperCard';
import Img from '../ui/Img';

// Which projects show here, and the card text, come from the database (clientWork, client).
const ClientWork = ({ projects = [] }) => {
    const clients = projects.filter((p) => p.clientWork);
    if (!clients.length) return null;

    return (
    <Section id="client-work" title="Client work">
        <div className="grid gap-6 md:grid-cols-2">
            {clients.map((project, i) => {
                const name = project.client?.name || project.title;
                const need = project.client?.need;
                const built = project.client?.built || project.description;
                const lead = i === 0;
                return (
                    <PaperCard key={project._id} className={`flex flex-col ${lead ? 'reveal md:col-span-2 md:grid md:grid-cols-12' : i === 2 ? 'rise' : 'reveal'}`}>
                        {project.coverImage && (
                            <div className={`relative aspect-[16/10] overflow-clip ${lead ? 'md:col-span-8' : ''}`}>
                                <Img src={project.coverImage} alt={`${name} website`} fill
                                    sizes={lead ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 50vw'} className="object-cover object-top" />
                            </div>
                        )}
                        <div className={`flex grow flex-col gap-3 p-6 ${lead ? `${project.coverImage ? 'md:col-span-4' : 'md:col-span-12'} md:justify-center md:p-8` : ''}`}>
                            <h3 className="font-serif text-2xl font-semibold md:text-3xl">{name}</h3>
                            {need && <p className="text-sm text-stone-600 dark:text-stone-400">{need}</p>}
                            <p className="leading-relaxed">{built}</p>
                            {project.website && (
                                <a href={project.website} target="_blank" rel="noopener noreferrer"
                                    className="mt-auto pt-2 font-medium underline underline-offset-4 md:mt-2">
                                    Visit site<span className="sr-only"> of {name}</span>
                                </a>
                            )}
                        </div>
                    </PaperCard>
                );
            })}
        </div>
    </Section>
    );
};

export default ClientWork;
