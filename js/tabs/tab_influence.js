// === 主分頁「🎭 關係手段」（tab_influence.js）：📅 約會排程、💊 用藥薰香、🕵️ 把柄流言與相片總路由 ===

let intelFilters = { holder: "ALL", actor: "ALL", about: "ALL", kind: "ALL", source: "ALL", sort: "day_desc" };

function openIntelHubForHolder(holderId = "ALL") {
  intelFilters = {
    holder: holderId || "ALL",
    actor: "ALL",
    about: "ALL",
    kind: "ALL",
    source: "ALL",
    sort: "day_desc"
  };
  if (typeof switchSection === 'function') {
    // 過渡期相容：Batch 5 啟用 'influence' 主分頁後自動走新路由，之前沿用 'audit'
    const targetSec = (typeof MAIN_SECTION_ORDER !== 'undefined' && Array.isArray(MAIN_SECTION_ORDER) && MAIN_SECTION_ORDER.includes('influence'))
      ? 'influence'
      : 'audit';
    switchSection(targetSec, 'intel_lib');
  }
}

// 換檔與全部復原時自動重置把柄與流言篩選狀態
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    intelFilters = { holder: "ALL", actor: "ALL", about: "ALL", kind: "ALL", source: "ALL", sort: "day_desc" };
  });
}

// 新主分頁「🎭 關係手段」總入口（Batch 5 正式接軌）
function renderInfluenceTab(area) {
  if (currentSubTab === "dates_mgr") {
    if (typeof renderDatePlansModalContent === 'function') {
      renderDatePlansModalContent(area, 'all', null, { embedded: true });
    }
  } else if (currentSubTab === "drug_log") {
    renderDrugLogEditor(area);
  } else if (currentSubTab === "intel_lib") {
    renderIntelEditor(area);
  } else if (currentSubTab === "photos_mgr") {
    if (typeof renderPhotosManager === 'function') renderPhotosManager(area);
  }
}

// 過渡期相容轉接（供 Batch 2～4 期間現有 main.js 呼叫，年表與台詞圖鑑已除役）
function renderHistoryAuditTab(area) {
  if (currentSubTab === "sex_detail") {
    if (typeof renderSexDetailAuditor === 'function') renderSexDetailAuditor(area);
  } else if (currentSubTab === "intel_lib") {
    renderIntelEditor(area);
  } else if (currentSubTab === "drug_log") {
    renderDrugLogEditor(area);
  } else if (currentSubTab === "save_diff") {
    if (typeof renderSaveDiffTab === 'function') renderSaveDiffTab(area);
  } else if (currentSubTab === "timeline" || currentSubTab === "dialogue") {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.color = 'var(--text-sub)';
    card.textContent = 'ℹ️ 「關係演變年表」與「已觸發台詞圖鑑」已於 v4.11 架構重整中除役（時間軸請改用「🏆 戰況排行與趨勢 ➔ 📈 泳道與趨勢」）。';
    area.appendChild(card);
  }
}

