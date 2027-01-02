// === 主分頁「🧪 實驗與情境」（tab_lab.js）：🎬 情境設定 ＋ 🔬 實機測試沙盒（JSON 多重搜尋 ＋ 路徑探針與安全實驗寫入） ===

let _labProbePath = 'flags';
let _labProbeDraft = '';
let _labProbeDraftPath = '';
let _labProbeStatus = null; // { kind: 'ok'|'err', msg: string }
let _labSearchQuery = '';
let _labSearchScope = 'ALL';
let _labSearchTarget = 'both';      // 'both' | 'path' | 'value'
let _labSearchValKind = 'all';      // 'all' | 'primitive' | 'container'
let _labSearchExcludeLogs = true;
let _labCopyBusy = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _labProbePath = 'flags';
    _labProbeDraft = '';
    _labProbeDraftPath = '';
    _labProbeStatus = null;
    _labSearchQuery = '';
    _labSearchScope = 'ALL';
    _labSearchTarget = 'both';
    _labSearchValKind = 'all';
    _labSearchExcludeLogs = true;
  });
}

function _labL(key, fallback, vars = null) {
  if (typeof L === 'function') {
    const val = L(key, vars);
    if (val && val !== key) return val;
  }
  let out = String(fallback || '');
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replaceAll(`{${k}}`, String(v));
    });
  }
  return out;
}

// 供 main.js 與設定中心連動：決定是否顯示「🔬 實機測試沙盒」子頁（預設隱藏）
function isLabSandboxEnabled() {
  if (typeof loadEditorGlobalPrefs === 'function') {
    const prefs = loadEditorGlobalPrefs();
    if (prefs && typeof prefs.showLabSandbox === 'boolean') {
      return prefs.showLabSandbox;
    }
  }
  return false;
}

const LAB_FORBIDDEN_SEGMENTS = new Set(['__proto__', 'prototype', 'constructor']);

function _parseLabPath(rawPath) {
  const clean = String(rawPath || '').trim().replace(/^\$\.?/, '').replace(/^\.+|\.+$/g, '');
  if (!clean) return { ok: true, segments: [] };
  const segs = clean.split('.').map(s => s.trim()).filter(Boolean);
  if (segs.some(s => LAB_FORBIDDEN_SEGMENTS.has(s))) {
    return { ok: false, error: _labL('lab.probe.err_proto', '路徑包含禁止存取之原型鍵名。'), segments: [] };
  }
  return { ok: true, segments: segs };
}

function _readLabPath(root, segments) {
  if (!root || typeof root !== 'object') return { exists: false, value: undefined };
  let cur = root;
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (cur === null || cur === undefined || typeof cur !== 'object') {
      return { exists: false, value: undefined };
    }
    if (Array.isArray(cur)) {
      const idx = Number(seg);
      if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length) {
        return { exists: false, value: undefined };
      }
      cur = cur[idx];
    } else {
      if (!Object.prototype.hasOwnProperty.call(cur, seg)) {
        return { exists: false, value: undefined };
      }
      cur = cur[seg];
    }
  }
  return { exists: true, value: cur };
}

function _writeLabPath(root, segments, nextVal) {
  if (!root || typeof root !== 'object' || segments.length === 0) {
    return { ok: false, error: _labL('lab.probe.err_root_write', '不可直接覆寫整個存檔根物件，請指定至少一層路徑鍵名。') };
  }
  let cur = root;
  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i];
    if (Array.isArray(cur)) {
      const idx = Number(seg);
      if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length || typeof cur[idx] !== 'object' || cur[idx] === null) {
        return { ok: false, error: `陣列索引「${seg}」無效或對應元素不是物件。` };
      }
      cur = cur[idx];
    } else {
      if (cur[seg] === undefined || cur[seg] === null) {
        cur[seg] = {};
      } else if (typeof cur[seg] !== 'object') {
        return { ok: false, error: `中繼路徑「${seg}」目前為純值（${typeof cur[seg]}），無法向下寫入子鍵。` };
      }
      cur = cur[seg];
    }
  }
  const leaf = segments[segments.length - 1];
  if (Array.isArray(cur)) {
    const idx = Number(leaf);
    if (!Number.isInteger(idx) || idx < 0 || idx > cur.length) {
      return { ok: false, error: `陣列目標索引「${leaf}」超出範圍（0～${cur.length}）。` };
    }
    cur[idx] = nextVal;
  } else {
    cur[leaf] = nextVal;
  }
  return { ok: true };
}

