/* Vani — on-device voice typing. UI controller. */
'use strict';
(() => {
const $ = (id) => document.getElementById(id);
const els = {
  setup: $('setupPanel'), editorWrap: $('editorWrap'), editor: $('editor'), partial: $('partial'),
  micDock: $('micDock'), micBtn: $('micBtn'), levelFill: $('levelFill'),
  modelPill: $('modelPill'), netdot: $('netdot'),
  dlProgress: $('dlProgress'), dlFill: $('dlFill'), dlText: $('dlText'),
  copyBtn: $('copyBtn'), shareBtn: $('shareBtn'), clearBtn: $('clearBtn'),
  recList: $('recList'), recEmpty: $('recEmpty'),
  pickFileBtn: $('pickFileBtn'), fileInput: $('fileInput'),
  fileProgress: $('fileProgress'), fileFill: $('fileFill'), fileText: $('fileText'),
  fileResult: $('fileResult'), fileEditor: $('fileEditor'), fileCopyBtn: $('fileCopyBtn'),
  dictFrom: $('dictFrom'), dictTo: $('dictTo'), dictAddBtn: $('dictAddBtn'), dictList: $('dictList'),
  fillerToggle: $('fillerToggle'), denoiseToggle: $('denoiseToggle'),
  benchBtn: $('benchBtn'), benchOut: $('benchOut'),
  settingsSheet: $('settingsSheet'), settingsBtn: $('settingsBtn'), closeSettings: $('closeSettings'),
  engineInfo: $('engineInfo'), switchModelBtn: $('switchModelBtn'), wipeBtn: $('wipeBtn'), refineToggle: $('refineToggle'),
  toast: $('toast'),
};

let worker = null;
let modelId = null;
try { modelId = localStorage.getItem('vani-model') || 'tiny'; }
catch (e) { modelId = 'tiny'; VaniDiag.warn('model choice unreadable (storage blocked)', e); }

/* Latency self-measurement. The two numbers Naksh grades: open -> ready and
   mic tap -> first word. Measured in-app so his phone reports its own truth;
   the lab harness (control-vani latency) reads the same object. */
const latency = {
  openToReadyMs: null,        // navigation start -> engine ready
  tapToFirstWordMs: null,     // mic press -> first live partial this session
  tapToFirstFinalMs: null,
  _tapAt: null, _firstPartialSeen: false, _firstFinalSeen: false,
};
self.__VANI_LATENCY = latency;
function latencyPersist() {
  try {
    localStorage.setItem('vani-latency', JSON.stringify({
      openToReadyMs: latency.openToReadyMs, tapToFirstWordMs: latency.tapToFirstWordMs,
      tapToFirstFinalMs: latency.tapToFirstFinalMs, at: Date.now(),
    }));
  } catch (e) { VaniDiag.warn('latency numbers could not be stored', e); }
  renderLatency();
}
function renderLatency() {
  const el = $('latencyOut'); if (!el) return;
  const fmt = (ms) => ms == null ? 'not measured yet' : (ms / 1000).toFixed(2) + 's';
  el.textContent =
    'On this device:\n' +
    'open → ready: ' + fmt(latency.openToReadyMs) + '\n' +
    'mic tap → first word: ' + fmt(latency.tapToFirstWordMs) + '\n' +
    'mic tap → first saved sentence: ' + fmt(latency.tapToFirstFinalMs);
}
try {
  const saved = JSON.parse(localStorage.getItem('vani-latency') || 'null');
  if (saved) {
    latency.openToReadyMs = saved.openToReadyMs;
    latency.tapToFirstWordMs = saved.tapToFirstWordMs;
    latency.tapToFirstFinalMs = saved.tapToFirstFinalMs;
  }
} catch (e) { VaniDiag.warn('stored latency numbers unreadable', e); }
let engineReady = false;
let denoiseWarm = false;
let capturing = false;
let sessionSegments = [];  // {text, t}
let fileSeq = 0;

/* The toast used to sit at a fixed bottom: 86px and covered the mic dock's lower half and its label -
   a confirmation on top of the control it confirms (seen in a frame, 2026-12-18). Measure the dock's real
   top edge and put the toast above it with clearance; arithmetic on a guessed height is what leaves 4 px
   of overlap. */
function placeToast() {
  try {
    const dock = document.getElementById('micDock');
    if (!dock || dock.classList.contains('hidden')) return;
    const r = dock.getBoundingClientRect();
    if (!r.height) return;
    els.toast.style.bottom = Math.round(window.innerHeight - r.top + 10) + 'px';
  } catch (e) {}
}
function toast(msg, ms = 2600) {
  els.toast.textContent = msg;
  placeToast();
  els.toast.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => els.toast.classList.add('hidden'), ms);
}
VaniDiag.onEvent = (entry) => {
  if (entry.userVisible) toast(entry.what, 4200);
};
/* engine-side degraded signals arrive as worker messages */
function handleEngineDegraded(kind, detail) {
  if (kind === 'storage-degraded') {
    toast('Local model cache unavailable — the big model will re-download each launch.', 5200);
  } else if (kind === 'denoise-degraded') {
    toast('Noise reduction is failing on this device — using raw audio.', 4200);
  }
  VaniDiag.warn('engine: ' + kind, detail || null);
}
function updateNet() {
  els.netdot.className = 'netdot ' + (navigator.onLine ? 'online' : 'offline');
  els.netdot.title = navigator.onLine ? 'Online (only for model downloads)' : 'Offline — everything still works';
}
window.addEventListener('online', updateNet);
window.addEventListener('offline', updateNet);
updateNet();

/* hosted build ships the tiny model in the bundle: hide the base card */
if (self.VANI_CFG && self.VANI_CFG.singleModel === 'tiny') {
  const bc = document.querySelector('.modelcard[data-model="base"]');
  if (bc) bc.classList.add('hidden');
}

/* ---- tabs ---- */
document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === b));
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  $(b.dataset.view).classList.remove('hidden');
  if (b.dataset.view === 'recordingsView') renderRecordings();
  if (b.dataset.view === 'dictionaryView') renderDict();
  if (b.dataset.view === 'benchView') renderLatency();
}));

/* ---- engine assets: hosted build transfers them from the parent frame;
   local server build fetches them from relative paths ---- */
let workerAssets = null;
let shellAssets = null;
let starting = false;
let readyHideTimer = null;
let assetsResolve = null;
const assetsReady = new Promise(r => { assetsResolve = r; });
window.addEventListener('message', (ev) => {
  if (ev.data && ev.data.type === 'vani-assets' && ev.data.assets) {
    workerAssets = ev.data.assets;
    assetsResolve();
  }
});
/* The speech-enhancement module is 12.5 MB of the first visit and serves the denoise toggle, which is
   off by default. lazySe (default on; ?lazyse=0 restores the eager fetch for an A/B run) fetches it on
   first use instead. */
const LAZY_SE = (() => { try { return new URLSearchParams(location.search).get('lazyse') !== '0'; } catch (e) { return true; } })();
let seAssetsFetched = false;
let seAssetsPromise = null;
function ensureSeAssets() {
  if (!LAZY_SE || seAssetsFetched) return Promise.resolve();
  if (seAssetsPromise) return seAssetsPromise;
  seAssetsPromise = (async () => {
    const keys = Object.entries(VaniAssets.LOCAL_ASSET_PATHS).filter(([k]) => k.indexOf('sherpa-onnx-wasm-main-speech-enhancement') === 0);
    const assets = {};
    await Promise.all(keys.map(async ([k, p]) => { assets[k] = await VaniAssets.fetchChecked(p); }));
    seAssetsFetched = true;
    if (worker) worker.postMessage({ type: 'se-assets', assets }, Object.values(assets));
  })().catch((e) => { seAssetsPromise = null; VaniDiag.warn('speech-enhancement assets failed to load', e, { userVisible: true }); });
  return seAssetsPromise;
}
async function ensureAssets(model) {
  if (workerAssets) return workerAssets;
  if (self.__VANI_ASSETS) { workerAssets = self.__VANI_ASSETS; return workerAssets; }
  if (self.VANI_CFG) { await assetsReady; return workerAssets; }
  const assets = await VaniAssets.ensureAssets(model, { shellAssets, lazySe: LAZY_SE, onProgress: renderDownloadProgress });
  shellAssets = Object.fromEntries(Object.entries(assets).filter(([k]) => !k.startsWith('model/')));
  return assets;
}

/* ---- worker ---- */
/* ?engine=worker runs the engine in a real DedicatedWorker instead of inline on the page.

   Inline is the default because the hosted build blocks workers, and because every measurement
   harness in this tree drives the inline channel directly. The worker mode exists because it is
   the only shape in which a decode that never returns can be bounded: the page stays alive and
   the worker can be terminated (see armDecodeWatch / recoverEngine). Measured 2026-12-13: the
   same session decodes in a worker with the same transcript, so the mode is not a different
   engine, only a different thread. */
const ENGINE_MODE = (() => {
  try { return new URLSearchParams(location.search).get('engine') || ''; } catch (e) { return ''; }
})();
function ensureWorker() {
  if (worker) return worker;
  if (ENGINE_MODE === 'worker' && typeof Worker === 'function') {
    try {
      worker = new Worker('/engine-worker.js');
      wireWorkerMessages();
      return worker;
    } catch (e) {
      worker = null;   // fall through to the inline engine rather than failing the app
      VaniDiag.warn('worker engine unavailable, using the inline engine', e);
    }
  }
  if (self.__VANI_ENGINE_CHAN) {
    // inline engine: hosted Files block real workers (CSP); the engine bundle
    // runs on this page and exposes an EventTarget channel.
    const chan = self.__VANI_ENGINE_CHAN;
    const fw = {
      _h: null,
      postMessage(m) { chan.dispatchEvent(new MessageEvent('message', { data: m })); },
      set onmessage(fn) {
        if (fw._h) chan.removeEventListener('message', fw._h);
        fw._h = (ev) => fn({ data: ev.data });
        chan.addEventListener('message', fw._h);
      },
      set onerror(fn) { /* inline engine reports via 'error' messages */ },
    };
    worker = fw;
    wireWorkerMessages();
    return worker;
  }
  /* No Worker fallback: the standalone worker entry was never shipped —
     the hosted build always runs the engine inline. A missing channel is a
     broken deploy; say so instead of 404ing on a phantom file. */
  throw new Error('engine bundle not loaded (js/engine-bundle.js missing or blocked)');
}

/* Real byte progress while the engine files and the weights download.
   Measured 2026-12-16 on a cold first visit: 176 s behind a single unchanging line
   ("Preparing engine…") while about 51 MB came down a slow link. Nothing was broken and nothing
   looked alive. This shows the megabytes that actually arrived, so the screen moves even though the
   wait does not shrink. Throttled so the DOM work never competes with the download it describes. */
let dlLastPaint = 0;
function renderDownloadProgress(p) {
  if (!els.dlText || !els.dlFill || !els.dlProgress) return;
  const now = (self.performance || Date).now();
  if (now - dlLastPaint < 120) return;
  dlLastPaint = now;
  els.dlProgress.classList.remove('hidden');
  els.dlFill.classList.add('counting');
  els.dlFill.style.width = '100%';
  const mb = (p.received / 1048576).toFixed(1);
  const what = p.stage === 'model' ? 'speech model' : 'engine files';
  els.dlText.textContent = `Downloading ${what} — ${mb} MB received, ${p.filesDone} ${p.filesDone === 1 ? 'file' : 'files'} done. One-time download, stays on this device.`;
}

