// === 主分頁「💕 親密與懷孕」（tab_ongoing_sex.js）：🔥 進行中親密實況監控與介入（Tab 3-3，含 4 項快捷組合與 🧪 進階實驗開關） ===

let _ongoingSelectedActor = '';
let _ongoingAdvancedMode = false;
const _ongoingFoldState = {};

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _ongoingSelectedActor = '';
    _ongoingAdvancedMode = false;
    Object.keys(_ongoingFoldState).forEach(k => delete _ongoingFoldState[k]);
  });
}

function _ogL(key, fallback, vars = null) {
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

function _ogRoomLabel(roomId) {
  if (!roomId) return '—';
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
  const loc = (typeof L === 'function') ? L(`map.room.${roomId}`) : '';
  return (loc && loc !== `map.room.${roomId}`) ? loc : roomId;
}

function _ogPosLabel(pos) {
  if (!pos) return '—';
  if (typeof _formatOrbPositionLabel === 'function') return _formatOrbPositionLabel(pos);
  const norm = pos === 'back' ? 'doggy' : pos;
  const loc = (typeof L === 'function') ? L(`ov.chart.act_${norm}`) : '';
  return (loc && loc !== `ov.chart.act_${norm}`) ? loc : pos;
}

function _ogFaceLabel(face) {
  if (!face) return '—';
  if (typeof _formatOrbFaceLabel === 'function') return _formatOrbFaceLabel(face);
  const loc = (typeof L === 'function') ? L(`orbs.face.${face}`) : '';
  return (loc && loc !== `orbs.face.${face}`) ? loc : face;
}

function _ogPlanActionLabel(stepStr) {
  const s = String(stepStr || '').trim();
  if (!s) return '—';
  if (s.startsWith('harem_swap_to:')) {
    const hId = s.slice('harem_swap_to:'.length);
    const hName = typeof getHeroineName === 'function' ? getHeroineName(hId, true) : hId;
    return _ogL('ongoing.plan.swap_to', '🔄 換人 → {name}', { name: hName });
  }
  const loc = (typeof L === 'function') ? L(`ongoing.plan.act.${s}`) : '';
  if (loc && loc !== `ongoing.plan.act.${s}`) return loc;
  const fb = {
    kiss: '親吻',
    breast: '揉胸',
    insert: '插入',
    condom_yes: '戴套確認',
    condom_no: '無套確認',
    thrust_fast: '激烈抽插',
    thrust_slow: '緩慢抽插',
    cum: '射精準備',
    cum_inside: '🩷 內射',
    cum_outside: '🟡 外射',
    finish: '🏁 結算收尾'
  };
  return fb[s] || s;
}

function _ogMakeDatalistInput(actorKey, fieldKey, curVal, optionsList, labelMap, onChange) {
  const listId = `og_dl_core_${actorKey}_${fieldKey}`;
  const dl = document.createElement('datalist');
  dl.id = listId;
  const seen = new Set();
  (optionsList || []).forEach(v => {
    const sv = String(v ?? '');
    if (!sv || seen.has(sv)) return;
    seen.add(sv);
    const o = document.createElement('option');
    o.value = sv;
    o.textContent = labelMap?.[sv] || sv;
    dl.appendChild(o);
  });
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.className = 'w-sel-sm';
  inp.setAttribute('list', listId);
  inp.placeholder = _ogL('ongoing.val.unset', '未設定');
  inp.value = String(curVal ?? '');
  inp.onchange = (e) => onChange(e.target.value.trim());
  const frag = document.createDocumentFragment();
  frag.append(inp, dl);
  return frag;
}

function _ogNotifyAndRefresh(area) {
  if (typeof notifyDataChanged === 'function') {
    notifyDataChanged();
  } else if (typeof updateChangesReviewBadge === 'function') {
    updateChangesReviewBadge();
  }
  if (typeof renderSubNav === 'function') renderSubNav();
  renderOngoingSexTab(area);
}

function _ogMakeKeyChip(pathText) {
  const c = document.createElement('code');
  c.className = 'ongoing-key-chip';
  c.textContent = pathText;
  return c;
}

function _ogMakeRevertBtn(actorKey, tokenGroups, initValText, area) {
  const groups = Array.isArray(tokenGroups[0]) ? tokenGroups : [tokenGroups];
  const anyChanged = groups.some(toks => isOngoingSubPathChanged(initialSaveData, saveData, actorKey, toks));
  if (!anyChanged) return null;

  const rb = document.createElement('button');
  rb.type = 'button';
  rb.className = 'revert-btn';
  rb.textContent = '↺';
  rb.title = L('common.revert_to', { val: initValText });
  rb.onclick = () => {
    groups.forEach(toks => revertOngoingSexPath(saveData, initialSaveData, actorKey, toks));
    _ogNotifyAndRefresh(area);
  };
  return rb;
}

function _ogFormatInitVal(actorKey, subTokens) {
  const v = _getNestedVal(initialSaveData?.ongoing_sex?.[actorKey], subTokens);
  if (v === undefined) return _ogL('ongoing.val.unset', '未設定');
  if (v === null) return 'null';
  return String(v);
}

// ==========================================
// Tab 3-3 主入口：renderOngoingSexTab(area)
// ==========================================
function renderOngoingSexTab(area) {
  area.innerHTML = '';

  const entries = (typeof listOngoingSexEntries === 'function')
    ? listOngoingSexEntries(saveData, initialSaveData)
    : [];

  // --- 頂部控制列（場次計數 ＋ 多對切換膠囊 ＋ 🧪 進階實驗模式開關） ---
  const topCard = document.createElement('div');
  topCard.className = 'card ongoing-top-bar';

  const topLeft = document.createElement('div');
  topLeft.className = 'ongoing-top-left';

  const titleSpan = document.createElement('strong');
  titleSpan.style.fontSize = '0.98em';
  titleSpan.textContent = _ogL('ongoing.title', '🔥 進行中親密實況（{n} 場）', { n: entries.length });
  topLeft.appendChild(titleSpan);

  const hintSpan = document.createElement('span');
  hintSpan.className = 'ongoing-top-hint';
  hintSpan.textContent = _ogL('ongoing.subtitle', '中途調整會即時保留並影響後續演出、受孕與進行中寶珠（不需手動修改進行中的寶珠紀錄）');
  topLeft.appendChild(hintSpan);

  const topRight = document.createElement('div');
  topRight.className = 'ongoing-top-right';

  const advPill = document.createElement('label');
  advPill.className = `progress-toggle-pill ongoing-adv-toggle ${_ongoingAdvancedMode ? 'is-on' : ''}`;
  advPill.title = _ogL('ongoing.adv.toggle_tip', '開啟後顯示各欄位的原始 JSON 鍵名，並解鎖完整 AI 決策參數 (ai.*) 與進階場景實驗旗標 (scene.*)');
  const advChk = document.createElement('input');
  advChk.type = 'checkbox';
  advChk.checked = _ongoingAdvancedMode;
  advChk.onchange = (e) => {
    _ongoingAdvancedMode = e.target.checked;
    renderOngoingSexTab(area);
  };
  const advTxt = document.createElement('span');
  advTxt.textContent = _ogL('ongoing.adv.toggle_lbl', '🧪 進階實驗模式（顯示原鍵名與 AI 參數）');
  advPill.append(advChk, advTxt);
  topRight.appendChild(advPill);

  topCard.append(topLeft, topRight);
  area.appendChild(topCard);

  // --- 無進行中事件之乾淨空狀態（嚴格零寫入） ---
  if (entries.length === 0) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'card ongoing-empty-card';
    const eTitle = document.createElement('div');
    eTitle.className = 'ongoing-empty-title';
    eTitle.textContent = _ogL('ongoing.empty.title', '目前存檔中沒有進行中的親密互動');
    const eDesc = document.createElement('div');
    eDesc.className = 'ongoing-empty-desc';
    eDesc.textContent = _ogL(
      'ongoing.empty.desc',
      '此分頁僅在存檔當下有角色正處於親密互動進行中（ongoing_sex）時顯示內容。若要實測或中途介入，請在遊戲中聽見門外動靜或進入偷窺階段時存檔再載入。'
    );
    emptyCard.append(eTitle, eDesc);
    area.appendChild(emptyCard);
    return;
  }

  // 多場並行快速切換條（預設顯示「全部」或鎖定單場；若 >= 2 場提供快速點選）
  if (!_ongoingSelectedActor || (_ongoingSelectedActor !== 'ALL' && !entries.some(e => e.actorKey === _ongoingSelectedActor))) {
    _ongoingSelectedActor = entries.length > 1 ? 'ALL' : entries[0].actorKey;
  }

  if (entries.length > 1) {
    const pickBar = document.createElement('div');
    pickBar.className = 'pill-group';
    pickBar.style.marginBottom = '10px';

    const allPill = document.createElement('button');
    allPill.type = 'button';
    allPill.className = `pill ${_ongoingSelectedActor === 'ALL' ? 'selected' : ''}`;
    allPill.textContent = _ogL('ongoing.filter_all', '全部場次 ({n})', { n: entries.length });
    allPill.onclick = () => { _ongoingSelectedActor = 'ALL'; renderOngoingSexTab(area); };
    pickBar.appendChild(allPill);

    entries.forEach(item => {
      const aName = typeof getActorDisplayName === 'function' ? getActorDisplayName(item.actorId) : item.actorId;
      const hDisp = (item.isHarem && item.members.length > 1)
        ? item.members.map(id => (typeof getHeroineName === 'function' ? getHeroineName(id, true) : id)).join('・')
        : (typeof getHeroineName === 'function' ? getHeroineName(item.heroId, true) : item.heroId);
      const pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = `pill ${_ongoingSelectedActor === item.actorKey ? 'selected' : ''}`;
      const stIcon = item.isHarem ? '👑' : (item.isActive ? '🔥' : '⏳');
      pBtn.textContent = `${stIcon} ${aName} × ${hDisp}${item.hasChanges ? ' *' : ''}`;
      pBtn.onclick = () => { _ongoingSelectedActor = item.actorKey; renderOngoingSexTab(area); };
      pickBar.appendChild(pBtn);
    });
    area.appendChild(pickBar);
  }

  const visibleEntries = _ongoingSelectedActor === 'ALL'
    ? entries
    : entries.filter(e => e.actorKey === _ongoingSelectedActor);

  visibleEntries.forEach(item => {
    if (item.isActive) {
      area.appendChild(_buildActiveOngoingCard(item, area));
    } else {
      area.appendChild(_buildPrepOngoingCard(item, area));
    }
  });
}

