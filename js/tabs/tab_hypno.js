// === 主分頁「🎭 關係手段」（tab_hypno.js）：🌀 催眠系統管理（裝置配點〔允許超點〕 ＋ 全女角催眠深度、今日認知覆寫與改寫額度重置） ===

let _hypnoHeroFilter = 'ALL'; // 'ALL' | 'active' | 'touched'
let _hypnoExpandedHero = '';
let _hypnoAdvancedMode = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _hypnoHeroFilter = 'ALL';
    _hypnoExpandedHero = '';
    _hypnoAdvancedMode = false;
  });
}

function _hypL(key, fallback, vars = null) {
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

function _hypKeyChip(pathText) {
  const c = document.createElement('code');
  c.className = 'ongoing-key-chip';
  c.textContent = pathText;
  return c;
}

function _hypActorLabel(aid) {
  if (!aid) return '—';
  if (typeof getActorDisplayName === 'function') return getActorDisplayName(aid);
  if (aid === 'pc') return saveData?.pc?.name || '主角';
  return saveData?.men?.[aid]?.name || aid;
}

function _hypRelLabel(rel) {
  if (!rel) return _hypL('hypno.val.no_override', '不覆寫');
  const loc = L(`side.rel.${rel}`);
  return (loc && loc !== `side.rel.${rel}`) ? loc : rel;
}

function _buildHypnoDeviceCard(summary) {
  const card = document.createElement('div');
  card.className = 'card hypno-device-card';

  const head = document.createElement('div');
  head.className = 'hypno-card-head';

  const hLeft = document.createElement('div');
  hLeft.className = 'hypno-card-head-left';
  const title = document.createElement('h3');
  title.style.margin = '0';
  title.textContent = _hypL('hypno.device.title', '🌀 催眠裝置與技能配點');
  hLeft.appendChild(title);
  if (_hypnoAdvancedMode) hLeft.appendChild(_hypKeyChip('pack.noncon.device'));

  const ptsTag = document.createElement('span');
  ptsTag.className = `mini-tag ${summary.isOverSpent ? 'danger' : (summary.remainingPoints > 0 ? 'info' : '')}`;
  ptsTag.textContent = summary.isOverSpent
    ? _hypL('hypno.device.pts_over', '⚠️ 超點使用：{spent} / {total}（超額 +{over}）', {
        spent: summary.spentPoints,
        total: summary.totalPoints,
        over: Math.abs(summary.remainingPoints)
      })
    : _hypL('hypno.device.pts_norm', '點數：已用 {spent} / {total}（剩餘 {rem}）', {
        spent: summary.spentPoints,
        total: summary.totalPoints,
        rem: summary.remainingPoints
      });
  hLeft.appendChild(ptsTag);

  const hRight = document.createElement('div');
  hRight.className = 'hypno-head-actions';

  const unlockSt2Btn = document.createElement('button');
  unlockSt2Btn.type = 'button';
  unlockSt2Btn.className = 'small-btn info-btn';
  unlockSt2Btn.textContent = _hypL('hypno.device.btn_unlock_s2', '⚡ 解鎖階段 2');
  unlockSt2Btn.title = _hypL('hypno.device.btn_unlock_s2.tip', '直接將裝置解鎖至階段 2（共 5 點，保留自由配點）');
  unlockSt2Btn.onclick = () => {
    applyHypnoTrialMaxPreset(saveData, { maxAllSkills: false }, initialSaveData);
    notifyDataChanged();
  };

  const maxAllBtn = document.createElement('button');
  maxAllBtn.type = 'button';
  maxAllBtn.className = 'small-btn purple-btn';
  maxAllBtn.textContent = _hypL('hypno.device.btn_max_all', '✨ 階段 2 全點滿 (6/5 超點)');
  maxAllBtn.title = _hypL('hypno.device.btn_max_all.tip', '解鎖階段 2 並一次點滿體驗版全部 5 項技能（比照稱號心得允許超點測試）');
  maxAllBtn.onclick = () => {
    applyHypnoTrialMaxPreset(saveData, { maxAllSkills: true }, initialSaveData);
    notifyDataChanged();
  };

  const resetPtsBtn = document.createElement('button');
  resetPtsBtn.type = 'button';
  resetPtsBtn.className = 'small-btn secondary';
  resetPtsBtn.textContent = _hypL('hypno.device.btn_reset_pts', '🧹 重置配點');
  resetPtsBtn.disabled = summary.spentPoints === 0;
  resetPtsBtn.onclick = () => {
    if (resetHypnoTakenPoints(saveData, initialSaveData)) notifyDataChanged();
  };

  const clearQuotaBtn = document.createElement('button');
  clearQuotaBtn.type = 'button';
  clearQuotaBtn.className = 'small-btn secondary';
  clearQuotaBtn.textContent = _hypL('hypno.device.btn_clear_all_quota', '🔄 清空全體改寫額度 ({n})', { n: summary.totalRewriteEntries });
  clearQuotaBtn.disabled = !summary.hasAnyRewriteQuota;
  clearQuotaBtn.onclick = () => {
    if (resetAllHeroinesRewriteQuota(saveData, initialSaveData) > 0) notifyDataChanged();
  };

  hRight.append(unlockSt2Btn, maxAllBtn, resetPtsBtn, clearQuotaBtn);

  if (summary.hasChanges) {
    const revDevBtn = document.createElement('button');
    revDevBtn.type = 'button';
    revDevBtn.className = 'small-btn danger-btn';
    revDevBtn.textContent = _hypL('hypno.device.btn_revert', '↺ 還原裝置');
    revDevBtn.onclick = () => {
      revertHypnoDevice(saveData, initialSaveData);
      notifyDataChanged();
    };
    hRight.appendChild(revDevBtn);
  }

  head.append(hLeft, hRight);
  card.appendChild(head);

  // 主體雙欄：左＝裝置狀態與深度進度 ｜ 右＝三路線 5 項技能配點
  const bodyGrid = document.createElement('div');
  bodyGrid.className = 'hypno-device-grid';

  // 左欄
  const leftBox = document.createElement('div');
  leftBox.className = 'ongoing-sub-card hypno-status-box';

  const depthRow = document.createElement('div');
  depthRow.className = 'hypno-depth-summary';
  const depthTop = document.createElement('div');
  depthTop.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:0.84em;';
  const dLbl = document.createElement('span');
  dLbl.textContent = _hypL('hypno.device.total_depth_lbl', '全女角催眠總深度');
  const dVal = document.createElement('strong');
  dVal.style.color = '#cba6f7';
  dVal.textContent = `${summary.totalDepth} / 80`;
  depthTop.append(dLbl, dVal);

  const barTrack = document.createElement('div');
  barTrack.className = 'hypno-progress-track';
  const barFill = document.createElement('div');
  barFill.className = 'hypno-progress-fill';
  barFill.style.width = `${Math.min(100, Math.round((summary.totalDepth / 80) * 100))}%`;
  barTrack.appendChild(barFill);

  const depthSub = document.createElement('div');
  depthSub.className = 'ongoing-field-tip';
  if (summary.nextStageRule) {
    depthSub.textContent = summary.depthToNextStage <= 0
      ? _hypL('hypno.device.ready_stage_hint', '已達階段 {st} 門檻（{min}），深夜結算將升級，或可直接點下方階段立即切換。', {
          st: summary.nextStageRule.stage,
          min: summary.nextStageRule.minDepth
        })
      : _hypL('hypno.device.next_stage_hint', '距階段 {st}（門檻 {min}）尚差 {rem}（全女角深度合計；也可直接點下方階段立即切換）。', {
          st: summary.nextStageRule.stage,
          min: summary.nextStageRule.minDepth,
          rem: summary.depthToNextStage
        });
  } else {
    depthSub.textContent = _hypL('hypno.device.max_stage_hint', '已達體驗版上限階段 2（體驗版引擎讀檔會強制收斂上限為 2；階段 3～6 預留正式版）。');
  }
  depthRow.append(depthTop, barTrack, depthSub);
  leftBox.appendChild(depthRow);

  // 裝置階段選擇列
  const stageRow = document.createElement('div');
  stageRow.className = 'ongoing-field-row';
  const stLblWrap = document.createElement('div');
  stLblWrap.className = 'ongoing-field-lbl';
  const stTop = document.createElement('div');
  stTop.className = 'ongoing-field-lbl-top';
  const stTxt = document.createElement('span');
  stTxt.textContent = _hypL('hypno.device.stage_lbl', '裝置階段 (0–2)');
  stTop.appendChild(stTxt);
  if (_hypnoAdvancedMode) stTop.appendChild(_hypKeyChip('device.stage'));
  stLblWrap.appendChild(stTop);

  const stCtrl = document.createElement('div');
  stCtrl.className = 'pill-group';
  HYPNO_STAGE_RULES.forEach(rule => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${summary.stage === rule.stage ? 'selected' : ''}`;
    b.textContent = _hypL('hypno.device.stage_opt', '階段 {s} ({p}點)', { s: rule.stage, p: rule.totalPoints });
    b.onclick = () => {
      setHypnoDeviceStage(saveData, rule.stage, initialSaveData);
      notifyDataChanged();
    };
    stCtrl.appendChild(b);
  });
  stageRow.append(stLblWrap, stCtrl);
  leftBox.appendChild(stageRow);

  // hypno_cast 開關
  const castRow = document.createElement('div');
  castRow.className = 'ongoing-field-row';
  const castLbl = document.createElement('div');
  castLbl.className = 'ongoing-field-lbl';
  const castTop = document.createElement('div');
  castTop.className = 'ongoing-field-lbl-top';
  const castTxt = document.createElement('span');
  castTxt.textContent = _hypL('pc.field.hypno_cast', '已施放過催眠');
  castTop.appendChild(castTxt);
  if (_hypnoAdvancedMode) castTop.appendChild(_hypKeyChip('pack.noncon.hypno_cast'));
  castLbl.appendChild(castTop);

  const castCtrl = document.createElement('div');
  castCtrl.className = 'ongoing-field-ctrl';
  const castChk = document.createElement('input');
  castChk.type = 'checkbox';
  castChk.checked = summary.hypnoCast;
  castChk.onchange = (e) => {
    setHypnoCastFlag(saveData, e.target.checked, initialSaveData);
    notifyDataChanged();
  };
  castCtrl.appendChild(castChk);
  castRow.append(castLbl, castCtrl);
  leftBox.appendChild(castRow);

  // 進階實驗模式展開底層裝置欄位（depth_base / owned / full）
  if (_hypnoAdvancedMode) {
    const expBox = document.createElement('div');
    expBox.className = 'hypno-exp-sub';

    const dbRow = document.createElement('div');
    dbRow.className = 'ongoing-field-row';
    const dbLbl = document.createElement('div');
    dbLbl.className = 'ongoing-field-lbl-top';
    const dbTxt = document.createElement('span');
    dbTxt.textContent = _hypL('hypno.adv.depth_base', '基礎深度基準');
    dbLbl.append(dbTxt, _hypKeyChip('device.depth_base'));
    const dbInp = document.createElement('input');
    dbInp.type = 'number';
    dbInp.min = '-1';
    dbInp.max = '9999';
    dbInp.step = '1';
    dbInp.className = 'w-xs';
    dbInp.value = String(summary.depthBase);
    dbInp.onchange = (e) => {
      if (setHypnoDeviceExpField(saveData, 'depth_base', e.target.value, initialSaveData)) notifyDataChanged();
    };
    dbRow.append(dbLbl, dbInp);
    expBox.appendChild(dbRow);

    [
      { f: 'owned', lbl: _hypL('pc.field.dev_owned', '持有裝置'), val: Boolean(summary.owned) },
      { f: 'full',  lbl: _hypL('pc.field.dev_full', '裝置已滿'),  val: Boolean(summary.full) }
    ].forEach(it => {
      const r = document.createElement('div');
      r.className = 'ongoing-field-row';
      const l = document.createElement('div');
      l.className = 'ongoing-field-lbl-top';
      const sp = document.createElement('span');
      sp.textContent = it.lbl;
      l.append(sp, _hypKeyChip(`device.${it.f}`));
      const ck = document.createElement('input');
      ck.type = 'checkbox';
      ck.checked = it.val;
      ck.onchange = (e) => {
        if (setHypnoDeviceExpField(saveData, it.f, e.target.checked, initialSaveData)) notifyDataChanged();
      };
      r.append(l, ck);
      expBox.appendChild(r);
    });

    leftBox.appendChild(expBox);
  }

  // 右欄：3 路線 5 項已實測技能樹
  const rightBox = document.createElement('div');
  rightBox.className = 'ongoing-sub-card hypno-skills-box';

  const skHead = document.createElement('div');
  skHead.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;';
  const skH4 = document.createElement('h4');
  skH4.style.margin = '0';
  skH4.textContent = _hypL('hypno.device.skills_title', '🧩 裝置能力配點（體驗版 0–2 階 · 允許超點）');
  const skTip = document.createElement('span');
  skTip.className = 'ongoing-field-tip';
  skTip.textContent = _hypL('hypno.device.skills_tip', '點擊等級膠囊切換；超點時不鎖操作，便於同時測試全部功能。');
  skHead.append(skH4, skTip);
  rightBox.appendChild(skHead);

  const branchGrid = document.createElement('div');
  branchGrid.className = 'hypno-branch-grid';

  HYPNO_SKILL_BRANCHES.forEach(br => {
    const col = document.createElement('div');
    col.className = 'hypno-branch-col';
    const brTitle = document.createElement('div');
    brTitle.className = 'hypno-branch-title';
    brTitle.textContent = _hypL(br.labelKey, br.fallback);
    col.appendChild(brTitle);

    summary.skills.filter(s => s.branch === br.id).forEach(sk => {
      const skCard = document.createElement('div');
      skCard.className = `hypno-skill-item ${sk.curLv > 0 ? 'is-active' : ''}`;

      const top = document.createElement('div');
      top.className = 'hypno-skill-top';
      const nameWrap = document.createElement('div');
      nameWrap.className = 'ongoing-field-lbl-top';
      const nameSp = document.createElement('strong');
      nameSp.textContent = _hypL(sk.labelKey, sk.fallback);
      const stTag = document.createElement('span');
      stTag.className = `mini-tag ${sk.stageMet ? '' : 'warn'}`;
      stTag.textContent = _hypL('hypno.skill.stage_tag', '階{s}', { s: sk.minStage });
      nameWrap.append(nameSp, stTag);
      if (_hypnoAdvancedMode) nameWrap.appendChild(_hypKeyChip(`taken.${sk.id}`));

      const lvCtrl = document.createElement('div');
      lvCtrl.className = 'ongoing-field-ctrl';
      if (sk.changed) {
        const rb = document.createElement('button');
        rb.type = 'button';
        rb.className = 'revert-btn';
        rb.textContent = '↺';
        rb.title = L('common.revert_to', { val: String(sk.initLv) });
        rb.onclick = () => {
          revertHypnoSkill(saveData, initialSaveData, sk.id);
          notifyDataChanged();
        };
        lvCtrl.appendChild(rb);
      }

      const lvPills = document.createElement('div');
      lvPills.className = 'pill-group';
      for (let lv = 0; lv <= sk.maxLv; lv++) {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = `pill ${sk.curLv === lv ? 'selected' : ''}`;
        pb.textContent = lv === 0 ? '0' : `Lv${lv}`;
        pb.onclick = () => {
          setHypnoSkillLevel(saveData, sk.id, lv, initialSaveData);
          notifyDataChanged();
        };
        lvPills.appendChild(pb);
      }
      lvCtrl.appendChild(lvPills);
      top.append(nameWrap, lvCtrl);
      skCard.appendChild(top);

      const desc = document.createElement('div');
      desc.className = 'ongoing-field-tip';
      desc.textContent = _hypL(sk.descKey, sk.descFallback);
      skCard.appendChild(desc);

      if (sk.requires && !sk.prereqMet && sk.curLv > 0) {
        const reqSpec = HYPNO_SKILL_SPECS.find(x => x.id === sk.requires.id);
        const reqWarn = document.createElement('div');
        reqWarn.style.cssText = 'font-size:0.75em; color:#f9e2af; margin-top:3px;';
        reqWarn.textContent = _hypL('hypno.skill.prereq_warn', '⚠️ 遊戲內前置需先取得「{name}」Lv{lv}', {
          name: reqSpec ? _hypL(reqSpec.labelKey, reqSpec.fallback) : sk.requires.id,
          lv: sk.requires.lv
        });
        skCard.appendChild(reqWarn);
      }

      col.appendChild(skCard);
    });

    branchGrid.appendChild(col);
  });

  rightBox.appendChild(branchGrid);

  // 階段 3~6 正式版預留折疊說明（嚴守零猜測，不硬塞假鍵名）
  const futDet = document.createElement('details');
  futDet.className = 'hypno-future-details';
  const futSum = document.createElement('summary');
  futSum.textContent = _hypL('hypno.device.future_summary', '🔒 階段 3～6 正式版預留插槽（對房客有效、暗示、關係／素質改寫、洗腦等）');
  const futBody = document.createElement('div');
  futBody.className = 'ongoing-field-tip';
  futBody.style.marginTop = '5px';
  const gVer = typeof formatGameVerRange === 'function' ? formatGameVerRange() : '';
  futBody.textContent = _hypL(
    'hypno.device.future_body',
    `體驗版 ${gVer} 僅開放至階段 2（上述 5 項技能鍵名已由實檔 100% 驗證）。「對房客也有效」（階段 3）與其餘階段 3～6 能力待正式版實檔確認精確鍵名後直接擴充至本技能表，不預先猜測寫入未驗證代碼。`
  );
  futDet.append(futSum, futBody);
  rightBox.appendChild(futDet);

  bodyGrid.append(leftBox, rightBox);
  card.appendChild(bodyGrid);
  return card;
}

function _buildHeroineHypnoDetailPanel(st) {
  const { hKey, cycleSafe, innocent, perception, actorIdsForPerception, rewriteDay, rewriteUsed, depthDone, hypnoRel } = st;
  const panel = document.createElement('div');
  panel.className = 'hypno-hero-detail';

  const secTitle = document.createElement('div');
  secTitle.className = 'hypno-detail-head';
  const stLeft = document.createElement('div');
  stLeft.className = 'ongoing-field-lbl-top';
  const stStrong = document.createElement('strong');
  stStrong.style.color = '#cba6f7';
  stStrong.textContent = _hypL('hypno.hero.perc_title', '🧠 今天的認定覆寫（跨日後自動清除，不直接更動實際關係）');
  stLeft.appendChild(stStrong);
  if (_hypnoAdvancedMode) stLeft.appendChild(_hypKeyChip(`heroines.${hKey}.pack.noncon.perception`));

  const clrPercBtn = document.createElement('button');
  clrPercBtn.type = 'button';
  clrPercBtn.className = 'small-btn secondary';
  clrPercBtn.textContent = _hypL('hypno.hero.btn_clear_perc', '🧹 清空今日認定');
  clrPercBtn.disabled = !st.hasPerception;
  clrPercBtn.onclick = () => {
    clearHeroinePerceptionAll(saveData, hKey, initialSaveData);
    notifyDataChanged();
  };
  secTitle.append(stLeft, clrPercBtn);
  panel.appendChild(secTitle);

  // 布林認知旗標：cycle_safe / innocent
  const flagsRow = document.createElement('div');
  flagsRow.className = 'hypno-perc-flags';

  [
    { key: 'cycle_safe', checked: cycleSafe, lbl: _hypL('hypno.perc.cycle_safe', '今天是安全日'), tip: _hypL('hypno.perc.cycle_safe.tip', '讓女方認定今日為安全日') },
    { key: 'innocent',   checked: innocent,  lbl: _hypL('hypno.perc.innocent', '不算無套／不覺異常'), tip: _hypL('hypno.perc.innocent.tip', '讓女方對無套或異常狀況不生戒心') }
  ].forEach(fl => {
    const lb = document.createElement('label');
    lb.className = `progress-toggle-pill ${fl.checked ? 'is-on' : ''}`;
    lb.title = fl.tip;
    const ck = document.createElement('input');
    ck.type = 'checkbox';
    ck.checked = fl.checked;
    ck.onchange = (e) => {
      setHeroinePerceptionFlag(saveData, hKey, fl.key, e.target.checked, initialSaveData);
      notifyDataChanged();
    };
    const sp = document.createElement('span');
    sp.textContent = fl.lbl;
    lb.append(ck, sp);
    if (_hypnoAdvancedMode) lb.appendChild(_hypKeyChip(`perception.${fl.key}`));
    flagsRow.appendChild(lb);
  });
  panel.appendChild(flagsRow);

  // 對象關係認知覆寫（relation_<actor>）
  const relGrid = document.createElement('div');
  relGrid.className = 'hypno-perc-rel-grid';

  actorIdsForPerception.forEach(ak => {
    const pKey = `relation_${ak}`;
    const curVal = String(perception[pKey] || '');
    const actualRel = String(saveData?.heroines?.[hKey]?.sides?.[ak]?.relation || 'stranger');

    const cell = document.createElement('div');
    cell.className = `hypno-perc-rel-item ${curVal ? 'is-overridden' : ''}`;

    const lblTop = document.createElement('div');
    lblTop.className = 'ongoing-field-lbl-top';
    const aSp = document.createElement('span');
    aSp.style.fontWeight = 'bold';
    aSp.textContent = _hypActorLabel(ak);
    const actTag = document.createElement('span');
    actTag.className = 'mini-tag';
    actTag.textContent = _hypL('hypno.hero.actual_rel', '實：{rel}', { rel: _hypRelLabel(actualRel) });
    lblTop.append(aSp, actTag);
    if (_hypnoAdvancedMode) lblTop.appendChild(_hypKeyChip(pKey));

    const sel = document.createElement('select');
    sel.className = 'w-sel-auto';
    const o0 = document.createElement('option');
    o0.value = '';
    o0.textContent = _hypL('hypno.val.no_override', '不覆寫');
    if (!curVal) o0.selected = true;
    sel.appendChild(o0);

    const relList = HYPNO_PERCEPTION_RELATIONS.slice();
    if (curVal && !relList.includes(curVal)) relList.push(curVal);
    relList.forEach(rv => {
      const o = document.createElement('option');
      o.value = rv;
      o.textContent = `${_hypRelLabel(rv)} (${rv})`;
      if (rv === curVal) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => {
      setHeroinePerceptionFlag(saveData, hKey, pKey, e.target.value, initialSaveData);
      notifyDataChanged();
    };

    cell.append(lblTop, sel);
    relGrid.appendChild(cell);
  });
  panel.appendChild(relGrid);

  // 進階實驗模式：展開 depth_done / hypno_rel / rewrite_used / hypno_used 唯讀或細部檢查
  if (_hypnoAdvancedMode) {
    const advBox = document.createElement('div');
    advBox.className = 'hypno-hero-adv-grid';

    const usedBox = document.createElement('div');
    usedBox.className = 'hypno-adv-mini-card';
    const uRow = document.createElement('div');
    uRow.className = 'ongoing-field-row';
    const uLbl = document.createElement('div');
    uLbl.className = 'ongoing-field-lbl-top';
    const uSp = document.createElement('span');
    uSp.textContent = _hypL('hypno.adv.hypno_used', '已開啟催眠選單');
    uLbl.append(uSp, _hypKeyChip('hypno_used'));
    const uChk = document.createElement('input');
    uChk.type = 'checkbox';
    uChk.checked = st.hypnoUsed;
    uChk.onchange = (e) => {
      setHeroineHypnoUsed(saveData, hKey, e.target.checked, initialSaveData);
      notifyDataChanged();
    };
    uRow.append(uLbl, uChk);
    usedBox.appendChild(uRow);

    const ddEntries = Object.entries(depthDone);
    const ddBox = document.createElement('div');
    ddBox.className = 'hypno-adv-mini-card';
    const ddHead = document.createElement('div');
    ddHead.className = 'ongoing-field-lbl-top';
    const ddTxt = document.createElement('span');
    ddTxt.textContent = _hypL('hypno.adv.depth_done', '深化動作計數（唯讀）');
    ddHead.append(ddTxt, _hypKeyChip('depth_done'));
    const ddVal = document.createElement('div');
    ddVal.className = 'ongoing-field-tip';
    ddVal.style.marginTop = '4px';
    ddVal.textContent = ddEntries.length > 0
      ? ddEntries.map(([k, v]) => `${k}: ${v}`).join(' · ')
      : _hypL('hypno.val.empty', '（無）');
    ddBox.append(ddHead, ddVal);

    const hrEntries = Object.entries(hypnoRel);
    const hrBox = document.createElement('div');
    hrBox.className = 'hypno-adv-mini-card';
    const hrHead = document.createElement('div');
    hrHead.className = 'ongoing-field-lbl-top';
    const hrTxt = document.createElement('span');
    hrTxt.textContent = _hypL('hypno.adv.hypno_rel', '催眠前關係快照（唯讀）');
    hrHead.append(hrTxt, _hypKeyChip('hypno_rel'));
    const hrVal = document.createElement('div');
    hrVal.className = 'ongoing-field-tip';
    hrVal.style.marginTop = '4px';
    hrVal.textContent = hrEntries.length > 0
      ? hrEntries.map(([k, v]) => `${k}: ${v}`).join(' · ')
      : _hypL('hypno.val.empty', '（無）');
    hrBox.append(hrHead, hrVal);

    const rwEntries = Object.entries(rewriteUsed);
    const rwBox = document.createElement('div');
    rwBox.className = 'hypno-adv-mini-card';
    const rwHead = document.createElement('div');
    rwHead.className = 'ongoing-field-lbl-top';
    const rwTxt = document.createElement('span');
    rwTxt.textContent = rewriteDay >= 0
      ? _hypL('hypno.adv.rewrite_used', '改寫額度紀錄（D{d}）', { d: rewriteDay })
      : _hypL('hypno.adv.rewrite_used_none', '改寫額度紀錄（尚未改寫）');
    rwHead.append(rwTxt, _hypKeyChip('rewrite_used'));
    const rwVal = document.createElement('div');
    rwVal.className = 'ongoing-field-tip';
    rwVal.style.marginTop = '4px';
    rwVal.textContent = rwEntries.length > 0
      ? rwEntries.map(([k, v]) => `${k}: ${v > 0 ? `+${v}` : v}`).join(' · ')
      : _hypL('hypno.val.empty', '（無）');
    rwBox.append(rwHead, rwVal);

    advBox.append(usedBox, ddBox, hrBox, rwBox);
    panel.appendChild(advBox);
  }

  return panel;
}

function _buildHeroinesHypnoCard(states) {
  const card = document.createElement('div');
  card.className = 'card';

  const head = document.createElement('div');
  head.className = 'hypno-card-head';

  const title = document.createElement('h3');
  title.style.margin = '0';
  title.textContent = _hypL('hypno.hero.table_title', '🎀 全女角催眠深度與今日認知管理');

  const filterGrp = document.createElement('div');
  filterGrp.className = 'pill-group';
  const activeCnt = states.filter(s => s.hypno).length;
  const touchedCnt = states.filter(s => s.hypno || s.depth > 0 || s.hasPerception || s.rewriteUsedCount > 0).length;

  [
    { id: 'ALL',     label: _hypL('hypno.filter.all', '全部 ({n})', { n: states.length }) },
    { id: 'active',  label: _hypL('hypno.filter.active', '🌀 催眠中 ({n})', { n: activeCnt }) },
    { id: 'touched', label: _hypL('hypno.filter.touched', '有進度／紀錄 ({n})', { n: touchedCnt }) }
  ].forEach(fd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${_hypnoHeroFilter === fd.id ? 'selected' : ''}`;
    b.textContent = fd.label;
    b.onclick = () => {
      _hypnoHeroFilter = fd.id;
      renderEditor();
    };
    filterGrp.appendChild(b);
  });

  head.append(title, filterGrp);
  card.appendChild(head);

  const filtered = states.filter(st => {
    if (_hypnoHeroFilter === 'active') return st.hypno;
    if (_hypnoHeroFilter === 'touched') return st.hypno || st.depth > 0 || st.hasPerception || st.rewriteUsedCount > 0;
    return true;
  });

  if (filtered.length === 0) {
    const emp = document.createElement('div');
    emp.className = 'ongoing-empty-card';
    emp.style.cssText = 'background:#11111b; border:1px dashed #313244; border-radius:8px; padding:18px 14px;';
    emp.textContent = _hypL('hypno.hero.filter_empty', '目前篩選條件下沒有符合的女角。');
    card.appendChild(emp);
    return card;
  }

  const listWrap = document.createElement('div');
  listWrap.className = 'hypno-hero-list';

  filtered.forEach(st => {
    const { hKey, hypno, depth, depthLv, depthRemain, nextLv, hasPerception, cycleSafe, innocent, relOverrides, rewriteUsedCount, hasChanges } = st;
    const isExpanded = _hypnoExpandedHero === hKey;

    const itemBox = document.createElement('div');
    itemBox.className = `hypno-hero-row-card ${hypno ? 'is-hypno' : ''} ${isExpanded ? 'is-expanded' : ''}`;

    const mainRow = document.createElement('div');
    mainRow.className = 'hypno-hero-main';

    const nameCol = document.createElement('div');
    nameCol.className = 'hypno-hero-name-col';

    const hLink = document.createElement('span');
    hLink.className = `char-link hc-${hKey}`;
    hLink.style.fontWeight = 'bold';
    hLink.textContent = `🎀 ${getHeroineName(hKey, true)}`;
    hLink.onclick = () => {
      if (typeof switchSection === 'function') switchSection('characters', `hero:${hKey}`);
    };

    const lvTag = document.createElement('span');
    lvTag.className = `mini-tag ${depthLv >= 3 ? 'warn' : (depthLv >= 2 ? 'info' : '')}`;
    lvTag.textContent = nextLv
      ? _hypL('hypno.hero.lv_rem', 'Lv{lv}（距 Lv{next} 差 {rem}）', { lv: depthLv, next: nextLv, rem: depthRemain })
      : _hypL('hypno.hero.lv_max', 'Lv{lv}', { lv: depthLv });

    nameCol.append(hLink, lvTag);

    if (hasPerception) {
      const pTag = document.createElement('span');
      pTag.className = 'mini-tag info';
      const parts = [];
      if (cycleSafe) parts.push(_hypL('hypno.perc.short_safe', '安全日'));
      if (innocent) parts.push(_hypL('hypno.perc.short_inno', '不算無套'));
      if (relOverrides.length > 0) parts.push(_hypL('hypno.perc.short_rel', '關係×{n}', { n: relOverrides.length }));
      pTag.textContent = `🧠 ${parts.join(' / ')}`;
      nameCol.appendChild(pTag);
    }

    const ctrlCol = document.createElement('div');
    ctrlCol.className = 'hypno-hero-ctrl-col';

    const hypLbl = document.createElement('label');
    hypLbl.className = `progress-toggle-pill ${hypno ? 'is-on' : ''}`;
    hypLbl.style.padding = '3px 8px';
    const hypChk = document.createElement('input');
    hypChk.type = 'checkbox';
    hypChk.checked = hypno;
    hypChk.onchange = (e) => {
      setHeroineHypnoActive(saveData, hKey, e.target.checked, initialSaveData);
      notifyDataChanged();
    };
    const hypSp = document.createElement('span');
    hypSp.textContent = _hypL('hypno.hero.chk_active', '催眠中');
    hypLbl.append(hypChk, hypSp);

    const depthGrp = document.createElement('div');
    depthGrp.className = 'ongoing-field-ctrl';
    const dLblSp = document.createElement('span');
    dLblSp.style.cssText = 'font-size:0.8em; color:var(--text-sub);';
    dLblSp.textContent = _hypL('hypno.hero.depth_lbl', '深度');
    const dInp = document.createElement('input');
    dInp.type = 'number';
    dInp.min = '0';
    dInp.max = '9999';
    dInp.step = '1';
    dInp.className = 'w-xs';
    dInp.value = String(Math.round(depth * 100) / 100);
    dInp.onchange = (e) => {
      if (setHeroineHypnoDepth(saveData, hKey, e.target.value, initialSaveData)) notifyDataChanged();
    };
    const btnLv2 = document.createElement('button');
    btnLv2.type = 'button';
    btnLv2.className = 'small-btn secondary';
    btnLv2.textContent = '30';
    btnLv2.title = _hypL('hypno.hero.set_lv2_tip', '快速設為深度 30（Lv2）');
    btnLv2.onclick = () => { setHeroineHypnoDepth(saveData, hKey, 30, initialSaveData); notifyDataChanged(); };

    const btnLv3 = document.createElement('button');
    btnLv3.type = 'button';
    btnLv3.className = 'small-btn secondary';
    btnLv3.textContent = '100';
    btnLv3.title = _hypL('hypno.hero.set_lv3_tip', '快速設為深度 100（Lv3）');
    btnLv3.onclick = () => { setHeroineHypnoDepth(saveData, hKey, 100, initialSaveData); notifyDataChanged(); };

    depthGrp.append(dLblSp, dInp, btnLv2, btnLv3);

    const quotaBtn = document.createElement('button');
    quotaBtn.type = 'button';
    quotaBtn.className = 'small-btn secondary';
    quotaBtn.textContent = _hypL('hypno.hero.btn_reset_quota', '🔄 額度 ({n})', { n: rewriteUsedCount });
    quotaBtn.title = _hypL('hypno.hero.btn_reset_quota.tip', '清空此女角今日數值／開發度改寫已用額度');
    quotaBtn.disabled = rewriteUsedCount === 0 && st.rewriteDay === -1;
    quotaBtn.onclick = () => {
      if (resetHeroineRewriteQuota(saveData, hKey, initialSaveData)) notifyDataChanged();
    };

    const expBtn = document.createElement('button');
    expBtn.type = 'button';
    expBtn.className = `small-btn ${isExpanded ? 'info-btn' : 'secondary'}`;
    expBtn.textContent = isExpanded
      ? _hypL('hypno.hero.btn_collapse', '▲ 收合認定')
      : _hypL('hypno.hero.btn_expand', '▼ 今日認定');
    expBtn.onclick = () => {
      _hypnoExpandedHero = isExpanded ? '' : hKey;
      renderEditor();
    };

    ctrlCol.append(hypLbl, depthGrp, quotaBtn, expBtn);

    if (hasChanges) {
      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = 'revert-btn';
      revBtn.textContent = '↺';
      revBtn.title = _hypL('hypno.hero.btn_revert_tip', '還原此女角全部催眠相關修改');
      revBtn.onclick = () => {
        revertHeroineHypno(saveData, initialSaveData, hKey);
        notifyDataChanged();
      };
      ctrlCol.appendChild(revBtn);
    }

    mainRow.append(nameCol, ctrlCol);
    itemBox.appendChild(mainRow);

    if (isExpanded) {
      itemBox.appendChild(_buildHeroineHypnoDetailPanel(st));
    }

    listWrap.appendChild(itemBox);
  });

  card.appendChild(listWrap);
  return card;
}

