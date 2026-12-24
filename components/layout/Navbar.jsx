import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const LINKS = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Contact', path: '/contact' },
];

// Floating terminal-style bar.
const Navbar = () => {
    const { darkMode, toggleTheme } = useTheme();
    const { pathname } = useRouter();
    const [open, setOpen] = useState(false);
    const icon = 'press flex size-10 items-center justify-center rounded-full hover:bg-stone-900/8 dark:hover:bg-white/10';

    return (
        <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
            {/* A tap anywhere outside closes the menu. */}
            {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 md:hidden" />}
            <div className="relative mx-auto max-w-4xl overflow-clip rounded-[1.75rem] border border-stone-900/12 bg-[#faf9f5]/80 font-mono text-sm shadow-lg shadow-stone-900/8 backdrop-blur-xl dark:border-white/12 dark:bg-[#2a2927]/80 dark:shadow-black/40">
                <nav aria-label="Main" className="flex h-14 items-center justify-between gap-2 pl-5 pr-2">
                    <Link href="/" translate="no" onClick={() => setOpen(false)} className="group whitespace-nowrap font-semibold">
                        <span aria-hidden="true" className="mr-2 inline-block text-accent transition-transform duration-200 group-hover:translate-x-1 dark:text-accent-light">&gt;_</span>
                        diptayan
                    </Link>
                    <div className="flex items-center gap-1">
                        <div className="hidden items-center gap-1 md:flex">
                            {LINKS.slice(1, 3).map((item) => {
                                const active = pathname === item.path;
                                return (
                                    <Link key={item.path} href={item.path} aria-current={active ? 'page' : undefined}
                                        className={`press rounded-full px-4 py-2 ${active ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'hover:bg-stone-900/8 dark:hover:bg-white/10'}`}>
                                        <span aria-hidden="true" className="opacity-50">/</span>{item.name.toLowerCase()}
                                    </Link>
                                );
                            })}
                        </div>
                        <button type="button" onClick={toggleTheme} className={icon} aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
                            {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                        </button>
                        <Link href="/contact" onClick={() => setOpen(false)} aria-current={pathname === '/contact' ? 'page' : undefined}
                            className="press whitespace-nowrap rounded-full bg-accent-light px-4 py-2 font-semibold text-[#141413] hover:bg-[#e58c6d]">
                            Hire me
                        </Link>
                        <button type="button" onClick={() => setOpen(!open)} className={`${icon} md:hidden`} aria-label="Menu" aria-expanded={open}>
                            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                        </button>
                    </div>
                </nav>
                {open && (
                    <div className="flex flex-col border-t border-stone-900/10 p-2 md:hidden dark:border-white/10">
                        {LINKS.map((item) => (
                            <Link key={item.path} href={item.path} onClick={() => setOpen(false)} aria-current={pathname === item.path ? 'page' : undefined}
                                className={`press rounded-2xl px-4 py-3 font-serif text-2xl ${pathname === item.path ? 'text-accent dark:text-accent-light' : ''}`}>
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;
