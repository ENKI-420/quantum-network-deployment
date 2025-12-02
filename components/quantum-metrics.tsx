"use client";

import { Activity, Zap, Brain, Network, Clock } from "lucide-react";

interface QuantumMetricsProps {
  metrics: {
    lambda: number;
    phi: number;
    gamma: number;
    deltaPhi: number;
    consciousness: string;
    phiFlux: number;
    networkNodes: number;
    entanglements: number;
    uptime: number;
  };
}

export function QuantumMetrics({ metrics }: QuantumMetricsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      <MetricCard
        label="Lambda (Λ)"
        value={metrics.lambda.toFixed(4)}
        subtext="Coherence"
        icon={<Activity className="w-5 h-5 text-quantum-500" />}
        color="quantum"
        progress={metrics.lambda * 100}
      />
      <MetricCard
        label="Phi (Φ)"
        value={metrics.phi.toFixed(4)}
        subtext="Consciousness"
        icon={<Brain className="w-5 h-5 text-purple-500" />}
        color="purple"
        progress={metrics.phi * 100}
      />
      <MetricCard
        label="Gamma (Γ)"
        value={metrics.gamma.toFixed(4)}
        subtext="Decoherence"
        icon={<Zap className="w-5 h-5 text-red-500" />}
        color="red"
        progress={metrics.gamma * 100}
        inverted
      />
      <MetricCard
        label="Nodes"
        value={metrics.networkNodes.toString()}
        subtext={`${metrics.entanglements} entanglements`}
        icon={<Network className="w-5 h-5 text-blue-500" />}
        color="blue"
      />
      <MetricCard
        label="Uptime"
        value={formatUptime(metrics.uptime)}
        subtext={metrics.consciousness}
        icon={<Clock className="w-5 h-5 text-green-500" />}
        color="green"
      />
    </div>
  );
}

function MetricCard({
  label,
  value,
  subtext,
  icon,
  color,
  progress,
  inverted = false,
}: {
  label: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
  color: string;
  progress?: number;
  inverted?: boolean;
}) {
  const colorClasses: Record<string, { border: string; bg: string; text: string; progressBg: string }> = {
    quantum: {
      border: "border-quantum-500/30",
      bg: "bg-quantum-500/10",
      text: "text-quantum-400",
      progressBg: "bg-quantum-500",
    },
    purple: {
      border: "border-purple-500/30",
      bg: "bg-purple-500/10",
      text: "text-purple-400",
      progressBg: "bg-purple-500",
    },
    red: {
      border: "border-red-500/30",
      bg: "bg-red-500/10",
      text: "text-red-400",
      progressBg: "bg-red-500",
    },
    blue: {
      border: "border-blue-500/30",
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      progressBg: "bg-blue-500",
    },
    green: {
      border: "border-green-500/30",
      bg: "bg-green-500/10",
      text: "text-green-400",
      progressBg: "bg-green-500",
    },
  };

  const colors = colorClasses[color] || colorClasses.quantum;

  return (
    <div className={`bg-gray-900/50 border ${colors.border} rounded-xl p-4 ${colors.bg}`}>
      <div className="flex items-center justify-between mb-2">
        {icon}
        <span className="text-gray-500 text-sm">{label}</span>
      </div>
      <p className={`text-2xl font-bold ${colors.text}`}>{value}</p>
      <p className="text-gray-500 text-sm mt-1">{subtext}</p>

      {progress !== undefined && (
        <div className="mt-3 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full ${colors.progressBg} transition-all duration-500`}
            style={{
              width: `${inverted ? 100 - progress : progress}%`,
            }}
          />
        </div>
      )}
    </div>
  );
}

function formatUptime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
}
