import { useState, useEffect } from 'react';
import { 
  Users, 
  Activity, 
  FlaskConical, 
  Tv, 
  CheckCircle2, 
  Clock, 
  User, 
  ArrowRight, 
  HeartPulse, 
  Pill, 
  FileText, 
  Smartphone, 
  RefreshCw, 
  Plus, 
  AlertCircle,
  Accessibility,
  Baby,
  Volume2,
  Smile,
  Eye,
  Truck,
  Coins,
  ChevronDown,
  Calendar,
  Check,
  Search,
  Filter,
  Play,
  RotateCcw,
  Sparkles,
  Shield,
  HelpCircle,
  Database
} from 'lucide-react';
import { CareCentralLogoIcon } from './CareCentralLogo';

export default function DashboardMock() {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'laboratory' | 'pharmacy' | 'radiology' | 'physiotherapy' | 'gynecology' | 'ent' | 'dental' | 'ophthalmology' | 'fleet' | 'fees'
  >('overview');
  
  // Controls if we are in the "Interactive Sandbox" or showing the pristine production mockup first
  const isSandboxLaunched = true;

  // Live EMR Metrics State (fully reactive!)
  const [patientsCount, setPatientsCount] = useState(1482);
  const [admittedPercent, setAdmittedPercent] = useState(96.2);
  const [earningsCount, setEarningsCount] = useState(268200);
  const [responseTime, setResponseTime] = useState(0.02);

  // Sandbox data structures
  const [sysmexStatus, setSysmexStatus] = useState<'Idle' | 'Processing' | 'Completed'>('Idle');
  const [sysmexResults, setSysmexResults] = useState<{ parameter: string; value: string; status: string }[]>([]);
  const [dispensedMeds, setDispensedMeds] = useState<string[]>([]);
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [teethStatus, setTeethStatus] = useState<Record<number, 'Healthy' | 'Decayed' | 'Filled'>>({});
  const [acuityValue, setAcuityValue] = useState('20/20');
  const [ambulanceLocation, setAmbulanceLocation] = useState({ lat: 9.0227, lng: 38.7460, speed: 45 });
  const [invoiceItems, setInvoiceItems] = useState<{ desc: string; qty: number; price: number }[]>([
    { desc: "General OPD Consultation Fee", qty: 1, price: 350 },
    { desc: "Complete Blood Count (CBC) Lab Panel", qty: 1, price: 420 }
  ]);

  // Ambulance GPS Telemetry Sync loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (activeTab === 'fleet') {
        setAmbulanceLocation(prev => ({
          lat: prev.lat + (Math.random() * 0.0004 - 0.0002),
          lng: prev.lng + (Math.random() * 0.0004 - 0.0002),
          speed: Math.floor(Math.random() * 20) + 30
        }));
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [activeTab]);

  // Simulate active medical telemetry
  useEffect(() => {
    if (isSandboxLaunched) {
      const interval = setInterval(() => {
        setResponseTime(Number((0.01 + Math.random() * 0.02).toFixed(3)));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isSandboxLaunched]);

  const handleSimulatePatient = () => {
    setPatientsCount(prev => prev + 1);
    setAdmittedPercent(prev => Math.min(100, Number((prev + 0.1).toFixed(1))));
    setInvoiceItems(prev => [
      ...prev,
      { desc: `Ward Admission Care Record (#${patientsCount + 1})`, qty: 1, price: 1200 }
    ]);
    setEarningsCount(prev => prev + 1200);
  };

  const handleRunAnalyzer = () => {
    setSysmexStatus('Processing');
    setSysmexResults([]);
    setTimeout(() => {
      setSysmexStatus('Completed');
      setSysmexResults([
        { parameter: "WBC (White Blood Cells)", value: "6.8 x10³/µL", status: "Normal" },
        { parameter: "RBC (Red Blood Cells)", value: "4.72 x10⁶/µL", status: "Normal" },
        { parameter: "HGB (Hemoglobin)", value: "14.2 g/dL", status: "Normal" },
        { parameter: "PLT (Platelet Count)", value: "245 x10³/µL", status: "Normal" }
      ]);
      setPatientsCount(prev => prev + 1);
    }, 2000);
  };

  const handleDispenseMed = (med: string, price: number) => {
    if (!dispensedMeds.includes(med)) {
      setDispensedMeds(prev => [...prev, med]);
      setInvoiceItems(prev => [
        ...prev,
        { desc: `${med} Prescription Refill`, qty: 1, price }
      ]);
      setEarningsCount(prev => prev + price);
    }
  };

  const handleToothClick = (num: number) => {
    setSelectedTooth(num);
    const current = teethStatus[num] || 'Healthy';
    const next: Record<number, 'Healthy' | 'Decayed' | 'Filled'> = { ...teethStatus };
    if (current === 'Healthy') {
      next[num] = 'Decayed';
    } else if (current === 'Decayed') {
      next[num] = 'Filled';
      setInvoiceItems(prev => [
        ...prev,
        { desc: `Composite Filling - Tooth #${num}`, qty: 1, price: 950 }
      ]);
      setEarningsCount(prev => prev + 950);
    } else {
      next[num] = 'Healthy';
    }
    setTeethStatus(next);
  };

  return (
    <div id="dashboard-mock-wrapper" className="w-full bg-slate-100 rounded-2xl shadow-2xl overflow-hidden border border-slate-200/80 transition-all duration-300">
      
      {/* 1. Browser Chrome Window Header */}
      <div className="bg-white border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        {/* Linux/Mac styled control buttons */}
        <div className="flex items-center space-x-2 shrink-0">
          <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f]" />
        </div>
        
        {/* Browser URL Input Box */}
        <div className="flex-1 max-w-xl mx-4">
          <div className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1 px-4 text-[11px] text-slate-500 font-mono flex items-center justify-between select-all">
            <span className="text-slate-400">demo.carecentralerp.com</span>
            <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.2 rounded font-sans font-bold uppercase tracking-wider scale-90">Secure</span>
          </div>
        </div>
        
        {/* Right SSL / HTTPS Info Badge */}
        <div className="hidden sm:flex items-center space-x-2 text-[10px] text-slate-400 font-mono tracking-wider shrink-0">
          <Shield className="w-3.5 h-3.5 text-green-600" />
          <span>HTTPS // SECURE</span>
        </div>
      </div>

      {/* 2. Main Dark Portal App Core */}
      <div className="bg-[#070c19] text-slate-100 font-sans flex flex-col md:flex-row min-h-[580px] relative">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-[#0a1122] border-r border-slate-800 flex flex-col justify-between shrink-0 p-5 md:py-6">
          <div className="space-y-7">
            {/* Sidebar Logo */}
            <div className="flex items-center space-x-2.5 px-1.5">
              <div className="p-2 bg-[#0d1c3a] border border-[#0f67b1]/30 rounded-xl shrink-0">
                <CareCentralLogoIcon size="sm" />
              </div>
              <div>
                <span className="text-sm font-black tracking-tight text-white leading-none block">CareCentral</span>
                <span className="text-[7px] text-[#00b5ec] font-black uppercase tracking-widest font-mono">BELTECH ERP</span>
              </div>
            </div>

            {/* SPACIOUS MENUS (Anti-Crumpled) */}
            <nav className="space-y-4">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block px-1.5">ERP CORE NAV</span>
              <ul className="space-y-2">
                {[
                  { label: 'Overview Dashboard', tab: 'overview', icon: Activity },
                  { label: 'Laboratory Analyzer', tab: 'laboratory', icon: FlaskConical },
                  { label: 'Surgical Pharmacy', tab: 'pharmacy', icon: Pill },
                  { label: 'DICOM PACS Imaging', tab: 'radiology', icon: Tv },
                  { label: 'Physical Therapy', tab: 'physiotherapy', icon: Accessibility },
                  { label: 'Pediatric & Maternity', tab: 'gynecology', icon: Baby },
                  { label: 'Otolaryngology ENT', tab: 'ent', icon: Volume2 },
                  { label: 'Aesthetic Dental', tab: 'dental', icon: Smile },
                  { label: 'Corrective Ophthalmology', tab: 'ophthalmology', icon: Eye },
                  { label: 'Ambulance GPS Fleet', tab: 'fleet', icon: Truck },
                  { label: 'Clinical Financial Statement', tab: 'fees', icon: Coins },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.tab && isSandboxLaunched;
                  return (
                    <li key={item.tab}>
                      <button
                        onClick={() => {
                          setActiveTab(item.tab as any);
                        }}
                        className={`w-full flex items-center space-x-3.5 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 text-left cursor-pointer group ${
                          isActive 
                            ? 'bg-[#0f67b1] text-white shadow-lg shadow-blue-900/40' 
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                          isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                        }`} />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Sidebar Footnote */}
          <div className="pt-6 border-t border-slate-800/60 mt-6 px-1.5">
            <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span>BRANCH: ADDIS ABABA CORES</span>
            </div>
          </div>
        </aside>

        {/* Central Workspace Area */}
        <main className="flex-1 flex flex-col justify-between relative bg-[#070c19]">
          
          {/* Main workspace inner content */}
          <div className="p-6 space-y-6 flex-1">
            
            {/* Header Title inside Space Slate Portal */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div>
                <h3 className="text-lg font-black tracking-tight text-white">Central Admin Dashboard</h3>
                <p className="text-xs text-slate-400">CareCentral ERP Cloud Server • Core Node Status: Active</p>
              </div>
            </div>

            {/* Pristine metric stat blocks (Matching attachment layout) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
              
              {/* Stat 1: Total Patients */}
              <div className="bg-[#0a1122]/90 border border-slate-800/60 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">TOTAL PATIENTS</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white mt-2 leading-none">
                  {isSandboxLaunched ? patientsCount.toLocaleString() : "1,482"}
                </span>
                <span className="text-[10px] text-green-500 font-semibold mt-2 block">
                  ↑ +12% on last week
                </span>
              </div>

              {/* Stat 2: Admitted Today */}
              <div className="bg-[#0a1122]/90 border border-slate-800/60 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">DAILY ATTENDANCE</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-green-400 mt-2 leading-none">
                  {isSandboxLaunched ? `${admittedPercent}%` : "96.2%"}
                </span>
                <span className="text-[10px] text-slate-400 font-medium mt-2 block">
                  12 hospital wards occupied
                </span>
              </div>

              {/* Stat 3: Fee Collections */}
              <div className="bg-[#0a1122]/90 border border-slate-800/60 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">FEE COLLECTIONS</span>
                <span className="text-xl sm:text-2xl font-extrabold text-blue-400 mt-2 leading-none">
                  {isSandboxLaunched ? `${(earningsCount / 1000).toFixed(1)}k` : "268.2k"} ETB
                </span>
                <span className="text-[10px] text-green-500 font-semibold mt-2 block">
                  ↑ +21% on last week
                </span>
              </div>

              {/* Stat 4: System Response Time */}
              <div className="bg-[#0a1122]/90 border border-slate-800/60 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">RESPONSE TIME</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-cyan-400 mt-2 leading-none">
                  {responseTime}s
                </span>
                <span className="text-[10px] text-slate-400 font-medium mt-2 block">
                  system load: optimal
                </span>
              </div>

            </div>

            {/* ======================================================== */}
            {/* WORKSPACE SWITCH: ACTIVE SANDBOX                         */}
            {/* ======================================================== */}
            {/* ACTIVE INTERACTIVE SANDBOX WORKSPACE (Fully styled in beautiful dark theme) */}
            <div className="border border-slate-800 rounded-2xl overflow-hidden bg-[#090e1b]/80 p-5 space-y-6">
                
                {/* TAB VIEW: OVERVIEW */}
                {activeTab === 'overview' && (
                  <div className="space-y-5 animate-fadeIn">
                    <div className="bg-[#0d1c3a]/40 border border-[#0f67b1]/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[9px] bg-blue-900/40 text-[#00b5ec] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-mono">Simulate EMR Feed</span>
                        <p className="text-xs text-slate-300">Run hematology flow-cytometry or tooth assessments in other modules to dynamically view real-time metrics!</p>
                      </div>
                      <button
                        onClick={handleSimulatePatient}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow cursor-pointer flex items-center space-x-1.5 self-start sm:self-center transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Simulate Ward Patient Admit (+1)</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {/* Interactive Gender Arc */}
                      <div className="bg-[#0a1122] border border-slate-800/60 rounded-xl p-5 flex flex-col items-center justify-center">
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Patient Gender Ratio</span>
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                            <circle cx="50" cy="50" r="40" fill="transparent" stroke="#101b30" strokeWidth="14" />
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="40" 
                              fill="transparent" 
                              stroke="#0f67b1" 
                              strokeWidth="14" 
                              strokeDasharray="251.2" 
                              strokeDashoffset="30" 
                              strokeLinecap="round" 
                              className="transition-all duration-500" 
                            />
                          </svg>
                          <div className="absolute text-center">
                            <span className="text-lg font-black text-white block">88%</span>
                            <span className="text-[8px] font-bold text-slate-500 font-mono">MALE RANGE</span>
                          </div>
                        </div>
                      </div>

                      {/* Dynamic Admission Bar */}
                      <div className="bg-[#0a1122] border border-slate-800/60 rounded-xl p-5 flex flex-col justify-between">
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Admissions by Specialty</span>
                        <div className="h-32 flex items-end justify-between gap-3 pt-6 font-mono text-[9px] text-slate-500">
                          {[
                            { name: 'Eye', h: admittedPercent },
                            { name: 'Ped', h: 42 },
                            { name: 'Dent', h: 68 },
                            { name: 'ICU', h: 55 },
                            { name: 'OPD', h: 90 }
                          ].map((b, idx) => (
                            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                              <div className="w-full bg-[#00b5ec] rounded-t-sm transition-all duration-500" style={{ height: `${b.h}%` }}></div>
                              <span className="text-slate-400">{b.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB VIEW: LABORATORY */}
                {activeTab === 'laboratory' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white flex items-center space-x-2">
                      <FlaskConical className="w-4 h-4 text-[#00b5ec]" />
                      <span>Sysmex Hematology Analyzer COM4 Feed</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#0a1122] p-4 rounded-xl border border-slate-800 space-y-4 flex flex-col justify-between">
                        <p className="text-xs text-slate-400 leading-relaxed">Initiate a simulated flow-cytometry laser scan to stream clinical blood parameters directly to EMR ledgers.</p>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between text-xs text-slate-300">
                            <span>Sysmex Machine State:</span>
                            <span className={`font-mono font-bold ${sysmexStatus === 'Processing' ? 'text-amber-500 animate-pulse' : 'text-[#00b5ec]'}`}>{sysmexStatus}</span>
                          </div>
                          <button
                            onClick={handleRunAnalyzer}
                            disabled={sysmexStatus === 'Processing'}
                            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${sysmexStatus === 'Processing' ? 'animate-spin' : ''}`} />
                            <span>{sysmexStatus === 'Processing' ? 'Scanning Hematology...' : 'Trigger COM Port Sync'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="bg-[#040810] p-4 rounded-xl border border-slate-900 font-mono text-xs text-slate-300 min-h-[140px] flex flex-col justify-center">
                        {sysmexResults.length > 0 ? (
                          <div className="space-y-1.5">
                            {sysmexResults.map((p, idx) => (
                              <div key={idx} className="flex justify-between border-b border-slate-800 pb-1">
                                <span className="text-slate-500">{p.parameter}</span>
                                <span className="text-[#00b5ec] font-bold">{p.value}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-600 text-center italic">Ready to fetch COM stream...</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB VIEW: PHARMACY */}
                {activeTab === 'pharmacy' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white flex items-center space-x-2">
                      <Pill className="w-4 h-4 text-[#00b5ec]" />
                      <span>Live Pharmacy stock Barcode dispatcher</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { name: "Amoxicillin 500mg", batch: "AMX-2026", stock: 340, price: 120 },
                        { name: "Paracetamol 500mg", batch: "PCM-9281", stock: 1100, price: 45 },
                        { name: "Ciprofloxacin 500mg", batch: "CPR-1082", stock: 290, price: 280 }
                      ].map((med, idx) => {
                        const dispensed = dispensedMeds.includes(med.name);
                        return (
                          <div key={idx} className="bg-[#0a1122] p-4 rounded-xl border border-slate-800 flex flex-col justify-between space-y-3">
                            <div>
                              <span className="text-xs font-black text-white block">{med.name}</span>
                              <span className="text-[10px] text-slate-500 font-mono">Stock Qty: {med.stock - (dispensed ? 1 : 0)}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                              <span className="text-xs font-bold text-blue-400 font-mono">{med.price} ETB</span>
                              <button
                                onClick={() => handleDispenseMed(med.name, med.price)}
                                disabled={dispensed}
                                className={`text-[10px] px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                                  dispensed 
                                    ? 'bg-green-950 text-green-400 border border-green-900/40' 
                                    : 'bg-blue-600 hover:bg-blue-500 text-white'
                                }`}
                              >
                                {dispensed ? '✓ Synced' : 'Dispense'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TAB VIEW: RADIOLOGY */}
                {activeTab === 'radiology' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white flex items-center space-x-2">
                      <Tv className="w-4 h-4 text-[#00b5ec]" />
                      <span>DICOM PACS High-Res Radiography Study</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#040810] border border-slate-900 rounded-xl h-44 flex flex-col justify-between p-3">
                        <span className="text-[9px] font-mono text-slate-500">STUDY_UID: 2.16.840.1.113662</span>
                        <div className="text-center">
                          <HeartPulse className="w-10 h-10 text-rose-500/40 animate-pulse mx-auto" />
                          <span className="text-[9px] font-mono text-slate-400 block mt-1">PACS MEDICAL CT RENDER</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 text-right">GE Healthcare XR30</span>
                      </div>
                      <div className="bg-[#0a1122] p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <p className="text-xs text-slate-400">Validate the active medical imaging study to record clinical findings inside Odoo logs.</p>
                        <button
                          onClick={() => {
                            setInvoiceItems(prev => [...prev, { desc: "Chest PA Digital CT Diagnostic Film", qty: 1, price: 850 }]);
                            setEarningsCount(prev => prev + 850);
                          }}
                          className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg cursor-pointer transition-all"
                        >
                          Approve Study & Post Fee (850 Birr)
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB VIEW: PHYSIOTHERAPY */}
                {activeTab === 'physiotherapy' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white">Rehabilitation Range-of-Motion (ROM) Tool</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#0a1122] p-4 rounded-xl border border-slate-800 text-xs space-y-1.5 font-mono text-slate-300">
                        <div className="flex justify-between border-b border-slate-800 pb-1">
                          <span>Sartorius ROM Scope:</span>
                          <span className="font-bold text-green-400">45° (Normal)</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-800 pb-1">
                          <span>Shoulder Rotation:</span>
                          <span className="font-bold text-amber-500">110° (Restricted)</span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setInvoiceItems(prev => [...prev, { desc: "Goniometric Range-of-Motion Session", qty: 1, price: 600 }]);
                          setEarningsCount(prev => prev + 600);
                        }}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs p-4 rounded-xl cursor-pointer transition-all"
                      >
                        Log Physiotherapy Consultation (600 Birr)
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB VIEW: GYNECOLOGY */}
                {activeTab === 'gynecology' && (
                  <div className="bg-[#0a1122] p-5 rounded-xl border border-slate-800 space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white">Antenatal Obstetrical Growth Graph</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Gestational Age", val: "24 Weeks" },
                        { label: "Fetal Heart Beat", val: "145 BPM" },
                        { label: "Fundal Height", val: "22 cm" }
                      ].map((p, i) => (
                        <div key={i} className="bg-[#050914] p-3 rounded-lg border border-slate-900 text-center">
                          <span className="text-[9px] text-slate-500 block uppercase font-mono">{p.label}</span>
                          <span className="text-xs font-black text-white block mt-1">{p.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB VIEW: ENT */}
                {activeTab === 'ent' && (
                  <div className="bg-[#0a1122] p-5 rounded-xl border border-slate-800 space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white">Pure-Tone Tympanometry Audiology dB Decibels</h4>
                    <div className="h-20 flex items-end gap-1 font-mono text-[8px] text-slate-500">
                      {[25, 40, 15, 30, 45, 60, 25, 10, 5, 20].map((v, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-blue-500/80 rounded-t" style={{ height: `${v}%` }}></div>
                          <span>{i * 1000}Hz</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB VIEW: DENTAL */}
                {activeTab === 'dental' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider font-mono">Dentition Odontogram Mapping</h4>
                      <span className="text-[10px] text-[#00b5ec]">Click tooth to toggle decayed/filled index</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 justify-center max-w-lg mx-auto bg-[#0a1122] p-4 rounded-xl border border-slate-800">
                      {Array.from({ length: 16 }).map((_, i) => {
                        const num = i + 1;
                        const status = teethStatus[num] || 'Healthy';
                        return (
                          <button
                            key={num}
                            onClick={() => handleToothClick(num)}
                            className={`w-9 h-10 rounded-lg flex flex-col items-center justify-between p-1 border text-[9px] font-black cursor-pointer transition-all ${
                              status === 'Decayed'
                                ? 'bg-red-950 border-red-800 text-red-400'
                                : status === 'Filled'
                                ? 'bg-green-950 border-green-800 text-green-400'
                                : 'bg-[#0c1527] border-slate-800 text-slate-400 hover:border-[#0f67b1]'
                            }`}
                          >
                            <span>#{num}</span>
                            <Smile className="w-3 h-3" />
                            <span>{status === 'Decayed' ? 'DEC' : status === 'Filled' ? 'FIL' : 'OK'}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TAB VIEW: OPHTHALMOLOGY */}
                {activeTab === 'ophthalmology' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white">Refractive Vision Snellen Assessment</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#040810] p-4 rounded-xl text-center space-y-1 font-mono tracking-widest text-slate-400">
                        <div className="text-3xl text-white font-bold">E</div>
                        <div className="text-xl text-slate-300 font-bold">F P</div>
                        <div className="text-base text-slate-500 font-bold">T O Z</div>
                      </div>
                      <div className="bg-[#0a1122] p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <div className="space-y-2">
                          <label className="text-[10px] text-slate-400 block uppercase tracking-wider">Acuity Calibration</label>
                          <div className="grid grid-cols-4 gap-1.5">
                            {['20/20', '20/30', '20/40', '20/50'].map(v => (
                              <button
                                key={v}
                                onClick={() => setAcuityValue(v)}
                                className={`py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all border ${
                                  acuityValue === v ? 'bg-blue-600 border-blue-600 text-white' : 'bg-[#040810] border-slate-800 text-slate-400 hover:border-slate-700'
                                }`}
                              >
                                {v}
                              </button>
                            ))}
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setInvoiceItems(prev => [...prev, { desc: `Ocular Refraction Astigmatism Correction (${acuityValue})`, qty: 1, price: 300 }]);
                            setEarningsCount(prev => prev + 300);
                          }}
                          className="w-full mt-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg cursor-pointer"
                        >
                          Commit Prescription (300 Birr)
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB VIEW: FLEET */}
                {activeTab === 'fleet' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white flex items-center space-x-2">
                      <Truck className="w-4 h-4 text-[#00b5ec]" />
                      <span>GPS ICU Ambulance Dispatch Telemetry</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#040810] h-36 rounded-xl border border-slate-900 relative flex flex-col justify-between p-3 overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-10">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-ping mx-auto"></div>
                          <span className="text-[10px] font-mono text-white bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded block mt-1">Kazanchis Rapid Unit</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 z-10">COORDS: {ambulanceLocation.lat.toFixed(4)}°N, {ambulanceLocation.lng.toFixed(4)}°E</span>
                        <span className="text-[9px] font-mono text-[#00b5ec] z-10 text-right">SPEED: {ambulanceLocation.speed} km/h</span>
                      </div>
                      <div className="bg-[#0a1122] p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <p className="text-xs text-slate-400">Instantly generate a priority ER dispatch route synced directly to emergency medical response logs.</p>
                        <button
                          onClick={() => {
                            setInvoiceItems(prev => [...prev, { desc: "ICU Rapid Emergency Paramedic Dispatch", qty: 1, price: 1500 }]);
                            setEarningsCount(prev => prev + 1500);
                          }}
                          className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg cursor-pointer transition-all"
                        >
                          Dispatch Ambulance (1,500 Birr)
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB VIEW: FEES */}
                {activeTab === 'fees' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-extrabold text-white">Live EMR Account Balance Sheet & Ledgers</h4>
                    <div className="bg-[#040810] rounded-xl border border-slate-900 p-4 font-mono text-xs text-slate-300 space-y-2">
                      <div className="flex justify-between text-slate-500 border-b border-slate-800 pb-1.5 font-bold uppercase tracking-wider text-[10px]">
                        <span>Diagnostic / Logged Treatment</span>
                        <span>Fee Amount</span>
                      </div>
                      <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1">
                        {invoiceItems.map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{item.desc}</span>
                            <span className="text-[#00b5ec]">{item.price} Birr</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between border-t border-slate-800 pt-2 font-bold text-white text-sm">
                        <span>Total Simulated Invoice Amount:</span>
                        <span className="text-green-400">
                          {invoiceItems.reduce((acc, i) => acc + i.price, 0)} Birr
                        </span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

          </div>

          {/* Footer of mock console */}
          <footer className="bg-[#050a16] border-t border-slate-800/80 px-6 py-3 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-2">
            <span>CARECENTRAL CLIENT TERMINAL v18.04</span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1.5"><Shield className="w-3.5 h-3.5 text-green-500" /> <span>AES-256 SYNCED</span></span>
              <span>BELTECH solutions plc</span>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}
