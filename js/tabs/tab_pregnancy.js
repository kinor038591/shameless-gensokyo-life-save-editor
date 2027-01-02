// === 主分頁「💕 親密與懷孕」（tab_pregnancy.js）：🤰 懷孕與危險日管理（危險日推算 ⇄ 現行懷孕與產後直編〔含未滿 7 天暫時性認知微調與進階開關〕 ⇄ 新增懷孕設定） ===

let _pregActiveView = 'active_preg'; // 'active_preg' | 'pregnancy' | 'cycle'
let _pregAdvancedMode = false;
let _pregCogSelectedHero = '';
let _pregCogTargetActor = 'pc';
let _pregAutoOpenEarlyHero = '';
let _pregAddChildHero = '';
let _pregAddChildDay = '';
let _pregAddChildFather = 'pc';
let _pregAddChildBelieves = 'pc';
const _pregEarlyFoldState = {};
const _pregTargetActorByHero = {};

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _pregActiveView = 'active_preg';
    _pregAdvancedMode = false;
    _pregCogSelectedHero = '';
    _pregCogTargetActor = 'pc';
    _pregAutoOpenEarlyHero = '';
    _pregAddChildHero = '';
    _pregAddChildDay = '';
    _pregAddChildFather = 'pc';
    _pregAddChildBelieves = 'pc';
    Object.keys(_pregEarlyFoldState).forEach(k => delete _pregEarlyFoldState[k]);
    Object.keys(_pregTargetActorByHero).forEach(k => delete _pregTargetActorByHero[k]);
  });
}

