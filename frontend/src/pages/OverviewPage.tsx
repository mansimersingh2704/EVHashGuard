import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { AlertBanner } from '../components/AlertBanner';
import { Button } from '../components/Button';
import {
  ShieldCheck,
  Radio,
  Bug,
  Layers,
  RotateCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';

const DEFAULT_STATS = {
  total_messages_processed: 102,
  successful_verifications: 90,
  failed_verifications: 12,
  tampering_and_attacks_detected: 52,
  total_attacks_simulated: 52,
  total_migrations: 34,
  total_audit_events: 218,
  active_charging_stations: 5,
  algorithm_usage: {
    'HMAC-SHA3-256': 45,
    'SHA3-256': 30,
    'MD5 (Legacy)': 15,
    'SHA-256': 12,
  },
  security_posture: 'ACTIVE_WRAPPER_ENFORCED',
  recent_security_events: [
    {
      id: 1,
      event_type: 'ATTACK_SIMULATION',
      station_id: 'CS-NORDIC-01',
      algorithm: 'HMAC-SHA3-256',
      status: 'DETECTED',
      details: 'Attack: In-Flight Meter Reading Manipulation | Result: Blocked',
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      event_type: 'MIGRATION_VERIFICATION',
      station_id: 'CS-NORDIC-02',
      algorithm: 'SHA3-256',
      status: 'PASS',
      details: 'Mode=sha3_256, Result=PASS: Envelope verified successfully',
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      event_type: 'ATTACK_SIMULATION',
      station_id: 'CS-HIGHWAY-04',
      algorithm: 'MD5',
      status: 'FAIL',
      details: 'Attack: Legacy MD5 Collision Verification Bypass | MD5 identical',
      created_at: new Date().toISOString(),
    },
    {
      id: 4,
      event_type: 'SYSTEM_INITIALIZATION',
      station_id: 'CSMS-CORE',
      algorithm: 'SHA3-256 / HMAC-SHA3-256',
      status: 'READY',
      details: 'EVHashGuard Core v2.1.0 initialized with persistent replay ledger.',
      created_at: new Date().toISOString(),
    },
  ],
};

export const OverviewPage: React.FC = () => {
  const [stats, setStats] = useState<any>(DEFAULT_STATS);
  const [loading, setLoading] = useState<boolean>(false);
  const [isDemo, setIsDemo] = useState<boolean>(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const data = await api.getDashboardStats();
      if (data && typeof data === 'object' && data.total_messages_processed !== undefined) {
        setStats(data);
        setIsDemo(false);
      } else {
        setIsDemo(true);
      }
    } catch {
      setIsDemo(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const algoData = Object.entries(stats?.algorithm_usage || {}).map(([key, val]) => ({
    name: key,
    count: val,
  }));

  // High contrast palette
  const BAR_COLORS = ['#f59e0b', '#0f172a', '#0284c7', '#059669', '#d97706', '#64748b'];

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="Deterministic Security & Migration Studio"
        description="Real-time telemetry, cryptographic verification status, and threat defense monitoring across simulated field EVSE units."
        formula="HMAC-SHA3-256 (RFC 8785 JCS, FIPS 202, OCPP 1.6-J)"
        actions={
          <Button variant="secondary" size="sm" onClick={fetchStats} icon={RotateCcw}>
            {loading ? 'Refreshing...' : 'Refresh metrics'}
          </Button>
        }
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {isDemo && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 flex items-center justify-between text-amber-200 text-xs">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
              <span>Showing baseline simulation telemetry data. Live backend telemetry connects once Render URL is set.</span>
            </div>
            <Button size="sm" variant="secondary" onClick={fetchStats} icon={RotateCcw}>
              Retry Live
            </Button>
          </div>
        )}

        {/* 4 Top KPI Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Messages processed"
            value={stats?.total_messages_processed ?? 0}
            subtitle="OCPP 1.6-J frames ingested"
            icon={Radio}
          />
          <StatCard
            title="Integrity verifications"
            value={stats?.successful_verifications ?? 0}
            subtitle={`${stats?.failed_verifications ?? 0} invalid or tampered`}
            icon={ShieldCheck}
          />
          <StatCard
            title="Attacks blocked"
            value={stats?.tampering_and_attacks_detected ?? 0}
            subtitle={`Out of ${stats?.total_attacks_simulated ?? 0} simulations`}
            icon={Bug}
          />
          <StatCard
            title="Monitored stations"
            value={stats?.active_charging_stations ?? 0}
            subtitle="Simulated field EVSE units"
            icon={Layers}
          />
        </div>

        {/* Analytics & Health Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Algorithm Usage Chart */}
          <Card
            title="Cryptographic algorithm distribution"
            description="Frequency of hash algorithms recorded in security audit logs."
          >
            {algoData.length > 0 ? (
              <div className="h-64 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={algoData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <XAxis
                      dataKey="name"
                      stroke="#475569"
                      fontSize={12}
                      fontWeight={600}
                      tickLine={false}
                      axisLine={{ stroke: '#cbd5e1' }}
                    />
                    <YAxis
                      stroke="#475569"
                      fontSize={12}
                      fontWeight={600}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#101124',
                        borderColor: '#2e326b',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '12px',
                        fontWeight: 'bold',
                      }}
                      cursor={{ fill: 'rgba(245, 158, 11, 0.08)' }}
                    />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {algoData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-500 font-medium text-sm">
                No algorithm telemetry logged yet.
              </div>
            )}
          </Card>

          {/* Cryptographic Posture Status */}
          <Card
            title="Migration pipeline posture"
            description="Configuration parameters and active cryptographic boundary policies."
            action={<StatusBadge status="SECURE" size="sm" />}
          >
            <div className="space-y-3 mt-1">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#101124] border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Legacy MD5 deprecation
                </span>
                <StatusBadge status="BROKEN" size="sm" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#101124] border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Standard integrity hash
                </span>
                <span className="font-mono text-xs text-slate-900 dark:text-amber-400 bg-white dark:bg-[#16172e] px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 font-bold shadow-xs">
                  SHA3-256 (Keccak)
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#101124] border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Authenticated transport
                </span>
                <span className="font-mono text-xs text-slate-900 dark:text-amber-400 bg-white dark:bg-[#16172e] px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 font-bold shadow-xs">
                  HMAC-SHA3-256
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#101124] border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Canonicalization profile
                </span>
                <span className="font-mono text-xs text-slate-900 dark:text-slate-100 bg-white dark:bg-[#16172e] px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 font-bold shadow-xs">
                  IETF RFC 8785 (JCS)
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Security Audit Events Table */}
        <Card
          title="Recent security audit events"
          description="Persistent SQLite journal records from charging stations and verification checks."
        >
          {stats?.recent_security_events && stats.recent_security_events.length > 0 ? (
            <div className="overflow-x-auto -mx-5 sm:-mx-6">
              <table className="w-full text-left text-sm">
                <thead className="text-xs font-bold uppercase text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#101124]">
                  <tr>
                    <th className="py-2.5 px-4">Event type</th>
                    <th className="py-2.5 px-4">Station ID</th>
                    <th className="py-2.5 px-4">Algorithm</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 px-4">Details</th>
                    <th className="py-2.5 px-4 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {stats.recent_security_events.map((ev: any) => (
                    <tr key={ev.id} className="hover:bg-slate-50 dark:hover:bg-[#101124]/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-950 dark:text-white">
                        {ev.event_type}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900 dark:text-amber-400 font-bold">
                        {ev.station_id || 'CSMS-CORE'}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-semibold">
                        {ev.algorithm || '—'}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={ev.status} size="sm" />
                      </td>
                      <td className="py-3 px-4 max-w-xs truncate text-xs text-slate-700 dark:text-slate-300 font-medium">
                        {ev.details}
                      </td>
                      <td className="py-3 px-4 text-xs font-mono text-slate-600 dark:text-slate-400 text-right whitespace-nowrap">
                        {ev.created_at ? new Date(ev.created_at).toLocaleTimeString() : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400 py-4 text-center font-medium">
              No security audit events recorded yet.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
};