function _deleteLabPath(root, segments) {
  if (!root || typeof root !== 'object' || segments.length === 0) {
    return { ok: false, error: '請指定要刪除的具體鍵名路徑。' };
  }
  let cur = root;
  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i];
    if (cur === null || cur === undefined || typeof cur !== 'object') {
      return { ok: false, error: '目標路徑不存在。' };
    }
    cur = Array.isArray(cur) ? cur[Number(seg)] : cur[seg];
  }
  if (cur === null || cur === undefined || typeof cur !== 'object') {
    return { ok: false, error: '目標路徑不存在。' };
  }
  const leaf = segments[segments.length - 1];
  if (Array.isArray(cur)) {
    const idx = Number(leaf);
    if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length) {
      return { ok: false, error: '陣列索引不存在。' };
    }
    cur.splice(idx, 1);
    return { ok: true };
  }
  if (!Object.prototype.hasOwnProperty.call(cur, leaf)) {
    return { ok: false, error: '目標鍵名目前不存在於存檔中。' };
  }
  delete cur[leaf];
  return { ok: true };
}

function _describeJsValType(val) {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (Array.isArray(val)) return `array(${val.length})`;
  if (typeof val === 'object') return `object(${Object.keys(val).length})`;
  return typeof val;
}

function _copyLabTextSafe(text, btnEl) {
  if (_labCopyBusy) return;
  _labCopyBusy = true;
  const origTxt = btnEl ? btnEl.textContent : '';
  const done = (ok) => {
    if (btnEl) {
      btnEl.textContent = ok ? _labL('lab.copy_ok', '✅ 已複製') : _labL('lab.copy_fail', '❌ 複製失敗');
      setTimeout(() => {
        btnEl.textContent = origTxt;
        _labCopyBusy = false;
      }, 1100);
    } else {
      _labCopyBusy = false;
    }
  };
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(() => done(true)).catch(() => done(false));
  } else {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed; left:-9999px; top:0;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      done(Boolean(ok));
    } catch (_) {
      done(false);
    }
  }
}

// ==========================================
// 主分頁「🧪 實驗與情境」總路由入口
// ==========================================
function renderLabTab(area) {
  if (!saveData) return;
  const allowSandbox = isLabSandboxEnabled();
  if (currentSubTab === 'lab_sandbox' && allowSandbox) {
    renderLabSandboxTab(area);
    return;
  }
  if (typeof renderScenariosTab === 'function') {
    renderScenariosTab(area);
  } else if (typeof renderScenarioMacrosTab === 'function') {
    renderScenarioMacrosTab(area);
  }
}

// ==========================================
// 子分頁 2：🔬 實機測試沙盒（全存檔多重搜尋 ＋ JSON 路徑即時探針與安全實驗寫入）
// ==========================================
function renderLabSandboxTab(area) {
  const wrap = document.createElement('div');
  wrap.className = 'lab-sandbox-wrap';

  const banner = document.createElement('div');
  banner.className = 'changes-preview-note';
  banner.style.marginBottom = '14px';
  const bTitle = document.createElement('strong');
  bTitle.textContent = _labL('lab.sandbox.banner_title', '🔬 實機測試沙盒（開發與實驗工坊）');
  const bDesc = document.createElement('span');
  bDesc.textContent = _labL(
    'lab.sandbox.banner_desc',
    '純瀏覽零存檔汙染；本區與全站進階／實驗項目的中文名稱與說明部分係依存檔結構推估，可能與遊戲實際作用略有出入，修改未驗證數值前建議保留存檔備份。凡於此頁執行的實驗寫入皆可於「📋 本次異動確認」單項 ↺ 還原。'
  );
  banner.append(bTitle, document.createTextNode('：'), bDesc);
  wrap.appendChild(banner);

  // 上方卡片：全存檔 JSON 多重條件即時搜尋
  wrap.appendChild(_buildLabJsonSearchCard());

  // 下方卡片：JSON 路徑即時探針、麵包屑下鑽與安全實驗寫入
  wrap.appendChild(_buildLabJsonProbeCard());

  area.appendChild(wrap);
}

