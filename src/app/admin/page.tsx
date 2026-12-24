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
  FileText,
  Target,
  Sparkles,
  HeartHandshake,
  GripVertical,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ArrowUpDown
} from 'lucide-react';
import type {
  CMSTeamMember,
  CMSProject,
  CMSFact,
  CMSContactInquiry,
  CMSSiteSettings,
  CMSAboutData,
  CMSMissionVisionData,
  CMSDivision,
  CMSImpact,
} from '@/lib/cms-store';

export default function AdminDashboardPage() {
  const router = useRouter();

  // Authentication State
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);

  type TabType =
    | 'overview'
    | 'about'
    | 'missionVision'
    | 'divisions'
    | 'projects'
    | 'impact'
    | 'team'
    | 'facts'
    | 'inquiries';

  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Content Data
  const [about, setAbout] = useState<CMSAboutData>({
    headingNumber: '01.',
    subtitle: 'National Cooperative Enterprise • Reg: MSCS/CR/1691/2026',
    quote: '',
    quoteAuthor: '',
    project1Title: '',
    project1Desc: '',
    project1LinkText: 'Explore Highway Plazas →',
    project1LinkHref: '#services',
    project2Title: '',
    project2Desc: '',
    project2LinkText: 'Explore Modular Architecture →',
    project2LinkHref: '#services',
  });

  const [missionVision, setMissionVision] = useState<CMSMissionVisionData>({
    headingNumber: '02.',
    subtitle: 'Sovereign Purpose • Horizon 2035',
    intro: '',
    missionBadge: 'Statutory Mandate • MSCS ACT 2002',
    missionTitle: 'Our Mission',
    missionStatement: '',
    missionPillars: [],
    visionBadge: 'Horizon 2035 • National Scale',
    visionTitle: 'Our Vision',
    visionStatement: '',
    visionMilestones: [],
  });

  const [divisions, setDivisions] = useState<CMSDivision[]>([]);
  const [projects, setProjects] = useState<CMSProject[]>([]);
  const [impacts, setImpacts] = useState<CMSImpact[]>([]);
  const [team, setTeam] = useState<CMSTeamMember[]>([]);
  const [facts, setFacts] = useState<CMSFact[]>([]);
  const [inquiries, setInquiries] = useState<CMSContactInquiry[]>([]);

  // Modals & Active Edit States
  const [editingMember, setEditingMember] = useState<CMSTeamMember | null>(null);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

  const [editingProject, setEditingProject] = useState<CMSProject | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const [editingDivision, setEditingDivision] = useState<CMSDivision | null>(null);
  const [isDivisionModalOpen, setIsDivisionModalOpen] = useState(false);

  const [editingImpact, setEditingImpact] = useState<CMSImpact | null>(null);
  const [isImpactModalOpen, setIsImpactModalOpen] = useState(false);

  const [selectedInquiry, setSelectedInquiry] = useState<CMSContactInquiry | null>(null);

  // File Upload State
  const [uploadingImage, setUploadingImage] = useState(false);

  // Team Reorder State
  const [reorderingTeam, setReorderingTeam] = useState(false);
  const [draggedMemberId, setDraggedMemberId] = useState<string | null>(null);
  const [dragOverMemberId, setDragOverMemberId] = useState<string | null>(null);

  const showNotification = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 4000);
  };

  // 1. Initial Load & Auth Check
  useEffect(() => {
    async function loadData() {
      try {
        if (typeof window !== 'undefined') {
          const handoffTs = Number(sessionStorage.getItem('salford_login_handoff') || '0');
          if (!handoffTs || Date.now() - handoffTs > 15000) {
            sessionStorage.removeItem('salford_login_handoff');
            await fetch('/api/admin/logout', { method: 'POST' });
            router.replace('/admin/login');
            return;
          }
        }

        const meRes = await fetch('/api/admin/me', { cache: 'no-store' });
        if (!meRes.ok) {
          if (typeof window !== 'undefined') {
            sessionStorage.removeItem('salford_login_handoff');
          }
          router.replace('/admin/login');
          return;
        }
        const meData = await meRes.json();
        if (!meData?.authenticated || !meData?.user) {
          if (typeof window !== 'undefined') {
            sessionStorage.removeItem('salford_login_handoff');
          }
          router.replace('/admin/login');
          return;
        }
        if (typeof window !== 'undefined') {
          sessionStorage.removeItem('salford_login_handoff');
        }
        setCurrentUser(meData.user);

        // Fetch all sections in parallel via the unified /api/content endpoint
        const contentRes = await fetch('/api/content', { cache: 'no-store' });
        const contentData = await contentRes.json();

        if (contentData.about) setAbout(contentData.about);
        if (contentData.missionVision) setMissionVision(contentData.missionVision);
        if (contentData.divisions) setDivisions(contentData.divisions);
        if (contentData.projects) setProjects(contentData.projects);
        if (contentData.impacts) setImpacts(contentData.impacts);
        if (contentData.facts) setFacts(contentData.facts);

        // Fetch team (including hidden profiles)
        const teamRes = await fetch('/api/admin/team', { cache: 'no-store' });
        const teamData = await teamRes.json();
        if (teamData.members) setTeam(teamData.members);

        // Fetch Inquiries
        const inqRes = await fetch('/api/admin/inquiries', { cache: 'no-store' });
        const inqData = await inqRes.json();
        if (inqData.inquiries) setInquiries(inqData.inquiries);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load CMS data:', err);
        router.replace('/admin/login');
      }
    }
    loadData();
  }, [router]);

  // Logout handler
  const handleLogout = async () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('salford_admin_authenticated');
    }
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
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

  // ------------------ SAVE ABOUT SECTION ------------------
  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(about),
      });
      if (!res.ok) throw new Error('Failed to save');
      showNotification('success', 'About section updated successfully.');
    } catch {
      showNotification('error', 'Failed to update about section');
    } finally {
      setSaving(false);
    }
  };

  // ------------------ SAVE MISSION & VISION ------------------
  const handleSaveMissionVision = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/mission-vision', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(missionVision),
      });
      if (!res.ok) throw new Error('Failed to save');
      showNotification('success', 'Mission & Vision section updated successfully.');
    } catch {
      showNotification('error', 'Failed to update mission & vision');
    } finally {
      setSaving(false);
    }
  };

  // ------------------ DIVISION ACTIONS ------------------
  const handleSaveDivision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDivision) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/divisions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingDivision),
      });
      if (!res.ok) throw new Error('Failed to save');
      const idx = divisions.findIndex((d) => d.id === editingDivision.id);
      if (idx >= 0) {
        setDivisions(divisions.map((d) => (d.id === editingDivision.id ? editingDivision : d)));
      } else {
        setDivisions([...divisions, editingDivision]);
      }
      setIsDivisionModalOpen(false);
      setEditingDivision(null);
      showNotification('success', `Division "${editingDivision.title}" saved.`);
    } catch {
      showNotification('error', 'Failed to save division');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDivision = async (id: string, title: string) => {
    if (!confirm(`Delete division: ${title}?`)) return;
    try {
      const res = await fetch(`/api/admin/divisions?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setDivisions(divisions.filter((d) => d.id !== id));
      showNotification('success', `Division "${title}" removed.`);
    } catch {
      showNotification('error', 'Failed to delete division');
    }
  };

  // ------------------ IMPACT ACTIONS ------------------
  const handleSaveImpact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingImpact) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/impact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingImpact),
      });
      if (!res.ok) throw new Error('Failed to save');
      const idx = impacts.findIndex((i) => i.id === editingImpact.id);
      if (idx >= 0) {
        setImpacts(impacts.map((i) => (i.id === editingImpact.id ? editingImpact : i)));
      } else {
        setImpacts([...impacts, editingImpact]);
      }
      setIsImpactModalOpen(false);
      setEditingImpact(null);
      showNotification('success', `Impact pillar "${editingImpact.title}" saved.`);
    } catch {
      showNotification('error', 'Failed to save impact pillar');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteImpact = async (id: string, title: string) => {
    if (!confirm(`Delete impact pillar: ${title}?`)) return;
    try {
      const res = await fetch(`/api/admin/impact?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setImpacts(impacts.filter((i) => i.id !== id));
      showNotification('success', `Impact pillar "${title}" removed.`);
    } catch {
      showNotification('error', 'Failed to delete impact pillar');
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
        setTeam([...team, editingMember].sort((a, b) => a.order - b.order));
      } else {
        setTeam(
          team
            .map((m) => (m.id === editingMember.id ? editingMember : m))
            .sort((a, b) => a.order - b.order)
        );
      }

      setIsMemberModalOpen(false);
      setEditingMember(null);
      showNotification('success', `${editingMember.name} saved successfully.`);
    } catch {
      showNotification('error', 'Error saving team member');
    } finally {
      setSaving(false);
    }
  };

  const persistTeamOrder = async (nextOrdered: CMSTeamMember[], previousTeam: CMSTeamMember[]) => {
    const normalized = nextOrdered.map((member, idx) => ({
      ...member,
      order: idx + 1,
    }));

    setTeam(normalized);
    setReorderingTeam(true);

    try {
      const res = await fetch('/api/admin/team', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds: normalized.map((m) => m.id) }),
      });

      if (!res.ok) throw new Error('Reorder failed');
      const data = await res.json();
      if (Array.isArray(data.members)) {
        setTeam(data.members);
      }
      showNotification('success', 'Leadership team display order updated.');
    } catch {
      setTeam(previousTeam);
      showNotification('error', 'Failed to save leadership team order');
    } finally {
      setReorderingTeam(false);
    }
  };

  const handleMoveTeamMember = async (fromIndex: number, toIndex: number) => {
    if (
      reorderingTeam ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= team.length ||
      toIndex >= team.length
    ) {
      return;
    }

    const previousTeam = [...team];
    const nextTeam = [...team];
    const [moved] = nextTeam.splice(fromIndex, 1);
    nextTeam.splice(toIndex, 0, moved);

    await persistTeamOrder(nextTeam, previousTeam);
  };

  const handleTeamDragStart = (e: React.DragEvent<HTMLDivElement>, memberId: string) => {
    const target = e.target as HTMLElement | null;
    if (reorderingTeam || target?.closest('button, select, input, textarea, a')) {
      e.preventDefault();
      return;
    }
    setDraggedMemberId(memberId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', memberId);
  };

  const handleTeamDragOver = (e: React.DragEvent<HTMLDivElement>, targetMemberId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (draggedMemberId && draggedMemberId !== targetMemberId && dragOverMemberId !== targetMemberId) {
      setDragOverMemberId(targetMemberId);
    }
  };

  const handleTeamDragLeave = (e: React.DragEvent<HTMLDivElement>, targetMemberId: string) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null) && dragOverMemberId === targetMemberId) {
      setDragOverMemberId(null);
    }
  };

  const handleTeamDrop = async (e: React.DragEvent<HTMLDivElement>, targetMemberId: string) => {
    e.preventDefault();
    const sourceId = draggedMemberId || e.dataTransfer.getData('text/plain');
    setDraggedMemberId(null);
    setDragOverMemberId(null);

    if (!sourceId || sourceId === targetMemberId) return;

    const fromIndex = team.findIndex((m) => m.id === sourceId);
    const toIndex = team.findIndex((m) => m.id === targetMemberId);
    if (fromIndex === -1 || toIndex === -1) return;

    await handleMoveTeamMember(fromIndex, toIndex);
  };

  const handleTeamDragEnd = () => {
    setDraggedMemberId(null);
    setDragOverMemberId(null);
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
    } catch {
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

  if (loading || !currentUser) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 size={36} className="animate-spin text-[#FF5C00] mx-auto" />
          <p className="font-montserrat text-xs uppercase tracking-widest text-neutral-400">
            Verifying Administrator Credentials...
          </p>
        </div>
      </div>
    );
  }

  const unreadInquiriesCount = inquiries.filter((i) => i.status === 'UNREAD').length;
  const activeMembersCount = team.filter((m) => !m.isHidden).length;

  return (
    <div data-lenis-prevent className="min-h-screen bg-black text-white flex flex-col md:flex-row selection:bg-[#FF5C00] selection:text-white">
      {/* Toast Notification */}
      {statusMessage && (
        <div
          className={`fixed top-5 right-5 z-50 p-4 border flex items-center gap-3 shadow-2xl backdrop-blur-md transition-all ${
            statusMessage.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-200'
              : 'bg-red-950/90 border-red-500/60 text-red-200'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 size={18} className="text-emerald-400" />
          ) : (
            <AlertCircle size={18} className="text-[#FF5C00]" />
          )}
          <span className="text-xs font-raleway font-semibold">{statusMessage.text}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#0d0d0d] border-b md:border-b-0 md:border-r border-white/10 flex flex-col shrink-0">
        {/* Brand Banner */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full border border-white/20 p-1 bg-black flex items-center justify-center shrink-0 shadow-sm shadow-[#FF5C00]/30">
              <Image
                src="/assets/salford_logo_emblem.png"
                alt="Salford Logo"
                width={32}
                height={32}
                priority
                className="object-contain"
              />
            </div>
            <div>
              <div className="font-montserrat text-sm font-black uppercase tracking-tight text-white">
                Salford Admin
              </div>
              <div className="text-[9px] font-mono text-[#FF5C00] tracking-wider uppercase font-semibold">
                MSCS / CR / 1691 / 2026
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'overview'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 size={15} />
            <span>Overview</span>
          </button>

          <div className="pt-2 pb-1 px-3 text-[10px] font-mono uppercase text-neutral-600 font-bold tracking-widest">
            Homepage Sections
          </div>

          <button
            onClick={() => setActiveTab('about')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'about'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText size={15} />
            <span>01. About &amp; Manifesto</span>
          </button>

          <button
            onClick={() => setActiveTab('missionVision')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'missionVision'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Target size={15} />
            <span>02. Mission &amp; Vision</span>
          </button>

          <button
            onClick={() => setActiveTab('divisions')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'divisions'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Layers size={15} />
              <span>03. Divisions</span>
            </div>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">
              {divisions.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'projects'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Briefcase size={15} />
              <span>04. Projects &amp; Works</span>
            </div>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">
              {projects.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('impact')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'impact'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <HeartHandshake size={15} />
              <span>05. Social Impact</span>
            </div>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">
              {impacts.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('team')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'team'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users size={15} />
              <span>06. Leadership Team</span>
            </div>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">
              {team.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('facts')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'facts'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Sparkles size={15} />
            <span>07. Facts &amp; Counters</span>
          </button>

          <div className="pt-2 pb-1 px-3 text-[10px] font-mono uppercase text-neutral-600 font-bold tracking-widest">
            Administration
          </div>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-montserrat uppercase tracking-wider transition-colors ${
              activeTab === 'inquiries'
                ? 'bg-[#FF5C00] text-white font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Mail size={15} />
              <span>Contact Leads</span>
            </div>
            {unreadInquiriesCount > 0 && (
              <span className="text-[10px] bg-[#FF5C00] text-white px-2 py-0.5 font-bold rounded-full font-mono animate-pulse">
                {unreadInquiriesCount}
              </span>
            )}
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
            className="w-full flex items-center justify-center gap-2 py-2 text-neutral-500 hover:text-[#FF5C00] text-[11px] font-montserrat uppercase tracking-wider transition-colors"
          >
            <LogOut size={14} />
            <span>End Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main data-lenis-prevent className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl custom-drawer-scroll">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <h1 className="font-montserrat text-2xl font-black uppercase tracking-tight text-white">
              {activeTab === 'overview' && 'Cooperative Command Overview'}
              {activeTab === 'about' && '01. About & Manifesto'}
              {activeTab === 'missionVision' && '02. Mission & Vision Statement'}
              {activeTab === 'divisions' && '03. Operational Divisions'}
              {activeTab === 'projects' && '04. Architectural & Corridor Works'}
              {activeTab === 'impact' && '05. Social Impact & Workforce'}
              {activeTab === 'team' && '06. Executive Leadership Profiles'}
              {activeTab === 'facts' && '07. Core Metrics & Fact Counters'}
              {activeTab === 'inquiries' && 'Public Transmissions & Leads'}
            </h1>
            <p className="font-raleway text-neutral-400 text-xs mt-1">
              Active Administrator: <span className="text-white font-medium">{currentUser?.name || 'Salford Secretariat'}</span> ({currentUser?.email})
            </p>
          </div>

          <div className="flex items-center gap-3">
            {activeTab === 'divisions' && (
              <button
                onClick={() => {
                  setEditingDivision({
                    id: `div-${Date.now()}`,
                    title: '',
                    subtitle: 'Division Initiative',
                    description: '',
                    image: '/assets/ev_charging_hub.jpg',
                    linkText: 'Explore Infrastructure',
                    linkHref: '#works',
                    order: divisions.length + 1,
                  });
                  setIsDivisionModalOpen(true);
                }}
                className="px-4 py-2 bg-[#FF5C00] hover:bg-[#e05000] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Division</span>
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
                className="px-4 py-2 bg-[#FF5C00] hover:bg-[#e05000] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Project Spec</span>
              </button>
            )}

            {activeTab === 'impact' && (
              <button
                onClick={() => {
                  setEditingImpact({
                    id: `imp-${Date.now()}`,
                    badge: 'Social Impact',
                    title: '',
                    description: '',
                    image: '/assets/campus_clean.jpg',
                    order: impacts.length + 1,
                  });
                  setIsImpactModalOpen(true);
                }}
                className="px-4 py-2 bg-[#FF5C00] hover:bg-[#e05000] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Impact Pillar</span>
              </button>
            )}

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
                className="px-4 py-2 bg-[#FF5C00] hover:bg-[#e05000] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Board Profile</span>
              </button>
            )}

            {activeTab === 'inquiries' && inquiries.length > 0 && (
              <button
                onClick={handleExportInquiriesCSV}
                className="px-4 py-2 border border-white/20 hover:border-[#FF5C00] text-white text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download size={14} />
                <span>Export CSV</span>
              </button>
            )}
          </div>
        </div>

        {/* ================= TAB: OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-[#121212] border border-white/10 relative">
                <div className="text-neutral-500 text-[10px] font-montserrat uppercase tracking-widest font-bold">
                  Active Leadership
                </div>
                <div className="text-3xl font-montserrat font-black text-white mt-2">
                  {activeMembersCount} <span className="text-xs text-neutral-500 font-normal">/ {team.length}</span>
                </div>
                <div className="text-[11px] font-raleway text-neutral-400 mt-2">
                  Chairman, NBDO &amp; CEO listed
                </div>
                <div className="absolute top-4 right-4 text-[#FF5C00]/80">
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
                  Highway Plazas &amp; Modular Pods
                </div>
                <div className="absolute top-4 right-4 text-[#FF5C00]/80">
                  <Briefcase size={20} />
                </div>
              </div>

              <div className="p-6 bg-[#121212] border border-white/10 relative">
                <div className="text-neutral-500 text-[10px] font-montserrat uppercase tracking-widest font-bold">
                  Divisions &amp; Impact
                </div>
                <div className="text-3xl font-montserrat font-black text-white mt-2">
                  {divisions.length + impacts.length}
                </div>
                <div className="text-[11px] font-raleway text-neutral-400 mt-2">
                  {divisions.length} Divisions • {impacts.length} Impact Pillars
                </div>
                <div className="absolute top-4 right-4 text-[#FF5C00]/80">
                  <Layers size={20} />
                </div>
              </div>

              <div className="p-6 bg-[#121212] border border-white/10 relative">
                <div className="text-neutral-500 text-[10px] font-montserrat uppercase tracking-widest font-bold">
                  Contact Inquiries
                </div>
                <div className="text-3xl font-montserrat font-black text-white mt-2">
                  {inquiries.length}{' '}
                  {unreadInquiriesCount > 0 && (
                    <span className="text-xs text-[#FF5C00] font-bold">({unreadInquiriesCount} new)</span>
                  )}
                </div>
                <div className="text-[11px] font-raleway text-neutral-400 mt-2">
                  Transmissions received
                </div>
                <div className="absolute top-4 right-4 text-[#FF5C00]/80">
                  <Mail size={20} />
                </div>
              </div>
            </div>

            {/* Quick Section Shortcuts */}
            <div className="p-6 bg-[#121212] border border-white/10">
              <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white mb-4">
                Full Website Section Editor Index
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('about')}
                  className="p-4 bg-black/60 border border-white/10 hover:border-[#FF5C00] text-left transition-colors cursor-pointer"
                >
                  <div className="font-montserrat text-xs uppercase font-bold text-white flex items-center justify-between">
                    <span>01. About &amp; Manifesto</span>
                    <span className="text-[#FF5C00]">&rarr;</span>
                  </div>
                  <p className="font-raleway text-[11px] text-neutral-400 mt-1">
                    Edit central manifesto quote, authority citation, and dual flagship projects.
                  </p>
                </button>

                <button
                  onClick={() => setActiveTab('missionVision')}
                  className="p-4 bg-black/60 border border-white/10 hover:border-[#FF5C00] text-left transition-colors cursor-pointer"
                >
                  <div className="font-montserrat text-xs uppercase font-bold text-white flex items-center justify-between">
                    <span>02. Mission &amp; Vision</span>
                    <span className="text-[#FF5C00]">&rarr;</span>
                  </div>
                  <p className="font-raleway text-[11px] text-neutral-400 mt-1">
                    Manage Mission statement, 3 Mission pillars, Vision statement, and 3 Vision milestones.
                  </p>
                </button>

                <button
                  onClick={() => setActiveTab('divisions')}
                  className="p-4 bg-black/60 border border-white/10 hover:border-[#FF5C00] text-left transition-colors cursor-pointer"
                >
                  <div className="font-montserrat text-xs uppercase font-bold text-white flex items-center justify-between">
                    <span>03. Divisions</span>
                    <span className="text-[#FF5C00]">&rarr;</span>
                  </div>
                  <p className="font-raleway text-[11px] text-neutral-400 mt-1">
                    Manage Highway Supergrids, Smart Modular Homes, and NexMile Platform split blocks.
                  </p>
                </button>

                <button
                  onClick={() => setActiveTab('projects')}
                  className="p-4 bg-black/60 border border-white/10 hover:border-[#FF5C00] text-left transition-colors cursor-pointer"
                >
                  <div className="font-montserrat text-xs uppercase font-bold text-white flex items-center justify-between">
                    <span>04. Projects &amp; Works</span>
                    <span className="text-[#FF5C00]">&rarr;</span>
                  </div>
                  <p className="font-raleway text-[11px] text-neutral-400 mt-1">
                    Edit specifications, image galleries, and filter tags for all works.
                  </p>
                </button>

                <button
                  onClick={() => setActiveTab('impact')}
                  className="p-4 bg-black/60 border border-white/10 hover:border-[#FF5C00] text-left transition-colors cursor-pointer"
                >
                  <div className="font-montserrat text-xs uppercase font-bold text-white flex items-center justify-between">
                    <span>05. Social Impact</span>
                    <span className="text-[#FF5C00]">&rarr;</span>
                  </div>
                  <p className="font-raleway text-[11px] text-neutral-400 mt-1">
                    Manage 80% Women Workforce, 5,000 Green Jobs, and Zero Waste Construction pillars.
                  </p>
                </button>

                <button
                  onClick={() => setActiveTab('team')}
                  className="p-4 bg-black/60 border border-white/10 hover:border-[#FF5C00] text-left transition-colors cursor-pointer"
                >
                  <div className="font-montserrat text-xs uppercase font-bold text-white flex items-center justify-between">
                    <span>06. Leadership Team</span>
                    <span className="text-[#FF5C00]">&rarr;</span>
                  </div>
                  <p className="font-raleway text-[11px] text-neutral-400 mt-1">
                    Edit Chairman Sushanthlal, Dr. Shaji Sharma, CEO Ajayakumar, Malayalam bios &amp; portraits.
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 01: ABOUT ================= */}
        {activeTab === 'about' && (
          <form onSubmit={handleSaveAbout} className="max-w-4xl space-y-6">
            <div className="p-6 bg-[#121212] border border-white/10 space-y-4">
              <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white">
                About Section Header &amp; Manifesto
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Section Number
                  </label>
                  <input
                    type="text"
                    value={about.headingNumber}
                    onChange={(e) => setAbout({ ...about, headingNumber: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-mono"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Section Subtitle
                  </label>
                  <input
                    type="text"
                    value={about.subtitle}
                    onChange={(e) => setAbout({ ...about, subtitle: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                  Central Manifesto Quote
                </label>
                <textarea
                  rows={3}
                  value={about.quote}
                  onChange={(e) => setAbout({ ...about, quote: e.target.value })}
                  className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway leading-relaxed custom-drawer-scroll resize-y"
                />
              </div>

              <div>
                <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                  Quote Author / Citation Line
                </label>
                <input
                  type="text"
                  value={about.quoteAuthor}
                  onChange={(e) => setAbout({ ...about, quoteAuthor: e.target.value })}
                  className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-montserrat font-bold text-[#FF5C00]"
                />
              </div>
            </div>

            <div className="p-6 bg-[#121212] border border-white/10 space-y-6">
              <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white">
                Dual Flagship Undertakings Preview
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Project 1 */}
                <div className="p-4 bg-black/60 border border-white/10 space-y-3">
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-[#FF5C00]">
                    Flagship 01 Title
                  </label>
                  <input
                    type="text"
                    value={about.project1Title}
                    onChange={(e) => setAbout({ ...about, project1Title: e.target.value })}
                    className="w-full bg-[#161616] border border-white/15 px-3 py-1.5 text-white text-xs font-montserrat font-bold"
                  />
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    value={about.project1Desc}
                    onChange={(e) => setAbout({ ...about, project1Desc: e.target.value })}
                    className="w-full bg-[#161616] border border-white/15 p-2 text-white text-xs font-raleway leading-relaxed custom-drawer-scroll resize-y"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={about.project1LinkText}
                      onChange={(e) => setAbout({ ...about, project1LinkText: e.target.value })}
                      placeholder="Link Text"
                      className="bg-[#161616] border border-white/15 px-2 py-1 text-white text-[11px]"
                    />
                    <input
                      type="text"
                      value={about.project1LinkHref}
                      onChange={(e) => setAbout({ ...about, project1LinkHref: e.target.value })}
                      placeholder="Link Href (#services)"
                      className="bg-[#161616] border border-white/15 px-2 py-1 text-white text-[11px]"
                    />
                  </div>
                </div>

                {/* Project 2 */}
                <div className="p-4 bg-black/60 border border-white/10 space-y-3">
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-[#FF5C00]">
                    Flagship 02 Title
                  </label>
                  <input
                    type="text"
                    value={about.project2Title}
                    onChange={(e) => setAbout({ ...about, project2Title: e.target.value })}
                    className="w-full bg-[#161616] border border-white/15 px-3 py-1.5 text-white text-xs font-montserrat font-bold"
                  />
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    value={about.project2Desc}
                    onChange={(e) => setAbout({ ...about, project2Desc: e.target.value })}
                    className="w-full bg-[#161616] border border-white/15 p-2 text-white text-xs font-raleway leading-relaxed custom-drawer-scroll resize-y"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={about.project2LinkText}
                      onChange={(e) => setAbout({ ...about, project2LinkText: e.target.value })}
                      placeholder="Link Text"
                      className="bg-[#161616] border border-white/15 px-2 py-1 text-white text-[11px]"
                    />
                    <input
                      type="text"
                      value={about.project2LinkHref}
                      onChange={(e) => setAbout({ ...about, project2LinkHref: e.target.value })}
                      placeholder="Link Href (#services)"
                      className="bg-[#161616] border border-white/15 px-2 py-1 text-white text-[11px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#FF5C00] hover:bg-[#e05000] text-white font-montserrat font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              <span>Save About Section</span>
            </button>
          </form>
        )}

        {/* ================= TAB 02: MISSION & VISION ================= */}
        {activeTab === 'missionVision' && (
          <form onSubmit={handleSaveMissionVision} className="max-w-4xl space-y-6">
            <div className="p-6 bg-[#121212] border border-white/10 space-y-4">
              <h3 className="font-montserrat text-sm font-bold uppercase tracking-wider text-white">
                Section Subtitle &amp; Introductory Statement
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Section Number
                  </label>
                  <input
                    type="text"
                    value={missionVision.headingNumber}
                    onChange={(e) => setMissionVision({ ...missionVision, headingNumber: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-mono"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Section Subtitle
                  </label>
                  <input
                    type="text"
                    value={missionVision.subtitle}
                    onChange={(e) => setMissionVision({ ...missionVision, subtitle: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                  Intro Paragraph
                </label>
                <textarea
                  rows={2}
                  value={missionVision.intro}
                  onChange={(e) => setMissionVision({ ...missionVision, intro: e.target.value })}
                  className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs custom-drawer-scroll resize-y"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Mission Card */}
              <div className="p-6 bg-[#121212] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-[#FF5C00] font-montserrat text-xs uppercase font-bold">
                  <Target size={16} />
                  <span>Mission Card</span>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Badge Text
                  </label>
                  <input
                    type="text"
                    value={missionVision.missionBadge}
                    onChange={(e) => setMissionVision({ ...missionVision, missionBadge: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Card Title
                  </label>
                  <input
                    type="text"
                    value={missionVision.missionTitle}
                    onChange={(e) => setMissionVision({ ...missionVision, missionTitle: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Mission Statement
                  </label>
                  <textarea
                    rows={4}
                    value={missionVision.missionStatement}
                    onChange={(e) => setMissionVision({ ...missionVision, missionStatement: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-2 text-white text-xs custom-drawer-scroll resize-y"
                  />
                </div>

                {/* Mission Pillars */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <label className="block text-[10px] font-montserrat uppercase text-[#FF5C00] font-bold">
                    3 Mission Pillars
                  </label>
                  {missionVision.missionPillars.map((pillar, idx) => (
                    <div key={idx} className="p-3 bg-black/60 border border-white/10 space-y-1.5">
                      <input
                        type="text"
                        value={pillar.title}
                        onChange={(e) => {
                          const updated = [...missionVision.missionPillars];
                          updated[idx].title = e.target.value;
                          setMissionVision({ ...missionVision, missionPillars: updated });
                        }}
                        className="w-full bg-[#161616] border border-white/15 px-2 py-1 text-white text-xs font-bold"
                      />
                      <textarea
                        rows={2}
                        value={pillar.desc}
                        onChange={(e) => {
                          const updated = [...missionVision.missionPillars];
                          updated[idx].desc = e.target.value;
                          setMissionVision({ ...missionVision, missionPillars: updated });
                        }}
                        className="w-full bg-[#161616] border border-white/15 p-1.5 text-white text-[11px] custom-drawer-scroll resize-y"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Vision Card */}
              <div className="p-6 bg-[#121212] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-[#FF5C00] font-montserrat text-xs uppercase font-bold">
                  <Target size={16} />
                  <span>Vision Card</span>
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Badge Text
                  </label>
                  <input
                    type="text"
                    value={missionVision.visionBadge}
                    onChange={(e) => setMissionVision({ ...missionVision, visionBadge: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Card Title
                  </label>
                  <input
                    type="text"
                    value={missionVision.visionTitle}
                    onChange={(e) => setMissionVision({ ...missionVision, visionTitle: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-montserrat uppercase text-neutral-400 font-bold mb-1">
                    Vision Statement
                  </label>
                  <textarea
                    rows={4}
                    value={missionVision.visionStatement}
                    onChange={(e) => setMissionVision({ ...missionVision, visionStatement: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-2 text-white text-xs custom-drawer-scroll resize-y"
                  />
                </div>

                {/* Vision Milestones */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <label className="block text-[10px] font-montserrat uppercase text-[#FF5C00] font-bold">
                    3 Vision Milestones
                  </label>
                  {missionVision.visionMilestones.map((milestone, idx) => (
                    <div key={idx} className="p-3 bg-black/60 border border-white/10 space-y-1.5">
                      <input
                        type="text"
                        value={milestone.title}
                        onChange={(e) => {
                          const updated = [...missionVision.visionMilestones];
                          updated[idx].title = e.target.value;
                          setMissionVision({ ...missionVision, visionMilestones: updated });
                        }}
                        className="w-full bg-[#161616] border border-white/15 px-2 py-1 text-white text-xs font-bold"
                      />
                      <textarea
                        rows={2}
                        value={milestone.desc}
                        onChange={(e) => {
                          const updated = [...missionVision.visionMilestones];
                          updated[idx].desc = e.target.value;
                          setMissionVision({ ...missionVision, visionMilestones: updated });
                        }}
                        className="w-full bg-[#161616] border border-white/15 p-1.5 text-white text-[11px] custom-drawer-scroll resize-y"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#FF5C00] hover:bg-[#e05000] text-white font-montserrat font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              <span>Save Mission &amp; Vision</span>
            </button>
          </form>
        )}

        {/* ================= TAB 03: DIVISIONS ================= */}
        {activeTab === 'divisions' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {divisions.map((div) => (
                <div key={div.id} className="border border-white/10 bg-[#121212] flex flex-col justify-between overflow-hidden">
                  <div>
                    <div className="relative w-full h-44 bg-neutral-900 border-b border-white/10">
                      <Image src={div.image} alt={div.title} fill className="object-cover" />
                    </div>
                    <div className="p-6">
                      <div
                        className="text-[10px] font-montserrat uppercase tracking-wider text-[#FF5C00] font-bold mb-1"
                        dangerouslySetInnerHTML={{ __html: div.subtitle }}
                      />
                      <h3 className="font-montserrat text-lg font-bold text-white uppercase tracking-tight mb-2">
                        {div.title}
                      </h3>
                      <p className="font-raleway text-neutral-400 text-xs line-clamp-3 mb-4">
                        {div.description}
                      </p>
                      <div className="text-[10px] font-mono text-neutral-500">
                        Link: {div.linkText} &rarr; ({div.linkHref})
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border-t border-white/10 bg-black/40 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">Order: {div.order}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingDivision({ ...div });
                          setIsDivisionModalOpen(true);
                        }}
                        className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5C00] text-white text-[11px] font-montserrat uppercase font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit size={12} />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteDivision(div.id, div.title)}
                        className="p-1.5 text-neutral-500 hover:text-red-400 cursor-pointer"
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

        {/* ================= TAB 04: PROJECTS ================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="border border-white/10 bg-[#121212] flex flex-col justify-between overflow-hidden hover:border-[#FF5C00]/50 transition-colors"
                >
                  <div>
                    <div className="relative w-full h-44 bg-neutral-900 border-b border-white/10">
                      <Image
                        src={proj.image || '/assets/salford_smart_modular_home.jpg'}
                        alt={proj.title}
                        fill
                        className="object-cover grayscale hover:grayscale-0 transition-all"
                      />
                      <span className="absolute top-3 left-3 bg-black/80 border border-[#FF5C00]/50 px-2 py-0.5 text-[9px] uppercase font-mono text-[#FF5C00] font-bold">
                        {proj.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="font-montserrat text-base font-extrabold text-[#FF5C00] uppercase tracking-tight mb-1">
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
                        className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5C00] text-white text-[11px] font-montserrat uppercase font-bold flex items-center gap-1 transition-colors cursor-pointer"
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

        {/* ================= TAB 05: IMPACT ================= */}
        {activeTab === 'impact' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {impacts.map((imp) => (
                <div key={imp.id} className="border border-white/10 bg-[#121212] flex flex-col justify-between overflow-hidden">
                  <div>
                    <div className="relative w-full h-44 bg-neutral-900 border-b border-white/10">
                      <Image src={imp.image} alt={imp.title} fill className="object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="text-[10px] font-montserrat uppercase tracking-wider text-[#FF5C00] font-bold mb-1">
                        {imp.badge}
                      </div>
                      <h3 className="font-montserrat text-lg font-bold text-white uppercase tracking-tight mb-2">
                        {imp.title}
                      </h3>
                      <p className="font-raleway text-neutral-400 text-xs line-clamp-3 mb-4">
                        {imp.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 border-t border-white/10 bg-black/40 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">Order: {imp.order}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingImpact({ ...imp });
                          setIsImpactModalOpen(true);
                        }}
                        className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5C00] text-white text-[11px] font-montserrat uppercase font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit size={12} />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteImpact(imp.id, imp.title)}
                        className="p-1.5 text-neutral-500 hover:text-red-400 cursor-pointer"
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

        {/* ================= TAB 06: TEAM ================= */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            {/* Reorder Guidance & Status Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-[#121212] border border-white/10">
              <div className="flex items-center gap-2.5 text-xs font-raleway text-neutral-300">
                <ArrowUpDown size={14} className="text-[#FF5C00] shrink-0" />
                <span>
                  Drag and drop cards, use the arrow controls, or select a position number to reorder how leaders appear on the public website.
                </span>
              </div>
              {reorderingTeam && (
                <div className="flex items-center gap-2 text-[11px] font-montserrat uppercase tracking-wider text-[#FF5C00] font-bold shrink-0">
                  <Loader2 size={13} className="animate-spin" />
                  <span>Saving Order...</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member, index) => {
                const isDragging = draggedMemberId === member.id;
                const isDragOver = dragOverMemberId === member.id && draggedMemberId !== member.id;

                return (
                  <div
                    key={member.id}
                    draggable={!reorderingTeam}
                    onDragStart={(e) => handleTeamDragStart(e, member.id)}
                    onDragOver={(e) => handleTeamDragOver(e, member.id)}
                    onDragLeave={(e) => handleTeamDragLeave(e, member.id)}
                    onDrop={(e) => handleTeamDrop(e, member.id)}
                    onDragEnd={handleTeamDragEnd}
                    className={`border bg-[#121212] p-6 flex flex-col justify-between transition-all ${
                      isDragging
                        ? 'opacity-45 border-[#FF5C00]/60 scale-[0.99]'
                        : isDragOver
                        ? 'border-[#FF5C00] ring-1 ring-[#FF5C00]/60 bg-[#FF5C00]/5'
                        : member.isHidden
                        ? 'border-dashed border-white/20 opacity-60'
                        : 'border-white/10 hover:border-[#FF5C00]/50'
                    }`}
                  >
                    <div>
                      {/* Reorder Toolbar */}
                      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                        <div
                          className="flex items-center gap-2 cursor-grab active:cursor-grabbing select-none"
                          title="Drag card to reorder"
                        >
                          <GripVertical size={15} className="text-neutral-500 hover:text-[#FF5C00] transition-colors" />
                          <label className="sr-only" htmlFor={`team-order-${member.id}`}>
                            Display position for {member.name}
                          </label>
                          <select
                            id={`team-order-${member.id}`}
                            value={index}
                            disabled={reorderingTeam}
                            onChange={(e) => handleMoveTeamMember(index, Number(e.target.value))}
                            className="bg-black/80 border border-white/15 hover:border-[#FF5C00] focus:border-[#FF5C00] focus:outline-none px-2 py-1 text-[10px] font-mono font-bold text-white uppercase cursor-pointer disabled:opacity-40"
                            title="Jump to position"
                          >
                            {team.map((_, posIdx) => (
                              <option key={posIdx} value={posIdx} className="bg-[#121212] text-white">
                                #{String(posIdx + 1).padStart(2, '0')} / {String(team.length).padStart(2, '0')}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveTeamMember(index, index - 1)}
                            disabled={index === 0 || reorderingTeam}
                            aria-label={`Move ${member.name} earlier`}
                            title="Move earlier"
                            className="p-1.5 border border-white/10 bg-black/60 text-neutral-300 hover:border-[#FF5C00] hover:text-white transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-neutral-300 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowUp size={13} className="md:hidden" />
                            <ArrowLeft size={13} className="hidden md:block" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveTeamMember(index, index + 1)}
                            disabled={index === team.length - 1 || reorderingTeam}
                            aria-label={`Move ${member.name} later`}
                            title="Move later"
                            className="p-1.5 border border-white/10 bg-black/60 text-neutral-300 hover:border-[#FF5C00] hover:text-white transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-neutral-300 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowDown size={13} className="md:hidden" />
                            <ArrowRight size={13} className="hidden md:block" />
                          </button>
                        </div>
                      </div>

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
                            <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 font-mono bg-white/10 text-[#FF5C00] font-bold truncate">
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

                      <p className="font-raleway text-neutral-400 text-xs line-clamp-3 mb-4">
                        {member.bio}
                      </p>

                      {member.malayalamBio && (
                        <div className="text-[11px] text-neutral-500 font-sans line-clamp-2 mb-4 italic">
                          {member.malayalamBio}
                        </div>
                      )}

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
                          className="px-2.5 py-1.5 bg-white/10 hover:bg-[#FF5C00] text-white text-[11px] font-montserrat uppercase font-bold flex items-center gap-1 transition-colors cursor-pointer"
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
                );
              })}
            </div>
          </div>
        )}

        {/* ================= TAB 07: FACTS ================= */}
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
                      className="w-full bg-[#161616] border border-white/15 px-3 py-2 text-white font-montserrat font-bold text-sm focus:outline-none focus:border-[#FF5C00]"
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
                      className="w-full bg-[#161616] border border-white/15 px-3 py-2 text-white font-montserrat text-sm focus:outline-none focus:border-[#FF5C00]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleSaveFacts}
              disabled={saving}
              className="px-6 py-2.5 bg-[#FF5C00] hover:bg-[#e05000] text-white font-montserrat font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
              <span>Save Facts Changes</span>
            </button>
          </div>
        )}

        {/* ================= TAB: INQUIRIES ================= */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            {inquiries.length === 0 ? (
              <div className="bg-[#121212] border border-white/10 p-12 text-center">
                <Mail size={36} className="text-neutral-600 mx-auto mb-3" />
                <h3 className="font-montserrat text-sm uppercase font-bold text-neutral-400">
                  No Inquiries Received
                </h3>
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
                          inq.status === 'UNREAD' ? 'bg-[#FF5C00]/5' : ''
                        }`}
                        onClick={() => setSelectedInquiry(inq)}
                      >
                        <td className="p-4">
                          <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded ${
                            inq.status === 'UNREAD'
                              ? 'bg-[#FF5C00] text-white'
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

        {/* ================= MODAL: EDIT DIVISION ================= */}
        {isDivisionModalOpen && editingDivision && (
          <div data-lenis-prevent className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div data-lenis-prevent className="bg-[#121212] border border-white/20 w-full max-w-xl max-h-[90vh] overflow-y-auto custom-drawer-scroll p-6 md:p-8 relative">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <h3 className="font-montserrat text-base font-bold uppercase text-white">
                  {editingDivision.title ? `Edit: ${editingDivision.title}` : 'New Division'}
                </h3>
                <button onClick={() => setIsDivisionModalOpen(false)} className="text-neutral-400 hover:text-white text-lg font-mono">&times;</button>
              </div>

              <form onSubmit={handleSaveDivision} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Division Title *</label>
                  <input
                    type="text"
                    required
                    value={editingDivision.title}
                    onChange={(e) => setEditingDivision({ ...editingDivision, title: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-montserrat font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Subtitle / Badge</label>
                  <input
                    type="text"
                    value={editingDivision.subtitle}
                    onChange={(e) => setEditingDivision({ ...editingDivision, subtitle: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-montserrat"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Division Image</label>
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-14 bg-neutral-900 border border-white/20 shrink-0 overflow-hidden">
                      {editingDivision.image && <Image src={editingDivision.image} alt="Preview" fill className="object-cover" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={editingDivision.image}
                        onChange={(e) => setEditingDivision({ ...editingDivision, image: e.target.value })}
                        className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-mono"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-[#FF5C00] text-white text-[10px] font-montserrat uppercase font-bold cursor-pointer">
                        <Upload size={12} />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, (url) => setEditingDivision({ ...editingDivision, image: url }))}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Description</label>
                  <textarea
                    rows={4}
                    value={editingDivision.description}
                    onChange={(e) => setEditingDivision({ ...editingDivision, description: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway leading-relaxed custom-drawer-scroll resize-y"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Button Text</label>
                    <input
                      type="text"
                      value={editingDivision.linkText}
                      onChange={(e) => setEditingDivision({ ...editingDivision, linkText: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Link Target (#works)</label>
                    <input
                      type="text"
                      value={editingDivision.linkHref}
                      onChange={(e) => setEditingDivision({ ...editingDivision, linkHref: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button type="button" onClick={() => setIsDivisionModalOpen(false)} className="px-4 py-2 border border-white/20 text-xs font-montserrat uppercase">Cancel</button>
                  <button type="submit" disabled={saving} className="px-6 py-2 bg-[#FF5C00] text-white text-xs font-montserrat font-bold uppercase">Save Division</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: EDIT IMPACT ================= */}
        {isImpactModalOpen && editingImpact && (
          <div data-lenis-prevent className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div data-lenis-prevent className="bg-[#121212] border border-white/20 w-full max-w-xl max-h-[90vh] overflow-y-auto custom-drawer-scroll p-6 md:p-8 relative">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <h3 className="font-montserrat text-base font-bold uppercase text-white">
                  {editingImpact.title ? `Edit: ${editingImpact.title}` : 'New Impact Pillar'}
                </h3>
                <button onClick={() => setIsImpactModalOpen(false)} className="text-neutral-400 hover:text-white text-lg font-mono">&times;</button>
              </div>

              <form onSubmit={handleSaveImpact} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Badge Text</label>
                    <input
                      type="text"
                      value={editingImpact.badge}
                      onChange={(e) => setEditingImpact({ ...editingImpact, badge: e.target.value })}
                      placeholder="e.g. Workforce Inclusion"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Display Order</label>
                    <input
                      type="number"
                      value={editingImpact.order}
                      onChange={(e) => setEditingImpact({ ...editingImpact, order: Number(e.target.value) })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Pillar Headline *</label>
                  <input
                    type="text"
                    required
                    value={editingImpact.title}
                    onChange={(e) => setEditingImpact({ ...editingImpact, title: e.target.value })}
                    placeholder="e.g. 80% Women Engineering Workforce"
                    className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Image Photo</label>
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-14 bg-neutral-900 border border-white/20 shrink-0 overflow-hidden">
                      {editingImpact.image && <Image src={editingImpact.image} alt="Preview" fill className="object-cover" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={editingImpact.image}
                        onChange={(e) => setEditingImpact({ ...editingImpact, image: e.target.value })}
                        className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-mono"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-[#FF5C00] text-white text-[10px] font-montserrat uppercase font-bold cursor-pointer">
                        <Upload size={12} />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, (url) => setEditingImpact({ ...editingImpact, image: url }))}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Narrative Description</label>
                  <textarea
                    rows={4}
                    value={editingImpact.description}
                    onChange={(e) => setEditingImpact({ ...editingImpact, description: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs leading-relaxed custom-drawer-scroll resize-y"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button type="button" onClick={() => setIsImpactModalOpen(false)} className="px-4 py-2 border border-white/20 text-xs font-montserrat uppercase">Cancel</button>
                  <button type="submit" disabled={saving} className="px-6 py-2 bg-[#FF5C00] text-white text-xs font-montserrat font-bold uppercase">Save Pillar</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: EDIT TEAM MEMBER ================= */}
        {isMemberModalOpen && editingMember && (
          <div data-lenis-prevent className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div data-lenis-prevent className="bg-[#121212] border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-drawer-scroll p-6 md:p-8 relative">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <h3 className="font-montserrat text-base font-bold uppercase tracking-tight text-white">
                  {editingMember.name ? `Edit: ${editingMember.name}` : 'New Leadership Profile'}
                </h3>
                <button onClick={() => setIsMemberModalOpen(false)} className="text-neutral-400 hover:text-white text-lg font-mono">&times;</button>
              </div>

              <form onSubmit={handleSaveMember} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={editingMember.name}
                      onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                      placeholder="e.g. Sushanthlal Krishnan"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#FF5C00]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Designation / Role *</label>
                    <input
                      type="text"
                      required
                      value={editingMember.roleTitle}
                      onChange={(e) => setEditingMember({ ...editingMember, roleTitle: e.target.value })}
                      placeholder="e.g. Chairman"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#FF5C00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Badge Text</label>
                    <input
                      type="text"
                      value={editingMember.badge || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, badge: e.target.value })}
                      placeholder="e.g. Director & NBDO"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#FF5C00]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Display Order</label>
                    <input
                      type="number"
                      value={editingMember.order}
                      onChange={(e) => setEditingMember({ ...editingMember, order: Number(e.target.value) })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs font-raleway focus:outline-none focus:border-[#FF5C00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Portrait Photo</label>
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-16 bg-neutral-900 border border-white/20 shrink-0 overflow-hidden">
                      {editingMember.image && <Image src={editingMember.image} alt="Preview" fill className="object-cover" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={editingMember.image}
                        onChange={(e) => setEditingMember({ ...editingMember, image: e.target.value })}
                        className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-raleway"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-[#FF5C00] text-white text-[10px] font-montserrat uppercase font-bold cursor-pointer">
                        <Upload size={12} />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, (url) => setEditingMember({ ...editingMember, image: url }))}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Executive Biography (English)</label>
                  <textarea
                    rows={3}
                    value={editingMember.bio}
                    onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway custom-drawer-scroll resize-y"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Malayalam Profile (മലയാളം വിവരണം)</label>
                  <textarea
                    rows={2}
                    value={editingMember.malayalamBio || ''}
                    onChange={(e) => setEditingMember({ ...editingMember, malayalamBio: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-sans custom-drawer-scroll resize-y"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Credentials (One per line)</label>
                  <textarea
                    rows={4}
                    value={editingMember.credentials.join('\n')}
                    onChange={(e) => setEditingMember({
                      ...editingMember,
                      credentials: e.target.value.split('\n').filter((l) => l.trim().length > 0)
                    })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs font-raleway custom-drawer-scroll resize-y"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="member-hidden"
                    checked={editingMember.isHidden}
                    onChange={(e) => setEditingMember({ ...editingMember, isHidden: e.target.checked })}
                    className="accent-[#FF5C00]"
                  />
                  <label htmlFor="member-hidden" className="text-xs font-raleway text-neutral-300">
                    Hide this profile from public website
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button type="button" onClick={() => setIsMemberModalOpen(false)} className="px-4 py-2 border border-white/20 text-xs font-montserrat uppercase">Cancel</button>
                  <button type="submit" disabled={saving} className="px-6 py-2 bg-[#FF5C00] text-white text-xs font-montserrat font-bold uppercase">Save Profile</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: EDIT PROJECT ================= */}
        {isProjectModalOpen && editingProject && (
          <div data-lenis-prevent className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div data-lenis-prevent className="bg-[#121212] border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-drawer-scroll p-6 md:p-8 relative">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <h3 className="font-montserrat text-base font-bold uppercase tracking-tight text-white">
                  {editingProject.title ? `Edit: ${editingProject.title}` : 'New Project Initiative'}
                </h3>
                <button onClick={() => setIsProjectModalOpen(false)} className="text-neutral-400 hover:text-white text-lg font-mono">&times;</button>
              </div>

              <form onSubmit={handleSaveProject} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={editingProject.subtitle}
                      onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Category Tag</label>
                    <input
                      type="text"
                      value={editingProject.tag}
                      onChange={(e) => setEditingProject({ ...editingProject, tag: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Filter</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as 'all' | 'highway' | 'modular' })}
                      className="w-full bg-black/60 border border-white/15 px-3 py-2 text-white text-xs"
                    >
                      <option value="modular">Modular Homes</option>
                      <option value="highway">Highway City Corridor</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Photo</label>
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-14 bg-neutral-900 border border-white/20 shrink-0 overflow-hidden">
                      {editingProject.image && <Image src={editingProject.image} alt="Preview" fill className="object-cover" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={editingProject.image}
                        onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                        className="w-full bg-black/60 border border-white/15 px-3 py-1.5 text-white text-xs font-mono"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-[#FF5C00] text-white text-[10px] font-montserrat uppercase font-bold cursor-pointer">
                        <Upload size={12} />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, (url) => setEditingProject({ ...editingProject, image: url }))}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Narrative Description</label>
                  <textarea
                    rows={3}
                    value={editingProject.description}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs custom-drawer-scroll resize-y"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-montserrat uppercase font-bold text-neutral-300 mb-1">Technical Specs (One per line)</label>
                  <textarea
                    rows={4}
                    value={editingProject.specs.join('\n')}
                    onChange={(e) => setEditingProject({
                      ...editingProject,
                      specs: e.target.value.split('\n').filter((l) => l.trim().length > 0)
                    })}
                    className="w-full bg-black/60 border border-white/15 p-3 text-white text-xs custom-drawer-scroll resize-y"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button type="button" onClick={() => setIsProjectModalOpen(false)} className="px-4 py-2 border border-white/20 text-xs font-montserrat uppercase">Cancel</button>
                  <button type="submit" disabled={saving} className="px-6 py-2 bg-[#FF5C00] text-white text-xs font-montserrat font-bold uppercase">Save Project</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: VIEW INQUIRY ================= */}
        {selectedInquiry && (
          <div data-lenis-prevent className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div data-lenis-prevent className="bg-[#121212] border border-white/20 w-full max-w-lg max-h-[90vh] overflow-y-auto custom-drawer-scroll p-6 relative space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className={`text-[10px] font-mono px-2 py-0.5 uppercase font-bold ${
                  selectedInquiry.status === 'UNREAD' ? 'bg-[#FF5C00] text-white' : 'bg-emerald-950 text-emerald-300'
                }`}>
                  {selectedInquiry.status} Transmission
                </span>
                <button onClick={() => setSelectedInquiry(null)} className="text-neutral-400 hover:text-white text-lg font-mono">&times;</button>
              </div>

              <div>
                <div className="text-sm font-montserrat font-bold text-white uppercase">{selectedInquiry.name}</div>
                <div className="text-xs font-raleway text-neutral-400 mt-1">
                  Email: <a href={`mailto:${selectedInquiry.email}`} className="text-[#FF5C00] hover:underline">{selectedInquiry.email}</a>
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

              <div className="p-4 bg-black border border-white/10 font-raleway text-xs text-neutral-300 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto custom-drawer-scroll">
                {selectedInquiry.message}
              </div>

              <div className="flex justify-between items-center pt-2">
                <button onClick={() => handleDeleteInquiry(selectedInquiry.id)} className="text-xs text-red-400 hover:underline flex items-center gap-1">
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>

                <div className="flex gap-2">
                  {selectedInquiry.status === 'UNREAD' ? (
                    <button onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, 'READ')} className="px-4 py-1.5 bg-emerald-600 text-white text-xs font-montserrat uppercase font-bold">Mark Read</button>
                  ) : (
                    <button onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, 'UNREAD')} className="px-4 py-1.5 bg-white/10 text-white text-xs font-montserrat uppercase font-bold">Mark Unread</button>
                  )}
                  <button onClick={() => setSelectedInquiry(null)} className="px-4 py-1.5 border border-white/20 text-white text-xs font-montserrat uppercase">Close</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
