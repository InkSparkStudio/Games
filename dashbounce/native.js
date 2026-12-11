/* Dash Bounce app shell: phone-only behaviour layered on top of the game.
 * It never changes the game's code. In a normal browser (no Capacitor) it does nothing.
 *  - Android back button: closes the open screen, goes back to the menu, and leaves the app from the menu.
 *  - Keeps the system bars hidden (full screen) when the app comes back.
 *  - Backs up the save into native storage, and restores it if the WebView storage was wiped.
 *  - Turns navigator.vibrate into a light haptic tap on iPhone.
 */
(function () {
  var Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;
  var P = Cap.Plugins || {};
  var App = P.App, Prefs = P.Preferences, Haptics = P.Haptics, Bars = P.SystemBars;
  var SAVE_PREFIXES = ["db_", "dashBounceBest"];
  function isSave(k) { k = String(k); for (var i = 0; i < SAVE_PREFIXES.length; i++) if (k.indexOf(SAVE_PREFIXES[i]) === 0) return true; return false; }

  function $(id) { return document.getElementById(id); }
  function visible(el) { return !!el && !el.hidden && el.offsetParent !== null; }
  function press(id) { var b = $(id); if (b && !b.disabled) { b.click(); return true; } return false; }

  /* ---------- Save backup ---------- */
  if (Prefs) {
    try {
      var origSet = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        origSet.apply(this, arguments);
        if (this === window.localStorage && isSave(k)) {
          Prefs.set({ key: 'backup:' + k, value: String(v) }).catch(function () {});
        }
      };
      Prefs.keys().then(function (res) {
        var keys = (res && res.keys) || [], restored = false, jobs = [];
        keys.forEach(function (bk) {
          if (bk.indexOf('backup:') !== 0) return;
          var k = bk.slice(7);
          if (localStorage.getItem(k) !== null) return;
          jobs.push(Prefs.get({ key: bk }).then(function (r) {
            if (r && r.value != null) { origSet.call(localStorage, k, r.value); restored = true; }
          }));
        });
        return Promise.all(jobs).then(function () {
          // The game reads its save at start-up, so reload once if we just put it back.
          if (restored && !sessionStorage.getItem('app-restored')) {
            sessionStorage.setItem('app-restored', '1');
            location.reload();
          }
        });
      }).catch(function () {});
    } catch (e) { /* storage unavailable */ }
  }

  /* ---------- Haptics on iPhone ---------- */
  if (Haptics && Cap.getPlatform() === 'ios') {
    try {
      navigator.vibrate = function () { Haptics.impact({ style: 'MEDIUM' }).catch(function () {}); return true; };
    } catch (e) { /* ignore */ }
  }

  /* ---------- Full screen ---------- */
  function hideBars() { if (Bars && Bars.hide) Bars.hide({}).catch(function () {}); }

  /* ---------- Back button and app lifecycle ---------- */
  if (App) {
    App.addListener('backButton', function () {
      // InkPlus store / daily / keep-going sheet open: back closes it (the keep-going offer counts as No thanks).
      if (window.InkPlus && InkPlus.isOpen && InkPlus.isOpen()) { InkPlus.close(); return; }
      if (visible($('shop'))) { press('closeShop'); return; }
      if (visible($('over'))) { press('toMenu'); return; }
      // Menu, or in the middle of a run: leave the app (Android keeps it in the background).
      App.minimizeApp();
    });
    App.addListener('resume', hideBars);
  }
  document.addEventListener('DOMContentLoaded', hideBars);
})();