// ------------------------------------------
// 卡片 1：🔎 全存檔 JSON 多重搜尋（AND / OR / -排除 / * 萬用字元 / 範圍與降噪）
// ------------------------------------------
function _buildLabJsonSearchCard() {
  const card = document.createElement('div');
  card.className = 'card lab-tool-card';

  const h3 = document.createElement('h3');
  const hLeft = document.createElement('span');
  hLeft.textContent = _labL('lab.search.title', '🔎 全存檔 JSON 多重搜尋');
  const cntBadge = document.createElement('span');
  cntBadge.className = 'mini-tag info';
  cntBadge.style.display = 'none';
  h3.append(hLeft, cntBadge);
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = _labL(
    'lab.search.hint',
    '支援多重條件即時搜尋：空格＝AND 交集、| 或逗號＝OR 聯集、-關鍵字＝排除、*＝萬用字元路徑比對（例：heroines.*.exp_past、reimu preg、affection|mood -log）。點選命中列可直接帶入下方探針檢視與編輯。'
  );
  card.appendChild(hint);

  // 搜尋輸入列（獨立不隨結果重繪，保護 IME 組字）
  const searchRow = document.createElement('div');
  searchRow.className = 'lab-probe-bar';

  const qInp = document.createElement('input');
  qInp.type = 'text';
  qInp.className = 'lab-probe-input';
  qInp.value = _labSearchQuery;
  qInp.placeholder = _labL('lab.search.input_ph', '輸入多重關鍵字（例：reimu preg、exp_past|birth_days、heroines.*.self.fertility、affection -man1）...');

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'small-btn secondary';
  clearBtn.textContent = _labL('lab.search.btn_clear', '✕ 清除');

  searchRow.append(qInp, clearBtn);
  card.appendChild(searchRow);

  // 篩選器列：頂層範圍 ＋ 比對目標 ＋ 型態 ＋ 日誌降噪
  const filterWrap = document.createElement('div');
  filterWrap.className = 'lab-search-filters';

  const makePillRow = (labelText, specs, getCur, setCur) => {
    const row = document.createElement('div');
    row.className = 'lab-filter-row';
    const lbl = document.createElement('span');
    lbl.className = 'lab-filter-lbl';
    lbl.textContent = labelText;
    const grp = document.createElement('div');
    grp.className = 'pill-group';
    const pills = new Map();
    specs.forEach(sp => {
      const p = document.createElement('span');
      p.className = `pill${getCur() === sp.id ? ' selected' : ''}`;
      p.textContent = sp.label;
      p.onclick = () => {
        setCur(sp.id);
        pills.forEach((el, id) => el.classList.toggle('selected', id === sp.id));
        renderSearchResultsOnly();
      };
      pills.set(sp.id, p);
      grp.appendChild(p);
    });
    row.append(lbl, grp);
    return { row, sync: () => pills.forEach((el, id) => el.classList.toggle('selected', id === getCur())) };
  };

  const scopeCtrl = makePillRow(
    _labL('lab.search.lbl_scope', '範圍'),
    [
      { id: 'ALL',      label: _labL('lab.search.scope_all', '全部') },
      { id: 'pc',       label: 'pc' },
      { id: 'heroines', label: 'heroines' },
      { id: 'men',      label: 'men' },
      { id: 'flags',    label: 'flags' },
      { id: 'rules',    label: 'rules' },
      { id: 'orbs',     label: 'orbs' },
      { id: 'other',    label: _labL('lab.search.scope_other', '其他') }
    ],
    () => _labSearchScope,
    (v) => { _labSearchScope = v; }
  );

  const targetCtrl = makePillRow(
    _labL('lab.search.lbl_target', '比對'),
    [
      { id: 'both',  label: _labL('lab.search.target_both', '路徑＋數值') },
      { id: 'path',  label: _labL('lab.search.target_path', '僅鍵名與路徑') },
      { id: 'value', label: _labL('lab.search.target_value', '僅數值') }
    ],
    () => _labSearchTarget,
    (v) => { _labSearchTarget = v; }
  );

  const kindCtrl = makePillRow(
    _labL('lab.search.lbl_kind', '型態'),
    [
      { id: 'all',       label: _labL('lab.search.kind_all', '全部') },
      { id: 'primitive', label: _labL('lab.search.kind_prim', '純值') },
      { id: 'container', label: _labL('lab.search.kind_cont', '物件・陣列') }
    ],
    () => _labSearchValKind,
    (v) => { _labSearchValKind = v; }
  );

  // 排除大型日誌核取方塊
  const noiseRow = document.createElement('div');
  noiseRow.className = 'lab-filter-row';
  const noiseLbl = document.createElement('label');
  noiseLbl.className = 'progress-toggle-pill';
  noiseLbl.style.padding = '3px 9px';
  const noiseChk = document.createElement('input');
  noiseChk.type = 'checkbox';
  noiseChk.checked = _labSearchExcludeLogs;
  noiseChk.onchange = (e) => {
    _labSearchExcludeLogs = e.target.checked;
    renderSearchResultsOnly();
  };
  const noiseTxt = document.createElement('span');
  noiseTxt.textContent = _labL('lab.search.exclude_logs', '排除大型紀錄（log / men_log / sexlog / recent_log / danger_log）');
  noiseLbl.append(noiseChk, noiseTxt);
  noiseRow.appendChild(noiseLbl);

  filterWrap.append(scopeCtrl.row, targetCtrl.row, kindCtrl.row, noiseRow);
  card.appendChild(filterWrap);

  // 獨立結果容器
  const resultHost = document.createElement('div');
  resultHost.className = 'lab-search-results';
  card.appendChild(resultHost);

  const renderSearchResultsOnly = () => {
    resultHost.innerHTML = '';
    const hasFilter = Boolean(_labSearchQuery.trim() || _labSearchScope !== 'ALL');
    clearBtn.disabled = !hasFilter;

    if (!hasFilter) {
      cntBadge.style.display = 'none';
      const emptyBox = document.createElement('div');
      emptyBox.className = 'lab-search-empty';
      const promptLine = document.createElement('div');
      promptLine.style.marginBottom = '8px';
      promptLine.textContent = _labL('lab.search.empty_prompt', '請輸入關鍵字或點選上方範圍，也可以點擊下方範例立即試搜：');

      const exBar = document.createElement('div');
      exBar.className = 'pill-group';
      exBar.style.justifyContent = 'center';
      const firstHero = (typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys()[0] : '') || 'reimu';
      const examples = [
        { q: 'exp_past', tip: '搜尋所有角色過去經驗' },
        { q: 'heroines.*.self.fertility', tip: '萬用字元查全部女角受孕難易度' },
        { q: 'men.*.axes.*', tip: '萬用字元查全部房客六軸' },
        { q: `${firstHero} preg|birth_days`, tip: 'AND + OR 組合查詢' },
        { q: 'affection -man1', tip: '交集＋排除條件' },
        { q: 'pack.noncon', tip: '查催眠與非合意欄位' }
      ];
      examples.forEach(ex => {
        const p = document.createElement('span');
        p.className = 'pill';
        p.textContent = ex.q;
        p.title = ex.tip;
        p.onclick = () => {
          _labSearchQuery = ex.q;
          qInp.value = ex.q;
          renderSearchResultsOnly();
        };
        exBar.appendChild(p);
      });
      emptyBox.append(promptLine, exBar);
      resultHost.appendChild(emptyBox);
      return;
    }

    const res = (typeof searchSaveJsonTree === 'function')
      ? searchSaveJsonTree(saveData, _labSearchQuery, {
          scope: _labSearchScope,
          target: _labSearchTarget,
          valKind: _labSearchValKind,
          excludeLogs: _labSearchExcludeLogs,
          limit: 150
        })
      : { totalMatches: 0, capped: false, items: [] };

    cntBadge.style.display = 'inline-block';
    const totalDisp = res.capped ? `${res.totalMatches}+` : String(res.totalMatches);
    cntBadge.textContent = res.items.length < res.totalMatches
      ? _labL('lab.search.count_partial', '顯示 {shown} / 共 {total} 筆', { shown: res.items.length, total: totalDisp })
      : _labL('lab.search.count_exact', '共 {total} 筆', { total: totalDisp });

    if (res.items.length === 0) {
      const noHit = document.createElement('div');
      noHit.className = 'lab-search-empty';
      noHit.textContent = _labL('lab.search.no_hit', '目前搜尋條件下查無符合項目，可嘗試放寬條件或取消「排除大型紀錄」。');
      resultHost.appendChild(noHit);
      return;
    }

    const listWrap = document.createElement('div');
    listWrap.className = 'lab-search-list';

    const tbl = document.createElement('table');
    tbl.className = 'rel-table lab-search-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    [
      _labL('lab.search.th_scope', '範圍'),
      _labL('lab.search.th_path', '完整路徑'),
      _labL('lab.search.th_type', '型態'),
      _labL('lab.search.th_preview', '數值預覽'),
      _labL('lab.search.th_action', '操作')
    ].forEach(t => {
      const th = document.createElement('th');
      th.textContent = t;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    res.items.forEach(item => {
      const tr = document.createElement('tr');
      tr.className = 'lab-search-row';
      tr.onclick = () => {
        if (typeof window._labJumpProbeTo === 'function') window._labJumpProbeTo(item.path);
      };

      const tdS = document.createElement('td');
      const sTag = document.createElement('span');
      sTag.className = `mini-tag ${item.isContainer ? 'warn' : 'info'}`;
      sTag.textContent = item.scope;
      tdS.appendChild(sTag);

      const tdP = document.createElement('td');
      const pCode = document.createElement('code');
      pCode.className = 'lab-search-path-code';
      pCode.textContent = item.path;
      tdP.appendChild(pCode);

      const tdT = document.createElement('td');
      tdT.style.whiteSpace = 'nowrap';
      tdT.textContent = item.valType;

      const tdV = document.createElement('td');
      tdV.className = 'lab-search-val-cell';
      tdV.textContent = item.preview;

      const tdA = document.createElement('td');
      const jBtn = document.createElement('button');
      jBtn.type = 'button';
      jBtn.className = 'small-btn secondary';
      jBtn.textContent = _labL('lab.search.btn_probe', '🔍 探針');
      jBtn.onclick = (e) => {
        e.stopPropagation();
        if (typeof window._labJumpProbeTo === 'function') window._labJumpProbeTo(item.path);
      };
      tdA.appendChild(jBtn);

      tr.append(tdS, tdP, tdT, tdV, tdA);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    listWrap.appendChild(tbl);
    resultHost.appendChild(listWrap);

    if (res.totalMatches > res.items.length) {
      const moreNote = document.createElement('div');
      moreNote.className = 'lab-search-more';
      moreNote.textContent = _labL(
        'lab.search.more_hint',
        '（僅顯示前 {shown} 筆，共命中 {total} 筆；可再加輸入關鍵字或縮小範圍）',
        { shown: res.items.length, total: totalDisp }
      );
      resultHost.appendChild(moreNote);
    }
  };

  let debounceTimer = null;
  qInp.oninput = (e) => {
    _labSearchQuery = e.target.value;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      renderSearchResultsOnly();
    }, 110);
  };
  qInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      _labSearchQuery = qInp.value;
      renderSearchResultsOnly();
    }
  });
  clearBtn.onclick = () => {
    _labSearchQuery = '';
    _labSearchScope = 'ALL';
    qInp.value = '';
    scopeCtrl.sync();
    renderSearchResultsOnly();
  };

  renderSearchResultsOnly();
  return card;
}

