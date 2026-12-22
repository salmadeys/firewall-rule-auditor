import { useMemo, useState } from 'react';
import rulesData from '../sample-rules/default-rules.json';
import { auditFirewall } from './engine/auditor';
import type { FirewallRule, PacketTest } from './types/firewall';
import './App.css';

export default function App() {
  const [rules, setRules] = useState<FirewallRule[]>(rulesData as FirewallRule[]);
  const [packet, setPacket] = useState<PacketTest>({
    sourceIp: '10.10.20.5',
    destIp: '8.8.8.8',
    port: 443,
    protocol: 'TCP',
  });

  const result = useMemo(() => auditFirewall(rules, packet), [rules, packet]);

  const moveRule = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= rules.length) return;
    const copy = [...rules];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setRules(copy);
  };

  return (
    <main className="container">
      <h1>Firewall Rule Auditor</h1>
      <p className="subtitle">Simulasi first-match evaluation & deteksi konflik aturan (lokal).</p>

      <section className="panel">
        <h2>Uji Paket</h2>
        <div className="grid">
          <label>
            Source IP
            <input
              value={packet.sourceIp}
              onChange={(e) => setPacket({ ...packet, sourceIp: e.target.value })}
            />
          </label>
          <label>
            Dest IP
            <input
              value={packet.destIp}
              onChange={(e) => setPacket({ ...packet, destIp: e.target.value })}
            />
          </label>
          <label>
            Port
            <input
              type="number"
              value={packet.port}
              onChange={(e) => setPacket({ ...packet, port: Number(e.target.value) })}
            />
          </label>
          <label>
            Protocol
            <select
              value={packet.protocol}
              onChange={(e) =>
                setPacket({ ...packet, protocol: e.target.value as PacketTest['protocol'] })
              }
            >
              <option value="TCP">TCP</option>
              <option value="UDP">UDP</option>
            </select>
          </label>
        </div>

        <div className={`verdict ${result.decision === 'ALLOW' ? 'allow' : 'deny'}`}>
          Keputusan: <strong>{result.decision}</strong> — Cocok di:{' '}
          {result.matchedRule
            ? `${result.matchedRule.id} (${result.matchedRule.name})`
            : 'Implicit DENY'}
        </div>
      </section>

      <section className="panel">
        <h2>Urutan Aturan</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>Nama</th>
              <th>Src → Dst</th>
              <th>Port/Proto</th>
              <th>Action</th>
              <th>Konflik</th>
              <th>Geser</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((r, idx) => {
              const ruleConflicts = result.conflicts.filter((c) => c.ruleId === r.id);
              return (
                <tr key={r.id} className={result.matchedRule?.id === r.id ? 'matched' : ''}>
                  <td>{idx + 1}</td>
                  <td>{r.id}</td>
                  <td>{r.name}</td>
                  <td>
                    {r.sourceIp} → {r.destIp}
                  </td>
                  <td>
                    {r.port}/{r.protocol}
                  </td>
                  <td>{r.action}</td>
                  <td>
                    {ruleConflicts.length === 0
                      ? 'Aman'
                      : ruleConflicts.map((c) => `${c.type}: ${c.reason}`).join('; ')}
                  </td>
                  <td>
                    <button onClick={() => moveRule(idx, -1)} disabled={idx === 0}>
                      ↑
                    </button>
                    <button onClick={() => moveRule(idx, 1)} disabled={idx === rules.length - 1}>
                      ↓
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </main>
  );
}