import React from 'react';
import Link from 'next/link';
import Section from '../ui/Section';
import PaperCard from '../ui/PaperCard';
import NoCover from '../ui/NoCover';
import Img from '../ui/Img';

const FeaturedWork = ({ projects = [] }) => {
    const picks = projects.filter((p) => p.showOnHome && !p.clientWork);
    if (!picks.length) return null;

    return (
        <Section title="Other projects" href="/projects" linkText="All projects">
            <div className="grid gap-6 md:grid-cols-3">
                {picks.map((project, i) => (
                    <Link key={project._id} href="/projects" className={`press block rounded-xl ${i % 3 === 1 ? 'rise' : 'reveal'}`}>
                        <PaperCard className="h-full">
                            {project.coverImage ? (
                                <div className="relative aspect-[16/10] overflow-clip">
                                    <Img src={project.coverImage} alt={`${project.title} screenshot`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top" />
                                </div>
                            ) : <NoCover title={project.title} />}
                            <div className="p-5">
                                <h3 className="mb-2 font-serif text-xl font-semibold">{project.title}</h3>
                                <p className="line-clamp-2 text-sm leading-6 text-stone-600 dark:text-stone-400">{project.description}</p>
                            </div>
                        </PaperCard>
                    </Link>
                ))}
            </div>
        </Section>
    );
};

export default FeaturedWork;
