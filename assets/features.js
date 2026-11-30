/* Back-to-top button, ABC Club form and click-to-play videos. YouTube's player loads only after a click. */
(function () {
  // Ad-tracking (UTM) tags from the link that brought the visitor here. Kept only until this tab is closed.
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'], tags = {};
  try { tags = JSON.parse(sessionStorage.getItem('abc_utm')) || {}; } catch (e) { /* storage is off */ }
  var query = new URLSearchParams(location.search);
  if (KEYS.some(function (k) { return query.get(k); })) {
    tags = {};
    KEYS.forEach(function (k) { tags[k] = (query.get(k) || '').slice(0, 150); });
    try { sessionStorage.setItem('abc_utm', JSON.stringify(tags)); } catch (e) { /* storage is off */ }
  }
  // Adds the tags to a form's details. Both forms use this.
  window.abcAddTags = function (data) {
    KEYS.forEach(function (k) { data[k] = typeof tags[k] === 'string' ? tags[k] : ''; });
    return data;
  };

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

  // ABC Club form: "done" shows only after Pabbly has accepted the sign-up
  var club = document.querySelector('.club-form');
  if (club) {
    var err = club.querySelector('.club-err'), btn = club.querySelector('button'), label = btn.textContent, sending = false;
    var MESSAGES = { name: 'Please enter your full name.', email: 'Please enter a valid email address.', phone: 'Please enter a valid mobile number.' };
    var showError = function (message, offerWhatsApp) {
      err.querySelector('span').textContent = message;
      err.querySelector('a').hidden = !offerWhatsApp;
      err.hidden = false;
    };
    var val = function (n) { return club.elements[n].value.trim(); };
    club.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) { return; }
      var data = { name: val('name'), email: val('email'), phone: val('phone'), website: val('website'), page: location.pathname,
        page_title: document.title, referrer: document.referrer.split(/[?#]/)[0] }; // the referrer's query text is dropped for privacy
      var digits = data.phone.replace(/\D/g, '');
      var wrong = !data.name ? 'name' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? 'email'
        : (digits.length < 10 || digits.length > 15 || !/^[+()\d\s.-]+$/.test(data.phone)) ? 'phone' : '';
      if (wrong) { showError(MESSAGES[wrong], false); club.elements[wrong].focus(); return; }
      err.hidden = true;
      sending = btn.disabled = true;
      btn.textContent = 'Sending\u2026';
      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) { ctrl.abort(); } }, 15000);
      fetch(club.getAttribute('action'), {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(window.abcAddTags(data)), signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok && d.ok === true, error: d.error }; });
      }).then(function (res) {
        if (res.ok) {
          var done = club.parentNode.querySelector('.club-ok');
          club.hidden = true;
          done.hidden = false;
          done.focus();
        } else if (MESSAGES[res.error]) {
          showError(MESSAGES[res.error], false);
        } else { throw new Error('not accepted'); }
      }).catch(function () {
        showError('We could not confirm your details. Please try again in a minute, or reach us here:', true);
      }).then(function () {
        clearTimeout(timer);
        sending = btn.disabled = false;
        btn.textContent = label;
      });
    });
  }
})();
