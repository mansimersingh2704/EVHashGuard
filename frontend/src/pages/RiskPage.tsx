import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { CheckCircle2, XCircle, Compass } from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from 'recharts';

export const RiskPage: React.FC = () => {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRisk = async () => {
      try {
        setLoading(true);
        const report = await api.getRiskAnalysis();
        setData(report);
      } catch {
        setError('Failed to fetch risk analysis.');
      } finally {
        setLoading(false);
      }
    };
    fetchRisk();
  }, []);

  if (loading) return <LoadingSpinner label="Compiling qualitative risk evaluation..." />;

  if (error || !data) {
    return (
      <div className="p-8 text-center bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl">
        <p className="text-rose-700 dark:text-rose-400 font-medium">{error || 'No risk data available'}</p>
      </div>
    );
  }

  const radarData = [
    { property: 'Collision Resistance', MD5: 1, 'SHA-1': 2, 'SHA-256': 5, 'SHA3-256': 5, 'HMAC-SHA3': 5 },
    { property: 'Preimage Resistance', MD5: 3, 'SHA-1': 4, 'SHA-256': 5, 'SHA3-256': 5, 'HMAC-SHA3': 5 },
    { property: 'Authentication Capability', MD5: 1, 'SHA-1': 1, 'SHA-256': 1, 'SHA3-256': 1, 'HMAC-SHA3': 5 },
    { property: 'Length-Extension Immunity', MD5: 1, 'SHA-1': 1, 'SHA-256': 1, 'SHA3-256': 5, 'HMAC-SHA3': 5 },
    { property: 'NIST Compliance', MD5: 1, 'SHA-1': 2, 'SHA-256': 5, 'SHA3-256': 5, 'HMAC-SHA3': 5 },
    { property: 'EVSE Hardware Suitability', MD5: 1, 'SHA-1': 2, 'SHA-256': 5, 'SHA3-256': 5, 'HMAC-SHA3': 5 },
  ];

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="Cryptographic Risk & Compliance Evaluation Matrix"
        description="Comparative assessment of hash and MAC algorithms in EV charging deployments based on NIST SP 800-131A and FIPS 202 standards."
        formula="NIST SP 800-131A Rev. 2 Transition Guidelines"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Radar Chart & Key Takeaways Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar Chart */}
          <Card
            title="Security Profile Radar"
            description="Comparative security bounds across 6 dimensions (Scale: 1 = Broken, 5 = Maximum assurance)"
            highlight="amber"
          >
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} outerRadius="75%">
                  <PolarGrid stroke="#cbd5e1" className="dark:stroke-slate-800" />
                  <PolarAngleAxis
                    dataKey="property"
                    tick={{ fill: '#64748b', fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 5]}
                    tick={{ fill: '#94a3b8', fontSize: 10 }}
                  />
                  <Radar name="MD5" dataKey="MD5" stroke="#ef4444" fill="#ef4444" fillOpacity={0.15} />
                  <Radar name="SHA-256" dataKey="SHA-256" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                  <Radar name="SHA3-256" dataKey="SHA3-256" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.15} />
                  <Radar name="HMAC-SHA3" dataKey="HMAC-SHA3" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.25} />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#101124',
                      borderColor: '#2e326b',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#f8fafc',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Executive Synthesis & Roadmap */}
          <Card
            title="Executive Synthesis & Roadmap"
            description="High-level migration plan for legacy EVSE infrastructure."
            action={<Compass className="w-4 h-4 text-amber-500" />}
          >
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {data.executive_summary}
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                  Phased Migration Roadmap:
                </span>
                {data.migration_roadmap.map((phase: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-midnight-950/40 flex items-start gap-3 text-xs"
                  >
                    <div className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-0.5">
                        <span className="font-bold text-slate-900 dark:text-slate-100">{phase.phase}</span>
                        <span className="text-[11px] font-mono text-amber-500 dark:text-amber-400 font-semibold">{phase.timeline}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">{phase.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Comprehensive Risk Matrix Table */}
        <Card
          title="Comparative Risk Matrix"
          description="Detailed algorithm breakdown by cryptographic construction, attack vulnerability, and standard compliance."
        >
          <div className="overflow-x-auto -mx-5 -mb-5">
            <table className="w-full text-left text-sm">
              <thead className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
                <tr>
                  <th className="py-2.5 px-4">Algorithm</th>
                  <th className="py-2.5 px-4">Family & Construction</th>
                  <th className="py-2.5 px-4">Collision Resistance</th>
                  <th className="py-2.5 px-4">Preimage Resistance</th>
                  <th className="py-2.5 px-4">NIST Guidance</th>
                  <th className="py-2.5 px-4">Overall Risk</th>
                  <th className="py-2.5 px-4 text-right">EVSE Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {data.evaluations.map((algo: any) => (
                  <tr key={algo.algorithm} className="hover:bg-slate-50/50 dark:hover:bg-midnight-900/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">
                      {algo.algorithm}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400">
                      {algo.family}
                    </td>
                    <td className="py-3 px-4 text-xs font-bold">
                      <span
                        className={
                          algo.collision_resistance === 'BROKEN'
                            ? 'text-rose-600 dark:text-rose-400'
                            : algo.collision_resistance === 'RECOMMENDED' ||
                              algo.collision_resistance === 'EXCELLENT'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-500 dark:text-amber-400'
                        }
                      >
                        {algo.collision_resistance}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400">
                      {algo.preimage_resistance}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400 max-w-xs truncate">
                      {algo.nist_status}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={algo.overall_risk} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      {algo.suitable_for_ev_firmware ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approved
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                          <XCircle className="w-3.5 h-3.5" />
                          Disallowed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
