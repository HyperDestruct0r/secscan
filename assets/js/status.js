// Renders window.STATUS. Incident and maintenance lists keep their empty states until a source exists.
(() => {
  const L = { operational: 'Operational', degraded: 'Degraded Performance', partial: 'Partial Outage', major: 'Major Outage', maintenance: 'Maintenance', unknown: 'Unknown' };
  const d = window.STATUS;
  if (!d) return;
  const set = (el, s) => { el.dataset.s = L[s] ? s : 'unknown'; el.textContent = L[s] || L.unknown; };
  set(document.getElementById('overall'), d.overall);
  document.getElementById('services').replaceChildren(...d.services.map(v => {
    const li = document.createElement('li'), s = document.createElement('span');
    s.className = 'state'; set(s, v.state); li.append(v.name, s); return li;
  }));
  if (d.updated) document.getElementById('updated').textContent = new Date(d.updated).toLocaleString();
  if (d.connected) document.getElementById('conn').textContent = 'Monitoring source connected.';
})();
