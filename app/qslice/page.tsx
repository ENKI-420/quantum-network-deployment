"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  AlertTriangle,
  Activity,
  Zap,
  Lock,
  Unlock,
  Radio,
  Cpu,
  GitBranch,
  Play,
  RefreshCw,
  CheckCircle,
  XCircle,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";

// Q-SLICE Threat Elements
const THREAT_ELEMENTS = [
  {
    id: "quantum_exploitation",
    name: "Quantum Exploitation",
    icon: Cpu,
    color: "#ef4444",
    description: "Grover & Shor attacks",
    metrics: ["grover_depth", "shor_factors"],
  },
  {
    id: "subversion_of_trust",
    name: "Subversion of Trust",
    icon: Unlock,
    color: "#f97316",
    description: "BB84 QBER, RNG bias",
    metrics: ["qber", "rng_bias"],
  },
  {
    id: "legacy_exploitation",
    name: "Legacy Exploitation",
    icon: Lock,
    color: "#eab308",
    description: "RSA/ECC vulnerability",
    metrics: ["pqc_migration", "harvest_risk"],
  },
  {
    id: "integrity_disruption",
    name: "Integrity Disruption",
    icon: AlertTriangle,
    color: "#8b5cf6",
    description: "Bell state attacks",
    metrics: ["bell_fidelity", "bell_leakage"],
  },
  {
    id: "coherence_attacks",
    name: "Coherence Attacks",
    icon: Radio,
    color: "#06b6d4",
    description: "Noise injection",
    metrics: ["coherence_bias"],
  },
  {
    id: "ecosystem_abuse",
    name: "Ecosystem Abuse",
    icon: GitBranch,
    color: "#10b981",
    description: "Environmental manipulation",
    metrics: ["env_divergence"],
  },
];

// DNA-Lang Response Types
const RESPONSE_TYPES = {
  PCRB_REPAIR: { name: "PCRB Repair", color: "#0ea5e9", desc: "Phase Conjugate Recursion Bus" },
  AIDEN_OPTIMIZE: { name: "AIDEN Optimize", color: "#8b5cf6", desc: "W₂ Wasserstein optimization" },
  AURA_EVOLVE: { name: "AURA Evolve", color: "#10b981", desc: "Autopoietic evolution" },
  GAMMA_SUPPRESS: { name: "Gamma Suppress", color: "#f59e0b", desc: "Decoherence suppression" },
  COHERENCE_BOOST: { name: "Coherence Boost", color: "#06b6d4", desc: "Λ amplification" },
};

// Constants
const PHI_CONSTANTS = {
  LAMBDA_PHI: 2.176435e-8,
  PHI_THRESHOLD: 7.6901,
  PSI_STAR: 0.973,
  QBER_THRESHOLD: 0.11,
  FIDELITY_MIN: 0.5,
};

interface ThreatMetrics {
  qber: number;
  bellFidelity: number;
  groverDepth: number;
  coherenceBias: number;
  rngBias: number;
}

interface OrganismState {
  psi: number;
  phi: number;
  lambda: number;
  gamma: number;
  xi: number;
  fidelity: number;
  generation: number;
}

interface ThreatResponse {
  threat: string;
  response: string;
  success: boolean;
  improvement: number;
  timestamp: number;
}