// ==========================================
// 共用卡片頂部：角色組合、地點、狀態徽章與跨頁跳轉
// ==========================================
function _buildOngoingHeader(item, area) {
  const { actorKey, actorId, heroId, activeHeroId, isHarem, members, haremSlots, hasPlan, planSteps, roomId, isActive, entry, scene, satInfo, orbId, linkedOrbIndex, hasChanges, changedCount } = item;

  const head = document.createElement('div');
  head.className = 'ongoing-card-head';

  const left = document.createElement('div');
  left.className = 'ongoing-head-main';

  const pairWrap = document.createElement('div');
  pairWrap.className = 'ongoing-pair-title';

  const stageBadge = document.createElement('span');
  stageBadge.className = isActive ? 'mini-tag warn' : 'mini-tag info';
  stageBadge.textContent = isActive
    ? _ogL('ongoing.stage.active', '🔥 實況進行中')
    : _ogL('ongoing.stage.prep', '⏳ 開場預備中');
  pairWrap.appendChild(stageBadge);

  if (isHarem) {
    const hTag = document.createElement('span');
    hTag.className = 'mini-tag orb-harem-tag';
    const totalP = (members.length > 0 ? members.length : 2) + 1;
    hTag.textContent = _ogL('orbs.badge.harem', '👑 {n}P 後宮', { n: totalP });
    pairWrap.appendChild(hTag);
  }

  const actorLink = document.createElement('span');
  actorLink.className = 'char-link';
  actorLink.style.fontWeight = 'bold';
  actorLink.textContent = typeof getActorDisplayName === 'function' ? getActorDisplayName(actorId) : actorId;
  actorLink.onclick = () => {
    if (typeof switchSection === 'function') {
      switchSection('characters', actorId === 'pc' ? 'pc' : `man:${actorId}`);
    }
  };

  const crossTxt = document.createElement('span');
  crossTxt.style.color = 'var(--text-muted)';
  crossTxt.textContent = '×';

  pairWrap.append(actorLink, crossTxt);

  const heroList = (isHarem && members.length > 1) ? members : (heroId ? [heroId] : []);
  heroList.forEach((hId, idx) => {
    if (idx > 0) {
      const sep = document.createElement('span');
      sep.style.color = 'var(--text-muted)';
      sep.textContent = '・';
      pairWrap.appendChild(sep);
    }
    const heroLink = document.createElement('span');
    heroLink.className = `char-link hc-${hId}`;
    heroLink.style.fontWeight = 'bold';
    heroLink.textContent = typeof getHeroineName === 'function' ? getHeroineName(hId, true) : hId;
    heroLink.onclick = () => {
      if (typeof switchSection === 'function' && hId) {
        switchSection('characters', `hero:${hId}`);
      }
    };
    pairWrap.appendChild(heroLink);
  });

  const roomTag = document.createElement('span');
  roomTag.className = 'mini-tag';
  roomTag.textContent = `📍 ${_ogRoomLabel(roomId)}`;
  pairWrap.appendChild(roomTag);

  if (hasPlan) {
    const planTag = document.createElement('span');
    planTag.className = 'mini-tag info';
    planTag.textContent = _ogL('ongoing.badge.plan_mode', '📜 預排劇本（餘 {n} 步）', { n: planSteps.length });
    pairWrap.appendChild(planTag);
  }
  if (_ongoingAdvancedMode) {
    pairWrap.appendChild(_ogMakeKeyChip(`ongoing_sex.${actorKey}`));
  }
  if (hasChanges) {
    const chgTag = document.createElement('span');
    chgTag.className = 'mini-tag warn';
    chgTag.textContent = _ogL('ongoing.badge_changed', '已調整 {n} 項', { n: changedCount });
    pairWrap.appendChild(chgTag);
  }
  left.appendChild(pairWrap);

  // 多人站位列（標明當前主位 / 旁側 / 待機）
  if (isHarem && haremSlots) {
    const slotBar = document.createElement('div');
    slotBar.className = 'ongoing-harem-strip';
    const fmtH = (id) => (typeof getHeroineName === 'function' ? getHeroineName(id, true) : id);
    if (haremSlots.partner) {
      const sp = document.createElement('span');
      sp.className = `mini-tag orb-harem-partner-tag hc-${haremSlots.partner}`;
      sp.textContent = _ogL('orbs.harem.slot_partner', '🎯 主位：{name}', { name: fmtH(haremSlots.partner) });
      slotBar.appendChild(sp);
    }
    if (haremSlots.left) {
      const sp = document.createElement('span');
      sp.className = 'mini-tag info';
      sp.textContent = _ogL('orbs.harem.slot_left', '旁側：{name}', { name: fmtH(haremSlots.left) });
      slotBar.appendChild(sp);
    }
    const backs = [haremSlots.back, haremSlots.back2].filter(Boolean).map(fmtH);
    if (backs.length > 0) {
      const sp = document.createElement('span');
      sp.className = 'mini-tag';
      sp.textContent = _ogL('orbs.harem.slot_back', '待機：{names}', { names: backs.join('・') });
      slotBar.appendChild(sp);
    }
    left.appendChild(slotBar);
  }

  // 次列：opts 徽章、door_heard、實況預測滿足度與唯讀累計計數
  const metaRow = document.createElement('div');
  metaRow.className = 'ongoing-meta-row';

  const optsObj = (entry.opts && typeof entry.opts === 'object') ? entry.opts : {};
  if (optsObj.invite_by) {
    const t = document.createElement('span');
    t.className = 'mini-tag info';
    t.textContent = _ogL('ongoing.opt.invite_by', '邀請方：{who}', { who: optsObj.invite_by === 'her' ? _ogL('ongoing.opt.her', '女方主動') : String(optsObj.invite_by) });
    metaRow.appendChild(t);
  }
  if (optsObj.sleeping) {
    const t = document.createElement('span');
    t.className = 'mini-tag warn';
    t.textContent = _ogL('ongoing.opt.sleeping', '🌙 趁睡進行');
    metaRow.appendChild(t);
  }
  if (optsObj.no_stage) {
    const t = document.createElement('span');
    t.className = 'mini-tag';
    t.textContent = _ogL('ongoing.opt.no_stage', '直入正戲');
    metaRow.appendChild(t);
  }
  if (entry.door_heard) {
    const t = document.createElement('span');
    t.className = 'mini-tag';
    const dMap = {
      progress_undress: _ogL('ongoing.door.undress', '👂 門外聽見：脫衣動靜'),
      progress_inserted: _ogL('ongoing.door.inserted', '👂 門外聽見：親密聲響')
    };
    t.textContent = dMap[entry.door_heard] || `👂 ${entry.door_heard}`;
    metaRow.appendChild(t);
  }

  if (isActive && scene) {
    if (satInfo) {
      const satTag = document.createElement('span');
      satTag.className = 'ongoing-sat-pill';
      satTag.textContent = _ogL('ongoing.meta.sat_preview', '✨ 目前預測滿足度 {pct}% (值 {sat})', { pct: satInfo.pct, sat: satInfo.satisfaction });
      metaRow.appendChild(satTag);
    }
    if (scene.position) {
      const posTag = document.createElement('span');
      posTag.className = 'mini-tag info';
      posTag.textContent = `${_ogL('ongoing.meta.pos', '體位')}：${_ogPosLabel(scene.position)}`;
      metaRow.appendChild(posTag);
    }
    if (scene.face) {
      const faceTag = document.createElement('span');
      faceTag.className = 'mini-tag';
      faceTag.textContent = `${_ogL('ongoing.meta.face', '表情')}：${_ogFaceLabel(scene.face)}`;
      metaRow.appendChild(faceTag);
    }
    const statTag = document.createElement('span');
    statTag.className = 'mini-tag';
    statTag.textContent = _ogL(
      'ongoing.meta.counts',
      '動作 {act} · 高潮 {org} · 昏厥 {fnt} · 內射 {cin} · 外射 {cout}',
      {
        act: Number(scene.actions) || 0,
        org: Number(scene.orgasms) || 0,
        fnt: Number(scene.faints) || 0,
        cin: Number(scene.cum_inside) || 0,
        cout: Number(scene.cum_outside) || 0
      }
    );
    metaRow.appendChild(statTag);
  }

  left.appendChild(metaRow);

  // 右側：跨頁快捷跳轉與整場還原
  const right = document.createElement('div');
  right.className = 'ongoing-head-actions';

  if (linkedOrbIndex >= 0 && Array.isArray(saveData?.orbs) && saveData.orbs[linkedOrbIndex]) {
    const orbBtn = document.createElement('button');
    orbBtn.type = 'button';
    orbBtn.className = 'small-btn purple-btn';
    orbBtn.textContent = _ogL('ongoing.btn.view_orb', '🎞️ 檢視進行中寶珠 ({id}) ↗', { id: orbId });
    orbBtn.onclick = () => {
      const orbObj = saveData.orbs[linkedOrbIndex];
      if (typeof openOrbViewer === 'function') {
        openOrbViewer(orbObj, { sourceType: 'map', index: linkedOrbIndex });
      }
      if (typeof switchSection === 'function') {
        switchSection('external', 'orbs_mgr');
      }
    };
    right.appendChild(orbBtn);
  }

  const targetHeroId = activeHeroId || heroId;
  if (targetHeroId) {
    const heroBtn = document.createElement('button');
    heroBtn.type = 'button';
    heroBtn.className = 'small-btn secondary';
    heroBtn.textContent = _ogL('ongoing.btn.goto_hero', '🎀 調女角／用藥 ↗');
    heroBtn.onclick = () => {
      if (typeof switchSection === 'function') switchSection('characters', `hero:${targetHeroId}`);
    };
    right.appendChild(heroBtn);
  }

  if (hasChanges) {
    const revAllBtn = document.createElement('button');
    revAllBtn.type = 'button';
    revAllBtn.className = 'small-btn danger-btn';
    revAllBtn.textContent = _ogL('ongoing.btn.revert_entry', '↺ 還原此場');
    revAllBtn.onclick = () => {
      revertOngoingSexEntry(saveData, initialSaveData, actorKey);
      _ogNotifyAndRefresh(area);
    };
    right.appendChild(revAllBtn);
  }

  head.append(left, right);
  return head;
}

