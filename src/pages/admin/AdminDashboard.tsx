import React, { useState, useEffect } from 'react';
import {
  Users, ShoppingBag, Settings, LogOut, LayoutDashboard, Plus, Edit, Trash2,
  Copy, X, Calendar, ClipboardCheck, Activity, Save, RefreshCw, MessageSquare
} from 'lucide-react';
import {
  getProducts, saveProduct, deleteProduct,
  getLeads, updateLeadStatus, addLeadNote, scheduleFollowUp, deleteLead,
  getCmsData, saveCmsData
} from '../../services/storeDb';
import type { Product, Lead, LeadStatus, CmsData } from '../../types/store';

interface AdminDashboardProps {
  navigate: (path: string) => void;
}

type TabType = 'overview' | 'leads' | 'products' | 'cms' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ navigate }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Local state refreshed on demand
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [leadsList, setLeadsList] = useState<Lead[]>([]);
  const [cmsDataState, setCmsDataState] = useState<CmsData | null>(null);

  // Detail Modal / Editor States
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [followUpDateInput, setFollowUpDateInput] = useState('');

  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Toast/Feedback state
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const refreshData = () => {
    setProductsList(getProducts());
    setLeadsList(getLeads());
    setCmsDataState(getCmsData());

    // Auto-update selected lead panel if open
    if (selectedLead) {
      const updated = getLeads().find(l => l.id === selectedLead.id);
      if (updated) setSelectedLead(updated);
    }
  };

  useEffect(() => {
    // Auth Check
    if (localStorage.getItem('pulse_admin_logged_in') !== 'true') {
      navigate('/admin/login');
      return;
    }
    refreshData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('pulse_admin_logged_in');
    window.dispatchEvent(new Event('storage'));
    navigate('/admin/login');
  };

  // --- LEAD OPERATIONS ---
  const handleStatusChange = (leadId: string, status: LeadStatus) => {
    updateLeadStatus(leadId, status);
    triggerToast(`Lead status updated to ${status}`);
    refreshData();
  };

  const handleAddNote = (e: React.FormEvent, leadId: string) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    addLeadNote(leadId, newNoteText.trim());
    setNewNoteText('');
    triggerToast('Activity note added');
    refreshData();
  };

  const handleSetFollowUp = (leadId: string) => {
    if (!followUpDateInput) return;
    scheduleFollowUp(leadId, followUpDateInput);
    setFollowUpDateInput('');
    triggerToast('Follow-up scheduled');
    refreshData();
  };

  const handleDeleteLead = (leadId: string) => {
    if (window.confirm('Are you sure you want to delete this lead? This cannot be undone.')) {
      deleteLead(leadId);
      setSelectedLead(null);
      triggerToast('Lead profile deleted');
      refreshData();
    }
  };

  // --- PRODUCT OPERATIONS ---
  const handleOpenNewProduct = () => {
    setEditingProduct({
      name: '',
      brand: 'Optimum Nutrition',
      category: 'Whey Protein',
      description: '',
      shortDescription: '',
      image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop',
      sizes: ['2 lb', '5 lb'],
      flavors: ['Chocolate', 'Vanilla'],
      benefits: ['Supports muscle building', 'Increases recovery speed'],
      highlights: ['24g protein per scoop', '5.5g BCAAs'],
      goals: ['BUILD MUSCLE'],
      availability: 'IN STOCK',
      featured: false,
      bestSeller: false,
      trending: false
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct(p);
    setIsProductModalOpen(true);
  };

  const handleDuplicateProduct = (p: Product) => {
    const duplicated = {
      ...p,
      id: undefined,
      name: `${p.name} (Copy)`
    };
    saveProduct(duplicated);
    triggerToast('Product duplicated');
    refreshData();
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Delete this product from the database?')) {
      deleteProduct(id);
      triggerToast('Product deleted');
      refreshData();
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    saveProduct(editingProduct as Omit<Product, 'id'>);
    setIsProductModalOpen(false);
    setEditingProduct(null);
    triggerToast('Product database updated');
    refreshData();
  };

  // --- CMS SAVING ---
  const handleSaveCms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsDataState) return;
    saveCmsData(cmsDataState);
    triggerToast('CMS Configuration saved live');
    refreshData();
  };

  // --- CHARTS CALCULATIONS (SVG) ---
  const getGoalChartData = () => {
    const goalsCount: Record<string, number> = {};
    leadsList.forEach(lead => {
      const g = lead.goal;
      goalsCount[g] = (goalsCount[g] || 0) + 1;
    });

    return Object.entries(goalsCount).map(([goal, val]) => ({ goal, val }));
  };

  const getSourceChartData = () => {
    const sourcesCount: Record<string, number> = {};
    leadsList.forEach(lead => {
      const s = lead.source;
      sourcesCount[s] = (sourcesCount[s] || 0) + 1;
    });
    return Object.entries(sourcesCount).map(([source, val]) => ({ source, val }));
  };

  const getLeadsByStatus = (status: LeadStatus) => leadsList.filter(l => l.status === status).length;

  return (
    <div className="bg-brand-black min-h-screen text-white flex flex-col lg:flex-row">

      {/* 1a. MOBILE HEADER BAR */}
      <header className="flex lg:hidden items-center justify-between px-6 py-4 bg-brand-charcoal border-b border-brand-border sticky top-0 z-40">
        <button
          onClick={() => setIsMobileSidebarOpen(true)}
          className="text-brand-grey hover:text-white focus:outline-none"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
        </button>
        <div className="flex items-center space-x-2">
          <span className="text-lg font-black tracking-tighter text-white">PULSE HUB</span>
          <span className="text-brand-neon">⚡</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-red-500 hover:text-red-400 p-1"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </header>

      {/* 1b. MOBILE SIDEBAR DRAWER (OVERLAY) */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />
          {/* Content */}
          <aside className="relative w-64 bg-brand-charcoal h-full border-r border-brand-border flex flex-col animate-fade-in z-10">
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-black tracking-tighter text-white">PULSE HUB</span>
                <span className="text-brand-neon">⚡</span>
              </div>
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="text-brand-grey hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1">
              <button
                onClick={() => {
                  setActiveTab('overview');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'overview' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
                  }`}
              >
                <LayoutDashboard size={16} />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('leads');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'leads' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <Users size={16} />
                  <span>Leads CRM</span>
                </div>
                {leadsList.filter(l => l.status === 'NEW').length > 0 && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-black bg-brand-neon text-black">
                    {leadsList.filter(l => l.status === 'NEW').length}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setActiveTab('products');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'products' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
                  }`}
              >
                <ShoppingBag size={16} />
                <span>Products</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('cms');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'cms' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
                  }`}
              >
                <Activity size={16} />
                <span>Homepage CMS</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('settings');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'settings' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
                  }`}
              >
                <Settings size={16} />
                <span>Store Settings</span>
              </button>
            </nav>

            <div className="p-4 border-t border-brand-border">
              <button
                onClick={() => {
                  handleLogout();
                  setIsMobileSidebarOpen(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-500/5 transition-all"
              >
                <LogOut size={16} />
                <span>LOGOUT</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* 1c. DESKTOP STATIC SIDEBAR */}
      <aside className="hidden lg:flex w-64 border-r border-brand-border bg-brand-charcoal flex-col h-screen sticky top-0 shrink-0">
        <div className="p-6 border-b border-brand-border flex items-center space-x-2">
          <span className="text-xl font-black tracking-tighter text-white">PULSE HUB</span>
          <span className="text-brand-neon">⚡</span>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'overview' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
              }`}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'leads' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
              }`}
          >
            <div className="flex items-center space-x-3">
              <Users size={16} />
              <span>Leads CRM</span>
            </div>
            {leadsList.filter(l => l.status === 'NEW').length > 0 && (
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${activeTab === 'leads' ? 'bg-black text-brand-neon' : 'bg-brand-neon text-black'
                }`}>
                {leadsList.filter(l => l.status === 'NEW').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'products' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
              }`}
          >
            <ShoppingBag size={16} />
            <span>Products</span>
          </button>

          <button
            onClick={() => setActiveTab('cms')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'cms' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
              }`}
          >
            <Activity size={16} />
            <span>Homepage CMS</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'settings' ? 'bg-brand-neon text-black' : 'text-brand-grey hover:bg-brand-black hover:text-white'
              }`}
          >
            <Settings size={16} />
            <span>Store Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-brand-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-500/5 transition-all"
          >
            <LogOut size={16} />
            <span>LOGOUT</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE */}
      <main className="flex-grow min-h-screen overflow-y-auto bg-brand-black p-4 md:p-8 relative">
        {/* Toast Notification popup */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-brand-neon text-black px-5 py-3 text-xs font-black uppercase tracking-widest hover:opacity-90 flex items-center space-x-2 shadow-2xl">
            <ClipboardCheck size={16} />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Workspace Headers */}
        <div className="flex items-center justify-between pb-6 border-b border-brand-border mb-8">
          <div>
            <span className="text-[10px] font-black text-brand-neon tracking-widest uppercase">ADMIN MANAGEMENT HUB</span>
            <h1 className="text-3xl font-black text-white uppercase tracking-tight mt-1">
              {activeTab} PANEL
            </h1>
          </div>

          <button
            onClick={refreshData}
            className="p-2 border border-brand-border text-brand-grey hover:text-brand-neon hover:border-brand-neon transition-colors"
          >
            <RefreshCw size={16} />
          </button>
        </div>

        {/* OVERVIEW PANEL */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="border border-brand-border bg-brand-charcoal p-6 flex flex-col justify-between">
                <span className="text-[10px] font-bold text-brand-grey uppercase tracking-wider">TOTAL ACTIVE PRODUCTS</span>
                <span className="text-4xl font-black text-white mt-4">{productsList.length}</span>
              </div>
              <div className="border border-brand-border bg-brand-charcoal p-6 flex flex-col justify-between">
                <span className="text-[10px] font-bold text-brand-grey uppercase tracking-wider">UNATTENDED LEADS</span>
                <span className="text-4xl font-black text-brand-neon mt-4">{getLeadsByStatus('NEW')}</span>
              </div>
              <div className="border border-brand-border bg-brand-charcoal p-6 flex flex-col justify-between">
                <span className="text-[10px] font-bold text-brand-grey uppercase tracking-wider">PENDING FOLLOW-UPS</span>
                <span className="text-4xl font-black text-yellow-500 mt-4">{getLeadsByStatus('FOLLOW-UP')}</span>
              </div>
              <div className="border border-brand-border bg-brand-charcoal p-6 flex flex-col justify-between">
                <span className="text-[10px] font-bold text-brand-grey uppercase tracking-wider">TOTAL LEADS CONVERTED</span>
                <span className="text-4xl font-black text-green-500 mt-4">{getLeadsByStatus('CONVERTED')}</span>
              </div>
            </div>

            {/* Custom SVG Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Chart 1: Goal statistics */}
              <div className="border border-brand-border bg-brand-charcoal p-6">
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">LEADS BY TRAINING GOALS</h3>
                {getGoalChartData().length > 0 ? (
                  <div className="space-y-4">
                    {getGoalChartData().map(({ goal, val }) => {
                      const percentage = Math.round((val / leadsList.length) * 100);
                      return (
                        <div key={goal}>
                          <div className="flex justify-between text-xs font-bold mb-1.5">
                            <span className="text-brand-grey">{goal}</span>
                            <span className="text-brand-neon">{val} leads ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-brand-black h-2 border border-brand-border">
                            <div
                              className="bg-brand-neon h-full transition-all duration-1000"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-brand-grey">No data trends found. Submit a lead from the Recommendation form.</p>
                )}
              </div>

              {/* Chart 2: Source statistics */}
              <div className="border border-brand-border bg-brand-charcoal p-6">
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">LEADS BY ACQUISITION SOURCE</h3>
                {getSourceChartData().length > 0 ? (
                  <div className="space-y-4">
                    {getSourceChartData().map(({ source, val }) => {
                      const percentage = Math.round((val / leadsList.length) * 100);
                      return (
                        <div key={source}>
                          <div className="flex justify-between text-xs font-bold mb-1.5">
                            <span className="text-brand-grey">{source}</span>
                            <span className="text-brand-neon">{val} ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-brand-black h-2 border border-brand-border">
                            <div
                              className="bg-brand-neon h-full transition-all duration-1000"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-brand-grey">No acquisition trends registered yet.</p>
                )}
              </div>
            </div>

            {/* Recent Leads Table */}
            <div className="border border-brand-border bg-brand-charcoal p-6">
              <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">RECENT LEADS REGISTERED</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-brand-border text-brand-grey">
                      <th className="py-3 px-4">LEAD CODE</th>
                      <th className="py-3 px-4">DATE</th>
                      <th className="py-3 px-4">CUSTOMER NAME</th>
                      <th className="py-3 px-4">CONTACT</th>
                      <th className="py-3 px-4">INTEREST</th>
                      <th className="py-3 px-4">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leadsList.slice(0, 5).map((lead) => (
                      <tr key={lead.id} className="border-b border-brand-border/60 hover:bg-brand-black/30">
                        <td className="py-3 px-4 font-black text-brand-neon">{lead.id}</td>
                        <td className="py-3 px-4 text-brand-grey">{new Date(lead.date).toLocaleDateString()}</td>
                        <td className="py-3 px-4 font-bold">{lead.name}</td>
                        <td className="py-3 px-4 text-brand-grey">{lead.mobile}</td>
                        <td className="py-3 px-4">{lead.interest}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 border font-black rounded-sm text-[10px] ${lead.status === 'NEW' ? 'text-brand-neon border-brand-neon/30 bg-brand-neon/5' :
                              lead.status === 'CONVERTED' ? 'text-green-500 border-green-500/30 bg-green-500/5' :
                                'text-brand-grey border-brand-border'
                            }`}>
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* LEADS PANEL CRM */}
        {activeTab === 'leads' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Leads List Side */}
            <div className="lg:col-span-2 border border-brand-border bg-brand-charcoal p-6 space-y-4">
              <h3 className="text-sm font-bold tracking-widest uppercase mb-4">LEADS PIPELINE</h3>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-brand-border text-brand-grey uppercase">
                      <th className="py-3 px-2">ID</th>
                      <th className="py-3 px-2">CUSTOMER</th>
                      <th className="py-3 px-2">INTEREST / GOAL</th>
                      <th className="py-3 px-2">STATUS</th>
                      <th className="py-3 px-2">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leadsList.map((lead) => (
                      <tr
                        key={lead.id}
                        className={`border-b border-brand-border/60 hover:bg-brand-black/40 cursor-pointer ${selectedLead?.id === lead.id ? 'bg-brand-neon/5 border-brand-neon/20' : ''
                          }`}
                        onClick={() => setSelectedLead(lead)}
                      >
                        <td className="py-4 px-2 font-black text-brand-neon">{lead.id}</td>
                        <td className="py-4 px-2">
                          <div className="font-bold text-white">{lead.name}</div>
                          <div className="text-[10px] text-brand-grey">{lead.mobile}</div>
                        </td>
                        <td className="py-4 px-2">
                          <div className="font-medium text-white">{lead.interest}</div>
                          <div className="text-[10px] text-brand-grey uppercase tracking-wider">{lead.goal}</div>
                        </td>
                        <td className="py-4 px-2">
                          <select
                            value={lead.status}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                            className="bg-brand-black border border-brand-border text-[10px] font-black uppercase text-brand-neon rounded px-1.5 py-1"
                          >
                            {['NEW', 'CONTACTED', 'FOLLOW-UP', 'QUALIFIED', 'CONVERTED', 'CLOSED', 'NOT INTERESTED'].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-4 px-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteLead(lead.id);
                            }}
                            className="text-red-500 hover:text-red-400 p-1"
                            title="Delete Lead"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card Stack View */}
              <div className="block md:hidden space-y-4">
                {leadsList.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className={`border p-4 bg-brand-black cursor-pointer transition-all flex flex-col space-y-2 ${selectedLead?.id === lead.id ? 'border-brand-neon bg-brand-neon/5' : 'border-brand-border'
                      }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-black text-brand-neon">{lead.id}</span>
                      <span className="text-[10px] text-brand-grey">{new Date(lead.date).toLocaleDateString()}</span>
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">{lead.name}</div>
                      <div className="text-xs text-brand-grey">{lead.mobile}</div>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-brand-border/40">
                      <span className="text-xs text-white truncate max-w-[150px]">{lead.interest}</span>
                      <span className={`px-2 py-0.5 border text-[9px] font-black rounded-sm ${lead.status === 'NEW' ? 'text-brand-neon border-brand-neon/30 bg-brand-neon/5' :
                          lead.status === 'CONVERTED' ? 'text-green-500 border-green-500/30 bg-green-500/5' :
                            'text-brand-grey border-brand-border'
                        }`}>
                        {lead.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lead Details side Panel */}
            <div className={`border border-brand-border bg-brand-charcoal p-6 ${selectedLead
                ? 'fixed inset-0 z-50 overflow-y-auto lg:relative lg:inset-auto lg:z-0 lg:block'
                : 'hidden lg:block'
              }`}>
              {selectedLead ? (
                <div className="space-y-6">
                  {/* Lead Info Header */}
                  <div className="pb-4 border-b border-brand-border flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-black text-brand-neon uppercase">LEAD CARD PROFILE</span>
                      <h3 className="text-xl font-black text-white mt-1 uppercase">{selectedLead.id}</h3>
                      <span className="text-[10px] text-brand-grey">Source: {selectedLead.source}</span>
                    </div>
                    <button
                      onClick={() => setSelectedLead(null)}
                      className="text-brand-grey hover:text-white"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Customer details info */}
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] text-brand-grey font-bold uppercase tracking-wider block">CUSTOMER NAME</span>
                      <span className="text-white font-bold">{selectedLead.name} {selectedLead.age ? `(Age: ${selectedLead.age})` : ''}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-brand-grey font-bold uppercase tracking-wider block">MOBILE NUMBER</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-white font-bold">{selectedLead.mobile}</span>
                        <a
                          href={`https://wa.me/${selectedLead.mobile.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener"
                          className="text-[#25D366] hover:underline flex items-center space-x-1 font-semibold"
                        >
                          <MessageSquare size={12} />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-brand-grey font-bold uppercase tracking-wider block">EMAIL ADDRESS</span>
                      <span className="text-white">{selectedLead.email || 'No email registered'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-brand-grey font-bold uppercase tracking-wider block">EXPERIENCE LEVEL</span>
                      <span className="text-white uppercase font-bold">{selectedLead.experienceLevel}</span>
                    </div>
                    {selectedLead.budget && (
                      <div>
                        <span className="text-[10px] text-brand-grey font-bold uppercase tracking-wider block">MONTHLY BUDGET</span>
                        <span className="text-white font-bold">{selectedLead.budget}</span>
                      </div>
                    )}
                  </div>

                  {/* Schedule Follow-up */}
                  <div className="border-t border-brand-border pt-4">
                    <label className="block text-[10px] text-brand-grey font-black uppercase tracking-wider mb-2">SCHEDULE FOLLOW UP</label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={followUpDateInput}
                        onChange={(e) => setFollowUpDateInput(e.target.value)}
                        className="bg-brand-black border border-brand-border text-xs px-2 py-1.5 focus:outline-none focus:border-brand-neon flex-1 text-white font-sans"
                      />
                      <button
                        onClick={() => handleSetFollowUp(selectedLead.id)}
                        className="bg-brand-neon text-black text-[10px] font-black px-3 py-1.5 uppercase hover:bg-brand-neonHover transition-colors flex items-center space-x-1"
                      >
                        <Calendar size={12} />
                        <span>SET</span>
                      </button>
                    </div>
                    {selectedLead.followUpDate && (
                      <span className="text-[10px] text-yellow-500 font-semibold block mt-1.5">
                        ★ Scheduled for: {new Date(selectedLead.followUpDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  {/* Notes Add Section */}
                  <div className="border-t border-brand-border pt-4">
                    <label className="block text-[10px] text-brand-grey font-black uppercase tracking-wider mb-2">ADD CLIENT INTERACTION NOTE</label>
                    <form onSubmit={(e) => handleAddNote(e, selectedLead.id)} className="flex flex-col space-y-2">
                      <textarea
                        rows={2}
                        value={newNoteText}
                        onChange={(e) => setNewNoteText(e.target.value)}
                        placeholder="e.g. Spoke over phone. Likes chocolate flavor, recommended ON Whey 5lb."
                        className="bg-brand-black border border-brand-border p-2 text-xs text-white focus:outline-none focus:border-brand-neon resize-none font-sans"
                      />
                      <button
                        type="submit"
                        className="bg-brand-neon text-black text-[10px] font-black py-2 uppercase hover:bg-brand-neonHover transition-colors text-center"
                      >
                        SAVE NOTE
                      </button>
                    </form>
                  </div>

                  {/* Notes history list */}
                  <div className="border-t border-brand-border pt-4 space-y-3">
                    <label className="block text-[10px] text-brand-grey font-black uppercase tracking-wider">NOTES LIST</label>
                    <div className="space-y-2 max-h-[150px] overflow-y-auto pr-1">
                      {selectedLead.notes.map((n) => (
                        <div key={n.id} className="bg-brand-black p-2.5 border border-brand-border text-[11px]">
                          <span className="text-[9px] text-brand-grey font-bold block">{new Date(n.date).toLocaleString()}</span>
                          <p className="text-white mt-1 leading-normal font-sans">{n.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activity Timeline logs */}
                  <div className="border-t border-brand-border pt-4 space-y-3">
                    <label className="block text-[10px] text-brand-grey font-black uppercase tracking-wider">ACTIVITY LOG</label>
                    <div className="space-y-2 max-h-[150px] overflow-y-auto pr-1 text-[10px]">
                      {selectedLead.activity.map((act) => (
                        <div key={act.id} className="flex items-start space-x-2">
                          <span className="text-brand-neon shrink-0">•</span>
                          <div>
                            <span className="text-white font-semibold">{act.details}</span>
                            <span className="text-brand-grey block text-[9px]">{new Date(act.date).toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-24 text-center text-brand-grey text-xs border border-brand-border bg-brand-black">
                  <span>Select a lead from the table to view their details, log notes, update status, and manage their profile.</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PRODUCTS MANAGEMENT PANEL */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Create toolbar button */}
            <div className="flex justify-end mb-4">
              <button
                onClick={handleOpenNewProduct}
                className="bg-brand-neon text-black font-black text-xs py-3 px-6 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center space-x-2"
              >
                <Plus size={16} />
                <span>ADD NEW SUPPLEMENT</span>
              </button>
            </div>

            {/* Products database table */}
            <div className="border border-brand-border bg-brand-charcoal p-6">
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-brand-border text-brand-grey uppercase">
                      <th className="py-3 px-4">PRODUCT IMAGE</th>
                      <th className="py-3 px-4">BRAND & NAME</th>
                      <th className="py-3 px-4">CATEGORY</th>
                      <th className="py-3 px-4">AVAILABILITY</th>
                      <th className="py-3 px-4">SIZES</th>
                      <th className="py-3 px-4">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productsList.map((product) => (
                      <tr key={product.id} className="border-b border-brand-border/60 hover:bg-brand-black/30">
                        <td className="py-3 px-4">
                          <div className="w-12 h-12 bg-brand-black p-1 border border-brand-border flex items-center justify-center">
                            <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-white text-sm">{product.name}</div>
                          <div className="text-[10px] text-brand-grey font-semibold uppercase">{product.brand}</div>
                        </td>
                        <td className="py-3 px-4 text-brand-grey">{product.category}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 border text-[9px] rounded-full uppercase tracking-wider font-black ${product.availability === 'IN STOCK' ? 'text-[#7CFF3B] border-[#7CFF3B]/30 bg-[#7CFF3B]/5' :
                              product.availability === 'OUT OF STOCK' ? 'text-red-500 border-red-500/30 bg-red-500/5' :
                                'text-yellow-500 border-yellow-500/30 bg-yellow-500/5'
                            }`}>
                            {product.availability}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-brand-grey">{product.sizes.join(', ')}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleOpenEditProduct(product)}
                              className="text-brand-grey hover:text-brand-neon p-1"
                              title="Edit product"
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              onClick={() => handleDuplicateProduct(product)}
                              className="text-brand-grey hover:text-brand-neon p-1"
                              title="Duplicate product"
                            >
                              <Copy size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-500 hover:text-red-400 p-1"
                              title="Delete product"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="block md:hidden space-y-4">
                {productsList.map((product) => (
                  <div key={product.id} className="border border-brand-border bg-brand-black p-4 flex flex-col space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-16 h-16 bg-brand-charcoal p-1 border border-brand-border flex items-center justify-center shrink-0">
                        <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-white text-sm truncate">{product.name}</div>
                        <div className="text-[10px] text-brand-grey uppercase tracking-wider font-semibold">{product.brand}</div>
                        <span className="bg-brand-charcoal text-[9px] text-brand-grey border border-brand-border px-2 py-0.5 mt-1 inline-block uppercase tracking-wider">{product.category}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-brand-border/40 text-xs">
                      <span className={`px-2.5 py-0.5 border text-[9px] rounded-full uppercase tracking-wider font-black ${product.availability === 'IN STOCK' ? 'text-[#7CFF3B] border-[#7CFF3B]/30 bg-[#7CFF3B]/5' :
                          product.availability === 'OUT OF STOCK' ? 'text-red-500 border-red-500/30 bg-red-500/5' :
                            'text-yellow-500 border-yellow-500/30 bg-yellow-500/5'
                        }`}>
                        {product.availability}
                      </span>
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleOpenEditProduct(product)}
                          className="p-2 border border-brand-border text-brand-grey hover:text-brand-neon"
                          title="Edit"
                        >
                          <Edit size={12} />
                        </button>
                        <button
                          onClick={() => handleDuplicateProduct(product)}
                          className="p-2 border border-brand-border text-brand-grey hover:text-brand-neon"
                          title="Duplicate"
                        >
                          <Copy size={12} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-2 border border-red-500/20 text-red-500 hover:bg-red-500/5"
                          title="Delete"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CMS HOMEPAGE PANEL */}
        {activeTab === 'cms' && cmsDataState && (
          <form onSubmit={handleSaveCms} className="max-w-3xl border border-brand-border bg-brand-charcoal p-8 space-y-6">
            <h3 className="text-sm font-black tracking-widest uppercase mb-6 pb-2 border-b border-brand-border text-brand-neon">
              HERO CAROUSEL / HOMEPAGE BANNER CONFIG
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">HERO TITLE</label>
                <input
                  type="text"
                  value={cmsDataState.hero.title}
                  onChange={(e) => setCmsDataState({
                    ...cmsDataState,
                    hero: { ...cmsDataState.hero, title: e.target.value }
                  })}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">HERO SUBTITLE</label>
                <textarea
                  rows={3}
                  value={cmsDataState.hero.subtitle}
                  onChange={(e) => setCmsDataState({
                    ...cmsDataState,
                    hero: { ...cmsDataState.hero, subtitle: e.target.value }
                  })}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon resize-none font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">HERO BACKGROUND IMAGE URL</label>
                <input
                  type="text"
                  value={cmsDataState.hero.backgroundImage || ''}
                  onChange={(e) => setCmsDataState({
                    ...cmsDataState,
                    hero: { ...cmsDataState.hero, backgroundImage: e.target.value }
                  })}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">CTA BUTTON TEXT</label>
                  <input
                    type="text"
                    value={cmsDataState.hero.ctaText}
                    onChange={(e) => setCmsDataState({
                      ...cmsDataState,
                      hero: { ...cmsDataState.hero, ctaText: e.target.value }
                    })}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">CTA TARGET PATH</label>
                  <input
                    type="text"
                    value={cmsDataState.hero.ctaLink}
                    onChange={(e) => setCmsDataState({
                      ...cmsDataState,
                      hero: { ...cmsDataState.hero, ctaLink: e.target.value }
                    })}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="bg-brand-neon text-black font-black text-xs py-3.5 px-8 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center space-x-2"
            >
              <Save size={14} />
              <span>SAVE BANNER CMS</span>
            </button>
          </form>
        )}

        {/* SETTINGS PANEL */}
        {activeTab === 'settings' && cmsDataState && (
          <form onSubmit={handleSaveCms} className="max-w-3xl border border-brand-border bg-brand-charcoal p-8 space-y-6">
            <h3 className="text-sm font-black tracking-widest uppercase mb-6 pb-2 border-b border-brand-border text-brand-neon">
              GLOBAL CONTACT & WHATSAPP ROUTING SETTINGS
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">WHATSAPP CHAT ROUTING NUMBER</label>
                  <input
                    type="text"
                    value={cmsDataState.settings.whatsappNumber}
                    onChange={(e) => setCmsDataState({
                      ...cmsDataState,
                      settings: { ...cmsDataState.settings, whatsappNumber: e.target.value }
                    })}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                    placeholder="e.g. +919876543210"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">CONTACT MOBILE PHONE</label>
                  <input
                    type="text"
                    value={cmsDataState.settings.contactPhone}
                    onChange={(e) => setCmsDataState({
                      ...cmsDataState,
                      settings: { ...cmsDataState.settings, contactPhone: e.target.value }
                    })}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">CONTACT EMAIL ADDRESS</label>
                <input
                  type="email"
                  value={cmsDataState.settings.contactEmail}
                  onChange={(e) => setCmsDataState({
                    ...cmsDataState,
                    settings: { ...cmsDataState.settings, contactEmail: e.target.value }
                  })}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">PHYSICAL OUTLET ADDRESS</label>
                <input
                  type="text"
                  value={cmsDataState.settings.contactAddress}
                  onChange={(e) => setCmsDataState({
                    ...cmsDataState,
                    settings: { ...cmsDataState.settings, contactAddress: e.target.value }
                  })}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-neon font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-brand-border/60 pt-4">
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">INSTAGRAM PROFILE LINK</label>
                  <input
                    type="text"
                    value={cmsDataState.settings.instagramUrl}
                    onChange={(e) => setCmsDataState({
                      ...cmsDataState,
                      settings: { ...cmsDataState.settings, instagramUrl: e.target.value }
                    })}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-xs focus:outline-none focus:border-brand-neon font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">FACEBOOK LINK</label>
                  <input
                    type="text"
                    value={cmsDataState.settings.facebookUrl}
                    onChange={(e) => setCmsDataState({
                      ...cmsDataState,
                      settings: { ...cmsDataState.settings, facebookUrl: e.target.value }
                    })}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-xs focus:outline-none focus:border-brand-neon font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">YOUTUBE LINK</label>
                  <input
                    type="text"
                    value={cmsDataState.settings.youtubeUrl}
                    onChange={(e) => setCmsDataState({
                      ...cmsDataState,
                      settings: { ...cmsDataState.settings, youtubeUrl: e.target.value }
                    })}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-xs focus:outline-none focus:border-brand-neon font-sans"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="bg-brand-neon text-black font-black text-xs py-3.5 px-8 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2"
            >
              <Save size={14} />
              <span>SAVE CONFIGURATION</span>
            </button>
          </form>
        )}

      </main>

      {/* 3. PRODUCT FORM MODAL */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-brand-charcoal border border-brand-border rounded-none p-8 max-h-[90vh] overflow-y-auto shadow-2xl">

            <button
              onClick={() => {
                setIsProductModalOpen(false);
                setEditingProduct(null);
              }}
              className="absolute right-4 top-4 text-brand-grey hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-6 pb-2 border-b border-brand-border">
              {editingProduct.id ? 'EDIT PRODUCT FORM' : 'ADD NEW PRODUCT FORM'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              {/* Row 1: Name and Brand */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">PRODUCT NAME *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">BRAND NAME *</label>
                  <select
                    value={editingProduct.brand || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                    className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                  >
                    {['Optimum Nutrition', 'MyProtein', 'Dymatize', 'MuscleTech', 'MuscleBlaze', 'Applied Nutrition', 'Avvatar', 'Isopure', 'Grenade'].map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 2: Category and Availability */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">CATEGORY *</label>
                  <select
                    value={editingProduct.category || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                  >
                    {['Whey Protein', 'Creatine', 'Pre Workout', 'Mass Gainer', 'Peanut Butter', 'BCAA & Aminos', 'Vitamins & Wellness', 'Energy Drinks', 'Protein Bars'].map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">STOCK AVAILABILITY STATUS *</label>
                  <select
                    value={editingProduct.availability || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, availability: e.target.value as any })}
                    className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                  >
                    {['IN STOCK', 'LIMITED STOCK', 'OUT OF STOCK', 'COMING SOON'].map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">SHORT EXCERPT DESCRIPTION *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.shortDescription || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })}
                  className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                  placeholder="e.g. World's #1 selling whey protein. 24g protein per scoop."
                />
              </div>

              <div>
                <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">DETAILED DESCRIPTION</label>
                <textarea
                  rows={4}
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full bg-brand-black border border-brand-border p-3 text-white focus:outline-none focus:border-brand-neon resize-none font-sans"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">PRODUCT IMAGE URL</label>
                <input
                  type="text"
                  value={editingProduct.image || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                />
              </div>

              {/* Sizes and Flavors chips comma inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">SIZES (COMMA SEPARATED)</label>
                  <input
                    type="text"
                    value={editingProduct.sizes ? editingProduct.sizes.join(', ') : ''}
                    onChange={(e) => setEditingProduct({
                      ...editingProduct,
                      sizes: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                    })}
                    className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                    placeholder="e.g. 2 lb, 5 lb, 10 lb"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black tracking-widest text-brand-grey uppercase mb-1.5">FLAVORS (COMMA SEPARATED)</label>
                  <input
                    type="text"
                    value={editingProduct.flavors ? editingProduct.flavors.join(', ') : ''}
                    onChange={(e) => setEditingProduct({
                      ...editingProduct,
                      flavors: e.target.value.split(',').map(f => f.trim()).filter(Boolean)
                    })}
                    className="w-full bg-brand-black border border-brand-border px-3 py-2 text-white focus:outline-none focus:border-brand-neon font-sans"
                    placeholder="e.g. Chocolate, Vanilla, Strawberry"
                  />
                </div>
              </div>

              {/* Featured Flags */}
              <div className="grid grid-cols-3 gap-4 border-t border-brand-border/60 pt-4">
                <label className="flex items-center space-x-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingProduct.featured || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, featured: e.target.checked })}
                    className="accent-brand-neon h-4 w-4"
                  />
                  <span className="font-bold text-white uppercase tracking-wider font-sans">FEATURED PRODUCT</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingProduct.bestSeller || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, bestSeller: e.target.checked })}
                    className="accent-brand-neon h-4 w-4"
                  />
                  <span className="font-bold text-white uppercase tracking-wider font-sans">BEST SELLER</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingProduct.trending || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, trending: e.target.checked })}
                    className="accent-brand-neon h-4 w-4"
                  />
                  <span className="font-bold text-white uppercase tracking-wider font-sans">TRENDING PRODUCT</span>
                </label>
              </div>

              {/* Submit Product form */}
              <div className="flex gap-4 pt-6 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => {
                    setIsProductModalOpen(false);
                    setEditingProduct(null);
                  }}
                  className="w-1/2 bg-transparent border border-brand-border hover:border-brand-grey text-brand-grey hover:text-white font-bold text-xs py-3 tracking-widest uppercase transition-all"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-brand-neon text-black font-black text-xs py-3 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-1"
                >
                  <Save size={14} />
                  <span>SAVE TO DATABASE</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
