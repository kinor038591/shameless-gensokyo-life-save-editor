// === 主入口與六大分頁路由、顯示偏好設定與鍵盤快捷鍵 (v4.7) ===

const fileInput = document.getElementById('fileInput');
const exportGroup = document.getElementById('exportGroup');
const exportFileNameInput = document.getElementById('exportFileName');
const exportBtn = document.getElementById('exportBtn');
const revertAllBtn = document.getElementById('revertAllBtn');
const mainNav = document.getElementById('mainNav');
const subNav = document.getElementById('subNav');
const editorArea = document.getElementById('editorArea');

const MAIN_SECTION_ORDER = ['overview', 'dynamic', 'compare', 'audit', 'world', 'collection'];
const UI_PREFS_STORAGE_KEY = 'sgl_editor_ui_prefs_v1';
const UI_PREFS_DEFAULT = { scale: 'md', density: 'normal', contrast: 'normal' };
const UI_SCALE_VALID = new Set(['sm', 'md', 'lg', 'xl']);
const UI_DENSITY_VALID = new Set(['compact', 'normal', 'cozy']);
const UI_SCALE_FALLBACK_LABELS = { sm: '小', md: '中', lg: '大', xl: '特大' };

let versionWarnDismissed = false;
let lastDynamicSubTab = 'pc';

applyStaticI18n();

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
    const k = `ui.prefs.scale.${prefs.scale}`;
    const lbl = L(k);
    tagEl.textContent = (lbl && lbl !== k) ? lbl : (UI_SCALE_FALLBACK_LABELS[prefs.scale] || prefs.scale);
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

const langSelect = document.getElementById('langSelect');
if (langSelect) {
  langSelect.value = window.CURRENT_LANG_CODE || 'zh_tw';
  langSelect.addEventListener('change', (e) => {
    const nextLang = e.target.value;
    if (nextLang === window.CURRENT_LANG_CODE) return;
    if (saveData) {
      const nextDict = SUPPORTED_LANGS[nextLang]?.dict?.() || {};
      const nextMsg = nextDict['msg.confirm_lang_reload'];
      const curMsg = L('msg.confirm_lang_reload');
      const promptMsg = (nextMsg && nextMsg !== curMsg)
        ? `${nextMsg}\n\n${curMsg}`
        : curMsg;
      if (!confirm(promptMsg)) {
        langSelect.value = window.CURRENT_LANG_CODE || 'zh_tw';
        return;
      }
    }
    try { localStorage.setItem(LANG_STORAGE_KEY, nextLang); } catch (_) {}
    location.reload();
  });
}

if (!saveData && typeof renderWelcomeScreen === 'function') {
  renderWelcomeScreen(editorArea);
}

// --- 版本相容提醒條（version < 49 舊版封存引導 ／ version > MAX_VERIFIED_SAVE_VERSION 高版本提醒） ---
function buildLegacyVersionWarnHtml(ver, minVer, url) {
  const key = 'ver.legacy_warn_html';
  const loc = L(key, { ver, minVer, url });
  if (loc && loc !== key) return loc;

  const linkTag = `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#89b4fa; text-decoration:underline; font-weight:bold;">v4.5.1 Release</a>`;
  const lang = window.CURRENT_LANG_CODE || 'zh_tw';
  if (lang === 'zh_cn') {
    return `⚠️ 检测到旧版存档（Save <code>v${ver}</code>，低于本工具支持的 <code>v${minVer}</code> / Demo v0.14+）。本工具主线已停止兼容 Demo v0.13，继续编辑可能导致男角轴与心得结构异常；请改至 ${linkTag} 下载 Demo v0.13 专用离线封存版。`;
  }
  if (lang === 'ja') {
    return `⚠️ 旧バージョンのセーブデータ（Save <code>v${ver}</code>、対応下限 <code>v${minVer}</code> / 体験版 v0.14+ 未満）を検出しました。現行版は v0.13 互換を終了しているため、v0.13 セーブの編集には ${linkTag}（オフライン専用版）をご利用ください。`;
  }
  if (lang === 'en') {
    return `⚠️ Legacy save detected (Save <code>v${ver}</code>, below supported <code>v${minVer}</code> / Demo v0.14+). Demo v0.13 compatibility has been retired from the main branch—please download the dedicated offline archive at ${linkTag}.`;
  }
  if (lang === 'ko') {
    return `⚠️ 구버전 세이브(Save <code>v${ver}</code>, 지원 하한 <code>v${minVer}</code> / 체험판 v0.14+ 미만)가 감지되었습니다. 현행 버전은 v0.13 호환이 종료되었으므로 ${linkTag}에서 v0.13 전용 오프라인 버전을 이용해 주세요.`;
  }
  return `⚠️ 偵測到舊版存檔（Save <code>v${ver}</code>，低於本工具支援之 <code>v${minVer}</code> / Demo v0.14+）。主線已停止相容 Demo v0.13，繼續編輯可能造成房客軸與心得結構異常；請改至 ${linkTag} 下載 Demo v0.13 專用離線封存版。`;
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
    const minVer = typeof MIN_SUPPORTED_SAVE_VERSION !== 'undefined' ? MIN_SUPPORTED_SAVE_VERSION : 49;
    const relUrl = typeof LEGACY_V013_RELEASE_URL !== 'undefined'
      ? LEGACY_V013_RELEASE_URL
      : 'https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1';
    bar.style.borderLeftColor = '#f38ba8';
    bar.style.borderColor = 'rgba(243, 139, 168, 0.55)';
    bar.innerHTML = `<div class="ver-warn-text">${buildLegacyVersionWarnHtml(saveData.version, minVer, relUrl)}</div>`;
  } else {
    bar.style.borderLeftColor = '';
    bar.style.borderColor = '';
    bar.innerHTML = `<div class="ver-warn-text">${L('ver.high_warn_html', { ver: saveData.version, maxVer: MAX_VERIFIED_SAVE_VERSION })}</div>`;
  }

  const closeBtn = document.createElement('button');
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

function handleFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);

      if (!parsed.heroines && typeof loadExternalOrbJson === 'function' && loadExternalOrbJson(parsed, file.name)) {
        if (!saveData) {
          saveData = { heroines: {}, men: {}, pc: { name: L("common.pc_default") }, orbs: [] };
          initialSaveData = structuredClone(saveData);
        }
        versionWarnDismissed = false;
        mainNav.style.display = 'flex';
        updateVersionWarnBanner();
        switchSection('collection', 'orbs_mgr');
        return;
      }

      originalFileName = file.name;
      saveData = parsed;
      initialSaveData = structuredClone(saveData);
      versionWarnDismissed = false;
      if (typeof resetMacroUndo === 'function') resetMacroUndo();
      if (typeof loadCycleAnchorForFile === 'function') {
        loadCycleAnchorForFile(file.name, parsed);
      }

      exportGroup.style.display = 'inline-flex';
      exportFileNameInput.value = file.name;
      mainNav.style.display = 'flex';
      updateMetaBar(file.name);
      updateVersionWarnBanner();
      lastDynamicSubTab = 'pc';
      switchSection('overview', 'status_board');
    } catch (err) {
      alert(L("msg.json_parse_err", { err: err.message }));
    }
  };
  reader.readAsText(file);
}

fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));
document.body.addEventListener('dragover', (e) => e.preventDefault());
document.body.addEventListener('drop', (e) => {
  e.preventDefault();
  if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
});

revertAllBtn.addEventListener('click', () => {
  if (!initialSaveData) return;
  if (confirm(L("msg.confirm_revert_all"))) {
    saveData = structuredClone(initialSaveData);
    if (typeof resetMacroUndo === 'function') resetMacroUndo();
    notifyDataChanged();
  }
});

