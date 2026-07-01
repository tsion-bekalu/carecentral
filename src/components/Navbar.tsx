import { useState } from 'react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Database, 
  Activity, 
  Sparkles, 
  Settings, 
  Layers, 
  HeartPulse, 
  Pill, 
  Calculator, 
  FileSpreadsheet, 
  Users, 
  ShieldAlert, 
  LayoutDashboard 
} from 'lucide-react';
import { CareCentralLogo } from './CareCentralLogo';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenSales: () => void;
  onToggleAdmin: () => void;
  showAdminBadge: boolean;
  activeTab: 'home' | 'modules' | 'pricing' | 'faq';
  onTabChange: (tab: 'home' | 'modules' | 'pricing' | 'faq') => void;
}

export default function Navbar({ onOpenDemo, onOpenSales, onToggleAdmin, showAdminBadge, activeTab, onTabChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  return (
    <nav id="carecentral-main-nav" className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100 shadow-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6">
        <div className="flex justify-between h-16">
          
          {/* Logo Brand Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => { onTabChange('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <CareCentralLogo iconSize="sm" />
          </div>

          {/* Desktop Menu Navigation */}
          <div className="hidden lg:flex items-center space-x-7">
            <button 
              onClick={() => { onTabChange('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`text-sm font-medium transition-colors cursor-pointer py-2 border-b-2 ${
                activeTab === 'home' ? 'text-blue-600 font-bold border-blue-600' : 'text-slate-600 hover:text-blue-600 border-transparent'
              }`}
            >
              Platform Overview
            </button>

            {/* Mega Menu Dropdown */}
            <div className="relative">
              <button 
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
                onClick={() => onTabChange('modules')}
                className={`flex items-center space-x-1.5 text-sm font-medium transition-colors cursor-pointer py-4 border-b-2 ${
                  activeTab === 'modules' ? 'text-blue-600 font-bold border-blue-600' : 'text-slate-600 hover:text-blue-600 border-transparent'
                }`}
              >
                <span>Modules & Apps</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {megaMenuOpen && (
                <div 
                  onMouseEnter={() => setMegaMenuOpen(true)}
                  onMouseLeave={() => setMegaMenuOpen(false)}
                  className="absolute left-1/2 transform -translate-x-1/2 top-full w-[650px] bg-white border border-slate-100 rounded-xl shadow-xl p-6 grid grid-cols-3 gap-6 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  {/* Category 1: Clinical */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-blue-600 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <HeartPulse className="w-3.5 h-3.5" />
                      <span>Clinical Suite</span>
                    </h4>
                    <div className="space-y-2 text-xs text-slate-500">
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Patient Demographics & ID</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Unified Digital EMR</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Specialty Odontograms</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Laboratory Vitals Intake</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">ICU Continuous Loggers</button>
                    </div>
                  </div>

                  {/* Category 2: Odoo Core */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#0f67b1] font-bold uppercase tracking-wider flex items-center space-x-1">
                      <Database className="w-3.5 h-3.5" />
                      <span>Odoo ERP Core</span>
                    </h4>
                    <div className="space-y-2 text-xs text-slate-500">
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Double-Entry Accounting</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Pharmaceutical Stocks</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Procurements & Purchase</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Ethiopian HR & Payroll</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Biometric Access Controls</button>
                    </div>
                  </div>

                  {/* Category 3: Integrations */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-cyan-600 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <Settings className="w-3.5 h-3.5" />
                      <span>IoT & Devices</span>
                    </h4>
                    <div className="space-y-2 text-xs text-slate-500">
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Roche Chemistry Analyzers</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Mindray Hemotology</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Radiology PACS/DICOM</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Barcode Label Printers</button>
                      <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="block text-left hover:text-slate-900 hover:underline">Future HL7 & FHIR Standards</button>
                    </div>
                  </div>

                  <div className="col-span-3 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                    <span>⚡ Scalable, reliable, fully customizable healthcare ERP</span>
                    <button onClick={() => { onTabChange('modules'); setMegaMenuOpen(false); }} className="text-blue-600 hover:underline font-bold text-left cursor-pointer">View all modules &rarr;</button>
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => { onTabChange('pricing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`text-sm font-medium transition-colors cursor-pointer py-2 border-b-2 ${
                activeTab === 'pricing' ? 'text-blue-600 font-bold border-blue-600' : 'text-slate-600 hover:text-blue-600 border-transparent'
              }`}
            >
              Pricing Plans
            </button>
            
            <button 
              onClick={() => { onTabChange('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`text-sm font-medium transition-colors cursor-pointer py-2 border-b-2 ${
                activeTab === 'faq' ? 'text-blue-600 font-bold border-blue-600' : 'text-slate-600 hover:text-blue-600 border-transparent'
              }`}
            >
              Support & FAQ
            </button>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Quick Access to Leads CRM Console */}
            <button 
              onClick={onToggleAdmin}
              className="text-slate-600 hover:text-blue-600 text-xs font-medium font-mono border border-slate-200 hover:border-blue-500 rounded-lg px-3 py-2 flex items-center space-x-1.5 transition-all cursor-pointer relative"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-blue-500" />
              <span>Partner CRM Portal</span>
              {showAdminBadge && (
                <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              )}
            </button>

            <button 
              onClick={onOpenDemo}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-full text-xs font-bold shadow-md shadow-blue-200/50 hover:opacity-95 transition-all cursor-pointer"
            >
              Request a Demo
            </button>

            <button 
              onClick={onOpenSales}
              className="px-4 py-2 text-xs font-bold text-blue-900 hover:text-blue-700 transition-colors cursor-pointer"
            >
              Contact Sales
            </button>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex items-center space-x-2 lg:hidden">
            {/* Partner Portal Trigger on Mobile */}
            <button 
              onClick={onToggleAdmin}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 relative"
            >
              <LayoutDashboard className="w-4 h-4 text-blue-600" />
              {showAdminBadge && (
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
              )}
            </button>
            
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-slate-100 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-6 space-y-4 shadow-inner animate-in fade-in duration-150">
          <div className="space-y-2">
            <button 
              onClick={() => { onTabChange('home'); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`w-full text-left block px-3 py-2 rounded-lg text-base font-medium ${
                activeTab === 'home' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Platform Overview
            </button>
            <button 
              onClick={() => { onTabChange('modules'); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`w-full text-left block px-3 py-2 rounded-lg text-base font-medium ${
                activeTab === 'modules' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Modules & Apps
            </button>
            <button 
              onClick={() => { onTabChange('pricing'); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`w-full text-left block px-3 py-2 rounded-lg text-base font-medium ${
                activeTab === 'pricing' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Pricing Plans
            </button>
            <button 
              onClick={() => { onTabChange('faq'); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`w-full text-left block px-3 py-2 rounded-lg text-base font-medium ${
                activeTab === 'faq' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Support & FAQ
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenDemo(); }}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs py-3 rounded-lg font-bold text-center cursor-pointer shadow-md shadow-blue-100/50"
            >
              Request a Demo
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenSales(); }}
              className="w-full border border-blue-600 text-blue-600 text-xs py-3 rounded-lg font-bold text-center cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
