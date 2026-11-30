/* Back-to-top button and click-to-play videos. YouTube's player loads only after a click. */
(function () {
  var top = document.querySelector('.fab-top');
  if (top) {
    var show = function () { top.classList.toggle('show', (window.scrollY || 0) > 600); };
    window.addEventListener('scroll', show, { passive: true });
    show();
    top.addEventListener('click', function () {
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });
  }

  var playing = null; // { frame, before } so only one video plays at a time
  function play(frame, link) {
    if (playing) { playing.frame.innerHTML = playing.before; }
    playing = { frame: frame, before: frame.innerHTML };
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + link.getAttribute('data-vid') + '?autoplay=1&rel=0&playsinline=1';
    f.title = link.getAttribute('data-title');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.innerHTML = '';
    frame.appendChild(f);
    f.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-vid]');
    if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey) { return; } // otherwise the link opens YouTube
    e.preventDefault();
    var stage = document.getElementById('vstage');
    if (!stage) { play(link.closest('.vframe'), link); return; }
    var id = link.getAttribute('data-vid');
    document.querySelectorAll('.vlist a').forEach(function (a) {
      if (a.getAttribute('data-vid') === id) { a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
    });
    document.getElementById('vnow').textContent = link.getAttribute('data-title');
    play(stage, link);
    var box = stage.getBoundingClientRect();
    if (box.top < 0 || box.top > window.innerHeight * 0.5) { stage.scrollIntoView({ block: 'start' }); }
  });
})();
