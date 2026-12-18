// Orthographic projection with z up. For U = exp(+i φ S_z), a state
// initially polarised along +x has transverse direction (cos φ, -sin φ).
function spinRing(turns) {
  const tau = 2 * Math.PI, sites = 12, tilt = 0.74, radius = 244;
  const deg = n => +(n.toFixed(1)) + '°';
  const step = turns * 360 / sites;
  let svg = `<g transform="translate(360 272)" font-family="Helvetica Neue,Arial,sans-serif" text-anchor="middle">
    <ellipse rx="${radius}" ry="${radius*tilt}" fill="none" stroke="#bcafa1" stroke-width="2"/>
    <text y="2" font-size="44" fill="#a43e07">${deg(step)}</text>
    <text y="31" font-size="23" fill="#6d645d">per site</text>`;
  for (let j=0; j<sites; j++) {
    const t = tau*j/sites, x = Math.cos(t), y = -Math.sin(t);
    const phase = t*turns;
    const dx = 36*Math.cos(phase), dy = 36*tilt*Math.sin(phase);
    const direction = Math.atan2(dy,dx)*360/tau;
    const length = Math.hypot(dx,dy);
    svg += `<g transform="translate(${radius*x} ${radius*tilt*y})">
      <path d="M0 0V36" stroke="#918279" stroke-width="1.6" stroke-dasharray="4 3"/>
      <ellipse rx="38" ry="${38*tilt}" fill="#fcf4ea" fill-opacity=".88" stroke="#d8bba2" stroke-width="1.25"/>
      <path d="M0 0H38" stroke="#b48c6b" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path d="M0 0V-42" stroke="#403932" stroke-width="2.3"/>
      <path d="M0 -47L-4.5 -36H4.5Z" fill="#403932"/>
      ${j===0?'<text x="20" y="-35" font-family="Georgia,serif" font-size="32" font-style="italic" fill="#403932">z</text>':''}
      <g transform="rotate(${direction})" fill="#ba4608">
        <path d="M0 0H${length-9}" stroke="#ba4608" stroke-width="5.2"/>
        <path d="M${length+2} 0l-13 -7v14z"/>
      </g>
      <circle r="4.5" fill="#362b23" stroke="#fffaf2" stroke-width="1.1"/>
      <text x="${j===6?-48:82*x}" text-anchor="${j===6?'end':'middle'}" y="${(y<0?74:64)*y+8}" font-size="23" fill="#51463b">${deg(step*j)}</text>
    </g>`;
  }
  return svg+'</g>';
}
if (typeof document === 'undefined') {
  process.stdout.write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">'+spinRing(1)+'</svg>');
} else {
  const slider = document.querySelector('#angle');
  const output = document.querySelector('#angleText');
  const graphic = document.querySelector('#spin-ring');
  function update() {
    const turns = slider.valueAsNumber/100;
    const label = turns === 0 ? '0' : turns === .5 ? 'π' : +(2*turns).toFixed(2)+'π';
    graphic.innerHTML = spinRing(turns);
    output.textContent = label;
    slider.setAttribute('aria-valuetext', label+' radians, '+ +(30*turns).toFixed(1)+' degrees per site');
  }
  slider.addEventListener('input', update);
  update();
  document.querySelector('#figure-controls').hidden = false;
  document.querySelector('#fallback').hidden = true;
  graphic.removeAttribute('hidden');
}