// ==========================================
// 階段 A：開場預備態卡片（尚未產生 ai / scene）
// ==========================================
function _buildPrepOngoingCard(item, area) {
  const { actorKey, entry } = item;
  const card = document.createElement('div');
  card.className = 'card ongoing-session-card is-prep';

  card.appendChild(_buildOngoingHeader(item, area));

  const infoBox = document.createElement('div');
  infoBox.className = 'hint';
  infoBox.style.marginTop = '8px';
  infoBox.textContent = _ogL(
    'ongoing.prep.hint',
    '此場親密互動剛啟動（脫衣／入場準備中），遊戲尚未建立 AI 決策與場景量表。推進 1 個動作或進入偷窺後再存檔，即可在此微調避孕、體力與量表。'
  );
  card.appendChild(infoBox);

  if (_ongoingAdvancedMode) {
    const advBox = document.createElement('div');
    advBox.className = 'ongoing-adv-section';
    const advTitle = document.createElement('div');
    advTitle.className = 'ongoing-adv-banner';
    advTitle.textContent = _ogL('ongoing.adv.prep_banner', '🧪 進階實驗：預備階段開場參數 (opts / door_heard)');
    advBox.appendChild(advTitle);

    const grid = document.createElement('div');
    grid.className = 'ongoing-adv-grid';

    const optsObj = (entry.opts && typeof entry.opts === 'object') ? entry.opts : {};
    [
      { key: 'sleeping', type: 'boolean', lbl: _ogL('ongoing.opt.sleeping', '🌙 趁睡進行') },
      { key: 'no_stage', type: 'boolean', lbl: _ogL('ongoing.opt.no_stage', '直入正戲') }
    ].forEach(sp => {
      const f = document.createElement('div');
      f.className = 'ongoing-field-row';
      const l = document.createElement('div');
      l.className = 'ongoing-field-lbl';
      l.append(document.createTextNode(sp.lbl + ' '), _ogMakeKeyChip(`opts.${sp.key}`));
      const c = document.createElement('div');
      c.className = 'ongoing-field-ctrl';
      const rb = _ogMakeRevertBtn(actorKey, ['opts', sp.key], _ogFormatInitVal(actorKey, ['opts', sp.key]), area);
      if (rb) c.appendChild(rb);
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(optsObj[sp.key]);
      chk.onchange = (e) => {
        setOngoingOptField(saveData, actorKey, sp.key, e.target.checked, { type: 'boolean' }, initialSaveData);
        _ogNotifyAndRefresh(area);
      };
      c.appendChild(chk);
      f.append(l, c);
      grid.appendChild(f);
    });

    // door_heard datalist（未窮舉枚舉，改自由輸入搭配實測建議）
    const dhRow = document.createElement('div');
    dhRow.className = 'ongoing-field-row';
    const dhL = document.createElement('div');
    dhL.className = 'ongoing-field-lbl';
    dhL.append(document.createTextNode(_ogL('ongoing.adv.door_heard', '門外聽見狀態') + ' '), _ogMakeKeyChip('door_heard'));
    const dhC = document.createElement('div');
    dhC.className = 'ongoing-field-ctrl';
    const dhRb = _ogMakeRevertBtn(actorKey, ['door_heard'], _ogFormatInitVal(actorKey, ['door_heard']), area);
    if (dhRb) dhC.appendChild(dhRb);
    const dhLabels = {
      progress_undress: _ogL('ongoing.door.undress', '👂 門外聽見：脫衣動靜'),
      progress_inserted: _ogL('ongoing.door.inserted', '👂 門外聽見：親密聲響')
    };
    dhC.appendChild(_ogMakeDatalistInput(
      actorKey, 'door_heard', String(entry.door_heard || ''), ONGOING_DOOR_HEARD_VALUES, dhLabels,
      (val) => {
        setOngoingTopField(saveData, actorKey, 'door_heard', val, { type: 'string' }, initialSaveData);
        _ogNotifyAndRefresh(area);
      }
    ));
    dhRow.append(dhL, dhC);
    grid.appendChild(dhRow);

    advBox.appendChild(grid);
    advBox.appendChild(_buildRawJsonDetails(actorKey, entry));
    card.appendChild(advBox);
  }

  return card;
}

