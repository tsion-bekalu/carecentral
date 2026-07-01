import { 
  X, 
  Check, 
  UserCheck, 
  CalendarRange, 
  Stethoscope, 
  FlaskConical, 
  Activity,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { CoreModule } from '../types';

interface ModuleDetailModalProps {
  module: CoreModule | null;
  onClose: () => void;
  onOpenDemo: () => void;
}

export default function ModuleDetailModal({ module, onClose, onOpenDemo }: ModuleDetailModalProps) {
  if (!module) return null;

  // Map icon string to component
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck className="w-8 h-8 text-blue-600" />;
      case 'CalendarRange': return <CalendarRange className="w-8 h-8 text-blue-600" />;
      case 'Stethoscope': return <Stethoscope className="w-8 h-8 text-blue-600" />;
      case 'FlaskConical': return <FlaskConical className="w-8 h-8 text-blue-600" />;
      case 'Activity': return <Activity className="w-8 h-8 text-blue-600" />;
      default: return <Activity className="w-8 h-8 text-blue-600" />;
    }
  };

  return (
    <div id="module-detail-modal" className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-100 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-100 px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 bg-blue-50 rounded-xl">
              {renderIcon(module.icon)}
            </div>
            <div>
              <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest font-mono">Core Module Deep Dive</span>
              <h3 className="text-lg font-extrabold text-slate-900">{module.title}</h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-100 hover:bg-slate-50 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          {/* Main Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Functional Overview</h4>
            <p className="text-slate-600 text-sm leading-relaxed font-sans">
              {module.description}
            </p>
          </div>

          {/* Core Bullet Paragraphs */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">How It Works in Your Facility</h4>
            <div className="space-y-3">
              {module.details.map((detail, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-slate-50 border border-slate-100/50 p-3.5 rounded-xl">
                  <div className="w-5.5 h-5.5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold font-mono mt-0.5 flex-shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Feature Badges Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Included Feature Matrix</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {module.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 font-medium">
                  <div className="p-0.5 bg-green-50 rounded text-green-600 border border-green-200/50 flex-shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Odoo ERP Advantage Banner */}
          <div className="bg-gradient-to-r from-blue-950 to-indigo-950 border border-slate-800 rounded-xl p-4.5 text-slate-300 space-y-2">
            <div className="flex items-center space-x-2 text-blue-400 font-mono text-[10px] font-bold uppercase tracking-widest">
              <ShieldAlert className="w-4 h-4 text-blue-400" />
              <span>Odoo Native Integration Advantage</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Unlike isolated medical records systems, this module communicates natively with your hospital's stockrooms, general ledgers, procurement channels, and payroll pipelines via unified Odoo schemas. No slow APIs, no missing synclists, just real-time operational synergy.
            </p>
          </div>

        </div>

        {/* Modal Sticky Footer Actions */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-100 p-5 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-b-2xl">
          <span className="text-[10px] text-slate-400 font-mono">Ready to witness this module live in action?</span>
          <div className="flex space-x-2 w-full sm:w-auto">
            <button 
              onClick={onClose}
              className="flex-1 sm:flex-initial text-slate-700 hover:bg-slate-100 border border-slate-200 font-medium text-xs px-4 py-2.5 rounded-lg cursor-pointer transition-colors"
            >
              Close
            </button>
            <button 
              onClick={() => { onClose(); onOpenDemo(); }}
              className="flex-1 sm:flex-initial bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-blue-200/50 cursor-pointer transition-all hover:opacity-95 flex items-center justify-center space-x-1.5"
            >
              <span>Schedule Custom Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
