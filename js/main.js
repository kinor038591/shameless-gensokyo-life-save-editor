// === 主入口與九大分頁路由、顯示偏好設定與鍵盤快捷鍵 (v4.11 架構重整) ===
// 編輯器與對應版本唯一來源位於 js/core/core.js (APP_VERSION_CONFIG / EDITOR_VERSION)

const CONTENT_MEN_PATTERN_LABELS = {
  zh_cn: { chara: '轻浮男', femboy: '伪娘', naive: '朴实男', pushy: '强势男' },
  ja: { chara: 'チャラ男', femboy: '男の娘', naive: '純朴な男', pushy: '強引な男' },
  en: { chara: 'Playboy', femboy: 'Femboy', naive: 'Earnest guy', pushy: 'Pushy guy' },
  ko: { chara: '날라리 남자', femboy: '여자 같은 남자', naive: '순박한 남자', pushy: '막무가내 남자' }
};

function detectSaveContentLang(content) {
  const house = content?.areas?.house;
  const forest = content?.areas?.forest;
  if (house === '屋敷' || forest === '魔法の森') return 'ja';
  if (house === 'Mansion' || forest === 'Forest of Magic') return 'en';
  if (house === '저택' || forest === '마법의 숲') return 'ko';
  if (house === '宅邸' || forest === '魔法森林') return 'zh_cn';
  const uiLang = window.CURRENT_LANG_CODE;
  if (uiLang && CONTENT_MEN_PATTERN_LABELS[uiLang]) return uiLang;
  return 'ja';
}

function syncSaveContentMen(root = saveData) {
  if (!root || typeof root !== 'object' || !root.content || typeof root.content !== 'object' || Array.isArray(root.content)) {
    return;
  }
  const menObj = root.men;
  if (!menObj || typeof menObj !== 'object') return;

  const lang = detectSaveContentLang(root.content);
  const labels = CONTENT_MEN_PATTERN_LABELS[lang] || CONTENT_MEN_PATTERN_LABELS.ja;

  if (!root.content.men || typeof root.content.men !== 'object' || Array.isArray(root.content.men)) {
    root.content.men = {};
  }

  Object.values(menObj).forEach(m => {
    const pat = m?.pattern;
    if (typeof pat === 'string' && pat && !(pat in root.content.men) && labels[pat]) {
      root.content.men[pat] = labels[pat];
    }
  });
}

const fileInput = document.getElementById('fileInput');
const exportGroup = document.getElementById('exportGroup');
const exportFileNameInput = document.getElementById('exportFileName');
const exportBtn = document.getElementById('exportBtn');
const changesReviewBtn = document.getElementById('changesReviewBtn');
const snapshotsBtn = document.getElementById('snapshotsBtn');
const revertAllBtn = document.getElementById('revertAllBtn');
const mainNav = document.getElementById('mainNav');
const subNav = document.getElementById('subNav');
const editorArea = document.getElementById('editorArea');

const MAIN_SECTION_ORDER = ['overview', 'characters', 'intimacy', 'influence', 'map', 'design', 'system', 'external', 'lab'];
const UI_PREFS_STORAGE_KEY = 'sgl_editor_ui_prefs_v1';
const UI_PREFS_DEFAULT = { scale: 'md', density: 'normal', contrast: 'normal' };
const UI_SCALE_VALID = new Set(['sm', 'md', 'lg', 'xl']);
const UI_DENSITY_VALID = new Set(['compact', 'normal', 'cozy']);
const UI_SCALE_FALLBACK_LABELS = { sm: '小', md: '中', lg: '大', xl: '特大' };

let versionWarnDismissed = false;
let lastDynamicSubTab = 'pc';

applyStaticI18n();
if (typeof injectHeroineColorStyles === 'function') injectHeroineColorStyles();

// --- 顯示與閱讀偏好（字體大小 / 介面密度 / 次要字提亮） ---
function loadUiDisplayPrefs() {
  try {
    const raw = localStorage.getItem(UI_PREFS_STORAGE_KEY);
    if (!raw) return { ...UI_PREFS_DEFAULT };
    const parsed = JSON.parse(raw);
    return {
      scale: UI_SCALE_VALID.has(parsed?.scale) ? parsed.scale : UI_PREFS_DEFAULT.scale,
      density: UI_DENSITY_VALID.has(parsed?.density) ? parsed.density : UI_PREFS_DEFAULT.density,
      contrast: parsed?.contrast === 'high' ? 'high' : 'normal'
    };
  } catch (_) {
    return { ...UI_PREFS_DEFAULT };
  }
}