function wireWorkerMessages() {
  worker.onmessage = (ev) => {
    const m = ev.data;
    switch (m.type) {
      case 'model-progress': {
        els.dlProgress.classList.remove('hidden');
        if (m.pct == null) {
          /* no trustworthy total (a compressed body): count bytes, never a fake percentage */
          els.dlFill.style.width = '100%';
          els.dlText.textContent = m.bytes ? `Loading speech model — ${m.file} ${(m.bytes / 1048576).toFixed(1)} MB` : `Loading speech model — ${m.file}`;
        } else {
          els.dlFill.style.width = Math.round(m.pct * 100) + '%';
          els.dlText.textContent = `Loading speech model — ${m.file} ${Math.round(m.pct * 100)}%`;
        }
        break;
      }
      case 'ready': {
        /* Discovery, not a default change: say what the accurate model buys and costs at the
           moment someone is about to transcribe a recording, and hide it once they are on it.
           Numbers from docs/FINDINGS-2026-12-12.md: FLEURS clean 29.81% -> 21.01% and AMI
           real capture 38.07% -> 32.51% on clips over 9 s, same config, tiny vs base. */
        syncModelHint();
        setStarting(false);
        engineReady = true;
        latency.openToReadyMs = Math.round(performance.now()); latencyPersist();
        els.dlText.textContent = 'Model ready.';
        els.dlFill.classList.remove('counting');
        readyHideTimer = setTimeout(() => els.dlProgress.classList.add('hidden'), 600);
        els.setup.classList.add('hidden');
        els.editorWrap.classList.remove('hidden');
        els.micDock.classList.remove('hidden');
        [els.copyBtn, els.shareBtn, els.clearBtn].forEach(b => b.classList.remove('hidden'));
        els.modelPill.textContent = m.modelId === 'base' ? 'accurate' : 'fast';
        if (els.refineToggle.checked) worker.postMessage({ type: 'set-refine', on: true });
        updateEngineInfo();
        break;
      }
      case 'partial': {
        armLiveStallWatch();
        if (capturing && !latency._firstPartialSeen && latency._tapAt != null) {
          latency._firstPartialSeen = true;
          latency.tapToFirstWordMs = Math.round(performance.now() - latency._tapAt);
          latencyPersist();
        }
        renderPartial(m);
        break;
      }
      case 'final': {
        armLiveStallWatch();
        if (capturing && !latency._firstFinalSeen && latency._tapAt != null) {
          latency._firstFinalSeen = true;
          latency.tapToFirstFinalMs = Math.round(performance.now() - latency._tapAt);
          latencyPersist();
        }
        els.partial.textContent = '';
        appendToEditor(m.text, m.segId);
        sessionSegments.push({ text: m.text, t: m.t, segId: m.segId });
        break;
      }
      case 'final-refined':
        applyRefined(m.segId, m.text);
        break;
      case 'refine-state':
        refineState = m;
        if (m.status === 'unavailable' || m.status === 'error') {
          els.refineToggle.checked = false;
          try { localStorage.setItem('vani-refine', 'off'); }
          catch (e) { VaniDiag.warn('refine choice could not be saved', e); }
          toast('Refine unavailable: ' + (m.message || m.status), 4200);
        } else if (m.status === 'ready') toast('Accurate refine ready');
        updateEngineInfo();
        break;
      case 'refine-status':
        refinePending = m.pending || 0;
        updateEngineInfo();
        break;
      case 'no-transcript': {
        /* A session that produced no words must SAY SO. Silence reported as success is the defect:
           the person cannot tell an empty recording from a broken engine, and an empty transcript
           with no message reads as "it heard nothing" even when the audio was there. The reason is
           shown in plain words and left on screen until the next capture. */
        /* Say what the app KNOWS, not what it infers. "The recording was too quiet" was a cause
           claim behind a guard that rejects 45% of real speech frames (measured 2026-12-14), so it
           was confidently wrong in the most common failure case. The sentence below is true
           whichever side failed; the specific reason stays in VaniDiag, and the only hint offered
           is advice ("closer to the mic"), which cannot be wrong about the cause. */
        const advice = (m.reason === 'below-rms-guard' || m.reason === 'repetition-discarded') ? ' Try again a little closer to the mic.' : ' Try again.';
        els.partial.textContent = "We couldn't make out any speech in that recording." + advice;
        toast("We couldn't make out any speech in that recording." + advice, 4200);
        VaniDiag.warn('no transcript', m);
        break;
      }
      case 'session-refined': {
        /* The streaming branch's own transcript is missing its opening, so the offline decode
           of the whole buffer replaces the transcript before it is saved. */
        transcript.text = postProcess(m.text);
        renderTranscript();
        sessionSegments.length = 0;
        sessionSegments.push({ text: m.text, t: m.audio_s, segId: 'session' });
        break;
      }
      case 'live-stopped': {
        clearDecodeWatch();
        capturing = false;
        setTakeState(false);
        els.micBtn.classList.remove('active');
        els.levelFill.style.width = '0%';
        finishTake(m.buffer, m.timing, m.speech_s, {seg_spans: m.seg_spans || [], vad_runs: m.vad_runs || [], session: SESSION_TAG});
        break;
      }
      case 'live-segs': {
        /* measurement only (?livedump=1): the live path's segment list, for the rig */
        self.__VANI_LIVESEGS = m;
        break;
      }
      case 'work': {
        self.__VANI_WORK = m;
        break;
      }
      case 'shift-agree': {
        /* measurement only (?shiftagree=1): kept for the rig to read after the take */
        (self.__VANI_SHIFT = self.__VANI_SHIFT || []).push(m);
        break;
      }
      case 'retry-done': {
        if (retryWait && retryWait.id === m.id) retryWait.finish(m.text, m.error);
        break;
      }
      case 'file-progress': {
        const el = fileJobs[m.id];
        if (!el) break;
        els.fileFill.style.width = Math.round(m.pct * 100) + '%';
        els.fileText.textContent = m.partial ? m.partial.slice(-90) : 'Working…';
        break;
      }
      case 'file-done': {
        clearDecodeWatch();
        const job = fileJobs[m.id];
        if (!job) break;
        delete fileJobs[m.id];
        els.fileProgress.classList.add('hidden');
        els.fileResult.classList.remove('hidden');
        const text = postProcess(m.pieces.map(p => p.text).join(' '));
        fileTranscript.text = text;
        els.fileEditor.textContent = text;
        saveFileRecording(job.name, job.buffer, text, m.pieces);
        break;
      }
      case 'bench-done': {
        const rtf = m.ms / 1000 / m.dur;
        const exact = m.text.toLowerCase().replace(/[^\w\s']/g, '').trim() ===
          'then he sat down in his chair and gazed without seeing contemplating the result of his work';
        els.benchOut.textContent =
          `Reference clip: ${m.dur.toFixed(1)}s of speech\n` +
          `Decode time: ${(m.ms / 1000).toFixed(2)}s  (real-time factor ${rtf.toFixed(2)} — lower is faster)\n` +
          `Transcript matches reference: ${exact ? 'yes, word for word' : 'no'}\n` +
          `Heard: “${m.text}”`;
        els.benchBtn.disabled = false;
        els.benchBtn.textContent = 'Run bench';
        break;
      }
      case 'denoise-unavailable':
        els.denoiseToggle.checked = false;
        denoiseWarm = false;
        try { localStorage.setItem('vani-denoise', 'off'); } catch (e) { VaniDiag.warn('denoise choice could not be saved', e); }
        updateEngineInfo();
        toast('Noise reduction unavailable on this device' + (m.message ? ' (' + m.message + ')' : ''));
        break;
      case 'denoise-state':
        denoiseWarm = m.status === 'ready';
        if (m.status === 'unavailable') els.denoiseToggle.checked = false;
        updateEngineInfo();
        break;
      case 'se-assets-needed': {
        /* the engine wants the speech-enhancement bytes before it can build the denoiser */
        ensureSeAssets();
        break;
      }
      case 'denoise-ready':
        denoiseWarm = true;
        updateEngineInfo();
        break;
      case 'storage-degraded':
        handleEngineDegraded('storage-degraded', m.message);
        break;
      case 'denoise-degraded':
        handleEngineDegraded('denoise-degraded', m.message);
        break;
      case 'error': {
        if (m.during === 'init') { showStartFailure(m.message); break; }
        /* A model asset that will not load is not a passing engine error: the person
           needs the reason and a way to retry, so it gets the setup panel and not a
           4.2 s toast. The fetch names the file and why it was refused. */
        if (/^model (file|manifest)\b/.test(m.message || '')) { showStartFailure(m.message); break; }
        toast('Engine error: ' + m.message, 4200);
        els.dlText.textContent = 'Something went wrong. ' + m.message;
        break;
      }
    }
  };
}

function postProcess(text) {
  let t = VaniDict.apply(text);
  if (els.fillerToggle.checked) t = VaniDict.cleanup(t);
  return t;
}

/* segId -> {start, end} offsets in the editor text, so a refined final can
   swap its draft in place. */
const refineSpans = new Map();
let refineState = null, refinePending = 0;
let engineText = '';
/* ---- the transcript is a record, not a DOM node ----
   `transcript.text` is the words. The editor renders them; it is never the source. Engine
   finals and the person's own edits write here, and copy, share and the saved recording read
   here, so a display-time view (a collapsed run, a re-applied dictionary, anything that only
   changes what is on screen) cannot change what leaves the page. Added 2026-12-13, the
   precondition for ever re-enabling a display-time view: copy and share used to read
   els.editor.textContent. */
const transcript = { text: '' };
/* With per-take marks present, the editor's DOM is the source of truth: serialise the text runs and skip
   the marks, so Copy and Share can never carry a timestamp into someone's document. */
const transcriptText = () => (takeMarks.length ? editorRuns().text : transcript.text);
/* PER-TAKE BOUNDARY (2026-12-18). A second recording appends to the first, which is the behaviour we
   want, but the document cannot then say where one recording ended and the next began. The boundary is a
   TIMESTAMP, because a reader of dictated notes wants when and not merely that something changed, and it
   is a STRUCTURAL element rather than characters in transcript.text: Copy reads transcript.text, so
   anything put in the string would hand the reader chrome they never dictated. The element is
   contenteditable=false and user-select:none so it cannot be dragged into a selection either. Marks are
   held as offsets into transcript.text and re-rendered with the text; a manual edit that changes the text
   length shifts them, which is the known cost of keeping the string clean. */
let takeMarks = [];
const takeMarkLabel = (d) => { try { return d.toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'}); } catch (e) { return ''; } };
/* Serialise the editor into clean prose plus the marks' CURRENT offsets. The browser maintains each
   mark's position in the DOM as the user types, so an edit above a boundary cannot move the timestamp;
   transcript.text is then rebuilt from the DOM rather than being the thing the marks point into. */
function editorRuns() {
  let out = '';
  const marks = [];
  const walk = (node) => {
    for (const n of node.childNodes) {
      if (n.nodeType === 3) { out += n.nodeValue; continue; }
      if (n.nodeType !== 1) continue;
      if (n.classList && n.classList.contains('take-boundary')) { marks.push({ at: out.length, label: n.textContent }); continue; }
      const block = /^(DIV|P|LI|BR)$/.test(n.tagName);
      if (block && out && !/\s$/.test(out)) out += ' ';
      walk(n);
      if (block && out && !/\s$/.test(out)) out += ' ';
    }
  };
  walk(els.editor);
  return { text: out.replace(/\s+$/,'').replace(/^\s+/,''), marks };
}
function renderTranscript() {
  const text = transcript.text;
  if (!takeMarks.length) { els.editor.textContent = text; syncDockActions(); return; }
  els.editor.textContent = '';
  const marks = takeMarks.slice().sort((a, b) => a.at - b.at);
  let pos = 0;
  for (const m of marks) {
    const cut = Math.min(Math.max(m.at, pos), text.length);
    if (cut > pos) els.editor.appendChild(document.createTextNode(text.slice(pos, cut)));
    const d = document.createElement('div');
    d.className = 'take-boundary';
    d.contentEditable = 'false';
    d.setAttribute('data-take-mark', '1');
    d.textContent = m.label;
    els.editor.appendChild(d);
    pos = cut;
  }
  if (pos < text.length) els.editor.appendChild(document.createTextNode(text.slice(pos)));
  syncDockActions();
}
function setTranscriptText(t) { transcript.text = t || ''; renderTranscript(); }
/* A manual edit changes the text, not the marks: take the marks' offsets from the DOM and rebuild the
   string from the DOM, so the timestamp stays where the user left it. */
function syncFromEditor() {
  if (!takeMarks.length) return;
  const r = editorRuns();
  try { window.__syncs = (window.__syncs || 0) + 1; window.__lastRuns = {text: r.text, marks: r.marks}; } catch (e) {}
  transcript.text = r.text;
  takeMarks = r.marks;
}
function noteEngineText() { engineText = transcript.text; }
function appendToEditor(text, segId) {
  const t = postProcess(text);
  if (!t) return;
  const cur = transcript.text;
  const start = cur ? cur.replace(/\s+$/, '').length + 1 : 0;
  transcript.text = cur ? cur.replace(/\s+$/, '') + ' ' + t : t;
  renderTranscript();
  if (segId != null) refineSpans.set(segId, { start, end: start + t.length });
  noteEngineText();
}
function applyRefined(segId, rawText) {
  const span = refineSpans.get(segId);
  if (!span) return;  // editor was cleared or the draft was never tracked
  const t = postProcess(rawText);
  const cur = transcript.text;
  transcript.text = cur.slice(0, span.start) + t + cur.slice(span.end);
  renderTranscript();
  const delta = t.length - (span.end - span.start);
  span.end += delta;
  for (const s of refineSpans.values()) {
    if (s.start > span.start) { s.start += delta; s.end += delta; }
  }
  const seg = sessionSegments.find(sg => sg.segId === segId);
  if (seg) seg.text = rawText;
}

function updateEngineInfo() {
  els.engineInfo.textContent =
    `Model: Moonshine v2 ${modelId} (English)\n` +
    `Pipeline: Silero VAD → ${els.denoiseToggle.checked ? (denoiseWarm ? 'GTCRN denoise → ' : 'GTCRN denoise (warming up) → ') : ''}Moonshine ASR, all WebAssembly, all local.\n` +
    (refineState && refineState.on ? 'Refine: ' + (refineState.status === 'ready' ? 'accurate model verifying finals' + (refinePending ? ' (' + refinePending + ' queued)' : '') : refineState.status === 'loading' ? 'accurate model downloading…' : (refineState.status || 'on')) + '\n' : '') +
    (VaniStore.persistent ? 'Stored: recordings & corrections in this browser only.' : 'Storage unavailable here: recordings & corrections last for this session only.');
}

/* This is guidance, not an unsupported benchmark claim. Browser hints are
   optional and coarse; they do not measure device performance. Never auto-
   select a model or override the person's saved choice. */
function deviceAdvice(nav = navigator) {
  const ram = nav.deviceMemory == null ? NaN : Number(nav.deviceMemory);
  const cores = nav.hardwareConcurrency == null ? NaN : Number(nav.hardwareConcurrency);
  if (Number.isFinite(ram) && ram > 0 && ram <= 4) {
    return 'Fast is the safer starting point here (' + ram + ' GB browser memory hint). Accurate needs about 141 MB plus engine files and may use more memory. Bench checks decode speed after loading.';
  }
  if (Number.isFinite(ram) && ram >= 8 && Number.isFinite(cores) && cores >= 4) {
    return 'Browser hints report ' + ram + ' GB and ' + cores + ' logical cores. Accurate may fit, but its ~141 MB model plus engine files and speed still need a device test.';
  }
  return 'Start with Fast (~43 MB model). Accurate needs a ~141 MB model plus engine files and may be slower; browser device hints are unavailable or inconclusive. Bench checks speed after loading.';
}
const advice = $('deviceAdvice');
if (advice) advice.textContent = deviceAdvice();

/* ---- model choice ---- */
document.querySelectorAll('.modelcard').forEach(c => c.addEventListener('click', () => {
  if (starting) return;
  modelId = c.dataset.model;
  try { localStorage.setItem('vani-model', modelId); }
  catch (e) { VaniDiag.warn('could not remember model choice (storage blocked)', e); }
  startEngine();
}));
els.modelPill.addEventListener('click', () => { openSettings(); });
els.switchModelBtn.addEventListener('click', () => {
  closeSettings();
  els.setup.classList.remove('hidden');
  els.editorWrap.classList.add('hidden');
  els.micDock.classList.add('hidden');
});

function setStarting(on) {
  starting = on;
  document.querySelectorAll('.modelcard').forEach(c => { c.disabled = on; });
  els.setup.setAttribute('aria-busy', String(on));
}
/* A decode that never returns must not leave the app dead.

   The engine decodes synchronously, so a decoder loop freezes whatever thread it runs on. When the
   engine runs in a worker (engine-worker.js) the page stays alive and the worker can be killed on a
   deadline; when it runs inline there is nothing to kill and this path is not armed, so the inline
   build degrades honestly rather than pretending to recover.

   Measured 2026-12-13: clip 1539 (8.46 s) hung the whole-clip decoder for minutes on a 0.46 s tail.
   That trigger is fixed by merging short tails, but the class is not, which is why the app needs a
   bound of its own rather than trusting the input shapes.

   The deadline scales with the audio because the decode does: the file path runs at about 12x
   realtime, so twice realtime plus a fixed margin leaves a legitimately long file alone and still
   catches a hang. ?decodedeadline=<ms> overrides it, for the gate only. */
let DECODE_DEADLINE_OVERRIDE = (() => {
  try { const v = Number(new URLSearchParams(location.search).get('decodedeadline')); return Number.isFinite(v) && v > 0 ? v : 0; } catch (e) { return 0; }
})();
let decodeWatch = null;
function clearDecodeWatch() { if (decodeWatch) { clearTimeout(decodeWatch); decodeWatch = null; } }
function decodeDeadlineMs(audioSeconds) {
  if (DECODE_DEADLINE_OVERRIDE) return DECODE_DEADLINE_OVERRIDE;
  return Math.max(20000, Math.round((audioSeconds || 0) * 1000 * 2 + 15000));
}
/* Armed only when the engine can actually be terminated. */
function armDecodeWatch(what, audioSeconds) {
  clearDecodeWatch();
  if (!worker || typeof worker.terminate !== 'function') return;
  const ms = decodeDeadlineMs(audioSeconds);
  decodeWatch = setTimeout(() => { decodeWatch = null; recoverEngine(what + ' did not finish', ms); }, ms);
}
/* The live path has no single reply to wait for: a take produces partials and finals while the
   person speaks, and a hang shows up as silence from the engine rather than as a missing answer.
   So the live deadline is re-armed on every message the engine does produce, and expires only when
   the engine has said nothing at all for LIVE_STALL_MS while a take is open. */
const LIVE_STALL_MS = DECODE_DEADLINE_OVERRIDE || 15000;   // the override is for the gate
function armLiveStallWatch() {
  clearDecodeWatch();
  if (!capturing) return;
  if (!worker || typeof worker.terminate !== 'function') return;   // inline: nothing to terminate
  decodeWatch = setTimeout(() => { decodeWatch = null; recoverEngine('The engine stopped responding during that take', LIVE_STALL_MS); }, LIVE_STALL_MS);
}
function recoverEngine(reason, ms) {
  clearDecodeWatch();
  capturing = false;
  if (worker && typeof worker.terminate === 'function') { try { worker.terminate(); } catch (e) { /* already gone */ } }
  worker = null;
  engineReady = false;
  /* The model bytes were transferred to the worker that just died, so the cached object holds
     detached buffers. Drop the model part of the cache and let ensureAssets fetch it again (the
     browser's HTTP cache serves it) - a restart that posts detached bytes fails at init, which
     would look like the retry itself being broken. */
  workerAssets = null;
  shellAssets = null;   // the wasm bytes were transferred too, so the shell cache is detached as well
  VaniDiag.warn('engine recovered: ' + reason, null, { userVisible: true });
  const took = ms ? (ms < 1000 ? ms + ' ms' : Math.round(ms / 1000) + ' s') : '';
  showStartFailure(reason + (took ? ' (no answer in ' + took + ')' : '') + '.');
}
self.__VANI_APP_TEST = {recoverEngine, armDecodeWatch, clearDecodeWatch, setDeadline: (ms) => { DECODE_DEADLINE_OVERRIDE = ms; }, state: () => ({engineReady, hasWorker: !!worker, canTerminate: !!(worker && typeof worker.terminate === 'function')})};

function showStartFailure(message) {
  setStarting(false);
  engineReady = false;
  els.setup.classList.remove('hidden');
  els.dlProgress.classList.remove('hidden');
  els.dlFill.classList.remove('counting');
  els.dlFill.style.width = '0%';
  els.dlText.textContent = 'Engine failed to start: ' + message +
    ' Tap Fast or Accurate again to retry.';
}
async function startEngine() {
  if (!modelId || starting) return;
  const requestedModel = modelId;
  clearTimeout(readyHideTimer);
  setStarting(true);
  engineReady = false;
  els.setup.classList.remove('hidden');
  els.dlProgress.classList.remove('hidden');
  els.dlFill.style.width = '0%';
  els.dlText.textContent = 'Preparing engine…';
  try {
    const assets = await ensureAssets(requestedModel);
    ensureWorker().postMessage(
      { type: 'init', modelId: requestedModel, denoise: els.denoiseToggle.checked, assets },
      Object.values(assets),
    );
  } catch (e) {
    showStartFailure((e && e.message) || e);
  }
}

/* ---- mic capture ---- */
let audioCtx = null, mediaStream = null, workletNode = null, downsample = null;

function showMicPanel(errName) {
  const p = $('micPanel'); if (!p) return;
  p.classList.remove('hidden');
  const help = $('micHelp');
  if (errName === 'NotAllowedError' || errName === 'SecurityError') {
    help.textContent = 'Chrome blocked the mic for this site. Tap the lock/tune icon left of the address bar, open Permissions, set Microphone to Allow, then tap Enable microphone.';
  } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
    help.textContent = 'No microphone was found on this device.';
  } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
    help.textContent = 'The mic is busy - close other apps that might be using it (calls, camera, voice recorder), then tap Enable microphone.';
  } else {
    help.textContent = 'The microphone did not start (' + (errName || 'unknown error') + '). Tap Enable microphone to try again.';
  }
}
function hideMicPanel() { const p = $('micPanel'); if (p) p.classList.add('hidden'); }

/* The provisional line, in two tones (2026-12-17). A caption's contract is "this is what I heard so
   far", not "this is what was said", so the part two decodes agreed on reads in the normal style and
   the part only the latest decode produced reads lighter, with an ellipsis, because it is still
   arriving. Nothing here can tell a right word from a wrong one - a self-confirmation scheme cannot
   detect a systematic error - so the element signals SETTLEMENT, not correctness, and the final
   remains the record. */
function renderPartial(m) {
  const text = String(m.text || '');
  /* HELD 2026-12-18 (main): the two-tone provisional line is a new visual behaviour, not a repair, and it
     ships as a patch for the owner to see on his phone rather than inside this deploy. Single tone here,
     which is the shipped behaviour. */
  els.partial.textContent = text; return;
  const words = text.split(/\s+/).filter(Boolean);
  const confirmed = Number.isFinite(m.confirmed_words) ? Math.max(0, Math.min(words.length, m.confirmed_words)) : words.length;
  if (!m.provisional || confirmed >= words.length) { els.partial.textContent = text; return; }
  const head = words.slice(0, confirmed).join(' ');
  const tail = words.slice(confirmed).join(' ');
  els.partial.textContent = '';
  const h = document.createElement('span');
  h.className = 'settled';
  h.textContent = head ? head + ' ' : '';
  const t = document.createElement('span');
  t.className = 'settling';
  t.textContent = tail;
  els.partial.append(h, t);
}

function setTakeState(on) {
  const hint = document.querySelector('.mic-hint');
  if (!hint) return;
  hint.textContent = on ? 'recording · release to save, slide away to cancel' : 'hold to talk';
  hint.classList.toggle('recording', !!on);
}
/* A tap on "Hold to talk" is the gesture people actually make, and it used to leave an empty
   editor with no message. Measured 2026-12-16 by driving the live page: a click (no hold) produced
   nothing at all, so the page said neither "I heard you" nor "I did not". */
/* Ingest normalisation. Measured 2026-12-17: with the browser's voice processing off, quiet takes score
   worse on the whole corpus (32.7% vs 18.5% word errors); scaled so each clip's speech RMS equals the loud
   eight's median (0.0667, -23.5 dBFS) the same quiet clips come back to 23.4%, and at that level the
   platform's processing makes no difference either way (24.2% with it off). So the level is the thing that
   matters, and the product should set it itself rather than let the platform level, gate and reshape.

   HOW FAR TO LIFT IS DECIDED BY THE TAKE, NOT BY A CAP. A fixed ceiling cannot tell 1531 - clean content
   that is merely quiet, needing +42 dB - from a take that is quiet AND noisy, where the same lift raises the
   hiss to a wall. So the gain is bounded by the noise floor: the quietest tenth of the windows so far is the
   floor, and the lift stops when that floor would reach NORM_FLOOR_BOUND. Each take therefore reports which
   condition stopped it - 'target' (it reached 0.0667 RMS) or 'noise-floor' (lifting further would have made
   the floor audible) - and the floor and allowed gain beside it. */
const NORM_TARGET_RMS = 0.0667;
/* The bound is a parameter, not a constant, because it is a choice and it is being measured: ?floorbound=-40
   sets it in dBFS. The default is -50.5, which is where the first pass ran. */
const NORM_FLOOR_BOUND_DB = (() => {
  const m = /[?&]floorbound=(-?\d+(?:\.\d+)?)/.exec(location.search);
  return m ? parseFloat(m[1]) : -50.5;
})();
const NORM_FLOOR_BOUND = Math.pow(10, NORM_FLOOR_BOUND_DB / 20);
const NORM_SANITY_DB = 60, NORM_SANITY_GAIN = Math.pow(10, NORM_SANITY_DB / 20);
let normGain = 1, normN = 0, normSpeech = 0, normAcc = 0, normWins = [];
function resetIngestNorm() {
  normGain = 1; normN = 0; normSpeech = 0; normAcc = 0; normWins = [];
  window.__vaniNorm = { gain_db: 0, target_rms: NORM_TARGET_RMS, floor_bound: NORM_FLOOR_BOUND, stopped: 'none' };
}
function applyIngestNorm(buf) {
  let acc = 0, speech = 0;
  for (let i = 0; i < buf.length; i++) {
    const v = buf[i];
    acc += v * v; normN++;
    if (v > 0.002 || v < -0.002) { speech++; normSpeech++; normAcc += v * v; }
  }
  if (normN >= 2400) {   // 150 ms at 16 kHz: enough to size a gain, short enough to settle inside a take
    const rmsAll = Math.sqrt(acc / normN);
    const rmsSpeech = Math.sqrt(normAcc / Math.max(1, normSpeech));
    normN = 0; normAcc = 0; normSpeech = 0;
    if (rmsAll > 1e-5) {   // below -100 dBFS is digital silence and says nothing about the floor
      normWins.push(rmsAll);
      if (normWins.length > 64) normWins.shift();
    }
    const sorted = normWins.slice().sort((a, b) => a - b);
    const floor = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.1))];
    if (rmsSpeech > 0.0002) {
      const want = NORM_TARGET_RMS / rmsSpeech;
      const allowed = floor > 0 ? NORM_FLOOR_BOUND / floor : NORM_SANITY_GAIN;
      let g = Math.min(want, allowed, NORM_SANITY_GAIN);
      let stopped = want > allowed ? 'noise-floor' : 'target';
      if (want > NORM_SANITY_GAIN && allowed >= NORM_SANITY_GAIN) stopped = 'sanity';
      normGain = 0.5 * normGain + 0.5 * g;   // smoothed, so one loud syllable cannot swing the take
      window.__vaniNorm = {
        gain_db: Math.round(200 * Math.log10(normGain)) / 10,
        target_rms: NORM_TARGET_RMS, floor_bound: NORM_FLOOR_BOUND, floor_bound_db: NORM_FLOOR_BOUND_DB,
        floor_db: floor > 0 ? Math.round(200 * Math.log10(floor)) / 10 : null,
        allowed_db: Math.round(200 * Math.log10(allowed)) / 10,
        stopped: stopped,
      };
    }
  }
  if (normGain !== 1) {
    for (let i = 0; i < buf.length; i++) { const v = buf[i] * normGain; buf[i] = v > 1 ? 1 : v < -1 ? -1 : v; }
  }
}