function _pregL(key, fallback, vars = null) {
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

function _pregActorChoices(includeUnknown = false, extraId = '') {
  const list = ['pc'];
  const menKeys = (typeof getActiveManKeys === 'function') ? getActiveManKeys(saveData) : Object.keys(saveData?.men || {});
  menKeys.forEach(mk => { if (!list.includes(mk)) list.push(mk); });
  // 若已離場男角出現在既有紀錄中亦保留選項
  Object.keys(saveData?.men || {}).forEach(mk => {
    if (saveData.men[mk]?.gone && !list.includes(mk)) list.push(mk);
  });
  if (includeUnknown && !list.includes('unknown')) list.push('unknown');
  if (extraId && !list.includes(extraId)) list.push(extraId);
  return list;
}

function _pregActorLabel(aid) {
  if (!aid) return _pregL('preg.val.none', '無');
  if (aid === 'unknown') return _pregL('preg.val.unknown', '不明 (unknown)');
  if (typeof getActorDisplayName === 'function') return getActorDisplayName(aid);
  if (aid === 'pc') return saveData?.pc?.name || '主角';
  return saveData?.men?.[aid]?.name || aid;
}

function _pregMakeKeyChip(pathText) {
  const c = document.createElement('code');
  c.className = 'ongoing-key-chip';
  c.textContent = pathText;
  return c;
}

function _pregFormatInitVal(hKey, subTokens) {
  const v = _intLogicGetNested(initialSaveData?.heroines?.[hKey], subTokens);
  if (v === undefined) return _pregL('preg.val.unset', '未設定');
  if (v === null) return 'null';
  if (Array.isArray(v)) return `[${v.join(', ')}]`;
  return String(v);
}

function _pregMakeRevertBtn(hKey, subTokens) {
  if (typeof isHeroinePregnancyPathChanged !== 'function' || !isHeroinePregnancyPathChanged(initialSaveData, saveData, hKey, subTokens)) {
    return null;
  }
  const rb = document.createElement('button');
  rb.type = 'button';
  rb.className = 'revert-btn';
  rb.textContent = '↺';
  rb.title = L('common.revert_to', { val: _pregFormatInitVal(hKey, subTokens) });
  rb.onclick = () => {
    revertHeroinePregnancySubPath(saveData, initialSaveData, hKey, subTokens);
    notifyDataChanged();
  };
  return rb;
}

// ==========================================
// 內嵌式（選項 A）：單女角未滿 7 天生父認知微調（暫時性實驗摺疊區）
// ==========================================
function _buildEarlyHeroCognitionDetails(hKey, forceOpen = false) {
  const heroObj = saveData?.heroines?.[hKey];
  const preg = heroObj?.self?.pregnancy;
  if (!heroObj || !preg) return null;

  const det = document.createElement('details');
  det.className = 'preg-early-cog-details';
  const shouldOpen = forceOpen || Boolean(_pregEarlyFoldState[hKey]);
  det.open = shouldOpen;
  det.ontoggle = () => { _pregEarlyFoldState[hKey] = det.open; };

  const curDay = Number(saveData.day) || 1;
  const cDay = preg.conceived_day !== undefined ? Number(preg.conceived_day) : (curDay - (Number(preg.days) || 1));
  const winMin = cDay - 3;
  const winMax = cDay + 3;

  const dLog = Array.isArray(heroObj.self?.danger_log) ? heroObj.self.danger_log : [];
  const winEntries = [];
  dLog.forEach((rec, idx) => {
    const d = Number(rec?.day);
    if (Number.isFinite(d) && d >= winMin && d <= winMax) {
      winEntries.push({ rec, idx });
    }
  });

  const expectedCands = [];
  winEntries.forEach(({ rec }) => {
    if (rec?.aware && (rec.way === 'inside' || rec.way === 'outside') && rec.actor && !expectedCands.includes(rec.actor)) {
      expectedCands.push(rec.actor);
    }
  });

  const birthInfo = (typeof getHeroineBirthDaysInfo === 'function') ? getHeroineBirthDaysInfo(heroObj) : { birthDays: 14, awareDay: 7 };
  const sum = document.createElement('summary');
  const sumTxt = document.createElement('span');
  sumTxt.textContent = _pregL(
    'preg.early_cog.summary',
    '🧪 未滿 {aware} 天生父認知微調（暫時性實驗 · D{min}～D{max} 共 {n} 筆 danger_log）',
    { aware: birthInfo.awareDay, min: winMin, max: winMax, n: winEntries.length }
  );
  sum.appendChild(sumTxt);
  det.appendChild(sum);

  const body = document.createElement('div');
  body.className = 'preg-early-cog-body';

  const note = document.createElement('div');
  note.className = 'hint';
  note.style.marginBottom = '8px';
  note.textContent = _pregL(
    'preg.early_cog.note',
    '暫時性實機驗證工具（未來邊界確認後將精簡或移除）：檢視 [受孕日 ± 3 日] 內 danger_log 並預覽第 {aware} 天清晨結算候選；切換為 way: "condom" 不動 sexlog。',
    { aware: birthInfo.awareDay }
  );
  body.appendChild(note);

  const candBar = document.createElement('div');
  candBar.className = 'preg-early-cand-bar';
  const cLbl = document.createElement('strong');
  cLbl.style.color = '#f9e2af';
  cLbl.textContent = _pregL('preg.early_cog.expected_lbl', '🔮 第 {aware} 天預期生父候選：', { aware: birthInfo.awareDay });
  const cVal = document.createElement('span');
  cVal.textContent = expectedCands.length > 0
    ? expectedCands.map(_pregActorLabel).join('、')
    : _pregL('preg.early_cog.expected_none', '（無符合候選 ➔ 結算為 unknown）');
  candBar.append(cLbl, document.createTextNode(' '), cVal);
  body.appendChild(candBar);

  const actorChoices = _pregActorChoices(false);
  if (!_pregTargetActorByHero[hKey] || !actorChoices.includes(_pregTargetActorByHero[hKey])) {
    _pregTargetActorByHero[hKey] = 'pc';
  }

  const actRow = document.createElement('div');
  actRow.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:8px;';

  const aSel = document.createElement('select');
  aSel.className = 'w-sel-auto';
  actorChoices.forEach(aid => {
    const o = document.createElement('option');
    o.value = aid;
    o.textContent = `${_pregL('preg.early_cog.target_lbl', '目標對象')}：${_pregActorLabel(aid)}`;
    if (aid === _pregTargetActorByHero[hKey]) o.selected = true;
    aSel.appendChild(o);
  });
  aSel.onchange = (e) => { _pregTargetActorByHero[hKey] = e.target.value; };

  const exclBtn = document.createElement('button');
  exclBtn.type = 'button';
  exclBtn.className = 'small-btn info-btn';
  exclBtn.textContent = _pregL('preg.early_cog.btn_excl_others', '🛡️ 他方改戴套');
  exclBtn.title = _pregL('preg.early_cog.btn_excl_others.tip', '將窗口內非目標對象之有意識 inside / outside 改記為 way: "condom"');
  exclBtn.onclick = () => {
    let changed = 0;
    const targetAid = _pregTargetActorByHero[hKey];
    winEntries.forEach(({ rec }) => {
      if (rec.actor !== targetAid && rec.aware && (rec.way === 'inside' || rec.way === 'outside')) {
        rec.way = 'condom';
        changed++;
      }
    });
    if (changed === 0) {
      showToast(_pregL('preg.early_cog.msg_no_other', '窗口內沒有需要排除的他方有意識內射／外射紀錄。'), { type: 'info' });
      return;
    }
    notifyDataChanged();
  };

  const allCondomBtn = document.createElement('button');
  allCondomBtn.type = 'button';
  allCondomBtn.className = 'small-btn secondary';
  allCondomBtn.textContent = _pregL('preg.early_cog.btn_all_condom', '🛡️ 全員改戴套 (unknown)');
  allCondomBtn.onclick = () => {
    let changed = 0;
    winEntries.forEach(({ rec }) => {
      if (rec.aware && (rec.way === 'inside' || rec.way === 'outside')) {
        rec.way = 'condom';
        changed++;
      }
    });
    if (changed === 0) {
      showToast(_pregL('preg.early_cog.msg_no_cand', '窗口內已無會進入候選的紀錄。'), { type: 'info' });
      return;
    }
    notifyDataChanged();
  };

  const injectBtn = document.createElement('button');
  injectBtn.type = 'button';
  injectBtn.className = 'small-btn purple-btn';
  injectBtn.textContent = _pregL('preg.early_cog.btn_inject', '🧪 植入 D{day} 假記憶', { day: cDay });
  injectBtn.title = _pregL('preg.early_cog.btn_inject.tip', '僅於 danger_log 植入 1 筆指定對象受孕日有意識紀錄（不動 sexlog）');
  injectBtn.onclick = async () => {
    const targetAid = _pregTargetActorByHero[hKey];
    const alreadyHas = winEntries.some(({ rec }) => rec.actor === targetAid && rec.aware && (rec.way === 'inside' || rec.way === 'outside'));
    if (alreadyHas) {
      showToast(_pregL('preg.early_cog.msg_already_has', '窗口內已存在目標對象的有效候選紀錄，無須重複植入。'), { type: 'info' });
      return;
    }
    if (!(await showConfirmDialog(_pregL('preg.early_cog.confirm_inject', '確定為 {hero} 在 danger_log 植入 1 筆「D{day} · {actor} · inside」實驗紀錄嗎？（不動 sexlog，可單項還原）', { hero: getHeroineName(hKey, true), day: cDay, actor: _pregActorLabel(targetAid) })))) return;
    if (!Array.isArray(heroObj.self.danger_log)) heroObj.self.danger_log = [];
    heroObj.self.danger_log.push({ actor: targetAid, aware: true, believed: 'danger', day: cDay, way: 'inside' });
    notifyDataChanged();
  };

  actRow.append(aSel, exclBtn, allCondomBtn, injectBtn);
  body.appendChild(actRow);

  if (winEntries.length === 0) {
    const emp = document.createElement('div');
    emp.style.cssText = 'font-size:0.82em; color:var(--text-muted); padding:4px 2px;';
    emp.textContent = _pregL('preg.early_cog.empty_win', '窗口 D{min}～D{max} 內目前沒有 danger_log 紀錄。', { min: winMin, max: winMax });
    body.appendChild(emp);
  } else {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    [
      _pregL('preg.early_cog.th_day', '日期'),
      _pregL('preg.early_cog.th_actor', '對象'),
      _pregL('preg.early_cog.th_aware', '有意識'),
      _pregL('preg.early_cog.th_way', '方式'),
      _pregL('preg.early_cog.th_qual', '進候選？'),
      _pregL('preg.early_cog.th_act', '快速切換')
    ].forEach(t => {
      const th = document.createElement('th');
      th.textContent = t;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    winEntries.forEach(({ rec }) => {
      const qualifies = Boolean(rec.aware && (rec.way === 'inside' || rec.way === 'outside'));
      const tr = document.createElement('tr');

      const tdD = document.createElement('td');
      tdD.textContent = `D${rec.day}${Number(rec.day) === cDay ? ' ★' : ''}`;

      const tdA = document.createElement('td');
      tdA.textContent = _pregActorLabel(rec.actor);

      const tdAw = document.createElement('td');
      tdAw.textContent = rec.aware ? _pregL('preg.early_cog.aware_yes', '✓ 有意識') : _pregL('preg.early_cog.aware_no', '💤 無意識');

      const tdW = document.createElement('td');
      const wCode = document.createElement('code');
      wCode.textContent = String(rec.way || '');
      tdW.appendChild(wCode);

      const tdQ = document.createElement('td');
      const qTag = document.createElement('span');
      qTag.className = `mini-tag ${qualifies ? 'warn' : ''}`;
      qTag.textContent = qualifies ? _pregL('preg.early_cog.qual_yes', '✓ 納入候選') : _pregL('preg.early_cog.qual_no', '- 排除');
      tdQ.appendChild(qTag);

      const tdBtn = document.createElement('td');
      const togBtn = document.createElement('button');
      togBtn.type = 'button';
      togBtn.className = 'small-btn secondary';
      togBtn.textContent = rec.way === 'condom' ? '➔ inside' : '➔ condom';
      togBtn.onclick = () => {
        rec.way = rec.way === 'condom' ? 'inside' : 'condom';
        notifyDataChanged();
      };
      tdBtn.appendChild(togBtn);

      tr.append(tdD, tdA, tdAw, tdW, tdQ, tdBtn);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    body.appendChild(tbl);
  }

  det.appendChild(body);
  return det;
}

// 向下相容舊呼叫點（若有外部呼叫則直接以單卡包裝全部未滿 7 天角色）
function buildPregCognitionCard() {
  const card = document.createElement('div');
  card.className = 'card lab-tool-card';
  const h3 = document.createElement('h3');
  h3.textContent = _pregL('preg.cognition.title', '🧪 未滿 7 天懷孕生父認知微調');
  card.appendChild(h3);
  const info = (typeof listPregnancyAndChildRecords === 'function')
    ? listPregnancyAndChildRecords(saveData, initialSaveData)
    : { pregnantList: [] };
  const early = info.pregnantList.filter(r => r.isEarlyUnaware);
  if (early.length === 0) {
    const emp = document.createElement('div');
    emp.className = 'hint';
    emp.textContent = _pregL('preg.cognition.none', '目前存檔中沒有「懷孕未滿 7 天且尚未察覺」的女角。');
    card.appendChild(emp);
    return card;
  }
  early.forEach(r => {
    const det = _buildEarlyHeroCognitionDetails(r.hKey, true);
    if (det) card.appendChild(det);
  });
  return card;
}

function _buildLabPregCognitionCard() {
  return buildPregCognitionCard();
}

// ==========================================
// 區塊 2：🤱 現行懷孕與產後直編（不破壞既有狀態 ＋ 🧪 進階實驗開關）
// ==========================================
function _buildActivePregnancyCard(rec) {
  const { hKey, hero, pregnancy, hasBelly: recHasBelly, isEarlyUnaware, isDaysOverflow = false, days, birthDays = 14, awareDay = 7, maxPregDays: recMaxDays, conceivedDay, by, believes, known, hasMilk, changedCount, hasChanges } = rec;
  const p = pregnancy || {};
  const curDay = Number(saveData?.day) || 1;
  const maxPregDays = Number.isFinite(recMaxDays) ? recMaxDays : Math.max(0, birthDays - 1);
  const hasBelly = recHasBelly !== undefined ? Boolean(recHasBelly) : Boolean(known || days >= awareDay);

  const card = document.createElement('div');
  card.className = `card preg-active-card ${isEarlyUnaware ? 'is-early' : 'is-known'}`;

  // --- 卡片頂部 ---
  const head = document.createElement('div');
  head.className = 'preg-card-head';

  const hLeft = document.createElement('div');
  hLeft.className = 'preg-card-head-left';

  const hNameLink = document.createElement('span');
  hNameLink.className = `char-link hc-${hKey}`;
  hNameLink.style.cssText = 'font-weight:bold; font-size:1.02em;';
  hNameLink.textContent = `🎀 ${getHeroineName(hKey, true)}`;
  hNameLink.onclick = () => {
    if (typeof switchSection === 'function') switchSection('characters', `hero:${hKey}`);
  };

  const dayTag = document.createElement('span');
  dayTag.className = 'badge-day';
  dayTag.textContent = `${hasBelly ? '🤰' : '🌱'} ${_pregL('preg.active.day_badge', '懷孕第 {d} / {total} 天 (受孕 D{c})', { d: days, total: birthDays, c: conceivedDay })}`;

  const bellyTag = document.createElement('span');
  bellyTag.className = `mini-tag preg-belly-tag ${hasBelly ? 'is-belly' : 'is-early'}`;
  bellyTag.textContent = hasBelly
    ? _pregL('preg.stage.belly_badge', '🤰 已顯懷（孕肚）')
    : _pregL('preg.stage.early_badge', '🌱 初期（尚無孕肚）');
  bellyTag.title = hasBelly
    ? _pregL('preg.stage.belly_tip', '已顯懷（孕肚 · 週期 {total} 天）', { aware: awareDay, total: birthDays })
    : _pregL('preg.stage.early_tip', '初期未顯懷（尚無孕肚 · 第 {aware} 天起顯懷並察覺）', { aware: awareDay, total: birthDays });

  const stateTag = document.createElement('span');
  stateTag.className = `mini-tag ${known ? 'info' : 'warn'}`;
  stateTag.textContent = known
    ? _pregL('preg.active.state_known', '✅ 已察覺')
    : _pregL('preg.active.state_early', '⏳ 未察覺（第 {aware} 天結算）', { aware: awareDay });

  const fatherTag = document.createElement('span');
  fatherTag.className = 'mini-tag';
  fatherTag.textContent = _pregL('preg.active.father_summary', '實父：{by} ｜ 認知：{bel}', {
    by: _pregActorLabel(by),
    bel: _pregActorLabel(believes || 'unknown')
  });

  hLeft.append(hNameLink, dayTag, bellyTag, stateTag, fatherTag);
  if (hasMilk) {
    const mkTag = document.createElement('span');
    mkTag.className = 'mini-tag info';
    mkTag.textContent = _pregL('preg.active.has_milk', '🍼 產乳中');
    hLeft.appendChild(mkTag);
  }
  if (hasChanges) {
    const chgTag = document.createElement('span');
    chgTag.className = 'mini-tag warn';
    chgTag.textContent = _pregL('preg.active.badge_changed', '已調整 {n} 項', { n: changedCount });
    hLeft.appendChild(chgTag);
  }

  const hRight = document.createElement('div');
  hRight.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;';

  if (hasChanges) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'small-btn danger-btn';
    revBtn.textContent = _pregL('preg.active.btn_revert_hero', '↺ 還原此角');
    revBtn.onclick = () => {
      revertHeroinePregnancyAll(saveData, initialSaveData, hKey);
      notifyDataChanged();
    };
    hRight.appendChild(revBtn);
  }

  head.append(hLeft, hRight);
  card.appendChild(head);

  // 若載入存檔中原本就存在懷孕天數 >= 距生產天數，顯示醒目警告與一鍵校正按鈕
  if (isDaysOverflow) {
    const warnBar = document.createElement('div');
    warnBar.className = 'preg-days-warn-bar';
    const warnTxt = document.createElement('span');
    warnTxt.textContent = _pregL(
      'preg.active.days_overflow_warn',
      '⚠️ 目前懷孕天數（第 {d} 天）已達或超過距生產天數（{bd} 天），建議將懷孕天數下修至 {max} 天以內，或調高距生產天數。',
      { d: days, bd: birthDays, max: maxPregDays }
    );
    const fixBtn = document.createElement('button');
    fixBtn.type = 'button';
    fixBtn.className = 'small-btn secondary';
    fixBtn.textContent = _pregL('preg.active.btn_clamp_days', '🔧 校正懷孕天數為 {max} 天', { max: maxPregDays });
    fixBtn.onclick = () => {
      setHeroinePregnancyPathValue(saveData, hKey, ['self', 'pregnancy', 'days'], maxPregDays, { type: 'number', min: 0, max: maxPregDays }, initialSaveData);
      notifyDataChanged();
    };
    warnBar.append(warnTxt, fixBtn);
    card.appendChild(warnBar);
  }

  // 共用欄位列建構器
  const mkLabel = (txt, keyPath = '', tip = '') => {
    const w = document.createElement('div');
    w.className = 'ongoing-field-lbl';
    const top = document.createElement('div');
    top.className = 'ongoing-field-lbl-top';
    const sp = document.createElement('span');
    sp.textContent = txt;
    top.appendChild(sp);
    if (_pregAdvancedMode && keyPath) top.appendChild(_pregMakeKeyChip(keyPath));
    w.appendChild(top);
    if (tip) {
      const sub = document.createElement('div');
      sub.className = 'ongoing-field-tip';
      sub.textContent = tip;
      w.appendChild(sub);
    }
    return w;
  };

  const buildActorSelect = (subTokens, curVal, { allowEmpty = true, allowUnknown = false } = {}) => {
    const sel = document.createElement('select');
    sel.className = 'w-sel-auto';
    if (allowEmpty) {
      const o0 = document.createElement('option');
      o0.value = '';
      o0.textContent = _pregL('preg.val.none', '無');
      if (!curVal) o0.selected = true;
      sel.appendChild(o0);
    }
    const choices = _pregActorChoices(allowUnknown, curVal);
    choices.forEach(aid => {
      const o = document.createElement('option');
      o.value = aid;
      o.textContent = _pregActorLabel(aid);
      if (aid === curVal) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => {
      setHeroinePregnancyPathValue(saveData, hKey, subTokens, e.target.value, { type: 'string' }, initialSaveData);
      notifyDataChanged();
    };
    return sel;
  };

  // --- 核心安全直編網格（3 欄） ---
  const coreGrid = document.createElement('div');
  coreGrid.className = 'preg-core-grid';

  // [欄 1] 懷孕進度與對象歸屬
  const col1 = document.createElement('div');
  col1.className = 'ongoing-sub-card';
  const c1H = document.createElement('h4');
  c1H.textContent = _pregL('preg.active.sec_core', '📅 進度與生父歸屬');
  col1.appendChild(c1H);

  // days（嚴格以該女角距生產天數 - 1 為上限，確保 days < birth_days）
  {
    const r = document.createElement('div');
    r.className = 'ongoing-field-row';
    r.appendChild(mkLabel(_pregL('preg.field.days', '懷孕天數 (0–{max})', { max: maxPregDays }), 'self.pregnancy.days'));
    const c = document.createElement('div');
    c.className = 'ongoing-field-ctrl';
    const rb = _pregMakeRevertBtn(hKey, ['self', 'pregnancy', 'days']);
    if (rb) c.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '0';
    inp.max = String(maxPregDays);
    inp.step = '1';
    inp.className = 'w-xs';
    if (isDaysOverflow) inp.style.borderColor = '#f38ba8';
    inp.value = String(days);
    inp.onchange = (e) => {
      setHeroinePregnancyPathValue(saveData, hKey, ['self', 'pregnancy', 'days'], e.target.value, { type: 'number', min: 0, max: maxPregDays }, initialSaveData);
      notifyDataChanged();
    };
    c.appendChild(inp);
    r.appendChild(c);
    col1.appendChild(r);
  }

  // self.birth_days（距生產天數，3–60 天，預設 14；調低低於懷孕天數時自動同步下修懷孕天數）
  {
    const curBdRaw = hero?.self?.birth_days;
    const initBdRaw = getInitialByPath(['heroines', hKey, 'self', 'birth_days']);
    const hadInitBd = initBdRaw !== undefined;
    const r = document.createElement('div');
    r.className = 'ongoing-field-row';
    r.appendChild(mkLabel(
      _pregL('preg.adv.birth_days', '距生產天數'),
      'self.birth_days',
      _pregL('hero.field.birth_days.tip', '懷孕到生產所需天數（3–60 天，預設 14）；察覺懷孕與肚子變大為一半天數')
    ));
    const c = document.createElement('div');
    c.className = 'ongoing-field-ctrl';
    const rb = _pregMakeRevertBtn(hKey, ['self', 'birth_days']);
    if (rb) c.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '3';
    inp.max = '60';
    inp.step = '1';
    inp.className = 'w-xs';
    inp.placeholder = '14';
    inp.value = (curBdRaw !== undefined && curBdRaw !== null) ? String(curBdRaw) : '';
    inp.onchange = (e) => {
      const raw = e.target.value.trim();
      const targetVal = (!raw && hadInitBd) ? 14 : raw;
      if (typeof setHeroineBirthDaysSynced === 'function') {
        setHeroineBirthDaysSynced(saveData, hKey, targetVal, initialSaveData);
      } else {
        setHeroinePregnancyPathValue(saveData, hKey, ['self', 'birth_days'], targetVal, { type: 'number', min: 3, max: 60 }, initialSaveData);
      }
      notifyDataChanged();
    };
    const awTag = document.createElement('span');
    awTag.className = `mini-tag${birthDays !== 14 ? ' info' : ''}`;
    awTag.textContent = _pregL('hero.field.birth_days.aware_badge', '察覺 D{d}', { d: awareDay });
    c.append(inp, awTag);
    r.appendChild(c);
    col1.appendChild(r);
  }

  // conceived_day + 一鍵對齊天數鈕
  {
    const r = document.createElement('div');
    r.className = 'ongoing-field-row';
    r.appendChild(mkLabel(_pregL('preg.field.conceived_day', '受孕日'), 'self.pregnancy.conceived_day'));
    const c = document.createElement('div');
    c.className = 'ongoing-field-ctrl';
    const rb = _pregMakeRevertBtn(hKey, ['self', 'pregnancy', 'conceived_day']);
    if (rb) c.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '-20';
    inp.max = '9999';
    inp.step = '1';
    inp.className = 'w-xs';
    inp.value = String(conceivedDay);
    inp.onchange = (e) => {
      setHeroinePregnancyPathValue(saveData, hKey, ['self', 'pregnancy', 'conceived_day'], e.target.value, { type: 'number', min: -20, max: 9999 }, initialSaveData);
      notifyDataChanged();
    };
    const syncBtn = document.createElement('button');
    syncBtn.type = 'button';
    syncBtn.className = 'small-btn secondary';
    syncBtn.textContent = '⇄';
    syncBtn.title = _pregL('preg.field.sync_cday_tip', '依目前天數 (D{cur} - {d}天) 自動換算受孕日為 D{target}', { cur: curDay, d: days, target: curDay - days });
    syncBtn.onclick = () => {
      setHeroinePregnancyPathValue(saveData, hKey, ['self', 'pregnancy', 'conceived_day'], curDay - days, { type: 'number', min: -20, max: 9999 }, initialSaveData);
      notifyDataChanged();
    };
    c.append(inp, syncBtn);
    r.appendChild(c);
    col1.appendChild(r);
  }

  // by / believes / raised_by / conceived_how
  [
    { key: 'by',        lbl: _pregL('preg.field.by', '實際生父'),         allowEmpty: true, allowUnknown: false },
    { key: 'believes',  lbl: _pregL('preg.field.believes', '女方認知生父'), allowEmpty: true, allowUnknown: true },
    { key: 'raised_by', lbl: _pregL('preg.field.raised_by', '名義養父'),   allowEmpty: true, allowUnknown: false }
  ].forEach(sp => {
    const r = document.createElement('div');
    r.className = 'ongoing-field-row';
    r.appendChild(mkLabel(sp.lbl, `self.pregnancy.${sp.key}`));
    const c = document.createElement('div');
    c.className = 'ongoing-field-ctrl';
    const rb = _pregMakeRevertBtn(hKey, ['self', 'pregnancy', sp.key]);
    if (rb) c.appendChild(rb);
    c.appendChild(buildActorSelect(['self', 'pregnancy', sp.key], String(p[sp.key] || ''), sp));
    r.appendChild(c);
    col1.appendChild(r);
  });

  {
    const r = document.createElement('div');
    r.className = 'ongoing-field-row';
    r.appendChild(mkLabel(_pregL('preg.field.conceived_how', '受孕經過'), 'self.pregnancy.conceived_how'));
    const c = document.createElement('div');
    c.className = 'ongoing-field-ctrl';
    const rb = _pregMakeRevertBtn(hKey, ['self', 'pregnancy', 'conceived_how']);
    if (rb) c.appendChild(rb);
    const listId = `preg_how_dl_${hKey}`;
    const dl = document.createElement('datalist');
    dl.id = listId;
    const howMap = {
      drunk:  _pregL('preg.val.how_drunk', '醉倒受孕 (drunk)'),
      forced: _pregL('preg.val.how_forced', '強迫受孕 (forced)')
    };
    PREG_CONCEIVED_HOW_VALUES.forEach(v => {
      if (!v) return;
      const o = document.createElement('option');
      o.value = v;
      o.textContent = howMap[v] || v;
      dl.appendChild(o);
    });
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'w-sel-sm';
    inp.setAttribute('list', listId);
    inp.placeholder = _pregL('preg.val.how_normal', '一般／未標記');
    inp.value = String(p.conceived_how || '');
    inp.onchange = (e) => {
      setHeroinePregnancyPathValue(saveData, hKey, ['self', 'pregnancy', 'conceived_how'], e.target.value.trim(), { type: 'string' }, initialSaveData);
      notifyDataChanged();
    };
    c.append(inp, dl);
    r.appendChild(c);
    col1.appendChild(r);
  }

  // [欄 2] 察覺與攤牌狀態機
  const col2 = document.createElement('div');
  col2.className = 'ongoing-sub-card';
  const c2H = document.createElement('h4');
  c2H.textContent = _pregL('preg.active.sec_state', '🔔 察覺與攤牌狀態');
  col2.appendChild(c2H);

  [
    { key: 'known',             lbl: _pregL('preg.field.known', '已察覺懷孕'),         tip: _pregL('preg.field.known.tip', '滿 {aware} 天清晨結算後轉為 true', { aware: awareDay }) },
    { key: 'reveal',            lbl: _pregL('preg.field.reveal', '待攤牌詢問'),        tip: _pregL('preg.field.reveal.tip', '待與主角攤牌討論生父時為 true') },
    { key: 'told',              lbl: _pregL('preg.field.told', '已告知對象'),          tip: '' },
    { key: 'alone',             lbl: _pregL('preg.field.alone', '獨自扶養'),           tip: _pregL('preg.field.alone.tip', '對象否認後決定獨自生下') },
    { key: 'man_accepts_child', lbl: _pregL('preg.field.man_accepts', '男方承認孩子'), tip: '' }
  ].forEach(sp => {
    const r = document.createElement('div');
    r.className = 'ongoing-field-row';
    r.appendChild(mkLabel(sp.lbl, `self.pregnancy.${sp.key}`, sp.tip));
    const c = document.createElement('div');
    c.className = 'ongoing-field-ctrl';
    const rb = _pregMakeRevertBtn(hKey, ['self', 'pregnancy', sp.key]);
    if (rb) c.appendChild(rb);
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = Boolean(p[sp.key]);
    chk.onchange = (e) => {
      setHeroinePregnancyPathValue(saveData, hKey, ['self', 'pregnancy', sp.key], e.target.checked, { type: 'boolean' }, initialSaveData);
      notifyDataChanged();
    };
    c.appendChild(chk);
    r.appendChild(c);
    col2.appendChild(r);
  });

  // [欄 3] 候選生父清單 (candidates[])
  const col3 = document.createElement('div');
  col3.className = 'ongoing-sub-card';
  const c3H = document.createElement('h4');
  const c3Title = document.createElement('span');
  c3Title.textContent = _pregL('preg.active.sec_candidates', '👥 生父候選清單');
  c3H.appendChild(c3Title);
  if (_pregAdvancedMode) {
    c3H.appendChild(document.createTextNode(' '));
    c3H.appendChild(_pregMakeKeyChip('self.pregnancy.candidates[]'));
  }
  const c3Rb = _pregMakeRevertBtn(hKey, ['self', 'pregnancy', 'candidates']);
  if (c3Rb) {
    c3H.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:6px;';
    c3H.appendChild(c3Rb);
  }
  col3.appendChild(c3H);

  const candTip = document.createElement('div');
  candTip.className = 'ongoing-field-tip';
  candTip.style.marginBottom = '8px';
  candTip.textContent = _pregL('preg.active.candidates_tip', '第 {aware} 天清晨結算後寫入此清單；點擊膠囊可直接增刪候選對象。', { aware: awareDay });
  col3.appendChild(candTip);

  const curCands = Array.isArray(p.candidates) ? p.candidates : [];
  const allCandChoices = Array.from(new Set([..._pregActorChoices(false), ...curCands]));
  const candPills = document.createElement('div');
  candPills.className = 'pill-group';
  allCandChoices.forEach(aid => {
    const on = curCands.includes(aid);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill ${on ? 'selected' : ''}`;
    btn.textContent = `${on ? '✓ ' : ''}${_pregActorLabel(aid)}`;
    btn.onclick = () => {
      toggleHeroinePregnancyCandidate(saveData, hKey, aid, !on, initialSaveData);
      notifyDataChanged();
    };
    candPills.appendChild(btn);
  });
  col3.appendChild(candPills);

  coreGrid.append(col1, col2, col3);
  card.appendChild(coreGrid);

  // --- 選項 A：若未滿 7 天未察覺，內嵌摺疊之暫時性生父認知微調 ---
  if (isEarlyUnaware) {
    const forceOpen = Boolean(_pregAutoOpenEarlyHero && (_pregAutoOpenEarlyHero === 'ALL' || _pregAutoOpenEarlyHero === hKey));
    const earlyDet = _buildEarlyHeroCognitionDetails(hKey, forceOpen);
    if (earlyDet) card.appendChild(earlyDet);
  }

  // --- 🧪 進階實驗開關開啟時：顯示全部未驗證／底層懷孕鍵 ---
  if (_pregAdvancedMode) {
    card.appendChild(_buildPregnancyAdvancedSection(hKey, hero));
  }

  return card;
}

function _buildPregnancyAdvancedSection(hKey, hero) {
  const wrap = document.createElement('div');
  wrap.className = 'ongoing-adv-section';

  const banner = document.createElement('div');
  banner.className = 'ongoing-adv-banner';
  banner.textContent = _pregL(
    'preg.adv.banner',
    '🧪 進階實驗模式已開啟：本區部分欄位的中文名稱與說明係依存檔結構推估，可能與遊戲實際作用略有出入；未驗證之數值建議優先保留存檔原值或先備份再測試（僅於實際修改時懶寫入並支援單項 ↺ 還原）。'
  );
  wrap.appendChild(banner);

  const grid = document.createElement('div');
  grid.className = 'ongoing-adv-grid';

  const { awareDay } = (typeof getHeroineBirthDaysInfo === 'function')
    ? getHeroineBirthDaysInfo(hero)
    : { awareDay: 7 };

  PREG_ADV_FIELD_SPECS.forEach(spec => {
    if (spec.tokens.join('.') === 'self.birth_days') return;
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';

    const lblW = document.createElement('div');
    lblW.className = 'ongoing-field-lbl';
    const top = document.createElement('div');
    top.className = 'ongoing-field-lbl-top';
    const spTxt = document.createElement('span');
    spTxt.textContent = _pregL(spec.labelKey, spec.fallback);
    top.append(spTxt, _pregMakeKeyChip(spec.tokens.join('.')));
    lblW.appendChild(top);
    if (spec.tip) {
      const tipEl = document.createElement('div');
      tipEl.className = 'ongoing-field-tip';
      tipEl.textContent = _pregL(`${spec.labelKey}.tip`, spec.tip, { aware: awareDay });
      lblW.appendChild(tipEl);
    }

    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _pregMakeRevertBtn(hKey, spec.tokens);
    if (rb) ctrl.appendChild(rb);

    const curVal = _intLogicGetNested(hero, spec.tokens);
    const hasVal = curVal !== undefined && curVal !== null;

    if (spec.type === 'boolean') {
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(hasVal ? curVal : false);
      chk.onchange = (e) => {
        setHeroinePregnancyPathValue(saveData, hKey, spec.tokens, e.target.checked, { ...spec, lazyDeleteFalse: true }, initialSaveData);
        notifyDataChanged();
      };
      ctrl.appendChild(chk);
    } else if (spec.type === 'actor') {
      const sel = document.createElement('select');
      sel.className = 'w-sel-auto';
      const curStr = hasVal ? String(curVal) : '';
      const o0 = document.createElement('option');
      o0.value = '';
      o0.textContent = _pregL('preg.val.none', '無');
      if (!curStr) o0.selected = true;
      sel.appendChild(o0);
      _pregActorChoices(Boolean(spec.allowUnknown), curStr).forEach(aid => {
        const o = document.createElement('option');
        o.value = aid;
        o.textContent = _pregActorLabel(aid);
        if (aid === curStr) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = (e) => {
        setHeroinePregnancyPathValue(saveData, hKey, spec.tokens, e.target.value, { type: 'string' }, initialSaveData);
        notifyDataChanged();
      };
      ctrl.appendChild(sel);
    } else if (spec.type === 'number') {
      const inp = document.createElement('input');
      inp.type = 'number';
      if (typeof spec.min === 'number') inp.min = String(spec.min);
      if (typeof spec.max === 'number') inp.max = String(spec.max);
      if (typeof spec.step === 'number') inp.step = String(spec.step);
      inp.className = 'w-xs';
      inp.placeholder = '—';
      inp.value = hasVal ? String(curVal) : '';
      inp.onchange = (e) => {
        setHeroinePregnancyPathValue(saveData, hKey, spec.tokens, e.target.value, spec, initialSaveData);
        notifyDataChanged();
      };
      ctrl.appendChild(inp);
    } else {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'w-sel-sm';
      inp.placeholder = '—';
      inp.value = hasVal ? String(curVal) : '';
      inp.onchange = (e) => {
        setHeroinePregnancyPathValue(saveData, hKey, spec.tokens, e.target.value, { type: 'string' }, initialSaveData);
        notifyDataChanged();
      };
      ctrl.appendChild(inp);
    }

    row.append(lblW, ctrl);
    grid.appendChild(row);
  });

  wrap.appendChild(grid);
  return wrap;
}

function _buildChildrenRecordsCard(motherList, allHeroKeys) {
  const card = document.createElement('div');
  card.className = 'card preg-children-card';

  const h3 = document.createElement('h3');
  const titleSp = document.createElement('span');
  titleSp.textContent = _pregL('preg.children.title', '👶 已生產子嗣與生育紀錄（{n} 位女角）', { n: motherList.length });
  h3.appendChild(titleSp);
  if (_pregAdvancedMode) h3.appendChild(_pregMakeKeyChip('self.children[] + talent_counts.births'));
  card.appendChild(h3);

  const modeHint = document.createElement('div');
  modeHint.className = 'hint';
  modeHint.style.marginBottom = '4px';
  modeHint.textContent = _pregAdvancedMode
    ? _pregL('preg.children.lab_hint', '🧪 進階實驗模式：可手動編輯、刪除或新增子嗣紀錄與累計生育次數（兩者於實機中未必 1:1 對應，編輯子嗣不會自動加減累計生育次數或撤回素質）。')
    : _pregL('preg.children.ro_hint', '一般模式下為唯讀總覽（避免破壞累計生育計數與素質關聯）；若要編輯、刪除或手動新增子嗣紀錄，請開啟右上「🧪 進階實驗模式」。');
  card.appendChild(modeHint);

  motherList.forEach(rec => {
    const { hKey, children, births } = rec;
    const block = document.createElement('div');
    block.className = 'preg-mother-block';

    const mHead = document.createElement('div');
    mHead.className = 'preg-mother-head';

    const hLink = document.createElement('span');
    hLink.className = `char-link hc-${hKey}`;
    hLink.style.fontWeight = 'bold';
    hLink.textContent = `🎀 ${getHeroineName(hKey, true)}`;
    hLink.onclick = () => {
      if (typeof switchSection === 'function') switchSection('characters', `hero:${hKey}`);
    };

    const bCtrl = document.createElement('div');
    bCtrl.className = 'ongoing-field-ctrl';
    if (_pregAdvancedMode) {
      const bLbl = document.createElement('span');
      bLbl.style.cssText = 'font-size:0.82em; color:var(--text-sub);';
      bLbl.textContent = _pregL('preg.children.births_lbl', '累計生育次數：');
      const bRev = _pregMakeRevertBtn(hKey, ['talent_counts', 'births']);
      const bInp = document.createElement('input');
      bInp.type = 'number';
      bInp.min = '0';
      bInp.max = '99';
      bInp.step = '1';
      bInp.className = 'w-xs';
      bInp.value = String(births);
      bInp.onchange = (e) => {
        setHeroinePregnancyPathValue(saveData, hKey, ['talent_counts', 'births'], e.target.value, { type: 'number', min: 0, max: 99 }, initialSaveData);
        notifyDataChanged();
      };
      bCtrl.append(bLbl);
      if (bRev) bCtrl.appendChild(bRev);
      bCtrl.appendChild(bInp);
    } else {
      const bBadge = document.createElement('span');
      bBadge.className = 'mini-tag info';
      bBadge.textContent = _pregL('preg.children.births_badge', '累計生育 {n} 次 · 紀錄 {c} 筆', { n: births, c: children.length });
      bCtrl.appendChild(bBadge);
    }

    mHead.append(hLink, bCtrl);
    block.appendChild(mHead);

    if (children.length === 0) {
      const emp = document.createElement('div');
      emp.style.cssText = 'font-size:0.8em; color:var(--text-muted);';
      emp.textContent = _pregL('preg.children.none_arr', '（目前無逐筆子嗣清單紀錄）');
      block.appendChild(emp);
    } else {
      const tbl = document.createElement('table');
      tbl.className = _pregAdvancedMode
        ? 'rel-table preg-children-table is-edit'
        : 'rel-table preg-children-table';
      const colgroup = document.createElement('colgroup');
      const colClasses = ['preg-col-idx', 'preg-col-day', 'preg-col-father', 'preg-col-believes'];
      if (_pregAdvancedMode) colClasses.push('preg-col-act');
      colClasses.forEach(cls => {
        const col = document.createElement('col');
        col.className = cls;
        colgroup.appendChild(col);
      });
      tbl.appendChild(colgroup);

      const thead = document.createElement('thead');
      const htr = document.createElement('tr');
      const cols = [
        '#',
        _pregL('preg.children.th_day', '出生日'),
        _pregL('preg.children.th_father', '實際生父'),
        _pregL('preg.children.th_believes', '認知生父')
      ];
      if (_pregAdvancedMode) cols.push(_pregL('preg.children.th_act', '操作'));
      cols.forEach(t => {
        const th = document.createElement('th');
        th.textContent = t;
        htr.appendChild(th);
      });
      thead.appendChild(htr);
      tbl.appendChild(thead);

      const tbody = document.createElement('tbody');
      children.forEach((ch, idx) => {
        const tr = document.createElement('tr');

        const tdIdx = document.createElement('td');
        tdIdx.textContent = `#${idx + 1}`;

        if (!_pregAdvancedMode) {
          const tdDay = document.createElement('td');
          tdDay.textContent = `Day ${Number(ch?.day) || 0}`;
          const tdF = document.createElement('td');
          tdF.textContent = _pregActorLabel(String(ch?.father || ''));
          const tdB = document.createElement('td');
          tdB.textContent = _pregActorLabel(String(ch?.believes || ''));
          tr.append(tdIdx, tdDay, tdF, tdB);
        } else {
          const tdDay = document.createElement('td');
          const dInp = document.createElement('input');
          dInp.type = 'number';
          dInp.min = '0';
          dInp.step = '1';
          dInp.className = 'w-xs';
          dInp.value = String(Number(ch?.day) || 0);
          dInp.onchange = (e) => {
            setHeroineChildField(saveData, hKey, idx, 'day', e.target.value);
            notifyDataChanged();
          };
          tdDay.appendChild(dInp);

          const mkChildSel = (field, allowUnknown) => {
            const sel = document.createElement('select');
            sel.className = 'w-sel-auto';
            const cur = String(ch?.[field] || '');
            const o0 = document.createElement('option');
            o0.value = '';
            o0.textContent = _pregL('preg.val.none', '無');
            if (!cur) o0.selected = true;
            sel.appendChild(o0);
            _pregActorChoices(allowUnknown, cur).forEach(aid => {
              const o = document.createElement('option');
              o.value = aid;
              o.textContent = _pregActorLabel(aid);
              if (aid === cur) o.selected = true;
              sel.appendChild(o);
            });
            sel.onchange = (e) => {
              setHeroineChildField(saveData, hKey, idx, field, e.target.value);
              notifyDataChanged();
            };
            return sel;
          };

          const tdF = document.createElement('td');
          tdF.appendChild(mkChildSel('father', false));
          const tdB = document.createElement('td');
          tdB.appendChild(mkChildSel('believes', true));

          const tdAct = document.createElement('td');
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'small-btn danger-btn';
          delBtn.textContent = '✕';
          delBtn.title = L('common.btn_delete');
          delBtn.onclick = async () => {
            if (!(await showConfirmDialog(_pregL('preg.children.confirm_del', '確定刪除 {hero} 的第 {n} 筆子嗣紀錄嗎？（不會自動減少累計生育次數）', { hero: getHeroineName(hKey, true), n: idx + 1 }), { danger: true }))) return;
            deleteHeroineChildAt(saveData, hKey, idx);
            notifyDataChanged();
          };
          tdAct.appendChild(delBtn);
          tr.append(tdIdx, tdDay, tdF, tdB, tdAct);
        }

        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      block.appendChild(tbl);
    }

    card.appendChild(block);
  });

  // 進階實驗模式：新增單筆子嗣紀錄列
  if (_pregAdvancedMode && Array.isArray(allHeroKeys) && allHeroKeys.length > 0) {
    if (!_pregAddChildHero || !allHeroKeys.includes(_pregAddChildHero)) {
      _pregAddChildHero = motherList[0]?.hKey || allHeroKeys[0];
    }
    const curDay = Number(saveData?.day) || 1;
    if (_pregAddChildDay === '') _pregAddChildDay = String(curDay);

    const addBar = document.createElement('div');
    addBar.className = 'progress-add-row';
    addBar.style.cssText = 'margin-top:4px; padding-top:8px; border-top:1px dashed #313244;';

    const addLbl = document.createElement('span');
    addLbl.style.cssText = 'font-size:0.82em; color:#fab387; font-weight:bold;';
    addLbl.textContent = _pregL('preg.children.add_lbl', '🧪 新增子嗣紀錄：');

    const hSel = document.createElement('select');
    hSel.className = 'w-sel-auto';
    allHeroKeys.forEach(hk => {
      const o = document.createElement('option');
      o.value = hk;
      o.textContent = `🎀 ${getHeroineName(hk, true)}`;
      if (hk === _pregAddChildHero) o.selected = true;
      hSel.appendChild(o);
    });
    hSel.onchange = (e) => { _pregAddChildHero = e.target.value; };

    const dInp = document.createElement('input');
    dInp.type = 'number';
    dInp.min = '0';
    dInp.step = '1';
    dInp.className = 'w-xs';
    dInp.title = _pregL('preg.children.th_day', '出生日');
    dInp.value = _pregAddChildDay;
    dInp.oninput = (e) => { _pregAddChildDay = e.target.value; };

    const mkAddActorSel = (curVal, allowUnknown, prefixTxt, onChg) => {
      const s = document.createElement('select');
      s.className = 'w-sel-auto';
      _pregActorChoices(allowUnknown, curVal).forEach(aid => {
        const o = document.createElement('option');
        o.value = aid;
        o.textContent = `${prefixTxt}：${_pregActorLabel(aid)}`;
        if (aid === curVal) o.selected = true;
        s.appendChild(o);
      });
      s.onchange = (e) => onChg(e.target.value);
      return s;
    };

    const fSel = mkAddActorSel(_pregAddChildFather, false, _pregL('preg.children.short_father', '實父'), v => { _pregAddChildFather = v; });
    const bSel = mkAddActorSel(_pregAddChildBelieves, true, _pregL('preg.children.short_bel', '認知'), v => { _pregAddChildBelieves = v; });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'small-btn purple-btn';
    addBtn.textContent = _pregL('preg.children.btn_add', '➕ 新增子嗣');
    addBtn.onclick = () => {
      addHeroineChildRecord(saveData, _pregAddChildHero, {
        day: Number(_pregAddChildDay) || curDay,
        father: _pregAddChildFather,
        believes: _pregAddChildBelieves
      });
      notifyDataChanged();
    };

    addBar.append(addLbl, hSel, dInp, fSel, bSel, addBtn);
    card.appendChild(addBar);
  }

  return card;
}

function _renderActivePregnancyView(wrap, records) {
  const { pregnantList, motherList, allHeroKeys } = records;

  if (pregnantList.length === 0 && motherList.length === 0 && !_pregAdvancedMode) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'card ongoing-empty-card';
    const et = document.createElement('div');
    et.className = 'ongoing-empty-title';
    et.textContent = _pregL('preg.active.empty_title', '目前存檔中沒有懷孕中或已生產的女角');
    const ed = document.createElement('div');
    ed.className = 'ongoing-empty-desc';
    ed.style.marginBottom = '12px';
    ed.textContent = _pregL('preg.active.empty_desc', '當有女角處於懷孕期或已有子嗣紀錄時，可在此直接微調天數、生父認知、候選清單與進階狀態機而不重寫其他欄位。');
    const btnRow = document.createElement('div');
    btnRow.style.cssText = 'display:flex; justify-content:center; gap:8px; flex-wrap:wrap;';
    const goSetupBtn = document.createElement('button');
    goSetupBtn.type = 'button';
    goSetupBtn.className = 'small-btn purple-btn';
    goSetupBtn.textContent = _pregL('preg.active.btn_goto_setup', '➕ 前往「新增懷孕設定」');
    goSetupBtn.onclick = () => {
      _pregActiveView = 'pregnancy';
      renderEditor();
    };
    const goCycleBtn = document.createElement('button');
    goCycleBtn.type = 'button';
    goCycleBtn.className = 'small-btn secondary';
    goCycleBtn.textContent = _pregL('preg.active.btn_goto_cycle', '🩸 調整危險日與孕期天數');
    goCycleBtn.onclick = () => {
      _pregActiveView = 'cycle';
      renderEditor();
    };
    btnRow.append(goSetupBtn, goCycleBtn);
    emptyCard.append(et, ed, btnRow);
    wrap.appendChild(emptyCard);
    return;
  }

  pregnantList.forEach(rec => {
    wrap.appendChild(_buildActivePregnancyCard(rec));
  });

  if (motherList.length > 0 || _pregAdvancedMode) {
    wrap.appendChild(_buildChildrenRecordsCard(motherList, allHeroKeys));
  }
}

function _buildAllHeroinesBirthDaysCard() {
  const card = document.createElement('div');
  card.className = 'card preg-birth-days-card';

  const hKeys = getAllHeroineKeys().filter(k => saveData?.heroines?.[k]);
  const writeHeroBirthDays = (hKey, nextVal) => {
    if (typeof setHeroineBirthDaysSynced === 'function') {
      setHeroineBirthDaysSynced(saveData, hKey, nextVal, initialSaveData);
      return;
    }
    const h = saveData?.heroines?.[hKey];
    if (!h) return;
    const initRaw = getInitialByPath(['heroines', hKey, 'self', 'birth_days']);
    const hadInit = initRaw !== undefined;
    if (nextVal === '' || nextVal === null || nextVal === undefined) {
      if (!hadInit) {
        if (h.self && Object.prototype.hasOwnProperty.call(h.self, 'birth_days')) {
          delete h.self.birth_days;
        }
      } else {
        if (!h.self) h.self = {};
        h.self.birth_days = 14;
      }
      return;
    }
    const n = Math.max(3, Math.min(60, Math.round(Number(nextVal) || 14)));
    if (!hadInit && n === 14) {
      if (h.self && Object.prototype.hasOwnProperty.call(h.self, 'birth_days')) {
        delete h.self.birth_days;
      }
      return;
    }
    if (!h.self) h.self = {};
    h.self.birth_days = n;
  };

  let anyChanged = false;
  hKeys.forEach(hKey => {
    const curRaw = saveData.heroines[hKey]?.self?.birth_days;
    const initRaw = getInitialByPath(['heroines', hKey, 'self', 'birth_days']);
    if ((curRaw === undefined ? '' : String(curRaw)) !== (initRaw === undefined ? '' : String(initRaw))) {
      anyChanged = true;
    }
  });

  const h3 = document.createElement('h3');
  const titleSp = document.createElement('span');
  titleSp.textContent = _pregL('preg.birth_days.card_title', '⏱️ 各女角距生產天數');
  titleSp.title = L('common.param_prefix', { param: 'heroines.*.self.birth_days' });

  const batchWrap = document.createElement('div');
  batchWrap.className = 'estate-batch-group';
  const batchLbl = document.createElement('span');
  batchLbl.className = 'estate-batch-lbl';
  batchLbl.textContent = _pregL('preg.birth_days.batch_lbl', '全員：');
  batchWrap.appendChild(batchLbl);

  [
    { val: 3,  label: _pregL('preg.birth_days.opt_days', '{d} 天', { d: 3 }) },
    { val: 7,  label: _pregL('preg.birth_days.opt_days', '{d} 天', { d: 7 }) },
    { val: 14, label: _pregL('preg.birth_days.opt_default', '14 天 (預設)') },
    { val: 28, label: _pregL('preg.birth_days.opt_days', '{d} 天', { d: 28 }) },
    { val: 30, label: _pregL('preg.birth_days.opt_days', '{d} 天', { d: 30 }) },
    { val: 60, label: _pregL('preg.birth_days.opt_days', '{d} 天', { d: 60 }) }
  ].forEach(preset => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'small-btn secondary';
    btn.textContent = preset.label;
    btn.onclick = () => {
      hKeys.forEach(k => writeHeroBirthDays(k, preset.val));
      notifyDataChanged();
    };
    batchWrap.appendChild(btn);
  });

  if (anyChanged) {
    const revAllBtn = document.createElement('button');
    revAllBtn.type = 'button';
    revAllBtn.className = 'revert-btn';
    revAllBtn.textContent = '↺';
    revAllBtn.title = L('common.revert_group');
    revAllBtn.onclick = () => {
      hKeys.forEach(k => {
        const initRaw = getInitialByPath(['heroines', k, 'self', 'birth_days']);
        if (typeof setHeroineBirthDaysSynced === 'function') {
          setHeroineBirthDaysSynced(saveData, k, initRaw === undefined ? '' : initRaw, initialSaveData);
        } else {
          const h = saveData.heroines[k];
          if (initRaw === undefined) {
            if (h?.self) delete h.self.birth_days;
          } else {
            if (!h.self) h.self = {};
            h.self.birth_days = initRaw;
          }
        }
      });
      notifyDataChanged();
    };
    batchWrap.appendChild(revAllBtn);
  }

  h3.append(titleSp, batchWrap);
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = _pregL(
    'preg.birth_days.card_hint',
    '懷孕到生產所需天數（3–60 天，預設 14 天）；察覺懷孕與肚子變大是在一半的天數時。'
  );
  card.appendChild(hint);

  const rowsGrid = document.createElement('div');
  rowsGrid.className = 'preg-birth-days-grid';

  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const curRaw = h?.self?.birth_days;
    const initRaw = getInitialByPath(['heroines', hKey, 'self', 'birth_days']);
    const hadInit = initRaw !== undefined;
    const bdInfo = (typeof getHeroineBirthDaysInfo === 'function')
      ? getHeroineBirthDaysInfo(h)
      : (() => {
          const eff = (curRaw !== undefined && curRaw !== null && curRaw !== '' && Number.isFinite(Number(curRaw)))
            ? Number(curRaw)
            : 14;
          return { birthDays: eff, awareDay: Math.max(1, Math.ceil(eff / 2)) };
        })();
    const effDays = bdInfo.birthDays;
    const awareDay = bdInfo.awareDay;
    const isChanged = (curRaw === undefined ? '' : String(curRaw)) !== (initRaw === undefined ? '' : String(initRaw));

    const row = document.createElement('div');
    row.className = 'field';

    const nameLk = document.createElement('span');
    nameLk.className = `char-link hc-${hKey}`;
    nameLk.textContent = getHeroineName(hKey, true);
    nameLk.title = L('common.param_prefix', { param: `heroines.${hKey}.self.birth_days` });
    nameLk.onclick = () => {
      if (typeof jumpToCharacter === 'function') jumpToCharacter(`hero:${hKey}`);
      else if (typeof switchSection === 'function') switchSection('characters', `hero:${hKey}`);
    };
    row.appendChild(nameLk);

    const ctrl = document.createElement('div');
    ctrl.className = 'ctrl-wrap';
    ctrl.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:nowrap;';

    if (isChanged) {
      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = 'revert-btn';
      revBtn.textContent = '↺';
      revBtn.title = L('common.revert_to', { val: hadInit ? initRaw : '14' });
      revBtn.onclick = () => {
        if (typeof setHeroineBirthDaysSynced === 'function') {
          setHeroineBirthDaysSynced(saveData, hKey, hadInit ? initRaw : '', initialSaveData);
        } else if (!hadInit) {
          if (h.self) delete h.self.birth_days;
        } else {
          if (!h.self) h.self = {};
          h.self.birth_days = initRaw;
        }
        notifyDataChanged();
      };
      ctrl.appendChild(revBtn);
    }

    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '3';
    inp.max = '60';
    inp.step = '1';
    inp.className = 'w-num-sm preg-bd-inp';
    inp.placeholder = '14';
    inp.value = (curRaw !== undefined && curRaw !== null) ? String(curRaw) : '';
    inp.title = `${_pregL('hero.field.birth_days.tip', '懷孕到生產所需天數（3–60 天，預設 14）；察覺懷孕與肚子變大為一半天數')}｜${L('common.param_prefix', { param: `heroines.${hKey}.self.birth_days` })}`;
    if (isChanged) inp.classList.add('is-changed');
    inp.onchange = (e) => {
      writeHeroBirthDays(hKey, e.target.value.trim());
      notifyDataChanged();
    };

    const awBadge = document.createElement('span');
    awBadge.className = `mini-tag preg-bd-badge${effDays !== 14 ? ' info' : ''}`;
    awBadge.textContent = _pregL('hero.field.birth_days.aware_badge', '察覺 D{d}', { d: awareDay });
    awBadge.title = _pregL('hero.field.birth_days.tip', '懷孕到生產所需天數（3–60 天，預設 14）；察覺懷孕與肚子變大為一半天數');

    ctrl.append(inp, awBadge);
    const curPreg = h?.self?.pregnancy;
    const curPregDays = Number(curPreg?.days) || 0;
    if (curPreg && (curPregDays > 0 || curPreg.by)) {
      const hasB = Boolean(curPreg.known || curPregDays >= awareDay);
      const pTag = document.createElement('span');
      pTag.className = curPregDays >= effDays
        ? 'mini-tag warn'
        : `mini-tag preg-belly-tag ${hasB ? 'is-belly' : 'is-early'}`;
      pTag.textContent = `${hasB ? '🤰' : '🌱'} D${curPregDays}/${effDays}`;
      pTag.title = _pregL('preg.birth_days.preg_sync_tip', '此女角懷孕中；若將距生產天數調低，懷孕天數將自動同步下修以維持小於距生產天數');
      ctrl.appendChild(pTag);
    }
    row.appendChild(ctrl);
    rowsGrid.appendChild(row);
  });

  card.appendChild(rowsGrid);
  return card;
}

// ==========================================
// Tab 3-1「🤰 懷孕與危險日管理」總入口
// ==========================================
function renderPregnancyTab(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  // 處理外部跳轉指定子視角（含相容舊 'cognition' 轉接至 'active_preg' 並展開未滿 7 天區塊）
  if (typeof window !== 'undefined' && window._pendingPregnancySection) {
    const targetSec = window._pendingPregnancySection;
    window._pendingPregnancySection = null;
    if (targetSec === 'cognition') {
      _pregActiveView = 'active_preg';
      _pregAutoOpenEarlyHero = 'ALL';
    } else if (targetSec === 'pregnancy' || targetSec === 'cycle' || targetSec === 'active_preg') {
      _pregActiveView = targetSec;
    }
  }

  if (!['active_preg', 'pregnancy', 'cycle'].includes(_pregActiveView)) {
    _pregActiveView = 'active_preg';
  }

  const records = (typeof listPregnancyAndChildRecords === 'function')
    ? listPregnancyAndChildRecords(saveData, initialSaveData)
    : { pregnantList: [], motherList: [], allHeroKeys: [] };
  const pCnt = records.pregnantList.length;
  const mCnt = records.motherList.length;
  let activeBadge = '';
  if (pCnt > 0 && mCnt > 0) {
    activeBadge = ` (${_pregL('preg.view_active_both', '孕 {p} · 產 {m}', { p: pCnt, m: mCnt })})`;
  } else if (pCnt > 0) {
    activeBadge = ` (${_pregL('preg.view_active_preg', '孕 {p}', { p: pCnt })})`;
  } else if (mCnt > 0) {
    activeBadge = ` (${_pregL('preg.view_active_mother', '產 {m}', { m: mCnt })})`;
  }

  const wrap = document.createElement('div');
  wrap.className = 'preg-hub-wrap';

  // 第 3 層級 3 段視角切換列（方式 1：預設首開「現行懷孕與產後」➔ 新增懷孕設定 ➔ 危險日管理）
  const viewBar = document.createElement('div');
  viewBar.className = 'chart-view-bar preg-view-bar';

  const seg = document.createElement('div');
  seg.className = 'ov-seg-group chart-view-seg';
  const viewDefs = [
    { id: 'active_preg', label: `${_pregL('preg.view_active', '🤱 現行懷孕與產後')}${activeBadge}` },
    { id: 'pregnancy',   label: _pregL('preg.view_setup', '➕ 新增懷孕設定') },
    { id: 'cycle',       label: _pregL('preg.view_cycle', '🩸 危險日與孕期天數') }
  ];
  viewDefs.forEach(vd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${_pregActiveView === vd.id ? 'active' : ''}`;
    b.textContent = vd.label;
    b.onclick = () => {
      _pregActiveView = vd.id;
      _pregAutoOpenEarlyHero = '';
      renderEditor();
    };
    seg.appendChild(b);
  });
  viewBar.appendChild(seg);

  if (_pregActiveView === 'active_preg') {
    const advPill = document.createElement('label');
    advPill.className = `progress-toggle-pill ongoing-adv-toggle ${_pregAdvancedMode ? 'is-on' : ''}`;
    advPill.title = _pregL('preg.adv.toggle_tip', '開啟後顯示原始 JSON 鍵名並解鎖男戀人事件 (man_lover)、產後追蹤鍵 (pack.noncon.preg_*) 與隱藏懷孕旗標');
    const advChk = document.createElement('input');
    advChk.type = 'checkbox';
    advChk.checked = _pregAdvancedMode;
    advChk.onchange = (e) => {
      _pregAdvancedMode = e.target.checked;
      renderEditor();
    };
    const advTxt = document.createElement('span');
    advTxt.textContent = _pregL('preg.adv.toggle_lbl', '🧪 進階實驗模式（顯示原鍵名與進階懷孕鍵）');
    advPill.append(advChk, advTxt);
    viewBar.appendChild(advPill);
  }

  wrap.appendChild(viewBar);

  if (_pregActiveView === 'cycle') {
    const splitGrid = document.createElement('div');
    splitGrid.className = 'preg-cycle-split-grid';
    if (typeof buildCycleCalibratorCard === 'function') {
      splitGrid.appendChild(buildCycleCalibratorCard(false, { embedded: true }));
    }
    splitGrid.appendChild(_buildAllHeroinesBirthDaysCard());
    wrap.appendChild(splitGrid);
  } else if (_pregActiveView === 'active_preg') {
    _renderActivePregnancyView(wrap, records);
    _pregAutoOpenEarlyHero = '';
  } else if (_pregActiveView === 'pregnancy') {
    const pregHost = document.createElement('div');
    pregHost.className = 'preg-scenario-host';
    if (typeof renderEmbeddedScenarioPanel === 'function') {
      renderEmbeddedScenarioPanel(pregHost, 'pregnancy');
    }
    wrap.appendChild(pregHost);
  }

  area.appendChild(wrap);
}
