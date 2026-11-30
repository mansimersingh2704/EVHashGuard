import React, { useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { SegmentedControl, SegmentOption } from '../components/SegmentedControl';
import { StatusBadge } from '../components/StatusBadge';
import { CodeBlock } from '../components/CodeBlock';
import { DigestText } from '../components/DigestText';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { AlertBanner } from '../components/AlertBanner';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Play,
  Lock,
} from 'lucide-react';

export const MigrationPage: React.FC = () => {
  const [mode, setMode] = useState<string>('hmac_sha3_256');
  const [payloadText, setPayloadText] = useState<string>(
    JSON.stringify(
      {
        station_id: 'CS-NORDIC-001',
        ocpp_message: [
          2,
          'msg-893014',
          'Authorize',
          { idTag: 'RFID-TAG-ALPHA-091' },
        ],
      },
      null,
      2
    )
  );

  const [envelopedData, setEnvelopedData] = useState<any | null>(null);
  const [verifyResult, setVerifyResult] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [verifying, setVerifying] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const modeOptions: SegmentOption[] = [
    {
      id: 'legacy_md5',
      label: 'Legacy MD5 (Permissive)',
      description: 'Accepts legacy MD5 headers with deprecation warning. Vulnerable to collisions.',
      badge: 'Deprecated',
    },
    {
      id: 'sha3_256',
      label: 'SHA3-256 (Unkeyed)',
      description: 'Collision-resistant integrity check. Does not guarantee sender authenticity.',
      badge: 'Integrity only',
    },
    {
      id: 'hmac_sha3_256',
      label: 'HMAC-SHA3-256 (Enforced)',
      description: 'Cryptographically authenticated MAC using pre-shared key. Recommended production standard.',
      badge: 'Recommended',
    },
  ];

  const handleWrap = async () => {
    setLoading(true);
    setError(null);
    setVerifyResult(null);
    try {
      let parsedPayload: any;
      try {
        parsedPayload = JSON.parse(payloadText);
      } catch {
        setError('Invalid JSON payload syntax. Please check formatting.');
        setLoading(false);
        return;
      }

      const res = await api.migrationWrap(parsedPayload, mode);
      setEnvelopedData(res);
    } catch {
      setError('Envelope operation failed. Ensure backend server is reachable.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!envelopedData) return;
    setVerifying(true);
    setError(null);
    try {
      const res = await api.migrationVerify(envelopedData, mode);
      setVerifyResult(res);
    } catch {
      setError('Verification failed. Invalid envelope or server unreachable.');
    } finally {
      setVerifying(false);
    }
  };

  const pipelineSteps = [
    {
      step: '1',
      title: 'Ingress intercept',
      desc: 'Intercepts incoming OCPP frame without modifying JSON array',
    },
    {
      step: '2',
      title: 'JCS canonicalize',
      desc: 'RFC 8785 deterministic key sorting and whitespace stripping',
    },
    {
      step: '3',
      title: 'MAC computation',
      desc: 'HMAC-SHA3-256 execution with constant-time verification',
    },
    {
      step: '4',
      title: 'Replay check',
      desc: 'Persistent nonce verification within freshness window',
    },
    {
      step: '5',
      title: 'Parser dispatch',
      desc: 'Dispatches original payload only if all cryptographic gates pass',
    },
  ];

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="SHA-3 Cryptographic Migration Studio"
        description="Zero-touch ingress wrapper that intercepts legacy OCPP frames, enforces RFC 8785 canonicalization, and validates HMAC-SHA3-256 message integrity."
        formula="HMAC-SHA3-256(JCS(payload), K_station)"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Pipeline Architecture Diagram */}
        <Card
          title="Cryptographic Ingress Pipeline"
          description="Deterministic 5-stage pipeline separating network transport from the legacy OCPP parser."
          highlight="amber"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
            {pipelineSteps.map((s, idx) => (
              <div
                key={s.step}
                className="relative p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                      {s.step}
                    </span>
                    {idx < 4 && (
                      <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-slate-400" />
                    )}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-1">
                    {s.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Configuration & Input Card */}
        <Card
          title="Envelope Configuration"
          description="Select the cryptographic enforcement mode and provide the message payload."
        >
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Migration Mode
              </label>
              <SegmentedControl
                options={modeOptions}
                value={mode}
                onChange={setMode}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  OCPP Message Payload (JSON)
                </label>
                <textarea
                  value={payloadText}
                  onChange={(e) => setPayloadText(e.target.value)}
                  rows={9}
                  className="w-full bg-slate-50 dark:bg-midnight-950 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                />
                <div className="mt-3 flex justify-end">
                  <Button
                    variant="primary"
                    onClick={handleWrap}
                    loading={loading}
                    icon={<Play className="w-4 h-4 fill-current text-amber-400" />}
                  >
                    Generate Envelope
                  </Button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Enveloped Payload Preview
                </label>
                {envelopedData ? (
                  <div className="space-y-3">
                    <CodeBlock
                      code={JSON.stringify(envelopedData, null, 2)}
                      language="json"
                    />
                    <div className="flex justify-end">
                      <Button
                        variant="highlight"
                        onClick={handleVerify}
                        loading={verifying}
                        icon={<ShieldCheck className="w-4 h-4 text-amber-400" />}
                      >
                        Execute Verification
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="h-[200px] rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-midnight-950/40 flex flex-col items-center justify-center text-slate-400 text-xs p-4 text-center font-mono">
                    <Lock className="w-6 h-6 mb-2 text-slate-400" />
                    <span>Click "Generate Envelope" to synthesize an envelope</span>
                  </div>
                )}
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                {error}
              </p>
            )}
          </div>
        </Card>

        {loading && <LoadingSpinner label="Enveloping payload with cryptographic metadata..." />}

        {/* Verification Result Card */}
        {verifyResult && (
          <Card
            title="Verification & Dispatch Decision"
            action={
              <StatusBadge
                status={verifyResult.verified ? 'SECURE' : 'FAIL'}
              />
            }
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-midnight-950/60">
                <div className="flex items-center gap-3">
                  {verifyResult.verified ? (
                    <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center flex-shrink-0">
                      <XCircle className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {verifyResult.verified
                        ? 'Cryptographic Verification Passed'
                        : 'Verification Failed (Rejected)'}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {verifyResult.dispatched_to_legacy_parser
                        ? 'Payload dispatched to downstream OCPP 1.6 parser.'
                        : 'Payload dropped at ingress gateway boundary.'}
                    </p>
                  </div>
                </div>

                <div className="text-right text-xs">
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Dispatched?</span>
                  <span
                    className={`font-mono font-bold ${
                      verifyResult.dispatched_to_legacy_parser
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {verifyResult.dispatched_to_legacy_parser ? 'YES' : 'NO (BLOCKED)'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Computed Digest / MAC:
                  </label>
                  <DigestText digest={verifyResult.computed_digest} full />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Provided Digest / MAC:
                  </label>
                  <DigestText digest={verifyResult.provided_digest} full />
                </div>
              </div>

              {verifyResult.security_warning && (
                <AlertBanner
                  type={verifyResult.verified ? 'warning' : 'error'}
                  title="Cryptographic Boundary Note"
                  message={verifyResult.security_warning}
                />
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
