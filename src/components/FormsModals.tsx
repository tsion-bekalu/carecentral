import React, { useState } from 'react';
import { X, CheckCircle, Smartphone, Building, Mail, UserCheck, MessageSquare, ShieldAlert } from 'lucide-react';
import { LeadSubmission } from '../types';

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitLead: (lead: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

export function DemoRequestModal({ isOpen, onClose, onSubmitLead }: DemoRequestModalProps) {
  const [hospitalName, setHospitalName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [facilityType, setFacilityType] = useState('Primary Clinic');
  const [branches, setBranches] = useState('Single Location');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospitalName || !contactPerson || !email || !phone) return;

    onSubmitLead({
      type: 'demo',
      organization: hospitalName,
      contactPerson,
      email,
      phone,
      facilityType,
      branches,
      message,
      status: 'New'
    });

    setIsSuccess(true);
  };

  const handleReset = () => {
    setHospitalName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setFacilityType('Primary Clinic');
    setBranches('Single Location');
    setMessage('');
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-100 rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={handleReset}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">Beltech Solutions Partner Program</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">Request a CareCentral Demo</h3>
              <p className="text-xs text-slate-500 mt-1">
                Experience our clinical EMR, live token board, and Odoo ERP ledger live.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Hospital / Clinic Name *</label>
                <div className="relative">
                  <Building className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    required 
                    value={hospitalName}
                    onChange={(e) => setHospitalName(e.target.value)}
                    placeholder="e.g., Saint Gabriel General Hospital" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400" 
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Contact Person Name *</label>
                <div className="relative">
                  <UserCheck className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    required 
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g., Dr. Martha Yared" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@facility.et" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400" 
                    />
                  </div>
                </div>
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Phone Number *</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      required 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+251 9xx xxx xxx" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400 font-mono" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Facility Type</label>
                  <select 
                    value={facilityType}
                    onChange={(e) => setFacilityType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
                  >
                    <option>Primary Clinic</option>
                    <option>Medium Clinic</option>
                    <option>General Hospital</option>
                    <option>Referral Hospital</option>
                    <option>Pharmacy Chain</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Size / Branches</label>
                  <select 
                    value={branches}
                    onChange={(e) => setBranches(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
                  >
                    <option>Single Location</option>
                    <option>2 - 4 Branches</option>
                    <option>5 - 9 Branches</option>
                    <option>10+ Branches</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Your Message / Custom Goals</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <textarea 
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what modules (EMR, Pharmacy, ICU) or integrations (Mindray devices, biometrics) you want to see." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400" 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-3 rounded-xl shadow-md shadow-blue-200/50 hover:opacity-95 transition-all cursor-pointer text-center text-xs tracking-wide"
              >
                Submit Demo Request
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto border border-green-200">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Demo Request Submitted!</h3>
              <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                Thank you for choosing CareCentral! Your demo request has been logged successfully inside the Beltech Solutions CRM repository.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-100/80 rounded-xl p-3 text-left text-[11px] text-slate-600 leading-relaxed font-sans max-w-sm mx-auto">
              <span className="font-bold text-blue-600 block mb-0.5">What Happens Next?</span>
              A specialized Beltech technical implementation consultant will call you at <span className="font-bold font-mono text-slate-900">{phone}</span> within 4 working hours to schedule a custom Odoo ERP videoconference walk-through.
            </div>
            <button 
              onClick={handleReset}
              className="bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all cursor-pointer hover:opacity-95 shadow-md shadow-blue-200/50"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface ContactSalesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitLead: (lead: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

export function ContactSalesModal({ isOpen, onClose, onSubmitLead }: ContactSalesModalProps) {
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [requirements, setRequirements] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!organization || !email || !phone) return;

    onSubmitLead({
      type: 'sales',
      organization,
      contactPerson: 'Admin Officer', // default for sales generic form
      email,
      phone,
      requirements,
      status: 'New'
    });

    setIsSuccess(true);
  };

  const handleReset = () => {
    setOrganization('');
    setEmail('');
    setPhone('');
    setRequirements('');
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-100 rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={handleReset}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[10px] font-bold text-[#0f67b1] uppercase tracking-widest font-mono">Beltech Solutions Enterprise Sales</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">Contact Enterprise Office</h3>
              <p className="text-xs text-slate-500 mt-1">
                Let us build a customized, localized, and on-premise Odoo integration map for your hospital.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Organization Name *</label>
                <div className="relative">
                  <Building className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    required 
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Addis General Hospital Trust" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Corporate Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="executives@hospital.et" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400" 
                    />
                  </div>
                </div>
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Phone Number *</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      required 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+251 9xx xxx xxx" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400 font-mono" 
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Enterprise Implementation Requirements Specification</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                  <textarea 
                    rows={4}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Detail your requirements: hardware analyzers, biometric locks, hospital size, server rooms, data migrations needed, active go-live dates." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400" 
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-[10px] text-blue-700 leading-normal flex items-start space-x-2">
                <ShieldAlert className="w-4 h-4 flex-shrink-0 text-blue-600 mt-0.5" />
                <span>Our 300,000 ETB enterprise implementation packages include server provisioning, DICOM PACS setups, physical Odoo configurations, full training and three months free SLA support.</span>
              </div>

              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-3 rounded-xl shadow-md shadow-blue-200/50 hover:opacity-95 transition-all cursor-pointer text-center text-xs tracking-wide"
              >
                Submit Request to Sales Office
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto border border-blue-200">
              <CheckCircle className="w-10 h-10 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Sales Ticket Logged!</h3>
              <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                Thank you. Your hospital enterprise specification file has been submitted to the Beltech Solutions commercial office.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-100/80 rounded-xl p-3 text-left text-[11px] text-slate-600 leading-relaxed font-sans max-w-sm mx-auto">
              <span className="font-bold text-[#0f67b1] block mb-0.5">Commercial Dispatch Protocol</span>
              An enterprise account director located at our Addis Ababa headquarters will call you at <span className="font-bold font-mono text-slate-900">{phone}</span> to schedule a formal site-survey and compile the deployment roadmap.
            </div>
            <button 
              onClick={handleReset}
              className="bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all cursor-pointer hover:opacity-95 shadow-md shadow-blue-200/50"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
