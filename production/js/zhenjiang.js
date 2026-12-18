(() => {
  const root = document.querySelector('#concert');
  const player = root.querySelector('video');
  const cover = root.querySelector('.zj-start');
  const label = root.querySelector('.zj-label');
  const error = root.querySelector('.zj-error');
  const clips = Array.from(root.querySelectorAll('[data-film]'));
  const chapters = [[0,'唐朝乐队 · 开场'],[10.76,'张信哲 · 做你的男人'],[30.68,'Twins · 星光游乐园'],[52.28,'花儿乐队 · 嘻唰唰'],[73.44,'范冰冰 · 飞鸟'],[103.76,'谢幕']];
  let current = clips[0];
  let revision = 0;
  function markChapter() {
    label.hidden = true;
    if (current !== clips[0] || player.ended || !player.currentTime) return;
    const t = player.currentTime;
    for (const [start, name] of chapters) {
      if (t >= start && t < start + 2.8) {
        label.textContent = name;
        label.hidden = false;
        break;
      }
    }
  }
  function choose(button) {
    const ticket = ++revision;
    const url = './media/zhenjiang-2007/' + button.dataset.film + '.mp4';
    const title = button.getAttribute('aria-label');
    current = button;
    clips.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    error.hidden = true;
    error.querySelector('a').href = url;
    cover.hidden = true;
    label.hidden = true;
    player.controls = true;
    player.setAttribute('aria-label',title.slice(2));
    if (player.getAttribute('src') !== url || player.error) {
      player.pause();
      player.poster = button.querySelector('img').src;
      player.src = url;
    } else if (player.ended || !player.paused) {
      player.currentTime = 0;
    }
    player.play().catch(e => {
      if (ticket === revision && e.name !== 'AbortError' && e.name !== 'NotAllowedError') error.hidden = false;
    });
    const frame = player.parentElement;
    if (frame.getBoundingClientRect().top < 76 || frame.getBoundingClientRect().bottom > innerHeight)
      frame.scrollIntoView({block:'start'});
  }
  clips.forEach(b => b.addEventListener('click', () => choose(b)));
  cover.addEventListener('click', () => choose(current));
  player.addEventListener('timeupdate', markChapter);
  player.addEventListener('error', () => {if (player.error) error.hidden = false});
})();
window.addEventListener('load', () => {
  if (location.hash === '#zhenjiang-2007') location.replace('#concert');
  if (location.hash === '#concert') document.getElementById('concert').scrollIntoView({block:'start',behavior:'instant'});
});