function saveUiDisplayPrefs(prefs) {
  try {
    localStorage.setItem(UI_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch (_) {}
}

let currentUiPrefs = loadUiDisplayPrefs();

function positionUiPrefsPopover() {
  const wrap = document.getElementById('uiPrefsWrap');
  const pop = document.getElementById('uiPrefsPopover');
  if (!wrap || !pop || pop.style.display === 'none') return;

  pop.style.left = '0px';
  pop.style.right = 'auto';

  const wrapRect = wrap.getBoundingClientRect();
  const popW = pop.offsetWidth || 300;
  const margin = 12;
  let desiredLeft = 0;

  if (wrapRect.left + popW > window.innerWidth - margin) {
    desiredLeft = Math.min(
      wrapRect.width - popW,
      window.innerWidth - margin - wrapRect.left - popW
    );
  }
  if (wrapRect.left + desiredLeft < margin) {
    desiredLeft = margin - wrapRect.left;
  }
  pop.style.left = `${Math.round(desiredLeft)}px`;
}

function closeUiPrefsPopover() {
  const pop = document.getElementById('uiPrefsPopover');
  const btn = document.getElementById('uiPrefsBtn');
  if (pop) pop.style.display = 'none';
  if (btn) btn.classList.remove('is-open');
}

function applyUiDisplayPrefs(prefs) {
  currentUiPrefs = prefs;
  const root = document.documentElement;
  if (root) {
    root.dataset.uiScale = prefs.scale;
    root.dataset.uiDensity = prefs.density;
    root.dataset.uiContrast = prefs.contrast;
  }

  const tagEl = document.getElementById('uiPrefsBtnTag');
  if (tagEl) {
    const lbl = L(`ui.prefs.scale.${prefs.scale}`);
    tagEl.textContent = (lbl && lbl !== `ui.prefs.scale.${prefs.scale}`) ? lbl : (UI_SCALE_FALLBACK_LABELS[prefs.scale] || prefs.scale);
  }

  document.querySelectorAll('#uiScaleSeg .ui-prefs-opt').forEach(b => {
    b.classList.toggle('active', b.dataset.scale === prefs.scale);
  });
  document.querySelectorAll('#uiDensitySeg .ui-prefs-opt').forEach(b => {
    b.classList.toggle('active', b.dataset.density === prefs.density);
  });
  const contrastChk = document.getElementById('uiContrastCheck');
  if (contrastChk) contrastChk.checked = (prefs.contrast === 'high');

  // 讓依賴容器寬度偵測捲軸的橫向總表即時同步，並重算已展開浮層的位置
  window.dispatchEvent(new Event('resize'));
  requestAnimationFrame(positionUiPrefsPopover);
}

(function initUiDisplayPrefsControls() {
  applyUiDisplayPrefs(currentUiPrefs);

  const wrap = document.getElementById('uiPrefsWrap');
  const btn = document.getElementById('uiPrefsBtn');
  const pop = document.getElementById('uiPrefsPopover');
  if (!wrap || !btn || !pop) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const nextOpen = (pop.style.display === 'none' || !pop.style.display);
    pop.style.display = nextOpen ? 'block' : 'none';
    btn.classList.toggle('is-open', nextOpen);
    if (nextOpen) positionUiPrefsPopover();
  });

  document.querySelectorAll('#uiScaleSeg .ui-prefs-opt').forEach(b => {
    b.addEventListener('click', () => {
      const next = { ...currentUiPrefs, scale: b.dataset.scale };
      saveUiDisplayPrefs(next);
      applyUiDisplayPrefs(next);
    });
  });

  document.querySelectorAll('#uiDensitySeg .ui-prefs-opt').forEach(b => {
    b.addEventListener('click', () => {
      const next = { ...currentUiPrefs, density: b.dataset.density };
      saveUiDisplayPrefs(next);
      applyUiDisplayPrefs(next);
    });
  });

  const contrastChk = document.getElementById('uiContrastCheck');
  if (contrastChk) {
    contrastChk.addEventListener('change', (e) => {
      const next = { ...currentUiPrefs, contrast: e.target.checked ? 'high' : 'normal' };
      saveUiDisplayPrefs(next);
      applyUiDisplayPrefs(next);
    });
  }

  const resetBtn = document.getElementById('uiPrefsResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const next = { ...UI_PREFS_DEFAULT };
      saveUiDisplayPrefs(next);
      applyUiDisplayPrefs(next);
    });
  }

  document.addEventListener('click', (e) => {
    if (pop.style.display !== 'none' && !wrap.contains(e.target)) {
      closeUiPrefsPopover();
    }
  });

  window.addEventListener('resize', () => {
    if (pop.style.display !== 'none') positionUiPrefsPopover();
  });
})();

async function switchEditorLanguage(nextLang) {
  if (!nextLang || !SUPPORTED_LANGS[nextLang]) return false;
  if (nextLang === window.CURRENT_LANG_CODE) return true;

  const prevLang = window.CURRENT_LANG_CODE || 'zh_tw';
  if (langSelect) langSelect.disabled = true;
  try {
    const ok = (typeof ensureLanguageLoaded === 'function')
      ? await ensureLanguageLoaded(nextLang)
      : true;
    if (!ok) {
      if (langSelect) langSelect.value = prevLang;
      return false;
    }

    try { localStorage.setItem(LANG_STORAGE_KEY, nextLang); } catch (_) {}
    if (typeof finalizeEditorLanguage === 'function') {
      finalizeEditorLanguage(nextLang);
    } else {
      window.CURRENT_LANG_CODE = nextLang;
    }
    if (typeof refreshLocalizedConstants === 'function') {
      refreshLocalizedConstants();
    }

    applyStaticI18n();
    applyUiDisplayPrefs(currentUiPrefs);
    updateSnapshotsBtnBadge();
    updateProgressStatusBadge();
    if (langSelect) langSelect.value = nextLang;

    if (typeof closeAllModals === 'function' && activeModalRenderer) {
      closeAllModals(true);
    }

    if (saveData) {
      updateMetaBar(originalFileName);
      updateVersionWarnBanner();
      updateChangesReviewBadge();
      renderSubNav();
      renderEditor();
    } else if (typeof renderWelcomeScreen === 'function') {
      renderWelcomeScreen(editorArea);
    }
    return true;
  } finally {
    if (langSelect) langSelect.disabled = false;
  }
}

const langSelect = document.getElementById('langSelect');
if (langSelect) {
  langSelect.value = window.CURRENT_LANG_CODE || 'zh_tw';
  langSelect.addEventListener('change', (e) => {
    const nextLang = e.target.value;
    if (nextLang === window.CURRENT_LANG_CODE) return;
    switchEditorLanguage(nextLang);
  });
}

if (!saveData && !window.__welcomePreRendered && typeof renderWelcomeScreen === 'function') {
  renderWelcomeScreen(editorArea);
}

// --- 版本相容提醒條（version < MIN_SUPPORTED_SAVE_VERSION 較低版本提醒 ／ version > MAX_VERIFIED_SAVE_VERSION 高版本提醒） ---
function buildLegacyVersionWarnHtml(ver, minVer) {
  const safeVer = escapeHtml(ver);
  const safeMinVer = escapeHtml(minVer);
  const loc = L('ver.legacy_warn_html', { ver: safeVer, minVer: safeMinVer });
  if (loc && loc !== 'ver.legacy_warn_html') return loc;

  const gVer = escapeHtml(typeof formatGameVerRange === 'function' ? formatGameVerRange() : '');
  return `⚠️ 偵測到較低版本存檔（<code>Save v${safeVer}</code>，低於目前對應基準 <code>Save v${safeMinVer}</code> / ${gVer}）。部分欄位或功能可能出現異常，建議先於遊戲最新版另存後再編輯，並請務必備份原檔。`;
}

function updateVersionWarnBanner() {
  let bar = document.getElementById('versionWarnBar');
  if (!bar && mainNav && mainNav.parentNode) {
    bar = document.createElement('div');
    bar.id = 'versionWarnBar';
    bar.className = 'ver-warn-banner';
    bar.style.display = 'none';
    mainNav.parentNode.insertBefore(bar, mainNav);
  }
  if (!bar) return;

  if (!saveData || versionWarnDismissed) {
    bar.style.display = 'none';
    return;
  }

  const isLegacy = typeof isLegacySaveVersion === 'function' && isLegacySaveVersion(saveData);
  const isHigh = !isLegacy && typeof isHighSaveVersion === 'function' && isHighSaveVersion(saveData);

  if (!isLegacy && !isHigh) {
    bar.style.display = 'none';
    return;
  }

  if (isLegacy) {
    const minVer = typeof MIN_SUPPORTED_SAVE_VERSION !== 'undefined' ? MIN_SUPPORTED_SAVE_VERSION : 54;
    bar.style.borderLeftColor = '#f38ba8';
    bar.style.borderColor = 'rgba(243, 139, 168, 0.55)';
    bar.innerHTML = `<div class="ver-warn-text">${buildLegacyVersionWarnHtml(saveData.version, minVer)}</div>`;
  } else {
    bar.style.borderLeftColor = '';
    bar.style.borderColor = '';
    bar.innerHTML = `<div class="ver-warn-text">${L('ver.high_warn_html', { ver: escapeHtml(saveData.version), maxVer: escapeHtml(MAX_VERIFIED_SAVE_VERSION) })}</div>`;
  }

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'small-btn secondary';
  closeBtn.textContent = '✕';
  closeBtn.title = L('common.close');
  closeBtn.onclick = () => {
    versionWarnDismissed = true;
    bar.style.display = 'none';
  };
  bar.appendChild(closeBtn);
  bar.style.display = 'flex';
}

