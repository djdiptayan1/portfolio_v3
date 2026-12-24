import React, { useState } from 'react';
import { Globe, Camera, Coffee, MessageCircle } from 'lucide-react';
import Section from '../ui/Section';

// To show a photo on hover or tap, put it in public/photos and set e.g. photo: '/photos/travel.jpg'.
const INTERESTS = [
    { title: 'Traveller', text: 'Exploring new cultures', Icon: Globe, photo: '' },
    { title: 'Photographer', text: 'Capturing moments', Icon: Camera, photo: '' },
    { title: 'Foodie', text: 'Taste is universal', Icon: Coffee, photo: '' },
    { title: 'Connector', text: 'Talking to people', Icon: MessageCircle, photo: '' },
];

const tile = 'reveal group relative flex aspect-square flex-col justify-end overflow-clip rounded-xl border border-stone-900/10 bg-white p-4 text-left md:p-5 dark:border-white/10 dark:bg-[#1b1b1b]';

const AboutSection = () => {
    const [open, setOpen] = useState('');

    return (
        <Section title="Beyond the code">
            <p className="-mt-4 mb-8 max-w-xl text-lg leading-relaxed text-stone-600 dark:text-stone-400">
                I travel, shoot photos, eat everything and talk to strangers. It’s how I learn what people actually need.
            </p>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {INTERESTS.map(({ title, text, Icon, photo }) => {
                    const shown = open === title;
                    const content = (
                        <>
                            {photo && (
                                <img src={photo} alt="" loading="lazy" width="600" height="600"
                                    className={`absolute inset-0 h-full w-full object-cover brightness-[0.55] transition-opacity duration-200 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 ${shown ? 'opacity-100' : 'opacity-0'}`} />
                            )}
                            <Icon size={28} aria-hidden="true" className="relative mb-auto" />
                            <h3 className={`relative font-serif text-2xl font-semibold ${shown ? 'text-white' : ''}`}>{title}</h3>
                            <p className={`relative text-sm ${shown ? 'text-white' : 'text-stone-600 dark:text-stone-400'}`}>{text}</p>
                        </>
                    );
                    return photo ? (
                        <button key={title} type="button" aria-pressed={shown} onClick={() => setOpen(shown ? '' : title)}
                            className={`press ${tile} [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:[&_p]:text-white`}>
                            {content}
                        </button>
                    ) : (
                        <div key={title} className={tile}>{content}</div>
                    );
                })}
            </div>
        </Section>
    );
};

export default AboutSection;
