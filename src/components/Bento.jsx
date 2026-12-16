import './extras.css';
// Compact take on MagicBento: border glow, spotlight and click ripple, with images instead of charts.
const at = e => { const r = e.currentTarget.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
export default function Bento({ items }) {
  const move = e => { const [x, y] = at(e); e.currentTarget.style.setProperty('--x', x + 'px'); e.currentTarget.style.setProperty('--y', y + 'px'); };
  const click = e => { const [x, y] = at(e), s = document.createElement('i'); s.style.left = x + 'px'; s.style.top = y + 'px'; e.currentTarget.append(s); setTimeout(() => s.remove(), 700); };
  return (<div className="bento">{items.map(c => (
    <a key={c.title} href={c.href} target={c.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={c.wide ? 'wide' : ''} onPointerMove={move} onClick={click}>
      {c.img && <img src={c.img} alt="" />}<h3>{c.title}</h3><p>{c.text}</p>
    </a>))}</div>);
}
