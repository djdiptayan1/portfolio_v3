import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { primaryButton, secondaryButton } from './home/HeroSection';

const LINKS = [
    ['website', 'Visit live site'],
    ['appstore', 'App Store'],
    ['playstore', 'Play Store'],
    ['testflight', 'TestFlight'],
    ['github', 'Source code'],
];
const arrow = 'press absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#1f1e1d]/80 text-white';

// A native modal dialog: the browser handles focus trapping, Escape and returning focus.
// Phones get a bottom sheet, wide screens get screenshots beside the details.
const ProjectModal = ({ project, onClose }) => {
    const ref = useRef(null);
    const [index, setIndex] = useState(0);
    const images = [...new Set([project.coverImage, ...(project.images || [])].filter(Boolean))];
    const links = LINKS.filter(([key]) => project[key]);
    const step = (by) => setIndex((i) => (i + by + images.length) % images.length);

    useEffect(() => { ref.current.showModal(); }, []);
    const close = () => ref.current.close();

    return (
        <dialog ref={ref} aria-labelledby="project-title" onClose={onClose}
            onClick={(e) => e.target === ref.current && close()}
            onKeyDown={(e) => {
                if (images.length < 2) return;
                if (e.key === 'ArrowLeft') step(-1);
                if (e.key === 'ArrowRight') step(1);
            }}
            className="sheet m-auto mb-0 h-[92dvh] max-h-none w-full max-w-none overflow-clip rounded-t-3xl border border-stone-900/10 bg-[#faf9f5] p-0 text-inherit sm:mb-auto sm:h-[min(44rem,90dvh)] sm:w-[min(72rem,94vw)] sm:rounded-3xl dark:border-white/10 dark:bg-[#1f1e1d]">
            <div className={`flex h-full flex-col overflow-y-auto overscroll-contain lg:grid lg:overflow-clip ${images.length ? 'lg:grid-cols-[7fr_5fr]' : ''}`}>
                {/* Phones get their own row for this, so it never covers the text. */}
                <div className="sticky top-0 z-10 flex shrink-0 justify-end bg-[#faf9f5] p-2 lg:absolute lg:right-3 lg:top-3 lg:bg-transparent lg:p-0 dark:bg-[#1f1e1d] lg:dark:bg-transparent">
                    <button type="button" autoFocus onClick={close} aria-label="Close" className="press flex size-11 items-center justify-center rounded-full bg-[#1f1e1d]/80 text-white">
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>

                {images.length > 0 && (
                    <div className="flex shrink-0 flex-col bg-stone-200/60 lg:min-h-0 dark:bg-[#141413]">
                        <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:grow">
                            <Image key={images[index]} src={images[index]} alt={`${project.title} screenshot ${index + 1} of ${images.length}`}
                                fill sizes="(max-width: 1024px) 100vw, 680px" unoptimized={images[index].includes('res.cloudinary.com')} className="fade object-contain" />
                            {images.length > 1 && (
                                <>
                                    <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className={`${arrow} left-3`}><ChevronLeft size={20} aria-hidden="true" /></button>
                                    <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className={`${arrow} right-3`}><ChevronRight size={20} aria-hidden="true" /></button>
                                </>
                            )}
                        </div>
                        {images.length > 1 && (
                            <div className="flex shrink-0 gap-2 overflow-x-auto p-3">
                                {images.map((src, i) => (
                                    <button key={src} type="button" onClick={() => setIndex(i)} aria-label={`Show screenshot ${i + 1}`} aria-current={i === index}
                                        className={`press relative h-14 w-20 shrink-0 overflow-clip rounded-lg border-2 ${i === index ? 'border-accent-light' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                                        <Image src={src} alt="" fill sizes="80px" unoptimized={src.includes('res.cloudinary.com')} className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div className="flex grow flex-col lg:min-h-0">
                    <div className="grow space-y-6 p-6 md:p-8 lg:min-h-0 lg:overflow-y-auto">
                        <header className="space-y-3 pr-10">
                            <p className="font-mono text-sm text-accent first-letter:uppercase dark:text-accent-light">{project.type}</p>
                            <h2 id="project-title" className="font-serif text-3xl font-semibold leading-tight md:text-4xl">{project.title}</h2>
                        </header>
                        <p className="leading-relaxed text-stone-700 dark:text-stone-300">{project.description}</p>
                        {project.motivation && (
                            <div className="border-l-2 border-accent-light pl-4">
                                <h3 className="mb-1 font-mono text-sm">Why I built it</h3>
                                <p className="leading-relaxed text-stone-600 dark:text-stone-400">{project.motivation}</p>
                            </div>
                        )}
                        {project.technologies?.length > 0 && (
                            <ul aria-label="Built with" className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <li key={tech} className="rounded-full border border-stone-900/15 px-3 py-1 font-mono text-xs dark:border-white/15">{tech}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                    {links.length > 0 && (
                        <div className="sticky bottom-0 flex shrink-0 flex-wrap gap-3 border-t border-stone-900/10 bg-[#faf9f5] p-4 md:px-8 lg:static dark:border-white/10 dark:bg-[#1f1e1d]">
                            {links.map(([key, label], i) => (
                                <a key={key} href={project[key]} target="_blank" rel="noopener noreferrer" className={`${i === 0 ? primaryButton : secondaryButton} max-sm:px-3 max-sm:text-sm`}>{label}</a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </dialog>
    );
};

export default ProjectModal;
