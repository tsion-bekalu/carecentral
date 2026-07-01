import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  TrendingUp, 
  ClipboardList, 
  CheckCircle, 
  Clock, 
  Building2, 
  Phone, 
  Mail, 
  MessageSquare, 
  Database, 
  X, 
  Plus, 
  Download,
  Award
} from 'lucide-react';
import { LeadSubmission } from '../types';

interface AdminPortalProps {
  leads: LeadSubmission[];
  onUpdateStatus: (id: string, newStatus: LeadSubmission['status']) => void;
  onAddLead: (lead: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
  onClose: () => void;
}

export default function AdminPortal({ leads, onUpdateStatus, onAddLead, onClose }: AdminPortalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<LeadSubmission | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Custom Form State inside CRM for quick simulation
  const [newOrg, setNewOrg] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newType, setNewType] = useState<'demo' | 'sales'>('demo');
  const [newFacility, setNewFacility] = useState('Primary Clinic');
  const [newBranches, setNewBranches] = useState('Single Location');
  const [newMsg, setNewMsg] = useState('');

  // Handle adding lead via Admin
  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrg || !newContact || !newEmail || !newPhone) return;
    
    onAddLead({
      type: newType,
      organization: newOrg,
      contactPerson: newContact,
      email: newEmail,
      phone: newPhone,
      facilityType: newType === 'demo' ? newFacility : undefined,
      branches: newType === 'demo' ? newBranches : undefined,
      message: newType === 'demo' ? newMsg : undefined,
      requirements: newType === 'sales' ? newMsg : undefined,
      status: 'New'
    });

    // Reset Form
    setNewOrg('');
    setNewContact('');
    setNewEmail('');
    setNewPhone('');
    setNewMsg('');
    setShowAddForm(false);
  };

  // Filter and Search Leads
  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = 
        lead.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm);
      
      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
      const matchesType = typeFilter === 'All' || lead.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [leads, searchTerm, statusFilter, typeFilter]);

  // Statistics Computations
  const stats = useMemo(() => {
    const total = leads.length;
    const isNew = leads.filter(l => l.status === 'New').length;
    const inProgress = leads.filter(l => ['Contacted', 'Demo Scheduled', 'Qualified'].includes(l.status)).length;
    const closed = leads.filter(l => l.status === 'Closed Won').length;

    // Simulate standard pipeline revenue: Demo = 15k ETB/mo (approx 180k valuation), Enterprise = 300k ETB
    const pipelineValuation = leads.reduce((acc, lead) => {
      if (lead.status === 'Closed Won') return acc; // Count active pipeline
      if (lead.type === 'demo') {
        return acc + (15000 * 12); // SaaS 1-year value (180,000 ETB)
      } else {
        return acc + 300000; // Enterprise setup (300,000 ETB)
      }
    }, 0);

    return { total, isNew, inProgress, closed, pipelineValuation };
  }, [leads]);

  const handleExportCSV = () => {
    const headers = ['ID', 'Type', 'Organization', 'Contact Person', 'Email', 'Phone', 'Facility Type', 'Branches', 'Status', 'Date'];
    const csvRows = [
      headers.join(','),
      ...leads.map(l => [
        l.id,
        l.type,
        `"${l.organization.replace(/"/g, '""')}"`,
        `"${l.contactPerson.replace(/"/g, '""')}"`,
        l.email,
        l.phone,
        l.facilityType || 'N/A',
        l.branches || 'N/A',
        l.status,
        l.createdAt
      ].join(','))
    ];
    
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `CareCentral_Leads_Report_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="admin-crm-portal" className="bg-slate-950 min-h-screen text-slate-100 font-sans p-4 sm:p-6 md:p-8">
      {/* CRM Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs mb-1">
            <Database className="w-4 h-4" />
            <span>BELTECH SOLUTIONS • CORE PARTNER CONSOLE</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-sans flex items-center gap-2">
            <span className="italic text-blue-400 font-bold">Care<span className="text-blue-500 font-extrabold">Central</span></span>
            <span className="text-slate-700 font-light hidden sm:inline">|</span>
            <span className="text-lg md:text-xl font-medium text-slate-100">CRM & Leads Dashboard</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Capture, track, and manage healthcare demo requests and enterprise implementation leads.
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleExportCSV}
            className="border border-slate-800 hover:bg-slate-900 text-slate-300 text-xs px-3.5 py-2 rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button 
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all cursor-pointer font-semibold shadow-md shadow-blue-950/40 hover:opacity-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Manual Lead</span>
          </button>
          <button 
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3.5 py-2 rounded-lg font-medium transition-all cursor-pointer"
          >
            Return to Site
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4.5">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>Total Leads</span>
              <ClipboardList className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.total}</div>
            <p className="text-[10px] text-slate-500 mt-1">SaaS + Enterprise records</p>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4.5">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>New Requests</span>
              <Clock className="w-3.5 h-3.5 text-yellow-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.isNew}</div>
            <p className="text-[10px] text-yellow-500/80 mt-1">Awaiting triage/call</p>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4.5">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>In Discussion</span>
              <Users className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.inProgress}</div>
            <p className="text-[10px] text-slate-500 mt-1">Demos & negotiations</p>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4.5">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>Closed Won</span>
              <CheckCircle className="w-3.5 h-3.5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-green-400">{stats.closed}</div>
            <p className="text-[10px] text-slate-500 mt-1">Invoicing initialized</p>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4.5 sm:col-span-2 lg:col-span-1">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>Pipeline Value</span>
              <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-xl font-bold text-cyan-400">{stats.pipelineValuation.toLocaleString()} ETB</div>
            <p className="text-[10px] text-slate-500 mt-1">Estimated annual value</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search by facility name, contact person, email or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {/* Filter by Type */}
            <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300">
              <Filter className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500">Type:</span>
              <select 
                value={typeFilter} 
                onChange={(e) => setTypeFilter(e.target.value)}
                className="bg-transparent font-medium border-none focus:outline-none text-slate-200 cursor-pointer"
              >
                <option value="All" className="bg-slate-950">All Types</option>
                <option value="demo" className="bg-slate-950">Demo Request</option>
                <option value="sales" className="bg-slate-950">Enterprise Sales</option>
              </select>
            </div>

            {/* Filter by Status */}
            <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300">
              <span className="text-slate-500">Status:</span>
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent font-medium border-none focus:outline-none text-slate-200 cursor-pointer"
              >
                <option value="All" className="bg-slate-950">All Statuses</option>
                <option value="New" className="bg-slate-950 text-yellow-400">New</option>
                <option value="Contacted" className="bg-slate-950 text-indigo-400">Contacted</option>
                <option value="Demo Scheduled" className="bg-slate-950 text-blue-400">Demo Scheduled</option>
                <option value="Qualified" className="bg-slate-950 text-cyan-400">Qualified</option>
                <option value="Closed Won" className="bg-slate-950 text-green-400">Closed Won</option>
              </select>
            </div>
          </div>
        </div>

        {/* Leads Table & Side Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Table Area */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <h3 className="text-sm font-semibold text-white">Capture Records ({filteredLeads.length})</h3>
              <span className="text-xs text-slate-400 font-mono">Simulated CRM local state</span>
            </div>

            {filteredLeads.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 font-mono border-b border-slate-800 uppercase tracking-wider">
                      <th className="p-4">Facility / Organization</th>
                      <th className="p-4">Contact</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredLeads.map(lead => (
                      <tr 
                        key={lead.id} 
                        onClick={() => setSelectedLead(lead)}
                        className={`hover:bg-slate-800/40 cursor-pointer transition-all ${selectedLead?.id === lead.id ? 'bg-slate-800/60' : ''}`}
                      >
                        <td className="p-4">
                          <div className="font-bold text-white tracking-wide">{lead.organization}</div>
                          <div className="text-slate-500 mt-0.5 font-mono text-[10px]">{new Date(lead.createdAt).toLocaleDateString()}</div>
                        </td>
                        <td className="p-4">
                          <div className="text-slate-200">{lead.contactPerson}</div>
                          <div className="text-slate-400 mt-0.5 font-mono text-[10px]">{lead.phone}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${lead.type === 'demo' ? 'bg-blue-950 text-blue-400 border border-blue-900/60' : 'bg-purple-950 text-purple-400 border border-purple-900/60'}`}>
                            {lead.type === 'demo' ? 'SaaS Demo' : 'Enterprise'}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            lead.status === 'New' ? 'bg-yellow-950 text-yellow-400 border border-yellow-900/50' :
                            lead.status === 'Contacted' ? 'bg-indigo-950 text-indigo-400 border border-indigo-900/50' :
                            lead.status === 'Demo Scheduled' ? 'bg-blue-950 text-blue-400 border border-blue-900/50' :
                            lead.status === 'Qualified' ? 'bg-cyan-950 text-cyan-400 border border-cyan-900/50' :
                            'bg-green-950 text-green-400 border border-green-900/50'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedLead(lead);
                            }}
                            className="text-blue-400 hover:text-blue-300 hover:underline text-[11px] font-medium"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-16 text-slate-500 space-y-2">
                <p className="text-sm font-medium">No lead submissions found</p>
                <p className="text-xs text-slate-600">Try modifying your filters or submit a new demo form on the site.</p>
              </div>
            )}
          </div>

          {/* Details Sidebar Area */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
            {selectedLead ? (
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-0.5">SELECTED LEAD</span>
                      <h3 className="text-base font-bold text-white">{selectedLead.organization}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedLead(null)}
                      className="text-slate-500 hover:text-slate-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Contact Info Grid */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2.5 text-xs">
                      <Users className="w-4 h-4 text-slate-500" />
                      <div>
                        <div className="text-slate-400 text-[10px]">Contact Person</div>
                        <div className="text-white font-medium">{selectedLead.contactPerson}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2.5 text-xs">
                      <Phone className="w-4 h-4 text-slate-500" />
                      <div>
                        <div className="text-slate-400 text-[10px]">Phone Number</div>
                        <a href={`tel:${selectedLead.phone}`} className="text-blue-400 hover:underline font-mono">{selectedLead.phone}</a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2.5 text-xs">
                      <Mail className="w-4 h-4 text-slate-500" />
                      <div>
                        <div className="text-slate-400 text-[10px]">Email Address</div>
                        <a href={`mailto:${selectedLead.email}`} className="text-blue-400 hover:underline font-mono">{selectedLead.email}</a>
                      </div>
                    </div>

                    {selectedLead.facilityType && (
                      <div className="flex items-center space-x-2.5 text-xs">
                        <Building2 className="w-4 h-4 text-slate-500" />
                        <div>
                          <div className="text-slate-400 text-[10px]">Facility Type & Size</div>
                          <div className="text-white font-medium">{selectedLead.facilityType} ({selectedLead.branches})</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Requirements / Messages */}
                  <div className="bg-slate-950 border border-slate-800/80 rounded-lg p-3.5 space-y-2 text-xs">
                    <div className="text-slate-500 font-bold uppercase tracking-wider font-mono text-[9px] flex items-center space-x-1">
                      <MessageSquare className="w-3 h-3" />
                      <span>{selectedLead.type === 'demo' ? 'DEMO REQUEST MESSAGE' : 'ENTERPRISE REQUIREMENTS'}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed font-serif">
                      {selectedLead.type === 'demo' ? (selectedLead.message || "No additional message provided.") : (selectedLead.requirements || "No specifications loaded.")}
                    </p>
                  </div>

                  {/* Status update select */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Update CRM Status</label>
                    <select 
                      value={selectedLead.status}
                      onChange={(e) => {
                        const newStatus = e.target.value as LeadSubmission['status'];
                        onUpdateStatus(selectedLead.id, newStatus);
                        setSelectedLead(prev => prev ? { ...prev, status: newStatus } : null);
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
                    >
                      <option value="New">New Lead</option>
                      <option value="Contacted">Contacted Partner</option>
                      <option value="Demo Scheduled">Schedule Demo Meeting</option>
                      <option value="Qualified">Qualified Enterprise Deal</option>
                      <option value="Closed Won">Closed Won (Active Client)</option>
                    </select>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>Record ID: {selectedLead.id}</span>
                  <span className="flex items-center space-x-1 text-green-400">
                    <Award className="w-3 h-3" />
                    <span>Beltech Solutions</span>
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 my-auto space-y-3">
                <ClipboardList className="w-10 h-10 text-slate-700 mx-auto" />
                <h4 className="text-xs font-semibold text-white tracking-wide uppercase">Lead Detail Panel</h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Select any lead record from the registry table on the left to view comprehensive notes, requirements, and to transition deal pipelines.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL: MANUAL ADD LEAD FORM */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Manual Partner Lead Intake</h3>
              <button onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdminSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button 
                  type="button" 
                  onClick={() => setNewType('demo')}
                  className={`py-2 rounded-lg font-bold border transition-all ${newType === 'demo' ? 'bg-blue-900/30 border-blue-500 text-blue-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                >
                  SaaS Demo Request
                </button>
                <button 
                  type="button" 
                  onClick={() => setNewType('sales')}
                  className={`py-2 rounded-lg font-bold border transition-all ${newType === 'sales' ? 'bg-purple-900/30 border-purple-500 text-purple-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                >
                  Enterprise Deal
                </button>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Hospital / Clinic Name *</label>
                <input 
                  type="text" 
                  required 
                  value={newOrg} 
                  onChange={(e) => setNewOrg(e.target.value)}
                  placeholder="e.g., Saint Gabriel General Hospital" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500" 
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Contact Person *</label>
                <input 
                  type="text" 
                  required 
                  value={newContact} 
                  onChange={(e) => setNewContact(e.target.value)}
                  placeholder="e.g., Dr. Martha Yared" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500" 
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    required 
                    value={newEmail} 
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="name@facility.et" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Phone Number *</label>
                  <input 
                    type="text" 
                    required 
                    value={newPhone} 
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+251 9xx xxx xxx" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono" 
                  />
                </div>
              </div>

              {newType === 'demo' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-slate-400 block mb-1">Facility Type</label>
                    <select 
                      value={newFacility} 
                      onChange={(e) => setNewFacility(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                    >
                      <option>Primary Clinic</option>
                      <option>Medium Clinic</option>
                      <option>General Hospital</option>
                      <option>Referral Hospital</option>
                      <option>Pharmacy Chain</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Size / Branches</label>
                    <select 
                      value={newBranches} 
                      onChange={(e) => setNewBranches(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                    >
                      <option>Single Location</option>
                      <option>2 - 4 Branches</option>
                      <option>5 - 9 Branches</option>
                      <option>10+ Branches</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="text-slate-400 block mb-1">
                  {newType === 'demo' ? 'Message / Scope details' : 'Requirements Specification'}
                </label>
                <textarea 
                  rows={3}
                  value={newMsg} 
                  onChange={(e) => setNewMsg(e.target.value)}
                  placeholder="Describe modules requested, deployment timelines, and user headcounts..." 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500" 
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
                <button 
                  type="button" 
                  onClick={() => setShowAddForm(false)} 
                  className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-2 rounded-xl font-bold shadow-md shadow-blue-950/40 hover:opacity-95 cursor-pointer"
                >
                  Create Lead Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
