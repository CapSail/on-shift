// Anonymous play counter (app_plays, Cap's Firebase project app-plays-qimpw). Copied unchanged from
// Projects & Code/app_plays/ping.js. One +1 per device per day; no IDs, cookies or personal data; never on
// localhost; fails silently. Its own key 'p.onshift' only, never a save.
// @ts-nocheck
export {};
(function () {
  var APP = 'onshift';
  try {
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;
    var day = new Date().toISOString().slice(0, 10), k = 'p.' + APP;
    if (localStorage.getItem(k) === day) return;
    localStorage.setItem(k, day);
    var doc = 'projects/app-plays-qimpw/databases/(default)/documents/d/' + APP + '_' + day;
    fetch('https://firestore.googleapis.com/v1/projects/app-plays-qimpw/databases/(default)/documents:commit', {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ writes: [{ transform: { document: doc, fieldTransforms: [{ fieldPath: 'n', increment: { integerValue: '1' } }] } }] })
    }).catch(function () {});
  } catch (e) {}
})();
