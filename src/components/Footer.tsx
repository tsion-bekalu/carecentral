import { 
  Linkedin, 
  Facebook, 
  Send, 
  Mail, 
  MapPin, 
  Phone, 
  Award 
} from 'lucide-react';
import { CareCentralLogo } from './CareCentralLogo';

interface FooterProps {
  onOpenDemo: () => void;
  onOpenSales: () => void;
  onToggleAdmin: () => void;
  onTabChange?: (tab: 'home' | 'modules' | 'pricing' | 'faq') => void;
}

export default function Footer({ onOpenDemo, onOpenSales, onToggleAdmin, onTabChange }: FooterProps) {
  return (
    <footer id="carecentral-corporate-footer" className="bg-blue-950 text-slate-400 font-sans border-t border-blue-900">
      
      {/* Primary Links Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand & Local Office Details */}
        <div className="lg:col-span-2 space-y-5">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <CareCentralLogo lightMode={true} iconSize="sm" />
          </div>
          
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            Ethiopia's leading healthcare management system. Bringing modular Odoo-powered EMR, clinical SOAP consults, laboratory automation, and critical care ICU boards to premier hospitals nationwide.
          </p>

          <div className="space-y-2 text-xs text-slate-400">
            <div className="flex items-start space-x-2.5">
              <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>Bole Road, Beltech Solutions Plaza, Addis Ababa, Ethiopia</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <a href="tel:+251911234567" className="hover:text-blue-400 font-mono">+251 911 234 567</a>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <a href="mailto:info@beltechsolutions.et" className="hover:text-blue-400 font-mono">info@beltechsolutions.et</a>
            </div>
          </div>
        </div>

        {/* Column 2: Company */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-200">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button 
                onClick={() => { if (onTabChange) onTabChange('modules'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                About CareCentral
              </button>
            </li>
            <li>
              <button 
                onClick={() => { if (onTabChange) onTabChange('modules'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                Platform Features
              </button>
            </li>
            <li>
              <button 
                onClick={() => { if (onTabChange) onTabChange('pricing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                Affordable Pricing
              </button>
            </li>
            <li>
              <button 
                onClick={() => { if (onTabChange) onTabChange('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                Customer Support
              </button>
            </li>
            <li>
              <button 
                onClick={onOpenSales}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                Contact Office
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Products */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-200">Products</h4>
          <ul className="space-y-2 text-sm">
            <li><span className="text-white font-medium hover:text-blue-400 transition-colors cursor-pointer">CareCentral Healthcare</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">School360 Academic ERP</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Atlas POS Retail Ledger</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Kiray+ Leasing Management</span></li>
          </ul>
        </div>

        {/* Column 4: Resources & Legal */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-200">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button 
                onClick={() => { if (onTabChange) onTabChange('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                Product Documentation
              </button>
            </li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span></li>
            <li>
              <button 
                onClick={onToggleAdmin}
                className="text-blue-500 hover:text-blue-400 hover:underline cursor-pointer font-semibold text-xs flex items-center space-x-1 font-mono pt-2"
              >
                <span>&rarr; Access CRM Portal</span>
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Social Bar & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        
        <div className="flex items-center space-x-1.5 text-slate-500">
          <Award className="w-4 h-4 text-blue-500" />
          <span>&copy; {new Date().getFullYear()} Beltech Solutions. All rights reserved. Addis Ababa, Ethiopia.</span>
        </div>

        {/* Social Icons matching requirements */}
        <div className="flex items-center space-x-4">
          <a 
            href="https://linkedin.com/company/beltech-solutions" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 transition-all shadow-sm"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a 
            href="https://facebook.com/beltechsolutions" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-700 transition-all shadow-sm"
            aria-label="Facebook"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a 
            href="https://t.me/beltechsolutions" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-sky-600 transition-all shadow-sm"
            aria-label="Telegram"
          >
            <Send className="w-4 h-4" />
          </a>
          <a 
            href="mailto:support@beltechsolutions.et" 
            className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-red-600 transition-all shadow-sm"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>

    </footer>
  );
}
