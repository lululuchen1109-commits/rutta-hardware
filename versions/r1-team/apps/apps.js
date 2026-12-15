(() => {
  const { DAY_ORDER, BRAND_SVGS, AUDIO_MANIFEST, getCase, isZh, pick, buildRightColumn } = window.R1;
  const labels = {
    hubspot: ['d.title','d.intro'], gmail: ['d.gm','d.gmi'], claude: ['d.cl','d.cli'],
    notion: ['d.nt','d.nti'], slack: ['d.sl','d.sli'], cursor: ['d.cu','d.cui'], apple: ['d.ap','d.api']
  };
  const menu = document.getElementById('shortcuts');
  const examples = document.getElementById('examples');
  let currentAudio, currentLink, firstRender = true;
  const detachTraces = [];

  function addPlayer(article, clip) {
    const btn = article.querySelector('.listen');
    const label = btn.querySelector('span');
    const lines = article.querySelectorAll('.quote');
    const audio = article.querySelector('audio');
    const elapsed = article.querySelector('time');
    const timestamp = t => '0:' + String(Math.round(t)).padStart(2, '0');
    const update = () => {
      const playing = !audio.paused;
      label.textContent = ruttaT(playing ? 'd.pause' : audio.ended ? 'd.again' : 'd.play');
      btn.classList.toggle('playing', playing);
      const remaining = Math.max(0, clip.duration - audio.currentTime);
      elapsed.textContent = timestamp(audio.ended ? clip.duration : remaining);
      lines.forEach((line, i) => {
        const turn = clip.turns[i];
        line.classList.toggle('speaking', !!(playing && turn && audio.currentTime >= turn.start && audio.currentTime < turn.end));
      });
    };
    btn.addEventListener('click', async () => {
      if (!audio.paused) return audio.pause();
      currentAudio?.pause();
      currentAudio = audio;
      try { await audio.play(); } catch (error) {
        if (error.name !== 'AbortError') label.textContent = ruttaT('d.error');
      }
    });
    ['play', 'pause', 'ended', 'timeupdate'].forEach(name => audio.addEventListener(name, update));
    update();
  }

  function followScroll() {
    const articles = [...examples.children];
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const active = atEnd ? articles.at(-1) :
      articles.filter(a => a.getBoundingClientRect().top <= innerHeight * .34).pop() || articles[0];
    const link = active && menu.querySelector('[href="#' + active.id + '"]');
    if (!link || link === currentLink) return;
    currentLink?.removeAttribute('aria-current');
    currentLink = link;
    link.setAttribute('aria-current', 'location');
    menu.scrollLeft = link.offsetLeft - (menu.clientWidth - link.offsetWidth) / 2;
  }

  function render() {
    currentAudio?.pause();
    const zh = isZh();
    menu.replaceChildren();
    detachTraces.splice(0).forEach(detach => detach());
    examples.replaceChildren();
    DAY_ORDER.forEach(id => {
      const c = getCase(id);
      const clip = AUDIO_MANIFEST[id][zh ? 'zh' : 'en'];
      const name = pick(c.dockName, zh);
      const target = 'case-' + id;
      const link = document.createElement('a');
      link.href = '#' + target;
      link.innerHTML = BRAND_SVGS[id] + '<span>' + name + '</span>';
      menu.append(link);
      const article = document.createElement('article');
      article.id = target;
      article.tabIndex = -1;
      article.setAttribute('aria-label', name);
      const [title, description] = labels[id];
      const quotes = c.turns.map(turn =>
        '<div class="quote"><img width="32" height="32" src="' + turn.avatar +
        '" loading="lazy" alt=""><div><strong>' + turn.name + '</strong><p>' +
        pick(turn.html, zh) + '</p></div></div>').join('');
      article.innerHTML =
        '<div class="copy"><p class="brand" dir="ltr">' + link.innerHTML + '</p>' +
        '<h2>' + ruttaT(title) + '</h2><p class="intro-text">' + ruttaT(description) + '</p>' +
        '<div class="dialogue" dir="ltr" lang="' + (zh ? 'zh-CN' : 'en') + '">' + quotes + '</div>' +
        '<audio preload="none" src="../assets/' + clip.src + '?v=desk2"></audio>' +
        '<button class="listen"><i aria-hidden="true"></i><span></span><time dir="ltr"></time></button></div>' +
        '<div dir="ltr" class="screen" lang="' + (zh ? 'zh-CN' : 'en') + '">' + buildRightColumn(c, zh) + '</div>';
      examples.append(article);
      addPlayer(article, clip);
      detachTraces.push(R1.attachTrace(article, id, clip));
    });
    if (firstRender) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
      firstRender = false;
    }
    followScroll();
  }
  window.addEventListener('scroll', followScroll, {passive:true});
  window.addEventListener('resize', followScroll);
  window.addEventListener('pagehide', () => currentAudio?.pause());
  document.addEventListener('ruttalang', render);
})();
