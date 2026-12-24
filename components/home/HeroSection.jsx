import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PORTRAIT } from '../../lib/images';
import AsciiLake from '../art/AsciiLake';
import { whatsappUrl } from '../../lib/contact';

export const primaryButton = 'press inline-flex h-12 items-center justify-center rounded-lg bg-accent-light px-6 font-medium text-[#141413] hover:bg-[#e58c6d]';
export const secondaryButton = 'press inline-flex h-12 items-center justify-center rounded-lg border border-stone-900/25 px-6 font-medium hover:border-stone-900 dark:border-white/25 dark:hover:border-white';

const HeroSection = () => (
    <section className="pt-10 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-8">
                <p className="mb-5 font-mono text-sm text-accent dark:text-accent-light">Freelance full-stack and AI developer. Available for projects.</p>
                <h1 translate="no" className="away font-serif text-[clamp(4.5rem,19vw,10.5rem)] font-semibold leading-[0.84] tracking-[-0.035em]">
                    Diptayan<br /> <span className="text-accent dark:text-accent-light">Jash</span>
                </h1>
                <p className="mt-8 max-w-xl text-xl leading-relaxed text-stone-700 md:text-2xl dark:text-stone-300">
                    Full-stack developer in Bengaluru. I build websites, web apps, iOS apps and AI features that help your business get work done.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    {whatsappUrl ? (
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}>Message me on WhatsApp</a>
                    ) : (
                        <Link href="/contact" className={primaryButton}>Start a project</Link>
                    )}
                    <a href="#client-work" className={secondaryButton}>See client work</a>
                </div>
            </div>
            <div className="relative order-first size-20 overflow-clip rounded-full lg:order-none lg:col-span-4 lg:aspect-[4/5] lg:size-auto lg:w-72 lg:justify-self-end lg:rounded-2xl">
                <Image src={PORTRAIT} unoptimized alt="Diptayan Jash" fill priority className="object-cover" />
            </div>
        </div>
        <AsciiLake />
    </section>
);

export default HeroSection;
