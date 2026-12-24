import React from 'react';
import Link from 'next/link';

const Section = ({ id, title, href, linkText, children }) => (
    <section id={id} className="scroll-mt-20 py-16 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
            <h2 className="slide font-serif text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
            {href && (
                <Link href={href} className="whitespace-nowrap text-sm font-medium underline underline-offset-4">{linkText}</Link>
            )}
        </div>
        {children}
    </section>
);

export default Section;
