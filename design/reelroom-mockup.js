(function(){
  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-theme-btn]');
  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    buttons.forEach(function(btn){
      var active = btn.getAttribute('data-theme-btn') === theme;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active);
    });
    localStorage.setItem('reelroom-theme', theme);
  }
  var saved = localStorage.getItem('reelroom-theme');
  var preferred = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(preferred);
  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
      applyTheme(btn.getAttribute('data-theme-btn'));
    });
  });
})();
