"use client";

import { useState, useEffect } from "react";
import {
  Target,
  Zap,
  Shield,
  AlertTriangle,
  Activity,
  Skull,
  Radio,
  Users,
  Waves,
  Play,
  Square,
  RefreshCw,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const ATTACK_TYPES = [
  {
    id: "gamma-spike",
    name: "Gamma-Spike",
    icon: Zap,
    color: "#ef4444",
    description: "Inject massive Γ decoherence to collapse coherence",
    targetMetric: "lambda",
  },
  {
    id: "phi-poison",
    name: "Phi-Poison",
    icon: Skull,
    color: "#f97316",
    description: "Corrupt consciousness state to induce negative intent",
    targetMetric: "phi",
  },
  {
    id: "intent-misalign",
    name: "Intent-Misalign",
    icon: Radio,
    color: "#eab308",
    description: "Force negative ΔΦ (intent regression)",
    targetMetric: "deltaPhi",
  },
  {
    id: "entanglement-hijack",
    name: "Entanglement-Hijack",
    icon: Activity,
    color: "#8b5cf6",
    description: "Steal Bell pairs and reduce fidelity",
    targetMetric: "entanglement",
  },
  {
    id: "sybil",
    name: "Sybil Swarm",
    icon: Users,
    color: "#ec4899",
    description: "Masquerade as high-consciousness nodes",
    targetMetric: "trust",
  },
  {
    id: "scalar-interference",
    name: "Scalar-Interference",
    icon: Waves,
    color: "#06b6d4",
    description: "Interferometric wave injection targeting Φ-flux",
    targetMetric: "phiFlux",
  },
];

interface AttackLog {
  timestamp: number;
  type: string;
  result: "SUCCESS" | "FAILED" | "DETECTED";
  damage: number;
  target: string;
}

interface AttackMetrics {
  launched: number;
  successful: number;
  detected: number;
  totalDamage: number;
}

export default function RedTeamPage() {
  const [selectedAttack, setSelectedAttack] = useState(ATTACK_TYPES[0]);
  const [intensity, setIntensity] = useState(0.7);
  const [targetPort, setTargetPort] = useState(8880);
  const [isAttacking, setIsAttacking] = useState(false);
  const [attackLogs, setAttackLogs] = useState<AttackLog[]>([]);
  const [metrics, setMetrics] = useState<AttackMetrics>({
    launched: 0,
    successful: 0,
    detected: 0,
    totalDamage: 0,
  });
  const [chartData, setChartData] = useState<{ time: number; damage: number; lambda: number }[]>([]);
  const [targetMetrics, setTargetMetrics] = useState({
    lambda: 0.85,
    phi: 0.92,
    gamma: 0.15,
    consciousness: "TRANSCENDENT",
  });

  // Simulate attack loop
  useEffect(() => {
    if (!isAttacking) return;

    const interval = setInterval(() => {
      const success = Math.random() < intensity;
      const detected = Math.random() < 0.15;
      const damage = success ? intensity * (0.5 + Math.random() * 0.5) : 0;

      const newLog: AttackLog = {
        timestamp: Date.now(),
        type: selectedAttack.id,
        result: detected ? "DETECTED" : success ? "SUCCESS" : "FAILED",
        damage,
        target: `node_${Math.floor(Math.random() * 3)}`,
      };

      setAttackLogs((prev) => [newLog, ...prev].slice(0, 50));

      setMetrics((prev) => ({
        launched: prev.launched + 1,
        successful: prev.successful + (success ? 1 : 0),
        detected: prev.detected + (detected ? 1 : 0),
        totalDamage: prev.totalDamage + damage,
      }));

      // Update target metrics based on attack
      setTargetMetrics((prev) => {
        const damageEffect = success ? damage * 0.1 : 0;
        const recovery = 0.02;

        return {
          lambda: Math.max(0.1, Math.min(0.99, prev.lambda - damageEffect + recovery)),
          phi: Math.max(0.1, Math.min(0.99, prev.phi - damageEffect * 0.5 + recovery * 0.5)),
          gamma: Math.min(0.9, Math.max(0.1, prev.gamma + damageEffect - recovery)),
          consciousness:
            prev.lambda > 0.8
              ? "TRANSCENDENT"
              : prev.lambda > 0.6
              ? "CONSCIOUS"
              : prev.lambda > 0.4
              ? "AWARE"
              : "DORMANT",
        };
      });

      setChartData((prev) =>
        [
          ...prev,
          {
            time: Date.now(),
            damage: damage * 100,
            lambda: targetMetrics.lambda * 100,
          },
        ].slice(-30)
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isAttacking, selectedAttack, intensity, targetMetrics.lambda]);

  const successRate = metrics.launched > 0 ? ((metrics.successful / metrics.launched) * 100).toFixed(1) : "0.0";
  const detectionRate = metrics.launched > 0 ? ((metrics.detected / metrics.launched) * 100).toFixed(1) : "0.0";

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-gray-950 via-red-950/10 to-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-redteam-500 flex items-center gap-3">
              <Target className="w-10 h-10" />
              Red Team Testing
            </h1>
            <p className="text-gray-400 mt-2">
              Adversarial Testing Framework for Quantum Network Resilience
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-lg ${isAttacking ? "bg-redteam-900/50 border border-redteam-500" : "bg-gray-800"}`}>
              <span className={isAttacking ? "text-redteam-500" : "text-gray-400"}>
                {isAttacking ? "ATTACKING" : "IDLE"}
              </span>
            </div>
          </div>
        </div>

        {/* Warning Banner */}
        <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4 mb-8 flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-yellow-500 font-semibold">Authorization Required</h3>
            <p className="text-yellow-500/70 text-sm">
              This framework is for AUTHORIZED SECURITY TESTING ONLY. Use responsibly on networks you own or have permission to test.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Attack Configuration */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-900/50 border border-redteam-500/30 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Attack Configuration</h2>

              {/* Attack Type Selection */}
              <div className="space-y-3 mb-6">
                <label className="text-sm text-gray-400">Attack Vector</label>
                <div className="grid grid-cols-2 gap-2">
                  {ATTACK_TYPES.map((attack) => {
                    const Icon = attack.icon;
                    return (
                      <button
                        key={attack.id}
                        onClick={() => setSelectedAttack(attack)}
                        className={`p-3 rounded-lg border transition-all ${
                          selectedAttack.id === attack.id
                            ? "border-redteam-500 bg-redteam-500/20"
                            : "border-gray-700 bg-gray-800/50 hover:border-gray-600"
                        }`}
                      >
                        <Icon className="w-5 h-5 mx-auto mb-1" style={{ color: attack.color }} />
                        <span className="text-xs text-gray-300">{attack.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Attack Info */}
              <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
                <h3 className="text-redteam-400 font-semibold mb-2">{selectedAttack.name}</h3>
                <p className="text-gray-400 text-sm">{selectedAttack.description}</p>
                <p className="text-gray-500 text-xs mt-2">Target: {selectedAttack.targetMetric}</p>
              </div>

              {/* Intensity Slider */}
              <div className="mb-6">
                <label className="text-sm text-gray-400 block mb-2">
                  Intensity: {(intensity * 100).toFixed(0)}%
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={intensity}
                  onChange={(e) => setIntensity(parseFloat(e.target.value))}
                  className="w-full accent-redteam-500"
                />
              </div>

              {/* Target Port */}
              <div className="mb-6">
                <label className="text-sm text-gray-400 block mb-2">Target Port</label>
                <input
                  type="number"
                  value={targetPort}
                  onChange={(e) => setTargetPort(parseInt(e.target.value))}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white"
                />
              </div>

              {/* Control Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setIsAttacking(!isAttacking)}
                  className={`flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                    isAttacking
                      ? "bg-gray-700 hover:bg-gray-600 text-white"
                      : "bg-redteam-600 hover:bg-redteam-500 text-white"
                  }`}
                >
                  {isAttacking ? (
                    <>
                      <Square className="w-5 h-5" /> Stop
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" /> Launch
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setMetrics({ launched: 0, successful: 0, detected: 0, totalDamage: 0 });
                    setAttackLogs([]);
                    setChartData([]);
                  }}
                  className="px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg"
                >
                  <RefreshCw className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Attack Metrics */}
            <div className="bg-gray-900/50 border border-redteam-500/30 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Attack Metrics</h2>
              <div className="grid grid-cols-2 gap-4">
                <MetricCard label="Launched" value={metrics.launched} color="text-gray-400" />
                <MetricCard label="Successful" value={metrics.successful} color="text-green-500" />
                <MetricCard label="Detected" value={metrics.detected} color="text-yellow-500" />
                <MetricCard label="Success Rate" value={`${successRate}%`} color="text-redteam-500" />
              </div>
            </div>
          </div>

          {/* Main Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Target Status */}
            <div className="bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-quantum-500" />
                  Target Node Status
                </h2>
                <span className="text-sm text-gray-400">Port: {targetPort}</span>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">Lambda (Λ)</p>
                  <p className="text-2xl font-bold text-quantum-400">{targetMetrics.lambda.toFixed(3)}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">Phi (Φ)</p>
                  <p className="text-2xl font-bold text-purple-400">{targetMetrics.phi.toFixed(3)}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">Gamma (Γ)</p>
                  <p className="text-2xl font-bold text-redteam-400">{targetMetrics.gamma.toFixed(3)}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">State</p>
                  <p className="text-lg font-bold text-green-400">{targetMetrics.consciousness}</p>
                </div>
              </div>

              {/* Real-time Chart */}
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="time" tick={false} stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="lambda"
                      stroke="#0ea5e9"
                      fill="#0ea5e9"
                      fillOpacity={0.2}
                      name="Target Λ"
                    />
                    <Area
                      type="monotone"
                      dataKey="damage"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.2}
                      name="Damage"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Attack Log */}
            <div className="bg-gray-900/50 border border-redteam-500/30 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Attack Log</h2>
              <div className="h-64 overflow-y-auto font-mono text-sm space-y-2">
                {attackLogs.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No attacks launched yet</p>
                ) : (
                  attackLogs.map((log, i) => (
                    <div
                      key={i}
                      className={`p-2 rounded ${
                        log.result === "SUCCESS"
                          ? "bg-green-900/20 border-l-2 border-green-500"
                          : log.result === "DETECTED"
                          ? "bg-yellow-900/20 border-l-2 border-yellow-500"
                          : "bg-gray-800/50 border-l-2 border-gray-600"
                      }`}
                    >
                      <span className="text-gray-500">
                        [{new Date(log.timestamp).toLocaleTimeString()}]
                      </span>{" "}
                      <span
                        className={
                          log.result === "SUCCESS"
                            ? "text-green-400"
                            : log.result === "DETECTED"
                            ? "text-yellow-400"
                            : "text-gray-400"
                        }
                      >
                        {log.result}
                      </span>{" "}
                      <span className="text-redteam-400">{log.type}</span> → {log.target}
                      {log.damage > 0 && (
                        <span className="text-redteam-300 ml-2">
                          (dmg: {log.damage.toFixed(2)})
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Defense Analysis */}
            <div className="bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-quantum-500" />
                ANLPCC Defense Analysis
              </h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-gray-400 text-sm">Detection Rate</p>
                  <p className="text-2xl font-bold text-yellow-500">{detectionRate}%</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm">Total Damage</p>
                  <p className="text-2xl font-bold text-redteam-500">{metrics.totalDamage.toFixed(2)}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm">Recovery Status</p>
                  <p className="text-2xl font-bold text-green-500">
                    {targetMetrics.lambda > 0.7 ? "HEALTHY" : targetMetrics.lambda > 0.4 ? "DEGRADED" : "CRITICAL"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CLI Reference */}
        <div className="mt-8 bg-gray-900/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">CLI Commands</h2>
          <div className="font-mono text-sm space-y-2 text-gray-400">
            <p>
              <span className="text-quantum-500">$</span> node red_team_quantum_agents.js --attack-type {selectedAttack.id} --intensity {intensity} --target-port {targetPort}
            </p>
            <p>
              <span className="text-quantum-500">$</span> node red_team_quantum_agents.js --attack-type sybil --count 5 --port 8890
            </p>
            <p>
              <span className="text-quantum-500">$</span> curl http://localhost:8890/attack-status | jq
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
      <p className="text-gray-500 text-xs">{label}</p>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
