{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const cl = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

function progress(sec) {
  const st = sec.querySelector('.stage');
  const r = sec.getBoundingClientRect();
  return cl(-r.top / Math.max(1, r.height - st.offsetHeight));
}

/* ---------- hero: pop up, chomp left to right, grin, sink, caption ---------- */
const mascot = $('mascot'), mouth = $('mouth'), teeth = $('teeth'), pupil = $('pupil');
const word = $('word'), caption = $('caption'), cue = $('cue');
function hero(p) {
  const seg = (a, b) => cl((p - a) / (b - a));
  const rise = ease(seg(0.06, 0.22));
  const travel = seg(0.22, 0.66);
  const grin = seg(0.66, 0.74);
  const sink = Math.pow(seg(0.74, 0.86), 2);
  const moving = travel > 0 && travel < 1;
  const x = -18 + 128 * travel;
  // Reduced motion: keep the scroll-driven chomp (the user controls it) but drop the hop and wobble.
  const hop = moving && !reduce ? -10 * Math.abs(Math.sin(travel * Math.PI * 7)) : 0;
  const y = 600 * (1 - rise) + hop - (reduce ? 0 : 10 * Math.sin(Math.PI * grin)) + 700 * sink;
  const rot = reduce ? 0 : moving ? 4 * Math.sin(travel * Math.PI * 14) : 4 * Math.sin(grin * Math.PI * 2);
  mascot.style.left = x.toFixed(2) + '%';
  mascot.style.transform = 'translate(-50%,-50%) translateY(' + y.toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg)';
  mascot.style.opacity = p < 0.06 || p >= 0.86 ? 0 : 1;

  let a = 30;
  if (moving) a = 4 + 38 * Math.abs(Math.sin(travel * Math.PI * 9));
  else if (travel >= 1) a = 4 + 14 * grin;
  const r = a * Math.PI / 180, cx = 160, cy = 175, R = 142;
  const tx = (cx + R * Math.cos(r)).toFixed(1), ty = (cy - R * Math.sin(r)).toFixed(1), by = (cy + R * Math.sin(r)).toFixed(1);
  mouth.setAttribute('d', 'M' + cx + ' ' + cy + ' L' + tx + ' ' + ty + ' A' + R + ' ' + R + ' 0 0 1 ' + tx + ' ' + by + ' Z');
  const tooth = (s, d) => {
    const ux = Math.cos(r), uy = -s * Math.sin(r), nx = Math.sin(r), ny = s * Math.cos(r);
    const pt = (k, n) => (cx + ux * k + nx * n).toFixed(1) + ' ' + (cy + uy * k + ny * n).toFixed(1);
    return 'M' + pt(d, 0) + ' L' + pt(d + 18, 0) + ' L' + pt(d + 9, 13) + ' Z ';
  };
  teeth.setAttribute('d', a < 12 ? 'M0 0' : tooth(1, 92) + tooth(1, 114) + tooth(-1, 92) + tooth(-1, 114));
  pupil.setAttribute('cy', (92 - 4 * Math.sin(Math.PI * grin)).toFixed(1));

  const eaten = Math.max(0, Math.min(100, x + 6));
  const m = 'linear-gradient(90deg, transparent 0 ' + eaten.toFixed(2) + '%, #000 ' + eaten.toFixed(2) + '%)';
  word.style.webkitMaskImage = m;
  word.style.maskImage = m;
  word.style.opacity = eaten >= 100 ? 0 : 1;

  const pop = seg(0.86, 0.97);
  caption.style.opacity = Math.min(1, pop * 1.6).toFixed(3);
  caption.style.visibility = pop > 0 ? 'visible' : 'hidden'; // its buttons can't be tabbed to while invisible
  caption.style.transform = 'translateY(' + (40 * (1 - ease(pop))).toFixed(1) + 'px) scale(' + (0.9 + 0.1 * ease(pop) + 0.04 * Math.sin(Math.PI * pop)).toFixed(3) + ')';
  cue.style.opacity = (1 - seg(0.02, 0.15)).toFixed(3);
}

