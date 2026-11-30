import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { CodeBlock } from '../components/CodeBlock';
import { ExternalLink, ShieldCheck, Layers, Code, Terminal, BookOpen, AlertCircle } from 'lucide-react';
import { API_URL } from '../services/api';

export const DocumentationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const tabs = [
    { id: 'overview', label: '1. Project Overview' },
    { id: 'architecture', label: '2. System Architecture' },
    { id: 'wrapper', label: '3. Migration Wrapper Spec' },
    { id: 'crypto', label: '4. Cryptographic Foundations' },
    { id: 'api', label: '5. REST API Reference' },
    { id: 'research', label: '6. Research Methodology' },
  ];

  return (
    <div className="w-full flex-1">
      <PageHeader
        title="Engineering & Protocol Documentation"
        description="Comprehensive technical specification, architectural blueprints, cryptographic proofs, and REST API references."
        formula="RFC 8785 (JCS) + FIPS 202 (SHA-3) + FIPS 198-1 (HMAC)"
        actions={
          <a
            href={`${API_URL || ''}/docs`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-midnight-950 border border-slate-700 text-white hover:border-amber-500/60 transition-colors shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive OpenAPI (Swagger)</span>
          </a>
        }
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-midnight-850 text-white dark:bg-midnight-800 dark:text-amber-400 font-bold shadow-sm border border-midnight-750'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-midnight-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        {activeTab === 'overview' && (
          <Card
            title="1. Project Problem Statement & Scope"
            description="Context, historical vulnerabilities, and security objectives."
            highlight="amber"
            action={<ShieldCheck className="w-4 h-4 text-amber-500" />}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                Legacy electric vehicle (EV) charging management systems (CSMS) and vendor-specific firmware extensions frequently rely on outdated cryptographic hash algorithms such as MD5 for message integrity and firmware status verification.
              </p>

              <div className="p-4 rounded-xl border border-amber-300 bg-amber-50/80 dark:border-amber-800/60 dark:bg-amber-950/20 text-xs text-amber-900 dark:text-amber-200 border-l-4 border-l-amber-500">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold block mb-0.5">Critical Protocol Fidelity Distinction:</strong>
                    The standard OCPP 1.6-J (Open Charge Point Protocol JSON over WebSocket) specification published by the Open Charge Alliance does <u>not</u> mandate or specify MD5 integrity algorithms. EVHashGuard simulates MD5 as a hypothetical or explicitly documented proprietary legacy vendor extension commonly found in older field-deployed charging hardware.
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">Project Objectives:</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <li>Demonstrate practical MD5 collision vulnerabilities using verified differential test vectors.</li>
                  <li>Provide side-by-side benchmarking of MD5, SHA-1, SHA-256, and SHA3-256.</li>
                  <li>Implement HMAC-SHA3-256 for sender-authenticated message integrity with constant-time verification.</li>
                  <li>Design a backward-compatible wrapper that operates without modifying downstream legacy OCPP parsers.</li>
                  <li>Simulate 8 practical attack vectors including payload tampering, replay, and downgrade attacks.</li>
                </ul>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'architecture' && (
          <Card
            title="2. System Architecture Blueprint"
            description="Ingress gateway topology and layer separation."
            highlight="amber"
            action={<Layers className="w-4 h-4 text-amber-500" />}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-midnight-950 font-mono text-xs text-slate-800 dark:text-amber-200 overflow-x-auto leading-relaxed">
                <pre>{`+-------------------------------------------------------------+
|                 EV CHARGING STATION (EVSE)                  |
|  Legacy Firmware Controller [OCPP 1.6-J Message Generator]  |
+-------------------------------------------------------------+
                               |
                               | Transport: WebSocket / HTTPS
                               v
+-------------------------------------------------------------+
|             EVHashGuard INGRESS GATEWAY / WRAPPER           |
|                                                             |
|  1. Intercept Message Payload Frame:                        |
|     [MessageTypeId, UniqueId, Action, Payload]              |
|                                                             |
|  2. Check Cryptographic Envelope:                           |
|     - Legacy MD5 Fallback (Configurable Policy Lockout)     |
|     - SHA3-256 Integrity Verification                      |
|     - HMAC-SHA3-256 Constant-Time Key Authentication        |
|                                                             |
|  3. Reject Malformed / Tampered / Replayed Frames            |
|                                                             |
|  4. Log Security Event to SQLite Audit Engine               |
+-------------------------------------------------------------+
                               |
                               | (Unmodified Payload Dispatched)
                               v
+-------------------------------------------------------------+
|             LEGACY OCPP 1.6 PARSER & CSMS BACKEND           |
|  Zero modification required; standard OCPP frames processed |
+-------------------------------------------------------------+`}</pre>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                The wrapper isolates security upgrades to the communication boundary. Downstream enterprise CSMS components and charging billing systems process standard OCPP JSON arrays without requiring code modifications.
              </p>
            </div>
          </Card>
        )}

        {activeTab === 'wrapper' && (
          <Card
            title="3. Migration Wrapper Envelope Specification"
            description="Envelope structure, canonical JSON serialization, and downgrade defenses."
            highlight="amber"
            action={<ShieldCheck className="w-4 h-4 text-amber-500" />}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                The wrapper encapsulates the original payload using deterministic JSON serialization (RFC 8785 canonical format):
              </p>

              <CodeBlock
                language="json"
                code={JSON.stringify(
                  {
                    payload: {
                      station_id: 'CS-NORDIC-001',
                      ocpp_message: [2, 'uuid-1234', 'MeterValues', { connectorId: 1, meterValue: 142850 }],
                    },
                    crypto_metadata: {
                      wrapper_version: '2.1.0-sha3',
                      mode: 'hmac_sha3_256',
                      algorithm: 'HMAC-SHA3-256',
                      digest: 'b8a4f910c2e3...',
                      digest_bits: 256,
                      is_keyed_mac: true,
                      key_id: 'key-active-csms-primary',
                      canonical_bytes_len: 312,
                      timestamp: '2026-11-13T22:45:00Z',
                      downgrade_protection: true,
                    },
                    wrapper_status: 'ENVELOPED',
                  },
                  null,
                  2
                )}
              />

              <p className="text-xs text-slate-600 dark:text-slate-400">
                The metadata contains explicit downgrade protection flags. If an attacker attempts to substitute an MD5 envelope on an endpoint enforcing SHA-3, the wrapper immediately raises <code className="font-mono text-rose-600 dark:text-rose-400 font-bold">DOWNGRADE_ATTACK_PREVENTED</code>.
              </p>
            </div>
          </Card>
        )}

        {activeTab === 'crypto' && (
          <Card
            title="4. Cryptographic Foundations & Keccak Sponge Function"
            description="Architectural differences between Merkle-Damgård and sponge constructions."
            highlight="amber"
            action={<Code className="w-4 h-4 text-amber-500" />}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Unlike MD5, SHA-1, and SHA-2 which are constructed on the Merkle-Damgård paradigm with Davies-Meyer compression functions, <strong>SHA-3 (FIPS 202)</strong> is built on the <em>Keccak sponge construction</em>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-midnight-950/60">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-xs">
                    Merkle-Damgård Construction
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    <li>Iterative compression of fixed-size message blocks.</li>
                    <li>Susceptible to length-extension attacks without HMAC wrapper.</li>
                    <li>Structural vulnerability inherited across MD4, MD5, SHA-1, and SHA-2.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-amber-300/80 dark:border-amber-800/60 bg-amber-50/30 dark:bg-midnight-950/60">
                  <h4 className="font-bold text-amber-700 dark:text-amber-400 mb-2 text-xs">
                    Keccak Sponge Construction
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-amber-900 dark:text-amber-200">
                    <li>Absorbing phase absorbs message blocks into rate state.</li>
                    <li>Squeezing phase outputs variable-length pseudorandom digests.</li>
                    <li>Naturally immune to length-extension attacks by design.</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'api' && (
          <Card
            title="5. Core REST API Endpoints"
            description="Complete summary of exposed application endpoints and parameters."
            highlight="amber"
            action={<Terminal className="w-4 h-4 text-amber-500" />}
          >
            <div className="space-y-2.5">
              {[
                { method: 'GET', path: '/api/health', desc: 'System health, database connectivity & crypto engine status' },
                { method: 'POST', path: '/api/hash/compare', desc: 'Side-by-side multi-algorithm hashing and benchmark metrics' },
                { method: 'POST', path: '/api/collision/verify', desc: 'Verify MD5 collision test vectors using identical hex prefixes' },
                { method: 'GET', path: '/api/ev/stations', desc: 'List configured simulated EVSE station profiles' },
                { method: 'POST', path: '/api/ev/messages', desc: 'Generate realistic OCPP 1.6 telemetry and status frames' },
                { method: 'POST', path: '/api/migration/wrap', desc: 'Envelope payload with SHA-3 or HMAC-SHA3-256 metadata' },
                { method: 'POST', path: '/api/migration/verify', desc: 'Verify envelope before legacy parser dispatch' },
                { method: 'POST', path: '/api/attacks/tampering', desc: 'Simulate OCPP in-flight meter tampering attacks' },
                { method: 'GET', path: '/api/dashboard/stats', desc: 'Aggregate statistics from persistent SQLite audit journal' },
              ].map((ep) => (
                <div
                  key={ep.path}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-midnight-950/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded font-mono font-bold text-[11px] ${
                        ep.method === 'GET'
                          ? 'bg-midnight-850 text-amber-400'
                          : 'bg-amber-500 text-midnight-950 font-bold'
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {ep.path}
                    </span>
                  </div>
                  <span className="text-slate-500 dark:text-slate-400">{ep.desc}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'research' && (
          <Card
            title="6. Research Methodology & Authentic Citations"
            description="Academic foundation, formal cryptanalytic references, and standards."
            highlight="amber"
            action={<BookOpen className="w-4 h-4 text-amber-500" />}
          >
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                The EVHashGuard framework adopts empirical bench testing and formal differential cryptanalysis vectors:
              </p>

              <div className="space-y-2 text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                  Peer-Reviewed Cryptographic References:
                </h4>
                <ol className="list-decimal pl-5 space-y-2 text-slate-600 dark:text-slate-400 leading-relaxed">
                  <li>
                    <strong className="text-slate-900 dark:text-slate-200">Wang, X., Yu, H. (2005).</strong> "How to Break MD5 and Other Hash Functions."
                    <em> EUROCRYPT 2005</em>, Lecture Notes in Computer Science, vol 3494, Springer.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-slate-200">Stevens, M. (2007).</strong> "Fast Collision Attack on MD5."
                    <em> Cryptology ePrint Archive</em>, Report 2007/105.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-slate-200">NIST FIPS PUB 202 (2015).</strong> "SHA-3 Standard: Permutation-Based Hash and Extendable-Output Functions."
                    <em> National Institute of Standards and Technology</em>.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-slate-200">NIST SP 800-131A Rev. 2 (2019).</strong> "Transitioning the Use of Cryptographic Algorithms and Key Lengths."
                    <em> NIST Special Publication</em>.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-slate-200">Open Charge Alliance (2019).</strong> "Open Charge Point Protocol 1.6-J Specification."
                    <em> OCA Standardized Protocol Documentation</em>.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-slate-200">RFC 8785 (2020).</strong> "JSON Canonicalization Scheme (JCS)."
                    <em> Internet Engineering Task Force (IETF)</em>.
                  </li>
                </ol>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
