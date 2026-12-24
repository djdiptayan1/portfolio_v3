import React, { useState } from 'react';
import { Globe, Camera, Coffee, MessageCircle } from 'lucide-react';
import { INTEREST_PHOTOS } from '../../lib/images';
import Section from '../ui/Section';

// Each card shows its three photos from Cloudinary (see lib/images.js) on hover or tap.
const INTERESTS = [
    { title: 'Traveller', text: 'Exploring new cultures', Icon: Globe, photos: 'travel' },
    { title: 'Photographer', text: 'Capturing moments', Icon: Camera, photos: 'photography' },
    { title: 'Foodie', text: 'Taste is universal', Icon: Coffee, photos: 'food' },
    { title: 'Connector', text: 'Talking to people', Icon: MessageCircle, photos: 'people' },
];

const tile = 'reveal press group relative flex aspect-[3/4] flex-col justify-end overflow-clip rounded-2xl border border-stone-900/10 bg-white p-4 text-left md:p-5 dark:border-white/10 dark:bg-[#2a2927]';
// Where each of the three photos sits, and the direction it arrives from.
const SPOTS = [
    'inset-x-0 top-0 h-3/5 -translate-y-6',
    'bottom-0 left-0 h-2/5 w-1/2 -translate-x-6',
    'bottom-0 right-0 h-2/5 w-1/2 translate-x-6',
];

const AboutSection = () => {
    const [open, setOpen] = useState('');

    return (
        <Section title="Beyond the code">
            <p className="-mt-4 mb-8 max-w-xl text-lg leading-relaxed text-stone-600 dark:text-stone-400">
                I travel, shoot photos, eat everything and talk to strangers. It’s how I learn what people actually need.
                <span className="mt-1 block font-mono text-sm text-accent dark:text-accent-light">Hover or tap a card.</span>
            </p>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {INTERESTS.map(({ title, text, Icon, photos }) => {
                    const shown = open === title;
                    return (
                        <button key={title} type="button" aria-pressed={shown} aria-label={`${title}: show photos`}
                            onClick={() => setOpen(shown ? '' : title)} className={tile}>
                            <Icon size={28} aria-hidden="true" className="mb-auto text-accent dark:text-accent-light" />
                            <span className="font-serif text-2xl font-semibold">{title}</span>
                            <span className="text-sm text-stone-600 dark:text-stone-400">{text}</span>
                            {SPOTS.map((spot, i) => (
                                <img key={spot} src={INTEREST_PHOTOS[photos][i]} alt="" loading="lazy" width="600" height="600"
                                    style={{ transitionDelay: `${i * 50}ms` }}
                                    className={`absolute border border-[#faf9f5] object-cover transition duration-300 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 dark:border-[#1f1e1d] ${spot} group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:translate-x-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 ${shown ? 'translate-x-0 translate-y-0 opacity-100' : 'opacity-0'}`} />
                            ))}
                            <span aria-hidden="true" className={`absolute left-3 top-3 rounded-full bg-[#1f1e1d]/80 px-3 py-1 font-mono text-xs text-white opacity-0 transition-opacity duration-300 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 ${shown ? 'opacity-100' : ''}`}>{title.toLowerCase()}</span>
                        </button>
                    );
                })}
            </div>
        </Section>
    );
};

export default AboutSection;