// ==========================================
// 階段 B：實況進行態完整卡片
// ==========================================
function _buildActiveOngoingCard(item, area) {
  const { actorKey, activeHeroId, isHarem, haremMembers, hasAi, hasPlan, planSteps, entry, ai, scene } = item;
  const card = document.createElement('div');
  card.className = 'card ongoing-session-card is-active';

  card.appendChild(_buildOngoingHeader(item, area));

  // --- 1) 4 項一鍵實況快捷組合 ---
  const presetRow = document.createElement('div');
  presetRow.className = 'ongoing-preset-strip';

  const presetLbl = document.createElement('span');
  presetLbl.className = 'ongoing-preset-lbl';
  presetLbl.textContent = _ogL('ongoing.preset.label', '⚡ 一鍵介入：');
  presetRow.appendChild(presetLbl);

  [
    {
      id: 'creampie',
      cls: 'small-btn warn-btn',
      text: _ogL('ongoing.preset.creampie', '🩷 轉無套內射'),
      tip: _ogL('ongoing.preset.creampie.tip', '設為無套、開啟內射意向並將女方內射態度改為允許 (ok)，避免觸發強行反感'),
      disabled: false
    },
    {
      id: 'safe_condom',
      cls: 'small-btn info-btn',
      text: _ogL('ongoing.preset.safe_condom', '🛡️ 強制安全戴套'),
      tip: _ogL('ongoing.preset.safe_condom.tip', '設為有戴套並關閉內射意向'),
      disabled: false
    },
    {
      id: 'dual_max',
      cls: 'small-btn purple-btn',
      text: _ogL('ongoing.preset.dual_max', '⚡ 推至雙滿臨界'),
      tip: _ogL('ongoing.preset.dual_max.tip', '女角快感推至 100%（高潮臨界）、男方興奮推至 120（射精臨界）'),
      disabled: false
    },
    {
      id: 'finish_soon',
      cls: 'small-btn secondary',
      text: _ogL('ongoing.preset.finish_soon', '🏁 加速自然收尾'),
      tip: hasAi
        ? _ogL('ongoing.preset.finish_soon.tip', '將 AI 剩餘體力預算設為 0，讓遊戲於下一次推進時自然結算並完整寫入紀錄與寶珠')
        : _ogL('ongoing.preset.finish_soon.tip_plan', '房客多人採預排劇本 (plan[]) 模式，無 AI 體力預算可調；可於下方檢視剩餘劇本步數'),
      disabled: !hasAi
    }
  ].forEach(pr => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = pr.cls;
    b.textContent = pr.text;
    b.title = pr.tip;
    b.disabled = Boolean(pr.disabled);
    b.onclick = () => {
      if (b.disabled) return;
      applyOngoingSexPreset(saveData, actorKey, pr.id, initialSaveData);
      _ogNotifyAndRefresh(area);
    };
    presetRow.appendChild(b);
  });
  card.appendChild(presetRow);

  if (isHarem && activeHeroId) {
    const note = document.createElement('div');
    note.className = 'ongoing-harem-target-note';
    const actName = typeof getHeroineName === 'function' ? getHeroineName(activeHeroId, true) : activeHeroId;
    note.textContent = _ogL('ongoing.harem.active_target_note', '🎯 下方避孕與量表控制目前作用於主位女角：{name}（其餘參與女角狀態列於下方唯讀概覽）', {
      name: actName
    });
    card.appendChild(note);
  }

  // 共用欄位列建構器（進階模式開啟時自動顯示原始 JSON 鍵名）
  const makeLabelEl = (text, keyPath = '', tip = '') => {
    const wrap = document.createElement('div');
    wrap.className = 'ongoing-field-lbl';
    const top = document.createElement('div');
    top.className = 'ongoing-field-lbl-top';
    const sp = document.createElement('span');
    sp.textContent = text;
    top.appendChild(sp);
    if (_ongoingAdvancedMode && keyPath) {
      top.appendChild(_ogMakeKeyChip(keyPath));
    }
    wrap.appendChild(top);
    if (tip) {
      const sub = document.createElement('div');
      sub.className = 'ongoing-field-tip';
      sub.textContent = tip;
      wrap.appendChild(sub);
    }
    return wrap;
  };

  // --- 2) 三大核心常駐可控區塊 ---
  const coreGrid = document.createElement('div');
  coreGrid.className = 'ongoing-core-grid';

  // [Card A] 🛡️ 避孕與內射介入
  const cCard = document.createElement('div');
  cCard.className = 'ongoing-sub-card';
  const cH = document.createElement('h4');
  cH.textContent = _ogL('ongoing.sec.contraception', '🛡️ 避孕與內射介入');
  cCard.appendChild(cH);

  // A1: 內射意向 (creampie + ai.creampie 雙鍵同步)
  {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    row.appendChild(makeLabelEl(
      _ogL('ongoing.field.creampie_intent', '男方內射意向'),
      'creampie + ai.creampie',
      _ogL('ongoing.field.creampie_intent.tip', '同步控制外層與 AI 內射意向')
    ));
    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(
      actorKey,
      [['creampie'], ['ai', 'creampie']],
      _ogFormatInitVal(actorKey, ['creampie']),
      area
    );
    if (rb) ctrl.appendChild(rb);
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = Boolean(entry.creampie || ai?.creampie);
    chk.onchange = (e) => {
      setOngoingCreampieIntent(saveData, actorKey, e.target.checked);
      _ogNotifyAndRefresh(area);
    };
    ctrl.appendChild(chk);
    row.appendChild(ctrl);
    cCard.appendChild(row);
  }

  // A2: 戴套狀態 (scene.condom: true / false / null)
  {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    row.appendChild(makeLabelEl(
      _ogL('ongoing.field.condom', '目前戴套狀態'),
      'scene.condom',
      _ogL('ongoing.field.condom.tip', '改為「無套」可即時翻轉偷窺演出與受孕路徑')
    ));
    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, ['scene', 'condom'], _ogFormatInitVal(actorKey, ['scene', 'condom']), area);
    if (rb) ctrl.appendChild(rb);
    const sel = document.createElement('select');
    sel.className = 'w-sel-sm';
    const curVal = scene.condom === true ? 'true' : (scene.condom === false ? 'false' : 'null');
    [
      ['true',  _ogL('ongoing.val.condom_true', '🛡️ 有戴套 (true)')],
      ['false', _ogL('ongoing.val.condom_false', '🩷 無套 (false)')],
      ['null',  _ogL('ongoing.val.unset', '未設定')]
    ].forEach(([v, txt]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = txt;
      if (v === curVal) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => {
      setOngoingSceneCondom(saveData, actorKey, e.target.value, initialSaveData);
      _ogNotifyAndRefresh(area);
    };
    ctrl.appendChild(sel);
    row.appendChild(ctrl);
    cCard.appendChild(row);
  }

  // A3: 女方內射態度 (scene.creampie_stance，改用自由文字 + 實測 datalist)
  {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    row.appendChild(makeLabelEl(
      _ogL('ongoing.field.creampie_stance', '女方內射態度'),
      'scene.creampie_stance',
      _ogL('ongoing.field.creampie_stance.tip', '若為拒絕或未定，強行無套內射可能觸發反感扣好感')
    ));
    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, ['scene', 'creampie_stance'], _ogFormatInitVal(actorKey, ['scene', 'creampie_stance']), area);
    if (rb) ctrl.appendChild(rb);
    const stanceLabels = {
      ok: _ogL('ongoing.val.stance_ok', '允許內射 (ok)'),
      wants: _ogL('ongoing.val.stance_wants', '主動求內射 (wants)'),
      refuse: _ogL('ongoing.val.stance_refuse', '拒絕內射 (refuse)'),
      stealth: _ogL('ongoing.val.stance_stealth', '偷拔套狀態 (stealth)'),
      broken_promise: _ogL('ongoing.val.stance_broken_promise', '違約失信 (broken_promise)')
    };
    ctrl.appendChild(_ogMakeDatalistInput(
      actorKey, 'creampie_stance', String(scene.creampie_stance || ''), ONGOING_CREAMPIE_STANCES, stanceLabels,
      (val) => {
        setOngoingSceneCreampieStance(saveData, actorKey, val, initialSaveData);
        _ogNotifyAndRefresh(area);
      }
    ));
    row.appendChild(ctrl);
    cCard.appendChild(row);
  }

  // A4: 事前避孕回答 (ai.answer，自由文字 + 實測 datalist)
  if (ai) {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    row.appendChild(makeLabelEl(_ogL('ongoing.field.ai_answer', '避孕協議回答'), 'ai.answer'));
    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, ['ai', 'answer'], _ogFormatInitVal(actorKey, ['ai', 'answer']), area);
    if (rb) ctrl.appendChild(rb);
    const ansLabels = {
      condom_yes: _ogL('ongoing.val.ans_yes', '要求戴套 (condom_yes)'),
      condom_no: _ogL('ongoing.val.ans_no', '同意無套 (condom_no)')
    };
    ctrl.appendChild(_ogMakeDatalistInput(
      actorKey, 'ai_answer', String(ai.answer || ''), ONGOING_AI_ANSWERS, ansLabels,
      (val) => {
        setOngoingAiField(saveData, actorKey, 'answer', val, { type: 'string' }, initialSaveData);
        _ogNotifyAndRefresh(area);
      }
    ));
    row.appendChild(ctrl);
    cCard.appendChild(row);
  }

  // A5: 破洞套 / 偷拔套 (scene.holed / scene.stealth)
  [
    { key: 'holed',   lbl: _ogL('ongoing.field.holed', '破洞保險套') },
    { key: 'stealth', lbl: _ogL('ongoing.field.stealth', '偷拔套旗標') }
  ].forEach(sp => {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    row.appendChild(makeLabelEl(sp.lbl, `scene.${sp.key}`));
    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, ['scene', sp.key], _ogFormatInitVal(actorKey, ['scene', sp.key]), area);
    if (rb) ctrl.appendChild(rb);
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = Boolean(scene[sp.key]);
    chk.onchange = (e) => {
      setOngoingSceneField(saveData, actorKey, sp.key, e.target.checked, { type: 'boolean' }, initialSaveData);
      _ogNotifyAndRefresh(area);
    };
    ctrl.appendChild(chk);
    row.appendChild(ctrl);
    cCard.appendChild(row);
  });

  // [Card B] ⏱️ 續戰時長與 AI 引導
  const pCard = document.createElement('div');
  pCard.className = 'ongoing-sub-card';
  const pH = document.createElement('h4');
  pH.textContent = _ogL('ongoing.sec.pacing', '⏱️ 續戰時長與 AI 引導');
  pCard.appendChild(pH);

  // B1: ai.stamina + 快捷鈕
  if (ai) {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    row.appendChild(makeLabelEl(
      _ogL('ongoing.field.ai_stamina', 'AI 剩餘體力預算'),
      'ai.stamina',
      _ogL('ongoing.field.ai_stamina.tip', '拉高可延長續戰步數；設為 0 可引導自然收尾')
    ));
    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, ['ai', 'stamina'], _ogFormatInitVal(actorKey, ['ai', 'stamina']), area);
    if (rb) ctrl.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '0';
    inp.max = '9999';
    inp.step = '50';
    inp.className = 'w-sm';
    inp.value = String(Number(ai.stamina) || 0);
    inp.onchange = (e) => {
      setOngoingAiField(saveData, actorKey, 'stamina', e.target.value, { type: 'number', min: 0, max: 9999 }, initialSaveData);
      _ogNotifyAndRefresh(area);
    };
    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'small-btn secondary';
    plusBtn.textContent = '+500';
    plusBtn.title = _ogL('ongoing.btn.stamina_plus', '增加 500 體力延長續戰');
    plusBtn.onclick = () => {
      setOngoingAiField(saveData, actorKey, 'stamina', (Number(ai.stamina) || 0) + 500, { type: 'number', min: 0, max: 9999 }, initialSaveData);
      _ogNotifyAndRefresh(area);
    };
    ctrl.append(inp, plusBtn);
    row.appendChild(ctrl);
    pCard.appendChild(row);
  }

  // B2: edges_left
  {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    row.appendChild(makeLabelEl(_ogL('ongoing.field.edges_left', '剩餘寸止次數'), 'edges_left'));
    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, ['edges_left'], _ogFormatInitVal(actorKey, ['edges_left']), area);
    if (rb) ctrl.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '0';
    inp.max = '20';
    inp.step = '1';
    inp.className = 'w-xs';
    inp.value = String(Number(entry.edges_left) || 0);
    inp.onchange = (e) => {
      setOngoingTopField(saveData, actorKey, 'edges_left', e.target.value, { type: 'number', min: 0, max: 20 }, initialSaveData);
      _ogNotifyAndRefresh(area);
    };
    ctrl.appendChild(inp);
    row.appendChild(ctrl);
    pCard.appendChild(row);
  }

  // B3: ai.stage / ai.mouth_cum / ai.strip（無 ai 但有 plan[] 時顯示劇本節奏摘要）
  if (ai) {
    const stRow = document.createElement('div');
    stRow.className = 'ongoing-field-row';
    stRow.appendChild(makeLabelEl(
      _ogL('ongoing.field.ai_stage', 'AI 目標階段引導'),
      'ai.stage',
      _ogL('ongoing.field.ai_stage.tip', '由 AI 自動銜接對應體位，比強改體位更穩定')
    ));
    const stCtrl = document.createElement('div');
    stCtrl.className = 'ongoing-field-ctrl';
    const stRb = _ogMakeRevertBtn(actorKey, ['ai', 'stage'], _ogFormatInitVal(actorKey, ['ai', 'stage']), area);
    if (stRb) stCtrl.appendChild(stRb);
    const stLabels = {
      fore: _ogL('ongoing.val.stage_fore', '前戲階段 (fore)'),
      pen: _ogL('ongoing.val.stage_pen', '插入階段 (pen)'),
      mouth: _ogL('ongoing.val.stage_mouth', '口交／乳交階段 (mouth)')
    };
    stCtrl.appendChild(_ogMakeDatalistInput(
      actorKey, 'ai_stage', String(ai.stage || ''), ONGOING_AI_STAGES, stLabels,
      (val) => {
        setOngoingAiField(saveData, actorKey, 'stage', val, { type: 'string' }, initialSaveData);
        _ogNotifyAndRefresh(area);
      }
    ));
    stRow.appendChild(stCtrl);
    pCard.appendChild(stRow);

    [
      { key: 'mouth_cum', lbl: _ogL('ongoing.field.ai_mouth_cum', '口內射精傾向') },
      { key: 'strip',     lbl: _ogL('ongoing.field.ai_strip', '脫衣傾向旗標') }
    ].forEach(sp => {
      const r = document.createElement('div');
      r.className = 'ongoing-field-row';
      r.appendChild(makeLabelEl(sp.lbl, `ai.${sp.key}`));
      const c = document.createElement('div');
      c.className = 'ongoing-field-ctrl';
      const rb = _ogMakeRevertBtn(actorKey, ['ai', sp.key], _ogFormatInitVal(actorKey, ['ai', sp.key]), area);
      if (rb) c.appendChild(rb);
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(ai[sp.key]);
      chk.onchange = (e) => {
        setOngoingAiField(saveData, actorKey, sp.key, e.target.checked, { type: 'boolean' }, initialSaveData);
        _ogNotifyAndRefresh(area);
      };
      c.appendChild(chk);
      r.appendChild(c);
      pCard.appendChild(r);
    });
  } else if (hasPlan) {
    const planHint = document.createElement('div');
    planHint.className = 'ongoing-field-tip';
    planHint.style.marginTop = '6px';
    const nextAct = _ogPlanActionLabel(planSteps[0]);
    planHint.textContent = _ogL(
      'ongoing.plan.pacing_hint',
      '此場由預排劇本 (plan[]) 驅動，無動態 AI 參數；剩餘 {n} 步，下一步：{next}。',
      { n: planSteps.length, next: nextAct }
    );
    pCard.appendChild(planHint);
  }

  // [Card C] 💗 即時量表微調（meter / arousal 自動臨界同步）
  const gCard = document.createElement('div');
  gCard.className = 'ongoing-sub-card';
  const gH = document.createElement('h4');
  gH.textContent = _ogL('ongoing.sec.gauges', '💗 即時量表微調');
  gCard.appendChild(gH);

  const gaugeDefs = [
    {
      key: 'meter', min: 0, max: 100, isMax: Number(scene.meter) >= 100, maxCls: 'is-meter-max',
      lbl: _ogL('ongoing.field.meter', '女角快感 (0–100)'),
      keyPath: 'scene.meter (+orgasm_ready)',
      revertTokens: [['scene', 'meter'], ['scene', 'orgasm_ready']],
      onSet: (v) => setOngoingSceneMeter(saveData, actorKey, v)
    },
    {
      key: 'arousal', min: 0, max: 120, isMax: Number(scene.arousal) >= 120, maxCls: 'is-arousal-max',
      lbl: _ogL('ongoing.field.arousal', '男方興奮 (0–120)'),
      keyPath: 'scene.arousal (+burst_ready)',
      revertTokens: [['scene', 'arousal'], ['scene', 'burst_ready']],
      onSet: (v) => setOngoingSceneArousal(saveData, actorKey, v)
    },
    {
      key: 'endurance', min: 0, max: 100, isMax: false, maxCls: '',
      lbl: _ogL('ongoing.field.endurance', '女角耐力 (0–100)'),
      keyPath: 'scene.endurance',
      revertTokens: [['scene', 'endurance']],
      onSet: (v) => setOngoingSceneField(saveData, actorKey, 'endurance', v, { type: 'number', min: 0, max: 100 }, initialSaveData)
    },
    {
      key: 'ambience', min: 0, max: 100, isMax: false, maxCls: '',
      lbl: _ogL('ongoing.field.ambience', '現場氣氛 (0–100)'),
      keyPath: 'scene.ambience',
      revertTokens: [['scene', 'ambience']],
      onSet: (v) => setOngoingSceneField(saveData, actorKey, 'ambience', v, { type: 'number', min: 0, max: 100 }, initialSaveData)
    },
    {
      key: 'allow', min: 0, max: 5, isMax: false, maxCls: '',
      lbl: _ogL('ongoing.field.allow', '允許度階段 (0–5)'),
      keyPath: 'scene.allow',
      revertTokens: [['scene', 'allow']],
      onSet: (v) => setOngoingSceneField(saveData, actorKey, 'allow', v, { type: 'number', min: 0, max: 5 }, initialSaveData)
    }
  ];

  gaugeDefs.forEach(gd => {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';
    const lblEl = makeLabelEl(gd.lbl, gd.keyPath);
    if (gd.isMax) {
      const mChip = document.createElement('span');
      mChip.className = `orb-metric-chip ${gd.maxCls}`;
      mChip.style.marginLeft = '6px';
      mChip.textContent = 'MAX';
      lblEl.firstElementChild.appendChild(mChip);
    }
    row.appendChild(lblEl);

    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, gd.revertTokens, _ogFormatInitVal(actorKey, ['scene', gd.key]), area);
    if (rb) ctrl.appendChild(rb);

    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = String(gd.min);
    inp.max = String(gd.max);
    inp.step = '1';
    inp.className = 'w-xs';
    inp.value = String(Number(scene[gd.key]) || 0);
    inp.onchange = (e) => {
      gd.onSet(e.target.value);
      _ogNotifyAndRefresh(area);
    };
    ctrl.appendChild(inp);
    row.appendChild(ctrl);
    gCard.appendChild(row);
  });

  coreGrid.append(cCard, pCard, gCard);
  card.appendChild(coreGrid);

  // --- 2.5) 多人後宮專屬：其他參與女角實況概覽 ＋ 預排劇本佇列 (plan[]) ---
  if (isHarem && Array.isArray(haremMembers) && haremMembers.length > 0) {
    card.appendChild(_buildOngoingHaremMembersSection(item));
  }
  if (hasPlan) {
    card.appendChild(_buildOngoingPlanSection(item));
  }

  // --- 3) 🧪 進階實驗編輯區（僅於開啟「進階實驗模式」時呈現） ---
  if (_ongoingAdvancedMode) {
    card.appendChild(_buildAdvancedLabSection(item, area));
  }

  // --- 4) 實況門外台詞與動作流水帳（預設摺疊） ---
  card.appendChild(_buildLogsDrawer(item));

  return card;
}

