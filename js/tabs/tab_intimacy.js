// === 主分頁「💕 親密與懷孕」（tab_intimacy.js）：🧹 經歷清理與還原（全女角殘留總表 ⇄ 純潔還原與定向抹除） ===

let _intimacyActiveView = 'traces'; // 'traces' | 'highlights' | 'cleanup'
let _tracesHeroFilter = 'ALL';
let _tracesCatFilter = 'ALL';
let _tracesSearch = '';
let _tracesSortBy = 'hero';         // 'hero' | 'category' | 'day'
let _tracesShowRawKeys = false;
let _hlOnlyNotable = false;

let _cleanupHeroKey = '';
let _cleanupActorKey = '';

let auditHeroineKey = '';

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _intimacyActiveView = 'traces';
    _tracesHeroFilter = 'ALL';
    _tracesCatFilter = 'ALL';
    _tracesSearch = '';
    _tracesSortBy = 'hero';
    _tracesShowRawKeys = false;
    _hlOnlyNotable = false;
    _cleanupHeroKey = '';
    _cleanupActorKey = '';
    auditHeroineKey = '';
  });
}

function _intL(key, fallback, vars = null) {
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

function _intActorLabel(aid) {
  if (!aid) return '—';
  if (typeof getActorDisplayName === 'function') return getActorDisplayName(aid);
  if (aid === 'pc') return saveData?.pc?.name || '主角';
  return saveData?.men?.[aid]?.name || aid;
}

function _intCatMeta(cat) {
  const map = {
    body_trace:  { label: _intL('intimacy.traces.cat_body', '💧 體表與現場痕跡'), cls: 'info' },
    trauma_lock: { label: _intL('intimacy.traces.cat_trauma', '⚠️ 強迫創傷與排斥'), cls: 'danger' },
    cheat_trace: { label: _intL('intimacy.traces.cat_cheat', '💔 出軌紀錄'), cls: 'warn' },
    lean_danger: { label: _intL('intimacy.traces.cat_lean', '🩸 身體傾向與危險期'), cls: '' }
  };
  return map[cat] || { label: cat, cls: '' };
}

function _intFormatResidualDesc(item) {
  const m = item.meta || {};
  const aName = item.actorKey ? _intActorLabel(item.actorKey) : '';
  const tName = item.targetKey ? _intActorLabel(item.targetKey) : '';
  switch (item.kind) {
    case 'cum_left':
      return _intL('intimacy.traces.desc_cum_left', '體內殘留精液（次數 {n}）', { n: m.amount });
    case 'mark':
      return _intL('intimacy.traces.desc_mark', '身上標記／吻痕（{seen}）', {
        seen: m.seen ? _intL('intimacy.traces.seen_yes', '已發現') : _intL('intimacy.traces.seen_no', '未發現')
      });
    case 'sleep_trace':
      return _intL('intimacy.traces.desc_sleep_trace', '醒來察覺異常痕跡（{drunk}）', {
        drunk: m.drunk ? _intL('intimacy.traces.drunk_yes', '醉倒') : _intL('intimacy.traces.drunk_no', '睡眠')
      });
    case 'forced_by':
      return _intL('intimacy.traces.desc_forced_by', '遭受強迫對象紀錄');
    case 'assaulted':
      return _intL('intimacy.traces.desc_assaulted', '受襲警戒狀態（剩餘 {d} 天）', { d: m.days || 0 });
    case 'spite_days':
      return _intL('intimacy.traces.desc_spite', '怨恨冷戰期（剩餘 {d} 天）', { d: m.days || 0 });
    case 'heartbroken_days':
      return _intL('intimacy.traces.desc_heartbroken', '心碎低落期（剩餘 {d} 天）', { d: m.days || 0 });
    case 'remembered_assaults':
      return _intL('intimacy.traces.desc_rem_assaults', '記憶中遭強迫次數：{n} 次', { n: m.count || 0 });
    case 'remembered_coercions':
      return _intL('intimacy.traces.desc_rem_coercions', '記憶中遭脅迫次數：{n} 次', { n: m.count || 0 });
    case 'repelled_day':
      return _intL('intimacy.traces.desc_repelled', '排斥拒絕紀錄日');
    case 'foul':
      return _intL('intimacy.traces.desc_foul', '非合意親密紀錄（趁睡／灌醉／催眠／強迫）');
    case 'broken_promise':
      return _intL('intimacy.traces.desc_broken_promise', '親密違約／失信紀錄（{n} 次，如偷拔套被發現）', { n: m.count || 0 });
    case 'hypno_quarrel_day':
      return _intL('intimacy.traces.desc_hypno_quarrel', '催眠命令吵架紀錄日');
    case 'cheat_days':
      return _intL('intimacy.traces.desc_cheat_days', '對 {actor} 隱瞞與 {other} 出軌日', { actor: aName, other: tName });
    case 'cheat_ok':
      return _intL('intimacy.traces.desc_cheat_ok', '{actor} 已原諒與 {other} 之出軌', { actor: aName, other: tName });
    case 'cheat_confronted':
      return _intL('intimacy.traces.desc_cheat_confronted', '出軌攤牌紀錄（選擇：{choice}）', { choice: m.choice || '-' });
    case 'cheat_open':
      return _intL('intimacy.traces.desc_cheat_open', '已公開承認出軌');
    case 'last_cheat_day':
      return _intL('intimacy.traces.desc_last_cheat_day', '最近出軌紀錄日');
    case 'body_lean':
      return _intL('intimacy.traces.desc_body_lean', '身體傾向對象');
    case 'danger_log':
      return _intL('intimacy.traces.desc_danger_log', '危險期行為：方式 {way} · {aware}', {
        way: m.way || '-',
        aware: m.aware ? _intL('intimacy.traces.aware_yes', '有意識') : _intL('intimacy.traces.aware_no', '無意識')
      });
    default:
      return item.keyPath || item.kind;
  }
}

// ==========================================
// 視角 1：🧼 殘留與特殊狀態清理（全女角可篩選排序總表，IME 安全）
// ==========================================
function _renderTracesSubView(wrap) {
  const allRows = (typeof collectAllHeroineResidualStates === 'function')
    ? collectAllHeroineResidualStates(saveData)
    : [];
  const hKeys = (typeof getAllHeroineKeys === 'function') ? getAllHeroineKeys(saveData) : Object.keys(saveData?.heroines || {});

  const card = document.createElement('div');
  card.className = 'card';

  const h3 = document.createElement('h3');
  const hTitle = document.createElement('span');
  hTitle.textContent = _intL('intimacy.traces.title', '🧼 全女角殘留與特殊狀態清理（共 {n} 項）', { n: allRows.length });
  h3.appendChild(hTitle);
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.style.marginBottom = '10px';
  hint.textContent = _intL(
    'intimacy.traces.hint',
    '自動掃描全體女角目前會實際影響對話、好感或立繪的特殊殘留（體表痕跡、強迫創傷、出軌紀錄、身體傾向與危險期）；單項清除不動累計總次數與已成形關係。'
  );
  card.appendChild(hint);

  const filterBar = document.createElement('div');
  filterBar.className = 'intimacy-filter-bar';

  const heroSel = document.createElement('select');
  heroSel.className = 'w-sel-auto';
  const hOptAll = document.createElement('option');
  hOptAll.value = 'ALL';
  hOptAll.textContent = _intL('intimacy.traces.filter_all_hero', '全部女角 ({n})', { n: allRows.length });
  if (_tracesHeroFilter === 'ALL') hOptAll.selected = true;
  heroSel.appendChild(hOptAll);

  const cntByHero = {};
  allRows.forEach(r => { cntByHero[r.hKey] = (cntByHero[r.hKey] || 0) + 1; });
  hKeys.forEach(hk => {
    const cnt = cntByHero[hk] || 0;
    const o = document.createElement('option');
    o.value = hk;
    o.textContent = `🎀 ${getHeroineName(hk, true)} (${cnt})`;
    if (_tracesHeroFilter === hk) o.selected = true;
    heroSel.appendChild(o);
  });

  const catPills = document.createElement('div');
  catPills.className = 'pill-group';
  const catBtnMap = new Map();
  const cntByCat = {};
  allRows.forEach(r => { cntByCat[r.category] = (cntByCat[r.category] || 0) + 1; });

  const catDefs = [
    { id: 'ALL',         label: _intL('intimacy.traces.cat_all', '全部 ({n})', { n: allRows.length }) },
    { id: 'body_trace',  label: `${_intL('intimacy.traces.cat_body', '💧 體表與現場痕跡')} (${cntByCat.body_trace || 0})` },
    { id: 'trauma_lock', label: `${_intL('intimacy.traces.cat_trauma', '⚠️ 強迫創傷與排斥')} (${cntByCat.trauma_lock || 0})` },
    { id: 'cheat_trace', label: `${_intL('intimacy.traces.cat_cheat', '💔 出軌紀錄')} (${cntByCat.cheat_trace || 0})` },
    { id: 'lean_danger', label: `${_intL('intimacy.traces.cat_lean', '🩸 身體傾向與危險期')} (${cntByCat.lean_danger || 0})` }
  ];

  const searchInp = document.createElement('input');
  searchInp.type = 'text';
  searchInp.className = 'w-sel-sm';
  searchInp.style.flex = '1 1 180px';
  searchInp.value = _tracesSearch;
  searchInp.placeholder = _intL('intimacy.traces.search_ph', '搜尋女角、對象、狀態或鍵名...');

  const sortSel = document.createElement('select');
  sortSel.className = 'w-sel-auto';
  [
    ['hero',     _intL('intimacy.traces.sort_hero', '排序：依女角')],
    ['category', _intL('intimacy.traces.sort_cat', '排序：依類別')],
    ['day',      _intL('intimacy.traces.sort_day', '排序：依發生日 (新→舊)')]
  ].forEach(([v, txt]) => {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = txt;
    if (_tracesSortBy === v) o.selected = true;
    sortSel.appendChild(o);
  });

  const rawLbl = document.createElement('label');
  rawLbl.className = 'progress-toggle-pill';
  rawLbl.style.padding = '4px 9px';
  const rawChk = document.createElement('input');
  rawChk.type = 'checkbox';
  rawChk.checked = _tracesShowRawKeys;
  const rawSp = document.createElement('span');
  rawSp.textContent = _intL('intimacy.traces.show_keys', '顯示鍵名');
  rawLbl.append(rawChk, rawSp);

  filterBar.append(heroSel, sortSel, searchInp, rawLbl);
  card.appendChild(filterBar);
  card.appendChild(catPills);

  const listHost = document.createElement('div');
  listHost.style.marginTop = '10px';
  card.appendChild(listHost);

  const heroOrderMap = new Map(hKeys.map((k, i) => [k, i]));
  const catOrderMap = { body_trace: 0, trauma_lock: 1, cheat_trace: 2, lean_danger: 3 };

  const renderTableOnly = () => {
    listHost.innerHTML = '';
    const q = _tracesSearch.trim().toLowerCase();

    let filtered = allRows.filter(item => {
      if (_tracesHeroFilter !== 'ALL' && item.hKey !== _tracesHeroFilter) return false;
      if (_tracesCatFilter !== 'ALL' && item.category !== _tracesCatFilter) return false;
      if (q) {
        const hay = [
          getHeroineName(item.hKey, true),
          item.hKey,
          _intActorLabel(item.actorKey),
          item.actorKey,
          _intActorLabel(item.targetKey),
          item.keyPath,
          _intFormatResidualDesc(item)
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered = filtered.slice().sort((a, b) => {
      if (_tracesSortBy === 'day') {
        const da = a.day === null ? -9999 : a.day;
        const db = b.day === null ? -9999 : b.day;
        if (db !== da) return db - da;
      } else if (_tracesSortBy === 'category') {
        const ca = catOrderMap[a.category] ?? 9;
        const cb = catOrderMap[b.category] ?? 9;
        if (ca !== cb) return ca - cb;
      }
      const ha = heroOrderMap.get(a.hKey) ?? 999;
      const hb = heroOrderMap.get(b.hKey) ?? 999;
      if (ha !== hb) return ha - hb;
      return (catOrderMap[a.category] ?? 9) - (catOrderMap[b.category] ?? 9);
    });

    if (filtered.length === 0) {
      const emp = document.createElement('div');
      emp.className = 'ongoing-empty-card';
      emp.style.cssText = 'background:#11111b; border:1px dashed #313244; border-radius:8px; padding:22px 14px;';
      emp.textContent = allRows.length === 0
        ? _intL('intimacy.traces.all_clean', '✨ 目前所有女角均無特殊殘留、創傷鎖定或危險期紀錄。')
        : _intL('intimacy.traces.filter_empty', '目前篩選條件下沒有符合的項目。');
      listHost.appendChild(emp);
      return;
    }

    const tblWrap = document.createElement('div');
    tblWrap.className = 'intimacy-table-wrap';
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    [
      _intL('intimacy.traces.th_hero', '女角'),
      _intL('intimacy.traces.th_cat', '類別'),
      _intL('intimacy.traces.th_actor', '關聯對象'),
      _intL('intimacy.traces.th_day', '日期'),
      _intL('intimacy.traces.th_desc', '殘留狀態內容'),
      _intL('intimacy.traces.th_act', '操作')
    ].forEach(t => {
      const th = document.createElement('th');
      th.textContent = t;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    filtered.forEach(item => {
      const tr = document.createElement('tr');

      const tdH = document.createElement('td');
      const hLink = document.createElement('span');
      hLink.className = `char-link hc-${item.hKey}`;
      hLink.style.fontWeight = 'bold';
      hLink.textContent = getHeroineName(item.hKey, true);
      hLink.onclick = () => {
        if (typeof switchSection === 'function') switchSection('characters', `hero:${item.hKey}`);
      };
      tdH.appendChild(hLink);

      const tdC = document.createElement('td');
      const cm = _intCatMeta(item.category);
      const cTag = document.createElement('span');
      cTag.className = `mini-tag ${cm.cls}`.trim();
      cTag.textContent = cm.label;
      tdC.appendChild(cTag);

      const tdA = document.createElement('td');
      if (item.actorKey) {
        const aTxt = item.targetKey
          ? `${_intActorLabel(item.actorKey)} ↔ ${_intActorLabel(item.targetKey)}`
          : _intActorLabel(item.actorKey);
        tdA.textContent = aTxt;
      } else {
        tdA.textContent = '—';
        tdA.style.color = 'var(--text-muted)';
      }

      const tdD = document.createElement('td');
      if (item.day !== null) {
        const dBadge = document.createElement('span');
        dBadge.className = 'badge-day';
        dBadge.textContent = `D${item.day}`;
        tdD.appendChild(dBadge);
      } else {
        tdD.textContent = '—';
        tdD.style.color = 'var(--text-muted)';
      }

      const tdDesc = document.createElement('td');
      tdDesc.style.textAlign = 'left';
      const dSp = document.createElement('span');
      dSp.textContent = _intFormatResidualDesc(item);
      tdDesc.appendChild(dSp);
      if (_tracesShowRawKeys && item.keyPath) {
        tdDesc.appendChild(document.createTextNode(' '));
        const kc = document.createElement('code');
        kc.className = 'ongoing-key-chip';
        kc.textContent = item.keyPath;
        tdDesc.appendChild(kc);
      }

      const tdAct = document.createElement('td');
      const actGrp = document.createElement('div');
      actGrp.style.cssText = 'display:inline-flex; gap:5px; align-items:center; flex-wrap:wrap; justify-content:center;';

      if (item.kind === 'danger_log' && item.meta?.isEarlyPreg) {
        const cogBtn = document.createElement('button');
        cogBtn.type = 'button';
        cogBtn.className = 'small-btn info-btn';
        cogBtn.textContent = _intL('intimacy.traces.btn_goto_cog', '🤱 認知微調 ↗');
        cogBtn.onclick = () => {
          window._pendingPregnancySection = 'cognition';
          if (typeof switchSection === 'function') switchSection('intimacy', 'pregnancy_mgr');
        };
        actGrp.appendChild(cogBtn);
      }

      const clrBtn = document.createElement('button');
      clrBtn.type = 'button';
      clrBtn.className = 'small-btn danger-btn';
      clrBtn.textContent = _intL('intimacy.traces.btn_clear', '✕ 清除');
      clrBtn.onclick = () => {
        if (clearHeroineResidualItem(saveData, item, initialSaveData)) {
          notifyDataChanged();
        }
      };
      actGrp.appendChild(clrBtn);
      tdAct.appendChild(actGrp);

      tr.append(tdH, tdC, tdA, tdD, tdDesc, tdAct);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    listHost.appendChild(tblWrap);
  };

  catDefs.forEach(cd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${_tracesCatFilter === cd.id ? 'selected' : ''}`;
    b.textContent = cd.label;
    b.onclick = () => {
      _tracesCatFilter = cd.id;
      catBtnMap.forEach((el, id) => el.classList.toggle('selected', id === cd.id));
      renderTableOnly();
    };
    catBtnMap.set(cd.id, b);
    catPills.appendChild(b);
  });

  heroSel.onchange = (e) => { _tracesHeroFilter = e.target.value; renderTableOnly(); };
  sortSel.onchange = (e) => { _tracesSortBy = e.target.value; renderTableOnly(); };
  searchInp.oninput = (e) => { _tracesSearch = e.target.value; renderTableOnly(); };
  rawChk.onchange = (e) => { _tracesShowRawKeys = e.target.checked; renderTableOnly(); };

  renderTableOnly();
  wrap.appendChild(card);
}

// ==========================================
// 視角 2：📖 全女角初體驗（有意識 ⇄ 無意識）與多人後宮經歷（純唯讀）
// ==========================================
function _renderHighlightsSubView(wrap) {
  const summary = (typeof summarizeAllHeroinesIntimacyHighlights === 'function')
    ? summarizeAllHeroinesIntimacyHighlights(saveData)
    : { rows: [], notableCount: 0, haremCount: 0, splitCount: 0 };

  const card = document.createElement('div');
  card.className = 'card';

  const h3 = document.createElement('h3');
  const hTitle = document.createElement('span');
  hTitle.textContent = L('intimacy.hl.title');
  h3.appendChild(hTitle);

  const filterLbl = document.createElement('label');
  filterLbl.className = 'progress-toggle-pill';
  filterLbl.style.padding = '4px 9px';
  const filterChk = document.createElement('input');
  filterChk.type = 'checkbox';
  filterChk.checked = _hlOnlyNotable;
  const filterSp = document.createElement('span');
  filterSp.textContent = L('intimacy.hl.filter_notable', { n: summary.notableCount });
  filterLbl.append(filterChk, filterSp);
  h3.appendChild(filterLbl);
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.style.marginBottom = '10px';
  hint.textContent = L('intimacy.hl.hint');
  card.appendChild(hint);

  const listHost = document.createElement('div');
  card.appendChild(listHost);

  const sep = (typeof window !== 'undefined' && window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';

  const renderTable = () => {
    listHost.innerHTML = '';
    const shown = _hlOnlyNotable ? summary.rows.filter(r => r.isNotable) : summary.rows;
    if (shown.length === 0) {
      const emp = document.createElement('div');
      emp.className = 'ongoing-empty-card';
      emp.style.cssText = 'background:#11111b; border:1px dashed #313244; border-radius:8px; padding:22px 14px;';
      emp.textContent = L('intimacy.hl.empty_notable');
      listHost.appendChild(emp);
      return;
    }

    const tblWrap = document.createElement('div');
    tblWrap.className = 'intimacy-table-wrap';
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';

    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    [
      _intL('intimacy.traces.th_hero', '女角'),
      L('intimacy.hl.th_first_all'),
      L('intimacy.hl.th_first_aware'),
      L('intimacy.hl.th_last_sex'),
      L('intimacy.hl.th_trio_with'),
      _intL('intimacy.traces.th_act', '操作')
    ].forEach(t => {
      const th = document.createElement('th');
      th.textContent = t;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    shown.forEach(row => {
      const tr = document.createElement('tr');

      // 1) 女角
      const tdH = document.createElement('td');
      const hBtn = document.createElement('button');
      hBtn.type = 'button';
      hBtn.className = `char-link hc-${row.hKey}`;
      hBtn.style.cssText = 'background:none; border:none; padding:0; font:inherit; font-weight:bold; cursor:pointer;';
      hBtn.textContent = getHeroineName(row.hKey, true);
      hBtn.onclick = () => {
        if (typeof switchSection === 'function') switchSection('characters', `hero:${row.hKey}`);
      };
      tdH.appendChild(hBtn);

      // 2) 客觀初體驗 (all)
      const tdAll = document.createElement('td');
      if (!row.firstSexAll) {
        tdAll.textContent = '—';
        tdAll.style.color = 'var(--text-muted)';
      } else {
        const box = document.createElement('div');
        box.style.cssText = 'display:inline-flex; flex-wrap:wrap; gap:4px; align-items:center; justify-content:center;';
        const who = document.createElement('strong');
        who.textContent = row.firstSexAll.isPast ? L('intimacy.hl.past_partner') : _intActorLabel(row.firstSexAll.actor);
        box.appendChild(who);
        if (row.firstSexAll.day !== null && row.firstSexAll.day > 0) {
          const dTag = document.createElement('span');
          dTag.className = 'badge-day';
          dTag.textContent = `D${row.firstSexAll.day}`;
          box.appendChild(dTag);
        }
        if (row.firstSexAll.isUnaware) {
          const uTag = document.createElement('span');
          uTag.className = 'mini-tag danger';
          uTag.textContent = L('intimacy.hl.unaware_badge');
          box.appendChild(uTag);
        }
        tdAll.appendChild(box);
      }

      // 3) 有意識初體驗 (aware)
      const tdAw = document.createElement('td');
      if (!row.firstSexAware) {
        if (row.firstSexAll && !row.firstSexAll.isPast) {
          const sp = document.createElement('span');
          sp.className = 'mini-tag warn';
          sp.textContent = L('intimacy.hl.no_aware_yet');
          tdAw.appendChild(sp);
        } else {
          tdAw.textContent = '—';
          tdAw.style.color = 'var(--text-muted)';
        }
      } else {
        const box = document.createElement('div');
        box.style.cssText = 'display:inline-flex; flex-wrap:wrap; gap:4px; align-items:center; justify-content:center;';
        const who = document.createElement('strong');
        who.textContent = _intActorLabel(row.firstSexAware.actor);
        box.appendChild(who);
        if (row.firstSexAware.day !== null && row.firstSexAware.day > 0) {
          const dTag = document.createElement('span');
          dTag.className = 'badge-day';
          dTag.textContent = `D${row.firstSexAware.day}`;
          box.appendChild(dTag);
        }
        if (row.hasFirstSexSplit) {
          const spTag = document.createElement('span');
          spTag.className = 'mini-tag warn';
          spTag.textContent = L('intimacy.hl.split_badge');
          box.appendChild(spTag);
        }
        tdAw.appendChild(box);
      }

      // 4) 最近一次親密 (self.last_sex)
      const tdLast = document.createElement('td');
      if (!row.lastSex) {
        tdLast.textContent = '—';
        tdLast.style.color = 'var(--text-muted)';
      } else {
        const box = document.createElement('div');
        box.style.cssText = 'display:inline-flex; flex-wrap:wrap; gap:4px; align-items:center; justify-content:center;';
        const who = document.createElement('span');
        who.textContent = _intActorLabel(row.lastSex.actor);
        box.appendChild(who);
        if (row.lastSex.day !== null && row.lastSex.day > 0) {
          const dTag = document.createElement('span');
          dTag.className = 'badge-day';
          dTag.textContent = `D${row.lastSex.day}`;
          box.appendChild(dTag);
        }
        if (row.lastSex.harem) {
          const hrTag = document.createElement('span');
          hrTag.className = 'mini-tag info';
          hrTag.textContent = L('intimacy.hl.harem_badge');
          hrTag.title = L('common.param_prefix', { param: 'self.last_sex.harem' });
          box.appendChild(hrTag);
        }
        if (row.lastSex.sleeping) {
          const slTag = document.createElement('span');
          slTag.className = 'mini-tag danger';
          slTag.textContent = L('intimacy.hl.unaware_badge');
          box.appendChild(slTag);
        }
        tdLast.appendChild(box);
      }

      // 5) 多人後宮同場紀錄 (sides.<actor>.trio_with[])
      const tdTrio = document.createElement('td');
      tdTrio.style.textAlign = 'left';
      if (row.trioRecords.length === 0) {
        tdTrio.textContent = '—';
        tdTrio.style.textAlign = 'center';
        tdTrio.style.color = 'var(--text-muted)';
      } else {
        const wrapBox = document.createElement('div');
        wrapBox.style.cssText = 'display:flex; flex-direction:column; gap:4px;';
        row.trioRecords.forEach(trRec => {
          const line = document.createElement('div');
          line.style.cssText = 'display:flex; flex-wrap:wrap; gap:4px; align-items:center;';
          const aChip = document.createElement('span');
          aChip.className = 'mini-tag info';
          aChip.textContent = `👑 ${_intActorLabel(trRec.actorKey)}`;
          aChip.title = L('common.param_prefix', { param: `sides.${trRec.actorKey}.trio_with` });
          const pTxt = document.createElement('span');
          pTxt.style.fontSize = '0.86em';
          pTxt.textContent = trRec.partners.map(pk => getHeroineName(pk, true)).join(sep);
          line.append(aChip, pTxt);
          wrapBox.appendChild(line);
        });
        tdTrio.appendChild(wrapBox);
      }

      // 6) 操作：跳轉定向抹除
      const tdAct = document.createElement('td');
      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.className = 'small-btn secondary';
      goBtn.textContent = L('intimacy.hl.btn_goto_cleanup');
      goBtn.onclick = () => {
        _cleanupHeroKey = row.hKey;
        auditHeroineKey = row.hKey;
        const pickActor = (row.firstSexAll && !row.firstSexAll.isPast && row.firstSexAll.actor)
          || row.lastSex?.actor
          || row.trioRecords[0]?.actorKey
          || '';
        if (pickActor) _cleanupActorKey = pickActor;
        _intimacyActiveView = 'cleanup';
        renderEditor();
      };
      tdAct.appendChild(goBtn);

      tr.append(tdH, tdAll, tdAw, tdLast, tdTrio, tdAct);
      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    listHost.appendChild(tblWrap);
  };

  filterChk.onchange = (e) => {
    _hlOnlyNotable = e.target.checked;
    renderTable();
  };

  renderTable();
  wrap.appendChild(card);
}

// ==========================================
// 視角 3：✨ 純潔還原與定向抹除（內嵌 pure_reset ＋ 因果分流之男女定向抹除）
// ==========================================
function _renderCleanupSubView(wrap) {
  const pureHost = document.createElement('div');
  pureHost.className = 'preg-scenario-host';
  if (typeof renderEmbeddedScenarioPanel === 'function') {
    renderEmbeddedScenarioPanel(pureHost, 'pure_reset');
  }
  wrap.appendChild(pureHost);

  const hKeys = (typeof getAllHeroineKeys === 'function') ? getAllHeroineKeys(saveData) : Object.keys(saveData?.heroines || {});
  if (hKeys.length === 0) return;

  if (!_cleanupHeroKey || !saveData.heroines?.[_cleanupHeroKey]) {
    _cleanupHeroKey = (auditHeroineKey && saveData.heroines?.[auditHeroineKey]) ? auditHeroineKey : hKeys[0];
  }

  const pairCard = document.createElement('div');
  pairCard.className = 'card';

  const h3 = document.createElement('h3');
  h3.textContent = _intL('intimacy.cleanup.pair_title', '🎯 指定對象定向抹除（記憶抹除 ⇄ 雙向全清）');
  pairCard.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.style.marginBottom = '10px';
  hint.textContent = _intL(
    'intimacy.cleanup.pair_hint',
    '若只想讓女方遺忘與特定男性的經歷（保留客觀事實與男方紀錄），推薦使用「僅清女方記憶」；「雙向全清」因涉及初體驗與已成形素質因果，操作前會自動檢查影響範圍。'
  );
  pairCard.appendChild(hint);

  const hObj = saveData.heroines[_cleanupHeroKey];
  const actorPool = Array.from(new Set([
    'pc',
    ...Object.keys(saveData.men || {}),
    ...Object.keys(hObj?.sides || {})
  ]));

  const hasActorHistory = (ak) => {
    const s = hObj?.sides?.[ak];
    if (!s) return false;
    return Boolean(s.kissed || (Number(s.sex_count) || 0) > 0 || (Number(s.unaware_sex_count) || 0) > 0);
  };

  if (!_cleanupActorKey || !actorPool.includes(_cleanupActorKey)) {
    const firstWithHist = actorPool.find(hasActorHistory);
    _cleanupActorKey = firstWithHist || actorPool[0] || 'pc';
  }

  const pickRow = document.createElement('div');
  pickRow.className = 'intimacy-filter-bar';

  const hSel = document.createElement('select');
  hSel.className = 'w-sel-auto';
  hKeys.forEach(hk => {
    const o = document.createElement('option');
    o.value = hk;
    o.textContent = `🎀 ${getHeroineName(hk, true)}`;
    if (hk === _cleanupHeroKey) o.selected = true;
    hSel.appendChild(o);
  });
  hSel.onchange = (e) => {
    _cleanupHeroKey = e.target.value;
    auditHeroineKey = _cleanupHeroKey;
    const nextH = saveData.heroines[_cleanupHeroKey];
    const nextWith = actorPool.find(ak => {
      const s = nextH?.sides?.[ak];
      return Boolean(s && (s.kissed || (Number(s.sex_count) || 0) > 0));
    });
    if (nextWith) _cleanupActorKey = nextWith;
    renderEditor();
  };

  const aSel = document.createElement('select');
  aSel.className = 'w-sel-auto';
  actorPool.forEach(ak => {
    const s = hObj?.sides?.[ak] || {};
    const cnt = Number(s.sex_count) || 0;
    const o = document.createElement('option');
    o.value = ak;
    o.textContent = `${_intActorLabel(ak)}${cnt > 0 ? ` (${cnt})` : (s.kissed ? ` (${L('intimacy.sex.th_kissed')})` : '')}`;
    if (ak === _cleanupActorKey) o.selected = true;
    aSel.appendChild(o);
  });
  aSel.onchange = (e) => {
    _cleanupActorKey = e.target.value;
    renderEditor();
  };

  pickRow.append(hSel, document.createTextNode('×'), aSel);
  pairCard.appendChild(pickRow);

  const impact = (typeof inspectPairWipeImpact === 'function')
    ? inspectPairWipeImpact(saveData, _cleanupHeroKey, _cleanupActorKey)
    : null;

  if (impact && impact.valid) {
    const statBar = document.createElement('div');
    statBar.className = 'ongoing-meta-row';
    statBar.style.marginBottom = '8px';

    [
      { cls: '', txt: `${_intL('rel.relation', '關係')}：${L(`rel.${impact.relation}`) !== `rel.${impact.relation}` ? L(`rel.${impact.relation}`) : impact.relation}` },
      { cls: impact.kissed ? 'info' : '', txt: `${L('intimacy.sex.th_kissed')}：${impact.kissed ? L('common.yes') : L('common.no')}` },
      { cls: impact.sexCount > 0 ? 'warn' : '', txt: `${L('intimacy.sex.th_sex')}：${impact.sexCount}` },
      { cls: '', txt: `${L('intimacy.sex.th_unaware')}：${impact.unawareCount}` },
      { cls: '', txt: `${L('intimacy.sex.th_creampie')}：${impact.creampieCount}` },
      { cls: '', txt: `${L('rel.dev')}：${impact.dev}` }
    ].forEach(it => {
      const sp = document.createElement('span');
      sp.className = `mini-tag ${it.cls}`.trim();
      sp.textContent = it.txt;
      statBar.appendChild(sp);
    });
    if (impact.isFirstSexAll && !impact.isFirstSexAware) {
      const fsTag = document.createElement('span');
      fsTag.className = 'mini-tag danger';
      fsTag.textContent = L('intimacy.cleanup.badge_first_unaware');
      statBar.appendChild(fsTag);
    } else if (impact.isFirstSexAll && impact.isFirstSexAware) {
      const fsTag = document.createElement('span');
      fsTag.className = 'mini-tag danger';
      fsTag.textContent = impact.firstSexIsUnaware
        ? L('intimacy.cleanup.badge_first_unaware')
        : L('intimacy.cleanup.badge_first_aware');
      statBar.appendChild(fsTag);
    } else if (!impact.isFirstSexAll && impact.isFirstSexAware) {
      const fsTag = document.createElement('span');
      fsTag.className = 'mini-tag warn';
      fsTag.textContent = L('intimacy.cleanup.badge_first_subj');
      statBar.appendChild(fsTag);
    } else if (impact.isFirstPartner) {
      const fsTag = document.createElement('span');
      fsTag.className = 'mini-tag danger';
      fsTag.textContent = _intL('intimacy.cleanup.badge_first_sex', '★ 此對象為初體驗');
      statBar.appendChild(fsTag);
    }
    if (impact.isFirstKiss) {
      const fkTag = document.createElement('span');
      fkTag.className = 'mini-tag warn';
      fkTag.textContent = _intL('intimacy.cleanup.badge_first_kiss', '★ 此對象為初吻');
      statBar.appendChild(fkTag);
    }
    if (Array.isArray(impact.trioWith) && impact.trioWith.length > 0) {
      const sep = (typeof window !== 'undefined' && window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
      const trioTag = document.createElement('span');
      trioTag.className = 'mini-tag info';
      trioTag.textContent = L('intimacy.cleanup.badge_trio_with', {
        list: impact.trioWith.map(hk => getHeroineName(hk, true)).join(sep)
      });
      trioTag.title = L('common.param_prefix', { param: `sides.${_cleanupActorKey}.trio_with` });
      statBar.appendChild(trioTag);
    }
    if (impact.lastSexIsHaremWithActor) {
      const lhTag = document.createElement('span');
      lhTag.className = 'mini-tag info';
      lhTag.textContent = L('intimacy.cleanup.badge_last_harem');
      lhTag.title = L('common.param_prefix', { param: 'self.last_sex.harem' });
      statBar.appendChild(lhTag);
    }
    pairCard.appendChild(statBar);

    const grid = document.createElement('div');
    grid.className = 'intimacy-wipe-grid';

    const boxAware = document.createElement('div');
    boxAware.className = 'intimacy-wipe-box is-recommended';
    const baTitle = document.createElement('strong');
    baTitle.style.color = '#89dceb';
    baTitle.textContent = _intL('intimacy.cleanup.aware_title', '🧠 僅清女方記憶（推薦・安全）');
    const baDesc = document.createElement('div');
    baDesc.style.cssText = 'font-size:0.82em; color:var(--text-sub); line-height:1.55;';
    baDesc.textContent = _intL(
      'intimacy.cleanup.aware_desc',
      '僅抹除女方主觀記憶帳本（sexlog.aware）並將窗口內 danger_log 標記為無意識，完整保留客觀事實與男方紀錄，不會造成初體驗歸屬懸空。'
    );
    const baBtn = document.createElement('button');
    baBtn.type = 'button';
    baBtn.className = 'small-btn info-btn';
    baBtn.style.alignSelf = 'flex-start';
    baBtn.textContent = _intL('intimacy.cleanup.btn_aware_only', '🧠 執行：僅清女方記憶');
    baBtn.onclick = () => {
      if (typeof wipeHeroineHistoryScoped === 'function') {
        wipeHeroineHistoryScoped(_cleanupHeroKey, _cleanupActorKey, 'aware_only');
        notifyDataChanged();
      }
    };
    boxAware.append(baTitle, baDesc, baBtn);

    const boxBoth = document.createElement('div');
    boxBoth.className = 'intimacy-wipe-box is-caution';
    const bbTitle = document.createElement('strong');
    bbTitle.style.color = '#f38ba8';
    bbTitle.textContent = _intL('intimacy.cleanup.both_title', '🧹 雙向全清此對象經歷（進階）');
    const bbDesc = document.createElement('div');
    bbDesc.style.cssText = 'font-size:0.82em; color:var(--text-sub); line-height:1.55;';
    bbDesc.textContent = _intL(
      'intimacy.cleanup.both_desc',
      '同時抹除女方表裏帳本、該對象 sides 計數、男方端配對紀錄與相關 danger_log，但不會回溯既成關係、部位開發或後天素質。'
    );
    boxBoth.append(bbTitle, bbDesc);

    const warnTexts = [];
    if (impact.warnings.includes('first_sex_orphan')) {
      warnTexts.push(_intL('intimacy.cleanup.warn_first_orphan', '⚠️ 此對象為初體驗且仍有其他 {n} 位對象經歷：清除後初體驗紀錄會失去原歸屬（僅能推斷回填）。', { n: impact.otherPartnersCount }));
    } else if (impact.warnings.includes('first_sex_clear')) {
      warnTexts.push(_intL('intimacy.cleanup.warn_first_clear', 'ℹ️ 此對象為唯一初體驗對象，清除後將清空初體驗紀錄。'));
    }
    if (impact.warnings.includes('causal_stats_remain')) {
      warnTexts.push(_intL('intimacy.cleanup.warn_causal', '⚠️ 此女角已有 {n} 項後天素質或較高開發度，單清經歷不會回溯素質；如需徹底重置建議改用上方「純潔還原」。', { n: impact.acquiredTalentsCount }));
    }
    if (impact.warnings.includes('active_pregnancy_by_actor')) {
      warnTexts.push(_intL('intimacy.cleanup.warn_preg', '🚨 此女角目前正懷有該對象之胎兒，抹除親密經歷不會自動取消懷孕。'));
    }

    if (warnTexts.length > 0) {
      const wList = document.createElement('div');
      wList.className = 'intimacy-impact-list';
      warnTexts.forEach(wt => {
        const p = document.createElement('div');
        p.textContent = wt;
        wList.appendChild(p);
      });
      boxBoth.appendChild(wList);
    }

    const bbBtn = document.createElement('button');
    bbBtn.type = 'button';
    bbBtn.className = 'small-btn danger-btn';
    bbBtn.style.alignSelf = 'flex-start';
    bbBtn.textContent = _intL('intimacy.cleanup.btn_both', '🧹 執行：雙向全清此對象');
    bbBtn.onclick = async () => {
      const extraWarn = warnTexts.length > 0 ? `\n\n${warnTexts.join('\n')}` : '';
      const msg = _intL(
        'intimacy.cleanup.confirm_both',
        '確定要雙向全清【{hero} × {actor}】的親密經歷與帳本嗎？{warn}',
        { hero: getHeroineName(_cleanupHeroKey, true), actor: _intActorLabel(_cleanupActorKey), warn: extraWarn }
      );
      if (!(await showConfirmDialog(msg, { danger: true }))) return;
      if (typeof wipeHeroineHistoryScoped === 'function') {
        wipeHeroineHistoryScoped(_cleanupHeroKey, _cleanupActorKey, 'both');
        notifyDataChanged();
      }
    };
    boxBoth.appendChild(bbBtn);

    grid.append(boxAware, boxBoth);
    pairCard.appendChild(grid);
  }

  wrap.appendChild(pairCard);
}

// ==========================================
// Tab 3-3「🧹 經歷清理與還原」總入口（維持原函式名 renderSexDetailAuditor 以零斷裂相容）
// ==========================================
function renderSexDetailAuditor(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  if (typeof window !== 'undefined' && window._pendingIntimacySubView) {
    const req = window._pendingIntimacySubView;
    window._pendingIntimacySubView = null;
    if (req === 'traces' || req === 'highlights' || req === 'cleanup') {
      _intimacyActiveView = req;
    } else if (req === 'raw_ledger') {
      _intimacyActiveView = 'cleanup';
    }
  }
  if (!['traces', 'highlights', 'cleanup'].includes(_intimacyActiveView)) {
    _intimacyActiveView = 'traces';
  }

  if (auditHeroineKey && saveData.heroines?.[auditHeroineKey]) {
    _cleanupHeroKey = auditHeroineKey;
  }

  const wrap = document.createElement('div');
  wrap.className = 'preg-hub-wrap';

  const resCount = (typeof collectAllHeroineResidualStates === 'function')
    ? collectAllHeroineResidualStates(saveData).length
    : 0;
  const hlNotableCount = (typeof summarizeAllHeroinesIntimacyHighlights === 'function')
    ? summarizeAllHeroinesIntimacyHighlights(saveData).notableCount
    : 0;

  const viewBar = document.createElement('div');
  viewBar.className = 'chart-view-bar';
  const seg = document.createElement('div');
  seg.className = 'ov-seg-group chart-view-seg';

  [
    { id: 'traces',     label: `${_intL('intimacy.view.traces', '🧼 殘留與特殊狀態清理')}${resCount > 0 ? ` (${resCount})` : ''}` },
    { id: 'highlights', label: `${L('intimacy.view.highlights')}${hlNotableCount > 0 ? ` (${hlNotableCount})` : ''}` },
    { id: 'cleanup',    label: _intL('intimacy.view.cleanup', '✨ 純潔還原與定向抹除') }
  ].forEach(vd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${_intimacyActiveView === vd.id ? 'active' : ''}`;
    b.textContent = vd.label;
    b.onclick = () => {
      _intimacyActiveView = vd.id;
      renderEditor();
    };
    seg.appendChild(b);
  });
  viewBar.appendChild(seg);
  wrap.appendChild(viewBar);

  if (_intimacyActiveView === 'traces') {
    _renderTracesSubView(wrap);
  } else if (_intimacyActiveView === 'highlights') {
    _renderHighlightsSubView(wrap);
  } else {
    _renderCleanupSubView(wrap);
  }

  area.appendChild(wrap);
}
