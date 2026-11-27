/*!
 * Egypt Rates Ticker - شريط أسعار الدولار والذهب في مصر
 * A lightweight, dependency-free ticker bar that links readers to live
 * dollar and gold prices in Egypt, updated minute by minute.
 *
 * Usage: place this script where you want the bar to appear:
 *   <script src="ticker.js"></script>
 * Or embed on any site:
 *   <div id="egypt-rates-ticker"></div>
 *   <script src="ticker.js"></script>
 *
 * Live prices source: https://7agalonline.blogspot.com/p/blog-page.html
 */
(function () {
  var RATES_URL = 'https://7agalonline.blogspot.com/p/blog-page.html';

  var bar = document.createElement('a');
  bar.href = RATES_URL;
  bar.target = '_blank';
  bar.rel = 'noopener';
  bar.dir = 'rtl';
  bar.lang = 'ar';
  bar.setAttribute('id', 'egypt-rates-ticker-bar');
  bar.style.cssText = [
    'display:flex', 'align-items:center', 'justify-content:center', 'gap:10px',
    'background:#0F172A', 'color:#fff', 'padding:10px 16px', 'border-radius:10px',
    'font-family:Tahoma,Arial,sans-serif', 'font-size:15px', 'text-decoration:none',
    'direction:rtl', 'box-shadow:0 2px 8px rgba(0,0,0,.25)'
  ].join(';');

  var dot = document.createElement('span');
  dot.style.cssText = 'width:9px;height:9px;border-radius:50%;background:#10B981;display:inline-block;animation:egtPulse 1.6s ease-in-out infinite';
  bar.appendChild(dot);

  var label = document.createElement('span');
  label.textContent = 'أسعار الدولار والذهب في مصر لحظة بلحظة - اضغط للمتابعة المباشرة';
  bar.appendChild(label);

  var style = document.createElement('style');
  style.textContent = '@keyframes egtPulse{0%,100%{opacity:1}50%{opacity:.25}}' +
    '#egypt-rates-ticker-bar:hover{background:#10B981;color:#0F172A}' +
    '#egypt-rates-ticker-bar:hover span:first-child{background:#0F172A}';
  document.head.appendChild(style);

  var mount = document.getElementById('egypt-rates-ticker');
  if (mount) { mount.appendChild(bar); }
  else if (document.currentScript && document.currentScript.parentNode) {
    document.currentScript.parentNode.insertBefore(bar, document.currentScript.nextSibling);
  } else { document.body.appendChild(bar); }
})();
