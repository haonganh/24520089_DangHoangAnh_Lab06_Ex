import { useEffect, useRef } from 'react';
import { EvidenceUploadForm } from './EvidenceUploadForm';
export function EvidenceDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = ref.current; if (!dialog) return; if (open && !dialog.open) dialog.showModal(); else if (!open && dialog.open) dialog.close(); }, [open]);
  return <dialog ref={ref} onClose={onClose} aria-labelledby="evidence-dialog-title"><div className="dialog-head"><div><span className="eyebrow">COMMUNITY SUBMISSION</span><h2 id="evidence-dialog-title">Upload evidence</h2></div><button type="button" aria-label="Close evidence dialog" onClick={onClose}>✕</button></div><EvidenceUploadForm onComplete={onClose} /></dialog>;
}