function isValidMainSaveObject(obj) {
  if (
    !obj || typeof obj !== 'object' || Array.isArray(obj) ||
    !obj.pc || typeof obj.pc !== 'object' || Array.isArray(obj.pc) ||
    !obj.heroines || typeof obj.heroines !== 'object' || Array.isArray(obj.heroines)
  ) {
    return false;
  }
  // 排除 last_settings.json（開局設定檔雖含 pc 與 heroines，但不具 day / slot 與女角 self / sides 運行結構）
  const hasRuntimeHeroine = Object.values(obj.heroines).some(h => h && typeof h === 'object' && (h.self || h.sides));
  return Boolean(obj.day !== undefined || obj.slot !== undefined || hasRuntimeHeroine);
}

function showInvalidSaveAlert(fileName) {
  const loc = L('msg.invalid_save_json', { name: fileName });
  showToast((loc && loc !== 'msg.invalid_save_json')
    ? loc
    : `「${fileName}」不是有效的遊戲主存檔（缺少 pc 或 heroines 結構），已保留目前編輯進度。`, { type: 'error' });
}

function handleFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onerror = () => {
    showToast(L("msg.json_parse_err", { err: reader.error?.message || "File read error" }), { type: 'error' });
  };
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        showInvalidSaveAlert(file.name);
        return;
      }

      if (!parsed.heroines && typeof validateProgressJson === 'function' && validateProgressJson(parsed).ok) {
        const hasRealSave = Boolean(saveData && saveData.heroines && Object.keys(saveData.heroines).length > 0);
        const res = loadProgressDataIntoState(parsed, file.name);
        if (res.ok) {
          updateProgressStatusBadge();
          if (!hasRealSave) {
            if (typeof closeAllModals === 'function') closeAllModals(true);
            saveData = { heroines: {}, men: {}, pc: { name: L("common.pc_default") }, orbs: [] };
            initialSaveData = structuredClone(saveData);
            versionWarnDismissed = false;
            mainNav.style.display = 'flex';
            updateVersionWarnBanner();
            switchSection('external', 'progress_mgr');
          } else {
            if (currentSection === 'external') {
              renderSubNav();
              renderEditor();
            } else if (typeof openProgressManagerModal === 'function') {
              openProgressManagerModal();
            }
          }
          return;
        }
      }

      if (!parsed.heroines && typeof loadExternalOrbJson === 'function' && loadExternalOrbJson(parsed, file.name)) {
        if (typeof closeAllModals === 'function') closeAllModals(true);
        if (!saveData) {
          saveData = { heroines: {}, men: {}, pc: { name: L("common.pc_default") }, orbs: [] };
          initialSaveData = structuredClone(saveData);
        }
        versionWarnDismissed = false;
        mainNav.style.display = 'flex';
        updateVersionWarnBanner();
        updateProgressStatusBadge();
        switchSection('external', 'orbs_mgr');
        return;
      }

      if (typeof detectUnsupportedGameFileKind === 'function') {
        const unsupKind = detectUnsupportedGameFileKind(parsed, file.name);
        if (unsupKind === 'presets') {
          const loc = L('msg.unsupported_presets_json', { name: file.name });
          showToast((loc && loc !== 'msg.unsupported_presets_json')
            ? loc
            : `「${file.name}」是遊戲的新開局預設清單檔 (presets.json)，並非可編輯的主存檔。此檔案建議直接於遊戲內「新遊戲」畫面新增、改名或調整，目前編輯進度已保留。`, { type: 'warn' });
          return;
        }
        if (unsupKind === 'last_settings') {
          const loc = L('msg.unsupported_last_settings_json', { name: file.name });
          showToast((loc && loc !== 'msg.unsupported_last_settings_json')
            ? loc
            : `「${file.name}」是遊戲記錄上次開局參數的設定檔 (last_settings.json)，並非主存檔，請改載入 save_*.json；目前編輯進度已保留。`, { type: 'warn' });
          return;
        }
        if (unsupKind === 'options') {
          const loc = L('msg.unsupported_options_json', { name: file.name });
          showToast((loc && loc !== 'msg.unsupported_options_json')
            ? loc
            : `「${file.name}」是遊戲的系統設定檔 (options.json)，並非主存檔。音量、視窗、語言與快捷鍵等設定建議直接於遊戲內設定畫面調整，目前編輯進度已保留。`, { type: 'warn' });
          return;
        }
      }

      if (!isValidMainSaveObject(parsed)) {
        showInvalidSaveAlert(file.name);
        return;
      }

      if (typeof closeAllModals === 'function') closeAllModals(true);
      if (typeof resetSessionUiState === 'function') resetSessionUiState();

      originalFileName = file.name;
      saveData = parsed;
      initialSaveData = structuredClone(saveData);
      versionWarnDismissed = false;
      if (typeof resetMacroUndo === 'function') resetMacroUndo();
      if (typeof resetCycleCalibrationToAuto === 'function') {
        resetCycleCalibrationToAuto();
      }

      exportGroup.style.display = 'inline-flex';
      exportFileNameInput.value = file.name;
      mainNav.style.display = 'flex';
      updateMetaBar(file.name);
      updateVersionWarnBanner();
      updateChangesReviewBadge();
      updateSnapshotsBtnBadge();
      updateProgressStatusBadge();
      lastDynamicSubTab = 'pc';
      switchSection('overview', 'status_board');
      runAutoApplySnapshotsOnLoad();
    } catch (err) {
      showToast(L("msg.json_parse_err", { err: err.message }), { type: 'error' });
    }
  };
  reader.readAsText(file);
}

fileInput.addEventListener('change', (e) => {
  const f = e.target.files?.[0];
  if (f) handleFile(f);
  e.target.value = '';
});
document.body.addEventListener('dragover', (e) => e.preventDefault());
const MAX_IMPORT_FILE_BYTES = 20 * 1024 * 1024;
const DROP_BATCH_SIZE = 10;

function formatOversizeFileMsg(file) {
  const sizeMb = ((Number(file?.size) || 0) / (1024 * 1024)).toFixed(1);
  const loc = L('msg.drop_oversize_skip', { size: sizeMb });
  return (loc && loc !== 'msg.drop_oversize_skip')
    ? loc
    : `檔案超過 20 MB 上限（${sizeMb} MB），已略過以避免瀏覽器卡頓`;
}

