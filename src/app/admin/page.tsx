'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Boxes,
  QrCode,
  Download,
  Plus,
  RefreshCw,
  Search,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight,
  Printer,
  FileSpreadsheet,
  AlertCircle,
  LogOut,
  Mail
} from 'lucide-react';
import { AtlasLogo } from '@/components/AtlasLogo';
import QRCode from 'qrcode';

interface AdminStats {
  totalReleases: number;
  totalManufactured: number;
  totalRedeemed: number;
  totalUnredeemed: number;
  redemptionRate: number;
}

interface PhysicalUnitData {
  id: string;
  publicId: string;
  serialNumber: string;
  editionId: string;
  status: 'unredeemed' | 'redeemed' | 'revoked';
  createdAt: string;
  redeemedAt?: string;
}

interface BatchData {
  id: string;
  editionId: string;
  batchCode: string;
  quantity: number;
  createdAt: string;
  notes: string;
}

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Dashboard Data
  const [activeTab, setActiveTab] = useState<'overview' | 'batches' | 'units' | 'qr_sheets' | 'bookings'>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [units, setUnits] = useState<PhysicalUnitData[]>([]);
  const [batches, setBatches] = useState<BatchData[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Batch Generation Form
  const [selectedEdition, setSelectedEdition] = useState('ed_card');
  const [batchQuantity, setBatchQuantity] = useState('25');
  const [batchNotes, setBatchNotes] = useState('');
  const [generatedBatchResult, setGeneratedBatchResult] = useState<{
    batchCode: string;
    credentials: Array<{ serial: string; publicId: string; activationCode: string }>;
  } | null>(null);

  // QR Code preview cache
  const [qrImages, setQrImages] = useState<Record<string, string>>({});

  // Check login on load
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch('/api/admin/batch');
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
        setUnits(data.units);
        setBatches(data.batches);
        setIsAuthenticated(true);
        generateQRCodesForUnits(data.units.slice(0, 12));
      } else {
        setIsAuthenticated(false);
      }
    } catch {
      setIsAuthenticated(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || 'Authentication failed');
        setLoading(false);
        return;
      }

      setIsAuthenticated(true);
      fetchDashboardData();
    } catch {
      setAuthError('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setIsAuthenticated(false);
  };

  const handleCreateBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/admin/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          editionId: selectedEdition,
          releaseId: 'rel_threshold_2025',
          quantity: parseInt(batchQuantity, 10),
          notes: batchNotes,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setGeneratedBatchResult({
          batchCode: data.batch.batchCode,
          credentials: data.generatedCredentials,
        });
        fetchDashboardData();
      } else {
        alert(data.error || 'Failed to create batch');
      }
    } catch {
      alert('Error creating batch');
    } finally {
      setLoading(false);
    }
  };

  const generateQRCodesForUnits = async (unitsList: PhysicalUnitData[]) => {
    const urls: Record<string, string> = {};
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://theatlas-music.com';

    for (const u of unitsList) {
      try {
        const qrUrl = await QRCode.toDataURL(`${baseUrl}/redeem/${u.publicId}`, {
          margin: 1,
          width: 140,
          color: {
            dark: '#070707',
            light: '#ffffff',
          },
        });
        urls[u.publicId] = qrUrl;
      } catch {
        // Skip QR error
      }
    }
    setQrImages(urls);
  };

  const downloadCSV = () => {
    if (!generatedBatchResult) return;
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://theatlas-music.com';

    let csv = 'Serial Number,Public ID,Concealed Activation Secret,QR Destination URL\n';
    generatedBatchResult.credentials.forEach((c) => {
      csv += `"${c.serial}","${c.publicId}","${c.activationCode}","${baseUrl}/redeem/${c.publicId}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `manufacturing_batch_${generatedBatchResult.batchCode}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredUnits = units.filter(
    (u) =>
      u.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.publicId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 1. LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#070707] text-[#f5f0e8] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0e0e11] border border-[#2b251e] rounded-3xl p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <AtlasLogo size="sm" className="justify-center mb-2" />
            <h2 className="text-2xl font-serif text-[#f5f0e8]">Admin Portal</h2>
            <p className="text-xs text-[#8a8376] font-light">
              Protected release management & manufacturing infrastructure
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[#9c9588]">
                Administrator Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 bg-[#141416] border border-[#26211a] rounded-xl text-sm font-mono text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 text-xs text-red-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-xs font-mono tracking-widest uppercase text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-colors cursor-pointer"
            >
              {loading ? 'Authenticating...' : 'Sign In to Portal'}
            </button>
          </form>

          {/* Demo helper */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => {
                setPassword('atlas2025');
              }}
              className="text-[11px] font-mono text-[#736c61] hover:text-[#c8a97e] transition-colors cursor-pointer"
            >
              (Demo Autofill: atlas2025)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED DASHBOARD
  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f0e8] flex flex-col">
      {/* Admin Header */}
      <header className="border-b border-[#1c1915] bg-[#0c0c0e]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AtlasLogo size="sm" />
            <span className="text-[10px] font-mono uppercase bg-[#c8a97e]/15 text-[#c8a97e] px-2 py-0.5 rounded border border-[#c8a97e]/30">
              Operations Center
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-mono text-[#8a8376] hover:text-[#f5f0e8] transition-colors"
            >
              View Public Site →
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-mono text-red-400/80 hover:text-red-400 p-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-6 border-b border-[#1c1915] pb-3 text-xs font-mono uppercase tracking-widest overflow-x-auto">
          {(['overview', 'batches', 'units', 'qr_sheets'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 relative cursor-pointer whitespace-nowrap ${
                activeTab === tab ? 'text-[#c8a97e] font-semibold' : 'text-[#7e7769] hover:text-[#d8d2c6]'
              }`}
            >
              {tab === 'overview' && 'Dashboard Overview'}
              {tab === 'batches' && 'Manufacturing & Batches'}
              {tab === 'units' && 'Physical Unit Registry'}
              {tab === 'qr_sheets' && 'Printable QR Labels'}
              {activeTab === tab && (
                <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#c8a97e]" />
              )}
            </button>
          ))}
        </div>

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && stats && (
          <div className="space-y-8">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-[#0e0e11] border border-[#221e18] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8376]">
                  Manufactured Units
                </span>
                <p className="text-3xl font-serif text-[#f5f0e8]">{stats.totalManufactured}</p>
                <span className="text-[10px] font-mono text-[#c8a97e]">Physical inventory</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#0e0e11] border border-[#221e18] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8376]">
                  Activated Units
                </span>
                <p className="text-3xl font-serif text-emerald-400">{stats.totalRedeemed}</p>
                <span className="text-[10px] font-mono text-emerald-400/80">Claimed by fans</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#0e0e11] border border-[#221e18] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8376]">
                  Unredeemed Stock
                </span>
                <p className="text-3xl font-serif text-[#dfc299]">{stats.totalUnredeemed}</p>
                <span className="text-[10px] font-mono text-[#8a8376]">Awaiting scratch claim</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#0e0e11] border border-[#221e18] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8376]">
                  Activation Rate
                </span>
                <p className="text-3xl font-serif text-[#f5f0e8]">{stats.redemptionRate}%</p>
                <span className="text-[10px] font-mono text-[#c8a97e]">Conversion velocity</span>
              </div>
            </div>

            {/* Quick Actions & Recent Redemptions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Recent Redemptions List */}
              <div className="lg:col-span-8 p-6 rounded-3xl bg-[#0d0c0e] border border-[#221e18] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-serif text-[#f5f0e8]">Recent Physical Redemptions</h3>
                  <button
                    onClick={fetchDashboardData}
                    className="p-1.5 hover:text-[#c8a97e] text-[#736c61] transition-colors"
                    title="Refresh data"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                <div className="divide-y divide-[#1e1a15] text-xs font-mono">
                  {units
                    .filter((u) => u.status === 'redeemed')
                    .slice(0, 6)
                    .map((unit) => (
                      <div key={unit.id} className="py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <div>
                            <span className="text-[#f5f0e8] font-bold">{unit.serialNumber}</span>
                            <span className="text-[#736c61] ml-2">({unit.publicId})</span>
                          </div>
                        </div>
                        <span className="text-[#8a8376]">
                          {unit.redeemedAt
                            ? new Date(unit.redeemedAt).toLocaleDateString()
                            : 'Just now'}
                        </span>
                      </div>
                    ))}
                  {units.filter((u) => u.status === 'redeemed').length === 0 && (
                    <p className="py-4 text-[#736c61] text-center">No redemptions recorded yet.</p>
                  )}
                </div>
              </div>

              {/* Quick Batch Creator Callout */}
              <div className="lg:col-span-4 p-6 rounded-3xl bg-[#111013] border border-[#2e261c] space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c8a97e]">
                  Quick Production
                </span>
                <h4 className="text-lg font-serif text-[#f5f0e8]">Manufacturing Runs</h4>
                <p className="text-xs text-[#8a8376] font-light leading-relaxed">
                  Generate batches of unique serial numbers and independent activation credentials with printable QR codes.
                </p>
                <button
                  onClick={() => setActiveTab('batches')}
                  className="w-full py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider bg-[#c8a97e] text-[#0a0a0a] font-medium hover:bg-[#dfc299] transition-colors"
                >
                  Create Production Batch →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. MANUFACTURING & BATCHES TAB */}
        {activeTab === 'batches' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Batch Form (Left) */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-[#0d0c0e] border border-[#241f19] space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-serif text-[#f5f0e8]">Create Production Batch</h3>
                <p className="text-xs text-[#8a8376] font-light">
                  Generate serialized physical copies with independent cryptographic activation hashes.
                </p>
              </div>

              <form onSubmit={handleCreateBatch} className="space-y-4 text-xs font-mono">
                <div className="space-y-1.5">
                  <label className="text-[#9c9588] uppercase">Edition / Product Type</label>
                  <select
                    value={selectedEdition}
                    onChange={(e) => setSelectedEdition(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                  >
                    <option value="ed_card">The Album Card (Gateway)</option>
                    <option value="ed_relic">THE RELIC (USB-C Flagship)</option>
                    <option value="ed_cd">Deluxe CD Edition</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#9c9588] uppercase">Quantity of Units</label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={batchQuantity}
                    onChange={(e) => setBatchQuantity(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#9c9588] uppercase">Manufacturing Notes</label>
                  <input
                    type="text"
                    value={batchNotes}
                    onChange={(e) => setBatchNotes(e.target.value)}
                    placeholder="e.g. Zurich Optical Lab run #2"
                    className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl uppercase tracking-widest text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-colors"
                >
                  {loading ? 'Generating...' : 'Manufacture Batch & Keys'}
                </button>
              </form>
            </div>

            {/* Generated Batch Result & CSV Export (Right) */}
            <div className="lg:col-span-7 space-y-6">
              {generatedBatchResult ? (
                <div className="p-6 rounded-3xl bg-[#0e0e11] border border-[#3d3222] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#c8a97e]">
                        Batch Ready
                      </span>
                      <h4 className="text-lg font-serif text-[#f5f0e8]">
                        {generatedBatchResult.batchCode}
                      </h4>
                    </div>

                    <button
                      onClick={downloadCSV}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#c8a97e] text-[#0a0a0a] rounded-xl text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#dfc299] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#9c9588] font-light">
                    ⚠️ Activation secrets are displayed below and in the downloaded CSV. Following direct-to-fan security standards, only cryptographic hashes are stored in the database.
                  </p>

                  <div className="max-h-64 overflow-y-auto divide-y divide-[#1f1b16] border border-[#262119] rounded-xl bg-[#080809] p-3 text-xs font-mono">
                    {generatedBatchResult.credentials.map((c, i) => (
                      <div key={i} className="py-2 flex items-center justify-between">
                        <span className="text-[#f5f0e8] font-bold">{c.serial}</span>
                        <span className="text-[#c8a97e]">{c.activationCode}</span>
                        <span className="text-[#686255] text-[10px]">{c.publicId}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-3xl bg-[#0d0c0e] border border-[#1e1b16] space-y-4">
                  <h4 className="text-sm font-serif text-[#f5f0e8]">Existing Production Batches</h4>
                  <div className="divide-y divide-[#1f1a14] text-xs font-mono">
                    {batches.map((b) => (
                      <div key={b.id} className="py-3 flex items-center justify-between">
                        <div>
                          <p className="text-[#f5f0e8] font-bold">{b.batchCode}</p>
                          <p className="text-[10px] text-[#787163]">{b.notes || 'Standard manufacturing run'}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#c8a97e]">{b.quantity} Units</p>
                          <p className="text-[10px] text-[#787163]">{new Date(b.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

        {/* 3. PHYSICAL UNIT REGISTRY TAB */}
        {activeTab === 'units' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search serial or public ID..."
                  className="w-full px-4 py-2 pl-9 bg-[#121113] border border-[#241f19] rounded-xl text-xs font-mono text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6b6456]" />
              </div>

              <span className="text-xs font-mono text-[#787163]">
                Showing {filteredUnits.length} of {units.length} total units
              </span>
            </div>

            <div className="overflow-x-auto border border-[#221e18] rounded-2xl bg-[#0c0c0e]">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#141416] text-[#787163] uppercase border-b border-[#221e18]">
                  <tr>
                    <th className="px-6 py-3">Serial</th>
                    <th className="px-6 py-3">Public QR ID</th>
                    <th className="px-6 py-3">Edition</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Created</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1714]">
                  {filteredUnits.map((unit) => (
                    <tr key={unit.id} className="hover:bg-white/[0.02]">
                      <td className="px-6 py-3.5 text-[#f5f0e8] font-bold">{unit.serialNumber}</td>
                      <td className="px-6 py-3.5 text-[#dfc299]">{unit.publicId}</td>
                      <td className="px-6 py-3.5 text-[#9c9588] capitalize">
                        {unit.editionId.replace('ed_', '')}
                      </td>
                      <td className="px-6 py-3.5">
                        {unit.status === 'redeemed' ? (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                            Redeemed
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-[#c8a97e]/10 text-[#c8a97e] border border-[#c8a97e]/30">
                            Unredeemed
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-[#736c61]">
                        {new Date(unit.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <Link
                          href={`/redeem/${unit.publicId}`}
                          target="_blank"
                          className="text-[#c8a97e] hover:underline"
                        >
                          Test QR →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. PRINTABLE QR LABELS SHEET TAB */}
        {activeTab === 'qr_sheets' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-[#121113] p-4 rounded-2xl border border-[#241f19]">
              <div>
                <h4 className="text-sm font-serif text-[#f5f0e8]">Physical Print Sheet</h4>
                <p className="text-xs text-[#8a8376] font-light">
                  Printable labels featuring high-contrast QR codes and serial badges for album packaging.
                </p>
              </div>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#f5f0e8] text-[#0a0a0a] rounded-xl text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#c8a97e] transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Labels</span>
              </button>
            </div>

            {/* Grid of Printable Labels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 print:grid-cols-3 print:gap-2">
              {units.slice(0, 8).map((unit) => (
                <div
                  key={unit.id}
                  className="p-5 rounded-2xl bg-white text-black border border-neutral-300 flex flex-col items-center justify-between text-center space-y-3 print:border-black print:rounded-none"
                >
                  <div className="w-full flex items-center justify-between text-[10px] font-mono font-bold tracking-widest border-b border-neutral-200 pb-1">
                    <span>THE ATLAS</span>
                    <span>{unit.serialNumber}</span>
                  </div>

                  {qrImages[unit.publicId] ? (
                    <img
                      src={qrImages[unit.publicId]}
                      alt={`QR Code for ${unit.serialNumber}`}
                      className="w-28 h-28 object-contain"
                    />
                  ) : (
                    <div className="w-28 h-28 bg-neutral-100 flex items-center justify-center text-[10px] font-mono">
                      Generating QR...
                    </div>
                  )}

                  <div className="w-full text-center space-y-0.5">
                    <p className="text-[10px] font-mono uppercase tracking-wider font-semibold">
                      Scan to Enter Album
                    </p>
                    <p className="text-[8px] font-mono text-neutral-500 truncate max-w-[140px] mx-auto">
                      {unit.publicId}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
