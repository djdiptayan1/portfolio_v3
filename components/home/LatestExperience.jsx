import React from 'react';
import Section from '../ui/Section';
import Description from '../ui/Description';

const LatestExperience = ({ experiences = [] }) => {
    const latest = experiences[0];

    if (!latest) return null;

    return (
        <Section title="Current status" href="/experience" linkText="Full timeline">
            <div className="reveal relative ml-1 border-l border-stone-900/15 pl-8 dark:border-white/15">
                <span aria-hidden="true" className="absolute -left-[5px] top-2.5 size-[10px] rounded-full bg-accent dark:bg-accent-light" />
                <div className="mb-4 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                    <h3 className="font-serif text-3xl font-semibold">{latest.position}, {latest.company}</h3>
                    <span className="text-sm text-stone-600 dark:text-stone-400">{latest.date?.start} to {latest.date?.end || 'Present'}</span>
                </div>
                <Description text={latest.description} />
            </div>
        </Section>
    );
};

export default LatestExperience;