/* ---- RETRY ON TRUNCATION (2026-12-18) ----
   THE MEASUREMENT THIS IMPLEMENTS (docs/STATE.md, the two sections above this date): on twelve
   band-limited clips the shipped path scores 73 errors of 266 words (27.4%) and the same audio with the
   ingest normaliser above scores 42 of 266 (15.8%) - but five of the twelve get WORSE with it on
   (1548 0->1, 1549 1->2, 1526 2->5, 1550 3->5, 1596 5->6), so it cannot simply be the default.
   Words per second of audio separates the failure from the pass: 1573, whose decode lost 23 of 31
   words, sits at 0.66 words/s; the next lowest baseline in the corpus is 1.01 and every other clip is
   1.20 or above. So: run as shipped, and only when the transcript is too sparse for its own audio, run
   THE SAME AUDIO through the same engine once more with the normaliser and keep the second transcript.
   A clip that transcribed fully never pays the second decode and cannot be made worse.

   WHAT THIS CANNOT CATCH, stated here so the limit travels with the code: a take that emitted the right
   NUMBER of words and got them wrong is garbling, not truncation, and no word-rate floor sees it -
   corpus clip 1620 emitted 38 words for a 35-word reference and got 17 wrong, and it is out of reach.
   Nor does it see moderate loss on fast speech: the corpus's reference rates span 1.01 to 2.55 words/s,
   so a fast talker who lost half their words lands near 1.2 and never fires. What this catches is
   SEVERE LOSS ON SLOW SPEECH. The floor is a decision from that table, not a tuning knob. */
