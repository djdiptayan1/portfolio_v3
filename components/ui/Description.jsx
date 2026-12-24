import React from 'react';

// Experience text from the API: plain paragraphs, with "• " lines rendered as a real list.
const Description = ({ text = '' }) => {
    const lines = text.split('\n').filter(Boolean);
    const bullets = lines.filter((l) => l.startsWith('•'));

    return (
        <div className="max-w-2xl space-y-4 leading-relaxed text-stone-700 dark:text-stone-300">
            {lines.filter((l) => !l.startsWith('•')).map((l) => <p key={l}>{l}</p>)}
            {bullets.length > 0 && (
                <ul className="list-disc space-y-2 pl-5 marker:text-stone-400">
                    {bullets.map((l) => <li key={l}>{l.slice(1).trim()}</li>)}
                </ul>
            )}
        </div>
    );
};

export default Description;
