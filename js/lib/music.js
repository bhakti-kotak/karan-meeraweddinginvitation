/* ==========================================================================
   Background music
   Plays WEDDING.music.src (or a YouTube video's audio), looped, with a soft
   fade-in. If the file cannot be played the site stays silent — it never
   substitutes other music. Browsers only allow sound after a tap, so music
   begins with the guest's first one. There is no on-screen control; it
   pauses by itself whenever the guest leaves the tab.
   ========================================================================== */
(function (KM) {
  var cfg = function () { return (window.WEDDING && window.WEDDING.music) || {}; };
  var state = { on: false, audio: null, wanted: false, fails: 0 };

  var vol = function () { return Math.max(0, Math.min(1, cfg().volume == null ? 0.55 : cfg().volume)); };

  function playFile() {
    if (!state.audio) {
      var a = new Audio(cfg().src); a.preload = 'auto'; var st = cfg().startAt || 0;
      a.loop = !st;
      if (st) {
        a.addEventListener('loadedmetadata', function () { try { a.currentTime = st; } catch (e) {} });
        a.addEventListener('ended', function () { a.currentTime = st; a.play(); });
      }
      a.addEventListener('error', function () {
        console.warn('Background music could not be played: ' + cfg().src);
        state.audio = null; state.fails++; retry();
      });
      state.audio = a;
    }
    state.audio.volume = 0;
    var p = state.audio.play();
    if (p && p.catch) p.catch(function (err) { if (err.name === 'NotAllowedError') retry(); });
    var t0 = performance.now();
    (function up() { if (!state.audio || !state.on) return; var k = Math.min(1, (performance.now() - t0) / 2000); state.audio.volume = vol() * k; if (k < 1) requestAnimationFrame(up); })();
    return p;
  }
  /* Try again on the guest's next tap (at most three failed loads). */
  function retry() {
    state.on = false; state.autostarted = false;
    if (state.fails < 3) KM.Music.autostart();
  }


  /* ------------------------------------------------------------ YouTube */
  var ytFailed = false, ytApi = null;
  function loadYT() {
    if (ytApi) return ytApi;
    ytApi = new Promise(function (resolve, reject) {
      if (window.YT && window.YT.Player) return resolve();
      var done = false, prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) prev(); done = true; resolve(); };
      var tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api'; tag.async = true;
      tag.onerror = function () { reject(new Error('yt api')); };
      document.head.appendChild(tag);
      setTimeout(function () { if (!done) reject(new Error('yt timeout')); }, 9000);
    });
    return ytApi;
  }
  function ytFallback() {
    ytFailed = true;
    var wasOn = state.on;
    if (state.yt) { try { state.yt.destroy(); } catch (e) {} state.yt = null; }
    state.on = false;
    if (wasOn || state.wanted) { KM.Music.play(); }
  }
  function ytFade(to, ms) {
    var pl = state.yt; if (!pl || !pl.setVolume) return;
    var from = pl.getVolume ? pl.getVolume() : 0, t0 = performance.now();
    (function step() {
      var k = Math.min(1, (performance.now() - t0) / ms);
      try { pl.setVolume(Math.round(from + (to - from) * k)); } catch (e) { return; }
      if (k < 1) requestAnimationFrame(step); else if (to === 0 && !state.on) { try { pl.pauseVideo(); } catch (e) {} }
    })();
  }
  function playYT() {
    if (state.yt && state.ytReady) { state.yt.setVolume(0); state.yt.playVideo(); ytFade(Math.round(vol() * 100), 2000); return; }
    if (state.ytLoading) return;
    state.ytLoading = true;
    loadYT().then(function () {
      var host = document.createElement('div');
      host.className = 'yt-host'; host.setAttribute('aria-hidden', 'true');
      host.innerHTML = '<div id="km-yt"></div>';
      document.body.appendChild(host);
      var id = cfg().youtube;
      state.yt = new window.YT.Player('km-yt', {
        width: '200', height: '200', videoId: id,
        playerVars: { start: cfg().youtubeStart || 0, autoplay: 0, controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: function () { state.ytReady = true; state.ytLoading = false; if (state.on) { state.yt.setVolume(0); state.yt.playVideo(); ytFade(Math.round(vol() * 100), 2000); } },
          onStateChange: function (e) { if (e.data === 0 && state.on) { try { state.yt.seekTo(cfg().youtubeStart || 0, true); state.yt.playVideo(); } catch (err) {} } },
          onError: function () { state.ytLoading = false; ytFallback(); },
        },
      });
    }).catch(function () { state.ytLoading = false; ytFallback(); });
  }

  KM.Music = {
    available: function () { return cfg().enabled !== false && !!(cfg().src || cfg().youtube); },
    isPlaying: function () { return state.on; },
    play: function () {
      if (state.on || !this.available()) return;
      if (cfg().youtube && !ytFailed) { state.on = state.wanted = true; playYT(); }
      else if (cfg().src) { state.on = state.wanted = true; playFile(); }
    },
    pause: function () {
      if (!state.on) return;
      state.on = false; state.wanted = false;
      if (state.audio) state.audio.pause();
      if (state.yt && state.ytReady) { ytFade(0, 900); }
    },
    /* Begin on the guest's first tap, click or key press. */
    autostart: function () {
      if (!this.available() || state.autostarted) return;
      state.autostarted = true;
      var evs = ['pointerdown', 'keydown', 'touchend', 'click'];
      function go() {
        evs.forEach(function (n) { document.removeEventListener(n, go, true); });
        KM.Music.play();
      }
      evs.forEach(function (n) { document.addEventListener(n, go, true); });
    },
  };

  /* Quiet while the guest is in another tab or app; resumes when they return. */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (state.on) { state.hiddenPause = true; KM.Music.pause(); } }
    else if (state.hiddenPause) { state.hiddenPause = false; KM.Music.play(); }
  });
})(window.KM);
