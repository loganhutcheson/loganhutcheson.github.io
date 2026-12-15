const dragon = document.querySelector('header button');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let cooldown;
dragon.hidden = false;
dragon.onclick = () => {
  clearTimeout(cooldown);
  dragon.querySelectorAll('i').forEach(pixel => pixel.remove());
  const sprite = dragon.querySelector('img');
  if (!motion.matches) sprite.src = '/assets/images/dragon.gif';
  for (let n = 0; n < 16; n++) {
    const pixel = document.createElement('i');
    dragon.append(pixel);
    const x = -n * 66;
    const y = Math.sin(n * 4) * n * 14;
    const end = 'translate(' + x + '%, ' + y + '%)';
    const frames = motion.matches ? [{ transform: end }, { transform: end }] :
      [{ transform: 'scale(.4)' }, { transform: end, opacity: 0 }];
    pixel.animate(frames, { duration: 650, delay: motion.matches ? 0 : n * 32,
      fill: 'backwards' }).onfinish = () => pixel.remove();
  }
  cooldown = setTimeout(() => { sprite.src = '/assets/images/dragon.png'; }, 1600);
};

for (const row of document.querySelectorAll('.project')) {
  const details = row.querySelector('details');
  let automatic = false;
  row.querySelector('h3 a').onpointerenter = event => {
    if (event.pointerType !== 'mouse' || details.open) return;
    automatic = details.open = true;
  };
  details.querySelector('summary').onclick = () => { automatic = false; };
  row.onpointerleave = () => {
    if (automatic) details.open = automatic = false;
  };
}

async function refreshActivity() {
  try {
    const response = await fetch('https://api.github.com/users/loganhutcheson/repos?sort=pushed&per_page=8',
      { credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!response.ok) return;
    const links = [];
    for (const repo of await response.json()) {
      if (repo.private || repo.archived || repo.name === 'loganhutcheson' || !repo.pushed_at) continue;
      const link = document.createElement('a');
      link.href = 'https://github.com/loganhutcheson/' + encodeURIComponent(repo.name) + '/commits/';
      link.textContent = repo.name;
      const time = document.createElement('time');
      time.dateTime = repo.pushed_at;
      time.textContent = new Date(repo.pushed_at).toLocaleDateString('en-US',
        { month: 'short', day: 'numeric' });
      link.append(time);
      links.push(link);
      if (links.length === 3) break;
    }
    if (links.length) document.querySelector('#pushes').replaceChildren(...links);
  } catch {
    // Keep the profile link or last successful results when GitHub is unavailable.
  }
}
refreshActivity();
setInterval(() => { if (!document.hidden) refreshActivity(); }, 300000);
