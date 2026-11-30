import React, { useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import { DigestText } from '../components/DigestText';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { AlertBanner } from '../components/AlertBanner';
import { Play, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export const LegacyMD5Page: React.FC = () => {
  const [payloadText, setPayloadText] = useState<string>(
    JSON.stringify(
      {
        stationId: 'CS-NORDIC-001',
        action: 'MeterValues',
        connectorId: 1,
        meterValue: 142850,
        unit: 'Wh',
      },
      null,
      2
    )
  );

  const [legacyMd5, setLegacyMd5] = useState<string>('00000000000000000000000000000000');
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleComputeLegit = async () => {
    setLoading(true);
    setError(null);
    try {
      const hData = await api.compareHashes(payloadText, ['md5']);
      const trueMd5 = hData.results[0].digest;
      setLegacyMd5(trueMd5);

      const vData = await api.legacyVerify(payloadText, trueMd5);
      setResult(vData);
    } catch {
      setError('Computation failed. Ensure backend server is reachable.');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulateTamper = async () => {
    setLoading(true);
    setError(null);
    try {
      const tampered = JSON.stringify(
        {
          stationId: 'CS-NORDIC-001',
          action: 'MeterValues',
          connectorId: 1,
          meterValue: 999999, // tampered value
          unit: 'Wh',
        },
        null,
        2
      );
      setPayloadText(tampered);

      const vData = await api.legacyVerify(tampered, legacyMd5);
      setResult(vData);
    } catch {
      setError('Tamper simulation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="Legacy MD5 Integrity Verification Engine"
        description="Inspect how legacy charging management software performs naive MD5 digest checks and why they fail under modern adversarial conditions."
        formula="MD5(payload) == header[X-OCPP-Legacy-MD5]"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <Card
          title="Payload and Checksum Inspection"
          description="Inspect legacy payload integrity verification with genuine or tampered telemetry payloads."
          highlight="amber"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Simulated OCPP payload JSON
                </label>
                <textarea
                  value={payloadText}
                  onChange={(e) => setPayloadText(e.target.value)}
                  rows={7}
                  className="w-full bg-slate-50 dark:bg-midnight-950 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                />
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Legacy MD5 digest (128-bit hex)
                  </label>
                  <input
                    type="text"
                    value={legacyMd5}
                    onChange={(e) => setLegacyMd5(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-midnight-950 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                    placeholder="e.g. 79054025255fb1a26e4bc422aef54eb4"
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                    Transported via legacy proprietary header <code className="font-mono text-amber-600 dark:text-amber-400">X-OCPP-Legacy-MD5</code>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <Button
                    variant="primary"
                    onClick={handleComputeLegit}
                    loading={loading}
                    icon={<Play className="w-4 h-4 fill-current text-amber-400" />}
                  >
                    Compute & Verify Genuine
                  </Button>

                  <Button
                    variant="danger"
                    onClick={handleSimulateTamper}
                    loading={loading}
                    icon={<AlertTriangle className="w-4 h-4" />}
                  >
                    Inject Tampered Meter
                  </Button>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                {error}
              </p>
            )}
          </div>
        </Card>

        {loading && <LoadingSpinner label="Validating legacy integrity..." />}

        {/* Verification Result Card */}
        {result && !loading && (
          <Card
            title="Legacy Verification Outcome"
            action={<StatusBadge status={result.verified ? 'WEAK_PASS' : 'FAIL'} />}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Digest status:</span>
                {result.verified ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                    Legacy Digest Match (Weak Pass)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-800 border border-rose-300 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900">
                    <XCircle className="w-3.5 h-3.5 text-rose-500" />
                    Digest Mismatch (Tamper Detected)
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Computed Payload MD5:
                  </label>
                  <DigestText digest={result.computed_digest} full />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Provided Legacy MD5:
                  </label>
                  <DigestText digest={result.provided_digest} full />
                </div>
              </div>

              <AlertBanner
                type={result.verified ? 'warning' : 'error'}
                title={result.verified ? 'False Sense of Security in Legacy Systems' : 'Tamper Detected by Checksum'}
                message={result.security_warning}
              />
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
