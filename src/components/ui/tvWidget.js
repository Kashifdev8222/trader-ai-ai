/* ============================================================
   TradingView widget manager — one shared loader + a mount
   helper that keeps the widget at the container's TRUE pixel
   width.

   Why this exists: `new TradingView.widget({ width: '100%' })`
   renders the iframe at the width measured at creation time and
   never re-measures, so on phones (or after rotation / layout
   shifts / StrictMode double-mounts) the chart renders wider than
   its card and gets clipped — the "chart sits to the left" bug.

   mountTV():
   - measures container.getBoundingClientRect().width
   - renders the widget at that exact px width
   - recreates it (debounced) when the width changes materially
   - removes the widget on cleanup (fixes double-iframe stacking)
   ============================================================ */

let tvReady = null;
export function ensureTV() {
  if (tvReady) return tvReady;
  tvReady = new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve();
    if (window.TradingView) return resolve();
    if (!document.getElementById('tv-script')) {
      const s = document.createElement('script');
      s.id = 'tv-script';
      s.src = 'https://s3.tradingview.com/tv.js';
      s.async = true;
      s.onload = resolve;
      document.head.appendChild(s);
    } else {
      const check = setInterval(() => {
        if (window.TradingView) { clearInterval(check); resolve(); }
      }, 200);
    }
  });
  return tvReady;
}

/**
 * Mount a TradingView widget into `containerEl` (must have an id),
 * sized to the container's real width.
 *
 * @param {HTMLElement} containerEl
 * @param {object} options  widget options WITHOUT width/height/container_id
 * @param {number} height   fixed widget height in px
 * @returns {() => void}    cleanup — removes the widget
 */
export function mountTV(containerEl, options, height) {
  let widget = null;
  let lastW = 0;
  let disposed = false;
  let ro = null;
  let debounceTimer = null;

  const create = () => {
    if (disposed || !containerEl || !containerEl.isConnected) return;
    const w = Math.floor(containerEl.getBoundingClientRect().width);
    if (w < 150) return; // container not laid out yet — ResizeObserver will retry
    if (widget && Math.abs(w - lastW) < 10) return; // no material change
    lastW = w;
    if (widget) { try { widget.remove(); } catch (e) {} widget = null; }
    try {
      widget = new window.TradingView.widget({
        ...options,
        container_id: containerEl.id,
        width: w,
        height,
      });
    } catch (e) {}
  };

  const scheduleCreate = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(create, 300);
  };

  ensureTV().then(() => {
    if (disposed) return;
    create();
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(scheduleCreate);
      ro.observe(containerEl);
    }
    window.addEventListener('resize', scheduleCreate);
  });

  return () => {
    disposed = true;
    clearTimeout(debounceTimer);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', scheduleCreate);
    if (widget) { try { widget.remove(); } catch (e) {} }
    widget = null;
  };
}
