import React from 'react';
import { Camera, CheckCircleIcon, Cpu, DollarSign, GlobeIcon, LeafIcon, MicroscopeIcon, ShieldCheckIcon, SmsIcon, Store, Truck, UsersIcon } from '../components/Icons';
import { Layers, Sparkles } from 'lucide-react';

interface HowItWorksProps {
    navigate: (page: string) => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ navigate }) => {

    const features = [
        { 
            icon: <MicroscopeIcon className="h-8 w-8 text-brand-green-500" />, 
            title: "Computer Vision Disease Diagnostics", 
            description: "Proprietary CNN vision models identify pathogens, pests, and deficiencies from in-field photos." 
        },
        { 
            icon: <ShieldCheckIcon className="h-8 w-8 text-brand-green-500" />, 
            title: "Verification Agent", 
            description: "Appends validated harvest quality and volume logs to an immutable audit trail." 
        },
        { 
            icon: <DollarSign className="h-8 w-8 text-brand-green-500" />, 
            title: "Dynamic Pricing Agent", 
            description: "Calculates fair market rates using real-time urban demand indices (e.g. Lagos, Abuja, Port Harcourt)." 
        },
        { 
            icon: <Store className="h-8 w-8 text-brand-green-500" />, 
            title: "Market Match Agent", 
            description: "Pairs validated farmer harvests directly with institutional buyers, supermarkets, and processors." 
        },
        { 
            icon: <Truck className="h-8 w-8 text-brand-green-500" />, 
            title: "Logistics Agent", 
            description: "Calculates competitive per-kg route quotes and dispatches freight for zero-spoilage transit." 
        },
        { 
            icon: <GlobeIcon className="h-8 w-8 text-brand-green-500" />, 
            title: "Grassroots SMS & Multi-lingual", 
            description: "Accessible via smartphone web app, SMS, and USSD in Yoruba, Hausa, Igbo, and English." 
        },
    ];

    return (
        <div className="bg-white pt-24 pb-20 animate-fade-in-up">
            <div className="container mx-auto px-6">
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('home'); }} className="text-brand-green-600 hover:text-brand-green-800 font-semibold mb-8 inline-block group">
                    <span className="group-hover:-translate-x-1 inline-block transition-transform duration-200">&larr;</span> Back to Home
                </a>
                
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green-50 text-brand-green-700 font-bold text-xs uppercase tracking-widest mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Autonomous Agricultural Coordination</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-brand-charcoal">How CropIQ Coordinates the Supply Chain</h1>
                    <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg leading-relaxed">
                        From leaf-level computer vision diagnostics to interstate automated delivery, CropIQ unifies disease defense and farm-to-door commerce with 5 cooperating AI agents.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-10 mb-20 relative">
                    {/* Dashed line */}
                    <div className="absolute left-6 h-full border-l-2 border-dashed border-gray-300 top-0"></div>

                    <div className="flex items-start z-10">
                        <div className="flex-shrink-0 bg-brand-green-500 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl mr-6">1</div>
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex-grow">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="text-xl font-bold text-brand-charcoal">Plant Disease Detection</h3>
                                <span className="text-xs font-bold text-brand-green-600 bg-brand-green-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Feature · Diagnostics</span>
                            </div>
                            <p className="text-gray-600">The farmer scans a plant using our mobile vision tool or submits symptoms via SMS. The computer vision model identifies the pathogen instantly, preventing crop failure.</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start z-10">
                        <div className="flex-shrink-0 bg-brand-green-500 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl mr-6">2</div>
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex-grow">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="text-xl font-bold text-brand-charcoal">Harvest Log & Verification</h3>
                                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Verification Agent</span>
                            </div>
                            <p className="text-gray-600">Healthy harvest batches are audited, graded, and committed to an append-only digital ledger with verified origin and weight.</p>
                        </div>
                    </div>

                    <div className="flex items-start z-10">
                        <div className="flex-shrink-0 bg-brand-green-500 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl mr-6">3</div>
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex-grow">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="text-xl font-bold text-brand-charcoal">Dynamic Pricing & Matching</h3>
                                <span className="text-xs font-bold text-yellow-600 bg-yellow-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Pricing & Match Agents</span>
                            </div>
                            <p className="text-gray-600">The Pricing Agent suggests optimal prices factoring in real-time urban demand premiums, while the Market Match Agent matches orders to commercial buyers in under 2 hours.</p>
                        </div>
                    </div>

                    <div className="flex items-start z-10">
                        <div className="flex-shrink-0 bg-brand-green-500 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl mr-6">4</div>
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex-grow">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="text-xl font-bold text-brand-charcoal">Autonomous Logistics Dispatch</h3>
                                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Logistics Agent</span>
                            </div>
                            <p className="text-gray-600">Freight rates are quoted instantly, drivers are dispatched along transit corridors (e.g. Kaduna to Abuja), and produce is delivered with less than 5% spoilage.</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto mb-20 border border-gray-100">
                     <LeafIcon className="h-12 w-12 mx-auto text-brand-green-500 mb-4" />
                     <h3 className="text-2xl font-bold text-brand-charcoal">Zero-Waste Agriculture Through Connected Intelligence</h3>
                     <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                        By integrating in-field pathogen detection with autonomous supply chain agents, CropIQ protects farm yields and secures fair prices from field to market.
                    </p>
                </div>

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal">Ecosystem Features</h2>
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Built for the realities of African smallholders, traders, and institutional food buyers.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
                    {features.map(feature => (
                        <div key={feature.title} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                           <div className="flex items-start space-x-4">
                             <div className="shrink-0 mt-1">{feature.icon}</div>
                             <div>
                                 <h4 className="font-bold text-brand-charcoal mb-1">{feature.title}</h4>
                                 <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                             </div>
                           </div>
                        </div>
                    ))}
                </div>

                <div className="text-center border-t border-gray-100 pt-10">
                    <p className="text-2xl font-semibold text-brand-charcoal italic max-w-3xl mx-auto">"From field diagnostics to market dispatch: closing Africa's agricultural value loop."</p>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
