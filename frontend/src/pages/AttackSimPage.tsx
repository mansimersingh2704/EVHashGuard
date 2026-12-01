import React, { useState } from 'react';
import { api } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import { CodeBlock } from '../components/CodeBlock';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { AlertBanner } from '../components/AlertBanner';
import {
  Play,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';

interface ScenarioDef {
  id: string;
  name: string;
  description: string;
  category: string;
  expectedBehavior: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export const AttackSimPage: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('meter_tamper');
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const scenarios: ScenarioDef[] = [
    {
      id: 'meter_tamper',
      name: '1. In-flight Meter Value Tampering',
      description: 'Attacker alters transaction meter value from 142.8 kWh to 999.9 kWh.',
      category: 'Payload integrity',
      expectedBehavior: 'HMAC mismatch. Malicious frame dropped before reaching billing engine.',
      severity: 'CRITICAL',
    },
    {
      id: 'replay',
      name: '2. Replay Attack & Timestamp Expiry',
      description: 'Attacker replays a valid captured telemetry packet after timestamp window expires.',
      category: 'Replay protection',
      expectedBehavior: 'Rejected due to expired timestamp freshness window (>300s) or duplicate nonce.',
      severity: 'HIGH',
    },
    {
      id: 'downgrade',
      name: '3. Algorithm Downgrade to MD5',
      description: 'Attacker strips SHA-3 metadata and replaces with legacy MD5 header.',
      category: 'Downgrade prevention',
      expectedBehavior: 'Rejected: Ingress gateway strictly enforces HMAC-SHA3-256 for configured stations.',
      severity: 'CRITICAL',
    },
    {
      id: 'collision',
      name: '4. MD5 Collision Counterfeit Frame',
      description: 'Injects differential collision blocks with identical MD5 checksums.',
      category: 'Hash collision',
      expectedBehavior: 'Accepted under legacy MD5 (flawed); rejected under SHA-3 enforcement.',
      severity: 'HIGH',
    },
    {
      id: 'missing_metadata',
      name: '5. Missing Crypto Metadata Envelope',
      description: 'Attacker strips security envelope wrapper headers to bypass verification.',
      category: 'Envelope validation',
      expectedBehavior: 'Rejected: Ingress gateway rejects naked payload without authenticated envelope.',
      severity: 'CRITICAL',
    },
    {
      id: 'invalid_tag',
      name: '6. Invalid / Forged MAC Authentication Tag',
      description: 'Transmits an envelope with a random or forged HMAC verification tag.',
      category: 'Cryptographic MAC',
      expectedBehavior: 'Rejected: Constant-time MAC comparison fails; station event logged.',
      severity: 'CRITICAL',
    },
    {
      id: 'firmware_mod',
      name: '7. Firmware Binary Tampering Simulation',
      description: 'Attacker patches firmware payload bit to alter charging control parameters.',
      category: 'Firmware integrity',
      expectedBehavior: 'Rejected: Cryptographic hash mismatch prevents firmware flash execution.',
      severity: 'HIGH',
    },
    {
      id: 'unkeyed_recomputation',
      name: '8. Unkeyed Digest Tampering & Recomputation',
      description: 'Attacker recomputes valid unkeyed SHA3-256 digest over altered telemetry payload.',
      category: 'Integrity vs Authenticity',
      expectedBehavior: 'Demonstrates that unkeyed hash passes integrity check but fails sender authenticity.',
      severity: 'MEDIUM',
    },
  ];

  const handleRunAttack = async (scenarioId: string) => {
    setActiveScenarioId(scenarioId);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let data: any;
      switch (scenarioId) {
        case 'meter_tamper':
          data = await api.simulateTampering();
          break;
        case 'replay':
          data = await api.simulateReplay();
          break;
        case 'downgrade':
          data = await api.simulateDowngrade();
          break;
        case 'collision':
          data = await api.simulateCollision();
          break;
        case 'missing_metadata':
          data = await api.simulateMissingMetadata();
          break;
        case 'invalid_tag':
          data = await api.simulateInvalidTag();
          break;
        case 'firmware_mod':
          data = await api.simulateFirmwareMod();
          break;
        case 'unkeyed_recomputation':
          data = await api.simulateUnkeyedRecomputation();
          break;
        default:
          data = await api.simulateTampering();
      }
      setResult(data);
    } catch {
      setError('Attack simulation failed. Ensure backend server is reachable.');
    } finally {
      setLoading(false);
    }
  };

  const selectedScenario = scenarios.find((s) => s.id === activeScenarioId);

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="Adversarial Attack Simulation & Interception Lab"
        description="Execute 8 live attack scenarios against the EVHashGuard cryptographic gateway to evaluate threat defense resilience."
        formula="P(Defense Success | Attack Attempted) = 1.0 under HMAC-SHA3-256"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Scenario Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {scenarios.map((sc) => {
            const isSelected = sc.id === activeScenarioId;
            return (
              <div
                key={sc.id}
                onClick={() => handleRunAttack(sc.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 shadow-sm'
                    : 'bg-white dark:bg-midnight-850 border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase font-bold text-slate-500 dark:text-slate-400">
                      {sc.category}
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                        sc.severity === 'CRITICAL'
                          ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                          : sc.severity === 'HIGH'
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                          : 'bg-slate-100 dark:bg-midnight-950 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {sc.severity}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                    {sc.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {sc.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                    {isSelected ? 'Active Scenario' : 'Select & Run'}
                  </span>
                  <div className="w-6 h-6 rounded-lg bg-midnight-850 text-white flex items-center justify-center">
                    <Play className="w-3 h-3 fill-current text-amber-400" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {error && (
          <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
            {error}
          </p>
        )}

        {loading && <LoadingSpinner label={`Executing scenario: ${selectedScenario?.name}...`} />}

        {/* Detailed Scenario & Result Display */}
        {result && !loading && (
          <div className="space-y-4">
            <Card
              title={selectedScenario?.name || 'Simulation Results'}
              description={selectedScenario?.description}
              highlight="amber"
              action={
                <StatusBadge
                  status={result.defense_successful ? 'SUCCESS' : 'FAIL'}
                />
              }
            >
              <div className="space-y-5">
                {/* Result Status Banner */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-midnight-950/60">
                  <div className="flex items-center gap-3">
                    {result.defense_successful ? (
                      <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center flex-shrink-0">
                        <XCircle className="w-5 h-5" />
                      </div>
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {result.defense_successful
                          ? 'Attack Intercepted — Defense Successful'
                          : 'Vulnerability Exploited — Attack Undetected'}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {result.attack_detected
                          ? `Security gate triggered: ${result.rejection_reason || result.detection_method || 'Cryptographic mismatch'}`
                          : 'No security check intercepted the malicious payload.'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-xs">
                    <span className="text-slate-500 dark:text-slate-400 block font-medium">Dispatched to CSMS?</span>
                    <span
                      className={`font-mono font-bold ${
                        result.dispatched_to_legacy_parser || !result.defense_successful
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {result.dispatched_to_legacy_parser || !result.defense_successful ? 'YES (UNSAFE)' : 'NO (BLOCKED)'}
                    </span>
                  </div>
                </div>

                {/* Defense Explanation if available */}
                {result.security_explanation && (
                  <div className="p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs text-slate-800 dark:text-amber-200/90 font-medium leading-relaxed">
                    <strong className="text-amber-600 dark:text-amber-400 block mb-1 font-bold">
                      Defense Mechanism:
                    </strong>
                    {result.security_explanation}
                  </div>
                )}

                {/* Expected vs Actual Behavior Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                      EXPECTED SPECIFICATION BEHAVIOR
                    </span>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                      {selectedScenario?.expectedBehavior || result.expected_result}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                      ACTUAL RUNTIME OUTCOME
                    </span>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-mono">
                      {typeof (result.actual_result || result.message) === 'string'
                        ? (result.actual_result || result.message)
                        : typeof result.details === 'string'
                        ? result.details
                        : 'Attack intercepted at envelope verification gate.'}
                    </p>
                  </div>
                </div>

                {/* Cryptographic Trace Details (Safe Object Rendering) */}
                {result.details && typeof result.details === 'object' && result.details.computed_digest && (
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60 space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                      CRYPTOGRAPHIC DIGEST VERIFICATION TRACE
                    </span>
                    <div className="font-mono text-xs space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 rounded bg-white dark:bg-midnight-900 border border-slate-200 dark:border-slate-800">
                        <span className="text-slate-500 font-semibold">Computed Digest:</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold break-all">
                          {result.details.computed_digest}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 rounded bg-white dark:bg-midnight-900 border border-slate-200 dark:border-slate-800">
                        <span className="text-slate-500 font-semibold">Provided / Forged:</span>
                        <span className="text-rose-600 dark:text-rose-400 font-bold break-all">
                          {result.details.provided_digest}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Attack Payload Details */}
                {(result.input_message || result.tampered_payload) && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Malicious Payload Injected
                    </label>
                    <CodeBlock
                      code={JSON.stringify(result.input_message || result.tampered_payload, null, 2)}
                      language="json"
                    />
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleRunAttack(activeScenarioId)}
                    icon={RotateCcw}
                  >
                    Re-run Simulation
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
