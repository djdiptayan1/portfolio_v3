import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Github, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import Badge from './ui/Badge';

const ProjectModal = ({ project, isOpen, onClose }) => {
    const { darkMode } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [zoomedImage, setZoomedImage] = useState(null);

    // Ensure component is mounted before creating portal (client-side only)
    useEffect(() => {
        setMounted(true);
    }, []);

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setZoomedImage(prev => {
                    if (prev) return null;
                    onClose();
                    return prev;
                });
            } else if (e.key === 'ArrowLeft') {
                setZoomedImage(prev => {
                    if (!project?.images) return prev;
                    const idx = project.images.indexOf(prev);
                    if (idx > 0) return project.images[idx - 1];
                    return prev;
                });
            } else if (e.key === 'ArrowRight') {
                setZoomedImage(prev => {
                    if (!project?.images) return prev;
                    const idx = project.images.indexOf(prev);
                    if (idx !== -1 && idx < project.images.length - 1) return project.images[idx + 1];
                    return prev;
                });
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, project]);

    // Reset zoom state when modal closes
    useEffect(() => {
        if (!isOpen) setZoomedImage(null);
    }, [isOpen]);

    if (!isOpen || !project || !mounted) return null;

    const galleryIndex = project.images ? project.images.indexOf(zoomedImage) : -1;
    const hasPrev = galleryIndex > 0;
    const hasNext = galleryIndex !== -1 && galleryIndex < project.images.length - 1;

    const modalContent = (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop with blur */}
            <div
                className="absolute inset-0 bg-stone-900/30 backdrop-blur-md transition-opacity duration-300"
                onClick={onClose}
            />

            {/* Window Container */}
            <div
                className={`
                    relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col
                    transform transition-all duration-300 scale-100 opacity-100 backdrop-blur-2xl
                    ${darkMode
                        ? 'bg-[#1c1c1e]/85 border border-white/10 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)]'
                        : 'bg-white/80 border border-white/40 shadow-[0_0_50px_-12px_rgba(0,0,0,0.25)]'
                    }
                `}
                onClick={(e) => e.stopPropagation()}
            >
                {/* macOS Title Bar */}
                <div className={`
                    h-11 px-4 flex items-center justify-between shrink-0 border-b backdrop-blur-xl z-10
                    ${darkMode ? 'bg-white/5 border-white/5' : 'bg-white/40 border-black/5'}
                `}>
                    <div className="flex gap-2 group">
                        <button
                            onClick={onClose}
                            className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e] flex items-center justify-center hover:brightness-90 transition-all"
                            aria-label="Close"
                        >
                            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#5c0002]">✕</span>
                        </button>
                        <div className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#d89e24] flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#995700]">−</span>
                        </div>
                        <div className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29] flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#006500]">＋</span>
                        </div>
                    </div>
                    <div className={`text-xs font-medium tracking-wide opacity-80 ${darkMode ? 'text-stone-300' : 'text-stone-600'}`}>
                        {project.title}
                    </div>
                    <div className="w-14" /> {/* Spacer for centering title */}
                </div>

                {/* Content Scrollable Area */}
                <div className="overflow-y-auto flex-1 custom-scrollbar">
                    {/* Hero Image */}
                    <div className="relative h-64 sm:h-80 w-full bg-stone-100 dark:bg-stone-800">
                        {project.coverImage ? (
                            <div
                                className="relative w-full h-full cursor-zoom-in group"
                                onClick={() => setZoomedImage(project.coverImage)}
                            >
                                <Image
                                    src={project.coverImage}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                />
                                {/* <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                    <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-black px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase shadow-xl backdrop-blur-sm transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                        Click to Expand
                                    </span>
                                </div> */}
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full opacity-20">
                                <span className="text-4xl font-serif italic">No Image</span>
                            </div>
                        )}

                        {/* Floating Links */}
                        <div className="absolute bottom-4 right-4 flex gap-2 pointer-events-none">
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="p-2 bg-white/90 backdrop-blur text-black rounded-full shadow-lg hover:scale-110 transition-transform pointer-events-auto">
                                    <Github size={20} />
                                </a>
                            )}
                            {project.website && (
                                <a href={project.website} target="_blank" rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="p-2 bg-black/90 backdrop-blur text-white rounded-full shadow-lg hover:scale-110 transition-transform pointer-events-auto">
                                    <ExternalLink size={20} />
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="p-8">
                        {/* Header Info */}
                        <div className="mb-8">
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className={`text-xs font-bold tracking-wider uppercase px-2 py-1 rounded ${darkMode ? 'bg-stone-800 text-stone-300' : 'bg-stone-100 text-stone-600'}`}>
                                    {project.type}
                                </span>
                                {project.feature && (
                                    <span className="text-xs font-bold tracking-wider uppercase px-2 py-1 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200">
                                        Featured
                                    </span>
                                )}
                            </div>

                            <h2 className={`text-3xl sm:text-4xl font-serif mb-4 ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                                {project.title}
                            </h2>

                            {/* <div className="flex flex-wrap gap-2">
                                {project.technologies?.map((tech, idx) => (
                                    <Badge key={idx}>{tech}</Badge>
                                ))}
                            </div> */}
                        </div>

                        {/* Main Content Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                                <div>
                                    <h3 className={`text-lg font-medium mb-3 flex items-center gap-2 ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
                                        Overview
                                    </h3>
                                    <p className={`leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                                        {project.description}
                                    </p>
                                </div>

                                {project.motivation && (
                                    <div>
                                        <h3 className={`text-lg font-medium mb-3 flex items-center gap-2 ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
                                            Motivation
                                        </h3>
                                        <p className={`leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                                            {project.motivation}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Sidebar Info */}
                            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800/50' : 'bg-stone-50'}`}>
                                <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 ${darkMode ? 'text-stone-500' : 'text-stone-400'}`}>
                                    Project Details
                                </h3>
                                <div className="space-y-5">
                                    {/* Tech Stack */}
                                    {project.technologies && project.technologies.length > 0 && (
                                        <div>
                                            <div className={`text-xs mb-2 ${darkMode ? 'text-stone-500' : 'text-stone-500'}`}>Tech Stack</div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.technologies.map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`text-xs px-2 py-1 rounded-md ${darkMode ? 'bg-stone-700/50 text-stone-300' : 'bg-stone-200/70 text-stone-700'}`}
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Project Type */}
                                    {project.type && (
                                        <div>
                                            <div className={`text-xs mb-1 ${darkMode ? 'text-stone-500' : 'text-stone-500'}`}>Category</div>
                                            <div className={`text-sm ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>{project.type}</div>
                                        </div>
                                    )}

                                    {/* Links Section */}
                                    <div className="pt-3 border-t border-stone-200/20 dark:border-stone-700/30 space-y-3">
                                        <div className={`text-xs ${darkMode ? 'text-stone-500' : 'text-stone-500'}`}>Links</div>

                                        {project.website && (
                                            <a
                                                href={project.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 text-sm hover:underline ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
                                            >
                                                <ExternalLink size={14} />
                                                <span>Live Demo</span>
                                            </a>
                                        )}

                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 text-sm hover:underline ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}
                                            >
                                                <Github size={14} />
                                                <span>Source Code</span>
                                            </a>
                                        )}

                                        {project.appstore && (
                                            <a
                                                href={project.appstore}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 text-sm hover:underline ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}
                                            >
                                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                                </svg>
                                                <span>App Store</span>
                                            </a>
                                        )}

                                        {project.playstore && (
                                            <a
                                                href={project.playstore}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 text-sm hover:underline ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}
                                            >
                                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                                </svg>
                                                <span>Play Store</span>
                                            </a>
                                        )}

                                        {project.testflight && (
                                            <a
                                                href={project.testflight}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 text-sm hover:underline ${darkMode ? 'text-orange-400' : 'text-orange-600'}`}
                                            >
                                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                                </svg>
                                                <span>TestFlight</span>
                                            </a>
                                        )}

                                        {!project.website && !project.github && !project.appstore && !project.playstore && !project.testflight && (
                                            <span className={`text-sm ${darkMode ? 'text-stone-500' : 'text-stone-400'}`}>No links available</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Images Gallery if available */}
                        {project.images && project.images.length > 0 && (
                            <div className="mt-12 pt-8 border-t border-stone-200 dark:border-stone-800">
                                <h3 className={`text-xl font-serif mb-6 ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
                                    Gallery
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {project.images.map((img, idx) => (
                                        <div
                                            key={idx}
                                            className="relative h-48 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-800 cursor-zoom-in group"
                                            onClick={() => setZoomedImage(img)}
                                        >
                                            <Image
                                                src={img}
                                                alt={`${project.title} screenshot ${idx + 1}`}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            {/* <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                                <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-black px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-xl backdrop-blur-sm transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                                    Expand View
                                                </span>
                                            </div> */}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Lightbox / Zoom Overlay */}
            <div
                className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md transition-opacity duration-300 ${zoomedImage ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setZoomedImage(null)}
            >
                <button
                    className="absolute top-6 right-6 z-[110] p-3 text-white/50 hover:text-white bg-black/20 hover:bg-white/10 rounded-full transition-all hover:scale-110"
                    onClick={(e) => { e.stopPropagation(); setZoomedImage(null); }}
                    aria-label="Close zoomed image"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {hasPrev && (
                    <button
                        className="absolute left-4 sm:left-8 z-[110] p-3 text-white/50 hover:text-white bg-black/20 hover:bg-white/10 rounded-full transition-all hover:scale-110"
                        onClick={(e) => {
                            e.stopPropagation();
                            setZoomedImage(project.images[galleryIndex - 1]);
                        }}
                        aria-label="Previous image"
                    >
                        <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                )}

                {hasNext && (
                    <button
                        className="absolute right-4 sm:right-8 z-[110] p-3 text-white/50 hover:text-white bg-black/20 hover:bg-white/10 rounded-full transition-all hover:scale-110"
                        onClick={(e) => {
                            e.stopPropagation();
                            setZoomedImage(project.images[galleryIndex + 1]);
                        }}
                        aria-label="Next image"
                    >
                        <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                )}

                <div
                    className={`relative w-[95vw] h-[90vh] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${zoomedImage ? 'scale-100' : 'scale-95'
                        }`}
                >
                    {zoomedImage && (
                        <Image
                            src={zoomedImage}
                            alt="Expanded view"
                            fill
                            className="object-contain"
                            sizes="100vw"
                        />
                    )}
                </div>
            </div>

        </div>
    );

    return createPortal(modalContent, document.body);
};

export default ProjectModal;
