// === 主分頁「🎭 關係手段」（tab_hypno.js）：v0.5 🌀 催眠系統三子頁重構（裝置 0–6 階 13 項技能樹 ｜ 女角催眠與 19 項暗示工作台 ｜ 房客催眠與威脅操控） ===

let _hypnoSubView = 'device'; // 'device' | 'heroines' | 'men'
let _hypnoHeroFilter = 'ALL'; // 'ALL' | 'active' | 'suggested' | 'touched'
let _hypnoSelectedHero = '';
let _hypnoSelectedMan = '';
let _hypnoShowRawKeys = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _hypnoSubView = 'device';
    _hypnoHeroFilter = 'ALL';
    _hypnoSelectedHero = '';
    _hypnoSelectedMan = '';
    _hypnoShowRawKeys = false;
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

function _hypPcName() {
  return saveData?.pc?.name || _hypL('common.pc_default', '主人公');
}

function _hypActorLabel(aid) {
  if (!aid) return '-';
  if (aid === 'unknown') return _hypL('modal.ev.opt_unknown', '不明');
  if (typeof getActorDisplayName === 'function') return getActorDisplayName(aid);
  if (aid === 'pc') return _hypPcName();
  return saveData?.men?.[aid]?.name || aid;
}

function _hypRelLabel(rel) {
  if (!rel) return _hypL('hypno.val.no_override', '不覆寫');
  const loc = L(`side.rel.${rel}`);
  return (loc && loc !== `side.rel.${rel}`) ? loc : rel;
}

function _hypSuggestionLabel(sugKey) {
  const k = String(sugKey || '').trim();
  const pcName = _hypPcName();
  const staticSpec = (typeof HYPNO_HERO_STATIC_SUGGESTIONS !== 'undefined')
    ? HYPNO_HERO_STATIC_SUGGESTIONS.find(s => s.id === k)
    : null;
  if (staticSpec) {
    return _hypL(staticSpec.labelKey, staticSpec.fallback, { pc: pcName });
  }
  const idx = k.indexOf(':');
  if (idx > 0 && typeof HYPNO_HERO_MAN_SUGGESTION_TEMPLATES !== 'undefined') {
    const prefix = k.slice(0, idx);
    const manId = k.slice(idx + 1);
    const tpl = HYPNO_HERO_MAN_SUGGESTION_TEMPLATES.find(t => t.prefix === prefix);
    if (tpl) {
      return _hypL(tpl.labelKey, tpl.fallback, { man: _hypActorLabel(manId) });
    }
  }
  return k;
}

function _hypFormatSugTooltip(sugKey, activeList, extraHint = '') {
  const parts = [`suggestions: ${sugKey}`];
  const mutexHits = (typeof getHypnoSuggestionMutexTargets === 'function')
    ? getHypnoSuggestionMutexTargets(sugKey, activeList)
    : [];
  if (mutexHits.length > 0 && !activeList.includes(sugKey)) {
    const names = mutexHits.map(m => `「${_hypSuggestionLabel(m)}」`).join('、');
    parts.push(_hypL('hypno.sug.mutex_will_clear', '套用後會自動消除：{names}', { names }));
  }
  if (extraHint) parts.push(extraHint);
  return parts.join('\n');
}

// ============================================================================
// 子頁 1：🔮 催眠裝置與技能樹（階段 0–6 · 全 13 項能力）
// ============================================================================

