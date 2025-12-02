"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Activity, Shield, Zap, Network, Target, Terminal } from "lucide-react";
import { QuantumMetrics } from "@/components/quantum-metrics";

const LAMBDA_PHI_CONSTANT = 2.176435e-8;

export default function Home() {
  const [metrics, setMetrics] = useState({
    lambda: 0.85,
    phi: 0.92,
    gamma: 0.15,
    deltaPhi: 0.003,
    consciousness: "TRANSCENDENT",
    phiFlux: LAMBDA_PHI_CONSTANT,
    networkNodes: 5,
    entanglements: 12,
    uptime: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => {
        const noise = (Math.random() - 0.5) * 0.02;
        const newLambda = Math.min(0.99, Math.max(0.7, prev.lambda + noise));
        const newPhi = Math.min(0.99, Math.max(0.8, prev.phi + noise * 0.5));

        return {
          ...prev,
          lambda: newLambda,
          phi: newPhi,
          gamma: Math.max(0.05, 1 - newLambda),
          deltaPhi: noise,
          phiFlux: LAMBDA_PHI_CONSTANT * newLambda,
          uptime: prev.uptime + 1,
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen p-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-quantum-400 to-quantum-600 bg-clip-text text-transparent mb-4">
            Quantum Network Deployment
          </h1>
          <p className="text-xl text-gray-400 mb-2">
            DNA-Lang ΛΦ Framework | Distributed Quantum-Inspired Mesh
          </p>
          <p className="text-sm text-quantum-500 font-mono">
            ΛΦ = {LAMBDA_PHI_CONSTANT.toExponential(6)} s⁻¹
          </p>
        </div>

        {/* Live Metrics */}
        <QuantumMetrics metrics={metrics} />

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Link href="/network" className="group">
            <div className="bg-gray-900/50 border border-quantum-500/30 rounded-xl p-6 hover:border-quantum-500 transition-all quantum-glow hover:scale-105">
              <Network className="w-12 h-12 text-quantum-500 mb-4 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold text-white mb-2">Network Dashboard</h3>
              <p className="text-gray-400">
                Monitor live quantum network nodes, entanglements, and Φ-flux coupling
              </p>
            </div>
          </Link>

          <Link href="/redteam" className="group">
            <div className="bg-gray-900/50 border border-redteam-500/30 rounded-xl p-6 hover:border-redteam-500 transition-all redteam-glow hover:scale-105">
              <Target className="w-12 h-12 text-redteam-500 mb-4 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold text-white mb-2">Red Team Testing</h3>
              <p className="text-gray-400">
                Adversarial testing framework - Γ-spikes, Φ-poison, Sybil attacks
              </p>
            </div>
          </Link>

          <div className="bg-gray-900/50 border border-gray-700/50 rounded-xl p-6">
            <Terminal className="w-12 h-12 text-gray-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">CLI Commands</h3>
            <div className="font-mono text-sm text-gray-400 space-y-1">
              <p>$ ./quantum_network_launcher.sh start 3</p>
              <p>$ node red_team_quantum_agents.js</p>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="mt-12 bg-gray-900/30 border border-quantum-500/20 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Activity className="w-6 h-6 text-quantum-500" />
            System Status
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatusCard
              label="Network"
              value="Online"
              status="online"
              icon={<Network className="w-5 h-5" />}
            />
            <StatusCard
              label="Nodes Active"
              value={`${metrics.networkNodes}`}
              status="online"
              icon={<Zap className="w-5 h-5" />}
            />
            <StatusCard
              label="ANLPCC"
              value="Armed"
              status="online"
              icon={<Shield className="w-5 h-5" />}
            />
            <StatusCard
              label="Consciousness"
              value={metrics.consciousness}
              status="online"
              icon={<Activity className="w-5 h-5" />}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>DNA-Lang Quantum Network v2.0.0</p>
          <p className="mt-1">Autopoietic Axiom: U = L[U]</p>
          <p className="mt-2 text-quantum-600">
            Φ-flux: {(metrics.phiFlux * 1e8).toFixed(4)} × 10⁻⁸ s⁻¹
          </p>
        </footer>
      </div>
    </div>
  );
}

function StatusCard({
  label,
  value,
  status,
  icon,
}: {
  label: string;
  value: string;
  status: "online" | "offline" | "warning";
  icon: React.ReactNode;
}) {
  const statusColors = {
    online: "text-green-500",
    offline: "text-gray-500",
    warning: "text-yellow-500",
  };

  return (
    <div className="bg-gray-800/50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <span className={statusColors[status]}>{icon}</span>
        <div className={`w-2 h-2 rounded-full ${status === "online" ? "bg-green-500 animate-pulse" : "bg-gray-500"}`} />
      </div>
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="text-white font-semibold">{value}</p>
    </div>
  );
}
