import React, { useState } from 'react';
import { Camera, CheckCircle2, AlertTriangle, Sparkles, ArrowRight, ShieldCheck, RefreshCw, Layers, Globe } from 'lucide-react';

interface CropSample {
  id: string;
  name: string;
  crop: string;
  location: string;
  status: 'diseased' | 'healthy';
  diseaseName?: string;
  confidence: number;
  image: string;
  severity?: 'High' | 'Moderate' | 'Low' | 'None';
  treatment: {
    en: string;
    yo: string;
    ha: string;
  };
  harvestGrade: string;
  suggestedPrice: string;
  weightAvailable: string;
}

const SAMPLES: CropSample[] = [
  {
    id: 'sample-1',
    name: 'Tomato Late Blight',
    crop: 'Roma Tomatoes',
    location: 'Kaduna State',
    status: 'diseased',
    diseaseName: 'Late Blight (Phytophthora infestans)',
    confidence: 97.4,
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=800&auto=format&fit=crop',
    severity: 'High',
    treatment: {
      en: 'Isolate affected vines immediately. Apply copper-based bio-fungicide at dawn. Ensure furrow drainage to reduce spore humidity.',
      yo: 'Yọ awọn ẹka ti o ni arun kuro lẹsẹkẹsẹ. Lo oogun afikun ti o ni bàbà (copper bio-fungicide) ni kutukutu owurọ.',
      ha: 'A cire ganyen da cuta ta shafa nan take. A fesa maganin kashe kwari mai dauke da copper da sassafe.'
    },
    harvestGrade: 'Grade C (Requires Treatment Before Listing)',
    suggestedPrice: 'NGN 480/kg',
    weightAvailable: '250 kg'
  },
  {
    id: 'sample-2',
    name: 'Healthy Bell Pepper',
    crop: 'Sweet Bell Peppers',
    location: 'Ogun State',
    status: 'healthy',
    confidence: 99.1,
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?q=80&w=800&auto=format&fit=crop',
    severity: 'None',
    treatment: {
      en: 'No pathogen detected. Optimal chlorophyll density and foliage vigor. Ready for immediate verification & supermarket dispatch.',
      yo: 'Ko si arun kankan. Eweko naa wa ni pipe ati lile. O ti ṣetan fun gbigbe si ọja nla lẹsẹkẹsẹ.',
      ha: 'Babu wata cuta. Amfanin gonar yana da cikakkiyar lafiya kuma a shirye yake don kaiwa kasuwa.'
    },
    harvestGrade: 'Grade A+ (Export & Supermarket Quality)',
    suggestedPrice: 'NGN 1,250/kg',
    weightAvailable: '600 kg'
  },
  {
    id: 'sample-3',
    name: 'Cassava Mosaic',
    crop: 'Tropical Cassava',
    location: 'Oyo State',
    status: 'diseased',
    diseaseName: 'Cassava Mosaic Geminivirus (CMD)',
    confidence: 96.2,
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=800&auto=format&fit=crop',
    severity: 'Moderate',
    treatment: {
      en: 'Control whitefly vector population with neem oil spray. Rogue severely stunted stems. Replant with certified TME 419 resistant cuttings.',
      yo: 'Pa awọn kokoro keekeeke pẹlu epo dongoyaro (neem). Gbin iru cassava ti o lodi si arun bii TME 419.',
      ha: 'A fesa man darbejiya don kashe kudan karkara. A dasa irin rogo mai jure cuta kamar TME 419.'
    },
    harvestGrade: 'Grade B (Processing Grade for Cassava Starch)',
    suggestedPrice: 'NGN 320/kg',
    weightAvailable: '1,200 kg'
  },
  {
    id: 'sample-4',
    name: 'Fresh Red Tomatoes',
    crop: 'Fresh Harvest Crate',
    location: 'Kano Valley',
    status: 'healthy',
    confidence: 98.8,
    image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?q=80&w=800&auto=format&fit=crop',
    severity: 'None',
    treatment: {
      en: 'Harvested at peak firmness. Zero post-harvest bruising. Verification agent has stamped batch for cold freight dispatch.',
      yo: 'Awọn tomati naa dan moran, ko si ipalara kankan. A ti fọwọsi fun gbigbe ọkọ lọ si Eko.',
      ha: 'Tumatir din yana da kyau sosai ba tare da lalacewa ba. An riga an tantance shi don aika wa Legas.'
    },
    harvestGrade: 'Grade A Premium (Retail Standard)',
    suggestedPrice: 'NGN 890/kg',
    weightAvailable: '850 kg'
  }
];

