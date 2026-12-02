/**
 * Watchlist search for the "צפייה בגרפים" panel.
 * Adds a search field at the top of the panel and filters rows by ticker,
 * name or security number, using each row's visible text.
 *
 * Usage:
 *   initWatchlistSearch({
 *     panel: '#watchlist',          // panel container (search box is inserted at its top)
 *     group: '.wl-group',           // one group ("מדדים", "AI", ...)
 *     groupTitle: '.wl-group-title',// title element holding the count, e.g. "מדדים (9)"
 *     row: '.wl-row'                // one security row
 *   });
 */
(function (global) {
  'use strict';

  // Lowercase, drop spaces, punctuation and Hebrew/Latin separators so
  // "NASDAQ 100", "nasdaq100" and "Nasdaq-100" all match the same row.
  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\s.,\-_/\\()[\]'"$^&%#*+:;!?|]/g, '');
  }

  function initWatchlistSearch(opts) {
    var panel = typeof opts.panel === 'string' ? document.querySelector(opts.panel) : opts.panel;
    if (!panel) throw new Error('watchlist-search: panel not found');
    var sel = { group: opts.group, title: opts.groupTitle, row: opts.row };

    var wrap = document.createElement('div');
    wrap.className = 'wl-search';
    wrap.innerHTML =
      '<input type="search" dir="auto" autocomplete="off" spellcheck="false"' +
      ' placeholder="חיפוש סימול, שם או מספר נייר" aria-label="חיפוש נייר">' +
      '<span class="wl-search-empty" hidden>לא נמצאו ניירות</span>';
    panel.insertBefore(wrap, panel.firstChild);
    var input = wrap.querySelector('input');
    var empty = wrap.querySelector('.wl-search-empty');

    // Keep each group's original title so the count can be rewritten.
    panel.querySelectorAll(sel.group).forEach(function (g) {
      var t = g.querySelector(sel.title);
      if (t && !t.dataset.wlTitle) t.dataset.wlTitle = t.textContent;
    });

    function apply() {
      var q = normalize(input.value);
      var total = 0;
      panel.querySelectorAll(sel.group).forEach(function (g) {
        var rows = g.querySelectorAll(sel.row);
        var shown = 0;
        rows.forEach(function (r) {
          if (!r.dataset.wlText) r.dataset.wlText = normalize(r.textContent);
          var hit = !q || r.dataset.wlText.indexOf(q) !== -1;
          r.hidden = !hit;
          if (hit) shown++;
        });
        g.hidden = q !== '' && shown === 0;
        total += shown;
        var t = g.querySelector(sel.title);
        if (t && t.dataset.wlTitle) {
          t.textContent = q
            ? t.dataset.wlTitle.replace(/\((\d+)\)/, '(' + shown + '/$1)')
            : t.dataset.wlTitle;
        }
      });
      empty.hidden = !q || total > 0;
    }

    input.addEventListener('input', apply);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { input.value = ''; apply(); }
    });

    // Rows added later (new securities) are picked up automatically.
    // Only element nodes count: the count rewrite in the titles adds text
    // nodes, and reacting to it would loop forever.
    var isEl = function (n) { return n.nodeType === 1; };
    new MutationObserver(function (muts) {
      var changed = muts.some(function (m) {
        return !wrap.contains(m.target) &&
          (Array.prototype.some.call(m.addedNodes, isEl) || Array.prototype.some.call(m.removedNodes, isEl));
      });
      if (changed) {
        panel.querySelectorAll(sel.row).forEach(function (r) { delete r.dataset.wlText; });
        apply();
      }
    }).observe(panel, { childList: true, subtree: true });

    return { input: input, refresh: apply };
  }

  global.initWatchlistSearch = initWatchlistSearch;
})(window);
