import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AsciiLake from '../art/AsciiLake';
import { whatsappUrl } from '../../lib/contact';

export const primaryButton = 'press inline-flex h-12 items-center justify-center rounded-lg bg-stone-900 px-6 font-medium text-white hover:bg-black dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white';
export const secondaryButton = 'press inline-flex h-12 items-center justify-center rounded-lg border border-stone-900/25 px-6 font-medium hover:border-stone-900 dark:border-white/25 dark:hover:border-white';

const HeroSection = () => (
    <section className="pt-10 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
                <p className="mb-5 font-mono text-sm text-accent dark:text-accent-light">Available for freelance projects</p>
                <h1 translate="no" className="font-serif text-[clamp(4.5rem,19vw,10.5rem)] font-semibold leading-[0.84] tracking-[-0.035em]">
                    Diptayan<br /> Jash
                </h1>
                <p className="mt-8 max-w-xl text-xl leading-relaxed text-stone-700 md:text-2xl dark:text-stone-300">
                    Full-stack developer in Bengaluru. I build websites, web apps and iOS apps that help your business get work done.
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
            <div className="relative aspect-[4/5] w-full max-w-md overflow-clip rounded-2xl lg:col-span-5 lg:max-w-none">
                <Image src="/portrait.jpg" alt="Diptayan Jash" fill priority sizes="(max-width: 1024px) 100vw, 440px" className="object-cover" />
            </div>
        </div>
        <AsciiLake />
    </section>
);

export default HeroSection;