/* Words per second of DETECTED SPEECH. The eight-clip table: 1573 0.92 (the take that lost 24 of 31
   words), then 1528 1.64, 1593 1.83, 1549 2.14, 1633 2.28, 1526 2.32, 1548 3.00, 1596 3.51. A floor at
   1.2 fires on the failing clip and on none of the others, and unlike the old audio-duration floor it
   cannot be tripped by silence: 1549 with 12 s appended reads 2.14 either way. */
const RETRY_FLOOR_WPS = 1.2;
/* COVERAGE TRIGGER (2026-12-18, main's decision). The rate gate divides words by DETECTED speech, so a decode
   that stops while the VAD keeps detecting reads as a normal rate - clip 1629 at 1.23 words/s against a 1.2
   floor. Coverage is the whole-set property instead: the share of the VAD's detected speech the decoded
   segments span, wherever the loss falls. Measured on the existing 25 clips, one take per clip per session:
   clean takes cover 0.506 or more, truncated ones 0.307 or less (1573 0.019, 1531 0.059, 1551 0.142, 1578
   0.153, 1629 0.307). THE FLOOR IS THE MIDPOINT OF THAT BAND, AND THE BAND IS 25 TAKES WIDE: the uncertainty
   is the corpus, not the method. */
const COVERAGE_FLOOR = 0.41;
/* Session identity (2026-12-18): every flag carries the session it was measured in, so a rate can always be
   reported with its distinct-session count. The rig sets ?session= per browser process. */
const SESSION_TAG = (() => { try { return new URLSearchParams(location.search).get('session') || 'local'; } catch (e) { return 'local'; } })();
function coverageOf(det) {
  try {
    const spans = (det && det.seg_spans) || [], runs = (det && det.vad_runs) || [];
    if (!spans.length || !runs.length) return null;
    const seg = spans.reduce((a, [x, y]) => a + Math.max(0, y - x), 0);
    const vad = runs.reduce((a, [x, y]) => a + Math.max(0, y - x), 0);
    return vad > 0 ? seg / vad : null;
  } catch (e) { return null; }
}
/* The normaliser's own switch, read at module level so the retry can see it: `ingestNorm` below is
   declared inside startCapture and a retry that read it from outside threw a ReferenceError that left
   the take unsaved (found 2026-12-18 by the first retry run: __VANI_RETRY showed fired:false with
   words/s 0.64 against a floor of 0.85, which is the gate saying it never got to the gate). */
const INGEST_NORM_ON = /[?&]ingestnorm=1/.test(location.search);
/* ?retry=0 turns the retry off. It exists so the retry's own effect can be measured against the same
   build with it absent - and so a measurement of the FIRST pass is not contaminated by a second one
   appending to the same diagnostic traces. */
const RETRY_ON = !/[?&]retry=0/.test(location.search);
const wordsOf = (s) => (s || '').trim().split(/\s+/).filter(Boolean).length;
/* The normaliser applied to a whole buffer the way the live take applies it: sized on 150 ms windows,
   which is the window applyIngestNorm uses, then the state is put back so a measurement of the take's
   own gain is not disturbed by this copy of it. */
function normaliseForRetry(audio) {
  const saved = { gain: normGain, n: normN, speech: normSpeech, acc: normAcc, wins: normWins.slice() };
  resetIngestNorm();
  const out = new Float32Array(audio.length);
  const step = 2400;
  for (let i = 0; i < audio.length; i += step) {
    const part = audio.slice(i, Math.min(audio.length, i + step));
    applyIngestNorm(part);
    out.set(part, i);
  }
  const info = window.__vaniNorm || {};
  normGain = saved.gain; normN = saved.n; normSpeech = saved.speech; normAcc = saved.acc; normWins = saved.wins;
  return { audio: out, gainDb: info.gain_db || 0, stopped: info.stopped || 'none' };
}
let retrySeq = 0, retryWait = null;
/* THE CAP (main's precondition, 2026-12-18): a take is retried AT MOST ONCE, and a retry that has not
   answered within 45 s is abandoned. The design already fires once by construction - finishTake decides
   once per take and then goes to onCaptureDone - but "by construction" is the kind of guarantee that
   stops holding when the code is re-entered, so it is counted here as well. A gate that can retry without
   a bound is a latency bug waiting for an unusual clip. */
const RETRY_MAX_PER_TAKE = 1;
let retriesThisTake = 0;
/* Ask the engine for a second pass over this audio. It resolves with the text, or with '' plus the
   reason - a retry that returns nothing must leave the first transcript alone, never empty it. */
