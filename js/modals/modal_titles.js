// === 共用彈窗與 Tab 7-3：🏆 房東成就與新版心得編輯器（ver 1.00–1.02 / Save v54：157 項成就 8 分類 ＋ Lv 1–20 ＋ 6 分類 42 項心得樹；向下相容 Save < 54 舊稱號制） ===

// 舊版一般稱號 (12 項：預設 landlord 自帶 1 點，其餘解鎖各 +1 點；僅 Save < 54 使用)
const TITLE_GENERAL_CATALOG = [
  { id: 'landlord', isDefault: true },
  { id: 'hard_worker' },
  { id: 'village_face' },
  { id: 'workshop_regular' },
  { id: 'good_landlord' },
  { id: 'traveler' },
  { id: 'sweets_regular' },
  { id: 'doting' },
  { id: 'sneak' },
  { id: 'photographer' },
  { id: 'ladies_man' },
  { id: 'hypnotist' }
];

// 舊版屋敷裝修稱號 (3 項：解鎖各 +1 點，與信用 A 裝修連動；僅 Save < 54 使用)
const TITLE_ESTATE_CATALOG = [
  { id: 'nouveau_landlord', upgradeId: 'gold_statue' },
  { id: 'famous_house',     upgradeId: 'signboard' },
  { id: 'elegant_landlord', upgradeId: 'koi_pond' }
];

const KNOWN_TITLE_ID_SET = new Set([
  ...TITLE_GENERAL_CATALOG.map(t => t.id),
  ...TITLE_ESTATE_CATALOG.map(t => t.id)
]);

// 介面檢視狀態（載入新存檔時透過 SESSION_RESET_HOOKS 重置，絕不寫入 saveData）
let _titlesActivePane = 'kokoroe'; // 'kokoroe' | 'achievements'
let _achActiveCat = 'all';
let _achStatusFilter = 'all'; // 'all' | 'unlocked' | 'locked'
let _achSearchQuery = '';
let _kokoActiveCat = 'all';
let _kokoStatusFilter = 'all'; // 'all' | 'learned' | 'unlearned' | 'not_max'
let _kokoSearchQuery = '';

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _titlesActivePane = 'kokoroe';
    _achActiveCat = 'all';
    _achStatusFilter = 'all';
    _achSearchQuery = '';
    _kokoActiveCat = 'all';
    _kokoStatusFilter = 'all';
    _kokoSearchQuery = '';
  });
}

function _tLoc(key, fb, params) {
  const res = L(key, params);
  return (res && res !== key) ? res : fb;
}

function openPcTitlesModal() {
  if (!saveData?.pc) return;
  const isLegacy = (typeof hasLegacyTitleSystem === 'function') ? hasLegacyTitleSystem(saveData) : false;
  const title = isLegacy
    ? L('modal.titles.title')
    : _tLoc('modal.titles.title_ach', '🏆 房東成就與心得編輯器');
  openModal(title, renderPcTitlesModal);
}

// 統一由語系字典讀取舊稱號名稱（缺鍵時退回 tId）
function getLocalizedTitleLabel(tId) {
  const loc = L(`titles.${tId}`);
  if (loc && loc !== `titles.${tId}`) return loc;
  return tId;
}

function getTitleTransTip(tId, upgradeId = '') {
  const disp = getLocalizedTitleLabel(tId);
  const parts = [`${disp} (${tId})`];
  const cond = L(`titles.${tId}.cond`);
  if (cond && cond !== `titles.${tId}.cond`) {
    parts.push(`${L('modal.titles.cond_prefix')}${cond}`);
  } else if (upgradeId) {
    const upLbl = L(`upgrade.${upgradeId}`);
    const upName = (upLbl && upLbl !== `upgrade.${upgradeId}`) ? upLbl : upgradeId;
    parts.push(`${L('modal.titles.cond_prefix')}${L('modal.titles.estate_bonus_tag')}（${upName}）`);
  }
  return parts.join('｜');
}

function getSkillEffText(skill) {
  const loc = L(`kokoroe.${skill.id}.eff`);
  return (loc && loc !== `kokoroe.${skill.id}.eff`) ? loc : skill.id;
}

function getSkillLevelDisplayName(skill, st) {
  const loc = L(`kokoroe.${skill.id}.lv.${st.lv}`);
  return (loc && loc !== `kokoroe.${skill.id}.lv.${st.lv}`) ? loc : `Lv ${st.lv}`;
}

function getLocalizedAchievementName(entry) {
  if (!entry) return '';
  if (entry.heroId && entry.kind) {
    const hName = (typeof getHeroineName === 'function') ? getHeroineName(entry.heroId, true) : entry.heroId;
    const key = entry.kind === 'lover' ? 'ach.hero.lover_fmt' : 'ach.hero.sex_fmt';
    return _tLoc(key, entry.kind === 'lover' ? `與${hName}成為戀人` : `與${hName}結合`, { name: hName });
  }
  const loc = L(`ach.${entry.id}`);
  return (loc && loc !== `ach.${entry.id}`) ? loc : entry.id;
}

function getLocalizedAchievementCond(entry) {
  if (!entry) return '';
  if (entry.heroId && entry.kind) {
    const hName = (typeof getHeroineName === 'function') ? getHeroineName(entry.heroId, true) : entry.heroId;
    const key = entry.kind === 'lover' ? 'ach.hero.lover_cond' : 'ach.hero.sex_cond';
    return _tLoc(key, entry.kind === 'lover' ? `與${hName}成為戀人` : `與${hName}兩情相悅地做愛`, { name: hName });
  }
  const loc = L(`ach.${entry.id}.cond`);
  return (loc && loc !== `ach.${entry.id}.cond`) ? loc : '';
}

