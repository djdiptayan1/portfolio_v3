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

const Navbar = () => {
    const { darkMode, toggleTheme } = useTheme();
    const { pathname } = useRouter();
    const [open, setOpen] = useState(false);
    const icon = 'press flex size-11 items-center justify-center rounded-lg text-stone-600 dark:text-stone-300';
    const link = (item) => `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${pathname === item.path
        ? 'bg-stone-900/8 text-stone-950 dark:bg-white/10 dark:text-white'
        : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}`;

    return (
        <header className="fixed top-0 z-40 w-full border-b border-stone-900/8 bg-[#fdfbf7]/85 backdrop-blur-md dark:border-white/8 dark:bg-[#121212]/85">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                <Link href="/" translate="no" className="font-serif text-2xl font-semibold tracking-tight">
                    Diptayan Jash
                </Link>
                <div className="flex items-center gap-1">
                    <div className="hidden gap-1 md:flex">
                        {LINKS.map((item) => (
                            <Link key={item.path} href={item.path} className={link(item)} aria-current={pathname === item.path ? 'page' : undefined}>
                                {item.name}
                            </Link>
                        ))}
                    </div>
                    <button type="button" onClick={toggleTheme} className={icon} aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
                        {darkMode ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
                    </button>
                    <button type="button" onClick={() => setOpen(!open)} className={`${icon} md:hidden`} aria-label="Menu" aria-expanded={open}>
                        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                    </button>
                </div>
            </nav>
            {open && (
                <div className="flex flex-col gap-1 border-t border-stone-900/8 bg-[#fdfbf7] px-4 py-3 md:hidden dark:border-white/8 dark:bg-[#121212]">
                    {LINKS.map((item) => (
                        <Link key={item.path} href={item.path} onClick={() => setOpen(false)} className={`${link(item)} py-3`}>
                            {item.name}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Navbar;
