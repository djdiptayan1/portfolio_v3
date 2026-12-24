import React, { useState, useEffect } from 'react';
import { fetchFromApi } from '../../lib/api';
import { EMAIL } from '../../lib/contact';

const LABELS = { github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', resume: 'Resume' };

const Footer = () => {
    const [socials, setSocials] = useState([]);

    useEffect(() => {
        fetchFromApi('/socials').then((data) => setSocials(data || []));
    }, []);

    const link = 'text-sm text-stone-600 hover:text-stone-950 hover:underline underline-offset-4 dark:text-stone-400 dark:hover:text-white';

    return (
        <footer className="mt-16 border-t border-stone-900/10 dark:border-white/10">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="font-serif text-2xl font-semibold" translate="no">Diptayan Jash</p>
                    <a href={`mailto:${EMAIL}`} className={`${link} normal-case`}>{EMAIL}</a>
                </div>
                <div className="flex flex-wrap gap-6">
                    {socials.map((s) => (
                        <a key={s._id} href={s.url} target="_blank" rel="noopener noreferrer" className={link}>{LABELS[s.name] || s.name}</a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