function renderPcTitlesModal(body, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  if (!saveData?.pc) return;

  const catalog = (typeof KOKOROE_SKILL_CATALOG !== 'undefined' && Array.isArray(KOKOROE_SKILL_CATALOG))
    ? KOKOROE_SKILL_CATALOG
    : [];
  const catIcons = (typeof KOKOROE_CAT_ICONS !== 'undefined' && KOKOROE_CAT_ICONS)
    ? KOKOROE_CAT_ICONS
    : { life: '💼', social: '💬', stealth: '👁️', sex: '💕', hypno: '🌀', extra: '🎲' };
  const knownSkillSet = (typeof KNOWN_KOKOROE_ID_SET !== 'undefined' && KNOWN_KOKOROE_ID_SET)
    ? KNOWN_KOKOROE_ID_SET
    : new Set(catalog.map(s => s.id));
  const legacySkillSet = (typeof LEGACY_KOKOROE_ID_SET !== 'undefined' && LEGACY_KOKOROE_ID_SET)
    ? LEGACY_KOKOROE_ID_SET
    : knownSkillSet;

  const curTitlesOpen = Array.isArray(saveData.titles_open) ? saveData.titles_open : [];
  const curEquippedTitle = saveData.pc.title || 'landlord';
  const levelsObj = (saveData.kokoroe_levels && typeof saveData.kokoroe_levels === 'object' && !Array.isArray(saveData.kokoroe_levels))
    ? saveData.kokoroe_levels
    : {};
  const achObj = (saveData.achievements && typeof saveData.achievements === 'object' && !Array.isArray(saveData.achievements))
    ? saveData.achievements
    : {};

  const openSet = new Set(curTitlesOpen);
  const pts = (typeof getPcTitlePointsInfo === 'function')
    ? getPcTitlePointsInfo(saveData)
    : { total: 9, openCount: 0, spent: 0, rem: 9, isAchievementMode: true, achCount: 0, landlordLevel: 1, maxLandlordLevel: 20, nextLevelNeed: 5, achTotal: 157, achPct: 0 };
  const isAchMode = Boolean(pts.isAchievementMode);
  const isOver = pts.rem < 0;
  const activeCatalog = isAchMode ? catalog : catalog.filter(s => legacySkillSet.has(s.id));

  const setTitleUnlocked = (tId, unlock) => {
    if (tId === 'landlord') return;
    if (!Array.isArray(saveData.titles_open)) saveData.titles_open = [];
    if (unlock) {
      if (!saveData.titles_open.includes(tId)) saveData.titles_open.push(tId);
    } else {
      saveData.titles_open = saveData.titles_open.filter(x => x !== tId);
      if (saveData.pc.title === tId) saveData.pc.title = 'landlord';
    }
  };

  const applySkillLevel = (skillId, lv) => {
    if (typeof setKokoroeSkillLevel === 'function') {
      setKokoroeSkillLevel(saveData, skillId, lv);
      return;
    }
    if (!skillId) return;
    if (!saveData.kokoroe_levels || typeof saveData.kokoroe_levels !== 'object') saveData.kokoroe_levels = {};
    const n = Math.max(0, Number(lv) || 0);
    if (n === 0) delete saveData.kokoroe_levels[skillId];
    else saveData.kokoroe_levels[skillId] = n;
  };

  const applyAchUnlocked = (achId, unlocked) => {
    if (typeof setAchievementUnlocked === 'function') {
      setAchievementUnlocked(saveData, achId, unlocked);
      return;
    }
    if (!achId) return;
    if (!unlocked) {
      if (saveData.achievements && Object.prototype.hasOwnProperty.call(saveData.achievements, achId)) {
        delete saveData.achievements[achId];
      }
      return;
    }
    if (!saveData.achievements || typeof saveData.achievements !== 'object') saveData.achievements = {};
    if (!saveData.achievements[achId]) {
      saveData.achievements[achId] = { loop: Math.max(1, Number(saveData.flags?.loop) || 1), new: false, seq: Object.keys(saveData.achievements).length + 1 };
    }
  };

  const getSkillCost = (skillId, lv) => {
    if (typeof calcKokoroeSkillSpent === 'function') {
      return calcKokoroeSkillSpent(skillId, lv, !isAchMode);
    }
    return Math.max(0, Number(lv) || 0);
  };

  const revertTitlesAndKokoroe = () => {
    if (initialSaveData?.pc && Object.prototype.hasOwnProperty.call(initialSaveData.pc, 'title')) {
      saveData.pc.title = initialSaveData.pc.title;
    } else if (saveData.pc && Object.prototype.hasOwnProperty.call(saveData.pc, 'title')) {
      delete saveData.pc.title;
    }
    if (initialSaveData && Array.isArray(initialSaveData.titles_open)) {
      saveData.titles_open = structuredClone(initialSaveData.titles_open);
    } else if (Object.prototype.hasOwnProperty.call(saveData, 'titles_open')) {
      delete saveData.titles_open;
    }
    if (initialSaveData && Object.prototype.hasOwnProperty.call(initialSaveData, 'kokoroe_levels')) {
      saveData.kokoroe_levels = structuredClone(initialSaveData.kokoroe_levels);
    } else {
      saveData.kokoroe_levels = {};
    }
    if (isAchMode) {
      if (initialSaveData && Object.prototype.hasOwnProperty.call(initialSaveData, 'achievements')) {
        saveData.achievements = structuredClone(initialSaveData.achievements);
      } else if (Object.prototype.hasOwnProperty.call(saveData, 'achievements')) {
        saveData.achievements = {};
      }
    }
    notifyDataChanged();
  };

  // === 共用建構器：心得條目與分類卡 ===
  const buildSkillRow = (skill) => {
    const curLv = Number(levelsObj[skill.id]) || 0;
    const effText = getSkillEffText(skill);
    const curSpent = getSkillCost(skill.id, curLv);
    const maxSpent = getSkillCost(skill.id, skill.levels.length);

    const row = document.createElement('div');
    row.className = `title-skill-row ${curLv > 0 ? 'is-open' : ''}`;

    const head = document.createElement('div');
    head.className = 'title-skill-head';

    const leftMeta = document.createElement('div');
    leftMeta.className = 'title-skill-meta';

    const descSpan = document.createElement('span');
    descSpan.className = 'title-skill-desc';
    descSpan.style.color = 'var(--text-main)';
    descSpan.style.fontWeight = 'bold';
    descSpan.textContent = effText;
    descSpan.title = L('common.param_prefix', { param: `kokoroe_levels.${skill.id}` });
    leftMeta.appendChild(descSpan);
    head.appendChild(leftMeta);

    const badgeWrap = document.createElement('div');
    badgeWrap.style.cssText = 'display:inline-flex; align-items:center; gap:5px; flex-shrink:0;';
    if (Array.isArray(skill.excludes) && skill.excludes.length > 0) {
      const mxTag = document.createElement('span');
      mxTag.className = 'mini-tag warn';
      mxTag.textContent = _tLoc('modal.titles.extra_mutex_tag', '⇄ 二選一');
      badgeWrap.appendChild(mxTag);
    }
    const lvBadge = document.createElement('span');
    lvBadge.className = `mini-tag ${curLv > 0 ? 'info' : ''}`;
    lvBadge.textContent = isAchMode
      ? `Lv ${curLv}/${skill.levels.length} · ${curSpent}/${maxSpent}pt`
      : `Lv ${curLv}/${skill.levels.length}`;
    badgeWrap.appendChild(lvBadge);
    head.appendChild(badgeWrap);
    row.appendChild(head);

    const stepBar = document.createElement('div');
    stepBar.className = 'title-steps-bar';

    const zeroBtn = document.createElement('span');
    zeroBtn.className = `title-step-node is-zero ${curLv === 0 ? 'selected' : ''}`;
    zeroBtn.textContent = L('modal.titles.lv_zero');
    zeroBtn.title = `Lv 0 · kokoroe_levels.${skill.id}`;
    zeroBtn.onclick = () => { applySkillLevel(skill.id, 0); notifyDataChanged(); };
    stepBar.appendChild(zeroBtn);

    skill.levels.forEach(st => {
      const node = document.createElement('span');
      const isReached = curLv >= st.lv;
      const isExact = curLv === st.lv;
      node.className = `title-step-node ${isReached ? 'reached' : ''} ${isExact ? 'selected' : ''}`;

      const dispName = getSkillLevelDisplayName(skill, st);
      const valHtml = (st.val && st.val !== '✓')
        ? ` <span class="title-step-val">${escapeHtml(st.val)}</span>`
        : '';
      const costHtml = isAchMode
        ? ` <span class="title-step-cost">${Number(st.cost) || 1}pt</span>`
        : '';
      node.innerHTML = `<strong>${escapeHtml(dispName)}</strong>${valHtml}${costHtml}`;

      const valNote = (st.val && st.val !== '✓') ? ` (${st.val})` : '';
      const cumCost = getSkillCost(skill.id, st.lv);
      const costNote = isAchMode
        ? ` · ${Number(st.cost) || 1}pt (${_tLoc('modal.titles.cum_pt', '累計 {pt}pt', { pt: cumCost })})`
        : '';
      node.title = `Lv ${st.lv} ${dispName}：${effText}${valNote}${costNote}｜kokoroe_levels.${skill.id}`;
      node.onclick = () => {
        applySkillLevel(skill.id, st.lv);
        notifyDataChanged();
      };
      stepBar.appendChild(node);
    });

    row.appendChild(stepBar);
    return row;
  };

  const calcCatStats = (catId) => {
    const catSkills = activeCatalog.filter(s => s.cat === catId);
    let catSpent = 0;
    let catMax = 0;
    let learnedCnt = 0;
    const seenMutex = new Map();
    catSkills.forEach(sk => {
      const lv = Number(levelsObj[sk.id]) || 0;
      if (lv > 0) learnedCnt += 1;
      catSpent += getSkillCost(sk.id, lv);
      const skMax = getSkillCost(sk.id, sk.levels.length);
      if (sk.mutexGroup) {
        seenMutex.set(sk.mutexGroup, Math.max(seenMutex.get(sk.mutexGroup) || 0, skMax));
      } else {
        catMax += skMax;
      }
    });
    seenMutex.forEach(v => { catMax += v; });
    return { skills: catSkills, spent: catSpent, max: catMax, learned: learnedCnt, total: catSkills.length };
  };

  const applyCategoryBatchMax = (skills) => {
    if (!Array.isArray(skills) || skills.length === 0) return;
    if (!saveData.kokoroe_levels || typeof saveData.kokoroe_levels !== 'object') saveData.kokoroe_levels = {};
    const curLevels = saveData.kokoroe_levels;
    const handledMutex = new Set();

    skills.forEach(sk => {
      if (!sk.mutexGroup) {
        applySkillLevel(sk.id, sk.levels.length);
        return;
      }
      if (handledMutex.has(sk.mutexGroup)) return;
      handledMutex.add(sk.mutexGroup);

      const groupSkills = activeCatalog.filter(x => x.mutexGroup === sk.mutexGroup);
      const visibleIds = new Set(skills.map(x => x.id));
      const picked = groupSkills.find(x => (Number(curLevels[x.id]) || 0) > 0);
      if (picked) {
        if (visibleIds.has(picked.id)) applySkillLevel(picked.id, picked.levels.length);
        return;
      }
      // 兩側皆未學時：常規互斥預設取正向側（fertile / endure_up）；番外必定成功／失敗不強行代選
      if (sk.mutexGroup === 'preg_rate' && visibleIds.has('fertile')) {
        const fSk = groupSkills.find(x => x.id === 'fertile');
        if (fSk) applySkillLevel(fSk.id, fSk.levels.length);
      } else if (sk.mutexGroup === 'sex_stamina' && visibleIds.has('endure_up')) {
        const eSk = groupSkills.find(x => x.id === 'endure_up');
        if (eSk) applySkillLevel(eSk.id, eSk.levels.length);
      }
    });
    notifyDataChanged();
  };

  const buildCatCard = (catId, titleLabel, subHint = '', cardOpts = null) => {
    const stats = calcCatStats(catId);
    const skills = (cardOpts && Array.isArray(cardOpts.skillsOverride)) ? cardOpts.skillsOverride : stats.skills;
    const singleCatMode = Boolean(cardOpts && cardOpts.singleCatMode);
    const card = document.createElement('div');
    card.className = 'card';

    const h3 = document.createElement('h3');
    const titleSpan = document.createElement('span');
    const icon = catIcons[catId] || '';
    const cleanLabel = String(titleLabel || '').trim();
    titleSpan.textContent = (icon && !cleanLabel.startsWith(icon)) ? `${icon} ${cleanLabel}` : cleanLabel;
    h3.appendChild(titleSpan);

    const hRight = document.createElement('div');
    hRight.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';

    if (isAchMode) {
      const ptPill = document.createElement('span');
      ptPill.className = `mini-tag ${stats.spent > 0 ? 'info' : ''}`;
      ptPill.textContent = `${stats.spent} / ${stats.max}pt`;
      hRight.appendChild(ptPill);
    }

    if (skills.length > 0) {
      const btnMax = document.createElement('button');
      btnMax.type = 'button';
      btnMax.className = 'small-btn secondary';
      btnMax.textContent = _tLoc('modal.titles.koko_cat_max', '✓ 本類點滿');
      if (catId === 'sex' || catId === 'extra') {
        btnMax.title = _tLoc('modal.titles.koko_cat_max_mutex_tip', '一鍵點滿本分類項目（互斥組保留已選側，必定成功／必定失敗需手動選擇）');
      }
      btnMax.onclick = () => applyCategoryBatchMax(skills);

      const btnClear = document.createElement('button');
      btnClear.type = 'button';
      btnClear.className = 'small-btn secondary';
      btnClear.textContent = _tLoc('modal.titles.koko_cat_clear', '🧹 本類歸零');
      btnClear.onclick = () => {
        skills.forEach(sk => applySkillLevel(sk.id, 0));
        notifyDataChanged();
      };
      hRight.append(btnMax, btnClear);
    }

    h3.appendChild(hRight);
    card.appendChild(h3);

    if (subHint) {
      const hintDiv = document.createElement('div');
      hintDiv.className = 'hint';
      hintDiv.style.marginBottom = '8px';
      hintDiv.textContent = subHint;
      card.appendChild(hintDiv);
    }

    const list = document.createElement('div');
    list.className = singleCatMode ? 'title-skill-list is-single-cat-grid' : 'title-skill-list';
    skills.forEach(s => list.appendChild(buildSkillRow(s)));
    card.appendChild(list);
    return card;
  };

  // === 1. 頂部總覽卡（Save v54+ 房東等級與雙模式切換 ／ Save < 54 舊稱號配戴與點數） ===
  const topCard = document.createElement('div');
  topCard.className = 'card titles-top-card';

  if (isAchMode) {
    const lvInfo = (typeof getLandlordLevelInfo === 'function')
      ? getLandlordLevelInfo(pts.achCount)
      : { level: 1, maxLevel: 20, totalPoints: 9, nextNeed: 5, segFilled: 0, perLevel: 5, ptsPerLevel: 9, isMax: false, pct: 0, gameTotal: 157 };

    const dashRow = document.createElement('div');
    dashRow.className = 'titles-top-row';

    // 左：房東等級 Lv 1–20 ＋ 5 格進度條 ＋ 成就進度
    const lvBox = document.createElement('div');
    lvBox.className = 'ach-lv-box';

    const lvHead = document.createElement('div');
    lvHead.className = 'ach-lv-head';

    const lvBadge = document.createElement('span');
    lvBadge.className = 'ach-lv-badge';
    lvBadge.textContent = _tLoc('modal.titles.landlord_lv', '🏆 房東等級 Lv {lv} / {maxLv}', { lv: lvInfo.level, maxLv: lvInfo.maxLevel });
    lvBadge.title = L('common.param_prefix', { param: 'achievements' });

    const achSummary = document.createElement('span');
    achSummary.className = 'mini-tag';
    achSummary.textContent = _tLoc('modal.titles.ach_progress_tag', '成就 {cur} / {total} ({pct}%)', {
      cur: pts.achCount,
      total: lvInfo.gameTotal,
      pct: lvInfo.pct
    });
    achSummary.title = L('common.param_prefix', { param: 'achievements' });

    const segs = document.createElement('div');
    segs.className = 'ach-lv-segs';
    for (let i = 0; i < lvInfo.perLevel; i++) {
      const seg = document.createElement('span');
      seg.className = `ach-lv-seg ${i < lvInfo.segFilled ? 'filled' : ''}`;
      segs.appendChild(seg);
    }

    const nextSpan = document.createElement('span');
    nextSpan.className = 'ach-lv-next';
    nextSpan.textContent = lvInfo.isMax
      ? _tLoc('modal.titles.landlord_max', '已達最高等級（180pt）')
      : _tLoc('modal.titles.landlord_next', '再達成 {need} 項升至 Lv {nextLv}（+{pts}pt）', {
          need: lvInfo.nextNeed,
          nextLv: lvInfo.level + 1,
          pts: lvInfo.ptsPerLevel
        });

    lvHead.append(lvBadge, segs, achSummary, nextSpan);
    lvBox.appendChild(lvHead);

    // 右：心得點數總覽（總點數 / 已配置 / 剩餘）
    const ptsBar = document.createElement('div');
    ptsBar.className = 'titles-pts-bar';
    const remCls = isOver ? 'is-over' : (pts.rem > 0 ? 'is-pos' : 'is-zero');

    const totalTag = document.createElement('span');
    totalTag.className = 'mini-tag';
    totalTag.title = 'achievements ➔ kokoroe_levels';
    totalTag.textContent = _tLoc('modal.titles.pts_total_ach', '可用總點：{total} 點（Lv {lv}）', {
      total: pts.total,
      lv: lvInfo.level
    });

    const spentTag = document.createElement('span');
    spentTag.className = 'mini-tag info';
    spentTag.title = 'kokoroe_levels';
    spentTag.textContent = L('modal.titles.pts_spent', { spent: pts.spent });

    const remTag = document.createElement('span');
    remTag.className = `mini-tag titles-rem-badge ${remCls}`;
    remTag.textContent = isOver
      ? L('modal.titles.pts_over', { rem: pts.rem })
      : L('modal.titles.pts_rem', { rem: pts.rem });

    ptsBar.append(totalTag, spentTag, remTag);
    dashRow.append(lvBox, ptsBar);
    topCard.appendChild(dashRow);

    // 分頁切換列（📖 心得技能樹 42 項 ｜ 🏆 成就解鎖管理）
    const paneRow = document.createElement('div');
    paneRow.className = 'titles-pane-row';

    const paneTabs = document.createElement('div');
    paneTabs.className = 'titles-pane-tabs';

    const btnPaneKoko = document.createElement('button');
    btnPaneKoko.type = 'button';
    btnPaneKoko.className = `titles-pane-btn ${_titlesActivePane === 'kokoroe' ? 'active' : ''}`;
    btnPaneKoko.textContent = _tLoc('modal.titles.pane_kokoroe', '📖 心得技能樹（42 項）');
    btnPaneKoko.onclick = () => {
      if (_titlesActivePane !== 'kokoroe') {
        _titlesActivePane = 'kokoroe';
        body.innerHTML = '';
        renderPcTitlesModal(body, opts);
      }
    };

    const btnPaneAch = document.createElement('button');
    btnPaneAch.type = 'button';
    btnPaneAch.className = `titles-pane-btn ${_titlesActivePane === 'achievements' ? 'active' : ''}`;
    btnPaneAch.textContent = _tLoc('modal.titles.pane_achievements', '🏆 成就解鎖管理（{cur} / {total}）', {
      cur: pts.achCount,
      total: lvInfo.gameTotal
    });
    btnPaneAch.onclick = () => {
      if (_titlesActivePane !== 'achievements') {
        _titlesActivePane = 'achievements';
        body.innerHTML = '';
        renderPcTitlesModal(body, opts);
      }
    };

    paneTabs.append(btnPaneKoko, btnPaneAch);
    paneRow.appendChild(paneTabs);

    // 依當前子模式顯示對應快捷操作列
    const actRow = document.createElement('div');
    actRow.className = 'titles-quick-bar is-inline';

    if (_titlesActivePane === 'kokoroe') {
      const maxAllBtn = document.createElement('button');
      maxAllBtn.type = 'button';
      maxAllBtn.className = 'small-btn purple-btn';
      maxAllBtn.textContent = L('modal.titles.btn_max_all');
      maxAllBtn.title = _tLoc('modal.titles.max_all_tip_v54', '一鍵點滿全部常規心得（合計 129pt；互斥組會優先保留已選側，未選時預設選多子多福與憐惜；番外 4 項維持手動）');
      maxAllBtn.onclick = () => {
        if (!saveData.kokoroe_levels || typeof saveData.kokoroe_levels !== 'object') saveData.kokoroe_levels = {};
        const curLevels = saveData.kokoroe_levels;
        const chooseSterile = (Number(curLevels.sterile) || 0) > 0 && !(Number(curLevels.fertile) > 0);
        const chooseEndureDown = (Number(curLevels.endure_down) || 0) > 0 && !(Number(curLevels.endure_up) > 0);
        activeCatalog.forEach(sk => {
          if (sk.cat === 'extra') return;
          if (sk.id === 'fertile' && chooseSterile) return;
          if (sk.id === 'sterile' && !chooseSterile) return;
          if (sk.id === 'endure_up' && chooseEndureDown) return;
          if (sk.id === 'endure_down' && !chooseEndureDown) return;
          applySkillLevel(sk.id, sk.levels.length);
        });
        notifyDataChanged();
      };

      const resetLvBtn = document.createElement('button');
      resetLvBtn.type = 'button';
      resetLvBtn.className = 'small-btn secondary';
      resetLvBtn.textContent = L('modal.titles.btn_reset_lv');
      resetLvBtn.onclick = () => {
        saveData.kokoroe_levels = {};
        notifyDataChanged();
      };

      const revertBtn = document.createElement('button');
      revertBtn.type = 'button';
      revertBtn.className = 'small-btn secondary';
      revertBtn.textContent = L('modal.titles.btn_revert');
      revertBtn.onclick = revertTitlesAndKokoroe;

      actRow.append(maxAllBtn, resetLvBtn, revertBtn);
    } else {
      const unlockAllAchBtn = document.createElement('button');
      unlockAllAchBtn.type = 'button';
      unlockAllAchBtn.className = 'small-btn info-btn';
      const allKnown = (typeof getAllKnownAchievementEntries === 'function')
        ? getAllKnownAchievementEntries(saveData)
        : [];
      unlockAllAchBtn.textContent = _tLoc('modal.titles.btn_unlock_all_ach', '⭐ 解鎖全部已收錄（{n} 項）', { n: allKnown.length });
      unlockAllAchBtn.onclick = () => {
        allKnown.forEach(entry => applyAchUnlocked(entry.id, true));
        notifyDataChanged();
      };

      const clearAllAchBtn = document.createElement('button');
      clearAllAchBtn.type = 'button';
      clearAllAchBtn.className = 'small-btn secondary';
      clearAllAchBtn.textContent = _tLoc('modal.titles.btn_clear_ach', '🧹 清空成就');
      clearAllAchBtn.onclick = () => {
        saveData.achievements = {};
        notifyDataChanged();
      };

      const revertBtn = document.createElement('button');
      revertBtn.type = 'button';
      revertBtn.className = 'small-btn secondary';
      revertBtn.textContent = L('modal.titles.btn_revert');
      revertBtn.onclick = revertTitlesAndKokoroe;

      actRow.append(unlockAllAchBtn, clearAllAchBtn, revertBtn);
    }
    paneRow.appendChild(actRow);
    topCard.appendChild(paneRow);

    const noteText = _tLoc(
      'modal.titles.v54_ach_note',
      '每達成 5 項成就提升 1 級房東等級（每級 +9 點，Lv 20 滿級共 180 點）。勾選成就僅調整本存檔解鎖狀態，不會偽造統計紀錄。'
    );
    const modeNote = document.createElement('div');
    modeNote.className = 'hint';
    modeNote.style.cssText = 'margin:10px 0 0 0;';
    modeNote.textContent = noteText;
    topCard.appendChild(modeNote);
  } else {
    // --- Save < 54 舊版稱號相容頂部列 ---
    const topRow = document.createElement('div');
    topRow.className = 'titles-top-row';

    const eqWrap = document.createElement('div');
    eqWrap.className = 'titles-equip-wrap';
    const eqLbl = document.createElement('label');
    eqLbl.textContent = L('modal.titles.equipped_lbl');
    eqLbl.title = L('common.param_prefix', { param: 'pc.title' });

    const eqCtrl = document.createElement('div');
    eqCtrl.className = 'ctrl-wrap';
    const eqSel = document.createElement('select');
    eqSel.classList.add('w-sel-lg');

    const availTitleIds = ['landlord', ...curTitlesOpen.filter(id => id && id !== 'landlord')];
    if (curEquippedTitle && !availTitleIds.includes(curEquippedTitle)) {
      availTitleIds.push(curEquippedTitle);
    }
    availTitleIds.forEach(tId => {
      const o = document.createElement('option');
      o.value = tId;
      const locName = L(`titles.${tId}`);
      const hasLoc = Boolean(locName && locName !== `titles.${tId}`);
      o.textContent = hasLoc ? locName : L('common.raw_val', { val: tId });
      if (curEquippedTitle === tId) o.selected = true;
      eqSel.appendChild(o);
    });
    eqSel.onchange = (e) => {
      saveData.pc.title = e.target.value;
      notifyDataChanged();
    };

    const initTitle = getInitialByPath(['pc', 'title']);
    if (initTitle !== undefined && curEquippedTitle !== initTitle) {
      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = 'revert-btn';
      revBtn.title = L('common.revert_to', { val: initTitle });
      revBtn.textContent = '↺';
      revBtn.onclick = () => { saveData.pc.title = initTitle; notifyDataChanged(); };
      eqCtrl.appendChild(revBtn);
    }
    eqCtrl.appendChild(eqSel);
    eqWrap.append(eqLbl, eqCtrl);

    const ptsBar = document.createElement('div');
    ptsBar.className = 'titles-pts-bar';
    const remCls = isOver ? 'is-over' : (pts.rem > 0 ? 'is-pos' : 'is-zero');
    ptsBar.innerHTML = `
      <span class="mini-tag" title="kokoroe_levels">${L('modal.titles.pts_total', { total: pts.total, open: pts.openCount })}</span>
      <span class="mini-tag info">${L('modal.titles.pts_spent', { spent: pts.spent })}</span>
      <span class="mini-tag titles-rem-badge ${remCls}">${isOver ? L('modal.titles.pts_over', { rem: pts.rem }) : L('modal.titles.pts_rem', { rem: pts.rem })}</span>
    `;

    const actRow = document.createElement('div');
    actRow.className = isEmbedded ? 'titles-quick-bar is-inline' : 'titles-quick-bar';

    const unlockAllBtn = document.createElement('button');
    unlockAllBtn.type = 'button';
    unlockAllBtn.className = 'small-btn info-btn';
    unlockAllBtn.textContent = L('modal.titles.btn_unlock_all');
    unlockAllBtn.onclick = () => {
      TITLE_GENERAL_CATALOG.forEach(t => { if (!t.isDefault) setTitleUnlocked(t.id, true); });
      TITLE_ESTATE_CATALOG.forEach(t => setTitleUnlocked(t.id, true));
      notifyDataChanged();
    };

    const maxAllBtn = document.createElement('button');
    maxAllBtn.type = 'button';
    maxAllBtn.className = 'small-btn purple-btn';
    maxAllBtn.textContent = L('modal.titles.btn_max_all');
    maxAllBtn.title = L('modal.titles.max_all_tip');
    maxAllBtn.onclick = () => {
      activeCatalog.forEach(sk => {
        if (sk.cat === 'extra') return;
        applySkillLevel(sk.id, sk.levels.length);
      });
      notifyDataChanged();
    };

    const resetLvBtn = document.createElement('button');
    resetLvBtn.type = 'button';
    resetLvBtn.className = 'small-btn secondary';
    resetLvBtn.textContent = L('modal.titles.btn_reset_lv');
    resetLvBtn.onclick = () => {
      saveData.kokoroe_levels = {};
      notifyDataChanged();
    };

    const revertBtn = document.createElement('button');
    revertBtn.type = 'button';
    revertBtn.className = 'small-btn secondary';
    revertBtn.textContent = L('modal.titles.btn_revert');
    revertBtn.onclick = revertTitlesAndKokoroe;

    actRow.append(unlockAllBtn, maxAllBtn, resetLvBtn, revertBtn);
    if (isEmbedded) {
      topRow.append(eqWrap, actRow, ptsBar);
      topCard.appendChild(topRow);
    } else {
      topRow.append(eqWrap, ptsBar);
      topCard.appendChild(topRow);
      topCard.appendChild(actRow);
    }

    const modeNote = document.createElement('div');
    modeNote.className = 'hint';
    modeNote.style.cssText = 'margin:10px 0 0 0;';
    modeNote.textContent = L('modal.titles.v14_decoupled_note');
    topCard.appendChild(modeNote);
  }

  if (isOver) {
    const overNote = document.createElement('div');
    overNote.className = 'hint';
    overNote.style.cssText = 'border-left:3px solid #fab387; color:#fab387; margin:10px 0 0 0;';
    overNote.textContent = L('modal.titles.over_warn');
    topCard.appendChild(overNote);
  }
  body.appendChild(topCard);

  // === 2A. 新版成就管理檢視（僅 Save v54+ 且切至 achievements 分頁） ===
  if (isAchMode && _titlesActivePane === 'achievements') {
    const cats = (typeof ACHIEVEMENT_CATEGORIES !== 'undefined' && Array.isArray(ACHIEVEMENT_CATEGORIES))
      ? ACHIEVEMENT_CATEGORIES
      : [];
    const fixedEntries = (typeof ACHIEVEMENT_CATALOG !== 'undefined' && Array.isArray(ACHIEVEMENT_CATALOG))
      ? ACHIEVEMENT_CATALOG
      : [];
    const heroEntries = (typeof getHeroineAchievementIds === 'function')
      ? getHeroineAchievementIds(saveData)
      : [];
    const allKnownEntries = [...fixedEntries, ...heroEntries];
    const knownAchSet = new Set(allKnownEntries.map(e => e.id));
    const unknownAchIds = Object.keys(achObj).filter(id => id && !knownAchSet.has(id)).sort();

    // 若原本切在 unknown 但目前無未知成就，自動退回 all
    if (_achActiveCat === 'unknown' && unknownAchIds.length === 0) {
      _achActiveCat = 'all';
    }

    // 篩選與搜尋卡片（搜尋框與清單容器徹底分離，避免 IME 組字中斷）
    const filterCard = document.createElement('div');
    filterCard.className = 'card ach-filter-card';

    const toolRow = document.createElement('div');
    toolRow.className = 'ach-toolbar';

    const searchWrap = document.createElement('div');
    searchWrap.className = 'ach-search-wrap';
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'ach-search-input';
    searchInput.value = _achSearchQuery;
    searchInput.placeholder = _tLoc('modal.titles.ach_search_ph', '🔍 搜尋成就名稱、條件或鍵名...');

    const clrSearchBtn = document.createElement('button');
    clrSearchBtn.type = 'button';
    clrSearchBtn.className = 'small-btn secondary';
    clrSearchBtn.textContent = '✕';
    clrSearchBtn.title = L('common.clear');
    clrSearchBtn.style.display = _achSearchQuery ? '' : 'none';
    searchWrap.append(searchInput, clrSearchBtn);

    const statusGrp = document.createElement('div');
    statusGrp.className = 'pill-group';
    const statusSpecs = [
      { id: 'all',      lbl: _tLoc('modal.titles.ach_filter_all', '全部') },
      { id: 'unlocked', lbl: _tLoc('modal.titles.ach_filter_unlocked', '✅ 已解鎖') },
      { id: 'locked',   lbl: _tLoc('modal.titles.ach_filter_locked', '🔒 未解鎖') }
    ];

    const listHost = document.createElement('div');
    listHost.className = 'ach-list-host';

    const getFilteredKnownEntries = () => {
      const q = String(_achSearchQuery || '').trim().toLowerCase();
      return allKnownEntries.filter(entry => {
        if (_achActiveCat !== 'all' && entry.cat !== _achActiveCat) return false;
        const unlocked = Object.prototype.hasOwnProperty.call(achObj, entry.id);
        if (_achStatusFilter === 'unlocked' && !unlocked) return false;
        if (_achStatusFilter === 'locked' && unlocked) return false;
        if (q) {
          const name = getLocalizedAchievementName(entry).toLowerCase();
          const cond = getLocalizedAchievementCond(entry).toLowerCase();
          const idLow = entry.id.toLowerCase();
          if (!name.includes(q) && !cond.includes(q) && !idLow.includes(q)) return false;
        }
        return true;
      });
    };

    const getFilteredUnknownIds = () => {
      if (_achActiveCat !== 'all' && _achActiveCat !== 'unknown') return [];
      if (_achStatusFilter === 'locked') return [];
      const q = String(_achSearchQuery || '').trim().toLowerCase();
      if (!q) return unknownAchIds;
      return unknownAchIds.filter(id => id.toLowerCase().includes(q));
    };

    const renderAchListOnly = () => {
      listHost.innerHTML = '';
      const filteredKnown = getFilteredKnownEntries();
      const filteredUnknown = getFilteredUnknownIds();

      const catsToRender = (_achActiveCat === 'all')
        ? cats
        : cats.filter(c => c.id === _achActiveCat);

      const qLow = String(_achSearchQuery || '').trim().toLowerCase();
      const unmappedTitleBase = _tLoc('modal.titles.ach_unmapped_title', '隱藏成就（尚未收錄鍵名）');
      const unmappedBadgeTxt = _tLoc('modal.titles.ach_unmapped_badge', '未知鍵名');
      const unmappedDescTxt = _tLoc(
        'modal.titles.ach_unmapped_desc',
        '編輯器目前尚未收錄此項目的存檔鍵名資料，暫無法直接勾選；若存檔中已解鎖，會原樣顯示於下方「未收錄／MOD 成就」區並安全保留。'
      );
      const unmappedSearchHaystack = `${unmappedTitleBase} ${unmappedBadgeTxt} ${unmappedDescTxt} ??? hidden unknown 隱藏 隐藏 未知 隠し 숨김`.toLowerCase();
      const unmappedMatchesFilter = (_achStatusFilter !== 'unlocked') && (!qLow || unmappedSearchHaystack.includes(qLow));

      const catMissingMap = new Map();
      let totalPlaceholders = 0;
      catsToRender.forEach(catSpec => {
        const allCatCount = allKnownEntries.filter(e => e.cat === catSpec.id).length;
        const missN = (catSpec.id !== 'heroine' && unmappedMatchesFilter)
          ? Math.max(0, (Number(catSpec.gameTotal) || 0) - allCatCount)
          : 0;
        catMissingMap.set(catSpec.id, missN);
        totalPlaceholders += missN;
      });

      if (filteredKnown.length === 0 && filteredUnknown.length === 0 && totalPlaceholders === 0) {
        const emptyCard = document.createElement('div');
        emptyCard.className = 'card';
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'hint';
        emptyDiv.textContent = _tLoc('modal.titles.ach_empty', '找不到符合篩選條件的成就項目。');
        emptyCard.appendChild(emptyDiv);
        listHost.appendChild(emptyCard);
        return;
      }

      catsToRender.forEach(catSpec => {
        const catItems = filteredKnown.filter(e => e.cat === catSpec.id);
        const placeholderCount = catMissingMap.get(catSpec.id) || 0;
        if (catItems.length === 0 && placeholderCount === 0) return;

        const allCatEntries = allKnownEntries.filter(e => e.cat === catSpec.id);
        const catUnlocked = allCatEntries.filter(e => Object.prototype.hasOwnProperty.call(achObj, e.id)).length;

        const card = document.createElement('div');
        card.className = 'card ach-cat-card';

        const h3 = document.createElement('h3');
        const hLeft = document.createElement('span');
        const catName = _tLoc(`ach.cat.${catSpec.id}`, catSpec.id);
        hLeft.textContent = `${catSpec.icon} ${catName}`;

        const hRight = document.createElement('div');
        hRight.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';

        const cntTag = document.createElement('span');
        cntTag.className = `mini-tag ${catUnlocked > 0 ? 'info' : ''}`;
        cntTag.textContent = `${catUnlocked} / ${catSpec.gameTotal}`;

        const btnCatUnlock = document.createElement('button');
        btnCatUnlock.type = 'button';
        btnCatUnlock.className = 'small-btn secondary';
        btnCatUnlock.textContent = _tLoc('modal.titles.ach_cat_unlock', '✓ 本類全解鎖');
        btnCatUnlock.disabled = catItems.length === 0;
        btnCatUnlock.onclick = () => {
          catItems.forEach(e => applyAchUnlocked(e.id, true));
          notifyDataChanged();
        };

        const btnCatLock = document.createElement('button');
        btnCatLock.type = 'button';
        btnCatLock.className = 'small-btn secondary';
        btnCatLock.textContent = _tLoc('modal.titles.ach_cat_lock', '🔒 本類全取消');
        btnCatLock.disabled = catItems.length === 0;
        btnCatLock.onclick = () => {
          catItems.forEach(e => applyAchUnlocked(e.id, false));
          notifyDataChanged();
        };

        hRight.append(cntTag, btnCatUnlock, btnCatLock);
        h3.append(hLeft, hRight);
        card.appendChild(h3);

        if (catSpec.id === 'heroine') {
          // 女主角專屬雙開關格卡片（對齊實機 UI：每女角 戀人 ＋ 結合）
          const hGrid = document.createElement('div');
          hGrid.className = isEmbedded ? 'ach-hero-grid is-wide' : 'ach-hero-grid';
          const byHero = new Map();
          catItems.forEach(e => {
            if (!byHero.has(e.heroId)) byHero.set(e.heroId, {});
            byHero.get(e.heroId)[e.kind] = e;
          });
          byHero.forEach((pair, hId) => {
            const hCard = document.createElement('div');
            hCard.className = 'ach-hero-card';

            const nameEl = document.createElement('div');
            nameEl.className = `ach-hero-name hc-${hId}`;
            nameEl.textContent = (typeof getHeroineName === 'function') ? getHeroineName(hId, true) : hId;
            hCard.appendChild(nameEl);

            const btns = document.createElement('div');
            btns.className = 'ach-hero-btns';

            ['lover', 'sex'].forEach(kind => {
              const entry = pair[kind];
              if (!entry) return;
              const rec = achObj[entry.id];
              const isOpen = Boolean(rec);
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = `ach-hero-btn ${isOpen ? 'is-unlocked' : ''}`;
              const shortLbl = kind === 'lover'
                ? _tLoc('ach.hero.short_lover', '成為戀人')
                : _tLoc('ach.hero.short_sex', '結合');
              btn.textContent = `${isOpen ? '✓' : '🔒'} ${shortLbl}`;
              const loopStr = isOpen && rec.loop ? ` · ${_tLoc('modal.titles.ach_loop_tag', '第 {n} 周目', { n: rec.loop })}` : '';
              btn.title = `${getLocalizedAchievementName(entry)} (${getLocalizedAchievementCond(entry)})${loopStr}｜achievements.${entry.id}`;
              btn.onclick = () => {
                applyAchUnlocked(entry.id, !isOpen);
                notifyDataChanged();
              };
              btns.appendChild(btn);
            });
            hCard.appendChild(btns);
            hGrid.appendChild(hCard);
          });
          card.appendChild(hGrid);
        } else {
          // 一般成就卡片網格
          const grid = document.createElement('div');
          grid.className = isEmbedded ? 'ach-grid is-wide' : 'ach-grid';
          catItems.forEach(entry => {
            const rec = achObj[entry.id];
            const isOpen = Boolean(rec);
            const itemBtn = document.createElement('button');
            itemBtn.type = 'button';
            itemBtn.className = `ach-card ${isOpen ? 'is-unlocked' : ''}`;

            const dispName = getLocalizedAchievementName(entry);
            const condTxt = getLocalizedAchievementCond(entry);
            let tipParts = [`${dispName} (achievements.${entry.id})`];
            if (condTxt) tipParts.push(condTxt);
            if (entry.edgeMoney) {
              tipParts.push(_tLoc(
                'modal.titles.ach_money_edge_tip',
                '提示：遊戲內金錢成就須由低於門檻賺錢跨越才觸發；於此直接勾選即可生效。'
              ));
            }
            if (isOpen && rec.seq) tipParts.push(`seq #${rec.seq}`);
            itemBtn.title = tipParts.join('｜');

            const leftIcon = document.createElement('span');
            leftIcon.className = `ach-card-ico ${isOpen ? 'is-unlocked' : ''}`;
            leftIcon.textContent = isOpen ? '✓' : '🔒';

            const mid = document.createElement('div');
            mid.className = 'ach-card-body';

            const topLine = document.createElement('div');
            topLine.className = 'ach-card-title';
            const titleTxt = document.createElement('span');
            titleTxt.textContent = dispName;
            topLine.appendChild(titleTxt);

            if (entry.hidden) {
              const hidTag = document.createElement('span');
              hidTag.className = 'mini-tag warn';
              hidTag.textContent = _tLoc('modal.titles.ach_hidden_tag', '隱藏');
              topLine.appendChild(hidTag);
            }
            mid.appendChild(topLine);

            if (condTxt) {
              const subLine = document.createElement('div');
              subLine.className = 'ach-card-cond';
              subLine.textContent = condTxt;
              mid.appendChild(subLine);
            }

            itemBtn.append(leftIcon, mid);

            if (isOpen) {
              const rightMeta = document.createElement('span');
              rightMeta.className = 'ach-card-loop';
              rightMeta.textContent = _tLoc('modal.titles.ach_loop_tag', '第 {n} 周目', { n: Number(rec.loop) || 1 });
              itemBtn.appendChild(rightMeta);
            }

            itemBtn.onclick = () => {
              applyAchUnlocked(entry.id, !isOpen);
              notifyDataChanged();
            };
            grid.appendChild(itemBtn);
          });

          // 尚未收錄精確鍵名的隱藏成就佔位卡片（唯讀，明確提示尚未有相關存檔鍵名資料）
          for (let pIdx = 0; pIdx < placeholderCount; pIdx++) {
            const phCard = document.createElement('div');
            phCard.className = 'ach-card is-unmapped';
            phCard.setAttribute('aria-disabled', 'true');
            phCard.title = unmappedDescTxt;

            const ico = document.createElement('span');
            ico.className = 'ach-card-ico is-unmapped';
            ico.textContent = '❓';

            const mid = document.createElement('div');
            mid.className = 'ach-card-body';

            const topLine = document.createElement('div');
            topLine.className = 'ach-card-title';
            const titleTxt = document.createElement('span');
            titleTxt.textContent = placeholderCount > 1
              ? `${unmappedTitleBase} #${pIdx + 1}`
              : unmappedTitleBase;
            const badge = document.createElement('span');
            badge.className = 'mini-tag warn';
            badge.textContent = unmappedBadgeTxt;
            topLine.append(titleTxt, badge);

            const subLine = document.createElement('div');
            subLine.className = 'ach-card-cond';
            subLine.textContent = unmappedDescTxt;

            mid.append(topLine, subLine);
            phCard.append(ico, mid);
            grid.appendChild(phCard);
          }

          card.appendChild(grid);
        }

        listHost.appendChild(card);
      });

      // 未收錄／隱藏／MOD 成就區塊（安全檢視與保留）
      if (filteredUnknown.length > 0) {
        const unkCard = document.createElement('div');
        unkCard.className = 'card ach-cat-card';
        const h3 = document.createElement('h3');
        h3.textContent = _tLoc('modal.titles.ach_unknown_title', '📦 未收錄／隱藏／MOD 成就（{n} 項）', { n: filteredUnknown.length });
        unkCard.appendChild(h3);

        const uHint = document.createElement('div');
        uHint.className = 'hint';
        uHint.style.marginBottom = '10px';
        uHint.textContent = _tLoc('modal.titles.ach_unknown_hint', '這些鍵名存在於本存檔中但尚未納入預設目錄（可能為隱藏成就、催眠／強迫成就或 MOD 自訂成就），將正常計入房東等級並原樣保留。');
        unkCard.appendChild(uHint);

        const uGrid = document.createElement('div');
        uGrid.className = isEmbedded ? 'ach-grid is-wide' : 'ach-grid';
        filteredUnknown.forEach(uId => {
          const rec = achObj[uId] || {};
          const uRow = document.createElement('div');
          uRow.className = 'ach-card is-unlocked is-unknown-row';
          uRow.title = `achievements.${uId}`;

          const ico = document.createElement('span');
          ico.className = 'ach-card-ico is-unlocked';
          ico.textContent = '✓';

          const mid = document.createElement('div');
          mid.className = 'ach-card-body';
          const codeEl = document.createElement('code');
          codeEl.style.color = '#f9e2af';
          codeEl.textContent = uId;
          const subEl = document.createElement('div');
          subEl.className = 'ach-card-cond';
          subEl.textContent = `${_tLoc('modal.titles.ach_loop_tag', '第 {n} 周目', { n: Number(rec.loop) || 1 })}${rec.seq ? ` · #${rec.seq}` : ''}`;
          mid.append(codeEl, subEl);

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'danger-btn';
          delBtn.textContent = L('modal.titles.unknown_del');
          delBtn.onclick = () => {
            applyAchUnlocked(uId, false);
            notifyDataChanged();
          };
          uRow.append(ico, mid, delBtn);
          uGrid.appendChild(uRow);
        });
        unkCard.appendChild(uGrid);
        listHost.appendChild(unkCard);
      }
    };

    const statusBtns = [];
    statusSpecs.forEach(st => {
      const sp = document.createElement('span');
      sp.className = `pill ${_achStatusFilter === st.id ? 'selected' : ''}`;
      sp.textContent = st.lbl;
      sp.onclick = () => {
        _achStatusFilter = st.id;
        statusBtns.forEach(({ el, id }) => el.classList.toggle('selected', id === _achStatusFilter));
        renderAchListOnly();
      };
      statusBtns.push({ el: sp, id: st.id });
      statusGrp.appendChild(sp);
    });

    searchInput.addEventListener('input', (e) => {
      _achSearchQuery = e.target.value;
      clrSearchBtn.style.display = _achSearchQuery ? '' : 'none';
      renderAchListOnly();
    });
    clrSearchBtn.onclick = () => {
      _achSearchQuery = '';
      searchInput.value = '';
      clrSearchBtn.style.display = 'none';
      renderAchListOnly();
      searchInput.focus();
    };

    toolRow.append(searchWrap, statusGrp);
    filterCard.appendChild(toolRow);

    // 8 大分類切換膠囊列
    const catBar = document.createElement('div');
    catBar.className = 'ach-cat-bar';
    const catBtnRefs = [];

    const addCatPill = (id, label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ach-cat-pill ${_achActiveCat === id ? 'active' : ''}`;
      btn.textContent = label;
      btn.onclick = () => {
        _achActiveCat = id;
        catBtnRefs.forEach(r => r.el.classList.toggle('active', r.id === _achActiveCat));
        renderAchListOnly();
      };
      catBtnRefs.push({ el: btn, id });
      catBar.appendChild(btn);
    };

    addCatPill('all', `${_tLoc('modal.titles.ach_filter_all', '全部')} (${pts.achCount}/${(typeof ACHIEVEMENT_GAME_TOTAL === 'number' ? ACHIEVEMENT_GAME_TOTAL : 157)})`);
    cats.forEach(c => {
      const cUnlocked = allKnownEntries.filter(e => e.cat === c.id && Object.prototype.hasOwnProperty.call(achObj, e.id)).length;
      const cName = _tLoc(`ach.cat.${c.id}`, c.id);
      addCatPill(c.id, `${c.icon} ${cName} (${cUnlocked}/${c.gameTotal})`);
    });
    if (unknownAchIds.length > 0) {
      addCatPill('unknown', `📦 ${_tLoc('modal.titles.ach_cat_unknown', '未收錄／MOD')} (${unknownAchIds.length})`);
    }
    filterCard.appendChild(catBar);

    body.appendChild(filterCard);
    body.appendChild(listHost);
    renderAchListOnly();
    return;
  }

  // === 2B. 心得技能樹主區（支援關鍵字搜尋、狀態篩選與分類切換；搜尋框與清單容器分離以保 IME 安全） ===
  const kokoCatOrder = isAchMode
    ? ((typeof KOKOROE_CAT_ORDER !== 'undefined' && Array.isArray(KOKOROE_CAT_ORDER))
        ? KOKOROE_CAT_ORDER
        : ['life', 'social', 'stealth', 'sex', 'hypno', 'extra'])
    : ['life', 'social', 'stealth', 'hypno', 'extra'];

  if (_kokoActiveCat !== 'all' && !kokoCatOrder.includes(_kokoActiveCat)) {
    _kokoActiveCat = 'all';
  }

  const kokoCatMeta = {
    life:    { label: L('kokoroe.cat.life'), subHint: '' },
    social:  { label: L('kokoroe.cat.social'), subHint: '' },
    stealth: { label: L('kokoroe.cat.stealth'), subHint: '' },
    sex:     { label: _tLoc('kokoroe.cat.sex', '色色的事'), subHint: _tLoc('modal.titles.sex_mutex_note', '「多子多福 ⇄ 空包彈」與「憐惜 ⇄ 步步緊逼」為二選一互斥組，切換時自動取消另一側。') },
    hypno:   { label: L('kokoroe.cat.hypno'), subHint: '' },
    extra:   { label: _tLoc('kokoroe.cat.extra', '番外'), subHint: _tLoc('modal.titles.extra_note', '「必定成功」與「必定失敗」互斥，切換時會自動取消另一項。') }
  };

  // 篩選與分類切換工具卡
  const kokoFilterCard = document.createElement('div');
  kokoFilterCard.className = 'card ach-filter-card';

  const kokoToolRow = document.createElement('div');
  kokoToolRow.className = 'ach-toolbar';

  const kokoSearchWrap = document.createElement('div');
  kokoSearchWrap.className = 'ach-search-wrap';
  const kokoSearchInput = document.createElement('input');
  kokoSearchInput.type = 'text';
  kokoSearchInput.className = 'ach-search-input';
  kokoSearchInput.value = _kokoSearchQuery;
  kokoSearchInput.placeholder = _tLoc('modal.titles.koko_search_ph', '🔍 搜尋心得名稱、效果說明、倍率或鍵名...');

  const clrKokoBtn = document.createElement('button');
  clrKokoBtn.type = 'button';
  clrKokoBtn.className = 'small-btn secondary';
  clrKokoBtn.textContent = '✕';
  clrKokoBtn.title = L('common.clear');
  clrKokoBtn.style.display = _kokoSearchQuery ? '' : 'none';
  kokoSearchWrap.append(kokoSearchInput, clrKokoBtn);

  const kokoStatusGrp = document.createElement('div');
  kokoStatusGrp.className = 'pill-group';
  const kokoStatusSpecs = [
    { id: 'all',       lbl: _tLoc('modal.titles.koko_filter_all', '全部') },
    { id: 'learned',   lbl: _tLoc('modal.titles.koko_filter_learned', '✅ 已學習') },
    { id: 'unlearned', lbl: _tLoc('modal.titles.koko_filter_unlearned', '🔒 未學習') },
    { id: 'not_max',   lbl: _tLoc('modal.titles.koko_filter_not_max', '⬆️ 未滿級') }
  ];

  const kokoListHost = document.createElement('div');
  kokoListHost.className = 'koko-list-host';

  // Save < 54 舊稱號解鎖卡建構器
  const buildLegacyTitlesCard = () => {
    const titlesCard = document.createElement('div');
    titlesCard.className = 'card';
    titlesCard.innerHTML = `<h3>${L('modal.titles.cat.titles_pool')}</h3>`;

    const genSub = document.createElement('div');
    genSub.style.cssText = 'font-size:max(12.5px, 0.82rem); color:var(--text-sub); margin-bottom:7px;';
    genSub.textContent = L('modal.titles.sub_general_titles');
    titlesCard.appendChild(genSub);

    const genWrap = document.createElement('div');
    genWrap.style.cssText = 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;';
    TITLE_GENERAL_CATALOG.forEach(item => {
      const isUnlocked = Boolean(item.isDefault) || openSet.has(item.id);
      const dispLabel = getLocalizedTitleLabel(item.id);
      const tBtn = document.createElement('button');
      tBtn.type = 'button';
      tBtn.className = `title-unlock-pill ${isUnlocked ? 'active' : ''}`;
      tBtn.disabled = Boolean(item.isDefault);
      tBtn.textContent = item.isDefault
        ? `🏠 ${dispLabel} · ${L('modal.titles.tag_default')}`
        : `${isUnlocked ? '✓' : '🔒'} ${dispLabel}`;
      tBtn.title = getTitleTransTip(item.id);
      if (!item.isDefault) {
        tBtn.onclick = () => {
          setTitleUnlocked(item.id, !isUnlocked);
          notifyDataChanged();
        };
      }
      genWrap.appendChild(tBtn);
    });
    titlesCard.appendChild(genWrap);

    const estSub = document.createElement('div');
    estSub.style.cssText = 'font-size:max(12.5px, 0.82rem); color:var(--text-sub); margin-bottom:7px; padding-top:10px; border-top:1px dashed #313244;';
    estSub.textContent = L('modal.titles.sub_estate_titles');
    titlesCard.appendChild(estSub);

    const ownedUpSet = new Set(saveData.estate?.upgrades || []);
    const estList = document.createElement('div');
    estList.className = 'title-estate-list';

    TITLE_ESTATE_CATALOG.forEach(item => {
      const isUnlocked = openSet.has(item.id);
      const hasUp = ownedUpSet.has(item.upgradeId);
      const upLabel = L(`upgrade.${item.upgradeId}`);
      const dispLabel = getLocalizedTitleLabel(item.id);
      const row = document.createElement('div');
      row.className = `title-estate-row ${isUnlocked ? 'is-open' : ''}`;

      const tBtn = document.createElement('button');
      tBtn.type = 'button';
      tBtn.className = `title-unlock-pill ${isUnlocked ? 'active' : ''}`;
      tBtn.textContent = `${isUnlocked ? '✓' : '🔒'} ${dispLabel}`;
      tBtn.title = getTitleTransTip(item.id, item.upgradeId);
      tBtn.onclick = () => {
        setTitleUnlocked(item.id, !isUnlocked);
        notifyDataChanged();
      };

      const meta = document.createElement('div');
      meta.className = 'title-estate-meta';
      meta.innerHTML = `
        <span class="mini-tag info">${L('modal.titles.estate_bonus_tag')}</span>
        <span class="mini-tag ${hasUp ? '' : 'warn'}" style="${hasUp ? 'color:#a6e3a1; border-color:#a6e3a166;' : ''}">
          ${upLabel} · ${hasUp ? L('modal.titles.estate_owned') : L('modal.titles.estate_not_owned')}
        </span>
      `;
      row.append(tBtn, meta);
      estList.appendChild(row);
    });
    titlesCard.appendChild(estList);
    return titlesCard;
  };

  const matchesKokoFilter = (sk) => {
    const curLv = Number(levelsObj[sk.id]) || 0;
    if (_kokoStatusFilter === 'learned' && curLv <= 0) return false;
    if (_kokoStatusFilter === 'unlearned' && curLv > 0) return false;
    if (_kokoStatusFilter === 'not_max' && curLv >= sk.levels.length) return false;
    const q = String(_kokoSearchQuery || '').trim().toLowerCase();
    if (q) {
      const eff = getSkillEffText(sk).toLowerCase();
      if (eff.includes(q) || sk.id.toLowerCase().includes(q)) return true;
      const hitLv = sk.levels.some(st => {
        const lvName = getSkillLevelDisplayName(sk, st).toLowerCase();
        const lvVal = String(st.val || '').toLowerCase();
        return lvName.includes(q) || lvVal.includes(q);
      });
      if (!hitLv) return false;
    }
    return true;
  };

  const renderKokoListOnly = () => {
    kokoListHost.innerHTML = '';

    // 單一分類聚焦模式：滿寬兩欄網格呈現
    if (_kokoActiveCat !== 'all') {
      const meta = kokoCatMeta[_kokoActiveCat] || { label: _kokoActiveCat, subHint: '' };
      const matched = activeCatalog.filter(s => s.cat === _kokoActiveCat && matchesKokoFilter(s));
      if (matched.length === 0) {
        const emptyCard = document.createElement('div');
        emptyCard.className = 'card';
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'hint';
        emptyDiv.textContent = _tLoc('modal.titles.koko_empty', '找不到符合篩選條件的心得項目。');
        emptyCard.appendChild(emptyDiv);
        kokoListHost.appendChild(emptyCard);
        return;
      }
      kokoListHost.appendChild(buildCatCard(_kokoActiveCat, meta.label, meta.subHint, {
        skillsOverride: matched,
        singleCatMode: true
      }));
      return;
    }

    // 全分類總覽模式：有命中項目的分類才顯示
    const matchedByCat = {};
    let totalMatched = 0;
    const nonEmptyCats = [];
    kokoCatOrder.forEach(cid => {
      const arr = activeCatalog.filter(s => s.cat === cid && matchesKokoFilter(s));
      matchedByCat[cid] = arr;
      totalMatched += arr.length;
      if (arr.length > 0) nonEmptyCats.push(cid);
    });

    const isFiltered = Boolean(String(_kokoSearchQuery || '').trim()) || _kokoStatusFilter !== 'all';
    if (totalMatched === 0 && (isAchMode || isFiltered)) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'card';
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'hint';
      emptyDiv.textContent = _tLoc('modal.titles.koko_empty', '找不到符合篩選條件的心得項目。');
      emptyCard.appendChild(emptyDiv);
      kokoListHost.appendChild(emptyCard);
      return;
    }

    // 若篩選後只剩 1 個分類有結果（且在成就模式或正在篩選），直接以滿寬兩欄顯示更易瀏覽
    if (nonEmptyCats.length === 1 && (isAchMode || isFiltered)) {
      const onlyCid = nonEmptyCats[0];
      const meta = kokoCatMeta[onlyCid] || { label: onlyCid, subHint: '' };
      kokoListHost.appendChild(buildCatCard(onlyCid, meta.label, meta.subHint, {
        skillsOverride: matchedByCat[onlyCid],
        singleCatMode: true
      }));
      return;
    }

    const mkCardIfAny = (cid) => {
      const arr = matchedByCat[cid] || [];
      if (arr.length === 0) return null;
      const meta = kokoCatMeta[cid] || { label: cid, subHint: '' };
      return buildCatCard(cid, meta.label, meta.subHint, { skillsOverride: arr });
    };

    const mainGrid = document.createElement('div');
    mainGrid.className = isEmbedded ? 'titles-grid titles-grid-embedded' : 'titles-grid';

    const appendColIfAny = (cards) => {
      const valid = cards.filter(Boolean);
      if (valid.length === 0) return;
      const col = document.createElement('div');
      col.className = 'titles-col';
      valid.forEach(c => col.appendChild(c));
      mainGrid.appendChild(col);
    };

    if (isAchMode) {
      if (isEmbedded) {
        appendColIfAny([mkCardIfAny('life'), mkCardIfAny('stealth')]);
        appendColIfAny([mkCardIfAny('social'), mkCardIfAny('hypno')]);
        appendColIfAny([mkCardIfAny('sex'), mkCardIfAny('extra')]);
      } else {
        appendColIfAny([mkCardIfAny('life'), mkCardIfAny('social')]);
        appendColIfAny([mkCardIfAny('stealth'), mkCardIfAny('sex'), mkCardIfAny('hypno'), mkCardIfAny('extra')]);
      }
    } else {
      const legacyCard = !isFiltered ? buildLegacyTitlesCard() : null;
      if (isEmbedded) {
        appendColIfAny([mkCardIfAny('life'), mkCardIfAny('stealth')]);
        appendColIfAny([mkCardIfAny('social'), mkCardIfAny('hypno')]);
        appendColIfAny([legacyCard, mkCardIfAny('extra')]);
      } else {
        appendColIfAny([mkCardIfAny('life'), mkCardIfAny('social'), mkCardIfAny('hypno')]);
        appendColIfAny([mkCardIfAny('stealth'), legacyCard, mkCardIfAny('extra')]);
      }
    }

    kokoListHost.appendChild(mainGrid);
  };

  const kokoStatusBtns = [];
  kokoStatusSpecs.forEach(st => {
    const sp = document.createElement('span');
    sp.className = `pill ${_kokoStatusFilter === st.id ? 'selected' : ''}`;
    sp.textContent = st.lbl;
    sp.onclick = () => {
      _kokoStatusFilter = st.id;
      kokoStatusBtns.forEach(({ el, id }) => el.classList.toggle('selected', id === _kokoStatusFilter));
      renderKokoListOnly();
    };
    kokoStatusBtns.push({ el: sp, id: st.id });
    kokoStatusGrp.appendChild(sp);
  });

  kokoSearchInput.addEventListener('input', (e) => {
    _kokoSearchQuery = e.target.value;
    clrKokoBtn.style.display = _kokoSearchQuery ? '' : 'none';
    renderKokoListOnly();
  });
  clrKokoBtn.onclick = () => {
    _kokoSearchQuery = '';
    kokoSearchInput.value = '';
    clrKokoBtn.style.display = 'none';
    renderKokoListOnly();
    kokoSearchInput.focus();
  };

  kokoToolRow.append(kokoSearchWrap, kokoStatusGrp);
  kokoFilterCard.appendChild(kokoToolRow);

  const kokoCatBar = document.createElement('div');
  kokoCatBar.className = 'ach-cat-bar';
  const kokoCatBtnRefs = [];

  const addKokoCatPill = (id, label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ach-cat-pill ${_kokoActiveCat === id ? 'active' : ''}`;
    btn.textContent = label;
    btn.onclick = () => {
      _kokoActiveCat = id;
      kokoCatBtnRefs.forEach(r => r.el.classList.toggle('active', r.id === _kokoActiveCat));
      renderKokoListOnly();
    };
    kokoCatBtnRefs.push({ el: btn, id });
    kokoCatBar.appendChild(btn);
  };

  addKokoCatPill('all', `${_tLoc('modal.titles.koko_filter_all', '全部')} (${activeCatalog.length})`);
  kokoCatOrder.forEach(cid => {
    const st = calcCatStats(cid);
    const icon = catIcons[cid] || '';
    const meta = kokoCatMeta[cid] || { label: cid };
    const cleanName = String(meta.label || cid).replace(icon, '').trim();
    const metric = isAchMode ? `${st.spent}/${st.max}pt` : `${st.learned}/${st.total}`;
    addKokoCatPill(cid, `${icon} ${cleanName} (${metric})`);
  });
  kokoFilterCard.appendChild(kokoCatBar);

  body.appendChild(kokoFilterCard);
  body.appendChild(kokoListHost);
  renderKokoListOnly();

  // === 3. 存檔偵測到的未知舊稱號與未知心得（動態相容未來版本與 MOD） ===
  const activeKnownSet = isAchMode ? knownSkillSet : legacySkillSet;
  const unknownTitleIds = isAchMode ? [] : curTitlesOpen.filter(id => id && !KNOWN_TITLE_ID_SET.has(id));
  const unknownSkillIds = Object.keys(levelsObj || {}).filter(id => id && !activeKnownSet.has(id));
  const totalUnknown = unknownTitleIds.length + unknownSkillIds.length;

  if (totalUnknown > 0) {
    const unkCard = document.createElement('div');
    unkCard.className = 'card';
    unkCard.style.marginTop = '12px';
    unkCard.innerHTML = `<h3>${L('modal.titles.cat.unknown', { n: totalUnknown })}</h3><div class="hint">${L('modal.titles.unknown_hint')}</div>`;

    const uList = document.createElement('div');
    uList.className = 'title-estate-list';

    unknownTitleIds.forEach(uId => {
      const row = document.createElement('div');
      row.className = 'title-estate-row is-open';

      const left = document.createElement('div');
      left.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';
      const kindTag = document.createElement('span');
      kindTag.className = 'mini-tag info';
      kindTag.textContent = L('modal.titles.unknown_kind_title');
      const tBtn = document.createElement('button');
      tBtn.type = 'button';
      tBtn.className = 'title-unlock-pill active';
      tBtn.textContent = `✓ ${uId}`;
      tBtn.onclick = () => { setTitleUnlocked(uId, false); notifyDataChanged(); };
      left.append(kindTag, tBtn);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('modal.titles.unknown_del');
      delBtn.onclick = () => { setTitleUnlocked(uId, false); notifyDataChanged(); };

      row.append(left, delBtn);
      uList.appendChild(row);
    });

    unknownSkillIds.forEach(uId => {
      const curLv = Number(levelsObj[uId]) || 0;
      const row = document.createElement('div');
      row.className = 'title-estate-row is-open';

      const left = document.createElement('div');
      left.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';
      const kindTag = document.createElement('span');
      kindTag.className = 'mini-tag warn';
      kindTag.textContent = L('modal.titles.unknown_kind_skill');
      const idSpan = document.createElement('code');
      idSpan.style.color = '#f9e2af';
      idSpan.textContent = uId;
      left.append(kindTag, idSpan);

      const ctrls = document.createElement('div');
      ctrls.style.cssText = 'display:flex; align-items:center; gap:6px;';
      const lvLbl = document.createElement('span');
      lvLbl.style.cssText = 'font-size:0.85rem; color:var(--text-sub);';
      lvLbl.textContent = L('modal.titles.unknown_lv');

      const lvInp = document.createElement('input');
      lvInp.type = 'number';
      lvInp.min = 0;
      lvInp.max = 10;
      lvInp.value = curLv;
      lvInp.classList.add('w-num-sm');
      lvInp.onchange = (e) => {
        applySkillLevel(uId, Number(e.target.value));
        notifyDataChanged();
      };

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('modal.titles.unknown_del');
      delBtn.onclick = () => {
        applySkillLevel(uId, 0);
        notifyDataChanged();
      };

      ctrls.append(lvLbl, lvInp, delBtn);
      row.append(left, ctrls);
      uList.appendChild(row);
    });

    unkCard.appendChild(uList);
    body.appendChild(unkCard);
  }
}
