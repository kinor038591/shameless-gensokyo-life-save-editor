// === 主入口與五大分頁路由 (v4) ===

const fileInput = document.getElementById('fileInput');
const exportGroup = document.getElementById('exportGroup');
const exportFileNameInput = document.getElementById('exportFileName');
const exportBtn = document.getElementById('exportBtn');
const revertAllBtn = document.getElementById('revertAllBtn');
const mainNav = document.getElementById('mainNav');
const subNav = document.getElementById('subNav');
const editorArea = document.getElementById('editorArea');

applyStaticI18n();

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
        mainNav.style.display = 'flex';
        switchSection('collection', 'orbs_mgr');
        return;
      }

      originalFileName = file.name;
      saveData = parsed;
      initialSaveData = structuredClone(saveData);
      if (typeof resetMacroUndo === 'function') resetMacroUndo();
      if (typeof loadCycleAnchorForFile === 'function') {
        loadCycleAnchorForFile(file.name, Number(parsed?.day ?? 1));
      }

      exportGroup.style.display = 'inline-flex';
      exportFileNameInput.value = file.name;
      mainNav.style.display = 'flex';
      updateMetaBar(file.name);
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

let lastDynamicSubTab = 'pc';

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
  const items = [];
  if (currentSection === 'overview') {
    items.push({ id: 'status_board', label: L("sub.status_board"), extraClass: 'pc-sub' });
    items.push({ id: 'rel_graph', label: L("sub.rel_graph") });
    items.push({ id: 'rel_matrix', label: L("sub.rel_matrix") });
    items.push({ id: 'same_sex_overview', label: L("sub.same_sex_overview"), extraClass: 'man-sub' });
    items.push({ id: 'stats_charts', label: L("sub.stats_charts") });
  } else if (currentSection === 'dynamic') {
    items.push({ id: 'pc', label: `👤 ${saveData.pc?.name || 'PC'}`, extraClass: 'pc-sub' });
    Object.keys(HEROINE_NAMES).forEach(k => {
      if (saveData.heroines?.[k]) items.push({ id: `hero:${k}`, label: `🎀 ${getHeroineName(k, true)}` });
    });
    getActiveManKeys().forEach(k => {
      items.push({ id: `man:${k}`, label: `🧑 ${saveData.men[k].name || k}`, extraClass: 'man-sub' });
    });
  } else if (currentSection === 'compare') {
    items.push({ id: 'men_matrix', label: L("sub.men_matrix"), extraClass: 'man-sub' });
    items.push({ id: 'hero_matrix', label: L("sub.hero_matrix") });
    items.push({ id: 'recruits', label: L("sub.recruits"), extraClass: 'pc-sub' });
  } else if (currentSection === 'audit') {
    items.push({ id: 'sex_detail', label: L("sub.sex_detail") });
    items.push({ id: 'intel_lib', label: L("sub.intel_lib") });
    items.push({ id: 'drug_log', label: L("sub.drug_log", { n: saveData.pc?.drug_log?.length || 0 }) });
    items.push({ id: 'timeline', label: L("sub.timeline") });
    items.push({ id: 'dialogue', label: L("sub.dialogue") });
  } else if (currentSection === 'world') {
    items.push({ id: 'visual_map', label: L("sub.visual_map"), extraClass: 'pc-sub' });
    items.push({ id: 'sys_rules', label: L("sub.sys_rules") });
  } else if (currentSection === 'collection') {
    const photoTotal = (saveData.pc?.photos?.length || 0) + (saveData.pc?.spy_shots?.length || 0);
    items.push({ id: 'orbs_mgr', label: L("sub.orbs_mgr", { n: saveData.orbs?.length || 0 }) });
    items.push({ id: 'photos_mgr', label: L("sub.photos_mgr", { n: photoTotal }), extraClass: 'pc-sub' });
  }

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = `sub-btn ${item.extraClass || ''} ${currentSubTab === item.id ? 'active' : ''}`;
    btn.textContent = item.label;
    btn.onclick = () => {
      currentSubTab = item.id;
      if (currentSection === 'dynamic') lastDynamicSubTab = item.id;
      renderSubNav();
      renderEditor();
    };
    subNav.appendChild(btn);
  });

  if (currentSection === 'dynamic') {
    const macroBtn = document.createElement('button');
    macroBtn.className = `sub-btn ${currentSubTab === 'macros' ? 'active' : ''}`;
    macroBtn.style.marginLeft = 'auto';
    macroBtn.textContent = L('sub.macros');
    macroBtn.onclick = () => {
      currentSubTab = 'macros';
      lastDynamicSubTab = 'macros';
      renderSubNav();
      renderEditor();
    };
    subNav.appendChild(macroBtn);

    const goneKeys = getGoneManKeys();
    if (goneKeys.length > 0) {
      const goneBtn = document.createElement('button');
      goneBtn.className = 'sub-btn';
      goneBtn.textContent = L('sub.gone_men', { n: goneKeys.length });
      goneBtn.onclick = () => openGoneMenModal();
      subNav.appendChild(goneBtn);
    }
  }
}

function renderEditor() {
  if (!saveData) return;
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