interface InteractiveCropScannerProps {
  onLogHarvest?: (sample: CropSample) => void;
}

const InteractiveCropScanner: React.FC<InteractiveCropScannerProps> = ({ onLogHarvest }) => {
  const [selectedSample, setSelectedSample] = useState<CropSample>(SAMPLES[1]);
  const [lang, setLang] = useState<'en' | 'yo' | 'ha'>('en');
  const [isScanning, setIsScanning] = useState(false);
  const [scanLogged, setScanLogged] = useState(false);

  const handleSelectSample = (sample: CropSample) => {
    setIsScanning(true);
    setScanLogged(false);
    setSelectedSample(sample);
    setTimeout(() => {
      setIsScanning(false);
    }, 600);
  };

  const handleLogToSupplyChain = () => {
    setScanLogged(true);
    if (onLogHarvest) {
      onLogHarvest(selectedSample);
    }
    // Smooth scroll to agent network
    const agentsSec = document.querySelector('#ai-agents');
    if (agentsSec) {
      agentsSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
      {/* Header Bar */}
      <div className="bg-brand-charcoal text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-green-500/20 text-brand-green-400 flex items-center justify-center border border-brand-green-500/30">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-sm text-white flex items-center gap-2">
              <span>Interactive In-Field Diagnostic Studio</span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-brand-green-500 text-brand-charcoal font-black">LIVE DEMO</span>
            </div>
            <p className="text-xs text-gray-400">Click a real field sample below to test instant AI diagnostic & harvest verification</p>
          </div>
        </div>

        {/* Multilingual Selector */}
        <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-xl border border-white/10">
          <Globe className="w-3.5 h-3.5 text-gray-400 ml-1.5" />
          <button
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${lang === 'en' ? 'bg-brand-green-500 text-white' : 'text-gray-300 hover:text-white'}`}
          >
            English
          </button>
          <button
            onClick={() => setLang('yo')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${lang === 'yo' ? 'bg-brand-green-500 text-white' : 'text-gray-300 hover:text-white'}`}
          >
            Yorùbá
          </button>
          <button
            onClick={() => setLang('ha')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${lang === 'ha' ? 'bg-brand-green-500 text-white' : 'text-gray-300 hover:text-white'}`}
          >
            Hausa
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="p-6 lg:p-8">
        {/* Sample Selector Thumbnails */}
        <div className="mb-6">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-3">
            Select Field Crop Photo Sample:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SAMPLES.map((sample) => {
              const isSelected = sample.id === selectedSample.id;
              return (
                <button
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className={`group text-left rounded-2xl p-2.5 transition border relative overflow-hidden flex items-center gap-3 ${
                    isSelected
                      ? 'bg-brand-green-50/80 border-brand-green-500 ring-2 ring-brand-green-500/20'
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300 hover:bg-gray-100/70'
                  }`}
                >
                  <img
                    src={sample.image}
                    alt={sample.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 pr-1">
                    <div className="font-bold text-xs text-brand-charcoal truncate">{sample.name}</div>
                    <div className="text-[11px] text-gray-500 truncate">{sample.location}</div>
                    <div className="mt-1 flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${sample.status === 'healthy' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                      <span className={`text-[10px] font-bold ${sample.status === 'healthy' ? 'text-emerald-700' : 'text-red-700'}`}>
                        {sample.status === 'healthy' ? 'Healthy' : 'Diseased'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Inspection Panel */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Image with Real-time AI Bounding Box & HUD */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-gray-200 bg-gray-900 min-h-[320px] flex items-center justify-center">
            <img
              src={selectedSample.image}
              alt={selectedSample.name}
              className={`w-full h-full object-cover transition-opacity duration-300 ${isScanning ? 'opacity-40 scale-105' : 'opacity-90'}`}
            />
            
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

            {/* Scanning Laser Animation */}
            {isScanning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-full h-1 bg-brand-green-400 shadow-[0_0_15px_#22c55e] animate-pulse"></div>
                <div className="mt-4 px-4 py-1.5 rounded-full bg-black/70 backdrop-blur text-brand-green-400 font-mono text-xs flex items-center gap-2 border border-brand-green-500/30">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Processing Plant Vision Neural Model...</span>
                </div>
              </div>
            )}

            {/* AI Bounding Box Overlay */}
            {!isScanning && (
              <div className="absolute inset-8 md:inset-12 border-2 border-dashed border-brand-green-400 rounded-2xl pointer-events-none flex flex-col justify-between p-3 bg-brand-green-500/10 backdrop-blur-[1px]">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 rounded bg-brand-charcoal/90 text-brand-green-400 font-mono text-[10px] font-bold border border-brand-green-500/30">
                    ROI DETECTED: {selectedSample.crop}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500 text-brand-charcoal font-mono text-[10px] font-black">
                    {selectedSample.confidence}% MATCH
                  </span>
                </div>

                <div className="flex justify-between items-end">
                  <div className="text-white text-xs font-mono drop-shadow">
                    LOC: {selectedSample.location}
                  </div>
                  <div className="text-[10px] text-white/80 font-mono">
                    MODEL: CropIQ-CV-v3.4
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Tag Bar */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold">{selectedSample.crop}</span>
                <span className="text-gray-300">·</span>
                <span className="text-gray-300">{selectedSample.location}</span>
              </div>
              <div className="text-xs font-mono text-brand-green-400 font-bold">
                {selectedSample.weightAvailable}
              </div>
            </div>
          </div>

          {/* Right: Diagnosis & Supply Chain Action Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              {/* Diagnosis Badge */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {selectedSample.status === 'healthy' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Healthy Harvest Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 font-bold text-xs">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      Pathogen Detected
                    </span>
                  )}
                  <span className="text-xs font-mono text-gray-500 font-semibold">
                    {selectedSample.confidence}% AI Confidence
                  </span>
                </div>
              </div>

              {/* Diagnosis Title */}
              <h3 className="text-2xl font-extrabold text-brand-charcoal mb-2">
                {selectedSample.status === 'healthy' ? 'Verified Premium Quality' : selectedSample.diseaseName}
              </h3>

              {/* Treatment / Agronomy Recommendation Box */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                    {selectedSample.status === 'healthy' ? 'Harvest Quality Summary' : 'Actionable Treatment Protocol'}
                  </span>
                  <span className="text-[10px] font-bold text-brand-green-700 bg-brand-green-100 px-2 py-0.5 rounded">
                    {lang === 'en' ? 'English' : lang === 'yo' ? 'Yorùbá' : 'Hausa'}
                  </span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  {selectedSample.treatment[lang]}
                </p>
              </div>

              {/* Supply Chain Specs Grid */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="p-3 bg-brand-green-50/50 rounded-xl border border-brand-green-200">
                  <div className="text-[10px] text-gray-500 uppercase font-bold">Grade Audit</div>
                  <div className="text-xs font-bold text-brand-green-800 mt-0.5 truncate">{selectedSample.harvestGrade}</div>
                </div>
                <div className="p-3 bg-yellow-50/50 rounded-xl border border-yellow-200">
                  <div className="text-[10px] text-gray-500 uppercase font-bold">AI Price Rate</div>
                  <div className="text-xs font-bold text-yellow-800 mt-0.5">{selectedSample.suggestedPrice}</div>
                </div>
                <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-200">
                  <div className="text-[10px] text-gray-500 uppercase font-bold">Batch Weight</div>
                  <div className="text-xs font-bold text-blue-800 mt-0.5">{selectedSample.weightAvailable}</div>
                </div>
              </div>
            </div>

            {/* Bottom Action Section */}
            <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleLogToSupplyChain}
                className="flex-1 bg-brand-green-500 hover:bg-brand-green-600 text-white font-bold py-3.5 px-6 rounded-2xl transition duration-200 shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Log to 5-Agent Supply Chain</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://cropiq.up.railway.app/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-100 hover:bg-gray-200 text-brand-charcoal font-semibold py-3.5 px-5 rounded-2xl transition text-sm flex items-center justify-center gap-1.5"
              >
                <span>Open Farmer App</span>
              </a>
            </div>

            {scanLogged && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Batch logged! Verification Agent & Dynamic Pricing Agent are evaluating listings now.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveCropScanner;
