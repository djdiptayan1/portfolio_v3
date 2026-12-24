import React from 'react';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';

const Layout = ({ children, socials }) => (
    <div className="min-h-screen overflow-x-clip font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-stone-900 focus:px-4 focus:py-2 focus:text-white">
            Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto min-h-screen max-w-6xl px-6 pt-20">
            {children}
        </main>
        <Footer socials={socials} />
    </div>
);

export default Layout;
