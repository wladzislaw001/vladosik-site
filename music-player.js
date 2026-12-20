(() => {
  // The catalog and its recordings ship beside this script, including on project Pages.
  const catalog = new URL('./catalog.json', document.currentScript?.src || document.baseURI);
  const directory = new URL('./', catalog);
  const consoleElement = document.querySelector('.record-console');
  const get = (name) => document.getElementById(name);
  const audio = get('music-audio');
  const play = get('record-play');
  const mute = get('record-mute');
  const seek = get('record-seek');
  const list = get('record-tracks');
  const status = get('record-status');
  // Publishing is not available from the public player.
  const manage = get('record-manage');
  if (manage) manage.hidden = true;

  const words = {
    ru: { loading: 'Загружаем плейлист…', empty: 'На сайте пока нет треков.', loadError: 'Плейлист недоступен. Обнови страницу.', upload: 'Загрузить трек', queue: 'Плейлист', add: 'Добавить с устройства', hint: 'Файлы для прослушивания в этой вкладке.', play: 'Воспроизвести', pause: 'Пауза', mute: 'Выключить звук', unmute: 'Включить звук', seek: 'Позиция воспроизведения', error: 'Не удалось воспроизвести файл. Попробуй MP3 или WAV.' },
    en: { loading: 'Loading playlist…', empty: 'No tracks here yet.', loadError: 'Unable to load the playlist. Refresh the page.', upload: 'Upload a track', queue: 'Playlist', add: 'Add from device', hint: 'Files are available in this tab only.', play: 'Play', pause: 'Pause', mute: 'Mute', unmute: 'Unmute', seek: 'Playback position', error: 'This file could not be played. Try MP3 or WAV.' },
    pl: { loading: 'Wczytywanie playlisty…', empty: 'Nie ma jeszcze utworów.', loadError: 'Nie udało się wczytać playlisty. Odśwież stronę.', upload: 'Dodaj utwór', queue: 'Playlista', add: 'Dodaj z urządzenia', hint: 'Pliki dostępne tylko w tej karcie.', play: 'Odtwórz', pause: 'Wstrzymaj', mute: 'Wycisz', unmute: 'Włącz dźwięk', seek: 'Pozycja odtwarzania', error: 'Nie udało się odtworzyć pliku. Spróbuj MP3 lub WAV.' }
  };
  const controlWords = {
    ru: { previous:'Предыдущий трек', next:'Следующий трек', volume:'Громкость', tone:'Звучание', flat:'Оригинал', bass:'Больше баса', voice:'Ясный вокал', warm:'Тёплый звук', settings:'Звук' },
    en: { previous:'Previous track', next:'Next track', volume:'Volume', tone:'Sound preset', flat:'Original', bass:'Bass boost', voice:'Clear vocals', warm:'Warm sound', settings:'Sound' },
    pl: { previous:'Poprzedni utwór', next:'Następny utwór', volume:'Głośność', tone:'Brzmienie', flat:'Oryginał', bass:'Więcej basu', voice:'Wyraźny wokal', warm:'Ciepłe brzmienie', settings:'Dźwięk' }
  };
  const presets = { flat:[0,0,0,1], bass:[5,0,0,.62], voice:[-3,4,1,.65], warm:[2,0,-4,.79] };
  const skips = [...document.querySelectorAll('[data-record-step]')];
  const volumes = [...document.querySelectorAll('[data-record-volume]')];
  const tones = [...document.querySelectorAll('[data-record-tone]')];
  const muteButtons = [mute,get('record-dock-mute')];
  let volume = 1;
  let muted = false;
  let tone = 'flat';
  let filters;
  let masterGain;
  let headroom;
  let bassAverage = 0;
  let lastBeat = -1000;
  const tracks = [];
  let libraryState = 'loading';
  let current = 0;
  let failed = false;

  const dock = get('record-dock');
  const dockPlay = get('record-dock-play');
  const wave = get('record-wave');
  const drawing = wave.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let playerUsed = false;
  let audioContext;
  let analyser;
  let bins;
  let animation;

  function prepareSound() {
    try {
      if (!audioContext) {
        const AudioContext = window.AudioContext ?? window.webkitAudioContext;
        if (!AudioContext) return;
        audioContext = new AudioContext();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = .58;
        filters = [['lowshelf',115],['peaking',2100],['highshelf',4800]].map(([type,frequency]) => {
          const filter = audioContext.createBiquadFilter();
          filter.type = type;
          filter.frequency.value = frequency;
          return filter;
        });
        headroom = audioContext.createGain();
        masterGain = audioContext.createGain();
        let node = audioContext.createMediaElementSource(audio);
        for (const stage of [...filters,headroom,analyser,masterGain,audioContext.destination]) {
          node.connect(stage);
          node = stage;
        }
        bins = new Uint8Array(analyser.frequencyBinCount);
        applySound();
      }
      if (['suspended','interrupted'].includes(audioContext.state)) audioContext.resume().catch(() => {});
    } catch {}
  }

  function applySound() {
    const level = muted ? 0 : volume;
    if (masterGain) {
      audio.volume = 1;
      masterGain.gain.setTargetAtTime(level,audioContext.currentTime,.018);
      const preset = presets[tone];
      filters.forEach((filter,index) => filter.gain.setTargetAtTime(preset[index],audioContext.currentTime,.025));
      headroom.gain.setTargetAtTime(preset[3],audioContext.currentTime,.025);
    } else {
      audio.volume = level;
    }
    volumes.forEach((input) => { input.value = volume; });
    tones.forEach((input) => { input.value = tone; });
    syncControls();
  }

  function meow() {
    const now = audioContext.currentTime;
    const voice = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    voice.type = 'sawtooth';
    voice.frequency.setValueAtTime(340,now);
    voice.frequency.exponentialRampToValueAtTime(575,now+.22);
    voice.frequency.exponentialRampToValueAtTime(255,now+.68);
    envelope.gain.setValueAtTime(.001,now);
    envelope.gain.exponentialRampToValueAtTime(.15,now+.11);
    envelope.gain.exponentialRampToValueAtTime(.001,now+.72);
    for (const [from,to] of [[680,455],[1580,920]]) {
      const formant = audioContext.createBiquadFilter();
      formant.type = 'bandpass';
      formant.Q.value = 3.2;
      formant.frequency.setValueAtTime(from,now);
      formant.frequency.exponentialRampToValueAtTime(to,now+.64);
      voice.connect(formant).connect(envelope);
    }
    envelope.connect(masterGain);
    voice.onended = () => { voice.disconnect(); envelope.disconnect(); };
    voice.start(now);
    voice.stop(now+.74);
  }

  function paintWave(playing) {
    if (!drawing) return;
    drawing.clearRect(0,0,wave.width,wave.height);
    if (playing && analyser && !reducedMotion.matches) analyser.getByteFrequencyData(bins);
    const live = playing && bins && !reducedMotion.matches;
    let pulse = 0;
    if (live) {
      const now = performance.now();
      const low = (bins[1] + bins[2] + bins[3] + bins[4])/1020;
      bassAverage += (low - bassAverage)*.045;
      if (low > Math.max(.18,bassAverage*1.22) && now-lastBeat > 255) lastBeat = now;
      pulse = Math.max(0,1-(now-lastBeat)/240)*low;
    }
    consoleElement.style.setProperty('--beat',pulse.toFixed(3));
    const progress = Number(seek.max) ? Number(seek.value)/Number(seek.max) : 0;
    for (let i=0; i<56; i++) {
      const level = live ? bins[Math.round((i/55)**1.65*125)]/255 : 0;
      const height = 3 + level*44;
      const hue = 34 + current*49 + (live ? level*28 : 0);
      drawing.fillStyle = 'hsl(' + hue + ' 94% ' + (i/55 <= progress ? 72 : 47) + '%)';
      drawing.fillRect(i*8,(wave.height-height)/2,3,height);
    }
  }

  function animate() {
    paintWave(true);
    animation = requestAnimationFrame(animate);
  }

  function labels() {
    return words[document.documentElement.lang] ?? words.ru;
  }

  function displayTime(seconds) {
    const total = Number.isFinite(seconds) ? Math.floor(seconds) : 0;
    return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
  }

  function syncTime() {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    seek.disabled = !duration;
    seek.max = duration;
    seek.value = audio.currentTime;
    get('record-current').textContent = displayTime(audio.currentTime);
    get('record-duration').textContent = displayTime(duration);
    get('record-dock-time').textContent = displayTime(audio.currentTime);
    if (audio.paused || reducedMotion.matches) paintWave(false);
  }

  function syncControls() {
    const text = labels();
    const playing = !audio.paused && !audio.ended;
    consoleElement.classList.toggle('is-playing', playing);
    play.setAttribute('aria-label', text[playing ? 'pause' : 'play']);
    const effects = controlWords[document.documentElement.lang] ?? controlWords.ru;
    muteButtons.forEach((button) => {
      button.setAttribute('aria-label', text[muted ? 'unmute' : 'mute']);
      button.setAttribute('aria-pressed',String(muted));
    });
    skips.forEach((button) => {
      const direction = Number(button.dataset.recordStep);
      button.setAttribute('aria-label',effects[direction < 0 ? 'previous' : 'next']);
      button.disabled = current+direction < 0 || current+direction >= tracks.length;
    });
    dock.hidden = !playerUsed;
    dock.classList.toggle('is-playing', playing);
    dockPlay.setAttribute('aria-label', text[playing ? 'pause' : 'play']);
    const showWave = playing && document.body.dataset.page === 'music' && !reducedMotion.matches;
    if (showWave && animation == null) animate();
    if (!showWave && animation != null) {
      cancelAnimationFrame(animation);
      animation = null;
      paintWave(false);
    }
    status.hidden = !failed;
    status.textContent = text.error;
  }

  function start(withMeow = false) {
    if (!tracks[current]) return;
    showTrackURL();
    playerUsed = true;
    document.body.classList.add('music-session');
    prepareSound();
    if (withMeow && masterGain && !muted && volume > 0) meow();
    if (audio.error) audio.load();
    audio.play().catch((error) => {
      if (error.name === 'AbortError') return;
      failed = true;
      syncControls();
    });
  }

  function select(index, autoplay) {
    if (!tracks[index]) return;
    current = index;
    failed = false;
    bassAverage = 0;
    lastBeat = -1000;
    const track = tracks[current];
    audio.src = track.url;
    // Returning from a book or an embedded room must not restart the current song.
    get('record-dock-title').href = musicHash(track);
    syncTime();
    render();
    if (autoplay) start();
  }

  function appendTrack(track,index) {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = track.title || 'S‑94';
    if (track.duration) button.dataset.time = track.duration;
    button.addEventListener('click', () => {
      if (current === index) {
        if (audio.paused) start(); else audio.pause();
      } else {
        select(index,true);
      }
    });
    row.append(button);
    list.append(row);
  }

  function render() {
    const text = labels();
    const track = tracks[current];
    const title = track?.title || 'S‑94';
    get('record-title').textContent = title;
    get('record-dock-title').textContent = title;
    get('record-detail').textContent = track ? 'S‑94' : text[libraryState];
    consoleElement.querySelector('.record-controls').hidden = !track;
    consoleElement.querySelector('.record-queue').hidden = !track;
    play.disabled = dockPlay.disabled = !track;
    paintWave(false);
    get('record-queue-title').textContent = text.queue + (track ? ' · ' + (current+1) + ' / ' + tracks.length : '');
    seek.setAttribute('aria-label', text.seek);
    const effects = controlWords[document.documentElement.lang] ?? controlWords.ru;
    document.querySelectorAll('[data-record-word]').forEach((item) => {
      item.textContent = effects[item.dataset.recordWord];
      if (item.tagName === 'SUMMARY') item.setAttribute('aria-label', item.textContent);
    });
    [...list.children].forEach((row,index) => {
      if (index === current) row.firstElementChild.setAttribute('aria-current','true');
      else row.firstElementChild.removeAttribute('aria-current');
    });
    if (track) revealSelectedTrack();
    syncControls();
  }

  function revealSelectedTrack() {
    const selected = list.children[current];
    if (!selected || !list.clientHeight) return;
    const outer = list.getBoundingClientRect(), inner = selected.getBoundingClientRect();
    if (inner.top < outer.top) list.scrollTop += inner.top-outer.top;
    else if (inner.bottom > outer.bottom) list.scrollTop += inner.bottom-outer.bottom;
  }

  function toggle() {
    if (audio.paused) start(true); else audio.pause();
  }
  play.addEventListener('click',toggle);
  dockPlay.addEventListener('click',toggle);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change',syncControls);
  else reducedMotion.addListener?.(syncControls);
  muteButtons.forEach((button) => button.addEventListener('click', () => {
    muted = !muted;
    applySound();
  }));
  skips.forEach((button) => button.addEventListener('click', () => {
    const target = current+Number(button.dataset.recordStep);
    if (target >= 0 && target < tracks.length) {
      select(target,!audio.paused || audio.ended);
      showTrackURL();
    }
  }));
  volumes.forEach((input) => input.addEventListener('input', () => {
    volume = Number(input.value);
    muted = false;
    applySound();
  }));
  tones.forEach((input) => input.addEventListener('change', () => {
    tone = input.value;
    applySound();
  }));
  seek.addEventListener('input', () => { audio.currentTime = Number(seek.value); });
  ['loadedmetadata','durationchange','emptied','timeupdate'].forEach((event) => audio.addEventListener(event,syncTime));
  ['play','pause'].forEach((event) => audio.addEventListener(event,syncControls));
  audio.addEventListener('playing', () => { failed = false; syncControls(); });
  audio.addEventListener('error', () => { failed = true; syncControls(); });
  audio.addEventListener('ended', () => {
    if (current + 1 < tracks.length) select(current + 1,true);
    else syncControls();
  });
  new MutationObserver(render).observe(document.documentElement,{ attributes: true, attributeFilter: ['lang'] });
  render();
  syncTime();
  function musicHash(track) {
    return track.id ? '#music=' + encodeURIComponent(track.id) : '#music';
  }

  function showTrackURL() {
    if (location.hash !== '#music' && !location.hash.startsWith('#music=')) return;
    const hash = musicHash(tracks[current]);
    if (location.hash !== hash) {
      try { history.replaceState(history.state, '', hash); } catch {}
    }
  }

  function galleryIndex() {
    if (!location.hash.startsWith('#music=')) return -1;
    try {
      const id = decodeURIComponent(location.hash.slice(7));
      return id ? tracks.findIndex(track => track.id === id) : -1;
    } catch {
      return -1;
    }
  }

  function selectFromGallery() {
    // app.js manages #listen= and the iframe. Keep the top-level audio node alive.
    const index = galleryIndex();
    if (index >= 0 && index !== current) select(index, !audio.paused);
    revealSelectedTrack();
    syncControls();
  }

  function recordingURL(path) {
    if (typeof path !== 'string' || !path.trim()) return null;
    try {
      const file = new URL(path, catalog);
      if (file.origin !== directory.origin || !file.pathname.startsWith(directory.pathname)) return null;
      return file.href;
    } catch {
      return null;
    }
  }

  async function addPublishedTracks() {
    const response = await fetch(catalog, { mode: 'same-origin' });
    if (!response.ok) throw new Error('Playlist unavailable');
    const data = await response.json();
    if (!Array.isArray(data.works)) throw new Error('Invalid playlist');
    for (const work of data.works) {
      if (work?.kind !== 'track' || work.state !== 'published') continue;
      const url = recordingURL(work.url);
      if (!url) continue;
      const title = work.position ? String(work.position).padStart(2,'0')+' · '+work.title : work.title;
      const track = {url,title,id:String(work.id ?? ''),duration:work.duration};
      tracks.push(track);
      appendTrack(track,tracks.length-1);
    }
    libraryState = 'empty';
    if (tracks.length) select(Math.max(0,galleryIndex()),false);
    else render();
  }

  addPublishedTracks().catch(() => {
    libraryState = 'loadError';
    render();
  });
  addEventListener('hashchange',selectFromGallery);
})();
