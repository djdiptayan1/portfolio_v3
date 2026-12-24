import React from 'react';
import { Globe, Camera, Coffee, MessageCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import PaperCard from '../ui/PaperCard';

// To show a photo, put it in public/photos and set e.g. photo: '/photos/travel.jpg'.
const INTERESTS = [
    { title: 'Traveller', text: 'Exploring new cultures', Icon: Globe, photo: '' },
    { title: 'Photographer', text: 'Capturing moments', Icon: Camera, photo: '' },
    { title: 'Foodie', text: 'Taste is universal', Icon: Coffee, photo: '' },
    { title: 'Connector', text: 'Talking to people', Icon: MessageCircle, photo: '' },
];

const AboutSection = () => {
    const { darkMode } = useTheme();

    return (
        <section className="py-16 md:py-24 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Bio Card - Spans 2 columns */}
                <PaperCard className="md:col-span-2 p-8 md:p-10 flex flex-col justify-center">
                    <h2 className={`font-serif text-3xl italic mb-6 ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
                        Beyond the Code
                    </h2>
                    <div className={`h-1 w-12 mb-6 ${darkMode ? 'bg-stone-700' : 'bg-stone-300'}`}></div>
                    <p className={`text-lg leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                        I travel, shoot photos, eat everything and talk to strangers.
                        It&apos;s how I learn what people actually need.
                    </p>
                </PaperCard>

                {/* Interest Cards */}
                {INTERESTS.map(({ title, text, Icon, photo }) => (
                    <PaperCard key={title} className="flex flex-col items-center justify-center text-center">
                        {photo && <img src={photo} alt={title} className="w-full h-40 object-cover" />}
                        <div className="p-6 flex flex-col items-center gap-4">
                            {!photo && <Icon size={24} />}
                            <div>
                                <h3 className={`font-serif text-lg ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>{title}</h3>
                                <p className={`text-xs mt-1 ${darkMode ? 'text-stone-400' : 'text-stone-500'}`}>{text}</p>
                            </div>
                        </div>
                    </PaperCard>
                ))}
            </div>
        </section>
    );
};

export default AboutSection;
