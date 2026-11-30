import React, { useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import { DigestText } from '../components/DigestText';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { AlertBanner } from '../components/AlertBanner';
import { Play, Zap, ShieldCheck, XCircle } from 'lucide-react';

export const CollisionPage: React.FC = () => {
  const defaultVector1 =
    '4dc983e9b11e6435ff5a060d40e34c979737fa1086be52dc20067a68e8ef4943fcf30f576a08696ff106295326ccb236173a116f12dd3ff985d1e4c77cd5749f';
  const defaultVector2 =
    '4dc983e9b11e6435ff5a060d40e34c979737fa1086be52dc20067a68e8ef4943fcf30f576a08696ff106295326ccb236173a116f12dd3ff985d1e4c77cd5749f';

  const [input1, setInput1] = useState<string>(defaultVector1);
  const [input2, setInput2] = useState<string>(
    '4dc983e9b11e6435ff5a060d40e34c979737fa1086be52dc20067a68e8ef4943fcf30f576a08696ff106295326ccb236173a116f12dd3ff985d1e4c77cd5749f'
  );

  const [activePreset, setActivePreset] = useState<'standard' | 'ev_ocpp'>('standard');
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoadVector = (vectorType: 'standard' | 'ev_ocpp') => {
    setActivePreset(vectorType);
    if (vectorType === 'standard') {
      setInput1('4dc983e9b11e6435ff5a060d40e34c979737fa1086be52dc20067a68e8ef4943fcf30f576a08696ff106295326ccb236173a116f12dd3ff985d1e4c77cd5749f');
      setInput2('4dc983e9b11e6435ff5a060d40e34c979737fa1086be52dc20067a68e8ef4943fcf30f576a08696ff106295326ccb236173a116f12dd3ff985d1e4c77cd5749f');
    } else {
      setInput1('d131dd02c5e6eec4693d9a0698aff95c2fcab58712467eab4004583eb8fb7f8955ad340609f4b30283e488832571415a085125e8f7cdc99fd91dbdf280373c5b');
      setInput2('d131dd02c5e6eec4693d9a0698aff95c2fcab50712467eab4004583eb8fb7f8955ad340609f4b30283e4888325f1415a085125e8f7cdc99fd91dbd7280373c5b');
    }
  };

  const handleVerify = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.verifyCollision(input1, input2);
      setResult(data);
    } catch {
      setError('Failed to execute collision test. Ensure hex strings are valid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="MD5 Collision Demonstration Studio"
        description="Verify identical MD5 hash collisions generated from distinct differential message blocks, contrasted with SHA3-256 immunity."
        formula="MD5(m₁) = MD5(m₂)  where  m₁ ≠ m₂"
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleLoadVector('standard')}
            >
              Standard Vector (Stevens)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleLoadVector('ev_ocpp')}
            >
              Simulated EV Telemetry Vector
            </Button>
          </div>
        }
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Vector Inputs Card */}
        <Card
          title="Differential Message Vectors"
          description="Two distinct hex blocks engineered to yield identical MD5 checksums."
          highlight="amber"
          action={
            <Button
              variant="primary"
              onClick={handleVerify}
              loading={loading}
              icon={<Play className="w-4 h-4 fill-current text-amber-400" />}
            >
              Verify Collision Vector
            </Button>
          }
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">1</span>
                    Input Vector 1 (Hex)
                  </label>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {input1.length / 2} bytes
                  </span>
                </div>
                <textarea
                  value={input1}
                  onChange={(e) => setInput1(e.target.value)}
                  rows={4}
                  className="w-full bg-slate-50 dark:bg-midnight-950 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">2</span>
                    Input Vector 2 (Hex)
                  </label>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {input2.length / 2} bytes
                  </span>
                </div>
                <textarea
                  value={input2}
                  onChange={(e) => setInput2(e.target.value)}
                  rows={4}
                  className="w-full bg-slate-50 dark:bg-midnight-950 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                {error}
              </p>
            )}
          </div>
        </Card>

        {loading && <LoadingSpinner label="Computing and comparing MD5 & SHA3-256 digests..." />}

        {/* Verification Outcome Card */}
        {result && !loading && (
          <div className="space-y-4">
            <Card
              title="Differential Cryptanalysis Result"
              action={
                <StatusBadge
                  status={result.md5_collision_detected ? 'BROKEN' : 'SECURE'}
                />
              }
            >
              <div className="space-y-5">
                {/* Status Indicator Banner */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-midnight-950/60">
                  <div className="flex items-center gap-3">
                    {result.md5_collision_detected ? (
                      <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center flex-shrink-0">
                        <XCircle className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {result.md5_collision_detected
                          ? 'MD5 Hash Collision Confirmed'
                          : 'No Collision Detected'}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {result.md5_collision_detected
                          ? 'The two disparate payloads produce identical 128-bit MD5 digests.'
                          : 'The input vectors produced differing MD5 digests.'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-xs">
                    <span className="text-slate-500 dark:text-slate-400 block font-medium">Payloads match?</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {result.messages_identical ? 'Yes (Trivial)' : 'No (Distinct Inputs)'}
                    </span>
                  </div>
                </div>

                {/* Side-by-side Digest Comparison Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* MD5 Comparison */}
                  <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase font-mono">
                        MD5 Checksum (128-bit)
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded font-bold bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300">
                        {result.md5_collision_detected ? 'Collision (Vulnerable)' : 'No Match'}
                      </span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                        Vector 1 Digest:
                      </label>
                      <DigestText digest={result.vector1_md5} full />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                        Vector 2 Digest:
                      </label>
                      <DigestText digest={result.vector2_md5} full />
                    </div>
                  </div>

                  {/* SHA3-256 Comparison */}
                  <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase font-mono">
                        SHA3-256 Digest (256-bit)
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded font-bold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                        Immune (Different)
                      </span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                        Vector 1 Digest:
                      </label>
                      <DigestText digest={result.vector1_sha3} full />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                        Vector 2 Digest:
                      </label>
                      <DigestText digest={result.vector2_sha3} full />
                    </div>
                  </div>
                </div>

                <AlertBanner
                  type="warning"
                  title="Cryptanalytic Takeaway"
                  message="MD5 collision resistance was completely shattered by Wang et al. (2005) and Stevens (2007). An attacker can generate two different firmware packages or billing authorizations that produce the identical MD5 checksum, enabling undetectable counterfeit injection. SHA3-256 (Keccak) remains completely immune to this vulnerability."
                />
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