// ==========================================
// 多人後宮專屬：其他參與女角實況概覽（唯讀）與預排行動劇本 (plan[])
// ==========================================
function _buildOngoingHaremMembersSection(item) {
  const { haremMembers, haremSlots } = item;
  const box = document.createElement('div');
  box.className = 'ongoing-sub-card ongoing-harem-members-box';

  const h = document.createElement('h4');
  h.textContent = _ogL('ongoing.harem.others_title', '👑 其他參與女角實況（唯讀 · {n} 人）', { n: haremMembers.length });
  box.appendChild(h);

  const grid = document.createElement('div');
  grid.className = 'ongoing-harem-members-grid';

  haremMembers.forEach(({ id, state, satInfo }) => {
    const mCard = document.createElement('div');
    mCard.className = 'ongoing-harem-member-item';

    const top = document.createElement('div');
    top.className = 'ongoing-harem-member-top';
    const nm = document.createElement('strong');
    nm.className = `char-link hc-${id}`;
    nm.textContent = `🎀 ${typeof getHeroineName === 'function' ? getHeroineName(id, true) : id}`;
    nm.onclick = () => {
      if (typeof switchSection === 'function') switchSection('characters', `hero:${id}`);
    };
    top.appendChild(nm);

    let roleTxt = '';
    if (haremSlots?.left === id) roleTxt = _ogL('ongoing.harem.role_left', '旁側');
    else if (haremSlots?.back === id || haremSlots?.back2 === id) roleTxt = _ogL('ongoing.harem.role_back', '待機');
    if (roleTxt) {
      const rTag = document.createElement('span');
      rTag.className = 'mini-tag info';
      rTag.textContent = roleTxt;
      top.appendChild(rTag);
    }
    if (satInfo) {
      const sTag = document.createElement('span');
      sTag.className = 'mini-tag';
      sTag.textContent = `✨ ${satInfo.pct}% (${satInfo.satisfaction})`;
      top.appendChild(sTag);
    }
    mCard.appendChild(top);

    const meta = document.createElement('div');
    meta.className = 'ongoing-harem-member-meta';
    const parts = [
      `💗 ${Number(state.meter) || 0}%`,
      `💜 ${Number(state.orgasms) || 0}`,
      `⚡ ${Number(state.faints) || 0}`,
      `🩷 ${Number(state.cum_inside) || 0}`
    ];
    if (state.face) parts.push(_ogFaceLabel(state.face));
    meta.textContent = parts.join(' · ');
    mCard.appendChild(meta);

    grid.appendChild(mCard);
  });

  box.appendChild(grid);
  return box;
}

