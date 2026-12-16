import './extras.css';
// Compact take on RubberSegment: the leading edge moves first, the trailing edge snaps after it.
import { useRef } from 'react';
export default function RubberMenu({ items, value }) {
  const n = items.length, i = Math.max(0, items.findIndex(x => x[0] === value)), prev = useRef(i), dir = useRef('r');
  if (prev.current !== i) { dir.current = i > prev.current ? 'r' : 'l'; prev.current = i; }
  const clip = { '--l': `${i / n * 100}%`, '--r': `${(n - i - 1) / n * 100}%` };
  const row = hidden => items.map(([k, label]) => hidden ? <span key={k}>{label}</span> : <a key={k} href={`#${k}`} aria-current={k === value ? 'page' : undefined}>{label}</a>);
  return (<div className="seg">{row(false)}<div className="seg-thumb" data-dir={dir.current} style={clip} aria-hidden="true">{row(true)}</div></div>);
}
