import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const APP_URL = 'https://cropiq.org/predict/';

interface HeaderProps {
    navigate: (page: string, hash?: string) => void;
}

const Header: React.FC<HeaderProps> = ({ navigate }) => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Disease Detection', hash: '#disease-detection' },
        { name: 'Marketplace', hash: '#marketplace' },
        { name: 'About', hash: '#about' },
    ];

    const handleNavClick = (hash?: string) => {
        navigate('home', hash);
        setIsOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5EBE7]">
            <div className="max-w-6xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-8">
                {/* Zone 1: Single-element brand wordmark */}
                <a
                    href="#top"
                    onClick={(e) => {
                        e.preventDefault();
                        handleNavClick();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="whitespace-nowrap shrink-0 inline-flex items-center pt-1.5 hover:opacity-85 transition-opacity"
                    aria-label="CropIQ home"
                >
                    <Logo size="md" />
                </a>

                {/* Zone 2: Clean single-line text navigation links */}
                <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
                    {navLinks.map((link) => (
                        <a
                            key={link.hash}
                            href={link.hash}
                            onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(link.hash);
                            }}
                            className="text-sm font-medium text-[#3B4E44] hover:text-[#13231C] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E8235]"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Zone 3: Single primary action */}
                <div className="flex items-center gap-3 shrink-0">
                    <a
                        href={APP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:inline-flex items-center justify-center bg-[#13231C] hover:bg-[#1E8235] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                        Open App
                    </a>

                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#13231C] hover:bg-[#F2F6F3] transition-colors"
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white border-t border-[#E5EBE7]">
                    <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
                        {navLinks.map((link) => (
                            <a
                                key={link.hash}
                                href={link.hash}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(link.hash);
                                }}
                                className="py-3 text-base font-medium text-[#1A2921] hover:text-[#1E8235] transition-colors border-b border-[#F0F4F1]"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href={APP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="mt-3 inline-flex items-center justify-center bg-[#13231C] hover:bg-[#1E8235] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                        >
                            Open App
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;