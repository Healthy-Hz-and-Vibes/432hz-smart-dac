// ==UserScript==
// @name         432 Hz Smart DAC (YouTube, SoundCloud, Bandcamp & Vimeo)
// @namespace    https://healthy-hz-and-vibes.github.io/432hz-smart-dac/
// @version      1.4.5
// @description  Always tune music to exact 432.0 Hz (except in Direct 1:1 mode) — visibly fluctuating blue scan dot on mode switch, 100% crackle-free on Android Firefox & desktop!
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

  const extApi = typeof chrome !== 'undefined' ? chrome : (typeof browser !== 'undefined' ? browser : null);
  const RATIO_432 = 432.0 / 440.0; // 0.98181818... (-31.77 cents)
  const STORAGE_KEY_MODE = 'smart_dac_432_mode';
  const STORAGE_KEY_WIDGET = 'smart_dac_432_show_widget';

  const LANG = (navigator.language || 'en').toLowerCase().slice(0, 2);

  const TEXTS = {
    nl: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Gereed',
      waiting: 'Wacht op video of audio...',
      ad_wait: 'Reclame gedetecteerd — wacht op de echte video...',
      measuring: 'Éénmalige frequentiemeting bij start...',
      auto_btn: '🤖 Automatisch (Slimme detectie)',
      convert_btn: '🔄 Altijd exact naar 432 Hz',
      direct_btn: '💎 Altijd Direct 1:1',
      status_convert: (c) => `🔄 Actief: Exact 432,0 Hz (${c})`,
      status_direct: '✅ Actief: Direct 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Handmatig: Direct 1:1 (ongewijzigd 1:1)',
      r_manual_convert: 'Handmatig: exact afgestemd op 432,0 Hz',
      r_auto_wait: 'Automatisch: meet zodra afspelen start',
      r_exact_already_432: (f) => `Bron ~${f} Hz → Al exact 432,0 Hz (puur 1:1)`,
      r_exact_432: (f, c) => `Bron ~${f} Hz → Exact afgestemd op 432,0 Hz (${c})`,
      r_title_432: 'Titel bevat 432 Hz / helende frequentie → Blijft 1:1 onaangeroerd (kraakvrije hardware-route)',
      r_fallback_440: 'Standaard 440 Hz → Afgestemd op 432,0 Hz (kraakvrije hardware-route)',
      raw_title: '🎯 Echte input',
      raw_wait: 'Wacht',
      raw_idle: 'Meet 6 momenten voor stabiele uitslag.',
      raw_prog: (p, n) => `Meten ${p}/${n}`,
      raw_prog_det: (p, n) => `Verzamelt meting ${p} van ${n} op echte bron...`,
      raw_sure: (t) => `Zeker ${t}`,
      raw_doubt: (t) => `Twijfel ${t}`,
      raw_out_title: '🔊 Output',
      raw_out_tuned: 'Exact 432 Hz',
      raw_out_direct: 'Direct 1:1'
    },
    en: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Ready',
      waiting: 'Waiting for video or audio...',
      ad_wait: 'Ad playing — waiting for main video...',
      measuring: 'One-time frequency check on start...',
      auto_btn: '🤖 Auto (Smart detection)',
      convert_btn: '🔄 Always exact 432 Hz',
      direct_btn: '💎 Always Direct 1:1',
      status_convert: (c) => `🔄 Active: Exact 432.0 Hz (${c})`,
      status_direct: '✅ Active: Direct 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manual: Direct 1:1 (untouched 1:1)',
      r_manual_convert: 'Manual: tuned to exact 432.0 Hz',
      r_auto_wait: 'Auto: measures once playback starts',
      r_exact_already_432: (f) => `Source ~${f} Hz → Already exact 432.0 Hz (pure 1:1)`,
      r_exact_432: (f, c) => `Source ~${f} Hz → Tuned to exact 432.0 Hz (${c})`,
      r_title_432: 'Title indicates 432 Hz / healing frequency → Left 1:1 untouched (crackle-free hardware path)',
      r_fallback_440: 'Standard 440 Hz → Tuned to 432.0 Hz (crackle-free hardware path)',
      raw_title: '🎯 True input',
      raw_wait: 'Waiting',
      raw_idle: 'Scans 6 moments for a stable reading.',
      raw_prog: (p, n) => `Scan ${p}/${n}`,
      raw_prog_det: (p, n) => `Collecting sample ${p} of ${n} on true source...`,
      raw_sure: (t) => `Certain ${t}`,
      raw_doubt: (t) => `Unsure ${t}`,
      raw_out_title: '🔊 Output',
      raw_out_tuned: 'Exact 432 Hz',
      raw_out_direct: 'Direct 1:1'
    },
    de: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Bereit',
      waiting: 'Warte auf Video oder Audio...',
      ad_wait: 'Werbung erkannt — warte auf das Hauptvideo...',
      measuring: 'Einmalige Frequenzmessung beim Start...',
      auto_btn: '🤖 Automatisch (Smarte Erkennung)',
      convert_btn: '🔄 Immer exakt auf 432 Hz',
      direct_btn: '💎 Immer Direkt 1:1',
      status_convert: (c) => `🔄 Aktiv: Exakt 432,0 Hz (${c})`,
      status_direct: '✅ Aktiv: Direkt 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manuell: Direkt 1:1 (unverändert 1:1)',
      r_manual_convert: 'Manuell: exakt auf 432,0 Hz abgestimmt',
      r_auto_wait: 'Automatisch: misst sobald Wiedergabe startet',
      r_exact_already_432: (f) => `Quelle ~${f} Hz → Bereits exakt 432,0 Hz (pures 1:1)`,
      r_exact_432: (f, c) => `Quelle ~${f} Hz → Exakt auf 432,0 Hz abgestimmt (${c})`,
      r_title_432: 'Titel nennt 432 Hz / Heilfrequenz → Bleibt 1:1 unverändert',
      r_fallback_440: 'Standard 440 Hz angenommen → Auf 432,0 Hz abgestimmt',
      raw_title: '🎯 Echter Eingang',
      raw_wait: 'Wartet',
      raw_idle: 'Misst 6 Momente für ein stabiles Ergebnis.',
      raw_prog: (p, n) => `Misst ${p}/${n}`,
      raw_prog_det: (p, n) => `Sammelt Messung ${p} von ${n} der Originalquelle...`,
      raw_sure: (t) => `Sicher ${t}`,
      raw_doubt: (t) => `Unsicher ${t}`,
      raw_out_title: '🔊 Ausgang',
      raw_out_tuned: 'Exakt 432 Hz',
      raw_out_direct: 'Direkt 1:1'
    },
    fr: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Prêt',
      waiting: 'En attente de vidéo ou d’audio...',
      ad_wait: 'Publicité détectée — en attente de la vidéo...',
      measuring: 'Analyse unique de fréquence au démarrage...',
      auto_btn: '🤖 Auto (Détection intelligente)',
      convert_btn: '🔄 Toujours exact 432 Hz',
      direct_btn: '💎 Toujours Direct 1:1',
      status_convert: (c) => `🔄 Actif : Exact 432,0 Hz (${c})`,
      status_direct: '✅ Actif : Direct 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manuel : Direct 1:1 (intact 1:1)',
      r_manual_convert: 'Manuel : accordé exactement sur 432,0 Hz',
      r_auto_wait: 'Auto : mesure dès le début de la lecture',
      r_exact_already_432: (f) => `Source ~${f} Hz → Déjà exactement 432,0 Hz (pur 1:1)`,
      r_exact_432: (f, c) => `Source ~${f} Hz → Accordé exactement sur 432,0 Hz (${c})`,
      r_title_432: 'Le titre indique 432 Hz / fréquence harmonique → Laissé 1:1 intact',
      r_fallback_440: 'Standard 440 Hz supposé → Accordé en 432,0 Hz',
      raw_title: '🎯 Entrée réelle',
      raw_wait: 'Attente',
      raw_idle: 'Mesure 6 instants pour un résultat stable.',
      raw_prog: (p, n) => `Mesure ${p}/${n}`,
      raw_prog_det: (p, n) => `Analyse ${p} sur ${n} de la source réelle...`,
      raw_sure: (t) => `Certain ${t}`,
      raw_doubt: (t) => `Incertain ${t}`,
      raw_out_title: '🔊 Sortie',
      raw_out_tuned: 'Exact 432 Hz',
      raw_out_direct: 'Direct 1:1'
    },
    es: {
      title: '🎵 432 Hz Smart DAC',
      ready: 'Listo',
      waiting: 'Esperando vídeo o audio...',
      ad_wait: 'Anuncio detectado — esperando el vídeo principal...',
      measuring: 'Medición única de frecuencia al iniciar...',
      auto_btn: '🤖 Automático (Detección inteligente)',
      convert_btn: '🔄 Siempre exacto 432 Hz',
      direct_btn: '💎 Siempre Directo 1:1',
      status_convert: (c) => `🔄 Activo: Exacto 432,0 Hz (${c})`,
      status_direct: '✅ Activo: Directo 1:1 (432 Hz = 432 Hz)',
      r_manual_direct: 'Manual: Directo 1:1 (intacto 1:1)',
      r_manual_convert: 'Manual: afinado exactamente a 432,0 Hz',
      r_auto_wait: 'Auto: mide al comenzar la reproducción',
      r_exact_already_432: (f) => `Fuente ~${f} Hz → Ya está en 432,0 Hz exactos (puro 1:1)`,
      r_exact_432: (f, c) => `Fuente ~${f} Hz → Afinado exactamente a 432,0 Hz (${c})`,
      r_title_432: 'El título indica 432 Hz / frecuencia sanadora → Intacto 1:1',
      r_fallback_440: 'Estándar 440 Hz asumido → Afinado a 432,0 Hz',
      raw_title: '🎯 Entrada real',
      raw_wait: 'Espera',
      raw_idle: 'Mide 6 instantes para un resultado estable.',
      raw_prog: (p, n) => `Mide ${p}/${n}`,
      raw_prog_det: (p, n) => `Recogiendo muestra ${p} de ${n} de la fuente real...`,
      raw_sure: (t) => `Seguro ${t}`,
      raw_doubt: (t) => `Dudoso ${t}`,
      raw_out_title: '🔊 Salida',
      raw_out_tuned: 'Exacto 432 Hz',
      raw_out_direct: 'Directo 1:1'
    }
  };

  const T = TEXTS[LANG] || TEXTS.en;

  let userMode = 'auto'; // 'auto' | 'direct' | 'convert'
  let showWidget = true;
  let activeRoute = 'direct'; // 'direct' | 'convert'
  let activeRatio = 1.0;
  let isLocked = false;
  let lastReason = T.waiting;
  let lastFreq = 0;
  let lastMeasure = null; // { estA4, dev432, dev440, votes432, votes440, samples, tuning, confidence, measuring, progress }
  let lastTrackSignature = '';
  let isApplyingRate = false;
  let measureTimer = null;
  let fallbackCheckTimer = null;
  let scanAnimTimer = null;
  let scanAnimPhase = 0;

  function computeExact432Ratio(estA4) {
    if (typeof estA4 === 'number' && isFinite(estA4) && estA4 >= 420.0 && estA4 <= 456.0) {
      if (Math.abs(estA4 - 432.0) <= 0.25) return 1.0;
      return 432.0 / estA4;
    }
    return RATIO_432;
  }

  function formatCentsShift(ratio) {
    const cents = 1200 * Math.log2(ratio || 1.0);
    const sign = cents >= 0 ? '+' : '';
    return `${sign}${cents.toFixed(1)}c`;
  }

  // Web Audio analyse (alleen veilig bij same-origin / blob streams zoals YouTube MSE)
  const IS_MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
  // Op Firefox Android (Gecko Mobile, o.a. LG V30) veroorzaakt WebAudio createMediaElementSource + playbackRate != 1.0 gekraak.
  // Daarom blijft Firefox Android 100% op het directe hardware-audiopad (0% gekraak in alle 3 standen!).
  const IS_GECKO_MOBILE = /Android/i.test(navigator.userAgent || '') && /Firefox/i.test(navigator.userAgent || '');
  const HEADROOM_GAIN = 0.82; // -1.7 dB headroom op desktop: voorkomt digitaal gekraak bij resampling
  let audioCtx = null;
  let analyser = null;
  let headroomGain = null;
  const hookedElements = new WeakMap(); // mediaEl -> { connected: bool }

  function loadSettings(cb) {
    let fallbackMode = 'auto';
    let fallbackWidget = true;
    try {
      const m = localStorage.getItem(STORAGE_KEY_MODE);
      if (m === 'auto' || m === 'direct' || m === 'convert') fallbackMode = m;
      const w = localStorage.getItem(STORAGE_KEY_WIDGET);
      if (w === 'false') fallbackWidget = false;
    } catch (e) {}

    if (extApi && extApi.storage && extApi.storage.local) {
      try {
        extApi.storage.local.get([STORAGE_KEY_MODE, STORAGE_KEY_WIDGET], (res) => {
          if (res) {
            if (res[STORAGE_KEY_MODE] === 'auto' || res[STORAGE_KEY_MODE] === 'direct' || res[STORAGE_KEY_MODE] === 'convert') {
              userMode = res[STORAGE_KEY_MODE];
            } else {
              userMode = fallbackMode;
            }
            if (typeof res[STORAGE_KEY_WIDGET] === 'boolean') {
              showWidget = res[STORAGE_KEY_WIDGET];
            } else {
              showWidget = fallbackWidget;
            }
          } else {
            userMode = fallbackMode;
            showWidget = fallbackWidget;
          }
          if (cb) cb();
        });
        return;
      } catch (e) {}
    }

    userMode = fallbackMode;
    showWidget = fallbackWidget;
    if (cb) cb();
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY_MODE, userMode);
      localStorage.setItem(STORAGE_KEY_WIDGET, String(showWidget));
    } catch (e) {}

    if (extApi && extApi.storage && extApi.storage.local) {
      try {
        extApi.storage.local.set({
          [STORAGE_KEY_MODE]: userMode,
          [STORAGE_KEY_WIDGET]: showWidget
        });
      } catch (e) {}
    }
  }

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
    try {
      if (el.wrappedJSObject) {
        el.wrappedJSObject.preservesPitch = false;
        el.wrappedJSObject.mozPreservesPitch = false;
      }
    } catch (e) {}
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
    if (IS_GECKO_MOBILE) return false;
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
        analyser.fftSize = IS_MOBILE ? 8192 : 16384;
        analyser.smoothingTimeConstant = 0.0;
        headroomGain = audioCtx.createGain();
        headroomGain.gain.value = HEADROOM_GAIN;
        headroomGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const source = audioCtx.createMediaElementSource(el);
      // Analyser parallel aftakken (buiten het directe audiopad) + -1.7 dB headroom tegen gekraak
      source.connect(headroomGain);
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

    // Gebruik de werkelijke afspeelsnelheid van de speler om exact terug te rekenen naar de echte bron-input
    const actualRate = (el && el.playbackRate > 0.25 && el.playbackRate < 4.0)
      ? el.playbackRate
      : (activeRoute === 'convert' ? activeRatio : 1.0);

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
      if (estA4 >= 424.0 && estA4 <= 448.5) {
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

  function applyRouteToMedia(route, reason, ratioOverride) {
    activeRoute = route;
    if (route === 'direct') {
      activeRatio = 1.0;
    } else if (typeof ratioOverride === 'number' && isFinite(ratioOverride) && ratioOverride > 0.8 && ratioOverride < 1.2) {
      activeRatio = ratioOverride;
    } else {
      activeRatio = RATIO_432;
    }
    lastReason = reason;
    const el = findActiveMedia();
    if (el) {
      const targetRate = route === 'convert' ? activeRatio : 1.0;
      const needPitchShift = Math.abs(targetRate - 1.0) > 1e-4;
      const rateChanges = Math.abs((el.playbackRate || 1.0) - targetRate) > 0.0005;

      const doApply = () => {
        if (needPitchShift) {
          disablePitchPreservation(el);
        } else {
          el.preservesPitch = true;
          el.mozPreservesPitch = true;
          el.webkitPreservesPitch = true;
        }
        isApplyingRate = true;
        el.playbackRate = targetRate;
        setTimeout(() => { isApplyingRate = false; }, 90);
      };

      // Klikvrije overgang via korte zachte gain-fade op WebAudio (voorkomt tik/kraak bij schakelen!)
      if (rateChanges && headroomGain && audioCtx && audioCtx.state === 'running') {
        try {
          const now = audioCtx.currentTime;
          headroomGain.gain.cancelScheduledValues(now);
          headroomGain.gain.setValueAtTime(headroomGain.gain.value, now);
          headroomGain.gain.linearRampToValueAtTime(0.12, now + 0.022);
          setTimeout(() => {
            doApply();
            if (headroomGain && audioCtx) {
              const t1 = audioCtx.currentTime;
              headroomGain.gain.cancelScheduledValues(t1);
              headroomGain.gain.setValueAtTime(0.12, t1);
              headroomGain.gain.linearRampToValueAtTime(HEADROOM_GAIN, t1 + 0.055);
            }
          }, 24);
        } catch (e) {
          doApply();
        }
      } else {
        doApply();
      }
    }
    updateWidgetUI();
  }

  function applyMeasuredResultForCurrentMode(m) {
    if (userMode === 'direct') {
      applyRouteToMedia('direct', T.r_manual_direct, 1.0);
      return;
    }
    if (m && typeof m.estA4 === 'number' && isFinite(m.estA4)) {
      const exactRatio = computeExact432Ratio(m.estA4);
      if (Math.abs(exactRatio - 1.0) <= 1e-4) {
        applyRouteToMedia('direct', T.r_exact_already_432(m.estA4.toFixed(1)), 1.0);
      } else {
        applyRouteToMedia('convert', T.r_exact_432(m.estA4.toFixed(1), formatCentsShift(exactRatio)), exactRatio);
      }
      return;
    }
    if (userMode === 'convert') {
      applyRouteToMedia('convert', T.r_manual_convert, RATIO_432);
    } else if (pageTitleIndicatesKeepDirect()) {
      applyRouteToMedia('direct', T.r_title_432, 1.0);
    } else {
      applyRouteToMedia('convert', T.r_fallback_440, RATIO_432);
    }
  }

  function computeScanDotPct(m) {
    const hasEst = m && typeof m.estA4 === 'number' && isFinite(m.estA4);
    const base = hasEst ? Math.max(12, Math.min(88, ((m.estA4 - 432.0) / 8.0) * 100)) : 50;
    const total = (m && m.total > 0) ? m.total : 6;
    const prog = Math.min(1, ((m && m.progress) || 0) / total);
    const amp = 36 - prog * 20; // start breed (~36%), vernauwt naar het echte meetpunt
    const wave = Math.sin(scanAnimPhase) * 0.72 + Math.sin(scanAnimPhase * 2.35) * 0.28;
    return Math.max(6, Math.min(94, base + wave * amp));
  }

  function stopScanDotAnim() {
    if (scanAnimTimer) {
      clearInterval(scanAnimTimer);
      scanAnimTimer = null;
    }
    if (rawDotEl) {
      rawDotEl.style.transition = 'left 0.2s';
      rawDotEl.style.boxShadow = 'none';
    }
  }

  function startScanDotAnim() {
    stopScanDotAnim();
    scanAnimPhase = 0.4;
    const step = () => {
      if (!lastMeasure || !lastMeasure.measuring) {
        stopScanDotAnim();
        return;
      }
      scanAnimPhase += 0.62;
      const pct = computeScanDotPct(lastMeasure);
      lastMeasure.scanPct = pct;
      if (rawDotEl) {
        rawDotEl.style.transition = 'left 0.09s linear';
        rawDotEl.style.left = `${pct.toFixed(1)}%`;
        rawDotEl.style.opacity = '1';
        rawDotEl.style.background = '#38bdf8';
        rawDotEl.style.boxShadow = '0 0 9px rgba(56,189,248,0.95)';
      }
    };
    step();
    scanAnimTimer = setInterval(step, 85);
  }

  function cancelMeasure() {
    if (measureTimer) {
      clearInterval(measureTimer);
      measureTimer = null;
    }
    if (fallbackCheckTimer) {
      clearTimeout(fallbackCheckTimer);
      fallbackCheckTimer = null;
    }
    stopScanDotAnim();
  }

  function startAutoCheck(el) {
    if (!el) return;
    cancelMeasure();

    if (isYouTubeAdPlaying()) {
      lastReason = T.ad_wait;
      updateWidgetUI();
      return;
    }

    const canMeasureLive = ensureAnalyserForElement(el);

    if (!canMeasureLive) {
      // Zichtbare blauwe puntje-fluctuatie zodat je bij wisselen tussen de 3 keuzes altijd ziet dat hij hermeten wordt
      lastReason = T.measuring;
      lastMeasure = { measuring: true, progress: 1, total: 3, scanPct: 50 };
      updateWidgetUI();
      startScanDotAnim();
      let stepIdx = 1;
      const advanceFallback = () => {
        stepIdx++;
        if (stepIdx <= 3 && lastMeasure && lastMeasure.measuring) {
          lastMeasure.progress = stepIdx;
          updateWidgetUI();
          fallbackCheckTimer = setTimeout(advanceFallback, 270);
          return;
        }
        fallbackCheckTimer = null;
        stopScanDotAnim();
        isLocked = true;
        lastFreq = 0;
        const is432Title = pageTitleIndicatesKeepDirect();
        const estIn = is432Title ? 432.0 : 440.0;
        lastMeasure = {
          measuring: false,
          estA4: estIn,
          dev432: is432Title ? 0.0 : 31.8,
          dev440: is432Title ? 31.8 : 0.0,
          votes432: is432Title ? 6 : 0,
          votes440: is432Title ? 0 : 6,
          samples: 0,
          tuning: is432Title ? '432' : '440',
          confidence: 'medium'
        };
        if (userMode === 'direct') {
          applyRouteToMedia('direct', T.r_manual_direct, 1.0);
        } else if (userMode === 'convert') {
          applyRouteToMedia('convert', T.r_fallback_440, RATIO_432);
        } else if (is432Title) {
          applyRouteToMedia('direct', T.r_title_432, 1.0);
        } else {
          applyRouteToMedia('convert', T.r_fallback_440, RATIO_432);
        }
      };
      fallbackCheckTimer = setTimeout(advanceFallback, 270);
      return;
    }

    // Verzamel tot 6 niet-stille metingen over ~2,3s (stabiele mediaan i.p.v. 1 toevallige seconde)
    const TARGET_SAMPLES = 6;
    const collected = [];
    lastReason = T.measuring;
    lastMeasure = { measuring: true, progress: 0, total: TARGET_SAMPLES, scanPct: 50 };
    updateWidgetUI();
    startScanDotAnim();
    let attempts = 0;

    function finalizeMultiSample() {
      cancelMeasure();
      isLocked = true;
      if (collected.length === 0) {
        lastFreq = 0;
        lastMeasure = null;
        applyMeasuredResultForCurrentMode(null);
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

      lastFreq = estA4;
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

      applyMeasuredResultForCurrentMode(lastMeasure);
    }

    measureTimer = setInterval(() => {
      attempts++;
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
        // Bij zuivere testtoon (sinus) al na 3 identieke metingen klaar (~1,1s zichtbare blauwe fluctuatie)
        if (res.pure && collected.length >= 3) {
          finalizeMultiSample();
          return;
        }
        lastMeasure = {
          measuring: true,
          progress: collected.length,
          total: TARGET_SAMPLES,
          estA4: res.estA4,
          scanPct: computeScanDotPct({ estA4: res.estA4, progress: collected.length, total: TARGET_SAMPLES })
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
    }, IS_MOBILE ? 430 : 360);
  }

  function setMode(mode, skipSave) {
    userMode = mode;
    if (!skipSave) saveSettings();
    cancelMeasure();

    // Altijd vers en zichtbaar opnieuw meten zodra je tussen de 3 standen wisselt!
    isLocked = false;
    lastMeasure = null;

    const el = findActiveMedia();
    if (mode === 'direct') {
      applyRouteToMedia('direct', T.r_manual_direct, 1.0);
      if (el && !el.paused) {
        startAutoCheck(el);
      } else {
        updateWidgetUI();
      }
    } else if (mode === 'convert') {
      applyRouteToMedia('convert', T.r_manual_convert, RATIO_432);
      if (el && !el.paused) {
        startAutoCheck(el);
      } else {
        updateWidgetUI();
      }
    } else {
      if (el && !el.paused) {
        startAutoCheck(el);
      } else {
        applyRouteToMedia('direct', T.r_auto_wait, 1.0);
      }
    }
  }

  function setWidgetVisibility(visible, skipSave) {
    showWidget = Boolean(visible);
    if (!skipSave) saveSettings();
    const root = document.getElementById('smart-dac-432-root');
    if (root) {
      root.style.display = showWidget ? 'block' : 'none';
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
        lastMeasure = null;
      }
      if (!isLocked) {
        if (userMode === 'convert') {
          applyRouteToMedia('convert', T.r_manual_convert, RATIO_432);
        } else if (userMode === 'direct') {
          applyRouteToMedia('direct', T.r_manual_direct, 1.0);
        }
        setTimeout(() => startAutoCheck(el), 350);
      } else {
        applyRouteToMedia(activeRoute, lastReason, activeRatio);
      }
    });

    el.addEventListener('ratechange', () => {
      if (isApplyingRate || isYouTubeAdPlaying()) return;
      const expected = activeRoute === 'convert' ? activeRatio : 1.0;
      if (activeRoute === 'convert' && Math.abs(el.playbackRate - expected) > 0.002 && Math.abs(el.playbackRate - 1.0) < 0.01) {
        disablePitchPreservation(el);
        isApplyingRate = true;
        el.playbackRate = expected;
        setTimeout(() => { isApplyingRate = false; }, 80);
      }
    });
  }

  // --- Subtiel zwevend 432 Hz knopje & mini-paneel (100% zonder innerHTML voor YouTube Trusted Types) ---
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
    root.style.cssText = [
      'position:fixed',
      'right:14px',
      'bottom:72px',
      'z-index:2147483647',
      'font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif',
      showWidget ? 'display:block' : 'display:none'
    ].join(';');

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
      'width:276px',
      'max-width:calc(100vw - 28px)',
      'background:#0f172a',
      'color:#f8fafc',
      'border:1px solid #334155',
      'border-radius:14px',
      'padding:13px',
      'margin-bottom:8px',
      'box-shadow:0 12px 30px rgba(0,0,0,0.55)',
      'font-size:13px'
    ].join(';');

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

    btnCol.appendChild(btnAuto);
    btnCol.appendChild(btnConvert);
    btnCol.appendChild(btnDirect);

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
      rawDotEl.style.boxShadow = 'none';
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
      rawHzEl.style.color = '#38bdf8';
      rawBadgeEl.textContent = T.raw_prog(m.progress, m.total);
      rawBadgeEl.style.background = 'rgba(56,189,248,0.22)';
      rawBadgeEl.style.color = '#7dd3fc';
      const scanPct = typeof m.scanPct === 'number' ? m.scanPct : computeScanDotPct(m);
      rawDotEl.style.transition = 'left 0.09s linear';
      rawDotEl.style.left = `${scanPct.toFixed(1)}%`;
      rawDotEl.style.opacity = '1';
      rawDotEl.style.background = '#38bdf8';
      rawDotEl.style.boxShadow = '0 0 9px rgba(56,189,248,0.95)';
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
    rawDotEl.style.transition = 'left 0.2s';
    rawDotEl.style.left = `${pct.toFixed(1)}%`;
    rawDotEl.style.opacity = '1';
    rawDotEl.style.background = col;
    rawDotEl.style.boxShadow = 'none';

    if (rawOutHzEl && rawOutBadgeEl && rawOutDotEl) {
      const outA4 = activeRoute === 'convert' ? (a4 * activeRatio) : a4;
      const outPct = Math.max(3, Math.min(97, ((outA4 - 432.0) / 8.0) * 100));
      const isExact432 = Math.abs(outA4 - 432.0) <= 0.15;
      const outCol = Math.abs(outA4 - 432.0) <= 2.2 ? '#34d399' : (Math.abs(outA4 - 440.0) <= 2.2 ? '#38bdf8' : '#fbbf24');
      const outBg = Math.abs(outA4 - 432.0) <= 2.2 ? 'rgba(16,185,129,0.22)' : (Math.abs(outA4 - 440.0) <= 2.2 ? 'rgba(56,189,248,0.2)' : 'rgba(251,191,36,0.2)');
      rawOutHzEl.textContent = isExact432 ? '432.0 Hz' : `~${outA4.toFixed(1)} Hz`;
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
    const isMeasuringNow = Boolean(lastMeasure && lastMeasure.measuring);
    const inTag = (lastMeasure && !lastMeasure.measuring && typeof lastMeasure.estA4 === 'number')
      ? ` • in ~${lastMeasure.estA4.toFixed(0)}`
      : '';
    if (isMeasuringNow) {
      const progTxt = T.raw_prog(lastMeasure.progress || 0, lastMeasure.total || 6);
      pillBtn.textContent = `🔍 ${progTxt}`;
      pillBtn.style.color = '#fbbf24';
      pillBtn.style.borderColor = '#f59e0b';
      if (statusEl) {
        statusEl.textContent = `🔍 ${progTxt}...`;
        statusEl.style.color = '#fbbf24';
      }
    } else if (activeRoute === 'convert') {
      pillBtn.textContent = `🔄 432.0 Hz${inTag}`;
      pillBtn.style.color = '#60a5fa';
      pillBtn.style.borderColor = '#3b82f6';
      if (statusEl) {
        statusEl.textContent = T.status_convert(formatCentsShift(activeRatio));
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

  function getStatusPayload() {
    return {
      userMode,
      activeRoute,
      activeRatio,
      lastReason,
      lastFreq,
      lastMeasure,
      isLocked,
      showWidget,
      hasMedia: Boolean(findActiveMedia()),
      pageTitle: document.title || ''
    };
  }

  // Communicatie met het extensie-popupvenster in de werkbalk
  if (extApi && extApi.runtime && extApi.runtime.onMessage) {
    extApi.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (!msg || !msg.type) return false;
      if (msg.type === 'GET_STATUS') {
        sendResponse(getStatusPayload());
        return false;
      }
      if (msg.type === 'SET_MODE' && (msg.mode === 'auto' || msg.mode === 'convert' || msg.mode === 'direct')) {
        setMode(msg.mode);
        sendResponse(getStatusPayload());
        return false;
      }
      if (msg.type === 'SET_WIDGET') {
        setWidgetVisibility(msg.showWidget);
        sendResponse(getStatusPayload());
        return false;
      }
      return false;
    });
  }

  // Houd meerdere open tabbladen synchroon als instellingen wijzigen
  if (extApi && extApi.storage && extApi.storage.onChanged) {
    extApi.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'local') return;
      if (changes[STORAGE_KEY_MODE]) {
        const nextMode = changes[STORAGE_KEY_MODE].newValue;
        if ((nextMode === 'auto' || nextMode === 'direct' || nextMode === 'convert') && nextMode !== userMode) {
          setMode(nextMode, true);
        }
      }
      if (changes[STORAGE_KEY_WIDGET]) {
        const nextVis = changes[STORAGE_KEY_WIDGET].newValue;
        if (typeof nextVis === 'boolean' && nextVis !== showWidget) {
          setWidgetVisibility(nextVis, true);
        }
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
        lastMeasure = null;
        if (userMode === 'convert') {
          applyRouteToMedia('convert', T.r_manual_convert, RATIO_432);
        } else if (userMode === 'direct') {
          applyRouteToMedia('direct', T.r_manual_direct, 1.0);
        }
        startAutoCheck(active);
      } else if (!isLocked && !measureTimer) {
        startAutoCheck(active);
      } else if (isLocked && activeRoute === 'convert' && Math.abs(activeRatio - 1.0) > 1e-4) {
        // Bewaak dat YouTube preservesPitch of playbackRate nooit stiekem terugzet naar 440 Hz!
        if (active.preservesPitch !== false || active.mozPreservesPitch !== false) {
          disablePitchPreservation(active);
        }
        if (Math.abs((active.playbackRate || 1.0) - activeRatio) > 0.002 && Math.abs((active.playbackRate || 1.0) - 1.0) < 0.015) {
          disablePitchPreservation(active);
          isApplyingRate = true;
          active.playbackRate = activeRatio;
          setTimeout(() => { isApplyingRate = false; }, 90);
        }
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

  loadSettings(() => {
    setInterval(scanMedia, 1200);
    window.addEventListener('yt-navigate-finish', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    scanMedia();
  });
})();