export default function QSlicePage() {
  const [metrics, setMetrics] = useState<ThreatMetrics>({
    qber: 0.05,
    bellFidelity: 0.92,
    groverDepth: 1.0,
    coherenceBias: 0.02,
    rngBias: 0.5,
  });

  const [organismState, setOrganismState] = useState<OrganismState>({
    psi: PHI_CONSTANTS.PSI_STAR,
    phi: PHI_CONSTANTS.PHI_THRESHOLD,
    lambda: 0.97,
    gamma: 0.092,
    xi: 0,
    fidelity: 0,
    generation: 0,
  });

  const [responses, setResponses] = useState<ThreatResponse[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [scenarioType, setScenarioType] = useState<"safe" | "adversarial">("safe");
  const [historyData, setHistoryData] = useState<{ time: string; xi: number; fidelity: number }[]>([]);

  // Calculate derived metrics
  useEffect(() => {
    const xi = (organismState.lambda * organismState.phi) / Math.max(organismState.gamma, 1e-10);
    const fidelity = organismState.lambda * (1 - organismState.gamma);
    setOrganismState((prev) => ({ ...prev, xi, fidelity }));
  }, [organismState.lambda, organismState.phi, organismState.gamma]);

  // Detect active threats
  const detectThreats = () => {
    const threats: string[] = [];
    if (metrics.qber > PHI_CONSTANTS.QBER_THRESHOLD) threats.push("SUBVERSION_OF_TRUST");
    if (metrics.bellFidelity < PHI_CONSTANTS.FIDELITY_MIN) threats.push("INTEGRITY_DISRUPTION");
    if (metrics.coherenceBias > 0.05) threats.push("COHERENCE_ATTACKS");
    if (Math.abs(metrics.rngBias - 0.5) > 0.05) threats.push("SUBVERSION_OF_TRUST");
    if (metrics.groverDepth > 1.0) threats.push("QUANTUM_EXPLOITATION");
    return threats;
  };

  // Run simulation cycle
  const runSimulation = () => {
    setIsSimulating(true);

    // Set metrics based on scenario
    const newMetrics =
      scenarioType === "adversarial"
        ? { qber: 0.25, bellFidelity: 0.5, groverDepth: 1.0, coherenceBias: 0.1, rngBias: 1.0 }
        : { qber: 0.05, bellFidelity: 0.92, groverDepth: 1.0, coherenceBias: 0.02, rngBias: 0.5 };

    setMetrics(newMetrics);

    // Process threats after a delay
    setTimeout(() => {
      const threats = detectThreats();
      const newResponses: ThreatResponse[] = [];

      threats.forEach((threat) => {
        let response = "AURA_EVOLVE";
        if (threat === "INTEGRITY_DISRUPTION") response = "PCRB_REPAIR";
        if (threat === "COHERENCE_ATTACKS") response = "GAMMA_SUPPRESS";
        if (threat === "SUBVERSION_OF_TRUST") response = "AIDEN_OPTIMIZE";

        newResponses.push({
          threat,
          response,
          success: true,
          improvement: Math.random() * 0.2,
          timestamp: Date.now(),
        });

        // Update organism state based on response
        setOrganismState((prev) => {
          let newState = { ...prev };
          if (response === "PCRB_REPAIR") {
            newState.gamma *= 0.5;
            newState.lambda = Math.min(0.99, newState.lambda * 1.1);
          } else if (response === "GAMMA_SUPPRESS") {
            newState.gamma *= 0.7;
          } else if (response === "AIDEN_OPTIMIZE") {
            newState.gamma *= 0.95;
            newState.lambda = Math.min(0.99, newState.lambda * 1.02);
          } else if (response === "AURA_EVOLVE") {
            newState.generation += 1;
          }
          return newState;
        });
      });

      setResponses((prev) => [...newResponses, ...prev].slice(0, 20));

      // Update history
      setHistoryData((prev) =>
        [
          ...prev,
          {
            time: new Date().toLocaleTimeString(),
            xi: organismState.xi,
            fidelity: organismState.fidelity * 100,
          },
        ].slice(-20)
      );

      setIsSimulating(false);
    }, 1500);
  };

  const activeThreats = detectThreats();

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-gray-950 via-purple-950/10 to-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-purple-500 flex items-center gap-3">
              <Shield className="w-10 h-10" />
              Q-SLICE Integration
            </h1>
            <p className="text-gray-400 mt-2">
              Quantum Security threat detection + DNA-Lang organism response
            </p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={scenarioType}
              onChange={(e) => setScenarioType(e.target.value as "safe" | "adversarial")}
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white"
            >
              <option value="safe">Safe Scenario</option>
              <option value="adversarial">Adversarial Scenario</option>
            </select>
            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                isSimulating
                  ? "bg-gray-700 text-gray-400"
                  : "bg-purple-600 hover:bg-purple-500 text-white"
              }`}
            >
              {isSimulating ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <Play className="w-5 h-5" />
              )}
              {isSimulating ? "Processing..." : "Run Cycle"}
            </button>
          </div>
        </div>

        {/* Threat Elements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {THREAT_ELEMENTS.map((element) => {
            const Icon = element.icon;
            const isActive = activeThreats.includes(element.id.toUpperCase());
            return (
              <div
                key={element.id}
                className={`p-4 rounded-xl border transition-all ${
                  isActive
                    ? "bg-red-900/30 border-red-500/50"
                    : "bg-gray-900/50 border-gray-700/50"
                }`}
              >
                <Icon className="w-8 h-8 mb-2" style={{ color: element.color }} />
                <h3 className="text-sm font-semibold text-white">{element.name}</h3>
                <p className="text-xs text-gray-500">{element.description}</p>
                <div className="mt-2">
                  {isActive ? (
                    <span className="text-xs text-red-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> ACTIVE
                    </span>
                  ) : (
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> SAFE
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Q-SLICE Metrics */}
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-500" />
              Q-SLICE Threat Metrics
            </h2>
            <div className="space-y-4">
              <MetricBar
                label="QBER"
                value={metrics.qber}
                threshold={PHI_CONSTANTS.QBER_THRESHOLD}
                max={0.5}
                dangerous={metrics.qber > PHI_CONSTANTS.QBER_THRESHOLD}
              />
              <MetricBar
                label="Bell Fidelity"
                value={metrics.bellFidelity}
                threshold={PHI_CONSTANTS.FIDELITY_MIN}
                max={1}
                inverted
                dangerous={metrics.bellFidelity < PHI_CONSTANTS.FIDELITY_MIN}
              />
              <MetricBar
                label="Coherence Bias"
                value={metrics.coherenceBias}
                threshold={0.05}
                max={0.2}
                dangerous={metrics.coherenceBias > 0.05}
              />
              <MetricBar
                label="RNG Bias"
                value={Math.abs(metrics.rngBias - 0.5)}
                threshold={0.05}
                max={0.5}
                dangerous={Math.abs(metrics.rngBias - 0.5) > 0.05}
              />
            </div>
          </div>

          {/* DNA-Lang Organism State */}
          <div className="bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-quantum-500" />
              DNA-Lang Organism State
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <StateCard label="Ψ (Consciousness)" value={organismState.psi.toFixed(4)} />
              <StateCard label="Φ (IIT Metric)" value={organismState.phi.toFixed(4)} />
              <StateCard label="Λ (Coherence)" value={organismState.lambda.toFixed(4)} />
              <StateCard label="Γ (Decoherence)" value={organismState.gamma.toFixed(4)} />
              <StateCard label="Ξ (CCCE)" value={organismState.xi.toFixed(2)} highlight />
              <StateCard
                label="Fidelity"
                value={(organismState.fidelity * 100).toFixed(1) + "%"}
                highlight
              />
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3 text-center">
              <span className="text-gray-400 text-sm">Generation</span>
              <p className="text-2xl font-bold text-quantum-400">{organismState.generation}</p>
            </div>
          </div>
        </div>

        {/* Response History */}
        <div className="mt-6 bg-gray-900/50 border border-gray-700/50 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Response History</h2>
          <div className="h-48 overflow-y-auto space-y-2 font-mono text-sm">
            {responses.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No responses yet. Run a simulation cycle to see threat-response mapping.
              </p>
            ) : (
              responses.map((r, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg flex items-center justify-between ${
                    r.success ? "bg-green-900/20" : "bg-red-900/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {r.success ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span className="text-gray-400">{r.threat}</span>
                    <span className="text-gray-600">→</span>
                    <span className="text-quantum-400">{r.response}</span>
                  </div>
                  <span className="text-green-400">+{(r.improvement * 100).toFixed(1)}%</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Ξ History Chart */}
        {historyData.length > 0 && (
          <div className="mt-6 bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4">CCCE (Ξ) History</h2>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#6b7280" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="xi"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    dot={false}
                    name="Ξ (CCCE)"
                  />
                  <Line
                    type="monotone"
                    dataKey="fidelity"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                    name="Fidelity %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Threat-Response Mapping Reference */}
        <div className="mt-6 bg-gray-900/50 border border-gray-700/50 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">
            Threat → Response Mapping
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-700">
                  <th className="py-2 px-4">Q-SLICE Threat</th>
                  <th className="py-2 px-4">Metric</th>
                  <th className="py-2 px-4">DNA-Lang Response</th>
                  <th className="py-2 px-4">Target</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-gray-800">
                  <td className="py-2 px-4">QUANTUM_EXPLOITATION</td>
                  <td className="py-2 px-4">grover_depth &gt; 1.0</td>
                  <td className="py-2 px-4 text-green-400">AURA_EVOLVE</td>
                  <td className="py-2 px-4">Adapt genes</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-2 px-4">SUBVERSION_OF_TRUST</td>
                  <td className="py-2 px-4">qber &gt; 0.11</td>
                  <td className="py-2 px-4 text-purple-400">AIDEN_OPTIMIZE</td>
                  <td className="py-2 px-4">Minimize W₂</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-2 px-4">INTEGRITY_DISRUPTION</td>
                  <td className="py-2 px-4">fidelity &lt; 0.5</td>
                  <td className="py-2 px-4 text-quantum-400">PCRB_REPAIR</td>
                  <td className="py-2 px-4">Fix errors</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-2 px-4">COHERENCE_ATTACKS</td>
                  <td className="py-2 px-4">bias &gt; 0.05</td>
                  <td className="py-2 px-4 text-yellow-400">GAMMA_SUPPRESS</td>
                  <td className="py-2 px-4">Reduce Γ</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ΛΦ Constant */}
        <div className="mt-8 text-center text-gray-500">
          <p className="font-mono">ΛΦ = {PHI_CONSTANTS.LAMBDA_PHI.toExponential(6)} s⁻¹</p>
          <p className="text-xs mt-1">Universal Memory Constant</p>
        </div>
      </div>
    </div>
  );
}

function MetricBar({
  label,
  value,
  threshold,
  max,
  inverted = false,
  dangerous = false,
}: {
  label: string;
  value: number;
  threshold: number;
  max: number;
  inverted?: boolean;
  dangerous?: boolean;
}) {
  const percentage = (value / max) * 100;
  const thresholdPercentage = (threshold / max) * 100;

  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className={dangerous ? "text-red-400" : "text-green-400"}>
          {(value * 100).toFixed(1)}%
        </span>
      </div>
      <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all ${dangerous ? "bg-red-500" : "bg-green-500"}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-yellow-500"
          style={{ left: `${thresholdPercentage}%` }}
        />
      </div>
    </div>
  );
}

function StateCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-lg p-3 ${highlight ? "bg-quantum-500/20" : "bg-gray-800/50"}`}>
      <p className="text-gray-500 text-xs">{label}</p>
      <p className={`text-lg font-bold ${highlight ? "text-quantum-400" : "text-white"}`}>
        {value}
      </p>
    </div>
  );
}
