"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  AlertTriangle,
  Activity,
  Zap,
  Target,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Cpu,
  Lock,
  Network,
  Waves,
  Bug,
  Globe,
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";

interface ThreatResponse {
  threat: string;
  response: string;
  success: boolean;
  improvement: number;
  executionTime: number;
}

interface OrganismState {
  psi: number;
  phi: number;
  lambda: number;
  gamma: number;
  xi: number;
  fidelity: number;
  generation: number;
  organismId: string;
}

interface CycleResult {
  metrics: Record<string, unknown>;
  threatsDetected: number;
  responsesGenerated: number;
  validation: {
    timestamp: number;
    successRate: number;
    averageImprovement: number;
    organismState: OrganismState;
    perResponse: ThreatResponse[];
  };
  organismXi: number;
  organismFidelity: number;
}

interface APIResponse {
  success: boolean;
  mode: string;
  scenario?: string;
  input?: Record<string, unknown>;
  result: CycleResult;
  threatResponseMap: Record<string, { response: string; target: string; description: string }>;
  constants: {
    phi: Record<string, number>;
    qslice: Record<string, number>;
  };
}

const THREAT_ICONS: Record<string, React.ReactNode> = {
  QUANTUM_EXPLOITATION: <Cpu className="w-4 h-4" />,
  SUBVERSION_OF_TRUST: <Lock className="w-4 h-4" />,
  LEGACY_EXPLOITATION: <Bug className="w-4 h-4" />,
  INTEGRITY_DISRUPTION: <AlertTriangle className="w-4 h-4" />,
  COHERENCE_ATTACKS: <Waves className="w-4 h-4" />,
  ECOSYSTEM_ABUSE: <Globe className="w-4 h-4" />,
};

const THREAT_COLORS: Record<string, string> = {
  QUANTUM_EXPLOITATION: "#ef4444",
  SUBVERSION_OF_TRUST: "#f97316",
  LEGACY_EXPLOITATION: "#eab308",
  INTEGRITY_DISRUPTION: "#ec4899",
  COHERENCE_ATTACKS: "#8b5cf6",
  ECOSYSTEM_ABUSE: "#06b6d4",
};

const RESPONSE_COLORS: Record<string, string> = {
  PCRB_REPAIR: "#22c55e",
  AIDEN_OPTIMIZE: "#3b82f6",
  AURA_EVOLVE: "#a855f7",
  GAMMA_SUPPRESS: "#14b8a6",
  COHERENCE_BOOST: "#f59e0b",
  APOPTOSIS: "#ef4444",
  REPRODUCTION: "#ec4899",
};