exportBtn.addEventListener('click', () => {
  if (!saveData) return;
  const outName = (exportFileNameInput.value || '').trim() || originalFileName;
  const blob = new Blob([JSON.stringify(saveData, null, "\t")], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = outName.endsWith('.json') ? outName : `${outName}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

function compareManKeys(a, b) {
  const na = parseInt(String(a).replace(/\D+/g, ''), 10);
  const nb = parseInt(String(b).replace(/\D+/g, ''), 10);
  if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
  return String(a).localeCompare(String(b));
}

function getActiveManKeys() {
  return Object.keys(saveData?.men || {})
    .filter(k => !saveData.men[k]?.gone)
    .sort(compareManKeys);
}

function getGoneManKeys() {
  return Object.keys(saveData?.men || {})
    .filter(k => Boolean(saveData.men[k]?.gone))
    .sort(compareManKeys);
}

function getValidLastDynamicSubTab() {
  if (!saveData) return 'pc';
  if (lastDynamicSubTab === 'pc' || lastDynamicSubTab === 'macros') return lastDynamicSubTab;
  if (lastDynamicSubTab.startsWith('hero:')) {
    const hKey = lastDynamicSubTab.split(':')[1];
    if (saveData.heroines?.[hKey]) return lastDynamicSubTab;
  } else if (lastDynamicSubTab.startsWith('man:')) {
    const mKey = lastDynamicSubTab.split(':')[1];
    if (saveData.men?.[mKey] && !saveData.men[mKey].gone) return lastDynamicSubTab;
  }
  return 'pc';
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
  } else if (sec === 'dynamic') {
    items.push({ id: 'pc', label: `👤 ${saveData.pc?.name || 'PC'}`, extraClass: 'pc-sub' });
    getAllHeroineKeys().forEach(k => {
      items.push({ id: `hero:${k}`, label: `🎀 ${getHeroineName(k, true)}` });
    });
    getActiveManKeys().forEach(k => {
      items.push({ id: `man:${k}`, label: `🧑 ${saveData.men[k].name || k}`, extraClass: 'man-sub' });
    });
    items.push({ id: 'macros', label: L('sub.macros'), alignRight: true });
    const goneKeys = getGoneManKeys();
    if (goneKeys.length > 0) {
      items.push({
        id: 'gone_men',
        label: L('sub.gone_men', { n: goneKeys.length }),
        isAction: true,
        onClick: () => openGoneMenModal()
      });
    }
  } else if (sec === 'compare') {
    items.push({ id: 'men_matrix', label: L("sub.men_matrix"), extraClass: 'man-sub' });
    items.push({ id: 'hero_matrix', label: L("sub.hero_matrix") });
    items.push({ id: 'recruits', label: L("sub.recruits"), extraClass: 'pc-sub' });
  } else if (sec === 'audit') {
    items.push({ id: 'sex_detail', label: L("sub.sex_detail") });
    items.push({ id: 'intel_lib', label: L("sub.intel_lib") });
    items.push({ id: 'drug_log', label: L("sub.drug_log", { n: saveData.pc?.drug_log?.length || 0 }) });
    items.push({ id: 'timeline', label: L("sub.timeline") });
    items.push({ id: 'dialogue', label: L("sub.dialogue") });
    items.push({ id: 'save_diff', label: L("sub.save_diff") });
  } else if (sec === 'world') {
    items.push({ id: 'visual_map', label: L("sub.visual_map"), extraClass: 'pc-sub' });
    items.push({ id: 'sys_rules', label: L("sub.sys_rules") });
  } else if (sec === 'collection') {
    const photoTotal = (saveData.pc?.photos?.length || 0) + (saveData.pc?.spy_shots?.length || 0);
    items.push({ id: 'orbs_mgr', label: L("sub.orbs_mgr", { n: saveData.orbs?.length || 0 }) });
    items.push({ id: 'photos_mgr', label: L("sub.photos_mgr", { n: photoTotal }), extraClass: 'pc-sub' });
  }
  return items;
}

// 全域鍵盤快捷鍵：1~6 切換六大主分頁、Q/E 循環子分頁、Esc 關閉彈窗與設定浮層
document.addEventListener('keydown', (e) => {
  const modalOpen = Boolean(activeModalRenderer);
  if (e.key === 'Escape') {
    const pop = document.getElementById('uiPrefsPopover');
    if (pop && pop.style.display !== 'none') {
      closeUiPrefsPopover();
      return;
    }
    if (modalOpen) {
      closeModal();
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

function switchSection(sec, sub = null) {
  const defaultSubs = {
    overview: 'status_board',
    dynamic: getValidLastDynamicSubTab(),
    compare: 'men_matrix',
    audit: 'sex_detail',
    world: 'visual_map',
    collection: 'orbs_mgr'
  };
  currentSection = sec;
  currentSubTab = sub || defaultSubs[sec];
  if (sec === 'dynamic' && currentSubTab) lastDynamicSubTab = currentSubTab;
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.sec === sec));
  renderSubNav();
  renderEditor();
}

function jumpToCharacter(subKey) {
  switchSection('dynamic', subKey);
}

function renderSubNav() {
  subNav.innerHTML = '';
  const items = getSubNavItems(currentSection);

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = `sub-btn ${item.extraClass || ''} ${!item.isAction && currentSubTab === item.id ? 'active' : ''}`;
    if (item.alignRight) btn.style.marginLeft = 'auto';
    btn.textContent = item.label;
    btn.onclick = () => {
      if (item.isAction && typeof item.onClick === 'function') {
        item.onClick();
        return;
      }
      currentSubTab = item.id;
      if (currentSection === 'dynamic') lastDynamicSubTab = item.id;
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
  } else if (currentSection === 'dynamic') {
    if (currentSubTab === 'pc') renderPcEditor(editorArea);
    else if (currentSubTab === 'macros') renderScenarioMacrosTab(editorArea);
    else if (currentSubTab.startsWith('hero:')) renderHeroineEditor(editorArea, currentSubTab.split(':')[1]);
    else if (currentSubTab.startsWith('man:')) renderManEditor(editorArea, currentSubTab.split(':')[1]);
  } else if (currentSection === 'compare') {
    if (currentSubTab === 'men_matrix') renderMenCompareMatrix(editorArea);
    else if (currentSubTab === 'hero_matrix') renderHeroCompareMatrix(editorArea);
    else if (currentSubTab === 'recruits') renderRecruitsEditor(editorArea);
  } else if (currentSection === 'audit') {
    renderHistoryAuditTab(editorArea);
  } else if (currentSection === 'world') {
    if (currentSubTab === 'visual_map') renderFullWorldMapPage(editorArea);
    else if (currentSubTab === 'sys_rules') renderSysRulesEditor(editorArea);
  } else if (currentSection === 'collection') {
    renderCollectionTab(editorArea);
  }
}

function cycleSubTab(delta) {
  const items = getSubNavItems(currentSection).filter(it => !it.isAction);
  if (items.length <= 1) return;
  const curIdx = items.findIndex(it => it.id === currentSubTab);
  const nextIdx = curIdx === -1 ? 0 : (curIdx + delta + items.length) % items.length;
  currentSubTab = items[nextIdx].id;
  if (currentSection === 'dynamic') lastDynamicSubTab = currentSubTab;
  renderSubNav();
  renderEditor();
}
