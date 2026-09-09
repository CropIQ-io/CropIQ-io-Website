import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { useI18n, LANGS } from '../i18n';

interface HeaderProps {
    navigate: (page: string, hash?: string) => void;
}

const GlobeIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);

const Header: React.FC<HeaderProps> = ({ navigate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const { lang, setLang, t } = useI18n();
    const current = LANGS.find(l => l.code === lang) || LANGS[0];

    const handleNavClick = (page: string, hash?: string) => {
        navigate(page, hash);
        setIsOpen(false);
        if (hash) {
            setActiveSection(hash);
        } else {
            setActiveSection('home');
        }
    }

    const navLinks = [
        { key: 'nav.problem', hash: '#the-problem' },
        { key: 'nav.agents', hash: '#ai-agents' },
        { key: 'nav.how', hash: '#how-it-works' },
        { key: 'nav.traction', hash: '#traction' },
    ];

    // Simple scroll spy to update active section
    useEffect(() => {
        const handleScroll = () => {
            const sections = navLinks.map(l => l.hash.replace('#', '')).concat(['home']);
            let current = 'home';

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100) {
                        current = `#${section}`;
                    }
                }
            }
            setActiveSection(current === '#home' ? 'home' : current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="bg-white shadow-md fixed w-full z-50">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left: Logo */}
                    <div className="flex-1 flex items-center justify-start min-w-[140px]">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); handleNavClick('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                            className="flex items-center hover:opacity-80 transition shrink-0"
                        >
                            <Logo />
                        </a>
                    </div>

                    {/* Center: Nav links */}
                    <nav className="hidden xl:flex items-center justify-center space-x-6 px-4">
                        {navLinks.map((link) => (
                             <a
                                key={link.key}
                                href={link.hash || '#'}
                                onClick={(e) => { e.preventDefault(); handleNavClick('home', link.hash); }}
                                className={`transition duration-300 font-bold text-xs uppercase tracking-widest whitespace-nowrap ${activeSection === link.hash ? 'text-brand-green-500' : 'text-gray-500 hover:text-brand-green-400'}`}
                            >
                                {t(link.key)}
                            </a>
                        ))}
                        <a
                            href="/predict/"
                            className="border-2 border-brand-green-500 text-brand-green-600 hover:bg-brand-green-500 hover:text-white font-bold text-xs uppercase tracking-widest whitespace-nowrap py-1.5 px-4 rounded-full transition duration-300"
                        >
                            PredictionAI
                        </a>
                        <a
                            href="/agents/"
                            className="border-2 border-brand-green-500 text-brand-green-600 hover:bg-brand-green-500 hover:text-white font-bold text-xs uppercase tracking-widest whitespace-nowrap py-1.5 px-4 rounded-full transition duration-300"
                        >
                            CropIQ Agents
                        </a>
                    </nav>

                    {/* Right: Language + CTA / Mobile Menu */}
                    <div className="flex-1 flex items-center justify-end gap-3 min-w-[140px]">
                        {/* Language switcher (desktop) */}
                        <div className="relative hidden xl:block">
                            <button
                                onClick={() => setLangOpen(o => !o)}
                                className="flex items-center gap-1.5 text-gray-600 hover:text-brand-green-500 font-bold text-xs uppercase tracking-widest px-3 py-2 rounded-full border border-gray-200 hover:border-brand-green-400 transition"
                                aria-label="Change language"
                            >
                                <GlobeIcon /> {current.short}
                                <svg className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                            </button>
                            {langOpen && (
                                <div className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                                    {LANGS.map(l => (
                                        <button
                                            key={l.code}
                                            onClick={() => { setLang(l.code); setLangOpen(false); }}
                                            className={`w-full text-left px-4 py-2 text-sm font-semibold flex items-center justify-between transition ${lang === l.code ? 'text-brand-green-600 bg-brand-green-50' : 'text-gray-600 hover:bg-gray-50'}`}
                                        >
                                            {l.label} <span className="text-[10px] text-gray-400 font-mono">{l.short}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <a
                            href="#contact"
                            onClick={(e) => { e.preventDefault(); handleNavClick('home', '#contact'); }}
                            className="hidden xl:inline-block bg-brand-green-500 hover:bg-brand-green-600 text-white font-bold py-2.5 px-6 rounded-full transition duration-300 whitespace-nowrap text-sm shadow-md"
                        >
                            {t('nav.contact')}
                        </a>
                        <div className="xl:hidden">
                            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 focus:outline-none p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                    {isOpen ? <path d="M6 18L18 6M6 6l12 12"></path> : <path d="M4 6h16M4 12h16M4 18h16"></path>}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
                {isOpen && (
                    <div className="xl:hidden mt-4">
                        <nav className="flex flex-col space-y-2">
                             {navLinks.map((link) => (
                                <a
                                     key={link.key}
                                     href={link.hash || '#'}
                                     onClick={(e) => { e.preventDefault(); handleNavClick('home', link.hash); }}
                                     className={`py-3 px-4 rounded transition duration-300 block font-bold uppercase tracking-widest text-xs ${activeSection === link.hash ? 'bg-brand-green-50 text-brand-green-600' : 'text-gray-600 hover:bg-gray-50'}`}
                                 >
                                     {t(link.key)}
                                 </a>
                            ))}
                            <a href="/predict/" className="border-2 border-brand-green-500 text-brand-green-600 font-bold uppercase tracking-widest text-xs py-3 px-4 rounded-full transition duration-300 text-center mt-2">
                                PredictionAI
                            </a>
                            <a href="/agents/" className="border-2 border-brand-green-500 text-brand-green-600 font-bold uppercase tracking-widest text-xs py-3 px-4 rounded-full transition duration-300 text-center mt-2">
                                CropIQ Agents
                            </a>
                            <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('home', '#contact'); }} className="bg-brand-green-500 hover:bg-brand-green-600 text-white font-semibold py-2 px-4 rounded-full transition duration-300 text-center mt-2">
                                {t('nav.contact')}
                            </a>
                            {/* Language options (mobile) */}
                            <div className="pt-3 mt-2 border-t border-gray-100">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-4 mb-2">Language</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {LANGS.map(l => (
                                        <button
                                            key={l.code}
                                            onClick={() => setLang(l.code)}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold text-left transition ${lang === l.code ? 'bg-brand-green-50 text-brand-green-600 border border-brand-green-200' : 'text-gray-600 bg-gray-50 hover:bg-gray-100'}`}
                                        >
                                            {l.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
