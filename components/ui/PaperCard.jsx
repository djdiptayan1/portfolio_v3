import React from 'react';

const PaperCard = ({ children, className = '', ...props }) => (
    <div className={`relative overflow-clip rounded-xl border border-stone-900/10 bg-white dark:border-white/10 dark:bg-[#2a2927] ${className}`} {...props}>
        {children}
    </div>
);

export default PaperCard;
