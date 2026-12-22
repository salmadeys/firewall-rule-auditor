export type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'ANY';
export type Action = 'ALLOW' | 'DENY';

export interface FirewallRule {
  id: string;
  name: string;
  sourceIp: string;
  destIp: string;
  port: number | 'ANY';
  protocol: Protocol;
  action: Action;
}

export interface PacketTest {
  sourceIp: string;
  destIp: string;
  port: number;
  protocol: Exclude<Protocol, 'ICMP' | 'ANY'>;
}

export interface ConflictFinding {
  ruleId: string;
  type: 'SHADOWED' | 'DUPLICATE';
  reason: string;
}

export interface EvalResult {
  matchedRule: FirewallRule | null;
  decision: Action;
  conflicts: ConflictFinding[];
}