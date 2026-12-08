(function () {
  const root = document.documentElement;
  if (!root.classList.contains('boot-active')) return;
  const overlay = document.querySelector('#boot-overlay');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const tamilName = document.querySelector('#tamil-name');
  const inkLayer = document.createElementNS(svgNamespace, 'g');
  const clip = document.createElementNS(svgNamespace, 'clipPath');
  clip.id = 'name-fill';
  const pixelMask = document.createElementNS(svgNamespace, 'path');
  clip.append(pixelMask);
  // Each glyph has its own entry point. Fine columns spread outward from it.
  const boundaries = [0, 72, 108, 162, 234, 310, 365, 401, 455, 546];
  const starts = [690, 930, 510, 860, 600, 1060, 780, 530, 900];
  const columns = [];
  boundaries.slice(0, -1).forEach((left, glyph) => {
    const right = boundaries[glyph + 1];
    for (let x = left; x < right; x += 2) {
      const position = (x - left) / (right - left);
      const ripple = Math.sin(x * .16 + glyph);
      columns.push({
        x: x - 1, width: Math.min(2, right - x),
        origin: 60 + 32 * Math.sin(glyph * 2.2) + 9 * ripple,
        start: starts[glyph] + 215 * Math.abs(position - .45) + 54 * ripple,
        duration: 590 + 130 * Math.cos(glyph + position * 3)
      });
    }
  });
  const outlineLayer = document.createElementNS(svgNamespace, 'g');
  const outlines = [...tamilName.children].filter(shape => shape.getAttribute('fill') === '#231f20').map(shape => {
    const outline = shape.cloneNode();
    outline.setAttribute('fill', 'none');
    outline.setAttribute('stroke', '#5577ff');
    outline.setAttribute('pathLength', '1');
    outline.style.strokeDasharray = '1';
    outlineLayer.append(outline);
    return outline;
  });
  for (const shape of [...tamilName.children]) {
    const solid = shape.getAttribute('fill') === '#231f20';
    const color = solid ? 'currentColor' : 'var(--boot-field)';
    shape.setAttribute('fill', color);
    shape.setAttribute('stroke', color);
    inkLayer.append(shape);
  }
  inkLayer.setAttribute('clip-path', 'url(#name-fill)');
  tamilName.append(clip, outlineLayer, inkLayer);


  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  let frame;
  function finish() {
    cancelAnimationFrame(frame);
    root.classList.remove('boot-active');
    try { sessionStorage.setItem('sn-tamil-booted', '1'); } catch {}
    document.removeEventListener('keydown', onKey);
    reduced.removeEventListener('change', finish);
  }
  function onKey(event) {
    if (event.key === 'Escape' || event.key === ' ') {
      event.preventDefault();
      finish();
    }
  }
  const start = performance.now();
  function tick(now) {
    const ms = now - start;
    overlay.style.opacity = 1 - smooth(clamp((ms - 2260) / 560));
    outlines.forEach((outline, index) => {
      const draw = smooth(clamp((ms - 70 - index * 38) / 530));
      outline.style.strokeDashoffset = 1 - draw;
      outline.style.opacity = draw > 0 ? 1 : 0;
    });
    if (ms < 2000) {
      const mask = columns.map(column => {
        const progress = smooth(clamp((ms - column.start) / column.duration));
        if (!progress) return '';
        const top = Math.floor(column.origin * (1 - progress) / 2) * 2 - 1;
        const bottom = Math.ceil((column.origin + (120 - column.origin) * progress) / 2) * 2;
        return 'M' + column.x + ' ' + top + 'h' + column.width + 'V' + bottom + 'h-' + column.width + 'Z';
      });
      pixelMask.setAttribute('d', mask.join(''));
    } else {
      inkLayer.removeAttribute('clip-path');
    }
    outlineLayer.style.opacity = 1 - smooth(clamp((ms - 1550) / 400));
    tamilName.style.visibility = 'visible';
    if (ms >= 2820) finish();
    else frame = requestAnimationFrame(tick);
  }
  document.querySelector('#boot-skip').addEventListener('click', finish, { once: true });
  document.addEventListener('keydown', onKey);
  reduced.addEventListener('change', finish);
  if (reduced.matches) finish();
  else tick(start);
})();