function requestRetry(audio, ms) {
  return new Promise((resolve) => {
    const id = ++retrySeq;
    let settled = false;
    const finish = (text, err) => {
      if (settled) return;
      settled = true;
      if (retryWait && retryWait.id === id) retryWait = null;
      clearTimeout(timer);
      resolve({ text: text || '', err: err || null });
    };
    const timer = setTimeout(() => finish('', 'timeout'), ms);
    retryWait = { id, finish };
    try { worker.postMessage({ type: 'retry-normalise', id, buffer: audio.buffer }, [audio.buffer]); }
    catch (e) { finish('', String((e && e.message) || e)); }
  });
}
/* The take is over: decide whether its transcript is too sparse for its own audio, and if it is, take
   the second pass before the recording is saved. The recording keeps the ORIGINAL audio either way. */
async function finishTake(buffer, timing, speechSeconds, det) {
  const samples = new Float32Array(buffer);
  const dur = samples.length / 16000;
  const takeText = sessionSegments.map(s => s.text).join(' ').trim();
  const words = wordsOf(takeText);
  /* THE DENOMINATOR IS DETECTED SPEECH, NOT CLIP LENGTH (2026-12-18). Dividing by clip duration made a
     PERFECT 21-of-21 transcript read 0.81 words/s and trip a 0.85 floor once 12 s of silence was
     appended - a false positive on anyone who pauses before speaking or records a note with a gap in it.
     The worker now reports the speech the VAD found, so the silence is no longer in the divisor. */
  const speechS = Number(speechSeconds) > 0 ? Number(speechSeconds) : dur;
  const wps = speechS > 0 ? words / speechS : 0;
  const info = { fired: false, words, dur: Math.round(dur * 100) / 100, speech_s: Math.round(speechS * 100) / 100,
                 wps: Math.round(wps * 100) / 100, wps_audio: Math.round((words / Math.max(dur, 0.001)) * 100) / 100,
                 floor: RETRY_FLOOR_WPS, before: takeText, after: null, done: false };
  window.__VANI_RETRY = info;
  /* The engine's own cost for this take, for measurement: the live path's decode milliseconds against the
     audio it decoded, plus the speech the VAD found. Reported so a decode-cost figure can be quoted per
     second of audio rather than as a wall-clock impression. */
  window.__VANI_TIMING = { timing: timing || null, speech_s: speechS, audio_s: Math.round(dur * 100) / 100 };
  /* A take with no words at all is not this path's case: silence and a decode that produced nothing are
     indistinguishable from here, and the no-transcript path already owns that message. */
  const coverage = coverageOf(det);
  info.coverage = coverage === null ? null : Math.round(coverage * 1000) / 1000;
  info.coverage_floor = COVERAGE_FLOOR;
  /* Two triggers, either of which asks for the second pass: the rate gate (severe loss on slow speech) and the
     coverage gate (a decode that spanned too little of the speech, wherever the loss fell). Which one fired
     travels with the take, so fired-and-fixed can be told from fired-and-same-place. */
  const rateFired = wps < RETRY_FLOOR_WPS;
  const coverFired = coverage !== null && coverage < COVERAGE_FLOOR;
  info.trigger = rateFired ? (coverFired ? 'both' : 'rate') : (coverFired ? 'coverage' : null);
  if (!RETRY_ON || INGEST_NORM_ON || words < 1 || (!rateFired && !coverFired)) { info.done = true; return onCaptureDone(buffer, timing); }
  if (retriesThisTake >= RETRY_MAX_PER_TAKE) { info.done = true; info.capped = true; info.outcome = 'capped'; return onCaptureDone(buffer, timing); }
  retriesThisTake++;
  info.fired = true;
  toast('That recording came back short — trying it once more at a higher level.');
  armDecodeWatch('Finishing that recording', dur);
  const norm = normaliseForRetry(samples);
  info.gain_db = norm.gainDb; info.stopped = norm.stopped;
  const t0 = performance.now();
  const r = await requestRetry(norm.audio, 45000);
  info.ms = Math.round(performance.now() - t0);
  info.error = r.err;
  clearDecodeWatch();
  const after = (r.text || '').trim();
  info.after = after;
  if (after) {
    const prefix = transcript.text.slice(0, Math.min(transcript.text.length, captureTextBefore.length)).replace(/\s+$/, '');
    const t = postProcess(after);
    transcript.text = prefix ? prefix + ' ' + t : t;
    renderTranscript();
    sessionSegments.length = 0;
    sessionSegments.push({ text: after, t: Math.round(dur * 100) / 100, segId: 'retry' });
    info.after_words = wordsOf(after);
    /* FIRES AND FIXES, or FIRES AND LANDS IN THE SAME PLACE. A retry no better than the first pass has found
       something a retry cannot cure, which is a finding about the failure mode rather than a flaky take. */
    info.outcome = info.after_words > words ? 'fixed' : (info.after_words === words ? 'same_words' : 'worse_words');
    VaniDiag.warn('take retried at a higher level', { before_words: words, after_words: info.after_words, wps: info.wps, gain_db: info.gain_db });
  } else {
    VaniDiag.warn('retry produced nothing; kept the first transcript', { words, wps: info.wps, err: r.err });
  }
  info.done = true;
  return onCaptureDone(buffer, timing);
}

