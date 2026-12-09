// ==UserScript==
// @name         432 Hz Smart DAC (YouTube, SoundCloud, Bandcamp & Vimeo)
// @namespace    https://healthy-hz-and-vibes.github.io/432hz-smart-dac/
// @version      1.3.1
// @description  Drop 440Hz to 432Hz, leave 432Hz tracks untouched — with smart frequency detection! Works live on YouTube, SoundCloud, Bandcamp & Vimeo (Firefox PC & Android, Chrome, Edge, Brave, Opera, Vivaldi).
// @author       Healthy Hz and Vibes
// @match        *://youtube.com/*
// @match        *://*.youtube.com/*
// @match        *://music.youtube.com/*
// @match        *://m.youtube.com/*
// @match        *://soundcloud.com/*
// @match        *://*.soundcloud.com/*
// @match        *://bandcamp.com/*
// @match        *://*.bandcamp.com/*
// @match        *://mixcloud.com/*
// @match        *://*.mixcloud.com/*
// @match        *://vimeo.com/*
// @match        *://*.vimeo.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  if (window.__smartDac432ExtensionLoaded) return;
  window.__smartDac432ExtensionLoaded = true;

  const RATIO_432 = 432.0 / 440.0; // 0.98181818... (-31.77 cents)
  const STORAGE_KEY_MODE = 'smart_dac_432_mode';
  const LANG = (navigator.language || 'en').toLowerCase().slice(0, 2);

  const TEXTS = {
    nl: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Gereed',
      waiting: 'Wacht op video of audio...',
      ad_wait: 'Reclame gedetecteerd — wacht op de echte video...',
      measuring: 'Éénmalige frequentiemeting bij start...',
      auto_btn: '🤖 Automatisch (Slimme detectie)',
      convert_btn: '🔄 Altijd 440 → 432 Hz',
      direct_btn: '💎 Direct 1:1 (432 = 432)',
      remeasure_btn: '🔍 Meet nu opnieuw',
      status_convert: '🔄 Actief: 440 Hz → 432 Hz (-31,77c)',
      status_direct: '✅ Actief: Direct 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Handmatig: Direct 1:1 (432 Hz blijft 432 Hz)',
      r_manual_convert: 'Handmatig: Altijd 440 Hz → 432 Hz (-31,77 cents)',
      r_auto_wait: 'Automatisch: meet zodra afspelen start',
      r_fft_432: (f) => `432 Hz herkend (${f} Hz) → Blijft 1:1 op 432 Hz`,
      r_fft_440: (f) => `440 Hz herkend (${f} Hz) → Omgezet naar 432 Hz`,
      r_title_432: 'Titel bevat 432 Hz / helende frequentie → Blijft 1:1 onaangeroerd',
      r_fallback_440: 'Standaard 440 Hz aangenomen → Afgestemd op 432 Hz',
      raw_title: '🎯 Echte input',
      raw_wait: 'Wacht',
      raw_idle: 'Meet 6 momenten voor stabiele uitslag.',
      raw_prog: (p, n) => `Meten ${p}/${n}`,
      raw_prog_det: (p, n) => `Verzamelt meting ${p} van ${n} op echte bron...`,
      raw_sure: (t) => `Zeker ${t}`,
      raw_doubt: (t) => `Twijfel ${t}`,
      raw_out_title: '🔊 Output',
      raw_out_tuned: 'Afgestemd',
      raw_out_direct: 'Direct 1:1'
    },
    en: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Ready',
      waiting: 'Waiting for video or audio...',
      ad_wait: 'Ad playing — waiting for main video...',
      measuring: 'One-time frequency check on start...',
      auto_btn: '🤖 Auto (Smart detection)',
      convert_btn: '🔄 Always 440 → 432 Hz',
      direct_btn: '💎 Direct 1:1 (432 = 432)',
      remeasure_btn: '🔍 Re-measure now',
      status_convert: '🔄 Active: 440 Hz → 432 Hz (-31.77c)',
      status_direct: '✅ Active: Direct 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manual: Direct 1:1 (432 Hz stays 432 Hz)',
      r_manual_convert: 'Manual: Always 440 Hz → 432 Hz (-31.77 cents)',
      r_auto_wait: 'Auto: measures once playback starts',
      r_fft_432: (f) => `432 Hz detected (${f} Hz) → Left 1:1 untouched`,
      r_fft_440: (f) => `440 Hz detected (${f} Hz) → Tuned to 432 Hz`,
      r_title_432: 'Title indicates 432 Hz / healing frequency → Left 1:1 untouched',
      r_fallback_440: 'Standard 440 Hz assumed → Tuned to 432 Hz',
      raw_title: '🎯 True input',
      raw_wait: 'Waiting',
      raw_idle: 'Scans 6 moments for a stable reading.',
      raw_prog: (p, n) => `Scan ${p}/${n}`,
      raw_prog_det: (p, n) => `Collecting sample ${p} of ${n} on true source...`,
      raw_sure: (t) => `Certain ${t}`,
      raw_doubt: (t) => `Unsure ${t}`,
      raw_out_title: '🔊 Output',
      raw_out_tuned: 'Tuned',
      raw_out_direct: 'Direct 1:1'
    },
    de: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Bereit',
      waiting: 'Warte auf Video oder Audio...',
      ad_wait: 'Werbung erkannt — warte auf das Hauptvideo...',
      measuring: 'Einmalige Frequenzmessung beim Start...',
      auto_btn: '🤖 Automatisch (Smarte Erkennung)',
      convert_btn: '🔄 Immer 440 → 432 Hz',
      direct_btn: '💎 Direkt 1:1 (432 = 432)',
      remeasure_btn: '🔍 Jetzt neu messen',
      status_convert: '🔄 Aktiv: 440 Hz → 432 Hz (-31,77c)',
      status_direct: '✅ Aktiv: Direkt 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manuell: Direkt 1:1 (432 Hz bleibt 432 Hz)',
      r_manual_convert: 'Manuell: Immer 440 Hz → 432 Hz (-31,77 Cents)',
      r_auto_wait: 'Automatisch: misst sobald Wiedergabe startet',
      r_fft_432: (f) => `432 Hz erkannt (${f} Hz) → Bleibt 1:1 unverändert`,
      r_fft_440: (f) => `440 Hz erkannt (${f} Hz) → Auf 432 Hz abgestimmt`,
      r_title_432: 'Titel nennt 432 Hz / Heilfrequenz → Bleibt 1:1 unverändert',
      r_fallback_440: 'Standard 440 Hz angenommen → Auf 432 Hz abgestimmt',
      raw_title: '🎯 Echter Eingang',
      raw_wait: 'Wartet',
      raw_idle: 'Misst 6 Momente für ein stabiles Ergebnis.',
      raw_prog: (p, n) => `Misst ${p}/${n}`,
      raw_prog_det: (p, n) => `Sammelt Messung ${p} von ${n} der Originalquelle...`,
      raw_sure: (t) => `Sicher ${t}`,
      raw_doubt: (t) => `Unsicher ${t}`,
      raw_out_title: '🔊 Ausgang',
      raw_out_tuned: 'Gestimmt',
      raw_out_direct: 'Direkt 1:1'
    },
    fr: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Prêt',
      waiting: 'En attente de vidéo ou d’audio...',
      ad_wait: 'Publicité détectée — en attente de la vidéo...',
      measuring: 'Analyse unique de fréquence au démarrage...',
      auto_btn: '🤖 Auto (Détection intelligente)',
      convert_btn: '🔄 Toujours 440 → 432 Hz',
      direct_btn: '💎 Direct 1:1 (432 = 432)',
      remeasure_btn: '🔍 Remesurer maintenant',
      status_convert: '🔄 Actif : 440 Hz → 432 Hz (-31,77c)',
      status_direct: '✅ Actif : Direct 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manuel : Direct 1:1 (432 Hz reste 432 Hz)',
      r_manual_convert: 'Manuel : Toujours 440 Hz → 432 Hz (-31,77 cents)',
      r_auto_wait: 'Auto : mesure dès le début de la lecture',
      r_fft_432: (f) => `432 Hz détecté (${f} Hz) → Laissé 1:1 intact`,
      r_fft_440: (f) => `440 Hz détecté (${f} Hz) → Accordé en 432 Hz`,
      r_title_432: 'Le titre indique 432 Hz / fréquence harmonique → Laissé 1:1 intact',
      r_fallback_440: 'Standard 440 Hz supposé → Accordé en 432 Hz',
      raw_title: '🎯 Entrée réelle',
      raw_wait: 'Attente',
      raw_idle: 'Mesure 6 instants pour un résultat stable.',
      raw_prog: (p, n) => `Mesure ${p}/${n}`,
      raw_prog_det: (p, n) => `Analyse ${p} sur ${n} de la source réelle...`,
      raw_sure: (t) => `Certain ${t}`,
      raw_doubt: (t) => `Incertain ${t}`,
      raw_out_title: '🔊 Sortie',
      raw_out_tuned: 'Accordé',
      raw_out_direct: 'Direct 1:1'
    },
    es: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Listo',
      waiting: 'Esperando vídeo o audio...',
      ad_wait: 'Anuncio detectado — esperando el vídeo principal...',
      measuring: 'Medición única de frecuencia al iniciar...',
      auto_btn: '🤖 Automático (Detección inteligente)',
      convert_btn: '🔄 Siempre 440 → 432 Hz',
      direct_btn: '💎 Directo 1:1 (432 = 432)',
      remeasure_btn: '🔍 Volver a medir ahora',
      status_convert: '🔄 Activo: 440 Hz → 432 Hz (-31,77c)',
      status_direct: '✅ Activo: Directo 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manual: Directo 1:1 (432 Hz sigue en 432 Hz)',
      r_manual_convert: 'Manual: Siempre 440 Hz → 432 Hz (-31,77 cents)',
      r_auto_wait: 'Auto: mide al comenzar la reproducción',
      r_fft_432: (f) => `432 Hz detectado (${f} Hz) → Intacto 1:1`,
      r_fft_440: (f) => `440 Hz detectado (${f} Hz) → Afinado a 432 Hz`,
      r_title_432: 'El título indica 432 Hz / frecuencia sanadora → Intacto 1:1',
      r_fallback_440: 'Estándar 440 Hz asumido → Afinado a 432 Hz',
      raw_title: '🎯 Entrada real',
      raw_wait: 'Espera',
      raw_idle: 'Mide 6 instantes para un resultado estable.',
      raw_prog: (p, n) => `Mide ${p}/${n}`,
      raw_prog_det: (p, n) => `Recogiendo muestra ${p} de ${n} de la fuente real...`,
      raw_sure: (t) => `Seguro ${t}`,
      raw_doubt: (t) => `Dudoso ${t}`,
      raw_out_title: '🔊 Salida',
      raw_out_tuned: 'Afinado',
      raw_out_direct: 'Directo 1:1'
    }
  };

  const T = TEXTS[LANG] || TEXTS.en;

  let userMode = 'auto';
  let activeRoute = 'direct';
  let isLocked = false;
  let lastReason = T.waiting;
  let lastMeasure = null;
  let lastTrackSignature = '';
  let isApplyingRate = false;
  let measureTimer = null;

  let audioCtx = null;
  let analyser = null;
  const hookedElements = new WeakMap();

  try {
    const saved = localStorage.getItem(STORAGE_KEY_MODE);
    if (saved === 'auto' || saved === 'direct' || saved === 'convert') {
      userMode = saved;
    }
  } catch (e) {}

  function isYouTubeAdPlaying() {
    return Boolean(document.querySelector('.ad-showing, .ad-interrupting, .ytp-ad-player-overlay'));
  }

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

  function pageTitleIndicatesKeepDirect() {
    const title = (document.title || '').toLowerCase();
    return (
      /\b432\s*hz\b/.test(title) ||
      title.includes('432hz') ||
      /\b(174|285|396|417|528|639|741|852|963)\s*hz\b/.test(title) ||
      /\bsolfeggio\b/.test(title)
    );
  }

  function analyzeSpectrumOnce(el) {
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

    const actualRate = (el && el.playbackRate > 0.25 && el.playbackRate < 4.0)
      ? el.playbackRate
      : (activeRoute === 'convert' ? RATIO_432 : 1.0);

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
        const freq = ((b + delta) * binHz) / actualRate;
        const linMag = Math.pow(10, val / 20);
        peaks.push({ freq, mag: linMag });
      }
    }

    if (peaks.length === 0) return { silent: true };
    peaks.sort((a, b) => b.mag - a.mag);
    const topPeaks = peaks.slice(0, 10);
    const domFreq = topPeaks[0].freq;

    let sumW = 0, dev440 = 0, dev432 = 0, a4Sum = 0, a4W = 0;
    for (const p of topPeaks) {
      const w = p.mag * p.mag;
      sumW += w;
      const m440 = 69 + 12 * Math.log2(p.freq / 440.0);
      const m432 = 69 + 12 * Math.log2(p.freq / 432.0);
      dev440 += Math.abs(m440 - Math.round(m440)) * 100 * w;
      dev432 += Math.abs(m432 - Math.round(m432)) * 100 * w;
      const midiNear = Math.round(69 + 12 * Math.log2(p.freq / 436.0));
      const estA4 = p.freq * Math.pow(2, (69 - midiNear) / 12);
      if (estA4 >= 425.0 && estA4 <= 447.0) {
        a4Sum += estA4 * w;
        a4W += w;
      }
    }
    dev440 /= sumW;
    dev432 /= sumW;
    const estA4 = a4W > 0 ? (a4Sum / a4W) : null;

    const domRatio = (topPeaks[0].mag * topPeaks[0].mag) / sumW;
    if (domRatio > 0.65) {
      if (Math.abs(domFreq - 432.0) < 2.5 || dev432 < 8.5) {
        return { silent: false, tuning: '432', freq: domFreq, dev432, dev440, estA4: estA4 || 432.0, pure: true };
      }
      if (Math.abs(domFreq - 440.0) < 2.5 || dev440 < 8.5) {
        return { silent: false, tuning: '440', freq: domFreq, dev432, dev440, estA4: estA4 || 440.0, pure: true };
      }
    }
    return {
      silent: false,
      tuning: dev432 + 2.5 < dev440 ? '432' : '440',
      freq: domFreq,
      dev432,
      dev440,
      estA4,
      pure: false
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

    if (isYouTubeAdPlaying()) {
      lastReason = T.ad_wait;
      updateWidgetUI();
      return;
    }

    const canMeasureLive = ensureAnalyserForElement(el);

    if (!canMeasureLive) {
      isLocked = true;
      lastMeasure = null;
      if (pageTitleIndicatesKeepDirect()) {
        applyRouteToMedia('direct', T.r_title_432);
      } else {
        applyRouteToMedia('convert', T.r_fallback_440);
      }
      return;
    }

    const TARGET_SAMPLES = 6;
    const collected = [];
    lastReason = T.measuring;
    lastMeasure = { measuring: true, progress: 0, total: TARGET_SAMPLES };
    updateWidgetUI();
    let attempts = 0;

    function finalizeMultiSample() {
      cancelMeasure();
      isLocked = true;
      if (collected.length === 0) {
        lastMeasure = null;
        if (pageTitleIndicatesKeepDirect()) {
          applyRouteToMedia('direct', T.r_title_432);
        } else {
          applyRouteToMedia('convert', T.r_fallback_440);
        }
        return;
      }

      let v432 = 0, v440 = 0, sum432 = 0, sum440 = 0;
      const a4List = [];
      for (const s of collected) {
        if (s.tuning === '432') v432++;
        else v440++;
        sum432 += s.dev432;
        sum440 += s.dev440;
        if (typeof s.estA4 === 'number') a4List.push(s.estA4);
      }
      const avg432 = sum432 / collected.length;
      const avg440 = sum440 / collected.length;
      let estA4 = avg432 < avg440 ? 432.0 : 440.0;
      if (a4List.length > 0) {
        a4List.sort((a, b) => a - b);
        const mid = Math.floor(a4List.length / 2);
        estA4 = a4List.length % 2 === 1 ? a4List[mid] : (a4List[mid - 1] + a4List[mid]) * 0.5;
      }

      const tuning = (v432 > v440 || (v432 === v440 && avg432 + 1.5 < avg440)) ? '432' : '440';
      const diffC = Math.abs(avg432 - avg440);
      const maj = Math.max(v432, v440) / collected.length;
      let confidence = 'low';
      if (diffC >= 7.0 && maj >= 0.7) confidence = 'high';
      else if (diffC >= 3.0 || maj >= 0.65) confidence = 'medium';

      lastMeasure = {
        measuring: false,
        estA4,
        dev432: avg432,
        dev440: avg440,
        votes432: v432,
        votes440: v440,
        samples: collected.length,
        tuning,
        confidence
      };

      if (tuning === '432') {
        applyRouteToMedia('direct', T.r_fft_432(estA4.toFixed(1)));
      } else {
        applyRouteToMedia('convert', T.r_fft_440(estA4.toFixed(1)));
      }
    }

    measureTimer = setInterval(() => {
      attempts++;
      if (userMode !== 'auto') {
        cancelMeasure();
        return;
      }
      if (isYouTubeAdPlaying()) {
        cancelMeasure();
        lastReason = T.ad_wait;
        lastMeasure = null;
        updateWidgetUI();
        return;
      }
      const res = analyzeSpectrumOnce(el);
      if (res && !res.silent) {
        collected.push(res);
        if (res.pure && collected.length >= 2) {
          finalizeMultiSample();
          return;
        }
        lastMeasure = {
          measuring: true,
          progress: collected.length,
          total: TARGET_SAMPLES,
          estA4: res.estA4
        };
        updateWidgetUI();
        if (collected.length >= TARGET_SAMPLES) {
          finalizeMultiSample();
          return;
        }
      }
      if (attempts >= 12) {
        finalizeMultiSample();
      }
    }, 380);
  }

  function setMode(mode) {
    userMode = mode;
    try { localStorage.setItem(STORAGE_KEY_MODE, mode); } catch (e) {}
    cancelMeasure();

    const el = findActiveMedia();
    if (mode === 'direct') {
      isLocked = true;
      applyRouteToMedia('direct', T.r_manual_direct);
    } else if (mode === 'convert') {
      isLocked = true;
      applyRouteToMedia('convert', T.r_manual_convert);
    } else {
      isLocked = false;
      if (el && !el.paused) {
        startAutoCheck(el);
      } else {
        applyRouteToMedia('direct', T.r_auto_wait);
      }
    }
  }

  function bindMediaElement(el) {
    if (!el || el.__smartDac432Bound) return;
    el.__smartDac432Bound = true;

    el.addEventListener('play', () => {
      if (isYouTubeAdPlaying()) return;
      disablePitchPreservation(el);
      const sig = window.location.href + '|' + (el.currentSrc || '');
      if (sig !== lastTrackSignature) {
        lastTrackSignature = sig;
        isLocked = false;
      }
      if (userMode === 'convert') {
        applyRouteToMedia('convert', T.r_manual_convert);
      } else if (userMode === 'direct') {
        applyRouteToMedia('direct', T.r_manual_direct);
      } else if (!isLocked) {
        setTimeout(() => startAutoCheck(el), 350);
      } else {
        applyRouteToMedia(activeRoute, lastReason);
      }
    });

    el.addEventListener('ratechange', () => {
      if (isApplyingRate || isYouTubeAdPlaying()) return;
      const expected = activeRoute === 'convert' ? RATIO_432 : 1.0;
      if (activeRoute === 'convert' && Math.abs(el.playbackRate - expected) > 0.002 && Math.abs(el.playbackRate - 1.0) < 0.01) {
        disablePitchPreservation(el);
        isApplyingRate = true;
        el.playbackRate = RATIO_432;
        setTimeout(() => { isApplyingRate = false; }, 80);
      }
    });
  }

  let pillBtn = null;
  let panelEl = null;
  let statusEl = null;
  let reasonEl = null;
  let rawHzEl = null;
  let rawBadgeEl = null;
  let rawDotEl = null;
  let rawOutHzEl = null;
  let rawOutBadgeEl = null;
  let rawOutDotEl = null;
  let rawDetEl = null;
  let modeBtns = {};

  function buildWidget() {
    if (document.getElementById('smart-dac-432-root') || !document.body) return;

    const root = document.createElement('div');
    root.id = 'smart-dac-432-root';
    root.style.cssText = 'position:fixed;right:14px;bottom:72px;z-index:2147483647;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;';

    pillBtn = document.createElement('button');
    pillBtn.type = 'button';
    pillBtn.textContent = '🎵 432 Hz';
    pillBtn.style.cssText = 'background:rgba(15,23,42,0.92);color:#34d399;border:1.5px solid #10b981;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,0.45);cursor:pointer;touch-action:manipulation;';

    panelEl = document.createElement('div');
    panelEl.style.cssText = 'display:none;width:276px;max-width:calc(100vw - 28px);background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:14px;padding:13px;margin-bottom:8px;box-shadow:0 12px 30px rgba(0,0,0,0.55);font-size:13px;';

    const header = document.createElement('div');
    header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;';
    const titleEl = document.createElement('strong');
    titleEl.style.fontSize = '14px';
    titleEl.textContent = T.title;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = 'background:none;border:none;color:#94a3b8;font-size:17px;cursor:pointer;padding:2px 6px;';
    header.appendChild(titleEl);
    header.appendChild(closeBtn);

    statusEl = document.createElement('div');
    statusEl.style.cssText = 'font-weight:700;color:#34d399;margin-bottom:4px;';
    statusEl.textContent = T.ready;

    reasonEl = document.createElement('div');
    reasonEl.style.cssText = 'font-size:12px;color:#94a3b8;margin-bottom:8px;line-height:1.35;';
    reasonEl.textContent = T.waiting;

    // Klein 'Echte input (432 / 440 Hz)' mini-schermpje (100% zonder innerHTML voor YouTube Trusted Types)
    const rawBox = document.createElement('div');
    rawBox.style.cssText = 'background:#0b1220;border:1px solid #334155;border-radius:10px;padding:7px 9px;margin-bottom:9px;';

    const rawTop = document.createElement('div');
    rawTop.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;';
    const rawLbl = document.createElement('span');
    rawLbl.style.cssText = 'font-size:11px;font-weight:700;color:#cbd5e1;';
    rawLbl.textContent = T.raw_title;
    const rawRight = document.createElement('span');
    rawRight.style.cssText = 'display:inline-flex;align-items:center;gap:5px;';
    rawHzEl = document.createElement('span');
    rawHzEl.style.cssText = 'font-size:12px;font-weight:800;color:#e2e8f0;font-variant-numeric:tabular-nums;';
    rawHzEl.textContent = '— Hz';
    rawBadgeEl = document.createElement('span');
    rawBadgeEl.style.cssText = 'font-size:10px;font-weight:800;padding:1px 6px;border-radius:999px;background:#1e293b;color:#cbd5e1;';
    rawBadgeEl.textContent = T.raw_wait;
    rawRight.appendChild(rawHzEl);
    rawRight.appendChild(rawBadgeEl);
    rawTop.appendChild(rawLbl);
    rawTop.appendChild(rawRight);

    const rawBar = document.createElement('div');
    rawBar.style.cssText = 'position:relative;height:7px;border-radius:999px;background:linear-gradient(90deg,rgba(16,185,129,0.45),rgba(148,163,184,0.2) 50%,rgba(56,189,248,0.45));border:1px solid #475569;margin:3px 0;';
    const rawMid = document.createElement('div');
    rawMid.style.cssText = 'position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(148,163,184,0.6);';
    rawDotEl = document.createElement('div');
    rawDotEl.style.cssText = 'position:absolute;top:50%;left:50%;width:10px;height:10px;border-radius:50%;transform:translate(-50%,-50%);background:#94a3b8;border:2px solid #0b1220;opacity:0.35;transition:left 0.2s;';
    rawBar.appendChild(rawMid);
    rawBar.appendChild(rawDotEl);

    const rawScale = document.createElement('div');
    rawScale.style.cssText = 'display:flex;justify-content:space-between;font-size:9.5px;color:#94a3b8;margin-bottom:3px;';
    const sL = document.createElement('span'); sL.textContent = '432 Hz';
    const sM = document.createElement('span'); sM.textContent = '436';
    const sR = document.createElement('span'); sR.textContent = '440 Hz';
    rawScale.appendChild(sL);
    rawScale.appendChild(sM);
    rawScale.appendChild(sR);

    rawDetEl = document.createElement('div');
    rawDetEl.style.cssText = 'font-size:10px;color:#94a3b8;line-height:1.3;font-variant-numeric:tabular-nums;';
    rawDetEl.textContent = T.raw_idle;

    // Output-balkje direct onder het input-balkje
    const outWrap = document.createElement('div');
    outWrap.style.cssText = 'margin-top:6px;padding-top:6px;border-top:1px dashed rgba(71,85,105,0.6);';
    const outTop = document.createElement('div');
    outTop.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;';
    const outLbl = document.createElement('span');
    outLbl.style.cssText = 'font-size:11px;font-weight:700;color:#cbd5e1;';
    outLbl.textContent = T.raw_out_title;
    const outRight = document.createElement('span');
    outRight.style.cssText = 'display:inline-flex;align-items:center;gap:5px;';
    rawOutHzEl = document.createElement('span');
    rawOutHzEl.style.cssText = 'font-size:12px;font-weight:800;color:#e2e8f0;font-variant-numeric:tabular-nums;';
    rawOutHzEl.textContent = '— Hz';
    rawOutBadgeEl = document.createElement('span');
    rawOutBadgeEl.style.cssText = 'font-size:10px;font-weight:800;padding:1px 6px;border-radius:999px;background:#1e293b;color:#cbd5e1;';
    rawOutBadgeEl.textContent = T.raw_wait;
    outRight.appendChild(rawOutHzEl);
    outRight.appendChild(rawOutBadgeEl);
    outTop.appendChild(outLbl);
    outTop.appendChild(outRight);

    const outBar = document.createElement('div');
    outBar.style.cssText = 'position:relative;height:7px;border-radius:999px;background:linear-gradient(90deg,rgba(16,185,129,0.45),rgba(148,163,184,0.2) 50%,rgba(56,189,248,0.45));border:1px solid #475569;margin:3px 0;';
    const outMid = document.createElement('div');
    outMid.style.cssText = 'position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(148,163,184,0.6);';
    rawOutDotEl = document.createElement('div');
    rawOutDotEl.style.cssText = 'position:absolute;top:50%;left:50%;width:10px;height:10px;border-radius:50%;transform:translate(-50%,-50%);background:#94a3b8;border:2px solid #0b1220;opacity:0.35;transition:left 0.2s;';
    outBar.appendChild(outMid);
    outBar.appendChild(rawOutDotEl);

    const outScale = document.createElement('div');
    outScale.style.cssText = 'display:flex;justify-content:space-between;font-size:9.5px;color:#94a3b8;margin-bottom:3px;';
    const oL = document.createElement('span'); oL.textContent = '432 Hz';
    const oM = document.createElement('span'); oM.textContent = '436';
    const oR = document.createElement('span'); oR.textContent = '440 Hz';
    outScale.appendChild(oL);
    outScale.appendChild(oM);
    outScale.appendChild(oR);

    outWrap.appendChild(outTop);
    outWrap.appendChild(outBar);
    outWrap.appendChild(outScale);

    rawBox.appendChild(rawTop);
    rawBox.appendChild(rawBar);
    rawBox.appendChild(rawScale);
    rawBox.appendChild(outWrap);
    rawBox.appendChild(rawDetEl);

    const btnCol = document.createElement('div');
    btnCol.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

    function makeModeBtn(label) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'padding:8px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font-weight:600;cursor:pointer;text-align:left;';
      return b;
    }

    const btnAuto = makeModeBtn(T.auto_btn);
    const btnConvert = makeModeBtn(T.convert_btn);
    const btnDirect = makeModeBtn(T.direct_btn);
    const btnRemeasure = document.createElement('button');
    btnRemeasure.type = 'button';
    btnRemeasure.textContent = T.remeasure_btn;
    btnRemeasure.style.cssText = 'padding:7px;border-radius:8px;border:1px solid #334155;background:#0b1220;color:#cbd5e1;font-size:12px;cursor:pointer;';

    btnCol.appendChild(btnAuto);
    btnCol.appendChild(btnConvert);
    btnCol.appendChild(btnDirect);
    btnCol.appendChild(btnRemeasure);

    panelEl.appendChild(header);
    panelEl.appendChild(statusEl);
    panelEl.appendChild(reasonEl);
    panelEl.appendChild(rawBox);
    panelEl.appendChild(btnCol);

    root.appendChild(panelEl);
    root.appendChild(pillBtn);
    document.body.appendChild(root);

    modeBtns = { auto: btnAuto, convert: btnConvert, direct: btnDirect };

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
      try { localStorage.setItem(STORAGE_KEY_MODE, 'auto'); } catch (e) {}
      isLocked = false;
      const el = findActiveMedia();
      if (el && !el.paused) startAutoCheck(el);
    });

    updateWidgetUI();
  }

  function updateRawWidgetUI() {
    if (!rawHzEl || !rawBadgeEl || !rawDotEl || !rawDetEl) return;
    const m = lastMeasure;
    if (!m) {
      rawHzEl.textContent = '— Hz';
      rawHzEl.style.color = '#e2e8f0';
      rawBadgeEl.textContent = T.raw_wait;
      rawBadgeEl.style.background = '#1e293b';
      rawBadgeEl.style.color = '#cbd5e1';
      rawDotEl.style.left = '50%';
      rawDotEl.style.opacity = '0.35';
      rawDotEl.style.background = '#94a3b8';
      if (rawOutHzEl) {
        rawOutHzEl.textContent = '— Hz';
        rawOutHzEl.style.color = '#e2e8f0';
        rawOutBadgeEl.textContent = T.raw_wait;
        rawOutBadgeEl.style.background = '#1e293b';
        rawOutBadgeEl.style.color = '#cbd5e1';
        rawOutDotEl.style.left = '50%';
        rawOutDotEl.style.opacity = '0.35';
        rawOutDotEl.style.background = '#94a3b8';
      }
      rawDetEl.textContent = T.raw_idle;
      return;
    }
    if (m.measuring) {
      rawHzEl.textContent = typeof m.estA4 === 'number' ? `~${m.estA4.toFixed(1)} Hz` : '... Hz';
      rawHzEl.style.color = '#fbbf24';
      rawBadgeEl.textContent = T.raw_prog(m.progress, m.total);
      rawBadgeEl.style.background = 'rgba(251,191,36,0.2)';
      rawBadgeEl.style.color = '#fde68a';
      if (typeof m.estA4 === 'number') {
        const pct = Math.max(3, Math.min(97, ((m.estA4 - 432.0) / 8.0) * 100));
        rawDotEl.style.left = `${pct.toFixed(1)}%`;
        rawDotEl.style.opacity = '0.9';
        rawDotEl.style.background = '#fbbf24';
      }
      if (rawOutHzEl) {
        rawOutHzEl.textContent = '... Hz';
        rawOutHzEl.style.color = '#94a3b8';
        rawOutBadgeEl.textContent = T.raw_prog(m.progress, m.total);
        rawOutBadgeEl.style.background = '#1e293b';
        rawOutBadgeEl.style.color = '#cbd5e1';
        rawOutDotEl.style.opacity = '0.35';
      }
      rawDetEl.textContent = T.raw_prog_det(m.progress, m.total);
      return;
    }

    const a4 = typeof m.estA4 === 'number' ? m.estA4 : (m.tuning === '440' ? 440.0 : 432.0);
    const pct = Math.max(3, Math.min(97, ((a4 - 432.0) / 8.0) * 100));
    const col = m.confidence === 'low' ? '#fbbf24' : (m.tuning === '440' ? '#38bdf8' : '#34d399');
    const bg = m.confidence === 'low' ? 'rgba(251,191,36,0.2)' : (m.tuning === '440' ? 'rgba(56,189,248,0.2)' : 'rgba(16,185,129,0.22)');

    rawHzEl.textContent = `~${a4.toFixed(1)} Hz`;
    rawHzEl.style.color = col;
    rawBadgeEl.textContent = m.confidence === 'high' ? T.raw_sure(m.tuning) : (m.confidence === 'medium' ? `~${m.tuning} Hz` : T.raw_doubt(m.tuning));
    rawBadgeEl.style.background = bg;
    rawBadgeEl.style.color = col;
    rawDotEl.style.left = `${pct.toFixed(1)}%`;
    rawDotEl.style.opacity = '1';
    rawDotEl.style.background = col;

    if (rawOutHzEl && rawOutBadgeEl && rawOutDotEl) {
      const outA4 = activeRoute === 'convert' ? (a4 * RATIO_432) : a4;
      const outPct = Math.max(3, Math.min(97, ((outA4 - 432.0) / 8.0) * 100));
      const outCol = Math.abs(outA4 - 432.0) <= 2.2 ? '#34d399' : (Math.abs(outA4 - 440.0) <= 2.2 ? '#38bdf8' : '#fbbf24');
      const outBg = Math.abs(outA4 - 432.0) <= 2.2 ? 'rgba(16,185,129,0.22)' : (Math.abs(outA4 - 440.0) <= 2.2 ? 'rgba(56,189,248,0.2)' : 'rgba(251,191,36,0.2)');
      rawOutHzEl.textContent = `~${outA4.toFixed(1)} Hz`;
      rawOutHzEl.style.color = outCol;
      rawOutBadgeEl.textContent = activeRoute === 'convert' ? T.raw_out_tuned : T.raw_out_direct;
      rawOutBadgeEl.style.background = outBg;
      rawOutBadgeEl.style.color = outCol;
      rawOutDotEl.style.left = `${outPct.toFixed(1)}%`;
      rawOutDotEl.style.opacity = '1';
      rawOutDotEl.style.background = outCol;
    }
    rawDetEl.textContent = `432: ${m.dev432.toFixed(1)}¢ | 440: ${m.dev440.toFixed(1)}¢ • ${m.votes432}×432 / ${m.votes440}×440`;
  }

  function updateWidgetUI() {
    if (!pillBtn) return;
    const inTag = (lastMeasure && !lastMeasure.measuring && typeof lastMeasure.estA4 === 'number')
      ? ` • in ~${lastMeasure.estA4.toFixed(0)}`
      : '';
    if (activeRoute === 'convert') {
      pillBtn.textContent = `🔄 432 Hz${inTag}`;
      pillBtn.style.color = '#60a5fa';
      pillBtn.style.borderColor = '#3b82f6';
      if (statusEl) {
        statusEl.textContent = T.status_convert;
        statusEl.style.color = '#60a5fa';
      }
    } else {
      pillBtn.textContent = `✅ 432 Hz${inTag || ' (1:1)'}`;
      pillBtn.style.color = '#34d399';
      pillBtn.style.borderColor = '#10b981';
      if (statusEl) {
        statusEl.textContent = T.status_direct;
        statusEl.style.color = '#34d399';
      }
    }
    if (reasonEl) reasonEl.textContent = lastReason;
    updateRawWidgetUI();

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

  let wasAdPlaying = false;

  function scanMedia() {
    if (document.body) buildWidget();
    document.querySelectorAll('video, audio').forEach(bindMediaElement);

    const adNow = isYouTubeAdPlaying();
    if (adNow) {
      wasAdPlaying = true;
      return;
    }
    if (wasAdPlaying && !adNow) {
      wasAdPlaying = false;
      isLocked = false;
    }

    const active = findActiveMedia();
    if (active && !active.paused) {
      const sig = window.location.href + '|' + (active.currentSrc || '');
      if (sig !== lastTrackSignature) {
        lastTrackSignature = sig;
        isLocked = false;
        if (userMode === 'auto') {
          startAutoCheck(active);
        } else {
          applyRouteToMedia(userMode === 'convert' ? 'convert' : 'direct', userMode === 'convert' ? T.r_manual_convert : T.r_manual_direct);
        }
      } else if (!isLocked && userMode === 'auto' && !measureTimer) {
        startAutoCheck(active);
      }
    }
  }

  function onRouteChange() {
    isLocked = false;
    lastTrackSignature = '';
    lastMeasure = null;
    updateWidgetUI();
    setTimeout(scanMedia, 500);
  }

  setInterval(scanMedia, 1200);
  window.addEventListener('yt-navigate-finish', onRouteChange);
  window.addEventListener('popstate', onRouteChange);
  scanMedia();
})();
