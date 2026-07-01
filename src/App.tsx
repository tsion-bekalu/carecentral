import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  UserCheck, CalendarRange, Stethoscope, FlaskConical, Activity,
  Brain, LayoutGrid, Cloud, Server, TrendingUp, ShieldCheck, 
  Settings, Eye, Heart, Pill, Accessibility, Sparkles, Flame, 
  Bed, Scissors, Package, DollarSign, Users, Coins, Clock,
  Layers, ClipboardList, Milestone, Calendar, Tv, FileText, 
  TestTube, HeartPulse, ShieldAlert, History, Network, BarChart3, 
  Smartphone, Cpu, ScanBarcode, Calculator, Boxes, ShoppingCart, 
  UserCog, FileSpreadsheet, Fingerprint, MessageSquare, PieChart, 
  Zap, Layers3, Dribbble, Compass, CheckCircle2, ChevronDown, ChevronUp,
  ArrowRight, Award, Plus, Check, Play, User 
} from 'lucide-react';

// Data imports
import { 
  STATISTICS, 
  CORE_MODULES, 
  SPECIALTY_MODULES, 
  WHY_CHOOSE_CARECENTRAL, 
  FEATURES, 
  INTEGRATIONS, 
  PRICING_PLANS, 
  TESTIMONIALS, 
  FAQS, 
  INITIAL_LEADS 
} from './data';
import { CoreModule, LeadSubmission } from './types';

// Component imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DashboardMock from './components/DashboardMock';
import AdminPortal from './components/AdminPortal';
import ModuleDetailModal from './components/ModuleDetailModal';
import { DemoRequestModal, ContactSalesModal } from './components/FormsModals';
import { CareCentralLogo, CareCentralLogoIcon } from './components/CareCentralLogo';

// Custom Universal Icon Helper
function Icon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  switch (name) {
    case 'UserCheck': return <UserCheck className={className} />;
    case 'CalendarRange': return <CalendarRange className={className} />;
    case 'Stethoscope': return <Stethoscope className={className} />;
    case 'FlaskConical': return <FlaskConical className={className} />;
    case 'Activity': return <Activity className={className} />;
    case 'Brain': return <Brain className={className} />;
    case 'LayoutGrid': return <LayoutGrid className={className} />;
    case 'Cloud': return <Cloud className={className} />;
    case 'Server': return <Server className={className} />;
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Settings': return <Settings className={className} />;
    case 'Eye': return <Eye className={className} />;
    case 'Heart': return <Heart className={className} />;
    case 'Pill':
    case 'Pills': return <Pill className={className} />;
    case 'Accessibility': return <Accessibility className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Flame': return <Flame className={className} />;
    case 'Bed': return <Bed className={className} />;
    case 'Scissors': return <Scissors className={className} />;
    case 'Package': return <Package className={className} />;
    case 'DollarSign': return <DollarSign className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Coins': return <Coins className={className} />;
    case 'Clock': return <Clock className={className} />;
    case 'Layers': return <Layers className={className} />;
    case 'ClipboardList': return <ClipboardList className={className} />;
    case 'Milestone': return <Milestone className={className} />;
    case 'Calendar': return <Calendar className={className} />;
    case 'Tv': return <Tv className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'TestTube': return <TestTube className={className} />;
    case 'HeartPulse': return <HeartPulse className={className} />;
    case 'ShieldAlert': return <ShieldAlert className={className} />;
    case 'History': return <History className={className} />;
    case 'Network': return <Network className={className} />;
    case 'BarChart3': return <BarChart3 className={className} />;
    case 'Smartphone': return <Smartphone className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'ScanBarcode': return <ScanBarcode className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Boxes': return <Boxes className={className} />;
    case 'ShoppingCart': return <ShoppingCart className={className} />;
    case 'UserCog': return <UserCog className={className} />;
    case 'FileSpreadsheet': return <FileSpreadsheet className={className} />;
    case 'Fingerprint': return <Fingerprint className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'PieChart': return <PieChart className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Layers3': return <Layers3 className={className} />;
    case 'Dribbble': return <Dribbble className={className} />;
    case 'Compass': return <Compass className={className} />;
    case 'CheckCircle2': return <CheckCircle2 className={className} />;
    default: return <Activity className={className} />;
  }
}