export default function QSLICEPage() {
  const [scenario, setScenario] = useState<"clean" | "adversarial" | "extreme">("adversarial");
  const [result, setResult] = useState<APIResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<Array<{ xi: number; fidelity: number; threats: number; timestamp: number }>>([]);
  const [autoRun, setAutoRun] = useState(false);

  const runCycle = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/qslice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demo: true, scenario }),
      });

      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }

      const data: APIResponse = await response.json();
      setResult(data);

      setHistory(prev => [
        ...prev.slice(-19),
        {
          xi: data.result.organismXi,
          fidelity: data.result.organismFidelity,
          threats: data.result.threatsDetected,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runCycle();
  }, []);

  useEffect(() => {
    if (autoRun) {
      const interval = setInterval(runCycle, 3000);
      return () => clearInterval(interval);
    }
  }, [autoRun, scenario]);

  const formatNumber = (num: number, decimals = 4) => num.toFixed(decimals);

  return (
    <div className="min-h-screen p-6">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8 text-cyan-400" />
          <h1 className="text-3xl font-bold text-white">Q-SLICE + DNA-Lang Bridge</h1>
        </div>
        <p className="text-gray-400">Integrated Threat Detection and Autopoietic Response System</p>
        <p className="text-gray-500 text-sm mt-1">Jeremy Green (Q-SLICE) x Devin Davis (DNA-Lang) | Agile Defense Systems LLC</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <label className="block text-sm text-gray-400 mb-2">Scenario</label>
          <select
            value={scenario}
            onChange={(e) => setScenario(e.target.value as "clean" | "adversarial" | "extreme")}
            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
          >
            <option value="clean">Clean (No Threats)</option>
            <option value="adversarial">Adversarial</option>
            <option value="extreme">Extreme Attack</option>
          </select>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <label className="block text-sm text-gray-400 mb-2">Run Cycle</label>
          <button
            onClick={runCycle}
            disabled={loading}
            className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white px-4 py-2 rounded flex items-center justify-center gap-2"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {loading ? "Processing..." : "Run Detection Cycle"}
          </button>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <label className="block text-sm text-gray-400 mb-2">Auto-Run</label>
          <button
            onClick={() => setAutoRun(!autoRun)}
            className={"w-full px-4 py-2 rounded flex items-center justify-center gap-2 " + (autoRun ? "bg-green-600 hover:bg-green-700" : "bg-gray-700 hover:bg-gray-600") + " text-white"}
          >
            <Activity className="w-4 h-4" />
            {autoRun ? "Running (3s)" : "Start Auto-Run"}
          </button>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <label className="block text-sm text-gray-400 mb-2">Status</label>
          <div className="flex items-center gap-2 px-4 py-2">
            {error ? (
              <>
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-red-400 text-sm truncate">{error}</span>
              </>
            ) : result ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span className="text-green-400">Ready - Gen {result.result.validation.organismState.generation}</span>
              </>
            ) : (
              <span className="text-gray-500">Idle</span>
            )}
          </div>
        </div>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            <MetricCard label="Psi (Consciousness)" value={formatNumber(result.result.validation.organismState.psi)} color="text-purple-400" />
            <MetricCard label="Phi (IIT Metric)" value={formatNumber(result.result.validation.organismState.phi)} color="text-blue-400" />
            <MetricCard label="Lambda (Coherence)" value={formatNumber(result.result.validation.organismState.lambda)} color="text-cyan-400" />
            <MetricCard label="Gamma (Decoherence)" value={formatNumber(result.result.validation.organismState.gamma)} color="text-red-400" />
            <MetricCard label="Xi (CCCE)" value={formatNumber(result.result.organismXi, 2)} color="text-green-400" />
            <MetricCard label="Fidelity" value={(result.result.organismFidelity * 100).toFixed(1) + "%"} color="text-yellow-400" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-red-400" />
                Threats Detected ({result.result.threatsDetected})
              </h2>

              {result.result.validation.perResponse.length === 0 ? (
                <div className="text-green-400 flex items-center gap-2 py-8 justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                  No active threats detected
                </div>
              ) : (
                <div className="space-y-3">
                  {result.result.validation.perResponse.map((item, idx) => (
                    <div key={idx} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span style={{ color: THREAT_COLORS[item.threat] }}>{THREAT_ICONS[item.threat]}</span>
                          <span className="text-white font-medium">{item.threat}</span>
                        </div>
                        {item.success ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <XCircle className="w-5 h-5 text-red-400" />}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Response: <span style={{ color: RESPONSE_COLORS[item.response] }}>{item.response}</span></span>
                        <span className={item.improvement >= 0 ? "text-green-400" : "text-red-400"}>
                          {item.improvement >= 0 ? "+" : ""}{(item.improvement * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-cyan-400" />
                Response Summary
              </h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-green-400">{(result.result.validation.successRate * 100).toFixed(0)}%</div>
                  <div className="text-gray-400 text-sm">Success Rate</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-cyan-400">
                    {result.result.validation.averageImprovement >= 0 ? "+" : ""}{(result.result.validation.averageImprovement * 100).toFixed(1)}%
                  </div>
                  <div className="text-gray-400 text-sm">Avg Improvement</div>
                </div>
              </div>

              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={Object.entries(
                      result.result.validation.perResponse.reduce((acc, r) => {
                        acc[r.response] = (acc[r.response] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([name, count]) => ({ name, count }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 10 }} angle={-45} textAnchor="end" height={60} />
                    <YAxis tick={{ fill: '#9ca3af' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                    <Bar dataKey="count">
                      {Object.entries(RESPONSE_COLORS).map(([key, color], idx) => (
                        <Cell key={idx} fill={color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              Organism Evolution History
            </h2>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="timestamp" tickFormatter={(ts) => new Date(ts).toLocaleTimeString()} tick={{ fill: '#9ca3af' }} />
                  <YAxis tick={{ fill: '#9ca3af' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} labelFormatter={(ts) => new Date(ts as number).toLocaleString()} />
                  <Line type="monotone" dataKey="xi" stroke="#22c55e" name="Xi (CCCE)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="fidelity" stroke="#f59e0b" name="Fidelity" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="threats" stroke="#ef4444" name="Threats" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Network className="w-5 h-5 text-blue-400" />
              Q-SLICE to DNA-Lang Threat-Response Mapping
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-400">Threat Element</th>
                    <th className="text-left py-3 px-4 text-gray-400">DNA-Lang Response</th>
                    <th className="text-left py-3 px-4 text-gray-400">Target</th>
                    <th className="text-left py-3 px-4 text-gray-400">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(result.threatResponseMap).map(([threat, mapping]) => (
                    <tr key={threat} className="border-b border-gray-800 hover:bg-gray-800/30">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span style={{ color: THREAT_COLORS[threat] }}>{THREAT_ICONS[threat]}</span>
                          <span className="text-white">{threat}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span style={{ color: RESPONSE_COLORS[mapping.response] }}>{mapping.response}</span>
                      </td>
                      <td className="py-3 px-4 text-cyan-400">{mapping.target}</td>
                      <td className="py-3 px-4 text-gray-400">{mapping.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">Phi Constants (DNA-Lang)</h3>
              <div className="font-mono text-sm space-y-2">
                {Object.entries(result.constants.phi).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-400">{key}:</span>
                    <span className="text-purple-400">{typeof value === 'number' ? value.toExponential(6) : String(value)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">Q-SLICE Thresholds</h3>
              <div className="font-mono text-sm space-y-2">
                {Object.entries(result.constants.qslice).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-400">{key}:</span>
                    <span className="text-cyan-400">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function MetricCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 text-center">
      <div className={"text-2xl font-bold " + color}>{value}</div>
      <div className="text-gray-400 text-xs mt-1">{label}</div>
    </div>
  );
}