function _buildHypnoDeviceView(summary) {
  const frag = document.createDocumentFragment();

  // --- 卡片 1：裝置總覽、0–6 階進度與快捷操作 ---
  const statusCard = document.createElement('div');
  statusCard.className = 'card hypno-device-card';

  const head = document.createElement('div');
  head.className = 'hypno-card-head';

  const hLeft = document.createElement('div');
  hLeft.className = 'hypno-card-head-left';
  const title = document.createElement('h3');
  title.style.margin = '0';
  title.textContent = _hypL('hypno.device.title', '🔮 催眠裝置與技能配點');
  title.title = 'pack.noncon.device';
  hLeft.appendChild(title);
  if (_hypnoShowRawKeys) hLeft.appendChild(_hypKeyChip('pack.noncon.device'));

  const ptsTag = document.createElement('span');
  ptsTag.className = `mini-tag ${summary.isOverSpent ? 'danger' : (summary.remainingPoints > 0 ? 'info' : 'ok')}`;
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

  const limText = summary.suggestionLimit === Infinity ? '∞' : String(summary.suggestionLimit);
  const limTag = document.createElement('span');
  limTag.className = 'mini-tag';
  limTag.textContent = _hypL('hypno.device.sug_cap_tag', '暗示上限：{lim}', { lim: limText });
  limTag.title = 'pack.noncon.device.taken.suggestion';
  hLeft.appendChild(limTag);

  const hRight = document.createElement('div');
  hRight.className = 'hypno-head-actions';

  const unlockSt6Btn = document.createElement('button');
  unlockSt6Btn.type = 'button';
  unlockSt6Btn.className = 'small-btn info-btn';
  unlockSt6Btn.textContent = _hypL('hypno.device.btn_unlock_s6', '⚡ 解鎖階段 6');
  unlockSt6Btn.title = _hypL('hypno.device.btn_unlock_s6.tip', '直接將裝置升至最高階段 6（共 18 點，保留自由配點）');
  unlockSt6Btn.onclick = () => {
    applyHypnoMaxPreset(saveData, { stage: HYPNO_MAX_STAGE, maxAllSkills: false }, initialSaveData);
    notifyDataChanged();
  };

  const maxAllBtn = document.createElement('button');
  maxAllBtn.type = 'button';
  maxAllBtn.className = 'small-btn purple-btn';
  maxAllBtn.textContent = _hypL('hypno.device.btn_max_all_s6', '✨ 階段 6 全點滿 (18/18)');
  maxAllBtn.title = _hypL('hypno.device.btn_max_all_s6.tip', '解鎖階段 6 並一次點滿三路線全部 13 項能力（剛好 18/18 點）');
  maxAllBtn.onclick = () => {
    applyHypnoMaxPreset(saveData, { stage: HYPNO_MAX_STAGE, maxAllSkills: true }, initialSaveData);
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

  hRight.append(unlockSt6Btn, maxAllBtn, resetPtsBtn, clearQuotaBtn);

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
  statusCard.appendChild(head);

  // 總深度條 ＋ 0–6 階點擊切換里程碑列
  const depthSection = document.createElement('div');
  depthSection.className = 'hypno-depth-strip';

  const depthHeader = document.createElement('div');
  depthHeader.className = 'hypno-depth-header';

  const dLeft = document.createElement('div');
  dLeft.className = 'hypno-depth-left';
  const dLbl = document.createElement('span');
  dLbl.textContent = _hypL('hypno.device.total_depth_lbl', '全女角催眠總深度');
  const dVal = document.createElement('strong');
  dVal.style.color = '#cba6f7';
  dVal.textContent = `${summary.totalDepth} / ${summary.maxDepthThreshold}`;
  dLeft.append(dLbl, dVal);

  const dRight = document.createElement('div');
  dRight.className = 'hypno-depth-right';
  const castPill = document.createElement('label');
  castPill.className = `progress-toggle-pill ${summary.hypnoCast ? 'is-on' : ''}`;
  castPill.title = 'pack.noncon.hypno_cast';
  const castChk = document.createElement('input');
  castChk.type = 'checkbox';
  castChk.checked = summary.hypnoCast;
  castChk.onchange = (e) => {
    setHypnoCastFlag(saveData, e.target.checked, initialSaveData);
    notifyDataChanged();
  };
  const castTxt = document.createElement('span');
  castTxt.textContent = _hypL('pc.field.hypno_cast', '已施放過催眠');
  castPill.append(castChk, castTxt);
  if (_hypnoShowRawKeys) castPill.appendChild(_hypKeyChip('hypno_cast'));
  dRight.appendChild(castPill);

  depthHeader.append(dLeft, dRight);

  const barTrack = document.createElement('div');
  barTrack.className = 'hypno-progress-track';
  const barFill = document.createElement('div');
  barFill.className = 'hypno-progress-fill';
  barFill.style.width = `${Math.min(100, Math.round((summary.totalDepth / summary.maxDepthThreshold) * 100))}%`;
  barTrack.appendChild(barFill);

  const stageRail = document.createElement('div');
  stageRail.className = 'hypno-stage-rail';
  HYPNO_STAGE_RULES.forEach(rule => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isCur = summary.stage === rule.stage;
    const isReached = summary.stage > rule.stage;
    btn.className = `hypno-stage-node ${isCur ? 'is-current' : (isReached ? 'is-reached' : '')}`;
    btn.title = `pack.noncon.device.stage = ${rule.stage} (${_hypL('hypno.device.stage_tip', '深度門檻 {min} · 累計 {p} 點 (+{dp})', { min: rule.minDepth, p: rule.totalPoints, dp: rule.deltaPoints })})`;

    const stTop = document.createElement('span');
    stTop.className = 'hypno-stage-node-title';
    stTop.textContent = _hypL('hypno.device.stage_short', '階段 {s}', { s: rule.stage });

    const stMeta = document.createElement('span');
    stMeta.className = 'hypno-stage-node-meta';
    stMeta.textContent = `${rule.totalPoints}pt · ≥${rule.minDepth}`;

    btn.append(stTop, stMeta);
    btn.onclick = () => {
      setHypnoDeviceStage(saveData, rule.stage, initialSaveData);
      notifyDataChanged();
    };
    stageRail.appendChild(btn);
  });

  const depthSub = document.createElement('div');
  depthSub.className = 'ongoing-field-tip';
  if (summary.nextStageRule) {
    depthSub.textContent = summary.depthToNextStage <= 0
      ? _hypL('hypno.device.ready_stage_hint', '已達階段 {st} 門檻（{min}），深夜結算將升級，或可直接點上方階段立即切換。', {
          st: summary.nextStageRule.stage,
          min: summary.nextStageRule.minDepth
        })
      : _hypL('hypno.device.next_stage_hint', '距階段 {st}（門檻 {min}）尚差 {rem}（全女角深度合計；也可直接點上方階段立即切換）。', {
          st: summary.nextStageRule.stage,
          min: summary.nextStageRule.minDepth,
          rem: summary.depthToNextStage
        });
  } else {
    depthSub.textContent = _hypL('hypno.device.max_stage_hint_v5', '已達最高階段 6（門檻 550 · 總點數 18 點，可將全部 13 項能力升滿）。');
  }

  depthSection.append(depthHeader, barTrack, stageRail, depthSub);
  statusCard.appendChild(depthSection);

  // 底層裝置欄位折疊區（depth_base / owned / full + 未知額外鍵）
  const rawDet = document.createElement('details');
  rawDet.className = 'hypno-raw-details';
  if (_hypnoShowRawKeys || summary.extraTakenKeys.length > 0) rawDet.open = true;
  const rawSum = document.createElement('summary');
  rawSum.textContent = _hypL('hypno.device.raw_summary', '⚙️ 底層裝置屬性（depth_base / owned / full）');
  rawDet.appendChild(rawSum);

  const rawGrid = document.createElement('div');
  rawGrid.className = 'hypno-raw-grid';

  const dbCell = document.createElement('div');
  dbCell.className = 'hypno-raw-cell';
  const dbLbl = document.createElement('span');
  dbLbl.textContent = _hypL('hypno.adv.depth_base', '基礎深度基準');
  dbLbl.title = 'pack.noncon.device.depth_base';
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
  dbCell.append(dbLbl, dbInp);
  if (_hypnoShowRawKeys) dbCell.appendChild(_hypKeyChip('device.depth_base'));
  rawGrid.appendChild(dbCell);

  [
    { f: 'owned', lbl: _hypL('pc.field.dev_owned', '持有裝置'), val: Boolean(summary.owned) },
    { f: 'full',  lbl: _hypL('pc.field.dev_full', '裝置已滿'),  val: Boolean(summary.full) }
  ].forEach(it => {
    const c = document.createElement('label');
    c.className = `progress-toggle-pill ${it.val ? 'is-on' : ''}`;
    c.title = `pack.noncon.device.${it.f}`;
    const ck = document.createElement('input');
    ck.type = 'checkbox';
    ck.checked = it.val;
    ck.onchange = (e) => {
      if (setHypnoDeviceExpField(saveData, it.f, e.target.checked, initialSaveData)) notifyDataChanged();
    };
    const sp = document.createElement('span');
    sp.textContent = it.lbl;
    c.append(ck, sp);
    if (_hypnoShowRawKeys) c.appendChild(_hypKeyChip(`device.${it.f}`));
    rawGrid.appendChild(c);
  });

  if (summary.extraTakenKeys.length > 0) {
    const ext = document.createElement('div');
    ext.className = 'ongoing-field-tip';
    ext.style.gridColumn = '1 / -1';
    ext.textContent = _hypL('hypno.device.extra_taken', '存檔內含額外技能鍵（原樣保留）：{keys}', {
      keys: summary.extraTakenKeys.map(k => `${k}=${summary.taken[k]}`).join(' · ')
    });
    rawGrid.appendChild(ext);
  }

  rawDet.appendChild(rawGrid);
  statusCard.appendChild(rawDet);
  frag.appendChild(statusCard);

  // --- 卡片 2：全寬三路線 13 項能力技能樹 ---
  const treeCard = document.createElement('div');
  treeCard.className = 'card hypno-tree-card';

  const treeHead = document.createElement('div');
  treeHead.className = 'hypno-card-head';
  const tH3 = document.createElement('h3');
  tH3.style.margin = '0';
  tH3.textContent = _hypL('hypno.device.skills_title_v5', '🧩 裝置能力技能樹（階段 0–6 · 全 13 項 · 允許超點）');
  const tTip = document.createElement('span');
  tTip.className = 'ongoing-field-tip';
  tTip.textContent = _hypL('hypno.device.skills_tip', '點擊等級膠囊切換；超點時不鎖操作，便於同時測試全部功能。');
  treeHead.append(tH3, tTip);
  treeCard.appendChild(treeHead);

  const branchGrid = document.createElement('div');
  branchGrid.className = 'hypno-branch-grid';

  HYPNO_SKILL_BRANCHES.forEach(br => {
    const brSkills = summary.skills.filter(s => s.branch === br.id);
    const brSpent = brSkills.reduce((acc, s) => acc + s.curLv, 0);
    const brMax = brSkills.reduce((acc, s) => acc + s.maxLv, 0);

    const col = document.createElement('div');
    col.className = 'hypno-branch-col';

    const brTitle = document.createElement('div');
    brTitle.className = 'hypno-branch-title';
    const btLeft = document.createElement('span');
    btLeft.textContent = `${br.icon || '◆'} ${_hypL(br.labelKey, br.fallback)}`;
    const btRight = document.createElement('span');
    btRight.className = 'hypno-branch-pts';
    btRight.textContent = `${brSpent} / ${brMax} pt`;
    brTitle.append(btLeft, btRight);
    col.appendChild(brTitle);

    brSkills.forEach(sk => {
      const skCard = document.createElement('div');
      skCard.className = `hypno-skill-item ${sk.curLv > 0 ? 'is-active' : ''} ${sk.curLv >= sk.maxLv ? 'is-maxed' : ''}`;
      skCard.title = `pack.noncon.device.taken.${sk.id}`;

      const top = document.createElement('div');
      top.className = 'hypno-skill-top';

      const nameWrap = document.createElement('div');
      nameWrap.className = 'ongoing-field-lbl-top';
      const nameSp = document.createElement('strong');
      nameSp.textContent = _hypL(sk.labelKey, sk.fallback);

      const uniqStages = Array.isArray(sk.levelStages) ? Array.from(new Set(sk.levelStages)) : [sk.minStage];
      const stLabel = _hypL('hypno.skill.stage_tag', '階{s}', { s: uniqStages.join('/') });
      const stTag = document.createElement('span');
      stTag.className = `mini-tag ${sk.stageMet ? '' : 'warn'}`;
      stTag.textContent = stLabel;
      nameWrap.append(nameSp, stTag);
      if (_hypnoShowRawKeys) nameWrap.appendChild(_hypKeyChip(`taken.${sk.id}`));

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
        if (lv > 0 && Array.isArray(sk.levelStages)) {
          const reqS = sk.levelStages[lv - 1] ?? sk.minStage;
          pb.title = `taken.${sk.id} = ${lv} (${_hypL('hypno.skill.stage_tag', '階{s}', { s: reqS })})`;
        }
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
        reqWarn.className = 'hypno-prereq-warn';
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

  treeCard.appendChild(branchGrid);
  frag.appendChild(treeCard);
  return frag;
}

// ============================================================================
// 子頁 2：🎀 女角催眠與暗示工作台（左名單 ＋ 右詳情面板）
// ============================================================================

function _buildHeroineInspector(st, summary) {
  const { hKey, hypno, depth, depthLv, nextLv, depthRemain, suggestions, countedSuggestionCount, uncountedSuggestionCount, outfitMode, extraSuggestions, sugManKeys, sugDays, suggestSince, hypnoAccepts, cycleSafe, innocent, perception, actorIdsForPerception, isPregnant, pregBelieves, pregBy, rewriteDay, rewriteUsed, rewriteUsedCount, depthDone, hypnoRel, hasChanges } = st;
  const pcName = _hypPcName();

  const panel = document.createElement('div');
  panel.className = 'hypno-inspector-stack';

  // --- 1. 女角頂部控制卡 ---
  const heroCard = document.createElement('div');
  heroCard.className = `card hypno-inspector-head-card ${hypno ? 'is-hypno' : ''}`;

  const topRow = document.createElement('div');
  topRow.className = 'hypno-card-head';
  topRow.style.borderBottom = 'none';
  topRow.style.paddingBottom = '0';

  const leftInfo = document.createElement('div');
  leftInfo.className = 'hypno-card-head-left';

  const hLink = document.createElement('span');
  hLink.className = `char-link hc-${hKey}`;
  hLink.style.cssText = 'font-size:1.08em; font-weight:bold;';
  hLink.textContent = `🎀 ${getHeroineName(hKey, true)}`;
  hLink.title = `heroines.${hKey}.pack.noncon`;
  hLink.onclick = () => {
    if (typeof switchSection === 'function') switchSection('characters', `hero:${hKey}`);
  };

  const lvTag = document.createElement('span');
  lvTag.className = `mini-tag ${depthLv >= 3 ? 'warn' : (depthLv >= 2 ? 'info' : '')}`;
  lvTag.textContent = nextLv
    ? _hypL('hypno.hero.lv_rem', 'Lv{lv}（距 Lv{next} 差 {rem}）', { lv: depthLv, next: nextLv, rem: depthRemain })
    : _hypL('hypno.hero.lv_max_deep', 'Lv3 最深');
  leftInfo.append(hLink, lvTag);
  if (_hypnoShowRawKeys) leftInfo.appendChild(_hypKeyChip(`heroines.${hKey}.pack.noncon`));

  const rightCtrl = document.createElement('div');
  rightCtrl.className = 'hypno-head-actions';

  const hypLbl = document.createElement('label');
  hypLbl.className = `progress-toggle-pill ${hypno ? 'is-on' : ''}`;
  hypLbl.title = `heroines.${hKey}.pack.noncon.hypno`;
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
  dLblSp.style.cssText = 'font-size:0.82em; color:var(--text-sub);';
  dLblSp.textContent = _hypL('hypno.hero.depth_lbl', '深度');
  dLblSp.title = `heroines.${hKey}.pack.noncon.depth`;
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
  [
    { v: 0,   lbl: '0',   tip: _hypL('hypno.hero.set_lv1_tip', '重設深度為 0 (Lv1)') },
    { v: 30,  lbl: '30',  tip: _hypL('hypno.hero.set_lv2_tip', '快速設為深度 30 (Lv2)') },
    { v: 100, lbl: '100', tip: _hypL('hypno.hero.set_lv3_tip', '快速設為深度 100 (Lv3 最深)') }
  ].forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'small-btn secondary';
    b.textContent = p.lbl;
    b.title = p.tip;
    b.onclick = () => { setHeroineHypnoDepth(saveData, hKey, p.v, initialSaveData); notifyDataChanged(); };
    depthGrp.appendChild(b);
  });
  depthGrp.prepend(dLblSp, dInp);

  const quotaBtn = document.createElement('button');
  quotaBtn.type = 'button';
  quotaBtn.className = 'small-btn secondary';
  quotaBtn.textContent = _hypL('hypno.hero.btn_reset_quota', '🔄 額度 ({n})', { n: rewriteUsedCount });
  quotaBtn.title = _hypL('hypno.hero.btn_reset_quota.tip', '清空此女角今日數值／開發度改寫已用額度');
  quotaBtn.disabled = rewriteUsedCount === 0 && rewriteDay === -1;
  quotaBtn.onclick = () => {
    if (resetHeroineRewriteQuota(saveData, hKey, initialSaveData)) notifyDataChanged();
  };

  rightCtrl.append(hypLbl, depthGrp, quotaBtn);

  if (hasChanges) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'small-btn danger-btn';
    revBtn.textContent = _hypL('hypno.hero.btn_revert', '↺ 還原');
    revBtn.title = _hypL('hypno.hero.btn_revert_tip', '還原此女角全部催眠相關修改');
    revBtn.onclick = () => {
      revertHeroineHypno(saveData, initialSaveData, hKey);
      notifyDataChanged();
    };
    rightCtrl.appendChild(revBtn);
  }

  topRow.append(leftInfo, rightCtrl);
  heroCard.appendChild(topRow);
  panel.appendChild(heroCard);

  // --- 2. 永久暗示卡 (suggestions[]) ---
  const sugCard = document.createElement('div');
  sugCard.className = 'card hypno-sug-card';

  const sugHead = document.createElement('div');
  sugHead.className = 'hypno-card-head';
  const shLeft = document.createElement('div');
  shLeft.className = 'hypno-card-head-left';
  const shTitle = document.createElement('h4');
  shTitle.style.margin = '0';
  shTitle.textContent = _hypL('hypno.sug.section_title', '💡 永久暗示（持續至消除）');
  shTitle.title = `heroines.${hKey}.pack.noncon.suggestions`;
  shLeft.appendChild(shTitle);
  if (_hypnoShowRawKeys) shLeft.appendChild(_hypKeyChip('suggestions[]'));

  const lim = summary.suggestionLimit;
  const limStr = lim === Infinity ? '∞' : String(lim);
  const overLim = Number.isFinite(lim) && countedSuggestionCount > lim;
  const cntTag = document.createElement('span');
  cntTag.className = `mini-tag ${overLim ? 'warn' : (countedSuggestionCount > 0 ? 'info' : '')}`;
  cntTag.textContent = _hypL('hypno.sug.count_badge', '計數：{n} / {lim}', { n: countedSuggestionCount, lim: limStr });
  shLeft.appendChild(cntTag);

  if (uncountedSuggestionCount > 0) {
    const uncTag = document.createElement('span');
    uncTag.className = 'mini-tag';
    uncTag.textContent = _hypL('hypno.sug.uncounted_badge', '常識／人格：{n}（不計數）', { n: uncountedSuggestionCount });
    shLeft.appendChild(uncTag);
  }

  const clrSugBtn = document.createElement('button');
  clrSugBtn.type = 'button';
  clrSugBtn.className = 'small-btn secondary';
  clrSugBtn.textContent = _hypL('hypno.sug.btn_clear_all', '🧹 清空全部暗示');
  clrSugBtn.disabled = suggestions.length === 0;
  clrSugBtn.onclick = () => {
    if (clearHeroineHypnoSuggestions(saveData, hKey, initialSaveData)) notifyDataChanged();
  };
  sugHead.append(shLeft, clrSugBtn);
  sugCard.appendChild(sugHead);

  // 2a. 行動與體質（計入上限）
  const makeSugGroup = (headingText, subHint = '') => {
    const box = document.createElement('div');
    box.className = 'hypno-sug-group';
    const hd = document.createElement('div');
    hd.className = 'hypno-sug-group-head';
    const sp = document.createElement('span');
    sp.textContent = headingText;
    hd.appendChild(sp);
    if (subHint) {
      const sh = document.createElement('span');
      sh.className = 'ongoing-field-tip';
      sh.textContent = subHint;
      hd.appendChild(sh);
    }
    box.appendChild(hd);
    return box;
  };

  const makeSugPill = (sugKey, labelText, isCounted = true) => {
    const isOn = suggestions.includes(sugKey);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `hypno-sug-pill ${isOn ? 'is-on' : ''} ${isCounted ? '' : 'is-uncounted'}`;
    btn.textContent = isOn ? `✓ ${labelText}` : labelText;
    btn.title = _hypFormatSugTooltip(
      sugKey,
      suggestions,
      isCounted
        ? _hypL('hypno.sug.tip_counted', '計入暗示上限')
        : _hypL('hypno.sug.tip_uncounted', '不計入暗示上限')
    );
    btn.onclick = () => {
      const res = toggleHeroineHypnoSuggestion(saveData, hKey, sugKey, !isOn, initialSaveData);
      if (res.changed) notifyDataChanged();
    };
    return btn;
  };

  const actGroup = makeSugGroup(
    _hypL('hypno.sug.grp_action', '行動與體質'),
    _hypL('hypno.sug.grp_counted_hint', '計入暗示上限')
  );
  const actPills = document.createElement('div');
  actPills.className = 'hypno-sug-pill-wrap';
  HYPNO_HERO_STATIC_SUGGESTIONS.filter(s => s.group === 'action').forEach(s => {
    actPills.appendChild(makeSugPill(s.id, _hypL(s.labelKey, s.fallback, { pc: pcName }), true));
  });
  actGroup.appendChild(actPills);
  sugCard.appendChild(actGroup);

  // 2b. 衣著狀態（互斥三段切換）
  const outfitGroup = makeSugGroup(
    _hypL('hypno.sug.grp_outfit', '衣著狀態'),
    _hypL('hypno.sug.grp_outfit_hint', '內衣與赤裸互斥二選一 · 計入上限')
  );
  const outfitSeg = document.createElement('div');
  outfitSeg.className = 'pill-group';
  [
    { mode: 'normal',         lbl: _hypL('hypno.sug.outfit_normal', '正常衣著'), tip: 'wear_underwear / wear_nude: off' },
    { mode: 'wear_underwear', lbl: _hypL('hypno.sug.wear_underwear', '只穿內衣生活'), tip: 'suggestions: wear_underwear' },
    { mode: 'wear_nude',      lbl: _hypL('hypno.sug.wear_nude', '赤身裸體生活'), tip: 'suggestions: wear_nude' }
  ].forEach(opt => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${outfitMode === opt.mode ? 'selected' : ''}`;
    b.textContent = opt.lbl;
    b.title = opt.tip;
    b.onclick = () => {
      if (setHeroineHypnoOutfitSuggestion(saveData, hKey, opt.mode, initialSaveData)) notifyDataChanged();
    };
    outfitSeg.appendChild(b);
  });
  outfitGroup.appendChild(outfitSeg);
  sugCard.appendChild(outfitGroup);

  // 2c. 針對房客矩陣（每位在場房客一列 4 項，自動處理避開／去房間／和房客做／和主角互斥）
  const manGroup = makeSugGroup(
    _hypL('hypno.sug.grp_men', '針對房客暗示'),
    _hypL('hypno.sug.grp_men_hint', '避開 ⇄ 去房間／和他做 互斥；去房客房間 ⇄ 每晚來主角房 互斥')
  );
  if (sugManKeys.length === 0) {
    const emp = document.createElement('div');
    emp.className = 'ongoing-field-tip';
    emp.textContent = _hypL('hypno.sug.no_men_hint', '目前尚無在場房客；房客入住後將自動顯示對各房客的暗示開關。');
    manGroup.appendChild(emp);
  } else {
    const manMatrix = document.createElement('div');
    manMatrix.className = 'hypno-sug-men-matrix';
    sugManKeys.forEach(mKey => {
      const mName = _hypActorLabel(mKey);
      const row = document.createElement('div');
      row.className = 'hypno-sug-man-row';

      const nameEl = document.createElement('span');
      nameEl.className = 'hypno-sug-man-name';
      nameEl.textContent = `👤 ${mName}`;
      nameEl.title = mKey;

      const pills = document.createElement('div');
      pills.className = 'hypno-sug-pill-wrap';
      HYPNO_HERO_MAN_SUGGESTION_TEMPLATES.forEach(tpl => {
        const fullKey = `${tpl.prefix}:${mKey}`;
        const lbl = _hypL(tpl.labelKey, tpl.fallback, { man: mName });
        pills.appendChild(makeSugPill(fullKey, lbl, tpl.counted));
      });

      row.append(nameEl, pills);
      manMatrix.appendChild(row);
    });
    manGroup.appendChild(manMatrix);
  }
  sugCard.appendChild(manGroup);

  // 2d. 常識改變與催眠人格（不計入上限）
  const commonGroup = makeSugGroup(
    _hypL('hypno.sug.grp_common', '常識改變與催眠人格'),
    _hypL('hypno.sug.grp_common_hint', '均不計入暗示數量上限')
  );
  const commonWrap = document.createElement('div');
  commonWrap.className = 'hypno-sug-pill-wrap';
  HYPNO_HERO_STATIC_SUGGESTIONS.filter(s => s.group === 'common1' || s.group === 'common2' || s.group === 'persona').forEach(s => {
    commonWrap.appendChild(makeSugPill(s.id, _hypL(s.labelKey, s.fallback, { pc: pcName }), false));
  });
  commonGroup.appendChild(commonWrap);
  sugCard.appendChild(commonGroup);

  // 額外未知暗示鍵原樣顯示與移除
  if (extraSuggestions.length > 0) {
    const extWrap = document.createElement('div');
    extWrap.className = 'hypno-sug-pill-wrap';
    extraSuggestions.forEach(rawKey => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hypno-sug-pill is-on';
      b.style.borderStyle = 'dashed';
      b.textContent = `✕ ${rawKey}`;
      b.title = _hypL('hypno.sug.extra_remove_tip', '點擊移除此自訂／未列舉暗示鍵');
      b.onclick = () => {
        const res = toggleHeroineHypnoSuggestion(saveData, hKey, rawKey, false, initialSaveData);
        if (res.changed) notifyDataChanged();
      };
      extWrap.appendChild(b);
    });
    sugCard.appendChild(extWrap);
  }

  panel.appendChild(sugCard);

  // --- 3. 今天的認定卡 (perception + 懷孕生父認定連動) ---
  const percCard = document.createElement('div');
  percCard.className = 'card hypno-perc-card';

  const percHead = document.createElement('div');
  percHead.className = 'hypno-card-head';
  const phLeft = document.createElement('div');
  phLeft.className = 'hypno-card-head-left';
  const phTitle = document.createElement('h4');
  phTitle.style.margin = '0';
  phTitle.textContent = _hypL('hypno.hero.perc_title', '🧠 今天的認定覆寫（跨日清除）');
  phTitle.title = `heroines.${hKey}.pack.noncon.perception`;
  phLeft.appendChild(phTitle);
  if (_hypnoShowRawKeys) phLeft.appendChild(_hypKeyChip('perception'));

  const clrPercBtn = document.createElement('button');
  clrPercBtn.type = 'button';
  clrPercBtn.className = 'small-btn secondary';
  clrPercBtn.textContent = _hypL('hypno.hero.btn_clear_perc', '🧹 清空今日認定');
  clrPercBtn.disabled = !st.hasPerception;
  clrPercBtn.onclick = () => {
    clearHeroinePerceptionAll(saveData, hKey, initialSaveData);
    notifyDataChanged();
  };
  percHead.append(phLeft, clrPercBtn);
  percCard.appendChild(percHead);

  const flagsRow = document.createElement('div');
  flagsRow.className = 'hypno-perc-flags';
  [
    { key: 'cycle_safe', checked: cycleSafe, lbl: _hypL('hypno.perc.cycle_safe', '今天是安全期'), tip: _hypL('hypno.perc.cycle_safe.tip', '讓女方認定今日為安全期 (perception.cycle_safe)') },
    { key: 'innocent',   checked: innocent,  lbl: _hypL('hypno.perc.innocent', '這不算出軌'), tip: _hypL('hypno.perc.innocent.tip', '讓女方認定這不算出軌 (perception.innocent)') }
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
    if (_hypnoShowRawKeys) lb.appendChild(_hypKeyChip(fl.key));
    flagsRow.appendChild(lb);
  });
  percCard.appendChild(flagsRow);

  // 若目前懷孕中，提供「肚子裡孩子的父親是……」快速切換（實檔同步 self.pregnancy.believes）
  if (isPregnant) {
    const pregBox = document.createElement('div');
    pregBox.className = 'hypno-preg-believe-box';

    const pbHead = document.createElement('div');
    pbHead.className = 'ongoing-field-lbl-top';
    const pbTitle = document.createElement('strong');
    pbTitle.textContent = _hypL('hypno.perc.preg_father', '🤰 肚子裡孩子的父親是……');
    pbTitle.title = `heroines.${hKey}.self.pregnancy.believes`;
    const pbActual = document.createElement('span');
    pbActual.className = 'mini-tag';
    pbActual.textContent = _hypL('hypno.perc.preg_actual', '實際生父：{actor}', { actor: _hypActorLabel(pregBy) });
    pbHead.append(pbTitle, pbActual);
    if (_hypnoShowRawKeys) pbHead.appendChild(_hypKeyChip('self.pregnancy.believes'));

    const pbPills = document.createElement('div');
    pbPills.className = 'pill-group';
    const fatherOpts = [...actorIdsForPerception, 'unknown'];
    if (pregBelieves && !fatherOpts.includes(pregBelieves)) fatherOpts.push(pregBelieves);
    fatherOpts.forEach(aid => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `pill ${pregBelieves === aid ? 'selected' : ''}`;
      b.textContent = _hypActorLabel(aid);
      b.title = `self.pregnancy.believes = "${aid}"`;
      b.onclick = () => {
        if (setHeroinePregBelievesFromHypno(saveData, hKey, aid)) notifyDataChanged();
      };
      pbPills.appendChild(b);
    });

    pregBox.append(pbHead, pbPills);
    percCard.appendChild(pregBox);
  }

  // 那個人是…… (relation_<actor>)
  const relGrid = document.createElement('div');
  relGrid.className = 'hypno-perc-rel-grid';
  actorIdsForPerception.forEach(ak => {
    const pKey = `relation_${ak}`;
    const curVal = String(perception[pKey] || '');
    const actualRel = String(saveData?.heroines?.[hKey]?.sides?.[ak]?.relation || 'stranger');

    const cell = document.createElement('div');
    cell.className = `hypno-perc-rel-item ${curVal ? 'is-overridden' : ''}`;
    cell.title = `heroines.${hKey}.pack.noncon.perception.${pKey}`;

    const lblTop = document.createElement('div');
    lblTop.className = 'ongoing-field-lbl-top';
    const aSp = document.createElement('span');
    aSp.style.fontWeight = 'bold';
    aSp.textContent = _hypActorLabel(ak);
    const actTag = document.createElement('span');
    actTag.className = 'mini-tag';
    actTag.textContent = _hypL('hypno.hero.actual_rel', '實：{rel}', { rel: _hypRelLabel(actualRel) });
    lblTop.append(aSp, actTag);
    if (_hypnoShowRawKeys) lblTop.appendChild(_hypKeyChip(pKey));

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
  percCard.appendChild(relGrid);
  panel.appendChild(percCard);

  // --- 4. 催眠接納對象 (hypno_accepts[]) 與底層紀錄折疊 ---
  const extraCard = document.createElement('div');
  extraCard.className = 'card hypno-extra-card';

  const accHead = document.createElement('div');
  accHead.className = 'hypno-sug-group-head';
  const accTitle = document.createElement('strong');
  accTitle.textContent = _hypL('hypno.accepts.title', '🤝 催眠接納對象 (hypno_accepts)');
  accTitle.title = `heroines.${hKey}.pack.noncon.hypno_accepts`;
  const accHint = document.createElement('span');
  accHint.className = 'ongoing-field-tip';
  accHint.textContent = _hypL('hypno.accepts.hint', '透過催眠／常識改變讓此女角接納的其他女角清單');
  accHead.append(accTitle, accHint);
  extraCard.appendChild(accHead);

  const accWrap = document.createElement('div');
  accWrap.className = 'hypno-sug-pill-wrap';
  const allHeroes = (typeof getAllHeroineKeys === 'function') ? getAllHeroineKeys(saveData) : Object.keys(saveData?.heroines || {});
  allHeroes.filter(oh => oh !== hKey).forEach(oh => {
    const isOn = hypnoAccepts.includes(oh);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `hypno-sug-pill ${isOn ? 'is-on' : ''}`;
    b.textContent = isOn ? `✓ ${getHeroineName(oh, true)}` : getHeroineName(oh, true);
    b.title = `hypno_accepts: ${oh}`;
    b.onclick = () => {
      if (toggleHeroineHypnoAccept(saveData, hKey, oh, !isOn, initialSaveData)) notifyDataChanged();
    };
    accWrap.appendChild(b);
  });
  extraCard.appendChild(accWrap);

  // 底層進階紀錄折疊（sug_days / suggest_since / hypno_used / depth_done / hypno_rel / rewrite_used）
  const advDet = document.createElement('details');
  advDet.className = 'hypno-raw-details';
  if (_hypnoShowRawKeys) advDet.open = true;
  const advSum = document.createElement('summary');
  advSum.textContent = _hypL('hypno.hero.raw_summary', '🔍 底層暗示天數與深化／改寫紀錄（sug_days / depth_done / rewrite_used）');
  advDet.appendChild(advSum);

  const advGrid = document.createElement('div');
  advGrid.className = 'hypno-hero-adv-grid';

  // sug_days & suggest_since & hypno_used
  const metaBox = document.createElement('div');
  metaBox.className = 'hypno-adv-mini-card';
  metaBox.style.cssText = 'display:flex; flex-direction:column; gap:6px;';

  const sdRow = document.createElement('div');
  sdRow.className = 'ongoing-field-row';
  const sdLbl = document.createElement('span');
  sdLbl.textContent = _hypL('hypno.sug.days_lbl', '暗示累計天數');
  sdLbl.title = `heroines.${hKey}.pack.noncon.sug_days`;
  const sdInp = document.createElement('input');
  sdInp.type = 'number';
  sdInp.min = '0';
  sdInp.max = '9999';
  sdInp.className = 'w-xs';
  sdInp.value = String(sugDays);
  sdInp.onchange = (e) => {
    if (setHeroineSugDays(saveData, hKey, e.target.value, initialSaveData)) notifyDataChanged();
  };
  sdRow.append(sdLbl, sdInp);

  const ssRow = document.createElement('div');
  ssRow.className = 'ongoing-field-row';
  const ssLbl = document.createElement('span');
  ssLbl.textContent = _hypL('hypno.sug.since_lbl', '暗示起始日');
  ssLbl.title = `heroines.${hKey}.pack.noncon.suggest_since`;
  const ssInp = document.createElement('input');
  ssInp.type = 'number';
  ssInp.min = '1';
  ssInp.max = '9999';
  ssInp.className = 'w-xs';
  ssInp.placeholder = '-';
  ssInp.value = suggestSince !== null ? String(suggestSince) : '';
  ssInp.onchange = (e) => {
    if (setHeroineSuggestSince(saveData, hKey, e.target.value, initialSaveData)) notifyDataChanged();
  };
  ssRow.append(ssLbl, ssInp);

  const uRow = document.createElement('div');
  uRow.className = 'ongoing-field-row';
  const uLbl = document.createElement('span');
  uLbl.textContent = _hypL('hypno.adv.hypno_used', '已開啟催眠選單');
  uLbl.title = `heroines.${hKey}.pack.noncon.hypno_used`;
  const uChk = document.createElement('input');
  uChk.type = 'checkbox';
  uChk.checked = st.hypnoUsed;
  uChk.onchange = (e) => {
    setHeroineHypnoUsed(saveData, hKey, e.target.checked, initialSaveData);
    notifyDataChanged();
  };
  uRow.append(uLbl, uChk);

  metaBox.append(sdRow, ssRow, uRow);

  const makeReadOnlyMini = (labelTxt, keyStr, entries, fmtFn) => {
    const box = document.createElement('div');
    box.className = 'hypno-adv-mini-card';
    const hd = document.createElement('div');
    hd.className = 'ongoing-field-lbl-top';
    const sp = document.createElement('span');
    sp.textContent = labelTxt;
    hd.append(sp, _hypKeyChip(keyStr));
    const val = document.createElement('div');
    val.className = 'ongoing-field-tip';
    val.style.marginTop = '4px';
    val.textContent = entries.length > 0
      ? entries.map(fmtFn).join(' · ')
      : _hypL('hypno.val.empty', '（無）');
    box.append(hd, val);
    return box;
  };

  const ddBox = makeReadOnlyMini(_hypL('hypno.adv.depth_done', '深化動作計數（唯讀）'), 'depth_done', Object.entries(depthDone), ([k, v]) => `${k}: ${v}`);
  const hrBox = makeReadOnlyMini(_hypL('hypno.adv.hypno_rel', '催眠前關係快照（唯讀）'), 'hypno_rel', Object.entries(hypnoRel), ([k, v]) => `${k}: ${v}`);
  const rwTitle = rewriteDay >= 0
    ? _hypL('hypno.adv.rewrite_used', '改寫額度紀錄（D{d}）', { d: rewriteDay })
    : _hypL('hypno.adv.rewrite_used_none', '改寫額度紀錄（尚未改寫）');
  const rwBox = makeReadOnlyMini(rwTitle, 'rewrite_used', Object.entries(rewriteUsed), ([k, v]) => `${k}: ${v > 0 ? `+${v}` : v}`);

  advGrid.append(metaBox, ddBox, hrBox, rwBox);
  advDet.appendChild(advGrid);
  extraCard.appendChild(advDet);
  panel.appendChild(extraCard);

  return panel;
}

function _buildHeroinesHypnoView(states, summary) {
  const wrap = document.createElement('div');
  wrap.className = 'hypno-hero-view';

  // 頂部篩選與批次操作條
  const bar = document.createElement('div');
  bar.className = 'card hypno-batch-bar';

  const filterGrp = document.createElement('div');
  filterGrp.className = 'pill-group';
  const activeCnt = states.filter(s => s.hypno).length;
  const sugCnt = states.filter(s => s.suggestions.length > 0).length;
  const touchedCnt = states.filter(s => s.hypno || s.depth > 0 || s.hasPerception || s.suggestions.length > 0 || s.rewriteUsedCount > 0).length;

  [
    { id: 'ALL',       label: _hypL('hypno.filter.all', '全部 ({n})', { n: states.length }) },
    { id: 'active',    label: _hypL('hypno.filter.active', '🌀 催眠中 ({n})', { n: activeCnt }) },
    { id: 'suggested', label: _hypL('hypno.filter.suggested', '💡 有暗示 ({n})', { n: sugCnt }) },
    { id: 'touched',   label: _hypL('hypno.filter.touched', '有進度／紀錄 ({n})', { n: touchedCnt }) }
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

  const batchActs = document.createElement('div');
  batchActs.className = 'hypno-head-actions';

  const allLv3Btn = document.createElement('button');
  allLv3Btn.type = 'button';
  allLv3Btn.className = 'small-btn purple-btn';
  allLv3Btn.textContent = _hypL('hypno.hero.batch_lv3', '⚡ 全員深度設為 100 (Lv3)');
  allLv3Btn.title = _hypL('hypno.hero.batch_lv3.tip', '將全體女角催眠深度設為 100（總深度 1200，立即滿足裝置階段 6 門檻 550）');
  allLv3Btn.onclick = () => {
    if (batchSetAllHeroinesHypnoDepth(saveData, 100, initialSaveData) > 0) notifyDataChanged();
  };

  const wakeAllBtn = document.createElement('button');
  wakeAllBtn.type = 'button';
  wakeAllBtn.className = 'small-btn secondary';
  wakeAllBtn.textContent = _hypL('hypno.hero.batch_wake', '👁️ 全員解除催眠 ({n})', { n: activeCnt });
  wakeAllBtn.disabled = activeCnt === 0;
  wakeAllBtn.onclick = () => {
    if (batchClearAllHeroinesHypnoActive(saveData, initialSaveData) > 0) notifyDataChanged();
  };

  batchActs.append(allLv3Btn, wakeAllBtn);
  bar.append(filterGrp, batchActs);
  wrap.appendChild(bar);

  const filtered = states.filter(st => {
    if (_hypnoHeroFilter === 'active') return st.hypno;
    if (_hypnoHeroFilter === 'suggested') return st.suggestions.length > 0;
    if (_hypnoHeroFilter === 'touched') return st.hypno || st.depth > 0 || st.hasPerception || st.suggestions.length > 0 || st.rewriteUsedCount > 0;
    return true;
  });

  if (filtered.length === 0) {
    const emp = document.createElement('div');
    emp.className = 'card ongoing-empty-card';
    emp.textContent = _hypL('hypno.hero.filter_empty', '目前篩選條件下沒有符合的女角。');
    wrap.appendChild(emp);
    return wrap;
  }

  // 自動鎖定有效選中女角（純 UI 狀態，絕不寫入 saveData）
  if (!_hypnoSelectedHero || !filtered.some(s => s.hKey === _hypnoSelectedHero)) {
    const preferred = filtered.find(s => s.hypno || s.suggestions.length > 0 || s.depth > 0) || filtered[0];
    _hypnoSelectedHero = preferred.hKey;
  }

  const workbench = document.createElement('div');
  workbench.className = 'hypno-workbench';

  // 左欄：精簡女角名冊
  const roster = document.createElement('div');
  roster.className = 'card hypno-roster';

  filtered.forEach(st => {
    const isSel = st.hKey === _hypnoSelectedHero;
    const item = document.createElement('div');
    item.className = `hypno-roster-item ${isSel ? 'is-selected' : ''} ${st.hypno ? 'is-hypno' : ''}`;
    item.onclick = () => {
      _hypnoSelectedHero = st.hKey;
      renderEditor();
    };

    const rTop = document.createElement('div');
    rTop.className = 'hypno-roster-top';

    const nameSp = document.createElement('span');
    nameSp.className = `hc-${st.hKey}`;
    nameSp.style.fontWeight = 'bold';
    nameSp.textContent = getHeroineName(st.hKey, true);

    const rightMini = document.createElement('div');
    rightMini.className = 'hypno-roster-mini';

    if (st.hasChanges) {
      const dot = document.createElement('span');
      dot.className = 'hypno-dirty-dot';
      dot.title = _hypL('common.modified', '已修改');
      rightMini.appendChild(dot);
    }

    const qBtn = document.createElement('button');
    qBtn.type = 'button';
    qBtn.className = `hypno-roster-quick ${st.hypno ? 'is-on' : ''}`;
    qBtn.textContent = st.hypno ? '🌀' : '○';
    qBtn.title = st.hypno
      ? _hypL('hypno.hero.quick_off_tip', '點擊解除催眠中狀態')
      : _hypL('hypno.hero.quick_on_tip', '點擊開啟催眠中狀態');
    qBtn.onclick = (e) => {
      e.stopPropagation();
      setHeroineHypnoActive(saveData, st.hKey, !st.hypno, initialSaveData);
      notifyDataChanged();
    };
    rightMini.appendChild(qBtn);
    rTop.append(nameSp, rightMini);

    const rSub = document.createElement('div');
    rSub.className = 'hypno-roster-tags';

    const lvBadge = document.createElement('span');
    lvBadge.className = `mini-tag ${st.depthLv >= 3 ? 'warn' : (st.depthLv >= 2 ? 'info' : '')}`;
    lvBadge.textContent = `Lv${st.depthLv} · ${Math.round(st.depth)}`;
    rSub.appendChild(lvBadge);

    if (st.suggestions.length > 0) {
      const sBadge = document.createElement('span');
      sBadge.className = 'mini-tag info';
      sBadge.textContent = `💡${st.suggestions.length}`;
      rSub.appendChild(sBadge);
    }
    if (st.outfitMode === 'wear_underwear') {
      const oBadge = document.createElement('span');
      oBadge.className = 'mini-tag';
      oBadge.textContent = _hypL('hypno.tag.underwear', '內衣');
      rSub.appendChild(oBadge);
    } else if (st.outfitMode === 'wear_nude') {
      const oBadge = document.createElement('span');
      oBadge.className = 'mini-tag danger';
      oBadge.textContent = _hypL('hypno.tag.nude', '赤裸');
      rSub.appendChild(oBadge);
    }
    if (st.hasPersona) {
      const pBadge = document.createElement('span');
      pBadge.className = 'mini-tag warn';
      pBadge.textContent = _hypL('hypno.tag.persona', '人格');
      rSub.appendChild(pBadge);
    }
    if (st.hasPerception) {
      const pcBadge = document.createElement('span');
      pcBadge.className = 'mini-tag';
      pcBadge.textContent = '🧠';
      rSub.appendChild(pcBadge);
    }

    item.append(rTop, rSub);
    roster.appendChild(item);
  });

  // 右欄：詳情編輯工作區
  const selectedState = filtered.find(s => s.hKey === _hypnoSelectedHero) || filtered[0];
  const inspector = _buildHeroineInspector(selectedState, summary);

  workbench.append(roster, inspector);
  wrap.appendChild(workbench);
  return wrap;
}

// ============================================================================
// 子頁 3：👤 房客催眠與威脅操控（men.<m>.pack.noncon + taste_pin + steer）
// ============================================================================

function _buildMenHypnoView(menStates, summary) {
  const wrap = document.createElement('div');
  wrap.className = 'hypno-men-view';

  // 共享 datalist（供威脅把柄事由自由輸入使用）
  const dlId = 'hypno-held-kind-datalist';
  const dl = document.createElement('datalist');
  dl.id = dlId;
  HYPNO_HELD_KIND_SUGGESTIONS.forEach(k => {
    const opt = document.createElement('option');
    opt.value = k;
    dl.appendChild(opt);
  });
  wrap.appendChild(dl);

  // 頂部提示條（若裝置未點「對房客也有效」僅溫和提醒，不阻擋編輯）
  const hasMenSkill = summary.skills.some(s => s.id === 'men' && s.curLv > 0);
  const topNote = document.createElement('div');
  topNote.className = 'card hypno-men-banner';
  const noteTxt = document.createElement('span');
  noteTxt.className = 'ongoing-field-tip';
  noteTxt.textContent = hasMenSkill
    ? _hypL('hypno.man.banner_ok', '可直接管理各位在場房客的催眠狀態、安眠藥效、永久暗示（不許出手／聽主角的話）、改變喜好、盯上目標與威脅把柄。')
    : _hypL('hypno.man.banner_need_skill', '提示：裝置目前尚未點選「對房客也有效」（階段 3）；本頁仍可直接讀寫存檔欄位，或先至「催眠裝置與技能樹」啟用該能力。');
  topNote.appendChild(noteTxt);
  wrap.appendChild(topNote);

  if (menStates.length === 0) {
    const emp = document.createElement('div');
    emp.className = 'card ongoing-empty-card';
    emp.textContent = _hypL('hypno.man.empty', '目前宅邸內尚無在場房客；有房客入住後即可在此進行催眠與威脅操控。');
    wrap.appendChild(emp);
    return wrap;
  }

  const allHeroes = (typeof getAllHeroineKeys === 'function') ? getAllHeroineKeys(saveData) : Object.keys(saveData?.heroines || {});
  const pcName = _hypPcName();

  const grid = document.createElement('div');
  grid.className = 'hypno-men-grid';

  menStates.forEach(ms => {
    const { mKey, name, hypno, sleepDrug, suggestions, tastePin, steerId, steerDays, hasSteer, held, hasHeld, heldHandsOff, heldSteer, gaveUp, hasChanges } = ms;
    const isFocused = _hypnoSelectedMan === mKey;

    const card = document.createElement('div');
    card.className = `card hypno-man-card ${hypno ? 'is-hypno' : ''} ${isFocused ? 'is-focused' : ''}`;

    // Header
    const head = document.createElement('div');
    head.className = 'hypno-card-head';

    const hLeft = document.createElement('div');
    hLeft.className = 'hypno-card-head-left';
    const mLink = document.createElement('span');
    mLink.className = 'char-link';
    mLink.style.cssText = 'font-weight:bold; font-size:1.02em; color:#89b4fa;';
    mLink.textContent = `👤 ${name}`;
    mLink.title = `men.${mKey}.pack.noncon`;
    mLink.onclick = () => {
      if (typeof switchSection === 'function') switchSection('characters', `man:${mKey}`);
    };
    hLeft.appendChild(mLink);
    if (_hypnoShowRawKeys) hLeft.appendChild(_hypKeyChip(`men.${mKey}`));

    const hRight = document.createElement('div');
    hRight.className = 'hypno-head-actions';

    const mkToggle = (lbl, isOn, keyTip, onToggle) => {
      const lb = document.createElement('label');
      lb.className = `progress-toggle-pill ${isOn ? 'is-on' : ''}`;
      lb.title = keyTip;
      const ck = document.createElement('input');
      ck.type = 'checkbox';
      ck.checked = isOn;
      ck.onchange = (e) => onToggle(e.target.checked);
      const sp = document.createElement('span');
      sp.textContent = lbl;
      lb.append(ck, sp);
      return lb;
    };

    hRight.appendChild(mkToggle(
      _hypL('hypno.hero.chk_active', '催眠中'),
      hypno,
      `men.${mKey}.pack.noncon.hypno`,
      (v) => { setManHypnoActive(saveData, mKey, v, initialSaveData); notifyDataChanged(); }
    ));
    hRight.appendChild(mkToggle(
      _hypL('stat.sleep_drug', '安眠藥效'),
      sleepDrug,
      `men.${mKey}.pack.noncon.sleep_drug`,
      (v) => { setManSleepDrug(saveData, mKey, v, initialSaveData); notifyDataChanged(); }
    ));

    if (hasChanges) {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'small-btn danger-btn';
      rb.textContent = _hypL('hypno.hero.btn_revert', '↺ 還原');
      rb.onclick = () => {
        revertManHypno(saveData, initialSaveData, mKey);
        notifyDataChanged();
      };
      hRight.appendChild(rb);
    }

    head.append(hLeft, hRight);
    card.appendChild(head);

    // 1) 房客暗示 (hands_off / obey)
    const sugBox = document.createElement('div');
    sugBox.className = 'hypno-man-sec';
    const sugLbl = document.createElement('div');
    sugLbl.className = 'hypno-sug-group-head';
    const sugSp = document.createElement('span');
    sugSp.textContent = _hypL('hypno.man.suggestions_lbl', '💡 房客暗示');
    sugSp.title = `men.${mKey}.pack.noncon.suggestions`;
    sugLbl.appendChild(sugSp);
    if (_hypnoShowRawKeys) sugLbl.appendChild(_hypKeyChip('suggestions[]'));
    sugBox.appendChild(sugLbl);

    const sugPills = document.createElement('div');
    sugPills.className = 'hypno-sug-pill-wrap';
    HYPNO_MAN_SUGGESTION_SPECS.forEach(spec => {
      const isOn = suggestions.includes(spec.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `hypno-sug-pill ${isOn ? 'is-on' : ''}`;
      const txt = _hypL(spec.labelKey, spec.fallback, { pc: pcName });
      b.textContent = isOn ? `✓ ${txt}` : txt;
      b.title = `men.${mKey}.pack.noncon.suggestions: ${spec.id}`;
      b.onclick = () => {
        if (toggleManHypnoSuggestion(saveData, mKey, spec.id, !isOn, initialSaveData)) notifyDataChanged();
      };
      sugPills.appendChild(b);
    });
    sugBox.appendChild(sugPills);
    card.appendChild(sugBox);

    // 2) 改變喜好 (taste_pin) 與 讓他盯上這個女孩 (steer)
    const ctrlBox = document.createElement('div');
    ctrlBox.className = 'hypno-man-sec';

    const makeHeroSelect = (curVal, emptyText, onChange, titleTip) => {
      const sel = document.createElement('select');
      sel.className = 'w-sel-auto';
      sel.title = titleTip;
      const o0 = document.createElement('option');
      o0.value = '';
      o0.textContent = emptyText;
      if (!curVal) o0.selected = true;
      sel.appendChild(o0);
      const opts = allHeroes.slice();
      if (curVal && !opts.includes(curVal)) opts.push(curVal);
      opts.forEach(hid => {
        const o = document.createElement('option');
        o.value = hid;
        o.textContent = getHeroineName(hid, true);
        if (hid === curVal) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = (e) => onChange(e.target.value);
      return sel;
    };

    const tpRow = document.createElement('div');
    tpRow.className = 'ongoing-field-row';
    const tpLbl = document.createElement('div');
    tpLbl.className = 'ongoing-field-lbl-top';
    const tpSp = document.createElement('span');
    tpSp.textContent = _hypL('hypno.man.taste_pin', '🎯 改變喜好');
    tpSp.title = `men.${mKey}.taste_pin`;
    tpLbl.appendChild(tpSp);
    if (_hypnoShowRawKeys) tpLbl.appendChild(_hypKeyChip('taste_pin'));
    const tpSel = makeHeroSelect(
      tastePin,
      _hypL('hypno.man.taste_pin_none', '不鎖定（依原始偏好）'),
      (val) => { setManTastePin(saveData, mKey, val, initialSaveData); notifyDataChanged(); },
      `men.${mKey}.taste_pin`
    );
    tpRow.append(tpLbl, tpSel);

    const stRow = document.createElement('div');
    stRow.className = 'ongoing-field-row';
    const stLbl = document.createElement('div');
    stLbl.className = 'ongoing-field-lbl-top';
    const stSp = document.createElement('span');
    stSp.textContent = _hypL('hypno.man.steer', '👉 讓他盯上這個女孩');
    stSp.title = `men.${mKey}.steer`;
    stLbl.appendChild(stSp);
    if (_hypnoShowRawKeys) stLbl.appendChild(_hypKeyChip('steer'));

    const stCtrl = document.createElement('div');
    stCtrl.className = 'ongoing-field-ctrl';
    const stSel = makeHeroSelect(
      steerId,
      _hypL('hypno.man.steer_none', '未指定'),
      (val) => {
        if (!val) setManSteer(saveData, mKey, '', 0, initialSaveData);
        else setManSteer(saveData, mKey, val, steerDays > 0 ? steerDays : 3, initialSaveData);
        notifyDataChanged();
      },
      `men.${mKey}.steer.id`
    );
    const stDaysInp = document.createElement('input');
    stDaysInp.type = 'number';
    stDaysInp.min = '0';
    stDaysInp.max = '999';
    stDaysInp.className = 'w-xs';
    stDaysInp.value = String(steerDays);
    stDaysInp.disabled = !steerId;
    stDaysInp.title = `men.${mKey}.steer.days`;
    stDaysInp.onchange = (e) => {
      setManSteer(saveData, mKey, steerId, e.target.value, initialSaveData);
      notifyDataChanged();
    };
    const stDayUnit = document.createElement('span');
    stDayUnit.style.cssText = 'font-size:0.8em; color:var(--text-sub);';
    stDayUnit.textContent = _hypL('common.day_unit', '天');

    const st3Btn = document.createElement('button');
    st3Btn.type = 'button';
    st3Btn.className = 'small-btn secondary';
    st3Btn.textContent = '3' + _hypL('common.day_unit', '天');
    st3Btn.disabled = !steerId;
    st3Btn.onclick = () => {
      setManSteer(saveData, mKey, steerId, 3, initialSaveData);
      notifyDataChanged();
    };

    stCtrl.append(stSel, stDaysInp, stDayUnit, st3Btn);
    stRow.append(stLbl, stCtrl);

    ctrlBox.append(tpRow, stRow);
    card.appendChild(ctrlBox);

    // 3) 威脅把柄 (held: { about, kind, day })
    const heldBox = document.createElement('div');
    heldBox.className = `hypno-man-sec hypno-held-box ${hasHeld ? 'is-active' : ''}`;

    const heldHead = document.createElement('div');
    heldHead.className = 'hypno-sug-group-head';
    const hhLeft = document.createElement('div');
    hhLeft.className = 'ongoing-field-lbl-top';
    const hhSp = document.createElement('span');
    hhSp.textContent = _hypL('hypno.man.held_title', '🃏 威脅把柄（言聽計從）');
    hhSp.title = `men.${mKey}.pack.noncon.held`;
    const hhTag = document.createElement('span');
    hhTag.className = `mini-tag ${hasHeld ? 'warn' : ''}`;
    hhTag.textContent = hasHeld
      ? _hypL('hypno.man.held_on', '已掌握把柄')
      : _hypL('hypno.man.held_off', '未掌握');
    hhLeft.append(hhSp, hhTag);
    if (_hypnoShowRawKeys) hhLeft.appendChild(_hypKeyChip('held'));

    const heldBtn = document.createElement('button');
    heldBtn.type = 'button';
    heldBtn.className = `small-btn ${hasHeld ? 'danger-btn' : 'secondary'}`;
    heldBtn.textContent = hasHeld
      ? _hypL('hypno.man.held_btn_clear', '✕ 清除把柄')
      : _hypL('hypno.man.held_btn_add', '➕ 設定把柄');
    heldBtn.onclick = () => {
      if (hasHeld) {
        setManHeld(saveData, mKey, null, initialSaveData);
      } else {
        setManHeld(saveData, mKey, { about: allHeroes[0] || 'reimu', kind: 'cheat', day: Number(saveData?.day) || 1 }, initialSaveData);
      }
      notifyDataChanged();
    };
    heldHead.append(hhLeft, heldBtn);
    heldBox.appendChild(heldHead);

    if (hasHeld) {
      const heldForm = document.createElement('div');
      heldForm.className = 'hypno-held-form';

      const abWrap = document.createElement('label');
      abWrap.className = 'hypno-mini-field';
      const abSpan = document.createElement('span');
      abSpan.textContent = _hypL('hypno.man.held_about', '相關女角');
      const abSel = makeHeroSelect(
        held.about,
        '-',
        (val) => {
          setManHeld(saveData, mKey, { ...held, about: val }, initialSaveData);
          notifyDataChanged();
        },
        `men.${mKey}.pack.noncon.held.about`
      );
      abWrap.append(abSpan, abSel);

      const kdWrap = document.createElement('label');
      kdWrap.className = 'hypno-mini-field';
      const kdSpan = document.createElement('span');
      kdSpan.textContent = _hypL('hypno.man.held_kind', '事由類型');
      const kdInp = document.createElement('input');
      kdInp.type = 'text';
      kdInp.setAttribute('list', dlId);
      kdInp.className = 'w-sm';
      kdInp.value = held.kind;
      kdInp.title = `men.${mKey}.pack.noncon.held.kind`;
      kdInp.onchange = (e) => {
        setManHeld(saveData, mKey, { ...held, kind: e.target.value }, initialSaveData);
        notifyDataChanged();
      };
      kdWrap.append(kdSpan, kdInp);

      const dyWrap = document.createElement('label');
      dyWrap.className = 'hypno-mini-field';
      const dySpan = document.createElement('span');
      dySpan.textContent = _hypL('hypno.man.held_day', '發生日');
      const dyInp = document.createElement('input');
      dyInp.type = 'number';
      dyInp.min = '1';
      dyInp.max = '9999';
      dyInp.className = 'w-xs';
      dyInp.value = String(held.day);
      dyInp.title = `men.${mKey}.pack.noncon.held.day`;
      dyInp.onchange = (e) => {
        setManHeld(saveData, mKey, { ...held, day: e.target.value }, initialSaveData);
        notifyDataChanged();
      };
      dyWrap.append(dySpan, dyInp);

      heldForm.append(abWrap, kdWrap, dyWrap);
      heldBox.appendChild(heldForm);
    }
    card.appendChild(heldBox);

    // 4) 底層欄位折疊 (held_hands_off / held_steer / gave_up)
    const mAdvDet = document.createElement('details');
    mAdvDet.className = 'hypno-raw-details';
    if (_hypnoShowRawKeys || heldHandsOff || heldSteer || gaveUp.length > 0) mAdvDet.open = true;
    const mAdvSum = document.createElement('summary');
    mAdvSum.textContent = _hypL('hypno.man.raw_summary', '🔍 底層脅迫欄位（held_hands_off / held_steer / gave_up）');
    mAdvDet.appendChild(mAdvSum);

    const mAdvGrid = document.createElement('div');
    mAdvGrid.className = 'hypno-raw-grid';

    [
      { f: 'held_hands_off', val: heldHandsOff },
      { f: 'held_steer',     val: heldSteer }
    ].forEach(item => {
      const c = document.createElement('div');
      c.className = 'hypno-raw-cell';
      const sp = document.createElement('code');
      sp.className = 'ongoing-key-chip';
      sp.textContent = item.f;
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'w-sm';
      inp.placeholder = '-';
      inp.value = item.val;
      inp.title = `men.${mKey}.pack.noncon.${item.f}`;
      inp.onchange = (e) => {
        if (setManNonconAdvField(saveData, mKey, item.f, e.target.value, initialSaveData)) notifyDataChanged();
      };
      c.append(sp, inp);
      mAdvGrid.appendChild(c);
    });

    const guCell = document.createElement('div');
    guCell.className = 'ongoing-field-tip';
    guCell.style.gridColumn = '1 / -1';
    guCell.textContent = `gave_up[]: ${gaveUp.length > 0 ? gaveUp.join(', ') : _hypL('hypno.val.empty', '（無）')}`;
    mAdvGrid.appendChild(guCell);

    mAdvDet.appendChild(mAdvGrid);
    card.appendChild(mAdvDet);

    grid.appendChild(card);
  });

  wrap.appendChild(grid);
  return wrap;
}

// ============================================================================
// Tab 4-5「🌀 催眠系統」總入口
// ============================================================================

function renderHypnoTab(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  if (typeof window !== 'undefined') {
    if (window._pendingHypnoSubView) {
      const reqView = window._pendingHypnoSubView;
      window._pendingHypnoSubView = null;
      if (['device', 'heroines', 'men'].includes(reqView)) _hypnoSubView = reqView;
    }
    if (window._pendingHypnoHeroKey) {
      const reqHero = window._pendingHypnoHeroKey;
      window._pendingHypnoHeroKey = null;
      if (saveData.heroines?.[reqHero]) {
        _hypnoSubView = 'heroines';
        _hypnoHeroFilter = 'ALL';
        _hypnoSelectedHero = reqHero;
      }
    }
    if (window._pendingHypnoManKey) {
      const reqMan = window._pendingHypnoManKey;
      window._pendingHypnoManKey = null;
      if (saveData.men?.[reqMan]) {
        _hypnoSubView = 'men';
        _hypnoSelectedMan = reqMan;
      }
    }
  }

  const summary = (typeof getHypnoDeviceSummary === 'function')
    ? getHypnoDeviceSummary(saveData, initialSaveData)
    : null;
  const heroStates = (typeof listHeroineHypnoStates === 'function')
    ? listHeroineHypnoStates(saveData, initialSaveData)
    : [];
  const menStates = (typeof listMenHypnoStates === 'function')
    ? listMenHypnoStates(saveData, initialSaveData)
    : [];

  if (!summary) return;

  const wrap = document.createElement('div');
  wrap.className = 'preg-hub-wrap hypno-hub-wrap';

  // 頂部三子頁切換列 ＋ 原鍵名開關
  const topBar = document.createElement('div');
  topBar.className = 'chart-view-bar preg-view-bar hypno-top-bar';

  const navGroup = document.createElement('div');
  navGroup.className = 'pill-group';

  const viewDefs = [
    {
      id: 'device',
      label: _hypL('hypno.sub.device', '🔮 裝置與技能樹 (階 {s} · {spent}/{total}pt)', {
        s: summary.stage,
        spent: summary.spentPoints,
        total: summary.totalPoints
      })
    },
    {
      id: 'heroines',
      label: _hypL('hypno.sub.heroines', '🎀 女角催眠與暗示 ({act} 催眠 / {sug} 暗示)', {
        act: summary.activeHeroCount,
        sug: summary.suggestedHeroCount
      })
    },
    {
      id: 'men',
      label: _hypL('hypno.sub.men', '👤 房客催眠與威脅 ({n})', { n: menStates.length })
    }
  ];

  viewDefs.forEach(vd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${_hypnoSubView === vd.id ? 'selected' : ''}`;
    b.textContent = vd.label;
    b.onclick = () => {
      _hypnoSubView = vd.id;
      renderEditor();
    };
    navGroup.appendChild(b);
  });

  const rawPill = document.createElement('label');
  rawPill.className = `progress-toggle-pill ongoing-adv-toggle ${_hypnoShowRawKeys ? 'is-on' : ''}`;
  const rawChk = document.createElement('input');
  rawChk.type = 'checkbox';
  rawChk.checked = _hypnoShowRawKeys;
  rawChk.onchange = (e) => {
    _hypnoShowRawKeys = e.target.checked;
    renderEditor();
  };
  const rawTxt = document.createElement('span');
  rawTxt.textContent = _hypL('hypno.raw_toggle_lbl', '🏷️ 顯示原鍵名');
  rawPill.append(rawChk, rawTxt);

  topBar.append(navGroup, rawPill);
  wrap.appendChild(topBar);

  if (_hypnoSubView === 'device') {
    wrap.appendChild(_buildHypnoDeviceView(summary));
  } else if (_hypnoSubView === 'heroines') {
    wrap.appendChild(_buildHeroinesHypnoView(heroStates, summary));
  } else {
    wrap.appendChild(_buildMenHypnoView(menStates, summary));
  }

  area.appendChild(wrap);
}
