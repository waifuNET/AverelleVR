// Язык: ?lang= -> сохранённый выбор -> язык браузера. Ставится до отрисовки, чтобы текст не мигал.
(function () {
  var root = document.documentElement;
  function stored() { try { return localStorage.getItem('lang'); } catch (e) { return null; } }
  function apply(l) { root.lang = l === 'ru' ? 'ru' : 'en'; }
  var q = new URLSearchParams(location.search).get('lang');
  apply(q || stored() || ((navigator.language || '').toLowerCase().indexOf('ru') === 0 ? 'ru' : 'en'));

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        apply(b.dataset.set);
        try { localStorage.setItem('lang', b.dataset.set); } catch (e) {}
        var url = new URL(location.href);
        if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(null, '', url); }
      });
    });

    // номер последней версии - из релизов GitHub; не ответил - остаётся тот, что в странице
    var ver = document.querySelector('[data-version]');
    if (ver && window.fetch) {
      fetch('https://api.github.com/repos/waifuNET/AverelleVR/releases?per_page=1')
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (l) {
          var m = l[0] && /^v(\d+\.\d+\.\d+)/.exec(l[0].tag_name);
          if (m) ver.textContent = m[1];
        })
        .catch(function () {});
    }

    var viewer = document.getElementById('viewer');
    document.querySelectorAll('a.zoom').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!viewer.showModal) return;
        e.preventDefault();
        viewer.querySelector('img').src = a.href;
        viewer.showModal();
      });
    });
    viewer.addEventListener('click', function () { viewer.close(); });

    // на телефоне содержание свёрнуто и закрывается после выбора
    var toc = document.getElementById('toc');
    if (toc) {
      var narrow = window.matchMedia('(max-width: 900px)');
      if (narrow.matches) toc.open = false;
      toc.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { if (narrow.matches) toc.open = false; });
      });
      // после сворачивания содержания и выбора языка высота страницы меняется - вернуться к якорю
      var target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  });
})();
