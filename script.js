// 見出しの横に、その見出しへのリンクをコピーするボタンを付ける
(function () {
  var ICON = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  document.querySelectorAll('main h2[id]').forEach(function (h) {
    var label = h.textContent.trim();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-link';
    btn.innerHTML = ICON;
    btn.setAttribute('aria-label', '「' + label + '」へのリンクをコピー');
    btn.title = 'この見出しへのリンクをコピー';
    var timer;
    btn.addEventListener('click', function () {
      var url = location.origin + location.pathname + '#' + h.id;
      copy(url).then(function () {
        btn.innerHTML = CHECK;
        btn.classList.add('done');
        btn.title = 'コピーしました';
        btn.setAttribute('aria-label', 'リンクをコピーしました');
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.innerHTML = ICON;
          btn.classList.remove('done');
          btn.title = 'この見出しへのリンクをコピー';
          btn.setAttribute('aria-label', '「' + label + '」へのリンクをコピー');
        }, 1600);
      }, function () {
        location.hash = h.id;
      });
    });
    h.appendChild(btn);
  });
})();

// TOPへ戻るフローティングボタン
(function () {
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'to-top';
  btn.setAttribute('aria-label', 'ページの先頭へ戻る');
  btn.title = 'ページの先頭へ戻る';
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
  btn.addEventListener('click', function () {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    var target = document.querySelector('.bar a, .cover a');
    if (target) target.focus({ preventScroll: true });
  });
  document.body.appendChild(btn);
  function update() { btn.classList.toggle('show', window.scrollY > 600); }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// スマホ表示での章の一覧（ハンバーガーメニュー）
(function () {
  var bar = document.querySelector('.bar');
  var side = document.querySelector('.side');
  if (!bar || !side) return;
  var details = side.querySelector('details');
  if (details) details.open = true;
  side.id = 'chapter-nav';

  var OPEN = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var CLOSE = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-btn';
  btn.setAttribute('aria-controls', 'chapter-nav');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', '章の一覧を開く');
  btn.innerHTML = OPEN;
  bar.appendChild(btn);

  var backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  var mq = matchMedia('(max-width:960px)');
  function setBarHeight() {
    document.documentElement.style.setProperty('--bar-h', bar.offsetHeight + 'px');
  }
  function setOpen(open, restoreFocus) {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? '章の一覧を閉じる' : '章の一覧を開く');
    btn.innerHTML = open ? CLOSE : OPEN;
    if (open) {
      setBarHeight();
      var cur = side.querySelector('a[aria-current]') || side.querySelector('a');
      if (cur) { cur.scrollIntoView({ block: 'center' }); cur.focus({ preventScroll: true }); }
    } else if (restoreFocus) {
      btn.focus();
    }
  }
  function syncInert() {
    // スマホ表示で閉じている間は、一覧をキーボード操作の対象から外す
    if (mq.matches && !document.body.classList.contains('nav-open')) side.setAttribute('inert', '');
    else side.removeAttribute('inert');
  }
  btn.addEventListener('click', function () {
    setOpen(!document.body.classList.contains('nav-open'), false);
    syncInert();
  });
  backdrop.addEventListener('click', function () { setOpen(false, true); syncInert(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { setOpen(false, true); syncInert(); }
  });
  side.addEventListener('click', function (e) {
    if (e.target.closest('a') && mq.matches) { setOpen(false, false); syncInert(); }
  });
  mq.addEventListener('change', function () {
    if (!mq.matches) setOpen(false, false);
    syncInert();
  });
  window.addEventListener('resize', setBarHeight);
  setBarHeight();
  syncInert();
})();
