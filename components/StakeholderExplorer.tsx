import React, { useState } from 'react';
import { ArrowRight, Leaf, Store, Truck, Sparkles, CheckCircle2, ShieldCheck, DollarSign } from 'lucide-react';

interface Stakeholder {
  id: 'farmer' | 'buyer' | 'logistics' | 'enterprise';
  title: string;
  badge: string;
  tagline: string;
  image: string;
  stats: { value: string; label: string }[];
  bulletPoints: string[];
  ctaText: string;
  ctaLink: string;
  isExternal?: boolean;
}

const STAKEHOLDERS: Stakeholder[] = [
  {
    id: 'farmer',
    title: 'Farmers & Cooperatives',
    badge: 'Producers',
    tagline: 'Defend your crops against disease and sell directly to top buyers at fair market rates.',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1000&auto=format&fit=crop',
    stats: [
      { value: '+35%', label: 'Net Profit Boost' },
      { value: '30s', label: 'AI Disease Scan' },
      { value: '0%', label: 'Middleman Cut' }
    ],
    bulletPoints: [
      'Instant disease & pest identification in Hausa, Yoruba, and English',
      'Live urban benchmark prices (Lagos, Abuja, Kano) to eliminate gate undercutting',
      'Automated buyer matching as soon as harvest quality is logged'
    ],
    ctaText: 'Open Farmer Portal',
    ctaLink: 'https://cropiq.up.railway.app/dashboard',
    isExternal: true
  },
  {
    id: 'buyer',
    title: 'Supermarkets & Processors',
    badge: 'Off-takers & Retailers',
    tagline: 'Source verified, fresh, quality-graded produce with automated farm-to-shelf delivery.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop',
    stats: [
      { value: '< 2 hrs', label: 'Order Pairing' },
      { value: '100%', label: 'Quality Audit Trail' },
      { value: '-22%', label: 'Procurement Cost' }
    ],
    bulletPoints: [
      'Verified harvest grade, moisture score, and origin farm transparency',
      'Bulk batch aggregation across vetted farming clusters',
      'Scheduled doorstep delivery with cold-chain freight tracking'
    ],
    ctaText: 'Explore Buyer Portal',
    ctaLink: '#ai-agents'
  },
  {
    id: 'logistics',
    title: 'Transporters & Fleets',
    badge: 'Freight Operators',
    tagline: 'Maximize truck utilization along interstate agricultural corridors with guaranteed loads.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop',
    stats: [
      { value: 'Zero', label: 'Empty Return Trips' },
      { value: 'Instant', label: 'Per-KG Load Quotes' },
      { value: '24/7', label: 'Route GPS Dispatch' }
    ],
    bulletPoints: [
      'Automated load allocation across high-volume northern and southern corridors',
      'Transparent distance-based freight pricing without broker deductions',
      'Instant digital proof-of-delivery with fast payment settlement'
    ],
    ctaText: 'View Fleet Console',
    ctaLink: '#ai-agents'
  },
  {
    id: 'enterprise',
    title: 'Agribusiness & Insurers',
    badge: 'Institutional Partners',
    tagline: 'Real-time regional crop health telemetry, yield forecasting, and ESG impact analytics.',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop',
    stats: [
      { value: '3 States', label: 'Active Field Pilots' },
      { value: '98%+', label: 'Data Accuracy' },
      { value: 'UNDP', label: 'Awarded Partner' }
    ],
    bulletPoints: [
      'Predictive pathogen outbreak alerts across major agricultural belts',
      'Digital verification data for crop insurers and input distributors',
      'Traceable supply chain proof for sustainable procurement compliance'
    ],
    ctaText: 'Contact Enterprise Team',
    ctaLink: 'https://linktr.ee/cropiq',
    isExternal: true
  }
];

const StakeholderExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'farmer' | 'buyer' | 'logistics' | 'enterprise'>('farmer');

  const current = STAKEHOLDERS.find(s => s.id === activeTab) || STAKEHOLDERS[0];

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
      {/* Role Navigation Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-gray-200 bg-gray-50/80">
        {STAKEHOLDERS.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`py-5 px-4 text-center transition duration-200 border-b-2 flex flex-col items-center justify-center gap-1 ${
                isActive
                  ? 'border-brand-green-500 bg-white text-brand-charcoal font-bold shadow-sm'
                  : 'border-transparent text-gray-500 hover:text-brand-charcoal hover:bg-gray-100/60 font-medium'
              }`}
            >
              <div className="text-xs uppercase font-mono tracking-wider font-semibold text-brand-green-600">
                {item.badge}
              </div>
              <div className="text-sm md:text-base font-bold">{item.title}</div>
            </button>
          );
        })}
      </div>

      {/* Role Content Body */}
      <div className="p-6 md:p-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Info & Action */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green-50 text-brand-green-700 font-mono text-xs uppercase font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tailored for {current.title}</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-extrabold text-brand-charcoal leading-tight">
                {current.tagline}
              </h3>
            </div>

            {/* Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-3 py-2">
              {current.stats.map((stat, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200/80">
                  <div className="text-xl md:text-2xl font-black text-brand-green-600">{stat.value}</div>
                  <div className="text-xs text-gray-600 font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Bullets */}
            <ul className="space-y-3">
              {current.bulletPoints.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-brand-green-500 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="pt-3">
              {current.isExternal ? (
                <a
                  href={current.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-green-500 hover:bg-brand-green-600 text-white font-bold py-3.5 px-8 rounded-2xl transition duration-200 shadow-md text-sm"
                >
                  <span>{current.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href={current.ctaLink}
                  className="inline-flex items-center gap-2 bg-brand-green-500 hover:bg-brand-green-600 text-white font-bold py-3.5 px-8 rounded-2xl transition duration-200 shadow-md text-sm"
                >
                  <span>{current.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Visual Photo Card with Live Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 group">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-white text-xs font-mono border border-white/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-green-400"></span>
                <span>Active Ecosystem</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-xs font-mono text-brand-green-400 font-bold uppercase">{current.badge}</div>
                <div className="text-xl font-bold mt-1 text-white">{current.title}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StakeholderExplorer;
