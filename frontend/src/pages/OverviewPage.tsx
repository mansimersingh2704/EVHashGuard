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

export const OverviewPage: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getDashboardStats();
      setStats(data);
    } catch {
      setError('Unable to connect to EVHashGuard backend. Please ensure the server is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading && !stats) {
    return <LoadingSpinner label="Loading telemetry and audit metrics..." />;
  }

  if (error) {
    return (
      <div className="w-full flex-1">
        <PageHeader
          title="System Overview & Security Studio"
          description="Real-time telemetry and cryptographic status across simulated legacy charging stations."
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <AlertBanner
            type="error"
            title="Connection failure"
            message={error}
            action={
              <Button size="sm" variant="secondary" onClick={fetchStats} icon={RotateCcw}>
                Retry connection
              </Button>
            }
          />
        </div>
      </div>
    );
  }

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
            Refresh metrics
          </Button>
        }
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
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
