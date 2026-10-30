'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Users,
  Briefcase,
  BarChart3,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Upload,
  Download,
  Loader2,
  Shield,
  Layers,
  Database,
  Cloud
} from 'lucide-react';
import type { CMSTeamMember, CMSProject, CMSFact, CMSContactInquiry, CMSSiteSettings } from '@/lib/cms-store';

export default function AdminDashboardPage() {
  const router = useRouter();

  // Authentication State
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [infraStatus, setInfraStatus] = useState<{ hasDatabaseUrl: boolean; isS3Configured: boolean }>({
    hasDatabaseUrl: false,
    isS3Configured: false,
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'team' | 'projects' | 'facts' | 'inquiries' | 'settings'>('overview');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Content Data
  const [team, setTeam] = useState<CMSTeamMember[]>([]);
  const [projects, setProjects] = useState<CMSProject[]>([]);
  const [facts, setFacts] = useState<CMSFact[]>([]);
  const [inquiries, setInquiries] = useState<CMSContactInquiry[]>([]);
  const [settings, setSettings] = useState<CMSSiteSettings>({
    regNumber: 'MSCS/CR/1691/2026',
    corporateHQ: 'Kannur, Kerala',
    address: 'Salford Multi-State Housing and Construction Cooperative Society Limited, Kannur, Kerala',
    email: 'secretariat@salfordcooperative.com',
    phone: '+91 497 270 0000',
    statusNotice: '',
  });

  // Modals & Forms
  const [editingMember, setEditingMember] = useState<CMSTeamMember | null>(null);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

  const [editingProject, setEditingProject] = useState<CMSProject | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const [selectedInquiry, setSelectedInquiry] = useState<CMSContactInquiry | null>(null);

  // File Upload State
  const [uploadingImage, setUploadingImage] = useState(false);

  // Helper notification
  const showNotification = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 4000);
  };

  // 1. Initial Load & Auth Check
  useEffect(() => {
    async function loadData() {
      try {
        const meRes = await fetch('/api/admin/me');
        if (!meRes.ok) {
          router.push('/admin/login');
          return;
        }
        const meData = await meRes.json();
        setCurrentUser(meData.user);
        setInfraStatus(meData.infrastructure);

        // Fetch Team
        const teamRes = await fetch('/api/admin/team');
        const teamData = await teamRes.json();
        if (teamData.members) setTeam(teamData.members);

        // Fetch Projects
        const projRes = await fetch('/api/admin/projects');
        const projData = await projRes.json();
        if (projData.projects) setProjects(projData.projects);

        // Fetch Facts
        const factsRes = await fetch('/api/admin/facts');
        const factsData = await factsRes.json();
        if (factsData.facts) setFacts(factsData.facts);

        // Fetch Inquiries
        const inqRes = await fetch('/api/admin/inquiries');
        const inqData = await inqRes.json();
        if (inqData.inquiries) setInquiries(inqData.inquiries);
      } catch (err) {
        console.error('Failed to load CMS data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [router]);

  // Logout handler
  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  // Image Uploader
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      callback(data.url);
      showNotification('success', `File uploaded successfully: ${data.url}`);
    } catch (err: unknown) {
      showNotification('error', err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  // ------------------ TEAM ACTIONS ------------------
  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    setSaving(true);

    try {
      const isNew = !team.some((m) => m.id === editingMember.id);
      const url = isNew ? '/api/admin/team' : `/api/admin/team/${editingMember.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingMember),
      });

      if (!res.ok) throw new Error('Failed to save team member');

      if (isNew) {
        setTeam([...team, editingMember]);
      } else {
        setTeam(team.map((m) => (m.id === editingMember.id ? editingMember : m)));
      }

      setIsMemberModalOpen(false);
      setEditingMember(null);
      showNotification('success', `${editingMember.name} saved successfully.`);
    } catch (err) {
      showNotification('error', 'Error saving team member');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleHideMember = async (member: CMSTeamMember) => {
    const updated = { ...member, isHidden: !member.isHidden };
    try {
      const res = await fetch(`/api/admin/team/${member.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Toggle failed');
      setTeam(team.map((m) => (m.id === member.id ? updated : m)));
      showNotification('success', `${member.name} is now ${updated.isHidden ? 'hidden' : 'visible'}.`);
    } catch {
      showNotification('error', 'Failed to toggle status');
    }
  };

  const handleDeleteMember = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove ${name}?`)) return;
    try {
      const res = await fetch(`/api/admin/team/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setTeam(team.filter((m) => m.id !== id));
      showNotification('success', `${name} removed.`);
    } catch {
      showNotification('error', 'Failed to delete member');
    }
  };

  // ------------------ PROJECT ACTIONS ------------------
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setSaving(true);

    try {
      const isNew = !projects.some((p) => p.id === editingProject.id);
      const url = isNew ? '/api/admin/projects' : `/api/admin/projects/${editingProject.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProject),
      });

      if (!res.ok) throw new Error('Failed to save project');

      if (isNew) {
        setProjects([...projects, editingProject]);
      } else {
        setProjects(projects.map((p) => (p.id === editingProject.id ? editingProject : p)));
      }

      setIsProjectModalOpen(false);
      setEditingProject(null);
      showNotification('success', `Project "${editingProject.title}" saved.`);
    } catch (err) {
      showNotification('error', 'Error saving project');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete project: ${title}?`)) return;
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setProjects(projects.filter((p) => p.id !== id));
      showNotification('success', `Project "${title}" deleted.`);
    } catch {
      showNotification('error', 'Failed to delete project');
    }
  };

  // ------------------ FACTS ACTIONS ------------------
  const handleSaveFacts = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/facts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ facts }),
      });
      if (!res.ok) throw new Error('Failed to save facts');
      showNotification('success', 'Facts and statistics updated successfully.');
    } catch {
      showNotification('error', 'Failed to update facts');
    } finally {
      setSaving(false);
    }
  };

  // ------------------ INQUIRY ACTIONS ------------------
  const handleUpdateInquiryStatus = async (id: string, status: 'UNREAD' | 'READ' | 'ARCHIVED') => {
    try {
      const res = await fetch('/api/admin/inquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error('Update failed');
      setInquiries(inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
      if (selectedInquiry?.id === id) {
        setSelectedInquiry({ ...selectedInquiry, status });
      }
      showNotification('success', `Status updated to ${status}`);
    } catch {
      showNotification('error', 'Failed to update inquiry status');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm('Delete this inquiry?')) return;
    try {
      const res = await fetch(`/api/admin/inquiries?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setInquiries(inquiries.filter((inq) => inq.id !== id));
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
      showNotification('success', 'Inquiry deleted');
    } catch {
      showNotification('error', 'Failed to delete inquiry');
    }
  };

  const handleExportInquiriesCSV = () => {
    const headers = ['ID', 'Date', 'Name', 'Email', 'Phone', 'Status', 'Message'];
    const rows = inquiries.map((i) => [
      i.id,
      new Date(i.createdAt).toLocaleString(),
      `"${i.name.replace(/"/g, '""')}"`,
      i.email,
      i.phone || '',
      i.status,
      `"${i.message.replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `salford_inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 size={36} className="animate-spin text-[#ff264a] mx-auto" />
          <p className="font-montserrat text-xs uppercase tracking-widest text-neutral-400">
            Connecting to Salford Cooperative CMS...
          </p>
        </div>
      </div>
    );
  }

  const unreadInquiriesCount = inquiries.filter((i) => i.status === 'UNREAD').length;
  const activeMembersCount = team.filter((m) => !m.isHidden).length;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row selection:bg-[#ff264a] selection:text-white">
      {/* Toast Notification */}
      {statusMessage && (
        <div className={`fixed top-5 right-5 z-50 p-4 border flex items-center gap-3 shadow-2xl backdrop-blur-md transition-all ${
          statusMessage.type === 'success'
            ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-200'
            : 'bg-red-950/90 border-red-500/60 text-red-200'
        }`}>
          {statusMessage.type === 'success' ? <CheckCircle2 size={18} className="text-emerald-400" /> : <AlertCircle size={18} className="text-[#ff264a]" />}
          <span className="text-xs font-raleway font-semibold">{statusMessage.text}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#0d0d0d] border-b md:border-b-0 md:border-r border-white/10 flex flex-col shrink-0">
        {/* Brand Banner */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full border border-white/20 p-1 bg-[#161616] flex items-center justify-center shrink-0">
              <Image
                src="/assets/salford_logo_official_seal.png"
                alt="Salford Seal"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div>
              <div className="font-montserrat text-sm font-black uppercase tracking-tight text-white">
                Salford Admin
              </div>
              <div className="text-[9px] font-mono text-[#ff264a] tracking-wider uppercase">
                MSCS Act 2002
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1 flex-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'overview'
                ? 'bg-[#ff264a] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 size={16} />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('team')}
            className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'team'
                ? 'bg-[#ff264a] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users size={16} />
              <span>Leadership Team</span>
            </div>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white font-mono">
              {team.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'projects'
                ? 'bg-[#ff264a] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Briefcase size={16} />
              <span>Projects & Works</span>
            </div>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white font-mono">
              {projects.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('facts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'facts'
                ? 'bg-[#ff264a] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers size={16} />
            <span>Facts & Counters</span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'inquiries'
                ? 'bg-[#ff264a] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Mail size={16} />
              <span>Contact Leads</span>
            </div>
            {unreadInquiriesCount > 0 && (
              <span className="text-[10px] bg-[#ff264a] text-white px-2 py-0.5 font-bold rounded-full font-mono animate-pulse">
                {unreadInquiriesCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'settings'
                ? 'bg-[#ff264a] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings size={16} />
            <span>Infrastructure & AWS</span>
          </button>
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2 border border-white/20 hover:border-white text-neutral-300 hover:text-white text-[11px] font-montserrat uppercase tracking-wider transition-colors"
          >
            <span>View Live Site</span>
            <ExternalLink size={12} />
          </a>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 text-neutral-500 hover:text-[#ff264a] text-[11px] font-montserrat uppercase tracking-wider transition-colors"
          >
            <LogOut size={14} />
            <span>End Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <h1 className="font-montserrat text-2xl font-black uppercase tracking-tight text-white">
              {activeTab === 'overview' && 'Cooperative Command Overview'}
              {activeTab === 'team' && 'Executive Leadership Profiles'}
              {activeTab === 'projects' && 'Architectural & Corridor Works'}
              {activeTab === 'facts' && 'Core Metrics & Fact Counters'}
              {activeTab === 'inquiries' && 'Public Transmissions & Leads'}
              {activeTab === 'settings' && 'AWS Infrastructure & Variables'}
            </h1>
            <p className="font-raleway text-neutral-400 text-xs mt-1">
              Active Administrator: <span className="text-white font-medium">{currentUser?.name || 'Salford Secretariat'}</span> ({currentUser?.email})
            </p>
          </div>

          <div className="flex items-center gap-3">
            {activeTab === 'team' && (
              <button
                onClick={() => {
                  setEditingMember({
                    id: `team-${Date.now()}`,
                    name: '',
                    roleTitle: '',
                    department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
                    badge: '',
                    image: '/assets/team_founder_bw.jpg',
                    bio: '',
                    malayalamBio: '',
                    philosophy: '',
                    motto: '',
                    credentials: [],
                    order: team.length + 1,
                    isHidden: false,
                    category: 'LEADERSHIP',
                  });
                  setIsMemberModalOpen(true);
                }}
                className="px-4 py-2 bg-[#ff264a] hover:bg-[#d61b3c] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Board Profile</span>
              </button>
            )}

            {activeTab === 'projects' && (
              <button
                onClick={() => {
                  setEditingProject({
                    id: `proj-${Date.now()}`,
                    title: '',
                    subtitle: '',
                    tag: 'Highway City • Phase 01',
                    category: 'highway',
                    description: '',
                    specs: ['Specification Point 01', 'Specification Point 02'],
                    image: '/assets/salford_smart_modular_home.jpg',
                    order: projects.length + 1,
                    isFeatured: true,
                  });
                  setIsProjectModalOpen(true);
                }}
                className="px-4 py-2 bg-[#ff264a] hover:bg-[#d61b3c] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Project Spec</span>
              </button>
            )}

            {activeTab === 'inquiries' && inquiries.length > 0 && (
              <button
                onClick={handleExportInquiriesCSV}
                className="px-4 py-2 border border-white/20 hover:border-[#ff264a] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download size={14} />
                <span>Export CSV</span>
              </button>
            )}
          </div>
        </div>

        {/* ================= TAB 1: OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-[#121212] border border-white/10 relative">
                <div className="text-neutral-500 text-[10px] font-montserrat uppercase tracking-widest font-bold">
                  Active Leadership
                </div>
                <div className="text-3xl font-montserrat font-black text-white mt-2">
                  {activeMembersCount} <span className="text-xs text-neutral-500 font-normal">/ {team.length} total</span>
                </div>
                <div className="text-[11px] font-raleway text-neutral-400 mt-2">
                  Chairman, NBDO & CEO listed
                </div>
                <div className="absolute top-4 right-4 text-[#ff264a]/80">
                  <Users size={20} />
                </div>
              </div>

              <div className="p-6 bg-[#121212] border border-white/10 relative">
                <div className="text-neutral-500 text-[10px] font-montserrat uppercase tracking-widest font-bold">
                  Published Works
                </div>
                <div className="text-3xl font-montserrat font-black text-white mt-2">
                  {projects.length}
                </div>
                <div className="text-[11px] font-raleway text-neutral-400 mt-2">
                  Highway Plazas & Modular Pods
                </div>
                <div className="absolute top-4 right-4 text-[#ff264a]/80">
                  <Briefcase size={20} />
                </div>
              </div>

              <div className="p-6 bg-[#121212] border border-white/10 relative">
                <div className="text-neutral-500 text-[10px] font-montserrat uppercase tracking-widest font-bold">
                  Contact Inquiries
                </div>
                <div className="text-3xl font-montserrat font-black text-white mt-2">
                  {inquiries.length}{' '}
                  {unreadInquiriesCount > 0 && (
                    <span className="text-xs text-[#ff264a] font-bold">({unreadInquiriesCount} new)</span>
                  )}
                </div>
                <div className="text-[11px] font-raleway text-neutral-400 mt-2">
                  Received via website form
                </div>
                <div className="absolute top-4 right-4 text-[#ff264a]/80">
                  <Mail size={20} />
                </div>
              </div>

              <div className="p-6 bg-[#121212] border border-white/10 relative">
                <div className="text-neutral-500 text-[10px] font-montserrat uppercase tracking-widest font-bold">
                  Database & Cloud
                </div>
                <div className="text-sm font-montserrat font-black text-white mt-3 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${infraStatus.hasDatabaseUrl ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  {infraStatus.hasDatabaseUrl ? 'AWS PostgreSQL' : 'Local Fallback'}
                </div>
                <div className="text-[11px] font-raleway text-neutral-400 mt-2">
                  Media: {infraStatus.isS3Configured ? 'AWS S3 Active' : 'Local /public'}
                </div>
                <div className="absolute top-4 right-4 text-[#ff264a]/80">
                  <Cloud size={20} />
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Quick Jump */}
              <div className="p-6 bg-[#121212] border border-white/10">
                <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white mb-4">
                  Quick Content Management
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveTab('team')}
                    className="w-full p-4 bg-black/60 border border-white/10 hover:border-[#ff264a] text-left flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-montserrat text-xs uppercase font-bold text-white">
                        Edit Leadership & Bios
                      </div>
                      <div className="font-raleway text-[11px] text-neutral-400 mt-0.5">
                        Manage Chairman Sushanthlal Krishnan, Dr. K U Shaji Sharma, CEO Ajayakumar
                      </div>
                    </div>
                    <span className="text-[#ff264a] text-sm">&rarr;</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('projects')}
                    className="w-full p-4 bg-black/60 border border-white/10 hover:border-[#ff264a] text-left flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-montserrat text-xs uppercase font-bold text-white">
                        Manage Projects & Specifications
                      </div>
                      <div className="font-raleway text-[11px] text-neutral-400 mt-0.5">
                        Update 4-Acre Highway City Plazas, 350kW EV Supergrids, Modular Living
                      </div>
                    </div>
                    <span className="text-[#ff264a] text-sm">&rarr;</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('facts')}
                    className="w-full p-4 bg-black/60 border border-white/10 hover:border-[#ff264a] text-left flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-montserrat text-xs uppercase font-bold text-white">
                        Update Key Metrics & Facts
                      </div>
                      <div className="font-raleway text-[11px] text-neutral-400 mt-0.5">
                        Change 350 kW, 4.0 Acres, 30–60 Days, 80% Women Workforce
                      </div>
                    </div>
                    <span className="text-[#ff264a] text-sm">&rarr;</span>
                  </button>
                </div>
              </div>

              {/* Recent Inquiries Preview */}
              <div className="p-6 bg-[#121212] border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white">
                    Recent Contact Inquiries
                  </h3>
                  <button
                    onClick={() => setActiveTab('inquiries')}
                    className="text-[11px] font-montserrat uppercase text-[#ff264a] hover:underline"
                  >
                    View All &rarr;
                  </button>
                </div>

                {inquiries.length === 0 ? (
                  <p className="text-neutral-500 text-xs font-raleway py-8 text-center">
                    No inquiries received yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {inquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        onClick={() => {
                          setSelectedInquiry(inq);
                          setActiveTab('inquiries');
                        }}
                        className="p-3 bg-black/60 border border-white/10 hover:border-[#ff264a] cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-montserrat text-xs font-bold text-white">
                            {inq.name}
                          </span>
                          <span className={`text-[9px] uppercase px-2 py-0.5 font-bold ${
                            inq.status === 'UNREAD' ? 'bg-[#ff264a] text-white' : 'bg-white/10 text-neutral-400'
                          }`}>
                            {inq.status}
                          </span>
                        </div>
                        <p className="font-raleway text-[11px] text-neutral-400 truncate mt-1">
                          {inq.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: TEAM ================= */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member) => (
                <div
                  key={member.id}
                  className={`border bg-[#121212] p-6 flex flex-col justify-between transition-all ${
                    member.isHidden ? 'border-dashed border-white/20 opacity-60' : 'border-white/10 hover:border-[#ff264a]/50'
                  }`}
                >
                  <div>
                    {/* Header with portrait and status */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="relative w-16 h-20 bg-neutral-900 border border-white/15 overflow-hidden shrink-0">
                        <Image
                          src={member.image || '/assets/team_founder_bw.jpg'}
                          alt={member.name}
                          fill
                          className="object-cover grayscale"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 font-mono bg-white/10 text-[#ff264a] font-bold truncate">
                            {member.badge || member.roleTitle}
                          </span>
                          <span className={`text-[9px] px-1.5 py-0.5 uppercase font-mono font-bold ${
                            member.isHidden ? 'bg-amber-950 text-amber-300' : 'bg-emerald-950 text-emerald-300'
                          }`}>
                            {member.isHidden ? 'Hidden' : 'Live'}
                          </span>
                        </div>
                        <h3 className="font-montserrat text-sm font-bold text-white uppercase mt-1 truncate">
                          {member.name}
                        </h3>
                        <p className="font-raleway text-[11px] text-neutral-400 truncate mt-0.5">
                          {member.roleTitle}
                        </p>
                      </div>
                    </div>

                    {/* Bio Preview */}
                    <p className="font-raleway text-neutral-400 text-xs line-clamp-3 mb-4">
                      {member.bio}
                    </p>

                    {member.malayalamBio && (
                      <div className="text-[11px] text-neutral-500 font-sans line-clamp-2 mb-4 italic">
                        {member.malayalamBio}
                      </div>
                    )}

                    {/* Credentials Preview */}
                    <div className="border-t border-white/10 pt-3 mb-4">
                      <div className="text-[10px] font-montserrat uppercase tracking-wider text-neutral-500 font-bold mb-1">
                        Credentials ({member.credentials.length})
                      </div>
                      <ul className="text-[11px] text-neutral-400 space-y-1 font-raleway line-clamp-2">
                        {member.credentials.slice(0, 2).map((c, i) => (
                          <li key={i} className="truncate">• {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                    <button
                      onClick={() => handleToggleHideMember(member)}
                      className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                      title={member.isHidden ? 'Make visible' : 'Hide from website'}
                    >
                      {member.isHidden ? <Eye size={14} className="text-amber-400" /> : <EyeOff size={14} />}
                      <span>{member.isHidden ? 'Show' : 'Hide'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingMember({ ...member });
                          setIsMemberModalOpen(true);
                        }}
                        className="px-2.5 py-1.5 bg-white/10 hover:bg-[#ff264a] text-white text-[11px] font-montserrat uppercase font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Edit size={12} />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => handleDeleteMember(member.id, member.name)}
                        className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: PROJECTS ================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="border border-white/10 bg-[#121212] flex flex-col justify-between overflow-hidden hover:border-[#ff264a]/50 transition-colors"
                >
                  <div>
                    {/* Project Image */}
                    <div className="relative w-full h-44 bg-neutral-900 border-b border-white/10">
                      <Image
                        src={proj.image || '/assets/salford_smart_modular_home.jpg'}
                        alt={proj.title}
                        fill
                        className="object-cover grayscale hover:grayscale-0 transition-all"
                      />
                      <span className="absolute top-3 left-3 bg-black/80 border border-[#ff264a]/50 px-2 py-0.5 text-[9px] uppercase font-mono text-[#ff264a] font-bold">
                        {proj.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="font-montserrat text-base font-extrabold text-[#ff264a] uppercase tracking-tight mb-1">
                        {proj.title}
                      </h3>
                      <div className="text-xs font-montserrat uppercase text-white tracking-wider mb-3">
                        {proj.subtitle}
                      </div>
                      <p className="font-raleway text-neutral-400 text-xs line-clamp-3 mb-4">
                        {proj.description}
                      </p>

                      <div className="border-t border-white/10 pt-3">
                        <div className="text-[10px] font-montserrat uppercase text-neutral-500 font-bold mb-1">
                          Specifications ({proj.specs.length})
                        </div>
                        <ul className="text-[11px] text-neutral-400 space-y-1 font-raleway">
                          {proj.specs.slice(0, 3).map((s, idx) => (
                            <li key={idx} className="truncate">• {s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-4 border-t border-white/10 bg-black/40 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">
                      Order: {proj.order}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingProject({ ...proj });
                          setIsProjectModalOpen(true);
                        }}
                        className="px-3 py-1.5 bg-white/10 hover:bg-[#ff264a] text-white text-[11px] font-montserrat uppercase font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Edit size={12} />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => handleDeleteProject(proj.id, proj.title)}
                        className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: FACTS & METRICS ================= */}
        {activeTab === 'facts' && (
          <div className="max-w-2xl bg-[#121212] border border-white/10 p-8 space-y-6">
            <div>
              <h2 className="font-montserrat text-lg font-bold uppercase tracking-tight text-white">
                Live Key Performance Facts
              </h2>
              <p className="font-raleway text-neutral-400 text-xs mt-1">
                These numbers and titles appear in the parallax facts counter on the public homepage.
              </p>
            </div>

            <div className="space-y-4">
              {facts.map((fact, index) => (
                <div key={fact.id} className="p-4 bg-black/60 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <div>
                    <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                      Counter Value
                    </label>
                    <input
                      type="text"
                      value={fact.number}
                      onChange={(e) => {
                        const updated = [...facts];
                        updated[index].number = e.target.value;
                        setFacts(updated);
                      }}
                      className="w-full bg-[#161616] border border-white/15 px-3 py-2 text-white font-montserrat font-bold text-sm focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                      Description Label
                    </label>
                    <input
                      type="text"
                      value={fact.title}
                      onChange={(e) => {
                        const updated = [...facts];
                        updated[index].title = e.target.value;
                        setFacts(updated);
                      }}
                      className="w-full bg-[#161616] border border-white/15 px-3 py-2 text-white font-montserrat text-sm focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleSaveFacts}
              disabled={saving}
              className="px-6 py-2.5 bg-[#ff264a] hover:bg-[#d61b3c] text-white font-montserrat font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
              <span>Save Facts Changes</span>
            </button>
          </div>
        )}

        {/* ================= TAB 5: CONTACT INQUIRIES ================= */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            {inquiries.length === 0 ? (
              <div className="bg-[#121212] border border-white/10 p-12 text-center">
                <Mail size={36} className="text-neutral-600 mx-auto mb-3" />
                <h3 className="font-montserrat text-sm uppercase font-bold text-neutral-400">
                  No Inquiries Received
                </h3>
                <p className="font-raleway text-xs text-neutral-500 mt-1">
                  When visitors submit the contact form on your website, their messages will appear here.
                </p>
              </div>
            ) : (
              <div className="border border-white/10 bg-[#121212] overflow-x-auto">
                <table className="w-full text-left text-xs font-raleway">
                  <thead className="bg-black border-b border-white/10 font-montserrat text-[10px] uppercase tracking-wider text-neutral-400">
                    <tr>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Sender</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Phone</th>
                      <th className="p-4">Message Snippet</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {inquiries.map((inq) => (
                      <tr
                        key={inq.id}
                        className={`hover:bg-white/5 transition-colors cursor-pointer ${
                          inq.status === 'UNREAD' ? 'bg-[#ff264a]/5' : ''
                        }`}
                        onClick={() => setSelectedInquiry(inq)}
                      >
                        <td className="p-4">
                          <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded ${
                            inq.status === 'UNREAD'
                              ? 'bg-[#ff264a] text-white'
                              : inq.status === 'READ'
                              ? 'bg-emerald-950 text-emerald-300'
                              : 'bg-neutral-800 text-neutral-400'
                          }`}>
                            {inq.status}
                          </span>
                        </td>
                        <td className="p-4 text-neutral-400 font-mono text-[11px] whitespace-nowrap">
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-4 font-bold text-white whitespace-nowrap">
                          {inq.name}
                        </td>
                        <td className="p-4 text-neutral-300 whitespace-nowrap">
                          {inq.email}
                        </td>
                        <td className="p-4 text-neutral-400 whitespace-nowrap">
                          {inq.phone || '—'}
                        </td>
                        <td className="p-4 text-neutral-400 max-w-xs truncate">
                          {inq.message}
                        </td>
                        <td className="p-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-2">
                            {inq.status === 'UNREAD' ? (
                              <button
                                onClick={() => handleUpdateInquiryStatus(inq.id, 'READ')}
                                className="text-[10px] text-emerald-400 hover:underline font-mono"
                              >
                                Mark Read
                              </button>
                            ) : (
                              <button
                                onClick={() => handleUpdateInquiryStatus(inq.id, 'UNREAD')}
                                className="text-[10px] text-amber-400 hover:underline font-mono"
                              >
                                Mark Unread
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteInquiry(inq.id)}
                              className="text-neutral-500 hover:text-red-400 p-1"
                              title="Delete"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 6: SETTINGS & AWS ================= */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-8">
            {/* Status Checklist */}
            <div className="p-6 bg-[#121212] border border-white/10 space-y-4">
              <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white">
                AWS Amplify Architecture Status
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-black/60 border border-white/10 flex items-start gap-3">
                  <Database size={20} className={infraStatus.hasDatabaseUrl ? 'text-emerald-400' : 'text-amber-400'} />
                  <div>
                    <div className="font-montserrat text-xs font-bold uppercase text-white">
                      PostgreSQL Connection
                    </div>
                    <div className="text-[11px] font-raleway text-neutral-400 mt-1">
                      {infraStatus.hasDatabaseUrl ? (
                        <span className="text-emerald-400">Connected via DATABASE_URL</span>
                      ) : (
                        <span className="text-amber-400">Local JSON Store (Add DATABASE_URL to AWS Amplify)</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-black/60 border border-white/10 flex items-start gap-3">
                  <Cloud size={20} className={infraStatus.isS3Configured ? 'text-emerald-400' : 'text-neutral-500'} />
                  <div>
                    <div className="font-montserrat text-xs font-bold uppercase text-white">
                      Amazon S3 Media Storage
                    </div>
                    <div className="text-[11px] font-raleway text-neutral-400 mt-1">
                      {infraStatus.isS3Configured ? (
                        <span className="text-emerald-400">S3 Bucket Configured</span>
                      ) : (
                        <span className="text-neutral-400">Local Uploads (/public/uploads)</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AWS Amplify Environment Variable Quick Guide */}
            <div className="p-6 bg-[#121212] border border-white/10 space-y-4">
              <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white">
                AWS Amplify Environment Variables
              </h3>
              <p className="font-raleway text-xs text-neutral-400 leading-relaxed">
                To connect your PostgreSQL database and Amazon S3 bucket on AWS Amplify, add these variables in your <strong>AWS Amplify Console &rarr; Hosting &rarr; Environment Variables</strong>:
              </p>

              <div className="bg-black/80 border border-white/10 p-4 font-mono text-xs text-neutral-300 space-y-2 overflow-x-auto">
                <p><span className="text-[#ff264a]">DATABASE_URL</span>=&quot;postgresql://user:pass@ep-xyz.ap-south-1.aws.neon.tech/salford?sslmode=require&quot;</p>
                <p><span className="text-[#ff264a]">AWS_S3_BUCKET</span>=&quot;salford-cooperative-media&quot;</p>
                <p><span className="text-[#ff264a]">AWS_REGION</span>=&quot;ap-south-1&quot;</p>
                <p><span className="text-[#ff264a]">AWS_ACCESS_KEY_ID</span>=&quot;AKIA...&quot;</p>
                <p><span className="text-[#ff264a]">AWS_SECRET_ACCESS_KEY</span>=&quot;...&quot;</p>
                <p><span className="text-[#ff264a]">ADMIN_EMAIL</span>=&quot;admin@salfordcooperative.com&quot;</p>
                <p><span className="text-[#ff264a]">ADMIN_PASSWORD</span>=&quot;YourCustomPasswordHere&quot;</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= MODAL: EDIT TEAM MEMBER ================= */}
        {isMemberModalOpen && editingMember && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-[#121212] border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 relative">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <h3 className="font-montserrat text-base font-bold uppercase tracking-tight text-white">
                  {editingMember.name ? `Edit: ${editingMember.name}` : 'New Leadership Profile'}
                </h3>
                <button
                  onClick={() => setIsMemberModalOpen(false)}
                  className="text-neutral-400 hover:text-white text-lg font-mono"
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handleSaveMember} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingMember.name}
                      onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                      placeholder="e.g. Sushanthlal Krishnan"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Designation / Role *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingMember.roleTitle}
                      onChange={(e) => setEditingMember({ ...editingMember, roleTitle: e.target.value })}
                      placeholder="e.g. Chairman"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Badge Text
                    </label>
                    <input
                      type="text"
                      value={editingMember.badge || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, badge: e.target.value })}
                      placeholder="e.g. Director & NBDO"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Display Order (Sort)
                    </label>
                    <input
                      type="number"
                      value={editingMember.order}
                      onChange={(e) => setEditingMember({ ...editingMember, order: Number(e.target.value) })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>
                </div>

                {/* Portrait Image Uploader */}
                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                    Portrait Photo
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-16 bg-neutral-900 border border-white/20 shrink-0 overflow-hidden">
                      {editingMember.image && (
                        <Image
                          src={editingMember.image}
                          alt="Preview"
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={editingMember.image}
                        onChange={(e) => setEditingMember({ ...editingMember, image: e.target.value })}
                        placeholder="/assets/team_founder_bw.jpg or https://..."
                        className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-[#ff264a] text-white text-[10px] font-montserrat uppercase font-bold cursor-pointer transition-colors">
                        <Upload size={12} />
                        <span>{uploadingImage ? 'Uploading...' : 'Upload New Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingImage}
                          onChange={(e) => handleFileUpload(e, (url) => setEditingMember({ ...editingMember, image: url }))}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* English Bio */}
                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                    Executive Biography (English)
                  </label>
                  <textarea
                    rows={3}
                    value={editingMember.bio}
                    onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                    placeholder="Brief professional profile..."
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                  />
                </div>

                {/* Malayalam Bio */}
                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                    Malayalam Profile (മലയാളം വിവരണം - Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={editingMember.malayalamBio || ''}
                    onChange={(e) => setEditingMember({ ...editingMember, malayalamBio: e.target.value })}
                    placeholder="പ്രവർത്തന മേഖലകൾ, സംഘടനകൾ..."
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-sans focus:outline-none focus:border-[#ff264a]"
                  />
                </div>

                {/* Credentials */}
                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                    Credentials & Affiliations (One bullet per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editingMember.credentials.join('\n')}
                    onChange={(e) => setEditingMember({
                      ...editingMember,
                      credentials: e.target.value.split('\n').filter((l) => l.trim().length > 0)
                    })}
                    placeholder="Point 1&#10;Point 2&#10;Point 3"
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                  />
                </div>

                {/* Visibility Toggle */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="member-hidden"
                    checked={editingMember.isHidden}
                    onChange={(e) => setEditingMember({ ...editingMember, isHidden: e.target.checked })}
                    className="accent-[#ff264a]"
                  />
                  <label htmlFor="member-hidden" className="text-xs font-raleway text-neutral-300">
                    Hide this profile from public website
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsMemberModalOpen(false)}
                    className="px-4 py-2 border border-white/20 text-neutral-300 text-xs font-montserrat uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2 bg-[#ff264a] hover:bg-[#d61b3c] text-white text-xs font-montserrat font-bold uppercase flex items-center gap-2"
                  >
                    {saving && <Loader2 size={14} className="animate-spin" />}
                    <span>Save Profile</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: EDIT PROJECT ================= */}
        {isProjectModalOpen && editingProject && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-[#121212] border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 relative">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <h3 className="font-montserrat text-base font-bold uppercase tracking-tight text-white">
                  {editingProject.title ? `Edit: ${editingProject.title}` : 'New Project Initiative'}
                </h3>
                <button
                  onClick={() => setIsProjectModalOpen(false)}
                  className="text-neutral-400 hover:text-white text-lg font-mono"
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handleSaveProject} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      placeholder="e.g. Capsule Modular Pod"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Subtitle / Headline
                    </label>
                    <input
                      type="text"
                      value={editingProject.subtitle}
                      onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                      placeholder="e.g. Precision Galvanized Steel • 30–60 Days"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Category Tag
                    </label>
                    <input
                      type="text"
                      value={editingProject.tag}
                      onChange={(e) => setEditingProject({ ...editingProject, tag: e.target.value })}
                      placeholder="Modular Homes &bull; Factory Build"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                      Filter Category
                    </label>
                    <select
                      value={editingProject.category}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as 'all' | 'highway' | 'modular' })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                    >
                      <option value="modular">Modular Homes</option>
                      <option value="highway">Highway City Corridor</option>
                    </select>
                  </div>
                </div>

                {/* Project Image */}
                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                    Project Rendering Photo
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-14 bg-neutral-900 border border-white/20 shrink-0 overflow-hidden">
                      {editingProject.image && (
                        <Image
                          src={editingProject.image}
                          alt="Preview"
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={editingProject.image}
                        onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                        placeholder="/assets/salford_smart_modular_home.jpg"
                        className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-[#ff264a] text-white text-[10px] font-montserrat uppercase font-bold cursor-pointer transition-colors">
                        <Upload size={12} />
                        <span>{uploadingImage ? 'Uploading...' : 'Upload Project Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingImage}
                          onChange={(e) => handleFileUpload(e, (url) => setEditingProject({ ...editingProject, image: url }))}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                    Project Narrative Description
                  </label>
                  <textarea
                    rows={3}
                    value={editingProject.description}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">
                    Technical Specifications (One specification per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editingProject.specs.join('\n')}
                    onChange={(e) => setEditingProject({
                      ...editingProject,
                      specs: e.target.value.split('\n').filter((l) => l.trim().length > 0)
                    })}
                    placeholder="Galvanized High-Tensile Steel&#10;350kW Fast Charging&#10;80% Women Workforce"
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway focus:outline-none focus:border-[#ff264a]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsProjectModalOpen(false)}
                    className="px-4 py-2 border border-white/20 text-neutral-300 text-xs font-montserrat uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2 bg-[#ff264a] hover:bg-[#d61b3c] text-white text-xs font-montserrat font-bold uppercase flex items-center gap-2"
                  >
                    {saving && <Loader2 size={14} className="animate-spin" />}
                    <span>Save Project</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: VIEW INQUIRY ================= */}
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#121212] border border-white/20 w-full max-w-lg p-6 relative space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className={`text-[10px] font-mono px-2 py-0.5 uppercase font-bold ${
                  selectedInquiry.status === 'UNREAD' ? 'bg-[#ff264a] text-white' : 'bg-emerald-950 text-emerald-300'
                }`}>
                  {selectedInquiry.status} Transmission
                </span>
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="text-neutral-400 hover:text-white text-lg font-mono"
                >
                  &times;
                </button>
              </div>

              <div>
                <div className="text-sm font-montserrat font-bold text-white uppercase">
                  {selectedInquiry.name}
                </div>
                <div className="text-xs font-raleway text-neutral-400 mt-1">
                  Email: <a href={`mailto:${selectedInquiry.email}`} className="text-[#ff264a] hover:underline">{selectedInquiry.email}</a>
                </div>
                {selectedInquiry.phone && (
                  <div className="text-xs font-raleway text-neutral-400">
                    Phone: <a href={`tel:${selectedInquiry.phone}`} className="text-white hover:underline">{selectedInquiry.phone}</a>
                  </div>
                )}
                <div className="text-[11px] font-mono text-neutral-500 mt-1">
                  Received: {new Date(selectedInquiry.createdAt).toLocaleString()}
                </div>
              </div>

              <div className="p-4 bg-black border border-white/10 font-raleway text-xs text-neutral-300 whitespace-pre-wrap leading-relaxed">
                {selectedInquiry.message}
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                  className="text-xs text-red-400 hover:underline flex items-center gap-1"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>

                <div className="flex gap-2">
                  {selectedInquiry.status === 'UNREAD' ? (
                    <button
                      onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, 'READ')}
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-montserrat uppercase font-bold"
                    >
                      Mark as Read
                    </button>
                  ) : (
                    <button
                      onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, 'UNREAD')}
                      className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-montserrat uppercase font-bold"
                    >
                      Mark as Unread
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedInquiry(null)}
                    className="px-4 py-1.5 border border-white/20 text-white text-xs font-montserrat uppercase"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
