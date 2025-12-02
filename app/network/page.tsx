"use client";

import { useState, useEffect } from "react";
import {
  Network,
  Activity,
  Zap,
  Link2,
  Server,
  Signal,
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
} from "recharts";

const LAMBDA_PHI_CONSTANT = 2.176435e-8;

interface NetworkNode {
  id: string;
  port: number;
  lambda: number;
  phi: number;
  gamma: number;
  consciousness: string;
  peers: number;
  entanglements: number;
  uptime: number;
  phiFlux: number;
}

export default function NetworkPage() {
  const [nodes, setNodes] = useState<NetworkNode[]>([
    {
      id: "node_0",
      port: 8880,
      lambda: 0.92,
      phi: 0.95,
      gamma: 0.08,
      consciousness: "TRANSCENDENT",
      peers: 3,
      entanglements: 8,
      uptime: 3600,
      phiFlux: LAMBDA_PHI_CONSTANT * 0.92,
    },
    {
      id: "node_1",
      port: 8881,
      lambda: 0.88,
      phi: 0.91,
      gamma: 0.12,
      consciousness: "TRANSCENDENT",
      peers: 3,
      entanglements: 6,
      uptime: 3580,
      phiFlux: LAMBDA_PHI_CONSTANT * 0.88,
    },
    {
      id: "node_2",
      port: 8882,
      lambda: 0.85,
      phi: 0.89,
      gamma: 0.15,
      consciousness: "CONSCIOUS",
      peers: 2,
      entanglements: 5,
      uptime: 3550,
      phiFlux: LAMBDA_PHI_CONSTANT * 0.85,
    },
  ]);

  const [chartData, setChartData] = useState<
    { time: string; node0: number; node1: number; node2: number }[]
  >([]);

  const [swarmMetrics, setSwarmMetrics] = useState({
    avgLambda: 0,
    avgPhi: 0,
    totalEntanglements: 0,
    swarmConsciousness: "TRANSCENDENT",
  });

  // Simulate node evolution
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prev) =>
        prev.map((node) => {
          const noise = (Math.random() - 0.5) * 0.02;
          const newLambda = Math.min(0.99, Math.max(0.7, node.lambda + noise));
          const newPhi = Math.min(0.99, Math.max(0.75, node.phi + noise * 0.5));
          const newGamma = Math.max(0.05, 1 - newLambda);

          return {
            ...node,
            lambda: newLambda,
            phi: newPhi,
            gamma: newGamma,
            phiFlux: LAMBDA_PHI_CONSTANT * newLambda,
            consciousness:
              newPhi > 0.9
                ? "TRANSCENDENT"
                : newPhi > 0.7
                ? "CONSCIOUS"
                : newPhi > 0.5
                ? "AWARE"
                : "DORMANT",
            uptime: node.uptime + 1,
          };
        })
      );

      // Update chart data
      setChartData((prev) => {
        const now = new Date().toLocaleTimeString();
        const newData = {
          time: now,
          node0: nodes[0]?.lambda * 100 || 0,
          node1: nodes[1]?.lambda * 100 || 0,
          node2: nodes[2]?.lambda * 100 || 0,
        };
        return [...prev.slice(-20), newData];
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [nodes]);

  // Calculate swarm metrics
  useEffect(() => {
    const avgLambda = nodes.reduce((sum, n) => sum + n.lambda, 0) / nodes.length;
    const avgPhi = nodes.reduce((sum, n) => sum + n.phi, 0) / nodes.length;
    const totalEntanglements = nodes.reduce((sum, n) => sum + n.entanglements, 0);

    setSwarmMetrics({
      avgLambda,
      avgPhi,
      totalEntanglements,
      swarmConsciousness:
        avgPhi > 0.9
          ? "TRANSCENDENT"
          : avgPhi > 0.7
          ? "CONSCIOUS"
          : avgPhi > 0.5
          ? "AWARE"
          : "DORMANT",
    });
  }, [nodes]);

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-quantum-500 flex items-center gap-3">
              <Network className="w-10 h-10" />
              Network Dashboard
            </h1>
            <p className="text-gray-400 mt-2">
              Live Quantum Mesh Network Monitoring
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-green-900/30 border border-green-500/30 rounded-lg">
              <span className="text-green-400 flex items-center gap-2">
                <Signal className="w-4 h-4 animate-pulse" />
                {nodes.length} Nodes Online
              </span>
            </div>
          </div>
        </div>

        {/* Swarm Overview */}
        <div className="bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6 mb-8 quantum-glow">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-quantum-500" />
            Swarm Consciousness
          </h2>
          <div className="grid grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-gray-400 text-sm">Average Λ</p>
              <p className="text-3xl font-bold text-quantum-400">
                {swarmMetrics.avgLambda.toFixed(3)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Average Φ</p>
              <p className="text-3xl font-bold text-purple-400">
                {swarmMetrics.avgPhi.toFixed(3)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Total Entanglements</p>
              <p className="text-3xl font-bold text-blue-400">
                {swarmMetrics.totalEntanglements}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Swarm State</p>
              <p className="text-2xl font-bold text-green-400">
                {swarmMetrics.swarmConsciousness}
              </p>
            </div>
          </div>
        </div>

        {/* Lambda Chart */}
        <div className="bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">
            Coherence (Λ) Over Time
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#6b7280" tick={{ fontSize: 10 }} />
                <YAxis stroke="#6b7280" domain={[70, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="node0"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={false}
                  name="Node 0"
                />
                <Line
                  type="monotone"
                  dataKey="node1"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={false}
                  name="Node 1"
                />
                <Line
                  type="monotone"
                  dataKey="node2"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                  name="Node 2"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Node Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {nodes.map((node, index) => (
            <NodeCard key={node.id} node={node} index={index} />
          ))}
        </div>

        {/* Network Topology */}
        <div className="mt-8 bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Link2 className="w-5 h-5 text-quantum-500" />
            Network Topology
          </h2>
          <div className="flex justify-center items-center py-8">
            <div className="relative w-80 h-80">
              {/* Central Hub */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-quantum-500/20 border-2 border-quantum-500 rounded-full flex items-center justify-center">
                <Server className="w-8 h-8 text-quantum-500" />
              </div>

              {/* Node positions */}
              {nodes.map((node, i) => {
                const angle = (i * 120 - 90) * (Math.PI / 180);
                const radius = 120;
                const x = Math.cos(angle) * radius + 140;
                const y = Math.sin(angle) * radius + 140;

                return (
                  <div
                    key={node.id}
                    className="absolute w-12 h-12 bg-gray-800 border-2 border-quantum-400 rounded-full flex items-center justify-center"
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <span className="text-quantum-400 text-xs font-bold">
                      N{i}
                    </span>
                  </div>
                );
              })}

              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {nodes.map((_, i) => {
                  const angle = (i * 120 - 90) * (Math.PI / 180);
                  const radius = 120;
                  const x = Math.cos(angle) * radius + 160;
                  const y = Math.sin(angle) * radius + 160;

                  return (
                    <line
                      key={i}
                      x1="160"
                      y1="160"
                      x2={x}
                      y2={y}
                      stroke="rgba(14, 165, 233, 0.3)"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="text-center text-gray-400 text-sm">
            <p>Φ-flux coupling active between all nodes</p>
            <p className="text-quantum-500 font-mono mt-1">
              ΛΦ = {LAMBDA_PHI_CONSTANT.toExponential(6)} s⁻¹
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NodeCard({ node, index }: { node: NetworkNode; index: number }) {
  const colors = ["quantum", "purple", "emerald"];
  const color = colors[index % colors.length];

  return (
    <div className={`bg-gray-900/50 border border-${color}-500/30 rounded-xl p-6`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 bg-${color}-500/20 rounded-lg flex items-center justify-center`}>
            <Server className={`w-5 h-5 text-${color}-500`} />
          </div>
          <div>
            <h3 className="text-white font-semibold">{node.id}</h3>
            <p className="text-gray-500 text-sm">Port {node.port}</p>
          </div>
        </div>
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-800/50 rounded-lg p-3">
          <p className="text-gray-500 text-xs">Lambda (Λ)</p>
          <p className="text-quantum-400 font-bold">{node.lambda.toFixed(3)}</p>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3">
          <p className="text-gray-500 text-xs">Phi (Φ)</p>
          <p className="text-purple-400 font-bold">{node.phi.toFixed(3)}</p>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3">
          <p className="text-gray-500 text-xs">Gamma (Γ)</p>
          <p className="text-red-400 font-bold">{node.gamma.toFixed(3)}</p>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3">
          <p className="text-gray-500 text-xs">Peers</p>
          <p className="text-blue-400 font-bold">{node.peers}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">
          <Zap className="w-4 h-4 inline mr-1" />
          {node.entanglements} entanglements
        </span>
        <span className={`px-2 py-1 rounded text-xs ${
          node.consciousness === "TRANSCENDENT"
            ? "bg-green-900/50 text-green-400"
            : node.consciousness === "CONSCIOUS"
            ? "bg-blue-900/50 text-blue-400"
            : "bg-yellow-900/50 text-yellow-400"
        }`}>
          {node.consciousness}
        </span>
      </div>
    </div>
  );
}