function showBatchDropErrorsNotice(failedItems) {
  if (!Array.isArray(failedItems) || failedItems.length === 0) return;
  const headLoc = L('msg.drop_batch_errors', { n: failedItems.length });
  const header = (headLoc && headLoc !== 'msg.drop_batch_errors')
    ? headLoc
    : `⚠️ 以下 ${failedItems.length} 個檔案讀取或解析失敗：`;
  const lines = failedItems.map(item => `• ${item.fileName}: ${item.error}`);
  const fullText = `${header}\n${lines.join('\n')}`;
  if (typeof showEditorNoticeBanner === 'function') {
    showEditorNoticeBanner(fullText, { tone: 'error' });
  } else if (typeof showToast === 'function') {
    showToast(fullText, { type: 'error', sticky: true });
  }
}

function readDroppedJsonFile(file) {
  if (!file) return Promise.resolve({ ok: false, error: 'Empty file', fileName: '(unknown)' });
  if (Number(file.size) > MAX_IMPORT_FILE_BYTES) {
    return Promise.resolve({ ok: false, error: formatOversizeFileMsg(file), fileName: file.name, file });
  }
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        resolve({ ok: true, parsed: JSON.parse(ev.target.result), fileName: file.name, file });
      } catch (err) {
        resolve({ ok: false, error: err.message, fileName: file.name, file });
      }
    };
    reader.onerror = () => resolve({ ok: false, error: reader.error?.message || 'File read error', fileName: file.name, file });
    reader.readAsText(file);
  });
}

async function handleDroppedFiles(fileList) {
  const arr = Array.from(fileList || []);
  if (arr.length === 0) return;
  if (arr.length === 1) {
    if (Number(arr[0]?.size) > MAX_IMPORT_FILE_BYTES) {
      showBatchDropErrorsNotice([{ fileName: arr[0].name, error: formatOversizeFileMsg(arr[0]) }]);
      return;
    }
    handleFile(arr[0]);
    return;
  }

  // 多檔拖曳：每批 10 檔分批讀取（避免同時讀取大量檔案峰值），單檔 > 20 MB 預先攔截，失敗清單完整彙總
  const results = [];
  for (let i = 0; i < arr.length; i += DROP_BATCH_SIZE) {
    const batch = arr.slice(i, i + DROP_BATCH_SIZE);
    const batchRes = await Promise.all(batch.map(readDroppedJsonFile));
    results.push(...batchRes);
  }

  const failed = results.filter(r => !r.ok);
  const valid = results.filter(r => r.ok);
  if (failed.length > 0) {
    showBatchDropErrorsNotice(failed);
  }
  if (valid.length === 0) return;

  const orbOrProgItems = [];
  valid.forEach(r => {
    if (r.parsed?.heroines) return;
    orbOrProgItems.push(r);
  });
  if (orbOrProgItems.length > 0 && typeof loadExternalOrbBatch === 'function') {
    const res = loadExternalOrbBatch(orbOrProgItems, { autoOpenIfSingle: false });
    if (res.ok) {
      if (typeof closeAllModals === 'function') closeAllModals(true);
      if (!saveData) {
        saveData = { heroines: {}, men: {}, pc: { name: L("common.pc_default") }, orbs: [] };
        initialSaveData = structuredClone(saveData);
      }
      versionWarnDismissed = false;
      mainNav.style.display = 'flex';
      updateVersionWarnBanner();
      updateProgressStatusBadge();
      switchSection('external', 'orbs_mgr');
      return;
    }
  }
  // 若皆為主存檔則載入首份有效檔
  const firstMain = valid.find(r => r.file) || results[0];
  if (firstMain?.file) handleFile(firstMain.file);
}

document.body.addEventListener('drop', (e) => {
  e.preventDefault();
  if (e.dataTransfer.files.length) handleDroppedFiles(e.dataTransfer.files);
});

let _changesBadgeTimer = null;

function getSessionChangesCountFast() {
  if (!saveData || !initialSaveData || typeof buildSessionChangesSummary !== 'function') return 0;
  return buildSessionChangesSummary(initialSaveData, saveData).totalCount;
}

function updateChangesReviewBadge() {
  if (!changesReviewBtn) return;
  const n = getSessionChangesCountFast();
  const lblLoc = L('app.btn_changes', { n });
  changesReviewBtn.textContent = (lblLoc && lblLoc !== 'app.btn_changes') ? lblLoc : `📋 本次異動 (${n})`;
  changesReviewBtn.disabled = (n === 0);
  changesReviewBtn.className = n > 0 ? 'small-btn info-btn' : 'small-btn secondary';
}

function scheduleChangesBadgeRefresh() {
  if (_changesBadgeTimer) {
    clearTimeout(_changesBadgeTimer);
    _changesBadgeTimer = null;
  }
  _changesBadgeTimer = setTimeout(() => {
    _changesBadgeTimer = null;
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(updateChangesReviewBadge);
    } else {
      updateChangesReviewBadge();
    }
  }, 120);
}

async function executeRevertAllChanges() {
  if (!initialSaveData) return false;
  if (!(await showConfirmDialog(L("msg.confirm_revert_all"), { danger: true }))) return false;
  if (typeof closeAllModals === 'function') closeAllModals(true);
  saveData = structuredClone(initialSaveData);
  if (typeof resetMacroUndo === 'function') resetMacroUndo();
  if (typeof resetSessionUiState === 'function') resetSessionUiState();
  if (currentSection === 'characters') {
    const isValidCurrent =
      currentSubTab === 'pc' ||
      (currentSubTab.startsWith('hero:') && Boolean(saveData.heroines?.[currentSubTab.split(':')[1]])) ||
      (currentSubTab.startsWith('man:') && Boolean(saveData.men?.[currentSubTab.split(':')[1]]) && !saveData.men[currentSubTab.split(':')[1]].gone);
    if (!isValidCurrent) {
      currentSubTab = getValidLastDynamicSubTab();
      lastDynamicSubTab = currentSubTab;
    }
  }
  clearSnapshotAutoBanner();
  notifyDataChanged();
  updateChangesReviewBadge();
  updateSnapshotsBtnBadge();
  updateProgressStatusBadge();
  return true;
}

