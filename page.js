(() => {
  'use strict';
  const clips = window.bakerClips;
  const names = Object.keys(clips);
  const players = Array.from(document.querySelectorAll('main [data-clip]'), el => new BakerPlayer(el, el.dataset.clip));
  const viewer = document.querySelector('#viewer');
  const store = window.bakerStore;
  if (location.protocol === 'file:') {
    const saveGuide = document.querySelector('#start .manual[download]');
    if (saveGuide) {
      saveGuide.hidden = true;
      const local = document.createElement('span');
      local.className = 'manual';
      local.textContent = 'HTML · 9.8 MB';
      saveGuide.after(local);
    }
  }
  if (store) {
    try {
      const url = new URL(store);
      if (url.protocol === 'https:' && !url.username && !url.password) {
        for (const link of document.querySelectorAll('[data-store]')) {
          link.href = url.href;
          link.innerHTML = 'Get on Superhive <span aria-hidden="true">↗</span>';
        }
        document.querySelector('.store-row').hidden = false;
      }
    } catch { /* Keep the optional store link hidden. */ }
  }
  let large;
  let index = 0;
  let returnTo;
  function showClip(target) {
    index = (target + names.length) % names.length;
    const key = names[index];
    const box = document.querySelector('#lightbox');
    if (!large) large = new BakerPlayer(box, key, {immediate:true});
    else large.set(key);
    large.play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    large.suspended = false;
    large.update();
    document.querySelector('#clip-name').textContent = clips[key].name;
    viewer.querySelector('.position').textContent = (index + 1) + ' / ' + names.length;
  }
  function openViewer(e, key) {
    if (!viewer.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    returnTo = e.currentTarget;
    players.forEach(p => {p.suspended = true; p.update()});
    viewer.showModal();
    showClip(names.indexOf(key));
  }
  for (const p of players) p.link.addEventListener('click', e => openViewer(e, p.key));
  document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', e => openViewer(e, a.dataset.open)));
  viewer.querySelector('.exit').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {
    if (large) {large.suspended = true; large.update()}
    players.forEach(p => {p.suspended = false; p.update()});
    if (returnTo) returnTo.focus({preventScroll:true});
  });
  viewer.addEventListener('click', e => { if(e.target === viewer) viewer.close() });
  viewer.querySelector('.next').addEventListener('click', () => showClip(index + 1));
  viewer.querySelector('.prev').addEventListener('click', () => showClip(index - 1));
  viewer.addEventListener('keydown', event => {
    if (event.code === 'Space' && !event.repeat && !event.target.matches('button')) {
      event.preventDefault();
      large.toggle.click();
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showClip(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  function selection(group, selector, render) {
    const options = Array.from(group.querySelectorAll(selector));
    options.forEach((item, i) => {
      item.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        for (const other of options) other.setAttribute('aria-pressed', String(other === item));
        render(item);
      });
      item.addEventListener('keydown', e => {
        const columns = item.matches('.choice') ? getComputedStyle(group).gridTemplateColumns.split(' ').length : 1;
        const dir = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-columns, ArrowDown:columns}[e.key];
        if (dir && (['ArrowLeft','ArrowRight'].includes(e.key) || item.matches('.choice'))) {
          e.preventDefault();
          const next = options[(i + dir + options.length) % options.length];
          next.focus({preventScroll:true});
          next.click();
        } else if (e.code === 'Space' && item.tagName === 'A') {
          e.preventDefault();
          if (!e.repeat) item.click();
        }
      });
    });
  }
  for (const group of document.querySelectorAll('.switcher')) {
    const player = group.querySelector('.frame').player;
    selection(group, '[data-switch]', item => {
      if (item.dataset.switch !== player.key) {
        player.set(item.dataset.switch);
        player.play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
      }
    });
  }
  selection(document.querySelector('.contact'), '.choice', item => {
    const current = item.getAttribute('aria-label');
    const shown = document.querySelector('#part');
    shown.src = item.querySelector('img').src;
    shown.alt = current + ' on the electric GT from BlenderKit';
    document.querySelector('#map-format').textContent = item.dataset.format;
    document.querySelector('#map-text').textContent = item.dataset.note;
    document.querySelector('#open-map').href = shown.src;
    document.querySelector('#open-map').setAttribute('aria-label','Open the ' + current + ' preview');
    document.querySelector('#part-name').textContent = current;
  });
  const scene = document.querySelector('.compare-frame');
  const control = document.querySelector('#compare-slider');
  function slide() {
    const v = Number(control.value);
    scene.style.setProperty('--cut', v + '%');
    const original = scene.querySelector('.source');
    const baked = scene.querySelector('.baked');
    const limit = scene.clientWidth * v / 100;
    original.style.visibility = limit < original.offsetWidth + 18 ? 'hidden' : 'visible';
    baked.style.visibility = scene.clientWidth - limit < baked.offsetWidth + 18 ? 'hidden' : 'visible';
    control.setAttribute('aria-valuetext',v + ' percent original, ' + (100-v) + ' percent baked');
  }
  control.addEventListener('input',slide);
  window.addEventListener('resize',slide);
  slide();
  selection(document.querySelector('.compare-choices'), '[data-pair]', item => {
    const key = item.dataset.pair;
    if (key === scene.dataset.example) return;
    scene.dataset.example = key;
    const prefix = 'media/' + key + '-';
    const before = scene.querySelector('.before');
    const after = scene.querySelector('.after');
    const entries = [[before,'source','Original material on '],[after,'baked','Baked material on ']];
    const sources = entries.map(([,suffix]) => {
      const image = new Image();
      image.src = prefix + suffix + '.jpg';
      return image;
    });
    Promise.all(sources.map(image => image.decode ? image.decode().catch(() => {}) : Promise.resolve())).then(() => {
      if (scene.dataset.example !== key) return;
      entries.forEach(([image,suffix,description],i) => {
        image.src = sources[i].src;
        image.alt = description + item.dataset.alt;
      });
      document.querySelector('#comparison-note').textContent = item.dataset.note;
    });
  });
})();
