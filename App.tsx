import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FeatureCard from './components/FeatureCard';
import { LeafIcon, MicroscopeIcon, GlobeIcon, UsersIcon, ShieldCheckIcon, CheckCircleIcon, BellIcon, ChartIcon, PartnershipIcon } from './components/Icons';
import GreenQuestLogo from './components/GreenQuestLogo';
import StatItem from './components/StatItem';
import SupplyChainAgents from './components/SupplyChainAgents';
import { Camera, Sparkles, Truck, Store, ArrowRight, Activity, DollarSign, ScanLine, Leaf, Zap, Languages } from 'lucide-react';
import { useI18n } from './i18n';

const App: React.FC = () => {
    const [page, setPage] = useState('home');
    const { t } = useI18n();

    const navigate = (targetPage: string, hash?: string) => {
        setPage(targetPage);
        if (hash) {
            setTimeout(() => {
                const element = document.querySelector(hash);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 0);
        } else {
            window.scrollTo(0, 0);
        }
    };

    return (
        <div className="bg-white min-h-screen font-sans">
            <Header navigate={navigate} />
            <main>
                <>
                    {/* Hero Section */}
                    <section className="relative bg-[#0d1f16] text-white pt-32 pb-36 lg:pt-48 lg:pb-52 overflow-hidden">
                        <div className="absolute inset-0">
                            <img src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2670&auto=format&fit=crop" alt="Lush green crops in a Nigerian field" className="w-full h-full object-cover opacity-20"/>
                            <div className="absolute inset-0 bg-gradient-to-b from-[#0d1f16]/80 via-[#0d1f16]/90 to-[#0d1f16]"></div>
                        </div>
                        
                        <div className="container mx-auto px-6 relative z-10 text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 bg-white/10 rounded-full border border-white/15">
                                <span className="w-2 h-2 rounded-full bg-brand-green-500"></span>
                                <span className="text-gray-200 font-semibold tracking-wider text-xs uppercase">{t('hero.badge')}</span>
                            </div>

                            <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6 max-w-5xl mx-auto text-white">
                                {t('hero.h1a')} <br className="hidden sm:inline" />
                                <span className="text-brand-green-500">{t('hero.h1b')}</span>
                            </h1>

                            <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
                                {t('hero.sub')}
                            </p>
                            
                            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-14">
                                <a href="#ai-agents" className="bg-brand-green-500 hover:bg-brand-green-600 text-white font-bold py-4 px-10 rounded-full text-lg transition duration-200 shadow-md inline-flex items-center justify-center gap-2">
                                    <span>{t('hero.cta1')}</span>
                                    <Sparkles className="w-5 h-5" />
                                </a>
                                <a href="#how-it-works" className="bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold py-4 px-10 rounded-full text-lg transition duration-200 inline-flex items-center justify-center gap-2">
                                    <span>{t('hero.cta2')}</span>
                                    <ArrowRight className="w-5 h-5 text-gray-300" />
                                </a>
                            </div>

                            {/* Core Performance Metric Badges */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-white/10 text-left">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-2xl lg:text-3xl font-extrabold text-brand-green-400">&lt; 2 hrs</div>
                                    <div className="text-xs text-gray-300 font-medium">{t('hero.m1l')}</div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-2xl lg:text-3xl font-extrabold text-brand-green-400">98%+</div>
                                    <div className="text-xs text-gray-300 font-medium">{t('hero.m2l')}</div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-2xl lg:text-3xl font-extrabold text-brand-green-400">&lt; 5%</div>
                                    <div className="text-xs text-gray-300 font-medium">{t('hero.m3l')}</div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-2xl lg:text-3xl font-extrabold text-brand-green-400">95%+</div>
                                    <div className="text-xs text-gray-300 font-medium">{t('hero.m4l')}</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* The Problem Section: Both Crop Disease Loss & Supply Chain Fragmentation */}
                    <section id="the-problem" className="py-24 bg-white">
                        <div className="container mx-auto px-6">
                            <div className="flex flex-col lg:flex-row items-center gap-16">
                                <div className="lg:w-1/2">
                                    <div className="mb-4 flex items-center gap-2">
                                        <div className="h-1 w-8 bg-red-500"></div>
                                        <span className="text-red-500 font-bold uppercase tracking-widest text-sm">{t('problem.eyebrow')}</span>
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-bold text-brand-charcoal mb-8 leading-tight">
                                        {t('problem.h2')}
                                    </h2>
                                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                        {t('problem.p')}
                                    </p>
                                    <ul className="space-y-4 mb-8">
                                        {[
                                            t('problem.li1'),
                                            t('problem.li2'),
                                            t('problem.li3'),
                                            t('problem.li4')
                                        ].map((text, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <div className="mt-1.5 h-2 w-2 rounded-full bg-red-500 flex-shrink-0"></div>
                                                <span className="text-gray-700 text-sm md:text-base">{text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="p-4 bg-gray-50 border-l-4 border-brand-charcoal italic text-gray-500 text-sm rounded-r-xl">
                                        Reference: worldbank.org | FAO Africa Agricultural Outlook
                                    </div>
                                </div>
                                <div className="lg:w-1/2 relative">
                                    <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                                        <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2670&auto=format&fit=crop" alt="Farmer examining crops" className="w-full h-auto" />
                                    </div>
                                    <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-green-500/10 rounded-full blur-3xl -z-10"></div>
                                    <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-charcoal/5 rounded-full blur-3xl -z-10"></div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Stats/Market Section */}
                    <section className="py-20 bg-brand-charcoal text-white">
                        <div className="container mx-auto px-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                <StatItem value="$1.2B" label={t('stat.market')} description={t('stat.market.d')} />
                                <StatItem value="50M+" label={t('stat.farmers')} description={t('stat.farmers.d')} />
                                <StatItem value="5 Agents" label={t('stat.agents')} description={t('stat.agents.d')} />
                                <StatItem value="20,000" label={t('stat.scale')} description={t('stat.scale.d')} />
                            </div>
                        </div>
                    </section>

                    {/* Crop Disease Prediction Section */}
                    <section id="predictionai" className="py-24 bg-white overflow-hidden">
                        <div className="container mx-auto px-6">
                            <div className="text-center mb-16">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 bg-brand-green-500/10 rounded-full border border-brand-green-500/20">
                                    <ScanLine className="w-4 h-4 text-brand-green-600" />
                                    <span className="text-brand-green-600 font-bold tracking-wider text-xs uppercase">PredictionAI</span>
                                </div>
                                <h2 className="text-3xl md:text-5xl font-bold text-brand-charcoal mb-6">{t('predict.h2')}</h2>
                                <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                                    {t('predict.sub')}
                                </p>
                            </div>

                            <div className="flex flex-col lg:flex-row items-stretch gap-12 max-w-6xl mx-auto">
                                {/* Left: how prediction works + what it catches */}
                                <div className="lg:w-1/2 flex flex-col">
                                    <div className="space-y-6">
                                        {[
                                            { icon: Camera, t: t('predict.s1t'), d: t('predict.s1d') },
                                            { icon: ScanLine, t: t('predict.s2t'), d: t('predict.s2d') },
                                            { icon: Leaf, t: t('predict.s3t'), d: t('predict.s3d') },
                                        ].map((s, i) => (
                                            <div key={i} className="flex gap-4">
                                                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-brand-green-100 text-brand-green-600 flex items-center justify-center">
                                                    <s.icon className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-brand-charcoal text-lg">{s.t}</h3>
                                                    <p className="text-gray-600 text-sm leading-relaxed">{s.d}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-gray-100">
                                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">{t('predict.catches')}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {['Fungal blight', 'Mosaic virus', 'Leaf-eating pests', 'Bacterial wilt', 'Nutrient deficiency', 'Rust & mildew'].map((x) => (
                                                <span key={x} className="text-sm bg-gray-50 border border-gray-200 text-gray-700 px-3 py-1.5 rounded-full">{x}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Right: mock diagnosis result card */}
                                <div className="lg:w-1/2">
                                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-white h-full">
                                        <div className="relative h-56 md:h-64 overflow-hidden">
                                            <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2670&auto=format&fit=crop" alt="Close-up of a crop leaf under analysis" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/50 to-transparent"></div>
                                            <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                                                <span className="w-2 h-2 rounded-full bg-brand-green-400 animate-pulse"></span> Analysing sample…
                                            </div>
                                        </div>
                                        <div className="p-6 md:p-7">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Diagnosis</span>
                                                <span className="inline-flex items-center gap-1.5 bg-brand-green-100 text-brand-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
                                                    <Zap className="w-3 h-3" /> 94% confidence
                                                </span>
                                            </div>
                                            <h3 className="text-2xl font-bold text-brand-charcoal mb-1">Tomato — Early Blight</h3>
                                            <p className="text-gray-500 text-sm mb-5">Fungal · <span className="text-orange-600 font-semibold">Moderate severity</span> · caught before visible yield loss</p>
                                            <div className="bg-brand-green-50 border border-brand-green-100 rounded-2xl p-4 mb-4">
                                                <div className="flex gap-3">
                                                    <Leaf className="w-5 h-5 text-brand-green-600 flex-shrink-0 mt-0.5" />
                                                    <p className="text-sm text-brand-green-800 leading-relaxed"><span className="font-bold">Treatment:</span> Remove affected lower leaves, apply a copper-based or neem spray every 7 days, and improve airflow between plants.</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                                <Languages className="w-4 h-4" /> Delivered in Yoruba · Hausa · Igbo · English
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Stat tiles */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mt-14">
                                {[
                                    { n: '95%+', l: t('predict.m1') },
                                    { n: 'Seconds', l: t('predict.m2') },
                                    { n: '6', l: t('predict.m3') },
                                    { n: 'No app', l: t('predict.m4') },
                                ].map((s) => (
                                    <div key={s.l} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                        <div className="text-2xl lg:text-3xl font-extrabold text-brand-green-600">{s.n}</div>
                                        <div className="text-xs text-gray-500 font-medium mt-1">{s.l}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Supported crops */}
                            <div className="text-center mt-10">
                                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">{t('predict.trained')}</p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {['Maize', 'Tomatoes', 'Cassava', 'Yam', 'Peppers', 'Plantain'].map((c) => (
                                        <span key={c} className="text-sm font-medium bg-white border border-gray-200 text-brand-charcoal px-4 py-1.5 rounded-full shadow-sm">{c}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* The Autonomous Supply Chain Agents Section */}
                    <SupplyChainAgents />

                    {/* How It Works Section: 4 Integrated Steps */}
                    <section id="how-it-works" className="py-24 bg-gray-50">
                        <div className="container mx-auto px-6">
                            <div className="text-center mb-20">
                                <div className="inline-block px-4 py-1.5 mb-4 bg-brand-green-500/10 rounded-full border border-brand-green-500/20">
                                    <span className="text-brand-green-600 font-bold tracking-wider text-xs uppercase">{t('how.eyebrow')}</span>
                                </div>
                                <h2 className="text-3xl md:text-5xl font-bold text-brand-charcoal mb-6">{t('how.h2')}</h2>
                                <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                                    {t('how.sub')}
                                </p>
                            </div>
                            
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative items-stretch">
                                <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-brand-green-100 rounded-2xl flex items-center justify-center mb-5 text-brand-green-600">
                                        <Camera className="h-8 w-8" />
                                    </div>
                                    <span className="text-xs font-mono text-brand-green-600 font-bold mb-1">STEP 01</span>
                                    <h3 className="text-xl font-bold text-brand-charcoal mb-3">{t('how.s1t')}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {t('how.s1d')}
                                    </p>
                                </div>

                                <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-5 text-blue-600">
                                        <ShieldCheckIcon className="h-8 w-8" />
                                    </div>
                                    <span className="text-xs font-mono text-blue-600 font-bold mb-1">STEP 02</span>
                                    <h3 className="text-xl font-bold text-brand-charcoal mb-3">{t('how.s2t')}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {t('how.s2d')}
                                    </p>
                                </div>

                                <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mb-5 text-yellow-600">
                                        <DollarSign className="h-8 w-8" />
                                    </div>
                                    <span className="text-xs font-mono text-yellow-600 font-bold mb-1">STEP 03</span>
                                    <h3 className="text-xl font-bold text-brand-charcoal mb-3">{t('how.s3t')}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {t('how.s3d')}
                                    </p>
                                </div>

                                <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-5 text-orange-600">
                                        <Truck className="h-8 w-8" />
                                    </div>
                                    <span className="text-xs font-mono text-orange-600 font-bold mb-1">STEP 04</span>
                                    <h3 className="text-xl font-bold text-brand-charcoal mb-3">{t('how.s4t')}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {t('how.s4d')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Competitive Advantage */}
                    <section id="features" className="py-24 bg-white overflow-hidden">
                        <div className="container mx-auto px-6">
                            <div className="flex flex-col lg:flex-row items-center gap-16">
                                <div className="lg:w-1/2 relative order-2 lg:order-1">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-4 pt-12">
                                            <div className="bg-brand-green-50 p-6 rounded-2xl border border-brand-green-100 shadow-sm">
                                                <h4 className="font-bold text-brand-green-800 mb-2">{t('adv.c1t')}</h4>
                                                <p className="text-sm text-brand-green-700/70 italic">{t('adv.c1d')}</p>
                                            </div>
                                            <div className="bg-brand-charcoal p-6 rounded-2xl text-white shadow-lg shadow-brand-charcoal/20">
                                                <h4 className="font-bold mb-2">{t('adv.c2t')}</h4>
                                                <p className="text-sm text-gray-400">{t('adv.c2d')}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xl">
                                                <h4 className="font-bold text-brand-charcoal mb-2 font-mono">{t('adv.c3t')}</h4>
                                                <p className="text-sm text-gray-500">{t('adv.c3d')}</p>
                                            </div>
                                            <div className="bg-brand-green-500 p-6 rounded-2xl text-white shadow-lg shadow-brand-green-500/20">
                                                <h4 className="font-bold mb-2">{t('adv.c4t')}</h4>
                                                <p className="text-sm text-white/80">{t('adv.c4d')}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="lg:w-1/2 order-1 lg:order-2">
                                    <h2 className="text-3xl md:text-5xl font-bold text-brand-charcoal mb-8 leading-tight">
                                        {t('adv.h2a')} <span className="text-brand-green-500 underline decoration-brand-green-200">{t('adv.h2b')}</span>
                                    </h2>
                                    <div className="space-y-6">
                                        <div className="flex gap-4">
                                            <div className="mt-1 bg-brand-green-100 p-1 rounded-full text-brand-green-600 flex-shrink-0">
                                                <CheckCircleIcon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-brand-charcoal text-xl mb-1">{t('adv.p1t')}</h4>
                                                <p className="text-gray-600 italic">{t('adv.p1d')}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="mt-1 bg-brand-green-100 p-1 rounded-full text-brand-green-600 flex-shrink-0">
                                                <CheckCircleIcon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-brand-charcoal text-xl mb-1">{t('adv.p2t')}</h4>
                                                <p className="text-gray-600 italic">{t('adv.p2d')}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="mt-1 bg-brand-green-100 p-1 rounded-full text-brand-green-600 flex-shrink-0">
                                                <CheckCircleIcon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-brand-charcoal text-xl mb-1">{t('adv.p3t')}</h4>
                                                <p className="text-gray-600 italic">{t('adv.p3d')}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Traction & Partnerships Section */}
                    <section id="traction" className="py-24 bg-[#1a202c] text-white">
                        <div className="container mx-auto px-6">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-5xl font-bold mb-4">{t('traction.h2')}</h2>
                                <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t('traction.sub')}</p>
                            </div>

                            <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                                {/* Left Column: Highlight and Operations */}
                                <div className="lg:col-span-2 grid gap-6">
                                    {/* Highlight Card: UNDP Grant */}
                                    <div className="bg-white/5 rounded-3xl border border-white/10 p-8 md:p-10 transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                                        <div className="flex flex-col sm:flex-row items-start gap-6">
                                            <div className="flex-shrink-0 bg-brand-green-500 p-4 rounded-2xl">
                                                <ShieldCheckIcon className="w-8 h-8 text-white" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-xl md:text-2xl text-white mb-3">{t('traction.undp.t')}</h4>
                                                <p className="text-gray-300 text-base leading-relaxed">{t('traction.undp.b')}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Operation Card: Pilot Testing */}
                                    <div className="bg-white/5 rounded-3xl border border-white/10 p-8 md:p-10 transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                                        <div className="flex items-start gap-6">
                                            <div className="flex-shrink-0 bg-brand-green-500 p-4 rounded-2xl">
                                                <UsersIcon className="w-8 h-8 text-white" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-xl md:text-2xl text-white mb-3">{t('traction.pilot.t')}</h4>
                                                <p className="text-gray-300 text-base leading-relaxed">{t('traction.pilot.b')}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column: Partners (Full Height) */}
                                <div className="lg:col-span-1 bg-white/5 rounded-3xl border border-white/10 p-8 md:p-10 flex flex-col items-center justify-center text-center">
                                    <h4 className="text-sm font-bold mb-8 text-gray-400 uppercase tracking-widest">{t('traction.partners')}</h4>
                                    
                                    <div className="space-y-4 w-full">
                                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl transition-all duration-200 hover:bg-white/10">
                                            <p className="font-bold text-lg text-white mb-1">UNDP & Italian Government</p>
                                            <p className="text-xs text-brand-green-400 font-medium tracking-wider uppercase">{t('traction.p1tag')}</p>
                                        </div>
                                        
                                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl transition-all duration-200 hover:bg-white/10">
                                            <p className="font-bold text-lg text-white mb-1">Youth4Climate</p>
                                            <p className="text-xs text-brand-green-400 font-medium tracking-wider uppercase">{t('traction.p2tag')}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Mission Statement */}
                    <section id="our-mission" className="bg-[#091a13] py-24 relative overflow-hidden border-t border-white/10">
                        <div className="container mx-auto px-6 text-center relative z-10">
                            <h2 className="text-white text-3xl md:text-5xl font-bold mb-10 italic">{t('mission.quote')}</h2>
                            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                                {t('mission.body')}
                            </p>
                        </div>
                    </section>

                    {/* Final CTA */}
                    <section id="contact" className="py-24 bg-white relative">
                        <div className="container mx-auto px-6 max-w-4xl">
                            <div className="bg-brand-green-500 rounded-3xl p-12 md:p-16 text-center text-white shadow-lg">
                                <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('cta.h2')}</h2>
                                <p className="text-lg md:text-xl text-white/90 mb-10">
                                    {t('cta.sub')}
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4">
                                    <a href="https://linktr.ee/cropiq" target="_blank" rel="noopener noreferrer" className="bg-white text-brand-green-700 hover:bg-gray-50 font-bold py-4 px-10 rounded-2xl text-lg transition duration-200 shadow-sm flex items-center justify-center">
                                        {t('cta.btn1')}
                                    </a>
                                    <a href="/agents/" className="bg-brand-charcoal hover:bg-black text-white font-bold py-4 px-10 rounded-2xl text-lg transition duration-200 flex items-center justify-center">
                                        {t('cta.btn2')}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            </main>
            <Footer navigate={navigate} />
        </div>
    );
};

export default App;

