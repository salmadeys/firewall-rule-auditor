import type { ConflictFinding, EvalResult, FirewallRule, PacketTest } from '../types/firewall';
function ipMatches(ruleIp: string, testIp: string): boolean {
  const trimmed = ruleIp.trim();
  return trimmed === '0.0.0.0/0' || trimmed === '*' || trimmed === testIp.trim();
}

function portMatches(rulePort: number | 'ANY', testPort: number): boolean {
  return rulePort === 'ANY' || rulePort === testPort;
}

function protocolMatches(
  ruleProto: FirewallRule['protocol'],
  testProto: PacketTest['protocol']
): boolean {
  return ruleProto === 'ANY' || ruleProto === testProto;
}

export function auditFirewall(rules: FirewallRule[], packet: PacketTest): EvalResult {
  const conflicts: ConflictFinding[] = [];

  for (let i = 0; i < rules.length; i++) {
    const current = rules[i];
    for (let j = 0; j < i; j++) {
      const earlier = rules[j];
      const sameScope =
        ipMatches(earlier.sourceIp, current.sourceIp) &&
        ipMatches(earlier.destIp, current.destIp) &&
        (earlier.port === current.port || earlier.port === 'ANY') &&
        (earlier.protocol === current.protocol || earlier.protocol === 'ANY');

      if (sameScope && earlier.action === current.action) {
        conflicts.push({
          ruleId: current.id,
          type: 'DUPLICATE',
          reason: `Redundan dengan aturan #${j + 1} (${earlier.name})`,
        });
      } else if (sameScope && earlier.action !== current.action) {
        conflicts.push({
          ruleId: current.id,
          type: 'SHADOWED',
          reason: `Tertutup aturan #${j + 1} (${earlier.name} -> ${earlier.action})`,
        });
      }
    }
  }

  const matchedRule =
    rules.find(
      (r) =>
        ipMatches(r.sourceIp, packet.sourceIp) &&
        ipMatches(r.destIp, packet.destIp) &&
        portMatches(r.port, packet.port) &&
        protocolMatches(r.protocol, packet.protocol)
    ) ?? null;

  return {
    matchedRule,
    decision: matchedRule ? matchedRule.action : 'DENY',
    conflicts,
  };
}