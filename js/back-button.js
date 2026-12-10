(function () {
  function init() {
    var path = window.location.pathname.replace(/\/index\.html$/, '');
    var isHome = path === '/' || path === '';
    if (isHome) return;

    if (window.history.length <= 1) return;

    var btn = document.createElement('div');
    btn.id = 'back-history-btn';
    btn.title = '返回上一页';
    btn.innerHTML = '<i class="fas fa-arrow-left"></i>';
    btn.addEventListener('click', function () {
      window.history.back();
    });
    document.body.appendChild(btn);

    // 淡入
    requestAnimationFrame(function () {
      btn.classList.add('is-visible');
    });

    // 同时支持键盘 Esc 返回
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') window.history.back();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
