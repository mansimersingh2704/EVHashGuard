import React, { useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import { DigestText } from '../components/DigestText';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { AlertBanner } from '../components/AlertBanner';
import { Play, Check, ShieldAlert, BookOpen } from 'lucide-react';

export const HashLabPage: React.FC = () => {
  const [message, setMessage] = useState<string>(
    '{"chargePointVendor":"NordicVolt","firmwareVersion":"v1.4.2","meterStart":142850,"status":"Available"}'
  );
  const [selectedAlgos, setSelectedAlgos] = useState<string[]>([
    'md5',
    'sha1',
    'sha256',
    'sha3_256',
  ]);
  const [results, setResults] = useState<any[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const availableAlgos = [
    { id: 'md5', label: 'MD5', bits: '128-bit', broken: true },
    { id: 'sha1', label: 'SHA-1', bits: '160-bit', broken: true },
    { id: 'sha256', label: 'SHA-256', bits: '256-bit', broken: false },
    { id: 'sha3_256', label: 'SHA3-256', bits: '256-bit', broken: false },
  ];

  const toggleAlgo = (id: string) => {
    setSelectedAlgos((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleCompute = async () => {
    if (selectedAlgos.length === 0) {
      setError('Please select at least one algorithm');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await api.compareHashes(message, selectedAlgos);
      setResults(data.results);
    } catch {
      setError('Failed to compute hashes. Ensure the backend server is reachable.');
    } finally {
      setLoading(false);
    }
  };

  const loadSample = (type: 'plain' | 'json' | 'firmware') => {
    if (type === 'plain') {
      setMessage('EV Charging Session Authorized: RFID-TAG-99014-ALPHA');
    } else if (type === 'json') {
      setMessage(
        JSON.stringify(
          {
            connectorId: 1,
            errorCode: 'NoError',
            info: 'DC Fast Charge 150kW in progress',
            status: 'Charging',
            powerKW: 148.4,
            timestamp: new Date().toISOString(),
          },
          null,
          2
        )
      );
    } else if (type === 'firmware') {
      setMessage(
        'FIRMWARE_HEADER: Vendor=NordicVolt; Model=TerraCharge; Build=2026.04.1; DigestRequirement=SHA3-256'
      );
    }
  };

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="Cryptographic Hash Laboratory"
        description="Compute and compare digest properties, output lengths, and execution latencies across cryptographic hash functions."
        formula="H(m) ∈ {0, 1}^n : Collisions infeasible for n ≥ 256"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Input configuration card */}
        <Card
          title="Input Payload & Presets"
          description="Provide a raw payload string or select a pre-configured sample to benchmark."
          highlight="amber"
          action={
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Presets:</span>
              <button
                type="button"
                onClick={() => loadSample('plain')}
                className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-midnight-950 dark:hover:bg-midnight-800 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition-colors"
              >
                Plain text
              </button>
              <button
                type="button"
                onClick={() => loadSample('json')}
                className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-midnight-950 dark:hover:bg-midnight-800 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition-colors"
              >
                OCPP JSON
              </button>
              <button
                type="button"
                onClick={() => loadSample('firmware')}
                className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-midnight-950 dark:hover:bg-midnight-800 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition-colors"
              >
                Firmware
              </button>
            </div>
          }
        >
          <div className="space-y-4">
            <div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full bg-slate-50 dark:bg-midnight-950 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                placeholder="Enter message or paste payload..."
              />
              <div className="mt-1 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                <span>{message.length} characters ({new Blob([message]).size} bytes)</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400 mr-1">
                  Target algorithms:
                </span>
                {availableAlgos.map((algo) => {
                  const active = selectedAlgos.includes(algo.id);
                  return (
                    <button
                      key={algo.id}
                      type="button"
                      onClick={() => toggleAlgo(algo.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        active
                          ? 'bg-amber-500/10 border-amber-500 text-amber-500 dark:text-amber-400 font-semibold'
                          : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50 dark:bg-midnight-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-midnight-800'
                      }`}
                    >
                      <div
                        className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                          active
                            ? 'bg-amber-500 border-amber-500 text-midnight-950 font-bold'
                            : 'border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {active && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                      <span>{algo.label}</span>
                      <span className="text-[11px] opacity-70">({algo.bits})</span>
                    </button>
                  );
                })}
              </div>

              <Button
                variant="primary"
                onClick={handleCompute}
                loading={loading}
                icon={<Play className="w-4 h-4 fill-current text-amber-400" />}
              >
                Compute Hashes
              </Button>
            </div>

            {error && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                {error}
              </p>
            )}
          </div>
        </Card>

        {loading && <LoadingSpinner label="Computing cryptographic digests..." />}

        {/* Results comparison cards */}
        {results && !loading && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Comparative Results
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                Evaluated {results.length} algorithms
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((res) => (
                <Card key={res.algorithm} className="flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-slate-900 dark:text-white font-mono">
                          {res.algorithm.toUpperCase()}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          ({res.digest_length} bits)
                        </span>
                      </div>
                      <StatusBadge status={res.security_status} />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                        Digest Hex
                      </label>
                      <DigestText digest={res.digest} full />
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-1">
                      <span>Execution latency:</span>
                      <span className="font-mono font-medium text-slate-900 dark:text-slate-200">
                        {res.execution_time_ms} ms
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-2.5">
                      {res.security_description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <AlertBanner
              type="info"
              title="Integrity versus sender authenticity"
              message="An unkeyed cryptographic digest verifies data integrity against accidental bit corruption, NOT sender authenticity. An attacker without key material can recompute unkeyed digests (MD5, SHA-1, SHA-256, SHA3-256) over tampered payloads. Message authenticity requires HMAC or digital signatures."
            />
          </div>
        )}

        {/* Educational Cryptographic Concepts Reference */}
        <Card
          title="Cryptographic Security Properties"
          description="Core theoretical guarantees expected from cryptographic hash functions in secure communication."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">1</span>
                Collision resistance
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Computationally infeasible to find ANY two disparate inputs <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">m₁ ≠ m₂</code> such that <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">H(m₁) = H(m₂)</code>. MD5 completely fails this property.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">2</span>
                Preimage resistance
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Given a digest <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">y</code>, computationally infeasible to find <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">m</code> such that <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">H(m) = y</code>. (One-way property).
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">3</span>
                Second-preimage resistance
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Given a specific input <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">m₁</code>, computationally infeasible to find a different <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">m₂ ≠ m₁</code> such that <code className="font-mono text-amber-600 dark:text-amber-400 font-bold">H(m₁) = H(m₂)</code>.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