let captureStartedAt = 0, captureTextBefore = '';
async function startCapture() {
  if (!engineReady || capturing) return;
  captureStartedAt = Date.now();
  retriesThisTake = 0;
  captureTextBefore = transcriptText();
  /* HELD 2026-12-18 (main): per-take timestamp boundaries in the transcript view are a new visual
     behaviour and ship as a patch, not in this deploy. takeMarks stays empty, so renderTranscript takes
     its plain path and Copy/Share carry the prose only. */
  if (false && captureTextBefore.trim()) {
    takeMarks.push({ at: captureTextBefore.replace(/\s+$/, '').length, label: takeMarkLabel(new Date()) });
    renderTranscript();
  }
  latency._tapAt = performance.now();
  latency._firstPartialSeen = false;
  latency._firstFinalSeen = false;
  if (worker) worker.postMessage({ type: 'live-intent' }); // hold the denoiser warm-up during audio setup
  // getUserMedia must be reached directly from the press gesture - no awaits first.
  // Plain audio:true first: some Androids reject channelCount/noise-suppression picks.
  /* ?micraw=1 asks for the microphone with the browser's voice processing OFF. The default call below is
     `{audio: true}`, and the WebRTC defaults for that are echoCancellation, noiseSuppression and
     autoGainControl all ON - so the live path feeds the ASR audio that has been levelled, gated and
     spectrally reshaped, while the file path decodes the file untouched. Measured 2026-12-17: halving a
     clip's amplitude changed the captured level by 1.5 dB instead of 6 (AGC), the captured segment sat at
     full scale with samples clipped, and its correlation with the source was 0.35. Flagged rather than
     shipped so the same build measures both. */
  /* ?ingestnorm=1 asks for the processing OFF and does the levelling here instead, which is the product
     shape the measurement points to: raw signal, one gain, no gate and no spectral reshaping. */
  const ingestNorm = /[?&]ingestnorm=1/.test(location.search);
  if (ingestNorm) resetIngestNorm();
  /* ?keepproc=1 keeps the browser's voice processing and applies the ingest gain on top of it, which
     separates "the level matters" from "the platform's reshaping hurts": the 1605/1595 regressions happen at
     identical segment boundaries, so the substitution of raw-for-processed audio is the remaining suspect. */
  const keepProc = /[?&]keepproc=1/.test(location.search);
  const micRaw = /[?&]micraw=1/.test(location.search) || (ingestNorm && !keepProc);
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: micRaw
      ? { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      : true });
  } catch (e1) {
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true, noiseSuppression: false, autoGainControl: true },
      });
    } catch (e2) {
      showMicPanel((e2 && e2.name) || (e1 && e1.name));
      return;
    }
  }
  hideMicPanel();
  capturing = true;
  setTakeState(true);
  sessionSegments = [];
  els.micBtn.classList.add('active');
  /* ?ctxrate=16000 asks the PLATFORM for the model's native rate instead of receiving the device
     rate and decimating by picking every ratio-th sample. Measured 2026-12-17: the pick folds content
     into the speech band (a 12 kHz tone with no energy below 4 kHz arrives carrying 19% of its energy
     in the 1-4 kHz band) and its phase depends on the chunk boundary. A platform resample removes
     both by construction if Chrome honours the rate. Knob until measured; absent = shipped behaviour. */
  const ctxRateReq = (() => { try { const v = Number(new URLSearchParams(location.search).get('ctxrate')); return Number.isFinite(v) && v >= 8000 ? v : 0; } catch (e) { return 0; } })();
  audioCtx = ctxRateReq ? new (window.AudioContext || window.webkitAudioContext)({ sampleRate: ctxRateReq })
                        : new (window.AudioContext || window.webkitAudioContext)();
  const srcRate = audioCtx.sampleRate;
  /* Exposed for measurement: the capture rate decides the downsample ratio, and a device that
     negotiates 48 kHz instead of 44.1 kHz changes both the chunk length and its content. */
  try { self.__VANI_SRC_RATE = srcRate; } catch (e) {}
  const src = audioCtx.createMediaStreamSource(mediaStream);
  const ratio = srcRate / 16000;
  /* Measurement (2026-12-17): keep the RAW device-rate chunks and the decimated stream side by side,
     so the aliasing introduced by nearest-neighbour decimation can be measured against the audio it
     was made from. Bounded so it cannot grow without limit. */
  self.__VANI_RAW = self.__VANI_RAW || [];
  self.__VANI_DEC = self.__VANI_DEC || [];
  /* ?resample=sinc replaces the nearest-neighbour pick with a windowed-sinc resample that carries a
     fractional read position across chunks. Measured 2026-12-17: the pick folds content into the
     speech band (a 12 kHz tone arrives with 19% of its energy at 1-4 kHz) and its phase depends on
     the chunk boundary; a filtered resample removes both by construction. Knob until measured. */
  /* NOT THE DEFAULT YET (2026-12-17, reverted the same hour it was flipped). The resampler removes a
     real defect - the pick folds a 12 kHz tone to 4 kHz at full amplitude (decimated RMS 0.232137
     against a raw 0.232135) and the resampler removes it (0.000201, about -61 dB) - but its effect on
     the caption is not better and may be worse: 1548 published 3 of 6 takes with the resampler across
     two batches against 3 of 4 with the pick, while 1510 published 3 of 3. Six takes cannot settle it,
     and the fold only bites audio this corpus cannot produce, so the shipped default stays the path
     that is measured better on the material there is. ?resample=sinc opts in. */
  const RESAMPLE_SINC = (() => { try { return new URLSearchParams(location.search).get('resample') === 'sinc'; } catch (e) { return false; } })();
  /* ?resample=sincfix: the same resampler, but its output is forced to the PICK's per-chunk length so the
     chunk length is identical to shipped behaviour. Main's hypothesis (2026-12-17): chunk0 came back 738
     samples against the pick's 743, and if the consumer is sensitive to chunk boundaries then a changed
     length shifts every later boundary, which would make the publishing difference a chunking artefact
     rather than a quality difference. A FIFO emits exactly floor(chunk.length/ratio) samples per chunk and
     zero-pads only if the resampler has not produced that many yet (it lags by its lookahead, about 5
     samples on the first chunk). Content is resampled; length is the pick's. */
  const RESAMPLE_SINCFIX = (() => { try { return new URLSearchParams(location.search).get('resample') === 'sincfix'; } catch (e) { return false; } })();
  /* ?sincH=<taps per side> lengthens the kernel. The kernel is the whole story: at 44.1 kHz a 32-tap
     Hann-windowed sinc (H=16) cannot make an 8 kHz transition, so its roll-off starts near 2 kHz and
     reaches -6 dB at 4 kHz, which is the band "thousands of" loses its consonants in. Measured on the
     ported kernel, H=64 at the same 8 kHz cutoff is flat to 3.5 kHz within 0.14 dB and still rejects by
     5 kHz. Default stays 16 until takes say otherwise. */
  const SINC_H = (() => { try { const v = Number(new URLSearchParams(location.search).get('sincH')); return Number.isFinite(v) && v >= 4 && v <= 512 ? v : 16; } catch (e) { return 16; } })();
  let rbuf = new Float32Array(0), rpos = 0;
  function sincPush(chunk, ratio) {
    const nb = new Float32Array(rbuf.length + chunk.length);
    nb.set(rbuf); nb.set(chunk, rbuf.length); rbuf = nb;
    const H = SINC_H, cut = 0.5 / ratio, out = [];
    while (rpos + H < rbuf.length) {
      const i0 = Math.floor(rpos), frac = rpos - i0;
      let acc = 0, wsum = 0;
      /* The tap set cannot be mirror-symmetric about a fractional centre: for frac=0.1 the taps sit at
         ... 14.9, 15.9 and -15.1, so the mirror of -15.1 is +15.1, which is not a tap. Measured
         2026-12-17: the worst mirror error is 0.1813 at frac 0.1 and 0.9 for H=16 AND H=64, and
         widening the window to H+1 does not change it, because the asymmetry is one tap of the sinc
         at the support edge and its weight is set by the sinc, not by the window. So a per-tap mirror
         check can never pass except at frac 0 and 0.5, and the right test for a fractional-delay
         kernel is the phase of its own response: linear, with slope equal to the fractional delay. */
      for (let k = -H + 1; k <= H; k++) {
        const idx = i0 + k;
        if (idx < 0 || idx >= rbuf.length) continue;
        const t = k - frac;
        const x = t * cut;
        const sinc = x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);
        const win = 0.5 + 0.5 * Math.cos(Math.PI * t / H);
        const h = sinc * win * cut;
        acc += rbuf[idx] * h; wsum += h;
      }
      out.push(wsum ? acc / wsum : 0);
      rpos += ratio;
    }
    const drop = Math.max(0, Math.floor(rpos) - H);
    if (drop > 0) { rbuf = rbuf.slice(drop); rpos -= drop; }
    return new Float32Array(out);
  }
  let sFifo = new Float32Array(0);
  function sincFixed(chunk, ratio) {
    const o = sincPush(chunk, ratio);
    const nb = new Float32Array(sFifo.length + o.length);
    nb.set(sFifo); nb.set(o, sFifo.length); sFifo = nb;
    const want = Math.floor(chunk.length / ratio);
    const take = Math.min(want, sFifo.length);
    const out2 = new Float32Array(want);
    out2.set(sFifo.subarray(0, take));
    sFifo = sFifo.slice(take);
    if (want > take) self.__VANI_PAD = (self.__VANI_PAD || 0) + (want - take);
    return out2;
  }
  /* ?skipms=<n> drops the first n milliseconds of the captured stream, which is the only lever that shifts the
     capture phase: pressing later does not move it (measured 2026-12-18 - delays of 0, 20, 40 and 60 ms before
     the press gave four bit-identical captures, because the fake device starts at capture start). With this,
     a phase sweep is one parameter instead of an impossible one. Measurement only; absent means no skip. */
  const SKIP_MS = (() => {
    try {
      /* A window variable wins over the query parameter so one page can sweep the phase: a reload would
         reload the model, and the model load is what makes a take cost twenty seconds. */
      const w = Number(window.__VANI_SKIP_MS);
      if (Number.isFinite(w) && w >= 0 && w <= 500) return w;
      const v = Number(new URLSearchParams(location.search).get('skipms'));
      return Number.isFinite(v) && v >= 0 && v <= 500 ? v : 0;
    } catch (e) { return 0; }
  })();
  /* ?align=1 - ONSET ALIGNMENT AT THE CAPTURE LAYER.
     The measurement (2026-12-18) is that the transcript is decided by which 441-sample capture block
     the speech onset falls in: four lead values (14.2, 15.2, 16.2, 17.2 quanta) gave four different
     transcripts, one to one, while the worklet's first-block length moved freely (720/704/688/672/656)
     with no effect on the text. 441 samples is 10 ms at 44.1 kHz, the capture block, so the quantum is
     the grid the stream is cut on, and the onset's position on it is what the decoder sees.
     This holds the stream head until the onset is visible, then drops the partial quantum so the onset
     always sits on the grid: the same audio then reaches the decoder at the same offset whatever the
     capture phase was. Cost: ALIGN_MS of head buffering before the first chunk reaches the engine.
     Measurement lever, like ?skipms; absent means the shipped path is untouched. */
  const ALIGN = (() => { try { const v = new URLSearchParams(location.search).get('align'); return v === '1' ? 1 : v === '2' ? 2 : 0; } catch (e) { return 0; } })();
  /* align=2 is the stronger form: the measurement above shows the transcript moves with how much
     leading silence reaches the decoder, not with where the onset sits on the grid (align=1 dropped the
     partial quantum and the two fixtures still split). So align=2 removes the leading silence entirely
     and inserts a fixed ALIGN_PAD of it, giving every utterance the same head. */
  /* The pad length is a swept parameter, not a constant: ?padms=<n> sets the silence inserted before the
     onset, rounded to the capture block grid (441 samples = 10 ms at 44.1 kHz). The question it answers is
     whether a hallucinated prefix at the head of a take ("HP", "So you can", "1860") survives a given pad. */
  const ALIGN_PAD = (() => {
    let ms = 40;
    try { const v = Number(new URLSearchParams(location.search).get('padms')); if (Number.isFinite(v) && v >= 0 && v <= 2000) ms = v; } catch (e) {}
    return Math.round(ms / 10) * 441;
  })();
  const ALIGN_Q = 441;              // one capture block, 10 ms at 44.1 kHz
  const ALIGN_MS = 400;             // enough head to contain the onset on every clip measured
  const ALIGN_TH = 1e-5;            // the threshold the leading-silence measurement used
  let aBuf = [], aLen = 0, aDone = !ALIGN;
  const alignHead = () => {
    const all = new Float32Array(aLen);
    let o = 0;
    for (const c of aBuf) { all.set(c, o); o += c.length; }
    let i0 = 0;
    while (i0 < all.length && Math.abs(all[i0]) < ALIGN_TH) i0++;
    self.__VANI_ALIGN = { mode: ALIGN, onset: i0, head: all.length, q: ALIGN_Q, pad: ALIGN_PAD, done: 1 };
    aBuf = []; aLen = 0; aDone = true;
    if (ALIGN === 2) {
      if (i0 >= all.length) return all;              // no onset found in the head: leave it alone
      const out = new Float32Array(ALIGN_PAD + all.length - i0);
      out.set(all.subarray(i0), ALIGN_PAD);
      return out;
    }
    const rem = i0 % ALIGN_Q;
    self.__VANI_ALIGN.rem = rem;
    return all.subarray(rem);
  };
  /* HEAD NORMALISATION (2026-12-18). The measured mechanism: a clip whose first words sit ~50 dB below a
     loud clip's opening, behind 134 ms of exact digital zeros, gets a plausible clause invented in front of
     its real first words. Two levers, both on the capture side and both off by default:
       ?trimzeros=1        drop the leading run of exact zeros before anything else sees the audio
       ?headgain=<dBFS>    measure the peak of the first HEADMS and apply one constant gain so that peak sits
                           at <dBFS>; the gain is clamped so the take cannot clip
     Measurement levers, like ?skipms and ?align: absent means the shipped path is untouched. */
  const TRIM_ZEROS = (() => { try { return new URLSearchParams(location.search).get('trimzeros') === '1'; } catch (e) { return false; } })();
  /* ?trimlead=1 trims the exact zeros AND the quiet run before the speech actually starts: the measured
     mechanism is that a quiet opening gets a clause invented in front of it, and dead air - zeros or a
     near-floor run - is the part that can be removed without touching the words. No gain: the shipped
     per-utterance gain estimator does the levelling, and a second gain computed from the head clips the loud
     part of a clip whose level rises 50 dB (measured 2026-12-18). */
  const TRIM_LEAD = (() => { try { return new URLSearchParams(location.search).get('trimlead') === '1'; } catch (e) { return false; } })();
  /* ?trimstart=1 drops dead air until the first window that PERSISTS. Measured 2026-12-18: trimming exact
     zeros alone stops at an isolated click and leaves 35 ms of zeros behind it, which is why that arm was
     necessary and not sufficient. This one requires the candidate 10 ms window to be followed by 30 ms of
     continued energy, so a click cannot pass for speech. The threshold is absolute (-80 dBFS), well below the
     quiet opening words at about -65 dBFS, so it cannot cut into them the way a peak-relative trim did. */
  const TRIM_START = (() => { try { return new URLSearchParams(location.search).get('trimstart') === '1'; } catch (e) { return false; } })();
  const HEAD_DB = (() => { try { const v = Number(new URLSearchParams(location.search).get('headgain')); return Number.isFinite(v) && v < 0 && v >= -40 ? v : null; } catch (e) { return null; } })();
  const HEAD_MS = 400;
  let hBuf = [], hLen = 0, hDone = !(TRIM_ZEROS || TRIM_LEAD || TRIM_START || HEAD_DB !== null), hGain = 1;
  const flushHead = () => {
    let all = new Float32Array(hLen);
    let o = 0;
    for (const c of hBuf) { all.set(c, o); o += c.length; }
    let dropped = 0;
    if (TRIM_ZEROS || TRIM_LEAD) {
      let i = 0;
      while (i < all.length && all[i] === 0) i++;
      dropped = i; all = all.subarray(i);
    }
    if (TRIM_START && all.length) {
      const win = Math.round(0.01 * srcRate), thr = 1e-4;
      const rms = (i, n) => { let a = 0; for (let k = 0; k < n; k++) a += all[i + k] * all[i + k]; return Math.sqrt(a / n); };
      let start = -1;
      for (let i = 0; i + win * 4 <= all.length; i += win) {
        if (rms(i, win) > thr && rms(i + win, win * 3) > thr) { start = Math.max(0, i - win); break; }
      }
      if (start > 0) { dropped += start; all = all.subarray(start); }
    }
    if (TRIM_LEAD && all.length) {
      /* the first 10 ms window whose RMS clears 6% of the head's own peak (or an absolute floor) is taken as
         the start of speech; everything before it is dead air and is dropped, with 10 ms of safety kept */
      let pk = 0;
      for (let i = 0; i < all.length; i++) { const a = all[i] < 0 ? -all[i] : all[i]; if (a > pk) pk = a; }
      const thr = Math.max(pk * 0.06, 1e-4);
      const win = Math.round(0.01 * srcRate);
      let start = -1;
      for (let i = 0; i + win <= all.length; i += win) {
        let acc = 0;
        for (let k = 0; k < win; k++) acc += all[i + k] * all[i + k];
        if (Math.sqrt(acc / win) > thr) { start = Math.max(0, i - win); break; }
      }
      if (start > 0) { dropped += start; all = all.subarray(start); }
    }
    if (HEAD_DB !== null && all.length) {
      let pk = 0;
      for (let i = 0; i < all.length; i++) { const a = all[i] < 0 ? -all[i] : all[i]; if (a > pk) pk = a; }
      const target = Math.pow(10, HEAD_DB / 20);
      hGain = pk > 0 ? Math.min(64, target / pk) : 1;
    }
    try { self.__VANI_HEAD = { dropped, gain: Math.round(hGain * 1000) / 1000, head_len: hLen, target_db: HEAD_DB }; } catch (e) {}
    hBuf = []; hLen = 0; hDone = true;
    const out = new Float32Array(all.length);
    for (let i = 0; i < all.length; i++) { const v = all[i] * hGain; out[i] = v > 1 ? 1 : v < -1 ? -1 : v; }
    return out;
  };
  let skipLeft = Math.round(SKIP_MS * srcRate / 1000);
  const handleChunk = (chunk) => {
    if (!capturing) return;
    if (skipLeft > 0 && chunk && chunk.length) {
      const d = Math.min(skipLeft, chunk.length);
      skipLeft -= d;
      chunk = chunk.subarray(d);
      if (!chunk.length) return;
    }
    if (chunk && chunk.__diag) { self.__VANI_BLOCK = chunk.block; return; }
    if (!aDone) {
      aBuf.push(Float32Array.from(chunk)); aLen += chunk.length;
      if (aLen < Math.round(ALIGN_MS * srcRate / 1000)) return;
      chunk = alignHead();
    }
    if (!hDone) {
      hBuf.push(Float32Array.from(chunk)); hLen += chunk.length;
      if (hLen < Math.round(HEAD_MS * srcRate / 1000)) return;
      chunk = flushHead();
    } else if (hGain !== 1) {
      const g = new Float32Array(chunk.length);
      for (let i = 0; i < chunk.length; i++) { const v = chunk[i] * hGain; g[i] = v > 1 ? 1 : v < -1 ? -1 : v; }
      chunk = g;
    }
    try {
      if (self.__VANI_RAW.length < 260) self.__VANI_RAW.push(Float32Array.from(chunk));
    } catch (e) {}
    // downsample to 16k here (linear interp is plenty for speech)
    let out;
    if (RESAMPLE_SINC) out = sincPush(chunk, ratio);
    else if (RESAMPLE_SINCFIX) out = sincFixed(chunk, ratio);
    else { out = new Float32Array(Math.floor(chunk.length / ratio));
      for (let i = 0; i < out.length; i++) out[i] = chunk[Math.floor(i * ratio)]; }
    if (ingestNorm) applyIngestNorm(out);
    try { if (self.__VANI_DEC.length < 4000) self.__VANI_DEC.push(Float32Array.from(out)); } catch (e) {}
    worker.postMessage({ type: 'live-chunk', buffer: out.buffer }, [out.buffer]);
    let peak = 0;
    for (let i = 0; i < chunk.length; i += 8) peak = Math.max(peak, Math.abs(chunk[i]));
    els.levelFill.style.width = Math.min(100, Math.round(peak * 220)) + '%';
  };
  try {
    await audioCtx.audioWorklet.addModule((self.VANI_CFG && self.VANI_CFG.worklet) || 'js/capture-worklet.js');
    const blockReq = (() => { try { const v = Number(new URLSearchParams(location.search).get('ctxblock')); return Number.isFinite(v) && v >= 128 ? v : 0; } catch (e) { return 0; } })();
    /* Two numbers, so a knob that does not take is answerable in one run: what the page PARSED from
       the query string and what it PASSED into processorOptions. The processor reports what it
       RECEIVED. A mismatch between the three names the loss (2026-12-17). */
    try { self.__VANI_BLOCK_REQ = { raw: new URLSearchParams(location.search).get('ctxblock'), parsed: blockReq, passed: !!blockReq }; } catch (e) {}
    workletNode = new AudioWorkletNode(audioCtx, 'vani-capture', blockReq ? { processorOptions: { block: blockReq } } : undefined);
    workletNode.port.onmessage = (ev) => handleChunk(ev.data);
    src.connect(workletNode);
  } catch (e) {
    // hosted Files block worklet module loads: fall back to ScriptProcessor
    VaniDiag.warn('audio worklet unavailable, using ScriptProcessor (higher latency)', e);
    const sp = audioCtx.createScriptProcessor(4096, 1, 1);
    sp.onaudioprocess = (ev) => handleChunk(ev.inputBuffer.getChannelData(0));
    src.connect(sp);
    sp.connect(audioCtx.destination);
    workletNode = sp;
  }
  worker.postMessage({ type: 'live-start' });
  armLiveStallWatch();
}