// ==========================================
// Tab 4-5「🌀 催眠系統」總入口
// ==========================================
function renderHypnoTab(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  if (typeof window !== 'undefined' && window._pendingHypnoHeroKey) {
    const reqHero = window._pendingHypnoHeroKey;
    window._pendingHypnoHeroKey = null;
    if (saveData.heroines?.[reqHero]) {
      _hypnoHeroFilter = 'ALL';
      _hypnoExpandedHero = reqHero;
    }
  }

  const summary = (typeof getHypnoDeviceSummary === 'function')
    ? getHypnoDeviceSummary(saveData, initialSaveData)
    : null;
  const states = (typeof listHeroineHypnoStates === 'function')
    ? listHeroineHypnoStates(saveData, initialSaveData)
    : [];

  if (!summary) return;

  const wrap = document.createElement('div');
  wrap.className = 'preg-hub-wrap';

  const topBar = document.createElement('div');
  topBar.className = 'chart-view-bar preg-view-bar';

  const topNote = document.createElement('span');
  topNote.className = 'hint';
  topNote.style.margin = '0';
  topNote.textContent = _hypL(
    'hypno.top_hint',
    '管理催眠裝置階段與技能配點（體驗版 0–2 階，允許超點測試），以及全女角催眠深度、今日認知覆寫與改寫額度。'
  );

  const advPill = document.createElement('label');
  advPill.className = `progress-toggle-pill ongoing-adv-toggle ${_hypnoAdvancedMode ? 'is-on' : ''}`;
  const advChk = document.createElement('input');
  advChk.type = 'checkbox';
  advChk.checked = _hypnoAdvancedMode;
  advChk.onchange = (e) => {
    _hypnoAdvancedMode = e.target.checked;
    renderEditor();
  };
  const advTxt = document.createElement('span');
  advTxt.textContent = _hypL('hypno.adv.toggle_lbl', '🧪 進階實驗模式（顯示原鍵名與底層快照）');
  advPill.append(advChk, advTxt);

  topBar.append(topNote, advPill);
  wrap.appendChild(topBar);

  if (_hypnoAdvancedMode) {
    const advWarn = document.createElement('div');
    advWarn.className = 'ongoing-adv-section';
    const advBanner = document.createElement('div');
    advBanner.className = 'ongoing-adv-banner';
    advBanner.textContent = _hypL(
      'hypno.adv.banner',
      '🧪 進階實驗模式已開啟 — 本區部分欄位的中文名稱與說明係依存檔結構推估，可能與遊戲實際作用略有出入；未驗證之數值建議優先保留存檔原值或先備份再測試。'
    );
    advWarn.appendChild(advBanner);
    wrap.appendChild(advWarn);
  }

  wrap.appendChild(_buildHypnoDeviceCard(summary));
  wrap.appendChild(_buildHeroinesHypnoCard(states));

  area.appendChild(wrap);
}
