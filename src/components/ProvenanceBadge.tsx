import type { Provenance } from '@/types/metrics';
import { Radio, FileSpreadsheet, PencilLine } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  provenance: Provenance;
  size?: 'sm' | 'md';
}

const config = {
  ellucian: {
    Icon: Radio,
    label: 'Live',
    chipClass: 'chip chip-emerald',
  },
  csv: {
    Icon: FileSpreadsheet,
    label: 'IR',
    chipClass: 'chip chip-slate',
  },
  manual: {
    Icon: PencilLine,
    label: 'Manual',
    chipClass: 'chip chip-amber',
  },
} as const;

export function ProvenanceBadge({ provenance, size = 'sm' }: Props) {
  const cfg = config[provenance.kind];
  const { Icon } = cfg;
  const date = new Date(provenance.fetchedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <span
      title={`${provenance.label} • ${provenance.enteredBy ?? provenance.endpoint ?? ''} • ${new Date(provenance.fetchedAt).toLocaleString()}`}
      className={clsx(cfg.chipClass, 'cursor-help', size === 'md' && 'text-xs px-2.5 py-1')}
    >
      <Icon className="h-3 w-3" strokeWidth={2.2} />
      <span>{cfg.label}</span>
      <span className="opacity-60 font-mono">· {date}</span>
    </span>
  );
}