// ------------------------------------------
// 卡片 2：🔍 JSON 路徑即時探針、麵包屑下鑽與安全實驗寫入
// ------------------------------------------
function _buildLabJsonProbeCard() {
  const card = document.createElement('div');
  card.className = 'card lab-tool-card';

  const h3 = document.createElement('h3');
  const h3Txt = document.createElement('span');
  h3Txt.textContent = _labL('lab.probe.title', '🔍 JSON 路徑即時探針與安全實驗寫入');
  h3.appendChild(h3Txt);
  card.appendChild(h3);

  const firstHero = (typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys()[0] : '') || 'reimu';
  const firstMan = (typeof getActiveManKeys === 'function' ? getActiveManKeys()[0] : '') || Object.keys(saveData?.men || {})[0] || '';
  const presets = [
    { lbl: 'flags', path: 'flags' },
    { lbl: 'rules', path: 'rules' },
    { lbl: 'pc', path: 'pc' },
    { lbl: 'pack.noncon', path: 'pack.noncon' },
    { lbl: 'ongoing_sex', path: 'ongoing_sex' },
    { lbl: `${firstHero}.self`, path: `heroines.${firstHero}.self` },
    ...(firstMan ? [{ lbl: `${firstMan}.axes`, path: `men.${firstMan}.axes` }] : []),
    { lbl: 'mod_vars', path: 'mod_vars' },
    { lbl: 'content', path: 'content' }
  ];

  // 路徑輸入列（獨立不重繪整頁，維持 IME 焦點）
  const ctrlRow = document.createElement('div');
  ctrlRow.className = 'lab-probe-bar';

  const pathInp = document.createElement('input');
  pathInp.type = 'text';
  pathInp.className = 'lab-probe-input';
  pathInp.value = _labProbePath;
  pathInp.placeholder = _labL('lab.probe.path_ph', '輸入存檔路徑（例：heroines.reimu.pack.noncon、flags.today_event、mod_vars）');

  const inspectBtn = document.createElement('button');
  inspectBtn.type = 'button';
  inspectBtn.className = 'small-btn info-btn';
  inspectBtn.textContent = _labL('lab.probe.btn_inspect', '🔍 探測');

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'small-btn secondary';
  copyBtn.textContent = _labL('lab.probe.btn_copy', '📋 複製 JSON');

  ctrlRow.append(pathInp, inspectBtn, copyBtn);
  card.appendChild(ctrlRow);

  // 快捷路徑膠囊列
  const presetRow = document.createElement('div');
  presetRow.className = 'pill-group lab-preset-pills';
  presets.forEach(pr => {
    const p = document.createElement('span');
    p.className = 'pill';
    p.textContent = pr.lbl;
    p.title = pr.path;
    p.onclick = () => {
      _labProbePath = pr.path;
      _labProbeDraftPath = '';
      pathInp.value = pr.path;
      _labProbeStatus = null;
      renderProbeResultOnly();
    };
    presetRow.appendChild(p);
  });
  card.appendChild(presetRow);

  // 獨立結果容器
  const resultHost = document.createElement('div');
  card.appendChild(resultHost);

  const jumpToPath = (nextPath) => {
    _labProbePath = nextPath;
    _labProbeDraftPath = '';
    _labProbeStatus = null;
    pathInp.value = nextPath;
    renderProbeResultOnly();
  };

  const renderProbeResultOnly = () => {
    resultHost.innerHTML = '';
    const parsedPath = _parseLabPath(_labProbePath);
    if (!parsedPath.ok) {
      const err = document.createElement('div');
      err.className = 'mini-tag warn';
      err.textContent = `❌ ${parsedPath.error}`;
      resultHost.appendChild(err);
      return;
    }

    const res = _readLabPath(saveData, parsedPath.segments);
    const pretty = res.exists ? JSON.stringify(res.value, null, 2) : 'undefined（此路徑目前不存在於存檔中）';
    const pathDisplay = parsedPath.segments.length > 0 ? `$.${parsedPath.segments.join('.')}` : '$ (root)';

    // 互動麵包屑列（點擊任一層立即往回跳轉）
    const bcRow = document.createElement('div');
    bcRow.className = 'lab-breadcrumb';
    const rootBtn = document.createElement('button');
    rootBtn.type = 'button';
    rootBtn.className = `lab-bc-btn${parsedPath.segments.length === 0 ? ' is-current' : ''}`;
    rootBtn.textContent = '$';
    rootBtn.onclick = () => jumpToPath('');
    bcRow.appendChild(rootBtn);
    parsedPath.segments.forEach((seg, idx) => {
      const sep = document.createElement('span');
      sep.className = 'lab-bc-sep';
      sep.textContent = '›';
      bcRow.appendChild(sep);
      const b = document.createElement('button');
      b.type = 'button';
      const isLast = idx === parsedPath.segments.length - 1;
      b.className = `lab-bc-btn${isLast ? ' is-current' : ''}`;
      b.textContent = seg;
      const targetSub = parsedPath.segments.slice(0, idx + 1).join('.');
      b.onclick = () => jumpToPath(targetSub);
      bcRow.appendChild(b);
    });
    resultHost.appendChild(bcRow);

    const metaRow = document.createElement('div');
    metaRow.className = 'lab-probe-meta';

    const pCode = document.createElement('code');
    pCode.style.color = '#89b4fa';
    pCode.textContent = pathDisplay;

    const stTag = document.createElement('span');
    stTag.className = `mini-tag ${res.exists ? 'info' : 'warn'}`;
    stTag.textContent = res.exists
      ? `✓ 存在 · ${_describeJsValType(res.value)}`
      : '⚠️ 不存在（唯讀未寫入）';

    metaRow.append(pCode, stTag);
    if (_labProbeStatus) {
      const msgTag = document.createElement('span');
      msgTag.className = `mini-tag ${_labProbeStatus.kind === 'ok' ? 'info' : 'warn'}`;
      msgTag.textContent = _labProbeStatus.msg;
      metaRow.appendChild(msgTag);
    }
    resultHost.appendChild(metaRow);

    // 若目標為物件或非空陣列，提供一鍵下鑽子鍵膠囊
    if (res.exists && res.value && typeof res.value === 'object') {
      const isArr = Array.isArray(res.value);
      const childKeys = isArr
        ? res.value.map((_, i) => String(i))
        : Object.keys(res.value);
      if (childKeys.length > 0) {
        const maxShow = isArr ? 20 : 40;
        const childBox = document.createElement('div');
        childBox.className = 'lab-child-keys';
        const cLbl = document.createElement('span');
        cLbl.className = 'lab-filter-lbl';
        cLbl.textContent = _labL('lab.probe.child_keys_lbl', '子鍵快跳');
        childBox.appendChild(cLbl);

        const cGrp = document.createElement('div');
        cGrp.className = 'pill-group';
        childKeys.slice(0, maxShow).forEach(ck => {
          const cp = document.createElement('span');
          cp.className = 'pill';
          const cVal = isArr ? res.value[Number(ck)] : res.value[ck];
          const isSubObj = cVal && typeof cVal === 'object';
          cp.textContent = isSubObj ? `${ck} ▸` : ck;
          cp.title = `${_describeJsValType(cVal)}`;
          const nextSub = parsedPath.segments.length > 0
            ? `${parsedPath.segments.join('.')}.${ck}`
            : ck;
          cp.onclick = () => jumpToPath(nextSub);
          cGrp.appendChild(cp);
        });
        if (childKeys.length > maxShow) {
          const more = document.createElement('span');
          more.className = 'mini-tag';
          more.textContent = `+${childKeys.length - maxShow}`;
          cGrp.appendChild(more);
        }
        childBox.appendChild(cGrp);
        resultHost.appendChild(childBox);
      }
    }

    const pre = document.createElement('pre');
    pre.className = 'lab-probe-pre';
    pre.textContent = pretty.length > 40000
      ? pretty.slice(0, 40000) + `\n...（已截斷顯示，完整長度 ${pretty.length.toLocaleString()} 字元）`
      : pretty;
    resultHost.appendChild(pre);

    copyBtn.disabled = !res.exists;
    copyBtn.onclick = () => _copyLabTextSafe(pretty, copyBtn);

    // 可折疊實驗寫入／刪除面板（預設收合防誤觸）
    if (parsedPath.segments.length > 0) {
      const det = document.createElement('details');
      det.className = 'lab-write-details';
      const sumEl = document.createElement('summary');
      sumEl.textContent = _labL('lab.probe.write_summary', '✏️ 實驗性寫入／刪除此路徑（會計入 📋 本次異動確認並可 ↺ 還原）');
      det.appendChild(sumEl);

      const inner = document.createElement('div');
      inner.style.marginTop = '8px';

      const ta = document.createElement('textarea');
      ta.className = 'lab-probe-ta';
      ta.rows = 4;
      if (_labProbeDraftPath !== _labProbePath) {
        _labProbeDraft = res.exists ? JSON.stringify(res.value, null, 2) : 'true';
        _labProbeDraftPath = _labProbePath;
      }
      ta.value = _labProbeDraft;
      ta.placeholder = '輸入合法 JSON 值（例：true、123、"hello"、{"key": 1}、[]）';
      ta.oninput = (e) => { _labProbeDraft = e.target.value; };

      const wBtns = document.createElement('div');
      wBtns.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;';

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'small-btn green-btn';
      applyBtn.textContent = _labL('lab.probe.btn_write', '✏️ 套用實驗寫入');
      applyBtn.onclick = () => {
        let nextVal;
        try {
          nextVal = JSON.parse(ta.value);
        } catch (err) {
          _labProbeStatus = { kind: 'err', msg: `JSON 語法錯誤：${err.message}` };
          renderProbeResultOnly();
          return;
        }
        const wr = _writeLabPath(saveData, parsedPath.segments, nextVal);
        if (!wr.ok) {
          _labProbeStatus = { kind: 'err', msg: wr.error };
          renderProbeResultOnly();
          return;
        }
        _labProbeStatus = { kind: 'ok', msg: `✅ 已寫入 ${pathDisplay}` };
        _labProbeDraftPath = '';
        notifyDataChanged();
      };

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'small-btn danger-btn';
      delBtn.disabled = !res.exists;
      delBtn.textContent = _labL('lab.probe.btn_delete', '🗑️ 刪除此鍵');
      delBtn.onclick = async () => {
        if (!(await showConfirmDialog(`確定刪除存檔路徑「${pathDisplay}」嗎？（可於頂部「📋 本次異動確認」還原）`, { danger: true }))) return;
        const dr = _deleteLabPath(saveData, parsedPath.segments);
        if (!dr.ok) {
          _labProbeStatus = { kind: 'err', msg: dr.error };
          renderProbeResultOnly();
          return;
        }
        _labProbeStatus = { kind: 'ok', msg: `🗑️ 已刪除 ${pathDisplay}` };
        _labProbeDraftPath = '';
        notifyDataChanged();
      };

      wBtns.append(applyBtn, delBtn);
      inner.append(ta, wBtns);
      det.appendChild(inner);
      resultHost.appendChild(det);
    }
  };

  pathInp.oninput = (e) => { _labProbePath = e.target.value; };
  pathInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      _labProbePath = pathInp.value;
      _labProbeDraftPath = '';
      _labProbeStatus = null;
      renderProbeResultOnly();
    }
  });
  inspectBtn.onclick = () => {
    _labProbePath = pathInp.value;
    _labProbeDraftPath = '';
    _labProbeStatus = null;
    renderProbeResultOnly();
  };

  // 供多重搜尋卡片點擊列帶入探針
  card._jumpProbeTo = (nextPath) => {
    jumpToPath(nextPath);
    card.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  };
  window._labJumpProbeTo = card._jumpProbeTo;

  renderProbeResultOnly();
  return card;
}
