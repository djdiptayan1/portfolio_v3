import React, { useState } from 'react';
import Img from '../../components/ui/Img';
import PaperCard from '../../components/ui/PaperCard';
import NoCover from '../../components/ui/NoCover';
import { fetchFromApi } from '../../lib/api';
import SEO from '../../components/SEO';
import ProjectModal from '../../components/ProjectModal';
import { secondaryButton } from '../../components/home/HeroSection';

const FIRST = 12;

function ProjectCard({ project, onOpen, index, eager }) {
    return (
        <PaperCard className={`group flex h-full flex-col ${index % 3 === 1 ? 'rise' : 'reveal'}`}>
            {project.coverImage ? (
                <div className="relative aspect-[16/10] overflow-clip">
                    <Img loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} src={project.coverImage} alt={`${project.title} screenshot`} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-top" />
                </div>
            ) : (
                <NoCover title={project.title} />
            )}
            <div className="flex grow flex-col gap-2 p-5">
                <h3 className="font-serif text-xl font-semibold">
                    {/* The stretched ::after makes the whole card open the details. */}
                    <button type="button" onClick={() => onOpen(project)} className="cursor-pointer text-left after:absolute after:inset-0">
                        {project.title}
                    </button>
                </h3>
                <p className="line-clamp-2 text-sm leading-6 text-stone-600 dark:text-stone-400">{project.description}</p>
                <p className="text-sm text-stone-500 dark:text-stone-400">{project.technologies?.slice(0, 3).join(', ')}</p>
                <div className="relative z-10 mt-auto flex gap-5 pt-2 text-sm font-medium">
                    {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Live</a>}
                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">GitHub</a>}
                </div>
            </div>
        </PaperCard>
    );
}

export default function Projects({ projects }) {
    const [selected, setSelected] = useState(null);
    const [all, setAll] = useState(false);
    const clients = projects.filter((p) => p.clientWork);
    // Projects with a screenshot first; the API order is kept within each group.
    const others = projects.filter((p) => !p.clientWork).sort((a, b) => !a.coverImage - !b.coverImage);
    const grid = 'grid gap-6 md:grid-cols-2 lg:grid-cols-3';

    return (
        <div className="pb-16 pt-12 md:pt-20">
            <SEO title="AI, Web and iOS Projects | Diptayan Jash" description="Projects by Diptayan Jash: a RAG document platform, an AI grading benchmark, iOS apps, web apps and websites, with live links and source code." />
            <h1 className="away mb-12 font-serif text-5xl font-semibold tracking-tight md:text-7xl">Projects</h1>
            {clients.length > 0 && (
                <>
                    <h2 className="mb-6 font-serif text-3xl font-semibold">Client work</h2>
                    <div className={`${grid} mb-20`}>
                        {clients.map((p, i) => <ProjectCard key={p._id} index={i} eager={i === 0} project={p} onOpen={setSelected} />)}
                    </div>
                    <h2 className="mb-6 font-serif text-3xl font-semibold">Everything else</h2>
                </>
            )}
            <div className={grid}>
                {/* All are in the HTML for search engines; the extra ones are only hidden. */}
                {others.map((p, i) => (
                    <div key={p._id} className={!all && i >= FIRST ? 'hidden' : 'contents'}>
                        <ProjectCard index={i} project={p} onOpen={setSelected} />
                    </div>
                ))}
            </div>
            {!all && others.length > FIRST && (
                <button type="button" onClick={() => setAll(true)} className={`${secondaryButton} mt-10`}>
                    Show all {others.length} projects
                </button>
            )}
            {selected && <ProjectModal key={selected._id} project={selected} onClose={() => setSelected(null)} />}
        </div>
    );
}

export async function getStaticProps() {
    // Backend already returns projects sorted with featured first
    const [projects, socials] = await Promise.all([fetchFromApi('/projects'), fetchFromApi('/socials')]);
    return {
        props: { projects, socials },
        revalidate: 60
    };
}
