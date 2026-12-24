import React from 'react';
import { fetchFromApi } from '../../lib/api';
import SEO from '../../components/SEO';
import Description from '../../components/ui/Description';

export default function Experience({ experiences }) {
    return (
        <div className="pb-16 pt-12 md:pt-20">
            <SEO title="Experience" description="Where Diptayan Jash has worked: full-stack, iOS and research roles." />
            <h1 className="away mb-12 font-serif text-5xl font-semibold tracking-tight md:text-7xl">Experience</h1>
            {experiences.map((exp) => (
                <article key={exp._id} className="reveal grid gap-4 border-t border-stone-900/10 py-10 md:grid-cols-12 md:gap-8 dark:border-white/10">
                    <p className="text-sm text-stone-600 md:col-span-3 md:pt-2 dark:text-stone-400">
                        {exp.date?.start} to {exp.date?.end || 'Present'}
                    </p>
                    <div className="md:col-span-9">
                        <h2 className="font-serif text-3xl font-semibold">{exp.position}</h2>
                        <p className="mb-4 font-medium">{exp.company}</p>
                        <Description text={exp.description} />
                    </div>
                </article>
            ))}
        </div>
    );
}

export async function getStaticProps() {
    // Backend already returns experiences sorted by most recent first
    const experiences = await fetchFromApi('/experiences');

    return {
        props: { experiences: experiences || [] },
        revalidate: 60
    };
}
