import React from 'react';

const NoCover = ({ title }) => (
    <div aria-hidden="true" translate="no" className="flex aspect-[16/10] items-center justify-center bg-stone-100 p-6 text-center font-mono text-lg dark:bg-white/5">
        [ {title.split(' — ')[0]} ]
    </div>
);

export default NoCover;
