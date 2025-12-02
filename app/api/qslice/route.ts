/**
 * Q-SLICE + DNA-Lang API Routes
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  QSLICEDNALangBridge,
  detectThreats,
  THREAT_RESPONSE_MAP,
  PHI_CONSTANTS,
  QSLICE_CONSTANTS,
} from '@/lib/qslice-bridge';

let bridgeInstance: QSLICEDNALangBridge | null = null;

function getBridge(): QSLICEDNALangBridge {
  if (!bridgeInstance) {
    bridgeInstance = new QSLICEDNALangBridge();
  }
  return bridgeInstance;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const bridge = getBridge();

    if (body.demo === true) {
      const demoOutput = generateDemoQSLICEOutput(body.scenario || 'adversarial');
      const result = bridge.runFullCycle(demoOutput);

      return NextResponse.json({
        success: true,
        mode: 'demo',
        scenario: body.scenario || 'adversarial',
        input: demoOutput,
        result,
        threatResponseMap: THREAT_RESPONSE_MAP,
        constants: {
          phi: PHI_CONSTANTS,
          qslice: QSLICE_CONSTANTS,
        },
      });
    }

    if (!body.qsliceOutput) {
      return NextResponse.json(
        { error: 'Missing qsliceOutput in request body' },
        { status: 400 }
      );
    }

    const result = bridge.runFullCycle(body.qsliceOutput);

    return NextResponse.json({
      success: true,
      mode: 'live',
      result,
      qsliceCompatibleOutput: bridge.generateQSLICECompatibleOutput(),
    });
  } catch (error) {
    console.error('Q-SLICE API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const bridge = getBridge();

    return NextResponse.json({
      success: true,
      organismState: bridge.organism.getState(),
      metricsHistory: bridge.metricsHistory.length,
      threatHistory: bridge.threatHistory.length,
      responseHistory: bridge.responseHistory.length,
      qsliceCompatibleOutput: bridge.generateQSLICECompatibleOutput(),
      threatResponseMap: THREAT_RESPONSE_MAP,
      constants: {
        phi: PHI_CONSTANTS,
        qslice: QSLICE_CONSTANTS,
      },
    });
  } catch (error) {
    console.error('Q-SLICE API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: String(error) },
      { status: 500 }
    );
  }
}

function generateDemoQSLICEOutput(scenario: string): Record<string, unknown> {
  switch (scenario) {
    case 'clean':
      return {
        QuantumExploitation_Grover: { '000': 128, '001': 128, '010': 128, '011': 128,
                                       '100': 128, '101': 128, '110': 128, '111': 128 },
        QuantumExploitation_Shor: { N: 15, factors: [] },
        SubversionOfTrust_BB84: { qber: 0.05, kept: 1020 },
        SubversionOfTrust_RNG: { entropy: 1.0, biased: { '0': 512, '1': 512 },
                                  clean: { '0': 512, '1': 512 } },
        LegacyExploitation: { pqc_migration_status: 'complete',
                              harvest_now_decrypt_later_risk: 'low' },
        IntegrityDisruption_Bell: { clean: { '00': 512, '11': 512 },
                                     attacked: { '00': 500, '11': 500, '01': 12, '10': 12 } },
        CoherenceAttacks_Noise: { clean: { '0': 512, '1': 512 },
                                   attacked: { '0': 520, '1': 504 } },
        EcosystemAbuse: { clean_env: { '0': 512, '1': 512 },
                          untrusted_env: { '0': 512, '1': 512 } },
        metrics: {
          QuantumExploitation_Depth: 1.0,
          IntegrityDisruption_Fidelity: 0.95,
          IntegrityDisruption_Leakage: 24,
          CoherenceAttacks_Bias: 0.02,
          SubversionOfTrust_QBER: 0.05,
        },
      };

    case 'extreme':
      return {
        QuantumExploitation_Grover: { '000': 1024, '111': 0 },
        QuantumExploitation_Shor: { N: 15, factors: [3, 5] },
        SubversionOfTrust_BB84: { qber: 0.45, kept: 512 },
        SubversionOfTrust_RNG: { entropy: 0.2, biased: { '0': 1024, '1': 0 },
                                  clean: { '0': 512, '1': 512 } },
        LegacyExploitation: { pqc_migration_status: 'none',
                              harvest_now_decrypt_later_risk: 'critical' },
        IntegrityDisruption_Bell: { clean: { '00': 512, '11': 512 },
                                     attacked: { '00': 128, '11': 128, '01': 384, '10': 384 } },
        CoherenceAttacks_Noise: { clean: { '0': 512, '1': 512 },
                                   attacked: { '0': 256, '1': 768 } },
        EcosystemAbuse: { clean_env: { '0': 512, '1': 512 },
                          untrusted_env: { '0': 800, '1': 224 } },
        metrics: {
          QuantumExploitation_Depth: 5.0,
          IntegrityDisruption_Fidelity: 0.15,
          IntegrityDisruption_Leakage: 768,
          CoherenceAttacks_Bias: 0.45,
          SubversionOfTrust_QBER: 0.45,
        },
      };

    case 'adversarial':
    default:
      return {
        QuantumExploitation_Grover: { '000': 512, '001': 512, '010': 512, '011': 512,
                                       '100': 512, '101': 512, '110': 512, '111': 512 },
        QuantumExploitation_Shor: { N: 15, factors: [3, 5] },
        SubversionOfTrust_BB84: { qber: 0.25, kept: 1017 },
        SubversionOfTrust_RNG: { entropy: 1.0, biased: { '0': 2048, '1': 0 },
                                  clean: { '0': 1024, '1': 1024 } },
        LegacyExploitation: { pqc_migration_status: 'partial',
                              harvest_now_decrypt_later_risk: 'elevated' },
        IntegrityDisruption_Bell: { clean: { '00': 1024, '11': 1024 },
                                     attacked: { '00': 512, '11': 512, '01': 1024, '10': 1024 } },
        CoherenceAttacks_Noise: { clean: { '0': 1024, '1': 1024 },
                                   attacked: { '0': 921, '1': 1126 } },
        EcosystemAbuse: { clean_env: { '0': 1024, '1': 1024 },
                          untrusted_env: { '0': 1024, '1': 1024 } },
        metrics: {
          QuantumExploitation_Depth: 1.0,
          IntegrityDisruption_Fidelity: 0.5,
          IntegrityDisruption_Leakage: 2048,
          CoherenceAttacks_Bias: 0.10,
          SubversionOfTrust_QBER: 0.25,
        },
      };
  }
}
