// Переключение RU/KY без фреймворков: блоки с data-lang показываются по
// одному. Выбор запоминается, чтобы при переходе между страницами язык
// не сбрасывался.
(function () {
  var STORAGE_KEY = 'maltap-lang';
  var supported = ['ru', 'ky'];

  function apply(lang) {
    if (supported.indexOf(lang) === -1) lang = 'ru';
    document.documentElement.lang = lang;

    // Именно main[...]: у кнопок переключателя тот же атрибут, и без
    // уточнения они получали/теряли is-active вместе с контентом.
    var blocks = document.querySelectorAll('main[data-lang]');
    for (var i = 0; i < blocks.length; i++) {
      blocks[i].classList.toggle('is-active', blocks[i].getAttribute('data-lang') === lang);
    }

    var buttons = document.querySelectorAll('.langs button');
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].setAttribute('aria-pressed', String(buttons[j].dataset.lang === lang));
    }

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* приватный режим */ }
  }

  function initial() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved;
    } catch (e) { /* приватный режим */ }
    return (navigator.language || 'ru').slice(0, 2) === 'ky' ? 'ky' : 'ru';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.langs button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () { apply(this.dataset.lang); });
    }
    apply(initial());
  });
})();