// ==========================================
// 子分頁 2：🕵️ 把柄與流言庫
// ==========================================
function renderIntelEditor(area) {
  const kCard = document.createElement('div');
  kCard.className = 'card';
  kCard.style.marginBottom = '16px';
  kCard.innerHTML = `<h3>${L('influence.intel.title')}</h3>`;

  const allEntries = [];
  const holdersSet = new Map([["ALL", L('influence.intel.all_holder')]]);
  const actorsSet = new Map([["ALL", L('influence.intel.all_actor')]]);
  const aboutsSet = new Map([["ALL", L('influence.intel.all_about')]]);
  const kindsSet = new Map([["ALL", L('influence.intel.all_kind')]]);
  const sourcesSet = new Map([["ALL", L('influence.intel.all_source')]]);

  const addEntries = (hId, hLabel, arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.length > 0) holdersSet.set(hId, hLabel);
    arr.forEach((item, idx) => {
      if (item.actor) actorsSet.set(item.actor, getActorDisplayName(item.actor));
      if (item.about) aboutsSet.set(item.about, getActorDisplayName(item.about));
      if (item.kind) kindsSet.set(item.kind, SPECIAL_EVENT_LABELS[item.kind] || item.kind);
      if (item.source) sourcesSet.set(item.source, SOURCE_LABELS[item.source] || item.source);
      allEntries.push({ hId, hLabel, item, arr, idx });
    });
  };

  if (saveData.pc?.knowledge) addEntries("pc", `👤 ${saveData.pc.name || L('common.pc_default')}`, saveData.pc.knowledge);
  getAllHeroineKeys().forEach(hKey => {
    if (saveData.heroines?.[hKey]?.knowledge) addEntries(hKey, `🎀 ${getHeroineName(hKey, true)}`, saveData.heroines[hKey].knowledge);
  });
  Object.keys(saveData.men || {}).forEach(mKey => {
    if (saveData.men[mKey]?.knowledge) addEntries(mKey, `🧑 ${saveData.men[mKey].name || mKey}`, saveData.men[mKey].knowledge);
  });

  // 防呆：切換存檔或刪光資料後，若原篩選值已不存在則自動回退為 ALL
  if (intelFilters.holder !== "ALL" && !holdersSet.has(intelFilters.holder)) intelFilters.holder = "ALL";
  if (intelFilters.actor !== "ALL" && !actorsSet.has(intelFilters.actor)) intelFilters.actor = "ALL";
  if (intelFilters.about !== "ALL" && !aboutsSet.has(intelFilters.about)) intelFilters.about = "ALL";
  if (intelFilters.kind !== "ALL" && !kindsSet.has(intelFilters.kind)) intelFilters.kind = "ALL";
  if (intelFilters.source !== "ALL" && !sourcesSet.has(intelFilters.source)) intelFilters.source = "ALL";

  const fGrid = document.createElement('div');
  fGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fill, minmax(160px, 1fr)); gap:8px; background:#11111b; padding:10px; border-radius:6px; border:1px solid #313244; margin-bottom:10px;';
  const makeSel = (label, key, mapObj, stateObj) => {
    const box = document.createElement('div');
    box.style.cssText = 'display:flex; flex-direction:column; gap:4px; font-size:0.78em; color:#a6adc8;';
    box.innerHTML = `<span>${label}</span>`;
    const sel = document.createElement('select');
    sel.style.width = '100%';
    mapObj.forEach((txt, val) => {
      const opt = document.createElement('option');
      opt.value = val; opt.textContent = txt;
      if (stateObj[key] === val) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = (e) => { stateObj[key] = e.target.value; renderEditor(); };
    box.appendChild(sel);
    return box;
  };

  fGrid.appendChild(makeSel(L('influence.intel.lbl_holder'), "holder", holdersSet, intelFilters));
  fGrid.appendChild(makeSel(L('influence.intel.lbl_actor'), "actor", actorsSet, intelFilters));
  fGrid.appendChild(makeSel(L('influence.intel.lbl_about'), "about", aboutsSet, intelFilters));
  fGrid.appendChild(makeSel(L('influence.intel.lbl_kind'), "kind", kindsSet, intelFilters));
  fGrid.appendChild(makeSel(L('influence.intel.lbl_source'), "source", sourcesSet, intelFilters));
  fGrid.appendChild(makeSel(L('influence.intel.lbl_sort'), "sort", new Map([
    ["day_desc", L('influence.intel.sort_desc')],
    ["day_asc", L('influence.intel.sort_asc')],
    ["holder", L('influence.intel.sort_holder')]
  ]), intelFilters));
  kCard.appendChild(fGrid);

  let filtered = allEntries.filter(e => {
    if (intelFilters.holder !== "ALL" && e.hId !== intelFilters.holder) return false;
    if (intelFilters.actor !== "ALL" && e.item.actor !== intelFilters.actor) return false;
    if (intelFilters.about !== "ALL" && e.item.about !== intelFilters.about) return false;
    if (intelFilters.kind !== "ALL" && e.item.kind !== intelFilters.kind) return false;
    if (intelFilters.source !== "ALL" && e.item.source !== intelFilters.source) return false;
    return true;
  });
  if (intelFilters.sort === "day_desc") filtered.sort((a, b) => (b.item.day || 0) - (a.item.day || 0));
  else if (intelFilters.sort === "day_asc") filtered.sort((a, b) => (a.item.day || 0) - (b.item.day || 0));
  else filtered.sort((a, b) => a.hId.localeCompare(b.hId));

  const kList = document.createElement('div');
  kList.style.cssText = 'max-height:380px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;';
  filtered.forEach(entry => {
    const { hLabel, item, arr, idx } = entry;
    const row = document.createElement('div');
    row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.83em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
    const kindLbl = SPECIAL_EVENT_LABELS[item.kind] || item.kind;
    const srcLbl = SOURCE_LABELS[item.source] || item.source;
    row.innerHTML = `<div>${L('influence.intel.row_html', {
      day: escapeHtml(item.day),
      holder: escapeHtml(hLabel),
      actor: escapeHtml(getActorDisplayName(item.actor)),
      about: escapeHtml(getActorDisplayName(item.about)),
      kind: escapeHtml(kindLbl),
      src: escapeHtml(srcLbl)
    })}</div>`;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'danger-btn'; del.textContent = L('common.btn_delete');
    del.onclick = () => { arr.splice(idx, 1); notifyDataChanged(); };
    row.appendChild(del);
    kList.appendChild(row);
  });
  if (filtered.length === 0) kList.innerHTML = `<div style="color:#7f849c;">${L('influence.intel.empty')}</div>`;
  kCard.appendChild(kList);
  area.appendChild(kCard);

  const rCard = document.createElement('div');
  rCard.className = 'card';
  rCard.innerHTML = `<h3>${L('influence.rumor.title')}</h3>`;
  const rumors = saveData.flags?.town_rumors || [];
  const rList = document.createElement('div');
  rList.style.cssText = 'max-height:320px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;';
  rumors.forEach((r, idx) => {
    const row = document.createElement('div');
    row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.83em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
    const kindLbl = SPECIAL_EVENT_LABELS[r.kind] || r.kind;
    row.innerHTML = `<div>${L('influence.rumor.row_html', {
      day: escapeHtml(r.day),
      actor: escapeHtml(getActorDisplayName(r.actor)),
      about: escapeHtml(getActorDisplayName(r.about)),
      kind: escapeHtml(kindLbl),
      power: escapeHtml(r.power)
    })}</div>`;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'danger-btn'; del.textContent = L('common.btn_delete');
    del.onclick = () => { rumors.splice(idx, 1); notifyDataChanged(); };
    row.appendChild(del);
    rList.appendChild(row);
  });
  if (rumors.length === 0) rList.innerHTML = `<div style="color:#7f849c;">${L('influence.rumor.empty')}</div>`;
  rCard.appendChild(rList);
  area.appendChild(rCard);
}

// ==========================================
// 子分頁 3：💊 用藥與薰香歷史 (pc.drug_log)
// ==========================================
function renderDrugLogEditor(area) {
  if (!saveData.pc) return;
  // B7B-BUG-08：唯讀回退空陣列，純瀏覽不建立 pc.drug_log
  const logs = Array.isArray(saveData.pc.drug_log) ? saveData.pc.drug_log : [];

  const card = document.createElement('div');
  card.className = 'card';

  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${escapeHtml(L('influence.drug.title', { n: logs.length }))}</span>`;

  if (logs.length > 0) {
    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'danger-btn';
    clrBtn.textContent = L('influence.drug.btn_clear');
    clrBtn.onclick = () => {
      if (confirm(L('influence.drug.confirm_clear', { n: logs.length }))) {
        saveData.pc.drug_log = [];
        notifyDataChanged();
      }
    };
    h3.appendChild(clrBtn);
  }
  card.appendChild(h3);

  const drugLabelMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i.label]));

  if (logs.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('influence.drug.empty');
    card.appendChild(empty);
  } else {
    const list = document.createElement('div');
    list.style.cssText = 'display:flex; flex-direction:column; gap:6px; max-height:480px; overflow-y:auto;';
    logs.forEach((item, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.84em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
      const dLbl = drugLabelMap.get(item.drug) || item.drug || L('influence.drug.unknown');
      const viaTeaLoc = L('influence.drug.via_tea');
      const viaMap = {
        incense: L('influence.drug.via_incense'),
        meal:    L('influence.drug.via_meal'),
        feed:    L('influence.drug.via_feed'),
        tea:     (viaTeaLoc && viaTeaLoc !== 'influence.drug.via_tea') ? viaTeaLoc : '茶飲'
      };
      const viaLbl = viaMap[item.via] || (item.via || L('influence.drug.via_direct'));
      row.innerHTML = `<div>${L('influence.drug.row_html', {
        daySlot: escapeHtml(L('common.day_slot', { day: item.day ?? '?', slot: item.slot ?? '?' })),
        actor: escapeHtml(getActorDisplayName(item.id)),
        drug: escapeHtml(dLbl),
        via: escapeHtml(viaLbl)
      })}</div>`;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'danger-btn'; del.textContent = L('common.btn_delete');
      del.onclick = () => { logs.splice(idx, 1); notifyDataChanged(); };
      row.appendChild(del);
      list.appendChild(row);
    });
    card.appendChild(list);
  }
  area.appendChild(card);
}
