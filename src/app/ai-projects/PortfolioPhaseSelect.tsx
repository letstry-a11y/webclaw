"use client";

import { useRouter } from "next/navigation";

type PhaseOption = { key: string; label: string; count: number; href: string };

export default function PortfolioPhaseSelect({ options, phase }: { options: PhaseOption[]; phase: string }) {
  const router = useRouter();
  const selected = options.find((option) => option.key === phase) ?? options[0];
  return (
    <select className="mobile-phase-filter" aria-label="按阶段筛选项目" value={selected.href}
      onChange={(event) => router.push(event.currentTarget.value)}>
      {options.map(({ key, label, count, href }) => <option key={key} value={href}>{key ? label : "全部阶段"} ({count})</option>)}
    </select>
  );
}
