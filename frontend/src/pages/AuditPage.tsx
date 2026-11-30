import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export const AuditPage: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [limit, setLimit] = useState<number>(25);
  const [offset, setOffset] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = async (currentOffset: number = offset, currentLimit: number = limit) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getAuditLogs(currentLimit, currentOffset);
      setLogs(data.items || []);
      setTotal(data.total || 0);
    } catch {
      setError('Failed to fetch audit log entries from backend SQLite.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(offset, limit);
  }, [offset, limit]);

  const handleNext = () => {
    if (offset + limit < total) {
      setOffset(offset + limit);
    }
  };

  const handlePrev = () => {
    if (offset - limit >= 0) {
      setOffset(offset - limit);
    }
  };

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="Security Audit Logs & Event Journal"
        description="Persistent immutable audit trail recording cryptographic operations, attack simulations, and envelope verification decisions."
        formula="SQLite 3 Journaling (WAL Mode, Atomic Duplicate Nonce Constraints)"
        actions={
          <div className="flex items-center gap-2">
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setOffset(0);
              }}
              className="bg-midnight-950 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-mono font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value={10}>10 per page</option>
              <option value={25}>25 per page</option>
              <option value={50}>50 per page</option>
              <option value={100}>100 per page</option>
            </select>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => fetchLogs(offset, limit)}
              loading={loading}
              icon={<RefreshCw className="w-3.5 h-3.5 text-amber-400" />}
            >
              Sync logs
            </Button>
          </div>
        }
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {loading && <LoadingSpinner label="Fetching audit entries from database..." />}

        {error && (
          <div className="p-6 text-center bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl">
            <p className="text-rose-700 dark:text-rose-400 font-medium text-xs">{error}</p>
          </div>
        )}

        {/* Logs Table */}
        {!loading && !error && (
          <Card
            title="Event Journal Records"
            description={`Showing ${logs.length > 0 ? offset + 1 : 0}–${Math.min(offset + limit, total)} of ${total} events`}
            highlight="amber"
          >
            {logs.length > 0 ? (
              <div className="space-y-4">
                <div className="overflow-x-auto -mx-5 -mt-3">
                  <table className="w-full text-left text-sm">
                    <thead className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
                      <tr>
                        <th className="py-2.5 px-4 font-bold">ID</th>
                        <th className="py-2.5 px-4 font-bold">Event Type</th>
                        <th className="py-2.5 px-4 font-bold">Station / Origin</th>
                        <th className="py-2.5 px-4 font-bold">Algorithm</th>
                        <th className="py-2.5 px-4 font-bold">Status</th>
                        <th className="py-2.5 px-4 font-bold">Details</th>
                        <th className="py-2.5 px-4 font-bold text-right">Timestamp (UTC)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {logs.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-midnight-900/40 transition-colors">
                          <td className="py-3 px-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                            #{item.id}
                          </td>
                          <td className="py-3 px-4 text-xs font-bold text-slate-900 dark:text-white">
                            {item.event_type}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-amber-600 dark:text-amber-400 font-bold">
                            {item.station_id || 'CSMS-EDGE'}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-300">
                            {item.algorithm || '—'}
                          </td>
                          <td className="py-3 px-4">
                            <StatusBadge status={item.status} />
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400 max-w-sm truncate" title={item.details}>
                            {item.details}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            {item.created_at ? new Date(item.created_at).toLocaleString() : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handlePrev}
                    disabled={offset === 0}
                    icon={<ChevronLeft className="w-3.5 h-3.5" />}
                  >
                    Previous
                  </Button>

                  <span className="text-slate-500 dark:text-slate-400 font-mono">
                    Page {Math.floor(offset / limit) + 1} of {Math.max(1, Math.ceil(total / limit))}
                  </span>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleNext}
                    disabled={offset + limit >= total}
                  >
                    <span className="flex items-center gap-1.5">
                      Next
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 dark:text-slate-400 text-xs font-mono">
                No audit logs recorded in SQLite database yet. Perform actions across Hash Lab, EV Simulator, or Attack Simulator.
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
};
