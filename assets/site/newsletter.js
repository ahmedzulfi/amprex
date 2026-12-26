/* A Kit signup conversion is recorded only after the provider displays success.
   Contact-form routing and its tracking are unchanged; no email is read or sent to analytics. */
(function () {
  var area = document.querySelector('.footer-kit');
  if (!area || typeof MutationObserver === 'undefined') return;
  var pending = null;
  var formSelector = 'form.formkit-form[data-uid="910122e22f"]';
  area.addEventListener('submit', function (event) {
    if (!event.target.matches(formSelector)) return;
    pending = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
  }, true);
  var observer = new MutationObserver(function () {
    if (!pending) return;
    var success = area.querySelector('.formkit-alert-success');
    if (!success || !success.textContent.trim()) return;
    var id = pending;
    pending = null;
    if (window.amprexTracking) window.amprexTracking.conversion('newsletter', id);
  });
  observer.observe(area, {childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
})();