function stopCapture() {
  if (!capturing) return;
  capturing = false;
  if (workletNode) { workletNode.disconnect(); workletNode = null; }
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
  if (mediaStream) { mediaStream.getTracks().forEach(t => t.stop()); mediaStream = null; }
  armDecodeWatch('Finishing that take', 30);   // a take's finalisation is one segment's worth of audio at most
  worker.postMessage({ type: 'live-stop' });
  /* Say something when a take produced nothing. A press shorter than a word cannot contain speech,
     so this is the tap case, and it is answered in words a person can act on rather than silence. */
  const heldMs = captureStartedAt ? Date.now() - captureStartedAt : 0;
  if (heldMs < 350) {
    const before = String(captureTextBefore || '').trim();
    setTimeout(() => {
      if (String(transcriptText() || '').trim() === before) {
        toast('No speech detected - hold the button while you talk.', 5200);
      }
    }, 1400);
  }
}

els.editor.addEventListener('input', syncFromEditor);
els.micBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); startCapture(); });
['pointerup', 'pointercancel'].forEach(ev =>
  els.micBtn.addEventListener(ev, () => stopCapture()));
/* Sliding off cancels a take, but only when the pointer is well outside the button: ending on
   the first pixel past the edge is how a take dies when a target shifts under a finger. */
const SLIDE_OFF_PX = 40;
els.micBtn.addEventListener('pointermove', (e) => {
  if (!capturing) return;
  const r = els.micBtn.getBoundingClientRect();
  const out = Math.max(r.left - e.clientX, e.clientX - r.right, r.top - e.clientY, e.clientY - r.bottom);
  if (out > SLIDE_OFF_PX) stopCapture();
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat && document.activeElement !== els.editor && engineReady) { e.preventDefault(); startCapture(); }
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'Space' && capturing) { e.preventDefault(); stopCapture(); }
});

async function onCaptureDone(wavBuffer16k, timing) {
  const text = transcriptText().trim();
  if (!text && !wavBuffer16k.byteLength) return;
  const samples = new Float32Array(wavBuffer16k);
  const wav = floatToWav(samples, 16000);
  const name = 'Dictation ' + new Date().toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  try {
    await VaniStore.saveRecording({
      name, created: Date.now(), duration: samples.length / 16000,
      audio: wav, transcript: text, segments: sessionSegments,
    });
  } catch (e) {
    VaniDiag.warn('recording could not be saved', e, { userVisible: true });
    toast('Could not save the recording — copy your transcript now, it is not stored.', 5000);
    return;
  }
  if (timing && timing.audioMs > 0) {
    const rtf = timing.decodeMs / timing.audioMs;
    toast(`Saved. Engine ran at ${rtf.toFixed(2)}× real time on this device.`);
  } else {
    toast('Saved to Recordings');
  }
}

/* ---- editor actions ---- */
els.copyBtn.addEventListener('click', async () => {
  syncFromEditor();
  await navigator.clipboard.writeText(transcriptText());
  toast('Copied');
});
els.shareBtn.addEventListener('click', async () => {
  const t = transcriptText();
  if (navigator.share) {
    try { await navigator.share({ text: t }); return; }
    catch (e) {
      if (e && e.name === 'AbortError') return; // user cancelled the share sheet: nothing went wrong
      VaniDiag.warn('native share failed, copied instead', e);
    }
  }
  await navigator.clipboard.writeText(t);
  toast('Copied (sharing not available)');
});
const micEnableBtn = $('micEnableBtn');
if (micEnableBtn) micEnableBtn.addEventListener('click', () => startCapture());
function syncDockActions() {
  const has = transcript.text.trim().length > 0;
  [els.copyBtn, els.shareBtn, els.clearBtn].forEach(b => b.classList.toggle('hidden', !has));
}
els.clearBtn.addEventListener('click', () => { transcript.text = ''; takeMarks = []; els.editor.textContent = ''; els.partial.textContent = ''; refineSpans.clear(); engineText = ''; renderCorrectionHints(); syncDockActions(); });

/* ---- learn from an edit ----
   The dictionary only ever learns what a person types into it, so the corrections people
   actually make - their own names, their jargon - are thrown away. Diff the edited text
   against what the engine produced, and offer one tap to keep the pair. */
const dismissedPairs = new Set();
const tokens = s => (s || '').split(/\s+/).filter(Boolean);
function substitutionPairs(before, after) {
  const a = tokens(before), b = tokens(after);
  const n = a.length, m = b.length;
  if (!n || !m) return [];
  const eq = (x, y) => x.toLowerCase() === y.toLowerCase();
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) dp[i][0] = i;
  for (let j = 1; j <= m; j++) dp[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (eq(a[i - 1], b[j - 1]) ? 0 : 1));
  const out = [];
  let i = n, j = m;
  while (i > 0 || j > 0) {
    const diag = i > 0 && j > 0 ? dp[i - 1][j - 1] + (eq(a[i - 1], b[j - 1]) ? 0 : 1) : Infinity;
    const up = i > 0 ? dp[i - 1][j] + 1 : Infinity;
    const left = j > 0 ? dp[i][j - 1] + 1 : Infinity;
    if (diag <= up && diag <= left) {
      if (!eq(a[i - 1], b[j - 1])) out.push({ from: a[i - 1], to: b[j - 1] });
      i--; j--;
    } else if (up <= left) { i--; } else { j--; }
  }
  const clean = w => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '');
  const known = new Set(VaniDict.load().map(x => x.from.toLowerCase()));
  return out
    .map(p => ({ from: clean(p.from), to: clean(p.to) }))
    .filter(p => p.from && p.to && p.from.toLowerCase() !== p.to.toLowerCase())
    .filter(p => !known.has(p.from.toLowerCase()))
    .filter(p => !dismissedPairs.has(p.from.toLowerCase() + '>' + p.to.toLowerCase()));
}
function renderCorrectionHints() {
  const box = document.getElementById('correctionHint');
  if (!box) return;
  const pairs = engineText && transcript.text !== engineText ? substitutionPairs(engineText, transcript.text) : [];
  if (!pairs.length) { box.classList.add('hidden'); box.innerHTML = ''; return; }
  const p = pairs[0];
  box.innerHTML = '';
  const line = document.createElement('span');
  line.className = 'pairs';
  line.append('Heard ');
  const f = document.createElement('b'); f.textContent = p.from; line.append(f);
  line.append(' - keep it as ');
  const to = document.createElement('b'); to.textContent = p.to; line.append(to);
  line.append('?');
  const keep = document.createElement('button'); keep.className = 'textbtn'; keep.type = 'button'; keep.textContent = 'Always';
  const skip = document.createElement('button'); skip.className = 'textbtn'; skip.type = 'button'; skip.textContent = 'Not now';
  keep.addEventListener('click', () => {
    VaniDict.add(p.from, p.to);
    transcript.text = VaniDict.apply(transcript.text);
    renderTranscript();
    noteEngineText();
    toast(`Will always write \u201c${p.to}\u201d for \u201c${p.from}\u201d`);
    renderCorrectionHints();
  });
  skip.addEventListener('click', () => { dismissedPairs.add(p.from.toLowerCase() + '>' + p.to.toLowerCase()); renderCorrectionHints(); });
  box.append(line, keep, skip);
  box.classList.remove('hidden');
}
let correctionTimer = null;
els.editor.addEventListener('input', () => {
  /* a person typing is authoritative: their edit becomes the record */
  transcript.text = els.editor.textContent;
  clearTimeout(correctionTimer);
  correctionTimer = setTimeout(() => { renderCorrectionHints(); syncDockActions(); }, 600);
});

