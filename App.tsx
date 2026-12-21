import React, { useState } from 'react';
import { ArrowUpRight, Leaf, Sprout, ShoppingBasket, Camera } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import heroFarmImg from './src/assets/images/cropiq_hero_farm_1797844334267.jpg';
import leafDetectionImg from './src/assets/images/cropiq_leaf_detection_black_farmer_1797845561771.jpg';
import marketplaceImg from './src/assets/images/cropiq_organic_marketplace_1797844336204.jpg';

const PREDICTION_AI_URL = 'https://cropiq.org/predict/';
const MARKETPLACE_URL = 'https://cropiq.org/agents/';
const LINKTREE_URL = 'https://linktr.ee/cropiq';

const App: React.FC = () => {
    const [heroImgFailed, setHeroImgFailed] = useState(false);
    const [detectionImgFailed, setDetectionImgFailed] = useState(false);
    const [marketImgFailed, setMarketImgFailed] = useState(false);

    const navigate = (_targetPage: string, hash?: string) => {
        if (hash) {
            const element = document.querySelector(hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div id="top" className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#1A2921]">
            <Header navigate={navigate} />

            <main className="flex-1">
                {/* 1. Hero — Crisp, unmistakable direction to Disease Detection & Marketplace */}
                <section className="relative bg-[#0E2017] text-white overflow-hidden">
                    <div className="absolute inset-0">
                        {!heroImgFailed ? (
                            <img
                                src={heroFarmImg}
                                alt="Rows of healthy green vegetable crops at sunrise"
                                referrerPolicy="no-referrer"
                                onError={() => setHeroImgFailed(true)}
                                className="w-full h-full object-cover object-center"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#0E2017] via-[#163626] to-[#0E2017]" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E2017]/95 via-[#0E2017]/75 to-[#0E2017]/60" />
                    </div>

                    <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32 lg:py-36">
                        <div className="max-w-2xl">
                            <p className="text-sm font-medium text-[#A9E8B8] tracking-wide mb-5">
                                Funded by UNDP Youth4Climate
                            </p>

                            <h1
                                className="font-bold text-white tracking-tight leading-[1.1] mb-6"
                                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
                            >
                                Detect plant diseases. Buy organic. Sell your harvest.
                            </h1>

                            <p className="text-base md:text-lg text-[#D5E1DA] leading-relaxed max-w-xl mb-10">
                                CropIQ focuses on two simple tools for farmers: AI plant disease detection to catch problems early, and a marketplace for organic treatments and fresh produce.
                            </p>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                                <a
                                    href={PREDICTION_AI_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-[#44D368] hover:bg-[#38be59] text-[#0E2017] font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap"
                                >
                                    <span>Open Prediction AI</span>
                                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                                </a>
                                <a
                                    href={MARKETPLACE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 border border-white/35 hover:border-white hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap"
                                >
                                    <span>Go to Marketplace</span>
                                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. The Two Core Tools — Clean, balanced side-by-side layout */}
                <section id="tools" className="py-20 md:py-28 bg-[#FAFBF9]">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="max-w-2xl mb-12 md:mb-14">
                            <h2
                                className="font-bold text-[#13231C] tracking-tight leading-tight mb-3"
                                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.375rem)' }}
                            >
                                Everything you need in two places
                            </h2>
                            <p className="text-base text-[#4A5E53] leading-relaxed">
                                Choose whether you want to check a crop leaf for disease or visit the marketplace to buy organic remedies and sell your produce.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                            {/* Card 1: Plant Disease Detection */}
                            <article
                                id="disease-detection"
                                className="scroll-mt-24 bg-white border border-[#DCE4DE] rounded-2xl overflow-hidden flex flex-col"
                            >
                                <div className="aspect-[4/3] w-full bg-[#EDF3EE] overflow-hidden">
                                    {!detectionImgFailed ? (
                                        <img
                                            src={leafDetectionImg}
                                            alt="Farmer holding a smartphone to inspect a green tomato leaf for signs of plant disease"
                                            referrerPolicy="no-referrer"
                                            onError={() => setDetectionImgFailed(true)}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E7F3EA] to-[#D4E9DA] text-[#1E8235]">
                                            <Camera className="w-10 h-10" />
                                            <span className="text-sm font-medium">Plant Disease Detection</span>
                                        </div>
                                    )}
                                </div>

                                <div className="p-7 md:p-8 flex flex-col flex-1">
                                    <p className="text-xs font-medium text-[#1E8235] tracking-wide mb-2">
                                        01 · Prediction AI
                                    </p>
                                    <h3 className="text-2xl font-bold text-[#13231C] tracking-tight mb-3">
                                        Plant Disease Detection
                                    </h3>
                                    <p className="text-[15px] text-[#4A5E53] leading-relaxed mb-6">
                                        Take a clear photo of an affected leaf to identify common crop diseases quickly and get practical treatment guidance before damage spreads.
                                    </p>

                                    <ul className="space-y-3 text-sm text-[#2D3E35] mb-8">
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E8235] shrink-0" aria-hidden="true" />
                                            <span>Fast leaf photo check from your phone or computer</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E8235] shrink-0" aria-hidden="true" />
                                            <span>Clear disease name with easy-to-follow next steps</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E8235] shrink-0" aria-hidden="true" />
                                            <span>Recommended organic solutions to protect healthy crops</span>
                                        </li>
                                    </ul>

                                    <div className="mt-auto pt-6 border-t border-[#EDF2EE]">
                                        <a
                                            href={PREDICTION_AI_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#13231C] hover:bg-[#1E8235] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
                                        >
                                            <span>Open Prediction AI</span>
                                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                                        </a>
                                    </div>
                                </div>
                            </article>

                            {/* Card 2: Marketplace */}
                            <article
                                id="marketplace"
                                className="scroll-mt-24 bg-white border border-[#DCE4DE] rounded-2xl overflow-hidden flex flex-col"
                            >
                                <div className="aspect-[4/3] w-full bg-[#EDF3EE] overflow-hidden">
                                    {!marketImgFailed ? (
                                        <img
                                            src={marketplaceImg}
                                            alt="Baskets of freshly harvested tomatoes and peppers alongside organic fertilizers and plant care remedies"
                                            referrerPolicy="no-referrer"
                                            onError={() => setMarketImgFailed(true)}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E7F3EA] to-[#D4E9DA] text-[#1E8235]">
                                            <ShoppingBasket className="w-10 h-10" />
                                            <span className="text-sm font-medium">Organic &amp; Produce Marketplace</span>
                                        </div>
                                    )}
                                </div>

                                <div className="p-7 md:p-8 flex flex-col flex-1">
                                    <p className="text-xs font-medium text-[#1E8235] tracking-wide mb-2">
                                        02 · Direct Trade
                                    </p>
                                    <h3 className="text-2xl font-bold text-[#13231C] tracking-tight mb-3">
                                        Organic &amp; Produce Marketplace
                                    </h3>
                                    <p className="text-[15px] text-[#4A5E53] leading-relaxed mb-6">
                                        Find organic fertilizers and natural remedies for the plant diseases you encounter, and sell your harvested farm produce directly.
                                    </p>

                                    <ul className="space-y-3 text-sm text-[#2D3E35] mb-8">
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E8235] shrink-0" aria-hidden="true" />
                                            <span>Buy organic fertilizers and natural disease treatments</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E8235] shrink-0" aria-hidden="true" />
                                            <span>List and sell fresh farm produce directly to buyers</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E8235] shrink-0" aria-hidden="true" />
                                            <span>Move smoothly from disease diagnosis to treatment</span>
                                        </li>
                                    </ul>

                                    <div className="mt-auto pt-6 border-t border-[#EDF2EE]">
                                        <a
                                            href={MARKETPLACE_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#13231C] hover:bg-[#1E8235] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
                                        >
                                            <span>Visit Marketplace</span>
                                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>

                        {/* Quiet 3-step guide strip */}
                        <div className="mt-14 pt-10 border-t border-[#DCE4DE] grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <p className="text-sm font-semibold text-[#13231C] mb-1.5 flex items-center gap-2">
                                    <Leaf className="w-4 h-4 text-[#1E8235] shrink-0" />
                                    <span>1. Check your crop</span>
                                </p>
                                <p className="text-sm text-[#4A5E53] leading-relaxed">
                                    Upload a leaf photo in the Prediction AI tool to spot plant diseases early.
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-[#13231C] mb-1.5 flex items-center gap-2">
                                    <Sprout className="w-4 h-4 text-[#1E8235] shrink-0" />
                                    <span>2. Treat organically</span>
                                </p>
                                <p className="text-sm text-[#4A5E53] leading-relaxed">
                                    Get organic fertilizers and natural solutions directly from the marketplace.
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-[#13231C] mb-1.5 flex items-center gap-2">
                                    <ShoppingBasket className="w-4 h-4 text-[#1E8235] shrink-0" />
                                    <span>3. Sell your produce</span>
                                </p>
                                <p className="text-sm text-[#4A5E53] leading-relaxed">
                                    List your healthy harvest on the marketplace so buyers can reach you easily.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Funding & Key Links */}
                <section id="about" className="scroll-mt-20 py-16 md:py-20 bg-white border-t border-[#E5EBE7]">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
                            <div className="md:col-span-7">
                                <p className="text-xs font-medium text-[#1E8235] tracking-wide mb-2">
                                    Funding &amp; Support
                                </p>
                                <h2 className="text-2xl md:text-3xl font-bold text-[#13231C] tracking-tight mb-4">
                                    Funded by UNDP Youth4Climate
                                </h2>
                                <p className="text-[15px] text-[#4A5E53] leading-relaxed max-w-xl">
                                    CropIQ is funded by UNDP Youth4Climate, supported by the United Nations Development Programme and the Government of Italy to help farmers prevent crop losses, use safer organic treatments, and reach fairer markets.
                                </p>
                            </div>

                            <div className="md:col-span-5 md:pl-8 md:border-l border-[#E5EBE7]">
                                <p className="text-xs font-medium text-[#4A5E53] tracking-wide mb-4">
                                    Quick Links
                                </p>
                                <ul className="divide-y divide-[#EDF2EE]">
                                    <li>
                                        <a
                                            href={PREDICTION_AI_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="py-3 flex items-center justify-between text-sm font-medium text-[#13231C] hover:text-[#1E8235] transition-colors"
                                        >
                                            <span>Prediction AI App</span>
                                            <ArrowUpRight className="w-4 h-4 text-[#4A5E53]" />
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href={MARKETPLACE_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="py-3 flex items-center justify-between text-sm font-medium text-[#13231C] hover:text-[#1E8235] transition-colors"
                                        >
                                            <span>Organic &amp; Produce Marketplace</span>
                                            <ArrowUpRight className="w-4 h-4 text-[#4A5E53]" />
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href={LINKTREE_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="py-3 flex items-center justify-between text-sm font-medium text-[#13231C] hover:text-[#1E8235] transition-colors"
                                        >
                                            <span>Social Media &amp; Contact Links</span>
                                            <ArrowUpRight className="w-4 h-4 text-[#4A5E53]" />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer navigate={navigate} />
        </div>
    );
};

export default App;