function executeSaveFileExport() {
  if (!saveData) return;
  syncSaveContentMen(saveData);
  const outName = (exportFileNameInput.value || '').trim() || originalFileName;
  const blob = new Blob([JSON.stringify(saveData, null, "\t")], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = outName.endsWith('.json') ? outName : `${outName}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

let _lastAutoApplyUndo = null;

function updateProgressStatusBadge() {
  const extNavBtn = document.querySelector('#mainNav .nav-btn[data-sec="external"]');
  const progLoaded = (typeof hasProgressData === 'function' && hasProgressData());

  if (extNavBtn) {
    extNavBtn.classList.toggle('has-progress-loaded', progLoaded);
    if (!progLoaded) {
      extNavBtn.removeAttribute('title');
    } else {
      const sum = typeof summarizeProgressData === 'function' ? summarizeProgressData() : null;
      extNavBtn.title = sum
        ? `${sum.fileName} (v${sum.version ?? '?'}) | Orbs: ${sum.orbsCount} | gallery_all: ${sum.galleryAll ? 'ON' : 'OFF'}${sum.hasChanges ? ` | *${sum.changedCount}` : ''}`
        : 'progress.json';
    }
  }
}

function updateSnapshotsBtnBadge() {
  if (!snapshotsBtn) return;
  const prefs = (typeof loadEditorGlobalPrefs === 'function') ? loadEditorGlobalPrefs() : { snapshotAutoApply: true };
  const autoN = (prefs.snapshotAutoApply && typeof getAutoApplySnapshots === 'function')
    ? getAutoApplySnapshots().length
    : 0;
  if (autoN > 0) {
    const autoLoc = L('app.btn_snapshots_auto', { n: autoN });
    snapshotsBtn.textContent = (autoLoc && autoLoc !== 'app.btn_snapshots_auto') ? autoLoc : `📸 快照 (${autoN}⚡)`;
    snapshotsBtn.className = 'small-btn info-btn';
  } else {
    const baseLoc = L('app.btn_snapshots');
    snapshotsBtn.textContent = (baseLoc && baseLoc !== 'app.btn_snapshots') ? baseLoc : '📸 快照';
    snapshotsBtn.className = 'small-btn secondary';
  }
}

function clearSnapshotAutoBanner() {
  _lastAutoApplyUndo = null;
  const bar = document.getElementById('snapshotAutoBanner');
  if (bar) {
    bar.style.display = 'none';
    bar.innerHTML = '';
  }
}

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(clearSnapshotAutoBanner);
}

function showSnapshotAutoBanner(applyResult) {
  if (!applyResult || !mainNav || !mainNav.parentNode) return;
  if ((applyResult.appliedCount || 0) === 0 && (applyResult.skippedCount || 0) === 0) return;

  let bar = document.getElementById('snapshotAutoBanner');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'snapshotAutoBanner';
    bar.className = 'snapshot-auto-banner';
    mainNav.parentNode.insertBefore(bar, mainNav);
  }
  bar.innerHTML = '';
  _lastAutoApplyUndo = Array.isArray(applyResult.undoBackup) ? applyResult.undoBackup : null;

  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
  const namesStr = (applyResult.touchedSnapshotNames || []).join(sep);
  let skippedNote = '';
  if ((applyResult.skippedCount || 0) > 0) {
    const skLoc = L('app.snap_banner.skipped_note', { n: applyResult.skippedCount });
    skippedNote = (skLoc && skLoc !== 'app.snap_banner.skipped_note') ? skLoc : `，略過 ${applyResult.skippedCount} 項`;
  }
  const msgLoc = L('app.snap_banner.applied', {
    snaps: (applyResult.touchedSnapshotNames || []).length || 1,
    applied: applyResult.appliedCount || 0,
    skippedNote,
    names: namesStr || '—'
  });
  const msgSpan = document.createElement('span');
  msgSpan.style.flex = '1';
  msgSpan.textContent = (msgLoc && msgLoc !== 'app.snap_banner.applied')
    ? msgLoc
    : `⚡ 已自動套用 ${(applyResult.touchedSnapshotNames || []).length || 1} 組快照（更新 ${applyResult.appliedCount || 0} 項${skippedNote}）：${namesStr || '—'}`;
  bar.appendChild(msgSpan);

  const actGrp = document.createElement('div');
  actGrp.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';

  // 撤銷鈕 ↺ 一律置左（僅於實際更新 > 0 且具備還原備份時顯示）
  if ((applyResult.appliedCount || 0) > 0 && Array.isArray(_lastAutoApplyUndo) && _lastAutoApplyUndo.length > 0) {
    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'revert-btn';
    const undoLoc = L('app.snap_banner.btn_undo');
    undoBtn.textContent = (undoLoc && undoLoc !== 'app.snap_banner.btn_undo') ? undoLoc : '↺ 撤銷本次自動套用';
    undoBtn.onclick = () => {
      if (saveData && _lastAutoApplyUndo && typeof revertSnapshotUndoBackup === 'function') {
        revertSnapshotUndoBackup(saveData, _lastAutoApplyUndo, initialSaveData);
      }
      clearSnapshotAutoBanner();
      notifyDataChanged();
      updateChangesReviewBadge();
      updateSnapshotsBtnBadge();
    };
    actGrp.appendChild(undoBtn);
  }

  const mgrBtn = document.createElement('button');
  mgrBtn.type = 'button';
  mgrBtn.className = 'small-btn secondary';
  const mgrLoc = L('app.snap_banner.btn_manage');
  mgrBtn.textContent = (mgrLoc && mgrLoc !== 'app.snap_banner.btn_manage') ? mgrLoc : '📸 管理快照';
  mgrBtn.onclick = () => {
    if (typeof openSnapshotsModal === 'function') openSnapshotsModal();
  };
  actGrp.appendChild(mgrBtn);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'small-btn secondary';
  closeBtn.textContent = '✕';
  closeBtn.title = L('common.close');
  closeBtn.onclick = () => clearSnapshotAutoBanner();
  actGrp.appendChild(closeBtn);

  bar.appendChild(actGrp);
  bar.style.display = 'flex';
}

function runAutoApplySnapshotsOnLoad() {
  if (!saveData || typeof loadEditorGlobalPrefs !== 'function' || typeof getAutoApplySnapshots !== 'function') return;
  const prefs = loadEditorGlobalPrefs();
  if (!prefs.snapshotAutoApply) return;
  const autoSnaps = getAutoApplySnapshots();
  if (autoSnaps.length === 0) return;

  const execApply = (showBannerAfter) => {
    if (typeof applySnapshotsToSave !== 'function') return;
    const res = applySnapshotsToSave(saveData, autoSnaps, { fromAutoApply: true, initRoot: initialSaveData });
    notifyDataChanged();
    updateChangesReviewBadge();
    updateSnapshotsBtnBadge();
    if (showBannerAfter && (res.appliedCount > 0 || res.skippedCount > 0)) {
      showSnapshotAutoBanner(res);
    }
  };

  if (prefs.snapshotAutoReminderMode === 'confirm' && typeof openAutoApplyConfirmModal === 'function') {
    openAutoApplyConfirmModal(autoSnaps, () => execApply(true), () => {});
  } else if (prefs.snapshotAutoReminderMode === 'silent') {
    execApply(false);
  } else {
    execApply(true);
  }
}

updateSnapshotsBtnBadge();

if (changesReviewBtn) {
  changesReviewBtn.addEventListener('click', () => {
    if (typeof openSessionChangesModal === 'function') openSessionChangesModal();
  });
}

if (snapshotsBtn) {
  snapshotsBtn.addEventListener('click', () => {
    if (typeof openSnapshotsModal === 'function') openSnapshotsModal();
  });
}

revertAllBtn.addEventListener('click', async () => {
  await executeRevertAllChanges();
});

exportBtn.addEventListener('click', () => {
  if (!saveData) return;
  const globalPrefs = (typeof loadEditorGlobalPrefs === 'function') ? loadEditorGlobalPrefs() : null;
  if (globalPrefs?.confirmChangesBeforeExport && typeof openSessionChangesModal === 'function' && getSessionChangesCountFast() > 0) {
    openSessionChangesModal({ fromExportAttempt: true });
    return;
  }
  executeSaveFileExport();
});

function compareManKeys(a, b) {
  const na = parseInt(String(a).replace(/\D+/g, ''), 10);
  const nb = parseInt(String(b).replace(/\D+/g, ''), 10);
  if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
  return String(a).localeCompare(String(b));
}

// v4.12：getActiveManKeys / getGoneManKeys 統一由 js/logic/game_logic.js 單一事實來源提供（避免全域函式重複覆寫）

function getValidLastDynamicSubTab() {
  if (!saveData) return 'pc';
  if (lastDynamicSubTab === 'pc') return lastDynamicSubTab;
  if (lastDynamicSubTab.startsWith('hero:')) {
    const hKey = lastDynamicSubTab.split(':')[1];
    if (saveData.heroines?.[hKey]) return lastDynamicSubTab;
  } else if (lastDynamicSubTab.startsWith('man:')) {
    const mKey = lastDynamicSubTab.split(':')[1];
    if (saveData.men?.[mKey] && !saveData.men[mKey].gone) return lastDynamicSubTab;
  }
  return 'pc';
}

function _subLbl(key, fallback, vars = null) {
  const v = L(key, vars);
  if (v && v !== key) return v;
  let out = String(fallback || '');
  if (vars) {
    Object.entries(vars).forEach(([k, val]) => {
      out = out.replaceAll(`{${k}}`, String(val));
    });
  }
  return out;
}

function getSubNavItems(sec) {
  if (!saveData) return [];
  const items = [];
  if (sec === 'overview') {
    items.push({ id: 'status_board', label: L("sub.status_board"), extraClass: 'pc-sub' });
    items.push({ id: 'rel_graph', label: L("sub.rel_graph") });
    items.push({ id: 'rel_matrix', label: L("sub.rel_matrix") });
    items.push({ id: 'same_sex_overview', label: L("sub.same_sex_overview"), extraClass: 'man-sub' });
    items.push({ id: 'stats_charts', label: L("sub.stats_charts") });
  } else if (sec === 'characters') {
    items.push({ id: 'pc', label: `👤 ${saveData.pc?.name || L('common.pc_default')}`, extraClass: 'pc-sub' });
    getAllHeroineKeys().forEach(k => {
      items.push({ id: `hero:${k}`, label: `🎀 ${getHeroineName(k, true)}` });
    });
    getActiveManKeys().forEach(k => {
      items.push({ id: `man:${k}`, label: `🧑 ${saveData.men[k].name || k}`, extraClass: 'man-sub' });
    });
    const goneKeys = getGoneManKeys();
    if (goneKeys.length > 0) {
      items.push({
        id: 'gone_men',
        label: L('sub.gone_men', { n: goneKeys.length }),
        isAction: true,
        alignRight: true,
        onClick: () => openGoneMenModal()
      });
    }
  } else if (sec === 'intimacy') {
    items.push({ id: 'sex_detail', label: L("sub.sex_detail"), extraClass: 'pc-sub' });
    const pregCnt = (typeof listPregnancyAndChildRecords === 'function')
      ? listPregnancyAndChildRecords(saveData, initialSaveData).pregnantList.length
      : 0;
    const pregSuffix = pregCnt > 0 ? ` (${pregCnt})` : '';
    items.push({ id: 'pregnancy_mgr', label: `${_subLbl('sub.pregnancy_mgr', '🤰 懷孕與危險日管理')}${pregSuffix}`, extraClass: pregCnt > 0 ? 'pc-sub' : '' });
    const ogCnt = (typeof getOngoingSexCount === 'function') ? getOngoingSexCount(saveData) : Object.keys(saveData?.ongoing_sex || {}).length;
    const ogSuffix = ogCnt > 0 ? ` (${ogCnt})` : '';
    items.push({ id: 'ongoing_sex', label: `${_subLbl('sub.ongoing_sex', '🔥 進行中實況')}${ogSuffix}`, extraClass: ogCnt > 0 ? 'pc-sub' : '' });
  } else if (sec === 'influence') {
    const dateCount = (typeof collectAllDatePlans === 'function') ? collectAllDatePlans(saveData).length : 0;
    const drugTotal = (saveData.pc?.drug_log?.length || 0) + Object.keys(saveData.flags?.incense || {}).length;
    const photoTotal = (saveData.pc?.photos?.length || 0) + (saveData.pc?.spy_shots?.length || 0);
    const manOkCnt = (typeof countTotalManOkPermissions === 'function') ? countTotalManOkPermissions(saveData) : 0;
    const manOkSuffix = manOkCnt > 0 ? ` (${manOkCnt})` : '';
    const hypSummary = (typeof getHypnoDeviceSummary === 'function') ? getHypnoDeviceSummary(saveData, initialSaveData) : null;
    const hypActive = hypSummary ? hypSummary.activeHeroCount : 0;
    const hypStage = hypSummary ? hypSummary.stage : 0;
    const hypSuffix = hypActive > 0 ? ` (${hypActive})` : (hypStage > 0 ? ` (S${hypStage})` : '');
    items.push({ id: 'intel_lib', label: L("sub.intel_lib"), extraClass: 'pc-sub' });
    items.push({ id: 'dates_mgr', label: _subLbl('sub.dates_mgr', '📅 約會排程 ({n})', { n: dateCount }), extraClass: dateCount > 0 ? 'pc-sub' : '' });
    items.push({ id: 'drug_log', label: L("sub.drug_log", { n: drugTotal }) });
    items.push({ id: 'photos_mgr', label: L("sub.photos_mgr", { n: photoTotal }) });
    items.push({ id: 'man_ok_mgr', label: `${_subLbl('sub.man_ok_mgr', '🤝 出借許可')}${manOkSuffix}` });
    items.push({ id: 'hypno_mgr', label: `${_subLbl('sub.hypno_mgr', '🌀 催眠系統')}${hypSuffix}`, extraClass: hypActive > 0 ? 'pc-sub' : '' });
  } else if (sec === 'map') {
    items.push({ id: 'visual_map', label: L("sub.visual_map"), extraClass: 'pc-sub' });
    items.push({ id: 'housing_mgr', label: _subLbl('sub.housing_mgr', '🏠 住房・同居與請離') });
    items.push({ id: 'estate_mgr', label: _subLbl('sub.estate_mgr', '🏯 宅邸改裝與生活費') });
  } else if (sec === 'design') {
    items.push({ id: 'men_matrix', label: L("sub.men_matrix"), extraClass: 'man-sub' });
    items.push({ id: 'hero_matrix', label: L("sub.hero_matrix") });
    items.push({ id: 'recruits', label: L("sub.recruits"), extraClass: 'pc-sub' });
  } else if (sec === 'system') {
    items.push({ id: 'sys_rules', label: L("sub.sys_rules"), extraClass: 'pc-sub' });
    items.push({ id: 'sys_events', label: _subLbl('sub.sys_events', '📅 特殊日期事件') });
    const isModernAch = (typeof hasLegacyTitleSystem === 'function') ? !hasLegacyTitleSystem(saveData) : true;
    items.push({
      id: 'sys_titles',
      label: isModernAch
        ? _subLbl('sub.sys_achievements', '🏆 成就與心得')
        : _subLbl('sub.sys_titles', '🏅 稱號與心得')
    });
    const endCnt = (typeof getEndingsCount === 'function') ? getEndingsCount(saveData) : Object.keys(saveData?.ends || {}).length;
    const endSuffix = endCnt > 0 ? ` (${endCnt})` : '';
    items.push({
      id: 'sys_endings',
      label: `${_subLbl('sub.sys_endings', '🎬 結局紀錄')}${endSuffix}`,
      extraClass: endCnt > 0 ? 'pc-sub' : ''
    });
    items.push({ id: 'save_diff', label: L("sub.save_diff") });
  } else if (sec === 'external') {
    const orbBadgeTotal = (saveData.orbs?.length || 0) + (typeof getExternalOrbPoolCount === 'function' ? getExternalOrbPoolCount() : 0);
    items.push({ id: 'orbs_mgr', label: L("sub.orbs_mgr", { n: orbBadgeTotal }) });
    let progSuffix = '';
    if (typeof hasProgressData === 'function' && hasProgressData() && typeof summarizeProgressData === 'function') {
      const sum = summarizeProgressData();
      if (sum) {
        const flags = [];
        if (sum.galleryAll) flags.push('✨');
        if (sum.hasChanges) flags.push('*');
        progSuffix = flags.length > 0 ? ` ${flags.join('')}` : ' ●';
      }
    }
    items.push({ id: 'progress_mgr', label: `${_subLbl('sub.progress_mgr', '🗂️ 跨周目進度檔')}${progSuffix}`, extraClass: 'pc-sub' });
  } else if (sec === 'lab') {
    items.push({ id: 'lab_scenarios', label: _subLbl('sub.lab_scenarios', '🎬 情境設定') });
    if (typeof isLabSandboxEnabled === 'function' && isLabSandboxEnabled()) {
      items.push({ id: 'lab_sandbox', label: _subLbl('sub.lab_sandbox', '🔬 實機測試沙盒'), extraClass: 'pc-sub' });
    }
  }
  return items;
}

// 全域鍵盤快捷鍵：1~9 切換九大主分頁、Q/E 循環子分頁、Esc 關閉彈窗與設定浮層
document.addEventListener('keydown', (e) => {
  if (typeof isGlobalDialogOpen === 'function' && isGlobalDialogOpen()) return;
  const modalOpen = Boolean(activeModalRenderer);
  if (e.key === 'Escape') {
    const pop = document.getElementById('uiPrefsPopover');
    if (pop && pop.style.display !== 'none') {
      const returnToPrefsBtn = pop.contains(document.activeElement);
      closeUiPrefsPopover();
      if (returnToPrefsBtn) {
        const prefsBtn = document.getElementById('uiPrefsBtn');
        if (prefsBtn && typeof prefsBtn.focus === 'function') prefsBtn.focus();
      }
      return;
    }
    if (modalOpen) {
      closeModal();
      return;
    }
    const escTag = (e.target?.tagName || '').toLowerCase();
    if (
      escTag !== 'input' && escTag !== 'textarea' && escTag !== 'select' &&
      currentSection === 'external' && currentSubTab === 'orbs_mgr' &&
      typeof isOrbViewerActive === 'function' && isOrbViewerActive() &&
      typeof closeOrbViewer === 'function'
    ) {
      closeOrbViewer();
      renderEditor();
      return;
    }
  }
  if (!saveData || modalOpen || e.ctrlKey || e.altKey || e.metaKey) return;
  const tag = (e.target?.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;

  const keyLow = e.key.toLowerCase();
  if (keyLow === 'q') {
    cycleSubTab(-1);
    return;
  }
  if (keyLow === 'e') {
    cycleSubTab(1);
    return;
  }

  const num = parseInt(e.key, 10);
  if (num >= 1 && num <= MAIN_SECTION_ORDER.length) {
    switchSection(MAIN_SECTION_ORDER[num - 1]);
  }
});

// 舊路由相容防呆別名轉接表（保護冷門或外部跳轉零斷裂）
function normalizeSectionRoute(sec, sub = null) {
  let s = sec;
  let t = sub;
  if (s === 'dynamic') {
    if (t === 'macros') {
      s = 'lab';
      t = 'lab_scenarios';
    } else {
      s = 'characters';
    }
  } else if (s === 'compare') {
    s = 'design';
  } else if (s === 'audit') {
    if (t === 'sex_detail') {
      s = 'intimacy';
    } else if (t === 'save_diff') {
      s = 'system';
    } else if (t === 'timeline' || t === 'dialogue') {
      s = 'overview';
      t = 'stats_charts';
    } else {
      s = 'influence';
      if (!t) t = 'intel_lib';
    }
  } else if (s === 'world') {
    if (t === 'sys_rules') {
      s = 'system';
    } else {
      s = 'map';
      if (!t) t = 'visual_map';
    }
  } else if (s === 'collection') {
    if (t === 'photos_mgr') {
      s = 'influence';
    } else {
      s = 'external';
      if (!t) t = 'orbs_mgr';
    }
  } else if (s === 'external' && t === 'options_mgr') {
    s = 'system';
    t = 'sys_rules';
  } else if (s === 'design' && t === 'pc_design') {
    s = 'characters';
    t = 'pc';
  } else if (s === 'lab' && t === 'lab_macros') {
    t = 'lab_scenarios';
  }
  return { sec: s, sub: t };
}

function switchSection(sec, sub = null) {
  const norm = normalizeSectionRoute(sec, sub);
  sec = norm.sec;
  sub = norm.sub;

  const defaultSubs = {
    overview: 'status_board',
    characters: getValidLastDynamicSubTab(),
    intimacy: 'sex_detail',
    influence: 'intel_lib',
    map: 'visual_map',
    design: 'men_matrix',
    system: 'sys_rules',
    external: 'orbs_mgr',
    lab: 'lab_scenarios'
  };
  const nextSec = defaultSubs[sec] ? sec : 'overview';
  const nextSub = sub || defaultSubs[nextSec];
  if (
    currentSection === 'external' && nextSec === 'external' &&
    currentSubTab === 'orbs_mgr' && nextSub === 'orbs_mgr' &&
    typeof isOrbViewerActive === 'function' && isOrbViewerActive() &&
    typeof closeOrbViewer === 'function' && !sub
  ) {
    closeOrbViewer();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  currentSection = nextSec;
  currentSubTab = nextSub;
  if (currentSection === 'lab' && currentSubTab === 'lab_sandbox' && typeof isLabSandboxEnabled === 'function' && !isLabSandboxEnabled()) {
    currentSubTab = 'lab_scenarios';
  }
  if (currentSection === 'characters' && currentSubTab) lastDynamicSubTab = currentSubTab;
  document.querySelectorAll('.nav-btn').forEach(b => {
    const isActive = Boolean(b.dataset.sec && b.dataset.sec === currentSection);
    b.classList.toggle('active', isActive);
    if (isActive) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  renderSubNav();
  renderEditor();
}

function jumpToCharacter(subKey) {
  switchSection('characters', subKey);
}

// 全站角色連結事件委派（涵蓋 #editorArea 與 #globalModalBody，取代內嵌 onclick 並支援鍵盤 Enter / Space）
async function _triggerJumpCharElement(el) {
  const target = el?.dataset?.jumpChar;
  if (!target) return;
  if (el.dataset.closeModals === '1') {
    if (typeof closeAllModalsAsync === 'function') {
      if (!(await closeAllModalsAsync())) return;
    } else if (typeof closeAllModals === 'function') {
      if (closeAllModals() === false) return;
    }
  }
  jumpToCharacter(target);
}

(function initJumpCharDelegation() {
  const findTarget = (node) => {
    const baseEl = (node && typeof node.closest === 'function') ? node : node?.parentElement;
    if (!baseEl) return null;
    const link = baseEl.closest('[data-jump-char]');
    if (!link) return null;
    if (!link.closest('#editorArea, #globalModalBody')) return null;
    return link;
  };
  document.addEventListener('click', (e) => {
    const link = findTarget(e.target);
    if (!link) return;
    _triggerJumpCharElement(link);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const link = findTarget(e.target);
    if (!link) return;
    e.preventDefault();
    _triggerJumpCharElement(link);
  });
})();

function renderSubNav() {
  if (currentSection === 'lab' && currentSubTab === 'lab_macros') {
    currentSubTab = 'lab_scenarios';
  }
  subNav.innerHTML = '';
  const items = getSubNavItems(currentSection);

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isActiveSub = !item.isAction && currentSubTab === item.id;
    btn.className = `sub-btn ${item.extraClass || ''} ${isActiveSub ? 'active' : ''}`;
    if (isActiveSub) btn.setAttribute('aria-current', 'page');
    if (item.alignRight) btn.style.marginLeft = 'auto';
    btn.textContent = item.label;
    btn.onclick = () => {
      if (item.isAction && typeof item.onClick === 'function') {
        item.onClick();
        return;
      }
      if (
        currentSection === 'external' &&
        item.id === 'orbs_mgr' &&
        typeof isOrbViewerActive === 'function' && isOrbViewerActive() &&
        typeof closeOrbViewer === 'function'
      ) {
        closeOrbViewer();
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      currentSubTab = item.id;
      if (currentSection === 'characters') lastDynamicSubTab = item.id;
      renderSubNav();
      renderEditor();
    };
    subNav.appendChild(btn);
  });
}

function renderEditor() {
  if (!saveData) return;
  updateVersionWarnBanner();
  editorArea.innerHTML = '';

  if (currentSection === 'overview') {
    if (currentSubTab === 'rel_matrix') renderRelMatrixOverview(editorArea);
    else if (currentSubTab === 'status_board') renderStatusBoardOverview(editorArea);
    else if (currentSubTab === 'same_sex_overview') renderSameSexOverview(editorArea);
    else if (currentSubTab === 'rel_graph') renderRelGraphOverview(editorArea);
    else if (currentSubTab === 'stats_charts') renderStatsChartsOverview(editorArea);
  } else if (currentSection === 'characters') {
    if (currentSubTab === 'pc') renderPcEditor(editorArea);
    else if (currentSubTab.startsWith('hero:')) renderHeroineEditor(editorArea, currentSubTab.split(':')[1]);
    else if (currentSubTab.startsWith('man:')) renderManEditor(editorArea, currentSubTab.split(':')[1]);
  } else if (currentSection === 'intimacy') {
    if (currentSubTab === 'pregnancy_mgr' && typeof renderPregnancyTab === 'function') {
      renderPregnancyTab(editorArea);
    } else if (currentSubTab === 'ongoing_sex' && typeof renderOngoingSexTab === 'function') {
      renderOngoingSexTab(editorArea);
    } else if (typeof renderSexDetailAuditor === 'function') {
      renderSexDetailAuditor(editorArea);
    }
  } else if (currentSection === 'influence') {
    if (typeof renderInfluenceTab === 'function') renderInfluenceTab(editorArea);
  } else if (currentSection === 'map') {
    if (typeof renderMapSectionTab === 'function') renderMapSectionTab(editorArea);
    else renderFullWorldMapPage(editorArea);
  } else if (currentSection === 'design') {
    if (currentSubTab === 'men_matrix') renderMenCompareMatrix(editorArea);
    else if (currentSubTab === 'hero_matrix') renderHeroCompareMatrix(editorArea);
    else if (currentSubTab === 'recruits') renderRecruitsEditor(editorArea);
  } else if (currentSection === 'system') {
    if (typeof renderSystemTab === 'function') renderSystemTab(editorArea);
    else renderSysRulesEditor(editorArea);
  } else if (currentSection === 'external') {
    if (typeof renderExternalFilesTab === 'function') renderExternalFilesTab(editorArea);
    else renderOrbsManager(editorArea);
  } else if (currentSection === 'lab') {
    if (typeof renderLabTab === 'function') renderLabTab(editorArea);
    else if (typeof renderScenariosTab === 'function') renderScenariosTab(editorArea);
  }
}

function cycleSubTab(delta) {
  const items = getSubNavItems(currentSection).filter(it => !it.isAction);
  if (items.length <= 1) return;
  const curIdx = items.findIndex(it => it.id === currentSubTab);
  const nextIdx = curIdx === -1 ? 0 : (curIdx + delta + items.length) % items.length;
  currentSubTab = items[nextIdx].id;
  if (currentSection === 'characters') lastDynamicSubTab = currentSubTab;
  renderSubNav();
  renderEditor();
}
