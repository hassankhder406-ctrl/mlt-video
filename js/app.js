// Reads config.json and shows the chosen video. Edit config.json to change videos.
(function () {
  var params = new URLSearchParams(location.search);
  var wanted = params.get('v');

  function toEmbed(raw) {
    var u;
    try { u = new URL(raw); } catch (e) { return null; }
    var host = u.hostname.replace(/^www\.|^m\./, '');
    var m;
    // YouTube
    if (host === 'youtu.be') return { src: 'https://www.youtube-nocookie.com/embed/' + u.pathname.slice(1).split('/')[0] + '?rel=0' };
    if (host.endsWith('youtube.com')) {
      if (u.searchParams.get('v')) return { src: 'https://www.youtube-nocookie.com/embed/' + u.searchParams.get('v') + '?rel=0' };
      if ((m = u.pathname.match(/\/(shorts|embed|live)\/([\w-]+)/))) return { src: 'https://www.youtube-nocookie.com/embed/' + m[2] + '?rel=0', vertical: m[1] === 'shorts' };
    }
    // Google Drive (file must be shared "Anyone with the link")
    if (host === 'drive.google.com') {
      var id = (u.pathname.match(/\/file\/d\/([\w-]+)/) || [])[1] || u.searchParams.get('id');
      if (id) return { src: 'https://drive.google.com/file/d/' + id + '/preview' };
    }
    // TikTok (use the full link: tiktok.com/@user/video/123...)
    if (host === 'tiktok.com' && (m = u.pathname.match(/\/video\/(\d+)/)))
      return { src: 'https://www.tiktok.com/player/v1/' + m[1] + '?description=1&rel=0', vertical: true };
    // Vimeo
    if (host === 'vimeo.com' && (m = u.pathname.match(/\/(\d+)/))) return { src: 'https://player.vimeo.com/video/' + m[1] };
    // Direct video file
    if (/\.(mp4|webm|ogg|mov)(\?|$)/i.test(u.pathname)) return { file: raw };
    // Anything else: try embedding the link as-is
    return { src: raw };
  }

  function show(video) {
    document.getElementById('title').textContent = video.title || '';
    document.getElementById('desc').textContent = video.description || '';
    if (video.title) document.title = video.title + ' | Galala University';
    var player = document.getElementById('player');
    var e = toEmbed(video.url);
    player.innerHTML = '';
    if (!e) { player.innerHTML = '<div class="error">This video link could not be read.</div>'; return; }
    if (e.vertical) player.classList.add('vertical');
    var el;
    if (e.file) {
      el = document.createElement('video');
      el.src = e.file; el.controls = true; el.playsInline = true; el.preload = 'metadata';
    } else {
      el = document.createElement('iframe');
      el.src = e.src;
      el.title = video.title || 'Video';
      el.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share';
      el.allowFullscreen = true;
      el.referrerPolicy = 'strict-origin-when-cross-origin';
    }
    player.appendChild(el);
    var fb = document.getElementById('fallback');
    document.getElementById('fallback-link').href = video.url;
    fb.hidden = false;
  }

  fetch('config.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (cfg) {
      if (cfg.organization) document.getElementById('org').textContent = cfg.organization;
      var list = cfg.videos || [];
      var video = list.filter(function (v) { return v.id === wanted; })[0] || list[0];
      if (video) show(video);
    })
    .catch(function () {
      document.getElementById('player').innerHTML = '<div class="error">Could not load the video settings. Please refresh.</div>';
    });
})();
