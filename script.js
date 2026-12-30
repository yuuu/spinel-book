// 見出しの横に、その見出しへのリンクをコピーするボタンを付ける
(function () {
  var ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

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