function _buildOngoingPlanSection(item) {
  const { planSteps } = item;
  const box = document.createElement('div');
  box.className = 'ongoing-sub-card ongoing-plan-box';

  const h = document.createElement('h4');
  h.textContent = _ogL('ongoing.plan.title', '📜 預排行動劇本佇列（尚餘 {n} 步 · 唯讀）', { n: planSteps.length });
  box.appendChild(h);

  const list = document.createElement('div');
  list.className = 'ongoing-plan-chips';

  planSteps.forEach((stepStr, idx) => {
    const sp = document.createElement('span');
    let tone = '';
    if (stepStr.startsWith('harem_swap_to:')) tone = 'is-swap';
    else if (stepStr === 'cum_inside' || stepStr === 'cum') tone = 'is-cum';
    else if (stepStr === 'finish') tone = 'is-finish';
    sp.className = `ongoing-plan-chip ${tone}`.trim();
    sp.textContent = `${idx + 1}. ${_ogPlanActionLabel(stepStr)}`;
    if (_ongoingAdvancedMode) sp.title = stepStr;
    list.appendChild(sp);
  });

  box.appendChild(list);
  return box;
}

// ==========================================
// 🧪 進階實驗模式區塊：完整 AI 決策參數 (ai.*) ＋ 進階場景狀態 (scene.*) ＋ 原始 JSON
// ==========================================
function _buildAdvancedLabSection(item, area) {
  const { actorKey, entry, ai, scene } = item;
  const wrap = document.createElement('div');
  wrap.className = 'ongoing-adv-section';

  const banner = document.createElement('div');
  banner.className = 'ongoing-adv-banner';
  banner.textContent = _ogL(
    'ongoing.adv.banner',
    '🧪 進階實驗模式已開啟：本區部分欄位的中文名稱與說明係依存檔結構推估，可能與遊戲實際作用略有出入；未驗證之數值建議優先保留存檔原值或先備份再測試。'
  );
  wrap.appendChild(banner);

  // 通用進階欄位繪製器
  const buildSpecControl = (parentKey, obj, spec, setterFn) => {
    const row = document.createElement('div');
    row.className = 'ongoing-field-row';

    const lblWrap = document.createElement('div');
    lblWrap.className = 'ongoing-field-lbl';
    const top = document.createElement('div');
    top.className = 'ongoing-field-lbl-top';
    const spTxt = document.createElement('span');
    spTxt.textContent = _ogL(spec.labelKey, spec.fallback);
    top.append(spTxt, _ogMakeKeyChip(`${parentKey}.${spec.key}`));
    lblWrap.appendChild(top);
    if (spec.tip || spec.tipKey) {
      const tipEl = document.createElement('div');
      tipEl.className = 'ongoing-field-tip';
      tipEl.textContent = spec.tipKey ? _ogL(spec.tipKey, spec.tip || '') : spec.tip;
      lblWrap.appendChild(tipEl);
    }

    const ctrl = document.createElement('div');
    ctrl.className = 'ongoing-field-ctrl';
    const rb = _ogMakeRevertBtn(actorKey, [parentKey, spec.key], _ogFormatInitVal(actorKey, [parentKey, spec.key]), area);
    if (rb) ctrl.appendChild(rb);

    const hasVal = obj && Object.prototype.hasOwnProperty.call(obj, spec.key) && obj[spec.key] !== undefined && obj[spec.key] !== null;

    if (spec.type === 'boolean') {
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(hasVal ? obj[spec.key] : false);
      chk.onchange = (e) => {
        setterFn(spec.key, e.target.checked, spec);
        _ogNotifyAndRefresh(area);
      };
      ctrl.appendChild(chk);
    } else if (spec.type === 'datalist') {
      const listId = `og_dl_${actorKey}_${parentKey}_${spec.key}`;
      const dl = document.createElement('datalist');
      dl.id = listId;
      (spec.options || []).forEach(v => {
        if (!v) return;
        const o = document.createElement('option');
        o.value = v;
        if (spec.key === 'position' || spec.key === 'pending_position') {
          o.textContent = `${_ogPosLabel(v)} (${v})`;
        } else if (spec.key === 'face') {
          o.textContent = `${_ogFaceLabel(v)} (${v})`;
        }
        dl.appendChild(o);
      });
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'w-sel-sm';
      inp.setAttribute('list', listId);
      inp.placeholder = _ogL('ongoing.val.unset', '未設定');
      inp.value = hasVal ? String(obj[spec.key]) : '';
      inp.onchange = (e) => {
        setterFn(spec.key, e.target.value.trim(), { type: 'string' });
        _ogNotifyAndRefresh(area);
      };
      ctrl.append(inp, dl);
    } else if (spec.type === 'select') {
      const sel = document.createElement('select');
      sel.className = 'w-sel-sm';
      const cur = hasVal ? String(obj[spec.key]) : '';
      const opts = (spec.options || []).slice();
      if (cur && !opts.includes(cur)) opts.push(cur);
      opts.forEach(v => {
        const o = document.createElement('option');
        o.value = v;
        if (spec.key === 'position' || spec.key === 'pending_position') {
          o.textContent = v ? `${_ogPosLabel(v)} (${v})` : _ogL('ongoing.val.unset', '未設定');
        } else if (spec.key === 'face') {
          o.textContent = v ? `${_ogFaceLabel(v)} (${v})` : _ogL('ongoing.val.unset', '未設定');
        } else {
          o.textContent = v || _ogL('ongoing.val.unset', '未設定');
        }
        if (v === cur) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = (e) => {
        setterFn(spec.key, e.target.value, { type: 'string' });
        _ogNotifyAndRefresh(area);
      };
      ctrl.appendChild(sel);
    } else if (spec.type === 'number') {
      const inp = document.createElement('input');
      inp.type = 'number';
      if (typeof spec.min === 'number') inp.min = String(spec.min);
      if (typeof spec.max === 'number') inp.max = String(spec.max);
      inp.step = spec.step ? String(spec.step) : '1';
      inp.className = 'w-xs';
      inp.placeholder = '—';
      inp.value = hasVal ? String(obj[spec.key]) : '';
      inp.onchange = (e) => {
        if (e.target.value.trim() === '') return;
        setterFn(spec.key, e.target.value, spec);
        _ogNotifyAndRefresh(area);
      };
      ctrl.appendChild(inp);
    } else {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'w-sel-sm';
      inp.value = hasVal ? String(obj[spec.key]) : '';
      inp.onchange = (e) => {
        setterFn(spec.key, e.target.value, { type: 'string' });
        _ogNotifyAndRefresh(area);
      };
      ctrl.appendChild(inp);
    }

    row.append(lblWrap, ctrl);
    return row;
  };

  // A) 🤖 AI 決策與節奏全鍵表 (ai.*)
  if (ai) {
    const aiBox = document.createElement('div');
    aiBox.className = 'ongoing-sub-card';
    const aiH = document.createElement('h4');
    aiH.textContent = _ogL('ongoing.adv.sec_ai', '🤖 AI 決策與節奏全參數 (ai.*)');
    aiBox.appendChild(aiH);

    const aiGrid = document.createElement('div');
    aiGrid.className = 'ongoing-adv-grid';

    const knownAiSet = new Set([...ONGOING_CORE_AI_KEYS, ...ONGOING_ADV_AI_FIELD_SPECS.map(s => s.key)]);
    ONGOING_ADV_AI_FIELD_SPECS.forEach(spec => {
      aiGrid.appendChild(buildSpecControl('ai', ai, spec, (k, v, m) => setOngoingAiField(saveData, actorKey, k, v, m, initialSaveData)));
    });

    // 動態納入未知的額外 ai.* 純值鍵
    Object.keys(ai).filter(k => !knownAiSet.has(k)).sort().forEach(extraKey => {
      const val = ai[extraKey];
      const tp = typeof val;
      if (tp === 'number' || tp === 'boolean' || tp === 'string') {
        aiGrid.appendChild(buildSpecControl('ai', ai, {
          key: extraKey, type: tp, labelKey: '', fallback: extraKey
        }, (k, v, m) => setOngoingAiField(saveData, actorKey, k, v, m, initialSaveData)));
      }
    });

    aiBox.appendChild(aiGrid);
    wrap.appendChild(aiBox);
  }

  // B) 🧪 進階場景狀態與實驗旗標 (scene.*)
  if (scene) {
    const scBox = document.createElement('div');
    scBox.className = 'ongoing-sub-card';
    const scH = document.createElement('h4');
    scH.textContent = _ogL('ongoing.adv.sec_scene', '🧪 進階場景狀態與實驗旗標 (scene.*)');
    scBox.appendChild(scH);

    const scGrid = document.createElement('div');
    scGrid.className = 'ongoing-adv-grid';
    ONGOING_ADV_SCENE_FIELD_SPECS.forEach(spec => {
      scGrid.appendChild(buildSpecControl('scene', scene, spec, (k, v, m) => setOngoingSceneField(saveData, actorKey, k, v, m, initialSaveData)));
    });
    scBox.appendChild(scGrid);
    wrap.appendChild(scBox);
  }

  // C) 📦 原始 plan[] 與完整實況 JSON 檢視
  wrap.appendChild(_buildRawJsonDetails(actorKey, entry));
  return wrap;
}

function _buildRawJsonDetails(actorKey, entry) {
  const det = document.createElement('details');
  det.className = 'ongoing-details';
  const foldKey = `raw:${actorKey}`;
  det.open = Boolean(_ongoingFoldState[foldKey]);
  det.ontoggle = () => { _ongoingFoldState[foldKey] = det.open; };

  const sum = document.createElement('summary');
  const planLen = Array.isArray(entry.plan) ? entry.plan.length : 0;
  sum.textContent = _ogL('ongoing.adv.raw_summary', '📦 檢視完整原始 JSON（plan {n} 筆 · 唯讀）', { n: planLen });
  det.appendChild(sum);

  const pre = document.createElement('pre');
  pre.className = 'ongoing-raw-pre';
  try {
    pre.textContent = JSON.stringify(entry, null, 2);
  } catch (_) {
    pre.textContent = String(entry);
  }
  det.appendChild(pre);
  return det;
}

// ==========================================
// 唯讀摺疊抽屜：門外偷窺台詞 (lines_out) 與動作流水帳 (scene.log)
// ==========================================
function _buildLogsDrawer(item) {
  const { actorKey, entry, scene } = item;
  const wrap = document.createElement('div');
  wrap.className = 'ongoing-logs-wrap';

  const linesOut = Array.isArray(entry.lines_out) ? entry.lines_out : [];
  const scLog = Array.isArray(scene?.log) ? scene.log : [];

  const detLines = document.createElement('details');
  detLines.className = 'ongoing-details';
  const lKey = `lines:${actorKey}`;
  detLines.open = Boolean(_ongoingFoldState[lKey]);
  detLines.ontoggle = () => { _ongoingFoldState[lKey] = detLines.open; };
  const sLines = document.createElement('summary');
  sLines.textContent = _ogL('ongoing.logs.lines_out', '💬 門外偷窺台詞 ({n} 句 · 唯讀)', { n: linesOut.length });
  detLines.appendChild(sLines);

  if (linesOut.length === 0) {
    const emp = document.createElement('div');
    emp.className = 'ongoing-log-empty';
    emp.textContent = _ogL('ongoing.logs.empty', '（目前尚無紀錄）');
    detLines.appendChild(emp);
  } else {
    const list = document.createElement('div');
    list.className = 'ongoing-log-list';
    linesOut.forEach((line, idx) => {
      const p = document.createElement('div');
      p.className = 'ongoing-log-item';
      p.textContent = `${idx + 1}. ${line}`;
      list.appendChild(p);
    });
    detLines.appendChild(list);
  }
  wrap.appendChild(detLines);

  const detLog = document.createElement('details');
  detLog.className = 'ongoing-details';
  const gKey = `log:${actorKey}`;
  detLog.open = Boolean(_ongoingFoldState[gKey]);
  detLog.ontoggle = () => { _ongoingFoldState[gKey] = detLog.open; };
  const sLog = document.createElement('summary');
  sLog.textContent = _ogL('ongoing.logs.scene_log', '📜 現場動作流水帳 ({n} 筆 · 唯讀)', { n: scLog.length });
  detLog.appendChild(sLog);

  if (scLog.length === 0) {
    const emp = document.createElement('div');
    emp.className = 'ongoing-log-empty';
    emp.textContent = _ogL('ongoing.logs.empty', '（目前尚無紀錄）');
    detLog.appendChild(emp);
  } else {
    const list = document.createElement('div');
    list.className = 'ongoing-log-list';
    scLog.forEach((rowTxt, idx) => {
      const p = document.createElement('div');
      const isTextLine = String(rowTxt).startsWith('#');
      p.className = `ongoing-log-item ${isTextLine ? 'is-text' : 'is-act'}`;
      p.textContent = isTextLine ? String(rowTxt).slice(1) : `#${idx + 1} [${rowTxt}]`;
      list.appendChild(p);
    });
    detLog.appendChild(list);
  }
  wrap.appendChild(detLog);

  return wrap;
}
