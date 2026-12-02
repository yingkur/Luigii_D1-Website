'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Download,
  RefreshCw,
  Search,
  CheckCircle2,
  Printer,
  LogOut,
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
  releaseId: string;
  status: 'unredeemed' | 'redeemed' | 'revoked';
  createdAt: string;
  redeemedAt?: string;
}

interface BatchData {
  id: string;
  editionId: string;
  releaseId: string;
  batchCode: string;
  quantity: number;
  createdAt: string;
  notes: string;
}

interface ReleaseSummary {
  id: string;
  slug: string;
  title: string;
  releaseYear: number;
  editions: Array<{ id: string; name: string; productType: string }>;
}

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'overview' | 'batches' | 'units' | 'qr_sheets'>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [units, setUnits] = useState<PhysicalUnitData[]>([]);
  const [batches, setBatches] = useState<BatchData[]>([]);
  const [releases, setReleases] = useState<ReleaseSummary[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedReleaseId, setSelectedReleaseId] = useState('rel_project_25');
  const [selectedEdition, setSelectedEdition] = useState('ed_p25_card');
  const [batchQuantity, setBatchQuantity] = useState('25');
  const [batchNotes, setBatchNotes] = useState('');
  const [generatedBatchResult, setGeneratedBatchResult] = useState<{
    batchCode: string;
    credentials: Array<{ serial: string; publicId: string; activationCode: string }>;
  } | null>(null);

  const [qrImages, setQrImages] = useState<Record<string, string>>({});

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
        if (data.releases && data.releases.length > 0) {
          setReleases(data.releases);
        }
        setIsAuthenticated(true);
        generateQRCodesForUnits(data.units.slice(0, 12));
      } else {
        setIsAuthenticated(false);
      }
    } catch {
      setIsAuthenticated(false);
    }
  };

  const handleReleaseChange = (releaseId: string) => {
    setSelectedReleaseId(releaseId);
    const rel = releases.find((r) => r.id === releaseId);
    if (rel && rel.editions.length > 0) {
      setSelectedEdition(rel.editions[0].id);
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
          releaseId: selectedReleaseId,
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
      }
    } finally {
      setLoading(false);
    }
  };

  const generateQRCodesForUnits = async (unitsList: PhysicalUnitData[]) => {
    const urls: Record<string, string> = {};
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://luigiid1.com';

    for (const u of unitsList) {
      try {
        const qrUrl = await QRCode.toDataURL(`${baseUrl}/redeem/${u.publicId}`, {
          margin: 1,
          width: 140,
          color: {
            dark: '#08080a',
            light: '#ffffff',
          },
        });
        urls[u.publicId] = qrUrl;
      } catch {
        // skip QR error
      }
    }
    setQrImages(urls);
  };

  const downloadCSV = () => {
    if (!generatedBatchResult) return;
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://luigiid1.com';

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

  const currentReleaseObj = releases.find((r) => r.id === selectedReleaseId);
  const availableEditions = currentReleaseObj?.editions || [
    { id: 'ed_p25_card', name: "Project '25 Album Card", productType: 'album_card' },
    { id: 'ed_p25_relic', name: "THE RELIC — '25 Edition", productType: 'the_relic' },
  ];

  const filteredUnits = units.filter(
    (u) =>
      u.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.publicId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0d0d10] border border-[#24242b] rounded-3xl p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <AtlasLogo size="sm" className="justify-center mb-2" />
            <h2 className="text-2xl font-display text-white">Admin Portal</h2>
            <p className="text-xs text-[#8a8a93] font-light">
              Release management &amp; physical manufacturing infrastructure
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[#a1a1aa]">
                Administrator Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 bg-[#141418] border border-[#27272e] rounded-xl text-sm font-mono text-white focus:outline-none focus:border-white"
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
              className="w-full py-3 rounded-xl text-xs font-mono tracking-widest uppercase text-[#08080a] bg-white hover:bg-[#e4e4e7] font-medium transition-colors cursor-pointer"
            >
              {loading ? 'Authenticating...' : 'Sign In to Portal'}
            </button>
          </form>

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setPassword('atlas2025')}
              className="text-[11px] font-mono text-[#71717a] hover:text-white transition-colors cursor-pointer"
            >
              (Demo Autofill: atlas2025)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] flex flex-col">
      <header className="border-b border-[#1c1c22] bg-[#0b0b0e]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AtlasLogo size="sm" />
            <span className="text-[10px] font-mono uppercase bg-white/10 text-white px-2 py-0.5 rounded border border-white/20">
              Operations Center
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-mono text-[#8a8a93] hover:text-white transition-colors"
            >
              View Public Site →
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-mono text-red-400/80 hover:text-red-400 p-2 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        <div className="flex items-center gap-6 border-b border-[#1c1c22] pb-3 text-xs font-mono uppercase tracking-widest overflow-x-auto">
          {(['overview', 'batches', 'units', 'qr_sheets'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 relative cursor-pointer whitespace-nowrap ${
                activeTab === tab ? 'text-white font-semibold' : 'text-[#71717a] hover:text-[#d4d4d8]'
              }`}
            >
              {tab === 'overview' && 'Dashboard Overview'}
              {tab === 'batches' && 'Manufacturing & Batches'}
              {tab === 'units' && 'Physical Unit Registry'}
              {tab === 'qr_sheets' && 'Printable QR Labels'}
              {activeTab === tab && <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-white" />}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && stats && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-[#0d0d10] border border-[#222229] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8a93]">
                  Released Worlds
                </span>
                <p className="text-3xl font-display text-white">{stats.totalReleases}</p>
                <span className="text-[10px] font-mono text-[#a1a1aa]">Project &apos;25 · D1</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#0d0d10] border border-[#222229] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8a93]">
                  Manufactured Units
                </span>
                <p className="text-3xl font-display text-white">{stats.totalManufactured}</p>
                <span className="text-[10px] font-mono text-[#a1a1aa]">Physical stock</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#0d0d10] border border-[#222229] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8a93]">
                  Activated Units
                </span>
                <p className="text-3xl font-display text-emerald-400">{stats.totalRedeemed}</p>
                <span className="text-[10px] font-mono text-emerald-400/80">Claimed by fans</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#0d0d10] border border-[#222229] space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8a8a93]">
                  Activation Rate
                </span>
                <p className="text-3xl font-display text-white">{stats.redemptionRate}%</p>
                <span className="text-[10px] font-mono text-[#a1a1aa]">Conversion rate</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 p-6 rounded-3xl bg-[#0d0d10] border border-[#222229] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-display text-white">Recent Physical Redemptions</h3>
                  <button
                    onClick={fetchDashboardData}
                    className="p-1.5 hover:text-white text-[#71717a] transition-colors cursor-pointer"
                    title="Refresh data"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                <div className="divide-y divide-[#1c1c22] text-xs font-mono">
                  {units
                    .filter((u) => u.status === 'redeemed')
                    .slice(0, 6)
                    .map((unit) => (
                      <div key={unit.id} className="py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <div>
                            <span className="text-white font-bold">{unit.serialNumber}</span>
                            <span className="text-[#71717a] ml-2">({unit.publicId})</span>
                          </div>
                        </div>
                        <span className="text-[#8a8a93]">
                          {unit.redeemedAt ? new Date(unit.redeemedAt).toLocaleDateString() : 'Just now'}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              <div className="lg:col-span-4 p-6 rounded-3xl bg-[#0d0d10] border border-[#24242b] space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1aa]">
                  Production
                </span>
                <h4 className="text-lg font-display text-white">Manufacturing Runs</h4>
                <p className="text-xs text-[#8a8a93] font-light leading-relaxed">
                  Mint new batches of serialized QR codes &amp; activation hashes for either Project &apos;25 or D1.
                </p>
                <button
                  onClick={() => setActiveTab('batches')}
                  className="w-full py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider bg-white text-[#08080a] font-medium hover:bg-[#e4e4e7] transition-colors cursor-pointer"
                >
                  Create Production Batch →
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'batches' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 p-6 rounded-3xl bg-[#0d0d10] border border-[#222229] space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-display text-white">Create Production Batch</h3>
                <p className="text-xs text-[#8a8a93] font-light">
                  Generate physical units bound to a specific album world.
                </p>
              </div>

              <form onSubmit={handleCreateBatch} className="space-y-4 text-xs font-mono">
                <div className="space-y-1.5">
                  <label className="text-[#a1a1aa] uppercase">Album World</label>
                  <select
                    value={selectedReleaseId}
                    onChange={(e) => handleReleaseChange(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white"
                  >
                    {releases.length > 0 ? (
                      releases.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title} ({r.releaseYear})
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="rel_project_25">Project &apos;25 (2026)</option>
                        <option value="rel_d1_2024">D1 (2024)</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#a1a1aa] uppercase">Edition / Product Type</label>
                  <select
                    value={selectedEdition}
                    onChange={(e) => setSelectedEdition(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white"
                  >
                    {availableEditions.map((ed) => (
                      <option key={ed.id} value={ed.id}>
                        {ed.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#a1a1aa] uppercase">Quantity of Units</label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={batchQuantity}
                    onChange={(e) => setBatchQuantity(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#a1a1aa] uppercase">Manufacturing Notes</label>
                  <input
                    type="text"
                    value={batchNotes}
                    onChange={(e) => setBatchNotes(e.target.value)}
                    placeholder="e.g. Monochrome batch #2"
                    className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl uppercase tracking-widest text-[#08080a] bg-white hover:bg-[#e4e4e7] font-medium transition-colors cursor-pointer"
                >
                  {loading ? 'Generating...' : 'Manufacture Batch & Keys'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {generatedBatchResult ? (
                <div className="p-6 rounded-3xl bg-[#0d0d10] border border-[#32323b] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1aa]">
                        Batch Ready
                      </span>
                      <h4 className="text-lg font-display text-white">
                        {generatedBatchResult.batchCode}
                      </h4>
                    </div>

                    <button
                      onClick={downloadCSV}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#08080a] rounded-xl text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#e4e4e7] transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#8a8a93] font-light">
                    Activation codes are shown once for print production. Only HMAC-SHA256 hashes remain stored server-side.
                  </p>

                  <div className="max-h-64 overflow-y-auto divide-y divide-[#1c1c22] border border-[#24242b] rounded-xl bg-[#08080a] p-3 text-xs font-mono">
                    {generatedBatchResult.credentials.map((c, i) => (
                      <div key={i} className="py-2 flex items-center justify-between">
                        <span className="text-white font-bold">{c.serial}</span>
                        <span className="text-[#d4d4d8]">{c.activationCode}</span>
                        <span className="text-[#71717a] text-[10px]">{c.publicId}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-3xl bg-[#0d0d10] border border-[#1e1e24] space-y-4">
                  <h4 className="text-sm font-display text-white">Existing Production Batches</h4>
                  <div className="divide-y divide-[#1c1c22] text-xs font-mono">
                    {batches.map((b) => (
                      <div key={b.id} className="py-3 flex items-center justify-between">
                        <div>
                          <p className="text-white font-bold">{b.batchCode}</p>
                          <p className="text-[10px] text-[#71717a]">{b.notes || 'Standard manufacturing run'}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#d4d4d8]">{b.quantity} Units</p>
                          <p className="text-[10px] text-[#71717a]">{new Date(b.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'units' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search serial or public ID..."
                  className="w-full px-4 py-2 pl-9 bg-[#121216] border border-[#24242b] rounded-xl text-xs font-mono text-white focus:outline-none focus:border-white"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#71717a]" />
              </div>

              <span className="text-xs font-mono text-[#71717a]">
                Showing {filteredUnits.length} of {units.length} total units
              </span>
            </div>

            <div className="overflow-x-auto border border-[#222229] rounded-2xl bg-[#0d0d10]">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#141418] text-[#71717a] uppercase border-b border-[#222229]">
                  <tr>
                    <th className="px-6 py-3">Serial</th>
                    <th className="px-6 py-3">Public QR ID</th>
                    <th className="px-6 py-3">Edition</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Created</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1a20]">
                  {filteredUnits.map((unit) => (
                    <tr key={unit.id} className="hover:bg-white/[0.02]">
                      <td className="px-6 py-3.5 text-white font-bold">{unit.serialNumber}</td>
                      <td className="px-6 py-3.5 text-[#d4d4d8]">{unit.publicId}</td>
                      <td className="px-6 py-3.5 text-[#9ca3af]">
                        {unit.editionId.replace('ed_', '').toUpperCase()}
                      </td>
                      <td className="px-6 py-3.5">
                        {unit.status === 'redeemed' ? (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                            Redeemed
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-white border border-white/25">
                            Unredeemed
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-[#71717a]">
                        {new Date(unit.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <Link
                          href={`/redeem/${unit.publicId}`}
                          target="_blank"
                          className="text-white hover:underline"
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

        {activeTab === 'qr_sheets' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-[#121216] p-4 rounded-2xl border border-[#24242b]">
              <div>
                <h4 className="text-sm font-display text-white">Physical Print Sheet</h4>
                <p className="text-xs text-[#8a8a93] font-light">
                  Printable high-contrast QR labels with serial numbers for album packaging.
                </p>
              </div>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#08080a] rounded-xl text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#e4e4e7] transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Labels</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 print:grid-cols-3 print:gap-2">
              {units.slice(0, 8).map((unit) => (
                <div
                  key={unit.id}
                  className="p-5 rounded-2xl bg-white text-black border border-neutral-300 flex flex-col items-center justify-between text-center space-y-3 print:border-black print:rounded-none"
                >
                  <div className="w-full flex items-center justify-between text-[10px] font-mono font-bold tracking-widest border-b border-neutral-200 pb-1">
                    <span>LUIGII_D1</span>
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
                      Scan to Enter World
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
