import React, { useState } from 'react';
import { Truck, MapPin, ArrowRight, ShieldCheck, Clock, TrendingDown, Thermometer, Navigation } from 'lucide-react';

interface RouteData {
  id: string;
  name: string;
  from: string;
  to: string;
  distance: string;
  avgTime: string;
  primaryCrop: string;
  coldChain: boolean;
  pricePerKg: string;
  freightPerKg: string;
  status: 'active' | 'in-transit' | 'scheduled';
  spoilageRisk: 'Ultra Low (<2%)' | 'Low (<4%)' | 'Moderate';
  activeLoads: number;
  image: string;
}

const CORRIDORS: RouteData[] = [
  {
    id: 'corridor-1',
    name: 'Northern Produce Fast-Track',
    from: 'Kaduna Hub',
    to: 'Lagos Wholesale Hub (Mile 12)',
    distance: '760 km',
    avgTime: '14 hrs',
    primaryCrop: 'Roma Tomatoes & Peppers',
    coldChain: true,
    pricePerKg: 'NGN 920/kg',
    freightPerKg: 'NGN 45/kg',
    status: 'active',
    spoilageRisk: 'Ultra Low (<2%)',
    activeLoads: 18,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'corridor-2',
    name: 'Grain & Allium Express',
    from: 'Kano Grain Belt',
    to: 'Abuja Federal Capital',
    distance: '380 km',
    avgTime: '6.5 hrs',
    primaryCrop: 'Red Onions & Sorghum',
    coldChain: false,
    pricePerKg: 'NGN 680/kg',
    freightPerKg: 'NGN 28/kg',
    status: 'in-transit',
    spoilageRisk: 'Low (<4%)',
    activeLoads: 24,
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'corridor-3',
    name: 'South-West Tubers & Greens',
    from: 'Oyo & Ogun Farms',
    to: 'Lagos Supermarket Hubs (Lekki / Ikeja)',
    distance: '120 km',
    avgTime: '2.5 hrs',
    primaryCrop: 'Cassava, Plantain & Spinach',
    coldChain: false,
    pricePerKg: 'NGN 750/kg',
    freightPerKg: 'NGN 15/kg',
    status: 'active',
    spoilageRisk: 'Ultra Low (<2%)',
    activeLoads: 32,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'corridor-4',
    name: 'Plateau Highland Cold Line',
    from: 'Jos Plateau',
    to: 'Port Harcourt Commercial Port',
    distance: '620 km',
    avgTime: '11 hrs',
    primaryCrop: 'Irish Potatoes & Exotic Veg',
    coldChain: true,
    pricePerKg: 'NGN 1,450/kg',
    freightPerKg: 'NGN 52/kg',
    status: 'scheduled',
    spoilageRisk: 'Ultra Low (<2%)',
    activeLoads: 9,
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=800&auto=format&fit=crop'
  }
];

const CorridorVisualizer: React.FC = () => {
  const [selectedRoute, setSelectedRoute] = useState<RouteData>(CORRIDORS[0]);

  return (
    <div className="bg-brand-charcoal text-white rounded-3xl p-6 lg:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green-500/20 text-brand-green-400 font-mono text-xs uppercase font-bold border border-brand-green-500/30 mb-2">
            <Navigation className="w-3.5 h-3.5" />
            <span>Autonomous Interstate Freight Dispatch</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white">Live Food Trade Corridors</h3>
          <p className="text-gray-400 text-sm mt-1">Connecting northern grain & vegetable hubs directly with urban supermarket centers</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-gray-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-green-400 animate-ping"></span>
            <span>83 Live Trucks in Transit</span>
          </div>
        </div>
      </div>

      {/* Corridor Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {CORRIDORS.map((route) => {
          const isSelected = route.id === selectedRoute.id;
          return (
            <button
              key={route.id}
              onClick={() => setSelectedRoute(route)}
              className={`p-4 rounded-2xl text-left transition duration-200 border ${
                isSelected
                  ? 'bg-brand-green-500/20 border-brand-green-400 text-white ring-1 ring-brand-green-400/40'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="text-xs font-mono text-brand-green-400 font-bold mb-1 truncate">{route.name}</div>
              <div className="font-bold text-sm text-white truncate">{route.from} → {route.to}</div>
              <div className="text-xs text-gray-400 mt-2 flex items-center justify-between">
                <span>{route.distance}</span>
                <span className="text-brand-green-400 font-semibold">{route.avgTime}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Corridor Detail Card */}
      <div className="grid lg:grid-cols-12 gap-8 items-center bg-white/5 rounded-3xl p-6 border border-white/10">
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[220px] max-h-[260px] border border-white/10">
          <img
            src={selectedRoute.image}
            alt={selectedRoute.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-[11px] font-mono font-bold uppercase text-brand-green-400 px-2.5 py-0.5 rounded bg-black/60 border border-brand-green-500/30">
              {selectedRoute.primaryCrop}
            </span>
            <div className="text-lg font-bold text-white mt-1.5">{selectedRoute.name}</div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          {/* Key Metric Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-black/30 p-3 rounded-xl border border-white/10">
              <div className="text-[10px] text-gray-400 uppercase font-mono">Distance & ETA</div>
              <div className="font-bold text-white text-sm mt-0.5">{selectedRoute.distance} · {selectedRoute.avgTime}</div>
            </div>
            <div className="bg-black/30 p-3 rounded-xl border border-white/10">
              <div className="text-[10px] text-gray-400 uppercase font-mono">Freight Rate</div>
              <div className="font-bold text-brand-green-400 text-sm mt-0.5">{selectedRoute.freightPerKg}</div>
            </div>
            <div className="bg-black/30 p-3 rounded-xl border border-white/10">
              <div className="text-[10px] text-gray-400 uppercase font-mono">Avg Farmgate</div>
              <div className="font-bold text-yellow-400 text-sm mt-0.5">{selectedRoute.pricePerKg}</div>
            </div>
            <div className="bg-black/30 p-3 rounded-xl border border-white/10">
              <div className="text-[10px] text-gray-400 uppercase font-mono">Spoilage Risk</div>
              <div className="font-bold text-emerald-400 text-sm mt-0.5">{selectedRoute.spoilageRisk}</div>
            </div>
          </div>

          <div className="p-4 bg-black/40 rounded-2xl border border-white/10 text-xs text-gray-300 leading-relaxed flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-green-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Autonomous Dispatch Gate:</strong> Logistics Agent matches registered insulated freight carriers, calculates dynamic toll/fuel per-kg fees, and verifies digital bill of lading with GPS delivery stamps.
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="text-xs text-gray-400 flex items-center gap-2 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>{selectedRoute.activeLoads} Verified Trucks en Route right now</span>
            </div>
            <a
              href="#ai-agents"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-green-500 hover:bg-brand-green-600 text-brand-charcoal font-bold text-xs transition duration-200"
            >
              <span>Test Logistics Agent Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorridorVisualizer;