export default function App() {
  // Leads & CRM State
  const [leads, setLeads] = useState<LeadSubmission[]>(() => {
    const cached = localStorage.getItem('carecentral_crm_leads');
    return cached ? JSON.parse(cached) : INITIAL_LEADS;
  });

  useEffect(() => {
    localStorage.setItem('carecentral_crm_leads', JSON.stringify(leads));
  }, [leads]);

  // View States
  const [isAdminView, setIsAdminView] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'modules' | 'pricing' | 'faq'>('home');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [salesModalOpen, setSalesModalOpen] = useState(false);
  const [selectedCoreModule, setSelectedCoreModule] = useState<CoreModule | null>(null);

  // Filter category state for Specialties
  const [specialtyCategory, setSpecialtyCategory] = useState<'All' | 'Clinical' | 'Operations' | 'Financial' | 'Administrative'>('All');

  // Integrations filter category state
  const [integrationCategory, setIntegrationCategory] = useState<'All' | 'Odoo Native' | 'Hardware' | 'Standards'>('All');

  // Pricing pricing billing cycle toggle
  const [annualBilling, setAnnualBilling] = useState(false);

  // FAQ accordion open/close map
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Active testimonial slider index
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Tracking notifications for CRM
  const [newLeadSubmitted, setNewLeadSubmitted] = useState(false);

  // Form submit callback
  const handleAddLead = (newLead: Omit<LeadSubmission, 'id' | 'createdAt'>) => {
    const fullyFormedLead: LeadSubmission = {
      ...newLead,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setLeads(prev => [fullyFormedLead, ...prev]);
    setNewLeadSubmitted(true);
  };

  // Status update callback (CRM)
  const handleUpdateLeadStatus = (id: string, newStatus: LeadSubmission['status']) => {
    setLeads(prev => prev.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead));
  };

  // Why CareCentral Card List Mapping
  const whyCareCentralCards = [
    { title: "Modern EMR", icon: "ClipboardList", desc: "Digital clinical charts with timelines and specialty odor charts." },
    { title: "Hospital ERP", icon: "LayoutGrid", desc: "Sync clinical workflows with stock control and ledger accounting." },
    { title: "Cloud Ready", icon: "Cloud", desc: "Hosted securely on premium offsite web nodes with daily safe reserves." },
    { title: "On-Premise Ready", icon: "Server", desc: "Deploy physically onto internal hospital frames for full latency lock." },
    { title: "Fully Scalable", icon: "TrendingUp", desc: "Multi-department registries linking clinic branch chains instantly." },
    { title: "Enterprise Secure", icon: "ShieldCheck", desc: "Complete cryptographic backups, role permissions, and compliance." },
    { title: "Easy to Use", icon: "Eye", desc: "Simplified clinical flows designed with doctor clicks kept to a minimum." },
    { title: "Highly Customizable", icon: "Settings", desc: "Adapts perfectly to local Ethiopian tax scales and medical device COM ports." }
  ];

  // Specialty Filter Logic
  const filteredSpecialties = SPECIALTY_MODULES.filter(s => {
    if (specialtyCategory === 'All') return true;
    return s.category === specialtyCategory;
  });

  // Integrations Filter Logic
  const filteredIntegrations = INTEGRATIONS.filter(i => {
    if (integrationCategory === 'All') return true;
    return i.category === integrationCategory;
  });

  // Auto-switch Testimonials occasionally
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx(prev => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Main CRM Switch
  if (isAdminView) {
    return (
      <AdminPortal 
        leads={leads}
        onUpdateStatus={handleUpdateLeadStatus}
        onAddLead={handleAddLead}
        onClose={() => {
          setIsAdminView(false);
          setNewLeadSubmitted(false);
        }}
      />
    );
  }

  return (
    <div id="carecentral-website-root" className="min-h-screen bg-white text-slate-800 selection:bg-blue-600 selection:text-white overflow-hidden scroll-smooth">
      
      {/* 1. Navbar */}
      <Navbar 
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenSales={() => setSalesModalOpen(true)}
        onToggleAdmin={() => setIsAdminView(true)}
        showAdminBadge={newLeadSubmitted}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Home Tab: Simple, Introductory, and Captivating Landing Page */}
      {activeTab === 'home' && (
        <>
          {/* 2. Hero Section */}
          <header id="hero" className="relative pt-12 pb-20 md:pt-16 md:pb-24 bg-gradient-to-b from-blue-50/50 via-white to-white border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center text-center space-y-12 max-w-5xl mx-auto">
                
                {/* Content Block */}
                <div className="space-y-6 max-w-3xl mx-auto flex flex-col items-center">
                  {/* Hero Brand Identity Badge with the newly designed responsive CareCentral Logo */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-2">
                    <div className="p-3 bg-white border border-slate-100 rounded-2xl shadow-md shadow-blue-100/40 shrink-0 flex items-center justify-center transition-transform hover:scale-105 duration-300">
                      <CareCentralLogoIcon size="lg" />
                    </div>
                    <div className="text-center sm:text-left space-y-1">
                      <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[9px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic">
                        Ethiopia's Leading Healthcare ERP
                      </span>
                      <h2 className="text-[10px] font-black text-slate-400 font-mono tracking-[0.2em] uppercase">Beltech Solutions PLC</h2>
                    </div>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-900 tracking-tight font-display leading-[1.1] text-center">
                    Healthcare Management <br />
                    <span className="text-blue-500">
                      Made Simple.
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
                    CareCentral is Ethiopia's premier modular Healthcare ERP system. Crafted on top of Odoo, it seamlessly integrates clinical medical records, scheduling, queue token boards, pharmaceutical stock controls, and financial ledgers into one secure, centralized database.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full sm:w-auto">
                    <button 
                      onClick={() => setDemoModalOpen(true)}
                      className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-200/60 hover:opacity-95 hover:shadow-xl transition-all cursor-pointer text-center flex items-center justify-center space-x-2"
                    >
                      <span>Request a Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => { setActiveTab('modules'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="w-full sm:w-auto px-8 py-3.5 bg-white border border-slate-200 text-slate-600 rounded-lg font-bold hover:bg-slate-50 transition-all text-center cursor-pointer"
                    >
                      Explore Features
                    </button>
                  </div>

                  {/* Trust Badge Grid */}
                  <div className="pt-6 border-t border-slate-100 flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                    <span className="font-bold text-slate-400">PARTNERS & STATIONS:</span>
                    <span className="flex items-center space-x-1"><Award className="w-4 h-4 text-blue-500" /> <span>Addis Ababa, ET</span></span>
                    <span className="flex items-center space-x-1"><Check className="w-4 h-4 text-green-500" /> <span>Odoo Certified Core</span></span>
                  </div>
                </div>

                {/* Right Interactive Dashboard Column positioned vertically at the bottom of the texts */}
                <div className="w-full max-w-5xl mx-auto pt-4">
                  <DashboardMock />
                </div>

              </div>
            </div>
          </header>

          {/* 3. Trusted Platform Section */}
          <section id="trusted" className="py-16 bg-white border-y border-slate-100 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic">Trusted Nationwide</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0b4c8c] tracking-tight">The Core Metrics of Our Platform</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {STATISTICS.map((stat, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                    className="bg-white border border-slate-100 rounded-2xl p-6 text-center space-y-2 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#0b4c8c] to-[#00b5ec] font-sans">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold text-slate-900 tracking-wide">{stat.label}</div>
                    <div className="text-[10px] text-slate-500 font-sans leading-normal">{stat.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Core Pillars of CareCentral (Bento Grid Style) */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3 flex flex-col items-center">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Core Architecture</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight font-display">
                  The Three Core Pillars of CareCentral
                </h2>
                <p className="text-slate-500 text-sm">
                  We bridge clinical excellence with corporate enterprise efficiency by integrating medical workflows and full ERP functionality onto a single localized database.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pillar 1: Clinical Suite */}
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0 }}
                  className="bg-gradient-to-b from-slate-50 to-white border border-slate-100 p-8 rounded-2xl shadow-xs space-y-6 flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shadow-xs">
                      <Stethoscope className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 font-display">1. Clinical & Specialties Suite</h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      A robust digital clinic framework giving medical personnel immediate, safe access to patient care histories. Empower doctors with specialized clinical modules.
                    </p>
                    <ul className="space-y-2.5 pt-2 text-xs text-slate-600">
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>SOAP Consultation Clinical Notes</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>Interactive OPD, ICU & ER Modules</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>Lab & Specialty Dental/Ophthalmic Charts</span>
                      </li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => { setActiveTab('modules'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="mt-6 text-xs font-bold text-blue-600 flex items-center space-x-1.5 hover:text-blue-700 transition-colors w-fit cursor-pointer"
                  >
                    <span>View Clinical Modules</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>

                {/* Pillar 2: Odoo ERP Integration */}
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  className="bg-gradient-to-b from-slate-50 to-white border border-slate-100 p-8 rounded-2xl shadow-xs space-y-6 flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-blue-50/70 text-[#0f67b1] rounded-xl flex items-center justify-center shadow-xs">
                      <Settings className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 font-sans">2. Back-Office Odoo ERP Core</h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      Unlike pure EMRs, we provide the full enterprise muscle of Odoo ERP. Sync clinical transactions automatically to general ledgers, human resource sheets, and supply networks.
                    </p>
                    <ul className="space-y-2.5 pt-2 text-xs text-slate-600">
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#00b5ec] shrink-0" />
                        <span>Real-Time Double-Entry Accounting</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#00b5ec] shrink-0" />
                        <span>Ethiopian Tax & Bank Compliant Payroll</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#00b5ec] shrink-0" />
                        <span>Pharmaceutical Stock & Inventory Alerts</span>
                      </li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => { setActiveTab('modules'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="mt-6 text-xs font-bold text-[#0f67b1] flex items-center space-x-1.5 hover:text-[#0b4c8c] transition-colors w-fit cursor-pointer"
                  >
                    <span>Explore ERP Features</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>

                {/* Pillar 3: Connected Healthcare Ecosystem */}
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  className="bg-gradient-to-b from-slate-50 to-white border border-slate-100 p-8 rounded-2xl shadow-xs space-y-6 flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center shadow-xs">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 font-display">3. Connected Ecosystem & IoT</h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      Bridge physical laboratory analyzers, PACS imaging servers, and multi-branch structures directly into one live dashboard. Enable real-time updates across departments.
                    </p>
                    <ul className="space-y-2.5 pt-2 text-xs text-slate-600">
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span>Machine & Lab Analyzer Interfacing</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span>Multi-Branch Cloud Data Syncing</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span>Biometric Clock-In Gate Integrations</span>
                      </li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => { setActiveTab('modules'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="mt-6 text-xs font-bold text-cyan-600 flex items-center space-x-1.5 hover:text-cyan-700 transition-colors w-fit cursor-pointer"
                  >
                    <span>See Hardware Interfacing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 5. Why Choose CareCentral Checklist (Moved to Landing Page as Requested!) */}
          <section id="why-choose" className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3 flex flex-col items-center">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Local Advantage</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight font-display">
                  Why Choose CareCentral?
                </h2>
                <p className="text-slate-500 text-sm">
                  We stand apart through local implementation expertise, global Odoo-native stability, and tailored pricing.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {WHY_CHOOSE_CARECENTRAL.map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                    className="bg-white border border-slate-200/50 p-5 rounded-xl flex flex-col justify-between hover:shadow-sm transition-all"
                  >
                    <div className="space-y-2">
                      <div className="p-1 bg-blue-50 text-blue-600 border border-blue-100/30 rounded-md w-fit shadow-xs">
                        <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 tracking-tight">{item.title}</h4>
                    </div>
                    <p className="text-slate-500 text-[10px] mt-2 leading-relaxed font-sans">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Implementation Blueprint Section */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3 flex flex-col items-center">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Professional Delivery</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b4c8c] tracking-tight font-sans">
                  Our Hospital Implementation Blueprint
                </h2>
                <p className="text-slate-500 text-sm">
                  Going live is a medical-grade operation. Beltech Solutions ensures zero data loss and total staff onboarding.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                {/* Horizontal progress indicator lines for desktop */}
                <div className="hidden md:block absolute top-[2.25rem] left-[15%] right-[15%] h-0.5 bg-slate-100 -z-0"></div>

                {[
                  {
                    step: "01",
                    title: "Operational Audit",
                    description: "Our Addis Ababa team conducts an on-site study of clinical workflows, active software, and active hardware compatibility."
                  },
                  {
                    step: "02",
                    title: "System Provisioning",
                    description: "We configure a dedicated high-availability CareCentral cloud server or local physical server syncing with Odoo core."
                  },
                  {
                    step: "03",
                    title: "Legacy Data Migration",
                    description: "Patient databases, pharmaceutical stocks, and ledger accounts are cleansed and imported to Odoo-native models."
                  },
                  {
                    step: "04",
                    title: "Staff Certification",
                    description: "Doctors, receptionists, pharmacists, and accountants go through rigorous hands-on training with real-time support."
                  }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, scale: 0.92, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
                    className="relative z-10 bg-white p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all space-y-3 text-center md:text-left"
                  >
                    <div className="w-10 h-10 bg-gradient-to-tr from-[#0b4c8c] to-[#00b5ec] text-white font-extrabold text-sm rounded-full flex items-center justify-center mx-auto md:mx-0 shadow-md">
                      {item.step}
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 tracking-tight">{item.title}</h4>
                    <p className="text-slate-500 text-[10px] leading-relaxed font-sans">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}


      {/* Modules & Apps Tab Content */}
      {activeTab === 'modules' && (
        <>
          {/* 4. Why CareCentral Grid */}
      <section id="why-carecentral" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 flex flex-col items-center">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Platform Strengths</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight font-display">
              Built to Deliver Trust and Reliability
            </h2>
            <p className="text-slate-500 text-sm">
              Hospital operations demand absolute durability. We combines clinical agility with enterprise power.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyCareCentralCards.map((card, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className="p-2.5 bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white rounded-xl w-fit transition-colors duration-200">
                  <Icon name={card.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 mt-4 tracking-wide">{card.title}</h3>
                <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-sans">{card.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* 5. Core Modules Detail Matrix */}
      <section id="modules" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 flex flex-col items-start">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Core Functional Suite</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight font-display">
                Medical & Operations Modules
              </h2>
              <p className="text-slate-500 text-sm max-w-xl">
                Explore our deep, specialized medical departments. Click "Learn More" on any card to view operational flow charts.
              </p>
            </div>
            <button 
              onClick={() => setDemoModalOpen(true)}
              className="bg-gradient-to-r from-blue-600 to-blue-500 hover:opacity-95 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all cursor-pointer w-fit shadow-md shadow-blue-200/50"
            >
              Request Modular Quote
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_MODULES.map((mod, idx) => (
              <motion.div 
                key={mod.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                className="bg-white border border-slate-100 rounded-2xl p-6.5 shadow-sm hover:shadow-md hover:border-blue-100/70 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 bg-blue-50 text-[#0f67b1] rounded-xl">
                      <Icon name={mod.icon} className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] text-blue-500 font-mono font-bold uppercase tracking-wider bg-blue-50/50 px-2 py-0.5 rounded">Odoo Ready</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">{mod.title}</h3>
                    <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-sans">{mod.description}</p>
                  </div>
                  
                  {/* Highlights Bullet Matrix */}
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {mod.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-2 text-[11px] text-slate-600">
                        <Check className="w-3.5 h-3.5 text-[#00b5ec] flex-shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => setSelectedCoreModule(mod)}
                  className="mt-6 w-full py-2.5 bg-gradient-to-r from-blue-50 to-blue-50/50 hover:from-blue-100 hover:to-blue-50 border border-blue-100/70 rounded-xl text-xs font-bold text-[#0f67b1] transition-all cursor-pointer text-center shadow-xs"
                >
                  Learn More & Detail Flow
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* 6. Specialty Modules */}
      <section id="specialties" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 flex flex-col items-center">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Bento Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b4c8c] tracking-tight font-sans">
              Enterprise Specialties Matrix
            </h2>
            <p className="text-slate-500 text-sm">
              CareCentral is built modularly. Toggle categories below to view custom medical registries.
            </p>
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap justify-center gap-3.5 border-b border-slate-100 pb-5">
            {(['All', 'Clinical', 'Operations', 'Financial', 'Administrative'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setSpecialtyCategory(cat)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  specialtyCategory === cat 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-200/50' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent hover:border-slate-200'
                }`}
              >
                {cat === 'All' ? 'All Specialties' : `${cat}`}
              </button>
            ))}
          </div>

          {/* Specialties Bento Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredSpecialties.map((spec, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: (idx % 5) * 0.04 }}
                className="bg-slate-50/50 border border-slate-100 p-5 rounded-2xl hover:bg-white hover:shadow-md hover:border-[#00b5ec]/50 hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-blue-50 text-[#0f67b1] rounded-xl">
                      <Icon name={spec.icon} className="w-4 h-4" />
                    </div>
                    <span className="text-[8px] bg-slate-200/70 px-2 py-0.5 rounded font-mono text-slate-600 uppercase tracking-wider">{spec.category}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 mt-4 group-hover:text-[#0b4c8c] transition-colors">{spec.title}</h3>
                  <p className="text-slate-500 text-[10px] mt-1.5 leading-normal font-sans">{spec.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* 7. Features Grid Section */}
      <section id="features" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 flex flex-col items-center">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Platform Features</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight font-display">
              Uncompromising Operational Checklist
            </h2>
            <p className="text-slate-500 text-sm">
              We cover every administrative and diagnostic vector to support modern patient wellness.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: (idx % 3) * 0.05 }}
                className="bg-white border border-slate-100 p-4.5 rounded-xl shadow-xs flex items-start space-x-3 hover:border-blue-100 transition-colors"
              >
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg flex-shrink-0 mt-0.5">
                  <Icon name={feat.icon} className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 tracking-tight">{feat.title}</h4>
                  <p className="text-slate-500 text-[11px] mt-1 leading-normal font-sans">{feat.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* 8. Integrations */}
      <section id="integrations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#0f67b1] uppercase tracking-widest font-mono">IoT & Odoo Interfacing</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b4c8c] tracking-tight font-sans">
              Unrivaled Software & Hardware Integrations
            </h2>
            <p className="text-slate-500 text-sm">
              Leverage Odoo ERP's native applications or interface directly with laboratory machinery.
            </p>
          </div>

          {/* Filter controls */}
          <div className="flex flex-wrap justify-center gap-1.5 border-b border-slate-100 pb-4">
            {(['All', 'Odoo Native', 'Hardware', 'Standards'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setIntegrationCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${integrationCategory === cat ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
              >
                {cat === 'All' ? 'All Channels' : cat}
              </button>
            ))}
          </div>

          {/* Integrations Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredIntegrations.map((integ, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: (idx % 4) * 0.05 }}
                className="bg-slate-50/50 border border-slate-100 p-4.5 rounded-xl hover:bg-white hover:shadow transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-blue-50 text-[#0f67b1] rounded-lg">
                    <Icon name={integ.icon} className="w-4 h-4" />
                  </div>
                  <span className={`text-[8px] font-bold font-mono px-2 py-0.2 rounded uppercase tracking-wider ${
                    integ.category === 'Odoo Native' ? 'bg-blue-100 text-blue-700' :
                    integ.category === 'Hardware' ? 'bg-cyan-100 text-cyan-700' :
                    'bg-slate-200 text-slate-600'
                  }`}>
                    {integ.category}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900">{integ.title}</h4>
                <p className="text-slate-500 text-[10px] mt-1 leading-normal font-sans">{integ.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
        </>
      )}


      {/* Pricing Tab Content */}
      {activeTab === 'pricing' && (
        <>
          {/* 9. Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 flex flex-col items-center">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Flexible local Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight font-display">
              Plans Crafted for Ethiopia's Economy
            </h2>
            
            {/* Billing Cycle Toggle */}
            <div className="inline-flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-xs">
              <button 
                onClick={() => setAnnualBilling(false)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${!annualBilling ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
              >
                Monthly Plan
              </button>
              <button 
                onClick={() => setAnnualBilling(true)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${annualBilling ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
              >
                <span>Annual Commit</span>
                <span className="bg-green-100 text-green-700 text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase tracking-wider">Save 10%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {PRICING_PLANS.map((plan, idx) => {
              // Calculate discount price
              const computedPrice = annualBilling && idx === 0 
                ? (15000 * 0.9).toLocaleString() 
                : plan.price;
              const computedPeriod = annualBilling && idx === 0 ? "ETB/month (billed annually)" : plan.period;

              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 35, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                  className={`bg-white border rounded-2xl p-6.5 shadow-sm flex flex-col justify-between relative ${idx === 0 ? 'border-blue-200 ring-1 ring-blue-100' : 'border-slate-100'}`}
                >
                  {plan.badge && (
                    <span className={`absolute -top-3 right-6 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border font-mono ${
                      idx === 0 ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-cyan-100 text-cyan-800 border-cyan-200'
                    }`}>
                      {plan.badge}
                    </span>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight">{plan.title}</h3>
                      <p className="text-slate-500 text-xs mt-1 font-sans">{plan.description}</p>
                    </div>

                    <div className="flex items-baseline space-x-1 border-y border-slate-100 py-4">
                      <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans">{computedPrice}</span>
                      <span className="text-xs font-mono font-medium text-slate-500">{computedPeriod}</span>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">What's Included</h4>
                      <ul className="space-y-2 text-xs">
                        {plan.includes.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start space-x-2 text-slate-700">
                            <Check className="w-4 h-4 text-[#00b5ec] flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button 
                    onClick={idx === 0 ? () => setDemoModalOpen(true) : () => setSalesModalOpen(true)}
                    className={`mt-8 w-full py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase cursor-pointer text-center transition-all ${
                      idx === 0 
                        ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow shadow-blue-600/15 hover:opacity-95' 
                        : 'border border-blue-500 hover:bg-blue-50/50 text-[#0f67b1]'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>



        </>
      )}


      {/* Support & FAQ Tab Content */}
      {activeTab === 'faq' && (
        <>
          {/* 11. Testimonials Slider */}
      <section id="testimonials" className="py-20 bg-slate-950 text-white overflow-hidden relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          
          <div className="text-center space-y-2 flex flex-col items-center">
            <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-500/20 italic w-fit">Client Testimonials</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">Hospital Administrators Share Their Trust</h2>
          </div>

          {/* Slider Frame */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 relative"
          >
            <div className="space-y-6 text-center">
              <p className="text-base sm:text-lg font-serif italic text-slate-200 leading-relaxed max-w-3xl mx-auto">
                "{TESTIMONIALS[activeTestimonialIdx].quote}"
              </p>
              <div>
                <h4 className="text-sm font-bold text-white tracking-wide">{TESTIMONIALS[activeTestimonialIdx].author}</h4>
                <p className="text-xs text-blue-400 font-mono mt-0.5">{TESTIMONIALS[activeTestimonialIdx].role} • {TESTIMONIALS[activeTestimonialIdx].facility}</p>
                <p className="text-[10px] text-slate-500">{TESTIMONIALS[activeTestimonialIdx].location}</p>
              </div>
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center space-x-1.5 mt-8">
              {TESTIMONIALS.map((_, dotIdx) => (
                <button 
                  key={dotIdx}
                  onClick={() => setActiveTestimonialIdx(dotIdx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${activeTestimonialIdx === dotIdx ? 'bg-blue-500 w-6' : 'bg-slate-700'}`}
                ></button>
              ))}
            </div>
          </motion.div>

        </div>
      </section>


      {/* 12. FAQ Section */}
      <section id="faqs" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 flex flex-col items-center">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100 italic w-fit">Any Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight font-display">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm">
              Read comprehensive answers regarding server migrations, licensing, and database backups.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: (idx % 4) * 0.05 }}
                  className="bg-slate-50 border border-slate-100 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button 
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-slate-900 text-sm hover:bg-slate-100/50 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed font-sans border-t border-slate-200/20">
                      {faq.answer}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>


      {/* 13. Call To Action (CTA) */}
      <section id="cta" className="relative py-20 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white overflow-hidden text-center border-t border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          <span className="inline-block bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            ESTABLISH CLINICAL CONTROL
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-white">
            Ready to Modernize Your Healthcare Facility?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
            Partner with Beltech Solutions. Link clinical SOAP records with real-time pharmaceutical store logs and multi-branch finance general ledgers. Let us compile your Odoo ERP roadmap.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button 
              onClick={() => setDemoModalOpen(true)}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-sm px-6.5 py-3.5 rounded-xl shadow-lg hover:opacity-95 hover:shadow-xl transition-all cursor-pointer"
            >
              Request Demo
            </button>
            <button 
              onClick={() => setDemoModalOpen(true)}
              className="w-full sm:w-auto border border-slate-700 hover:bg-slate-800 text-slate-200 font-bold text-sm px-6.5 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </section>
        </>
      )}


      {/* 14. Footer */}
      <Footer 
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenSales={() => setSalesModalOpen(true)}
        onToggleAdmin={() => setIsAdminView(true)}
        onTabChange={setActiveTab}
      />

      {/* MODALS GATEWAY */}
      
      {/* 1. Core Module Detail deep dive modal */}
      <ModuleDetailModal 
        module={selectedCoreModule}
        onClose={() => setSelectedCoreModule(null)}
        onOpenDemo={() => setDemoModalOpen(true)}
      />

      {/* 2. Demo Request Modal */}
      <DemoRequestModal 
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        onSubmitLead={handleAddLead}
      />

      {/* 3. Contact Sales Modal */}
      <ContactSalesModal 
        isOpen={salesModalOpen}
        onClose={() => setSalesModalOpen(false)}
        onSubmitLead={handleAddLead}
      />

    </div>
  );
}
