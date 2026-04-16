import { useState } from 'react';
import { Save, X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (entry: ManualEntryPayload) => Promise<void>;
}

export interface ManualEntryPayload {
  metric: string;
  value: number;
  term: string;
  notes: string;
}

const metrics = [
  { id: 'faculty_headcount', label: 'Faculty headcount' },
  { id: 'graduate_assistants', label: 'Graduate assistants' },
  { id: 'advising_load', label: 'Advising load (per faculty)' },
  { id: 'majors', label: 'Declared majors' },
  { id: 'minors', label: 'Declared minors' },
  { id: 'service_load', label: 'Avg. committee assignments' },
  { id: 'custom', label: 'Other (describe in notes)' },
];

export function ManualEntryDrawer({ open, onClose, onSave }: Props) {
  const [metric, setMetric] = useState(metrics[0].id);
  const [value, setValue] = useState('');
  const [term, setTerm] = useState('S26');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  async function handleSave() {
    if (!value) return;
    setSaving(true);
    try {
      await onSave({ metric, value: parseFloat(value), term, notes });
      setValue('');
      setNotes('');
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-ink/30 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-md bg-paper border-l border-paper-deep p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl text-ink leading-none">Add data point</h2>
          <button onClick={onClose} className="text-ink-muted hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-widest text-ink-muted mb-2">
              Metric
            </label>
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
              className="w-full bg-white border border-paper-deep px-3 py-2 text-sm focus:border-astate-red focus:outline-none"
            >
              {metrics.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-ink-muted mb-2">
                Value
              </label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full bg-white border border-paper-deep px-3 py-2 text-sm font-mono focus:border-astate-red focus:outline-none"
                placeholder="e.g. 12"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-ink-muted mb-2">
                Term
              </label>
              <select
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                className="w-full bg-white border border-paper-deep px-3 py-2 text-sm font-mono focus:border-astate-red focus:outline-none"
              >
                <option value="F25">Fall 2025</option>
                <option value="S26">Spring 2026</option>
                <option value="F26">Fall 2026</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-widest text-ink-muted mb-2">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full bg-white border border-paper-deep px-3 py-2 text-sm focus:border-astate-red focus:outline-none"
              placeholder="Source, context, anything that helps a future reader trust this number"
            />
          </div>

          <div className="bg-amber-50 border border-amber-200 px-4 py-3">
            <p className="text-xs text-amber-900 leading-relaxed">
              <strong className="font-medium">Provenance:</strong> this entry will be tagged
              with your username and the current timestamp. Anyone viewing the metric will
              see that it came from manual entry.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSave}
              disabled={saving || !value}
              className="flex-1 bg-ink text-paper px-5 py-3 text-sm font-medium hover:bg-astate-red disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving…' : 'Save data point'}
            </button>
            <button
              onClick={onClose}
              className="px-5 py-3 text-sm text-ink-muted hover:text-ink"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