/* ---------- modules: one sale flows through, or tap a tile ---------- */
// Laid out in flow order, so the sale moves left to right across each row of the 3x3 board.
const grid = ['CRM & Sales', 'Purchase Management', 'Inventory & Warehouse', 'Manufacturing', 'Accounting & Finance', 'Helpdesk & Repair', 'POS & eCommerce', 'Project & Field Service', 'And More...'];
const flow = [
  ['CRM & Sales', 'A customer confirms an order. Their details and the order are entered once, in CRM & Sales.'],
  ['Purchase Management', 'Short on materials? A purchase order to the supplier is raised from the sales order.'],
  ['Inventory & Warehouse', 'The materials arrive and stock levels update themselves, location by location.'],
  ['Manufacturing', 'A work order is built from the same sales order, with the right parts reserved.'],
  ['Accounting & Finance', 'It ships, the invoice is created and the books are already up to date.'],
  ['Helpdesk & Repair', 'If the customer needs help later, the ticket already shows everything they bought.']
];
const about = {
  'CRM & Sales': 'Track every lead, customer and quotation in one pipeline, then turn accepted quotes into sales orders in one click.',
  'Accounting & Finance': 'Invoices, payments, bank reconciliation and GST reporting, updated automatically by every sale and purchase.',
  'Inventory & Warehouse': 'Real-time stock levels across locations, with receipts, deliveries and transfers tracked as they happen.',
  'Purchase Management': 'Raise purchase orders to suppliers, reorder automatically when stock runs low and follow every order until it arrives.',
  'Manufacturing': 'Plan production with bills of materials and work orders, so you know what to build, with what, and when.',
  'POS & eCommerce': 'Sell at the counter and online from the same products, prices and stock, with every sale landing in your accounts.',
  'Project & Field Service': 'Plan projects and on-site jobs, schedule your team, log timesheets and invoice the work when it is done.',
  'Helpdesk & Repair': 'Handle support tickets and repair orders with the full customer and order history in front of you.',
  'And More...': 'Odoo has many more apps, including HR, payroll, marketing and websites, all working from the same data. Ask us what fits.'
};
// Soft hyphens so long names break cleanly in narrow phone tiles (only shown when a word must break).
const shy = (n) => n.replace('Manufacturing', 'Manu­facturing').replace('Management', 'Manage­ment').replace('Warehouse', 'Ware­house');
const flowIdx = (n) => flow.findIndex((f) => f[0] === n);
$('dots').innerHTML = flow.map(() => '<li></li>').join('');
const dots = [...$('dots').children];
const tilesEl = $('tiles');
let picked = null, pickedAt = 0, lastM = 0;
const tiles = grid.map((name) => {
  const li = document.createElement('li');
  const b = document.createElement('button');
  b.type = 'button';
  const badge = document.createElement('span'); badge.className = 'b';
  const t = document.createElement('span'); t.className = 't'; t.textContent = shy(name);
  b.append(badge, t);
  b.addEventListener('click', () => { picked = name; pickedAt = lastM; modules(lastM); });
  li.appendChild(b);
  tilesEl.appendChild(li);
  return { name, li, b, badge, idx: flowIdx(name) };
});
// Tiles slide in from the left as the board scrolls into view, column by column.
function reveal(e) {
  tiles.forEach(({ li }, i) => {
    const t = ease(cl((e - (i % 3) * 0.16 - Math.floor(i / 3) * 0.05) / 0.45));
    li.style.opacity = t.toFixed(3);
    li.style.transform = reduce ? '' : 'translateX(' + (-80 * (1 - t)).toFixed(1) + 'px)';
  });
}
function modules(m) {
  lastM = m;
  if (picked && Math.abs(m - pickedAt) >= 0.08) picked = null;
  const allDone = m >= 0.94;
  const step = Math.min(flow.length - 1, Math.floor(Math.min(m, 0.9399) / 0.94 * flow.length));
  tiles.forEach(({ name, b, badge, idx }, i) => {
    const n = i + 1; // tiles are numbered 01 to 09 in board order
    const inFlow = idx >= 0;
    const active = picked ? name === picked : inFlow && idx === step && !allDone;
    const done = !picked && inFlow && (idx < step || allDone);
    b.className = active ? 'active' : done ? 'done' : (!picked && allDone) ? 'lit' : '';
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
    badge.textContent = (done ? '✓ ' : '') + String(n).padStart(2, '0');
  });
  dots.forEach((d, i) => d.classList.toggle('on', allDone || i <= step));
  $('stepLabel').textContent = picked ? picked : allDone ? 'Every module, one system' : String(step + 1).padStart(2, '0') + ' · ' + flow[step][0];
  $('stepText').textContent = picked ? about[picked] : allDone ? 'POS and eCommerce, projects and field service, and many more Odoo apps plug into the same system, so every part of the business works from one set of data.' : flow[step][1];
}

/* ---------- scroll loop ---------- */
const heroSec = $('hero'), modSec = $('modules');
let ticking = false;
function update() {
  ticking = false;
  hero(progress(heroSec));
  // Reduced motion still steps through the flow on scroll (state changes, not movement).
  modules(progress(modSec));
  reveal(cl((innerHeight - tilesEl.getBoundingClientRect().top) / (innerHeight * 0.6)));
}
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
update();
}
