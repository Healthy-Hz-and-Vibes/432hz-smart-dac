// ==UserScript==
// @name         Walter's Superieure 432 Hz Smart DAC (YouTube & Web)
// @namespace    walter.smartdac.432hz
// @version      1.1.0
// @description  Stemt YouTube en online muziek in Firefox (Pixel 6, LG & PC) automatisch af van 440 Hz naar 432 Hz, en laat 432 Hz-muziek 1-op-1 op 432 Hz staan.
// @author       Walter
// @match        *://youtube.com/*
// @match        *://*.youtube.com/*
// @match        *://music.youtube.com/*
// @match        *://*.soundcloud.com/*
// @match        *://*.bandcamp.com/*
// @match        *://*.mixcloud.com/*
// @match        *://*.vimeo.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  const RATIO_432 = 432.0 / 440.0; // 0.98181818... (-31.77 cents)
  const STORAGE_KEY = 'walter_432hz_smart_dac_mode';

  let userMode = 'auto'; // 'auto' | 'direct' | 'convert'
  let activeRoute = 'direct';
  let isLocked = false;
  let lastReason = 'Wacht op video of audio...';
  let lastTrackSignature = '';
  let isApplyingRate = false;
  let measureTimer = null;

  // Web Audio analyse (wordt alleen veilig gekoppeld bij same-origin / blob streams)
  let audioCtx = null;
  let analyser = null;
  const hookedElements = new WeakMap(); // mediaEl -> { connected: bool }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'auto' || saved === 'direct' || saved === 'convert') {
      userMode = saved;
    }
  } catch (e) {}

  function findActiveMedia() {
    const mediaList = Array.from(document.querySelectorAll('video, audio'));
    if (mediaList.length === 0) return null;
    const playing = mediaList.find((m) => !m.paused && m.readyState >= 2);
    return playing || mediaList[0];
  }

  function disablePitchPreservation(el) {
    if (!el) return;
    el.preservesPitch = false;
    el.mozPreservesPitch = false;
    el.webkitPreservesPitch = false;
  }

  function isSafeForWebAudio(el) {
    if (!el) return false;
    const src = el.currentSrc || el.src || '';
    if (!src) return false;
    if (src.startsWith('blob:')) return true;
    try {
      const u = new URL(src, window.location.href);
      return u.origin === window.location.origin;
    } catch (e) {
      return false;
    }
  }

  function ensureAnalyserForElement(el) {
    if (!el || !isSafeForWebAudio(el)) return false;
    if (hookedElements.has(el)) {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return hookedElements.get(el).connected;
    }
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) {
        audioCtx = new AudioContextClass({ latencyHint: 'playback' });
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 16384;
        analyser.smoothingTimeConstant = 0.0;
        analyser.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const source = audioCtx.createMediaElementSource(el);
      source.connect(analyser);
      hookedElements.set(el, { connected: true });
      return true;
    } catch (e) {
      hookedElements.set(el, { connected: false });
      return false;
    }
  }

  function pageTitleMentions432() {
    const title = (document.title || '').toLowerCase();
    return /\b432\s*hz\b/.test(title) || title.includes('432hz');
  }

  function analyzeSpectrumOnce() {
    if (!analyser || !audioCtx) return null;
    const nFft = analyser.fftSize;
    const bufLen = analyser.frequencyBinCount;
    const data = new Float32Array(bufLen);
    analyser.getFloatFrequencyData(data);

    const sr = audioCtx.sampleRate;
    const binHz = sr / nFft;
    const minBin = Math.ceil(55.0 / binHz);
    const maxBin = Math.min(bufLen - 3, Math.floor(2000.0 / binHz));

    let maxDb = -120;
    for (let b = minBin; b <= maxBin; b++) {
      if (data[b] > maxDb) maxDb = data[b];
    }
    if (maxDb < -68) return { silent: true };

    const peaks = [];
    for (let b = minBin + 2; b < maxBin - 2; b++) {
      const val = data[b];
      if (val < maxDb - 20) continue;
      if (val > data[b - 1] && val >= data[b + 1] && val > data[b - 2] && val > data[b + 2]) {
        const alpha = data[b - 1];
        const beta = val;
        const gamma = data[b + 1];
        const denom = alpha - 2 * beta + gamma;
        let delta = 0;
        if (Math.abs(denom) > 1e-6) {
          delta = 0.5 * (alpha - gamma) / denom;
          delta = Math.max(-0.5, Math.min(0.5, delta));
        }
        let freq = (b + delta) * binHz;
        if (activeRoute === 'convert') {
          freq = freq / RATIO_432;
        }
        const linMag = Math.pow(10, val / 20);
        peaks.push({ freq, mag: linMag });
      }
    }

    if (peaks.length === 0) return { silent: true };
    peaks.sort((a, b) => b.mag - a.mag);
    const topPeaks = peaks.slice(0, 10);
    const domFreq = topPeaks[0].freq;

    let sumW = 0, dev440 = 0, dev432 = 0;
    for (const p of topPeaks) {
      const w = p.mag * p.mag;
      sumW += w;
      const m440 = 69 + 12 * Math.log2(p.freq / 440.0);
      const m432 = 69 + 12 * Math.log2(p.freq / 432.0);
      dev440 += Math.abs(m440 - Math.round(m440)) * 100 * w;
      dev432 += Math.abs(m432 - Math.round(m432)) * 100 * w;
    }
    dev440 /= sumW;
    dev432 /= sumW;

    const domRatio = (topPeaks[0].mag * topPeaks[0].mag) / sumW;
    if (domRatio > 0.65) {
      if (Math.abs(domFreq - 432.0) < 2.5 || dev432 < 8.5) {
        return { silent: false, tuning: '432', freq: domFreq };
      }
      if (Math.abs(domFreq - 440.0) < 2.5 || dev440 < 8.5) {
        return { silent: false, tuning: '440', freq: domFreq };
      }
    }
    return {
      silent: false,
      tuning: dev432 + 3.0 < dev440 ? '432' : '440',
      freq: domFreq
    };
  }

  function applyRouteToMedia(route, reason) {
    activeRoute = route;
    lastReason = reason;
    const el = findActiveMedia();
    if (el) {
      disablePitchPreservation(el);
      isApplyingRate = true;
      el.playbackRate = route === 'convert' ? RATIO_432 : 1.0;
      setTimeout(() => { isApplyingRate = false; }, 80);
    }
    updateWidgetUI();
  }

  function cancelMeasure() {
    if (measureTimer) {
      clearInterval(measureTimer);
      measureTimer = null;
    }
  }

  function startAutoCheck(el) {
    if (userMode !== 'auto' || !el) return;
    cancelMeasure();

    // 1. Controleer eerst of live FFT-meting veilig mogelijk is (bijv. YouTube MSE blob-stream)
    const canMeasureLive = ensureAnalyserForElement(el);

    if (!canMeasureLive) {
      // Veilige fallback zonder ooit het geluid te dempen
      isLocked = true;
      if (pageTitleMentions432()) {
        applyRouteToMedia('direct', 'Titel bevat 432 Hz → Blijft 1:1 op 432 Hz [Vergrendeld]');
      } else {
        applyRouteToMedia('convert', 'Standaard 440 Hz aangenomen → Afgestemd op 432 Hz [Vergrendeld]');
      }
      return;
    }

    lastReason = 'Éénmalige meting bij start...';
    updateWidgetUI();
    let attempts = 0;

    measureTimer = setInterval(() => {
      attempts++;
      if (userMode !== 'auto') {
        cancelMeasure();
        return;
      }
      const res = analyzeSpectrumOnce();
      if (res && !res.silent) {
        cancelMeasure();
        isLocked = true;
        if (res.tuning === '432') {
          applyRouteToMedia('direct', `432 Hz herkend (${res.freq.toFixed(1)} Hz) → Blijft 1:1 op 432 Hz`);
        } else {
          applyRouteToMedia('convert', `440 Hz herkend (${res.freq.toFixed(1)} Hz) → Omgezet naar 432 Hz`);
        }
      } else if (attempts >= 5) {
        cancelMeasure();
        isLocked = true;
        if (pageTitleMentions432()) {
          applyRouteToMedia('direct', 'Titel geeft 432 Hz aan → Blijft 1:1 op 432 Hz');
        } else {
          applyRouteToMedia('convert', 'Standaard 440 Hz → Afgestemd op 432 Hz');
        }
      }
    }, 400);
  }

  function setMode(mode) {
    userMode = mode;
    try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}
    cancelMeasure();

    const el = findActiveMedia();
    if (mode === 'direct') {
      isLocked = true;
      applyRouteToMedia('direct', 'Handmatig: Direct 1:1 (432 Hz blijft 432 Hz)');
    } else if (mode === 'convert') {
      isLocked = true;
      applyRouteToMedia('convert', 'Handmatig: Altijd 440 Hz → 432 Hz (-31,77 cents)');
    } else {
      isLocked = false;
      if (el && !el.paused) {
        startAutoCheck(el);
      } else {
        applyRouteToMedia('direct', 'Automatisch: meet zodra afspelen start');
      }
    }
  }

  function bindMediaElement(el) {
    if (!el || el.__walter432Bound) return;
    el.__walter432Bound = true;

    el.addEventListener('play', () => {
      disablePitchPreservation(el);
      const sig = window.location.href + '|' + (el.currentSrc || '');
      if (sig !== lastTrackSignature) {
        lastTrackSignature = sig;
        isLocked = false;
      }
      if (userMode === 'convert') {
        applyRouteToMedia('convert', 'Handmatig: Altijd 440 Hz → 432 Hz');
      } else if (userMode === 'direct') {
        applyRouteToMedia('direct', 'Handmatig: Direct 1:1');
      } else if (!isLocked) {
        setTimeout(() => startAutoCheck(el), 350);
      } else {
        applyRouteToMedia(activeRoute, lastReason);
      }
    });

    el.addEventListener('ratechange', () => {
      if (isApplyingRate) return;
      const expected = activeRoute === 'convert' ? RATIO_432 : 1.0;
      if (activeRoute === 'convert' && Math.abs(el.playbackRate - expected) > 0.002 && Math.abs(el.playbackRate - 1.0) < 0.01) {
        disablePitchPreservation(el);
        isApplyingRate = true;
        el.playbackRate = RATIO_432;
        setTimeout(() => { isApplyingRate = false; }, 80);
      }
    });
  }

  // --- Subtiel zwevend 432 Hz knopje & mini-paneel ---
  let pillBtn = null;
  let panelEl = null;
  let statusEl = null;
  let reasonEl = null;
  let modeBtns = {};

  function buildWidget() {
    if (document.getElementById('walter-432-root')) return;

    const root = document.createElement('div');
    root.id = 'walter-432-root';
    root.style.cssText = 'position:fixed;right:12px;bottom:72px;z-index:2147483647;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;';

    pillBtn = document.createElement('button');
    pillBtn.type = 'button';
    pillBtn.textContent = '🎵 432 Hz';
    pillBtn.style.cssText = [
      'background:rgba(15,23,42,0.92)',
      'color:#34d399',
      'border:1.5px solid #10b981',
      'border-radius:999px',
      'padding:8px 13px',
      'font-size:13px',
      'font-weight:700',
      'box-shadow:0 4px 14px rgba(0,0,0,0.45)',
      'cursor:pointer',
      'touch-action:manipulation'
    ].join(';');

    panelEl = document.createElement('div');
    panelEl.style.cssText = [
      'display:none',
      'width:270px',
      'background:#0f172a',
      'color:#f8fafc',
      'border:1px solid #334155',
      'border-radius:14px',
      'padding:13px',
      'margin-bottom:8px',
      'box-shadow:0 12px 30px rgba(0,0,0,0.55)',
      'font-size:13px'
    ].join(';');

    // Bouw UI zonder innerHTML (100% compatibel met YouTube Trusted Types in Firefox 160+)
    const header = document.createElement('div');
    header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;';
    const titleEl = document.createElement('strong');
    titleEl.style.fontSize = '14px';
    titleEl.textContent = '🎵 432 Hz Smart DAC';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = 'background:none;border:none;color:#94a3b8;font-size:17px;cursor:pointer;padding:2px 6px;';
    header.appendChild(titleEl);
    header.appendChild(closeBtn);

    statusEl = document.createElement('div');
    statusEl.style.cssText = 'font-weight:700;color:#34d399;margin-bottom:4px;';
    statusEl.textContent = 'Gereed';

    reasonEl = document.createElement('div');
    reasonEl.style.cssText = 'font-size:12px;color:#94a3b8;margin-bottom:10px;line-height:1.35;';
    reasonEl.textContent = 'Wacht op audio...';

    const btnCol = document.createElement('div');
    btnCol.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

    function makeModeBtn(label) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'padding:8px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font-weight:600;cursor:pointer;text-align:left;';
      return b;
    }

    const btnAuto = makeModeBtn('🤖 Automatisch (Meet bij start)');
    const btnConvert = makeModeBtn('🔄 Altijd 440 → 432 Hz');
    const btnDirect = makeModeBtn('💎 Direct 1:1 (432 = 432)');
    const btnRemeasure = document.createElement('button');
    btnRemeasure.type = 'button';
    btnRemeasure.textContent = '🔍 Meet nu éénmalig opnieuw';
    btnRemeasure.style.cssText = 'padding:7px;border-radius:8px;border:1px solid #334155;background:#0b1220;color:#cbd5e1;font-size:12px;cursor:pointer;';

    btnCol.appendChild(btnAuto);
    btnCol.appendChild(btnConvert);
    btnCol.appendChild(btnDirect);
    btnCol.appendChild(btnRemeasure);

    panelEl.appendChild(header);
    panelEl.appendChild(statusEl);
    panelEl.appendChild(reasonEl);
    panelEl.appendChild(btnCol);

    root.appendChild(panelEl);
    root.appendChild(pillBtn);
    document.body.appendChild(root);

    modeBtns = {
      auto: btnAuto,
      convert: btnConvert,
      direct: btnDirect
    };

    pillBtn.addEventListener('click', () => {
      panelEl.style.display = panelEl.style.display === 'none' ? 'block' : 'none';
      updateWidgetUI();
    });
    closeBtn.addEventListener('click', () => {
      panelEl.style.display = 'none';
    });
    btnAuto.addEventListener('click', () => setMode('auto'));
    btnConvert.addEventListener('click', () => setMode('convert'));
    btnDirect.addEventListener('click', () => setMode('direct'));
    btnRemeasure.addEventListener('click', () => {
      userMode = 'auto';
      isLocked = false;
      const el = findActiveMedia();
      if (el) startAutoCheck(el);
    });

    updateWidgetUI();
  }

  function updateWidgetUI() {
    if (!pillBtn) return;
    if (activeRoute === 'convert') {
      pillBtn.textContent = '🔄 432 Hz';
      pillBtn.style.color = '#60a5fa';
      pillBtn.style.borderColor = '#3b82f6';
      if (statusEl) {
        statusEl.textContent = '🔄 Actief: 440 Hz → 432 Hz (-31,77c)';
        statusEl.style.color = '#60a5fa';
      }
    } else {
      pillBtn.textContent = '✅ 432 Hz (1:1)';
      pillBtn.style.color = '#34d399';
      pillBtn.style.borderColor = '#10b981';
      if (statusEl) {
        statusEl.textContent = '✅ Actief: Direct 1:1 (432 Hz = 432 Hz)';
        statusEl.style.color = '#34d399';
      }
    }
    if (reasonEl) reasonEl.textContent = lastReason;

    Object.entries(modeBtns).forEach(([key, btn]) => {
      if (!btn) return;
      if (key === userMode) {
        btn.style.borderColor = '#10b981';
        btn.style.background = '#064e3b';
      } else {
        btn.style.borderColor = '#475569';
        btn.style.background = '#1e293b';
      }
    });
  }

  // Observeer nieuwe video/audio elementen en navigatie op YouTube (SPA)
  function scanMedia() {
    if (document.body) buildWidget();
    document.querySelectorAll('video, audio').forEach(bindMediaElement);
    const active = findActiveMedia();
    if (active && !active.paused) {
      const sig = window.location.href + '|' + (active.currentSrc || '');
      if (sig !== lastTrackSignature) {
        lastTrackSignature = sig;
        isLocked = false;
        if (userMode === 'auto') {
          startAutoCheck(active);
        } else {
          applyRouteToMedia(userMode === 'convert' ? 'convert' : 'direct', lastReason);
        }
      }
    }
  }

  setInterval(scanMedia, 1200);
  window.addEventListener('yt-navigate-finish', () => {
    isLocked = false;
    setTimeout(scanMedia, 500);
  });
  scanMedia();
})();