/* ---- file transcription ---- */
const fileJobs = {};
/* the File view's transcript, held the same way as the main one */
const fileTranscript = { text: '' };
/* Discovery line on the File view: visible while the fast model is active, hidden once the
   person is on the accurate one. Driven by the pill text so it cannot drift from the real
   engine state (a one-shot toggle on 'ready' ran before the pill updated - caught by
   screenshotting the base-model case). */
function syncModelHint() {
  const hint = document.getElementById('fileModelHint');
  const pill = document.getElementById('modelPill');
  if (!hint || !pill) return;
  hint.classList.toggle('hidden', (pill.textContent || '').trim() === 'accurate');
}
{
  const pill = document.getElementById('modelPill');
  if (pill && typeof MutationObserver === 'function') new MutationObserver(syncModelHint).observe(pill, {childList: true, characterData: true, subtree: true});
  syncModelHint();
}

els.pickFileBtn.addEventListener('click', () => els.fileInput.click());
els.fileInput.addEventListener('change', async () => {
  const f = els.fileInput.files[0];
  if (!f) return;
  els.fileProgress.classList.remove('hidden');
  els.fileResult.classList.add('hidden');
  els.fileFill.style.width = '2%';
  els.fileText.textContent = 'Decoding audio…';
  try {
    const ab = await f.arrayBuffer();
    const ctx = new OfflineAudioContext(1, 1, 16000);
    const decoded = await ctx.decodeAudioData(ab);
    // resample to 16k via offline context
    const dur = decoded.duration;
    const off = new OfflineAudioContext(1, Math.ceil(dur * 16000), 16000);
    const src = off.createBufferSource();
    src.buffer = decoded;
    src.connect(off.destination);
    src.start();
    const rendered = await off.startRendering();
    const pcm = rendered.getChannelData(0);
    const id = ++fileSeq;
    fileJobs[id] = { name: f.name, buffer: floatToWav(pcm, 16000) };
    armDecodeWatch('Transcribing that file', dur);
    ensureWorker().postMessage(
      { type: 'transcribe-buffer', id, buffer: pcm.buffer, denoise: els.denoiseToggle.checked },
      [pcm.buffer]);
    els.fileText.textContent = 'Transcribing…';
  } catch (e) {
    els.fileText.textContent = 'Could not decode that file (' + (e.message || e) + ').';
  }
  els.fileInput.value = '';
});
els.fileCopyBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(fileTranscript.text);
  toast('Copied');
});

async function saveFileRecording(name, wavBuffer, transcript, pieces) {
  try {
    await VaniStore.saveRecording({
    name: 'File: ' + name, created: Date.now(),
    duration: (() => { const d = pieces.length ? pieces[pieces.length - 1].t1 : NaN; return isFinite(d) ? d : (wavBuffer.byteLength - 44) / 2 / 16000; })(),
      audio: wavBuffer, transcript, segments: pieces,
    });
  } catch (e) {
    VaniDiag.warn('file transcription could not be saved', e, { userVisible: true });
    toast('Transcribed, but could not save it — copy it now, it is not stored.', 5000);
    return;
  }
  toast('Saved to Recordings');
}

/* ---- recordings view ---- */
let playingAudio = null;
async function renderRecordings() {
  let list;
  try {
    list = await VaniStore.listRecordings();
  } catch (e) {
    VaniDiag.warn('recordings could not be listed', e, { userVisible: true });
    return;
  }
  els.recList.innerHTML = '';
  els.recEmpty.classList.toggle('hidden', list.length > 0);
  for (const r of list) {
    const div = document.createElement('div');
    div.className = 'recitem';
    const play = document.createElement('button');
    play.className = 'rec-play'; play.textContent = '▶'; play.title = 'Play';
    play.addEventListener('click', () => {
      if (playingAudio) { playingAudio.pause(); playingAudio = null; play.textContent = '▶'; return; }
      const blob = new Blob([r.audio], { type: 'audio/wav' });
      playingAudio = new Audio(URL.createObjectURL(blob));
      playingAudio.onended = () => { play.textContent = '▶'; playingAudio = null; };
      playingAudio.play(); play.textContent = '⏸';
    });
    const meta = document.createElement('div');
    meta.className = 'rec-meta';
    const nm = document.createElement('div'); nm.className = 'rec-name'; nm.textContent = r.name;
    const sub = document.createElement('div'); sub.className = 'rec-sub';
    sub.textContent = `${(r.duration || 0).toFixed(1)}s · ${new Date(r.created).toLocaleDateString()}`;
    meta.appendChild(nm); meta.appendChild(sub);
    /* the words, not just a timestamp: thirty takes with no preview are unreadable */
    const prev = document.createElement('div');
    prev.className = 'rec-preview';
    const words = (r.transcript || '').replace(/\s+/g, ' ').trim();
    prev.textContent = words ? words.slice(0, 90) : 'no words in this one';
    meta.appendChild(prev);
    meta.style.cursor = 'pointer';
    meta.title = 'Open transcript';
    meta.addEventListener('click', () => openRecording(r));
    const del = document.createElement('button');
    del.className = 'textbtn'; del.textContent = 'Delete';
    del.addEventListener('click', async () => { await VaniStore.deleteRecording(r.id); renderRecordings(); });
    div.appendChild(play); div.appendChild(meta); div.appendChild(del);
    els.recList.appendChild(div);
  }
}
function openRecording(r) {
  document.querySelector('.tab[data-view="transcriptView"]').click();
  setTranscriptText(r.transcript || '');
  noteEngineText();
  els.editorWrap.classList.remove('hidden');
  els.micDock.classList.remove('hidden');
  els.setup.classList.add('hidden');
  toast('Loaded transcript — audio stays in Recordings');
}

/* ---- dictionary view ---- */
function renderDict() {
  const list = VaniDict.load();
  els.dictList.innerHTML = '';
  for (const { from, to } of list) {
    const div = document.createElement('div');
    div.className = 'dictitem';
    const f = document.createElement('span'); f.className = 'd-from'; f.textContent = from;
    const ar = document.createElement('span'); ar.textContent = '→'; ar.style.color = 'var(--ink-soft)';
    const t = document.createElement('span'); t.className = 'd-to'; t.textContent = to;
    const del = document.createElement('button'); del.className = 'textbtn'; del.textContent = 'Remove';
    del.addEventListener('click', () => { VaniDict.remove(from); renderDict(); });
    div.appendChild(f); div.appendChild(ar); div.appendChild(t); div.appendChild(del);
    els.dictList.appendChild(div);
  }
}
els.dictAddBtn.addEventListener('click', () => {
  const f = els.dictFrom.value.trim(), t = els.dictTo.value.trim();
  if (!f || !t) return;
  VaniDict.add(f, t);
  els.dictFrom.value = ''; els.dictTo.value = '';
  renderDict();
  toast(`Will always write “${t}” for “${f}”`);
});
els.refineToggle.checked = localStorage.getItem('vani-refine') === 'on';
els.refineToggle.addEventListener('change', () => {
  try { localStorage.setItem('vani-refine', els.refineToggle.checked ? 'on' : 'off'); }
  catch (e) { VaniDiag.warn('refine choice could not be saved', e); }
  if (worker) worker.postMessage({ type: 'set-refine', on: els.refineToggle.checked });
});
els.denoiseToggle.checked = localStorage.getItem('vani-denoise') === 'on';
els.denoiseToggle.addEventListener('change', async () => {
  try { localStorage.setItem('vani-denoise', els.denoiseToggle.checked ? 'on' : 'off'); }
  catch (e) { VaniDiag.warn('denoise choice could not be saved', e); }
  denoiseWarm = els.denoiseToggle.checked && denoiseWarm;
  if (els.denoiseToggle.checked) await ensureSeAssets();   // 12.5 MB, paid only by people who use denoise
  if (worker) worker.postMessage({ type: 'set-denoise', on: els.denoiseToggle.checked });
  updateEngineInfo();
});
els.fillerToggle.checked = localStorage.getItem('vani-filler') === 'on';
els.fillerToggle.addEventListener('change', () => {
  localStorage.setItem('vani-filler', els.fillerToggle.checked ? 'on' : 'off');
});

/* ---- bench ---- */
els.benchBtn.addEventListener('click', async () => {
  if (!engineReady) { toast('Load a model first'); return; }
  els.benchBtn.disabled = true;
  els.benchBtn.textContent = 'Running…';
  const injected = self.__VANI_ASSETS && self.__VANI_ASSETS['bench.wav'];
  const resp = injected ? new Response(injected.slice(0)) : await fetch('assets/bench.wav');
  const ab = await resp.arrayBuffer();
  // 44-byte canonical wav header, 16-bit PCM after it (we generated it ourselves)
  const i16 = new Int16Array(ab, 44);
  const f32 = new Float32Array(i16.length);
  for (let i = 0; i < i16.length; i++) f32[i] = i16[i] / 32768;
  worker.postMessage({ type: 'bench', buffer: f32.buffer }, [f32.buffer]);
});

/* ---- settings ---- */
function openSettings() { updateEngineInfo(); els.settingsSheet.classList.remove('hidden'); }
function closeSettings() { els.settingsSheet.classList.add('hidden'); }
els.settingsBtn.addEventListener('click', openSettings);
els.closeSettings.addEventListener('click', closeSettings);
els.settingsSheet.addEventListener('click', (e) => { if (e.target === els.settingsSheet) closeSettings(); });
els.wipeBtn.addEventListener('click', async () => {
  await VaniStore.clearAll();
  localStorage.clear();
  let modelCacheGone = true;
  if (navigator.storage && navigator.storage.getDirectory) {
    try {
      const root = await navigator.storage.getDirectory();
      await root.removeEntry('models', { recursive: true });
    } catch (e) {
      modelCacheGone = false;
      VaniDiag.warn('model cache could not be deleted', e);
    }
  }
  toast(modelCacheGone ? 'All local data deleted. Reloading…'
                       : 'Data deleted, but the downloaded model may remain (browser blocked its removal). Reloading…', 4000);
  setTimeout(() => location.reload(), 900);
});

/* ---- store degradation: tell the user their recordings are session-only ---- */
VaniStore.onDegraded = (why) => {
  VaniDiag.warn('persistent storage unavailable: ' + why, VaniStore.lastError, { userVisible: true });
};

/* ---- boot ---- */
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch((e) => VaniDiag.warn('persistent-storage request failed; the browser may evict local data', e));
/* First-visit cost. The page downloads the model weights and the wasm (about 79 MB) on LOAD today,
   before the user has asked for anything. With lazymodel=1 the load starts on the first user gesture
   instead, so the page is interactive immediately and the download is paid when someone actually
   transcribes. Both arms are measured by scripts/measure-first-load.mjs. */
const LAZY_MODEL = (() => { try { return new URLSearchParams(location.search).get('lazymodel') === '1'; } catch (e) { return false; } })();
if (LAZY_MODEL) {
  window.addEventListener('pointerdown', function once() {
    window.removeEventListener('pointerdown', once, true);
    startEngine();
  }, true);
} else {
  startEngine();
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch((e) => VaniDiag.warn('offline support failed to install (service worker)', e, { userVisible: true }));
}
})();
