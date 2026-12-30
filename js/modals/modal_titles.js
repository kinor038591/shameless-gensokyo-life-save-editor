// === 共用彈窗：🏅 稱號與心得（技能樹）編輯器（v4.9.4：純 v0.14+/v0.51 脫鉤架構，含 15 項稱號、13 條常規 ＋ 4 項番外心得） ===

// 心得五大分類圖示（依圖示分離原則置於程式碼層，字典 kokoroe.cat.* 僅存純文字原名）
const KOKOROE_CAT_ICONS = {
  life: '💼',
  social: '💬',
  stealth: '👁️',
  hypno: '🌀',
  extra: '🎲'
};

// 13 條常規心得 ＋ 4 項番外心得（存於 kokoroe_levels[id]；字典鍵名對齊 kokoroe.<id>.eff ／ kokoroe.<id>.lv.<lv>）
const KOKOROE_SKILL_CATALOG = [
  // 生活 (暮らし / Daily life)
  {
    id: 'wage', cat: 'life',
    levels: [
      { lv: 1, val: '×1.1' },
      { lv: 2, val: '×1.2' },
      { lv: 3, val: '×1.3' }
    ]
  },
  {
    id: 'trust', cat: 'life',
    levels: [
      { lv: 1, val: '×1.2' },
      { lv: 2, val: '×1.4' }
    ]
  },
  {
    id: 'nitori_price', cat: 'life',
    levels: [
      { lv: 1, val: '×0.95' },
      { lv: 2, val: '×0.9' }
    ]
  },
  // 社交 (人づきあい / Socializing)
  {
    id: 'affection', cat: 'social',
    levels: [
      { lv: 1, val: '×1.1' },
      { lv: 2, val: '×1.2' },
      { lv: 3, val: '×1.3' }
    ]
  },
  {
    id: 'invite', cat: 'social',
    levels: [
      { lv: 1, val: '×1.1' },
      { lv: 2, val: '×1.2' }
    ]
  },
  {
    id: 'away_talk', cat: 'social',
    levels: [
      { lv: 1, val: '×1.1' },
      { lv: 2, val: '×1.2' }
    ]
  },
  {
    id: 'date_affection', cat: 'social',
    levels: [
      { lv: 1, val: '×1.2' },
      { lv: 2, val: '×1.3' },
      { lv: 3, val: '×1.4' }
    ]
  },
  {
    id: 'date_hint', cat: 'social',
    levels: [
      { lv: 1, val: '○' },
      { lv: 2, val: '○×' }
    ]
  },
  {
    id: 'mother_talk', cat: 'social',
    levels: [
      { lv: 1, val: '×1.2' },
      { lv: 2, val: '×1.4' }
    ]
  },
  // 潛行 (こっそり / Sneaking)
  {
    id: 'stealth', cat: 'stealth',
    levels: [
      { lv: 1, val: '-10%' },
      { lv: 2, val: '-20%' },
      { lv: 3, val: '-30%' }
    ]
  },
  {
    id: 'photo', cat: 'stealth',
    levels: [
      { lv: 1, val: '-10%' },
      { lv: 2, val: '-20%' }
    ]
  },
  {
    id: 'excuse', cat: 'stealth',
    levels: [
      { lv: 1, val: '-10%' },
      { lv: 2, val: '-20%' }
    ]
  },
  // 催眠 (催眠 / Hypnosis)
  {
    id: 'hypno_odd', cat: 'hypno',
    levels: [
      { lv: 1, val: '-20%' },
      { lv: 2, val: '-40%' }
    ]
  },
  // 番外 (Extra：原舊版 rules 規則覆寫移入心得；judge_success 與 judge_fail 互斥)
  {
    id: 'judge_success', cat: 'extra', excludes: ['judge_fail'],
    levels: [{ lv: 1, val: '✓' }]
  },
  {
    id: 'judge_fail', cat: 'extra', excludes: ['judge_success'],
    levels: [{ lv: 1, val: '✓' }]
  },
  {
    id: 'stamina_free', cat: 'extra',
    levels: [{ lv: 1, val: '✓' }]
  },
  {
    id: 'ap_free', cat: 'extra',
    levels: [{ lv: 1, val: '✓' }]
  }
];

// 一般稱號 (12 項：預設 landlord 自帶 1 點，其餘解鎖各 +1 點)
// 字典鍵名：titles.<id> ／ titles.<id>.cond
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

// 屋敷裝修稱號 (3 項：解鎖各 +1 點，與信用 A 裝修連動)
const TITLE_ESTATE_CATALOG = [
  { id: 'nouveau_landlord', upgradeId: 'gold_statue' },
  { id: 'famous_house',     upgradeId: 'signboard' },
  { id: 'elegant_landlord', upgradeId: 'koi_pond' }
];

const KNOWN_TITLE_ID_SET = new Set([
  ...TITLE_GENERAL_CATALOG.map(t => t.id),
  ...TITLE_ESTATE_CATALOG.map(t => t.id)
]);

const KNOWN_KOKOROE_ID_SET = new Set(KOKOROE_SKILL_CATALOG.map(s => s.id));

function openPcTitlesModal() {
  if (!saveData?.pc) return;
  openModal(L('modal.titles.title'), renderPcTitlesModal);
}

// 統一由語系字典讀取稱號名稱（缺鍵時退回 tId；直呼 L(`titles.${tId}`) 對齊 i18n Studio v2.5）
function getLocalizedTitleLabel(tId) {
  const loc = L(`titles.${tId}`);
  if (loc && loc !== `titles.${tId}`) return loc;
  return tId;
}

// B7A-BUG-11：讀取 titles.<id>.cond，若裝修稱號尚未補齊詞條時以 upgradeId 安全組裝提示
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
  return L(`kokoroe.${skill.id}.eff`);
}

// 統一由語系字典讀取心得等級名稱（缺鍵時退回 Lv N）
function getSkillLevelDisplayName(skill, st) {
  const loc = L(`kokoroe.${skill.id}.lv.${st.lv}`);
  return (loc && loc !== `kokoroe.${skill.id}.lv.${st.lv}`) ? loc : `Lv ${st.lv}`;
}

function renderPcTitlesModal(body, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  if (!saveData?.pc) return;
  const curTitlesOpen = Array.isArray(saveData.titles_open) ? saveData.titles_open : [];
  const curEquippedTitle = saveData.pc.title || 'landlord';
  const levelsObj = (saveData.kokoroe_levels && typeof saveData.kokoroe_levels === 'object')
    ? saveData.kokoroe_levels
    : {};

  const openSet = new Set(curTitlesOpen);
  const pts = getPcTitlePointsInfo(saveData);
  const isAchMode = Boolean(pts.isAchievementMode);
  const isOver = !isAchMode && pts.rem < 0;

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

  const setSkillLevel = (skillId, lv) => {
    if (!skillId) return;
    if (!saveData.kokoroe_levels || typeof saveData.kokoroe_levels !== 'object') {
      saveData.kokoroe_levels = {};
    }
    const n = Math.max(0, Number(lv) || 0);
    if (n === 0) {
      delete saveData.kokoroe_levels[skillId];
    } else {
      const skillSpec = KOKOROE_SKILL_CATALOG.find(s => s.id === skillId);
      if (Array.isArray(skillSpec?.excludes)) {
        skillSpec.excludes.forEach(exId => { delete saveData.kokoroe_levels[exId]; });
      }
      saveData.kokoroe_levels[skillId] = n;
    }
  };

  // --- 1. 頂部配戴稱號 ＋ 點數餘額 ＋ 快捷按鈕列 ---
  const topCard = document.createElement('div');
  topCard.className = 'card titles-top-card';

  const topRow = document.createElement('div');
  topRow.className = 'titles-top-row';

  // 左：當前配戴稱號下拉（純當前語系譯文顯示）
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

  // B7A-BUG-06：復原鈕 ↺ 一律置於下拉選單左側並補齊 type="button"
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

  // 右：點數餘額面板
  const ptsBar = document.createElement('div');
  ptsBar.className = 'titles-pts-bar';
  if (isAchMode) {
    const achLbl = L('modal.titles.pts_ach_summary', { ach: pts.achCount });
    const achText = (achLbl && achLbl !== 'modal.titles.pts_ach_summary') ? achLbl : `實績 ${pts.achCount} 項`;
    ptsBar.innerHTML = `
      <span class="mini-tag info" title="kokoroe_levels">${L('modal.titles.pts_spent', { spent: pts.spent })}</span>
      <span class="mini-tag" title="achievements">🏆 ${escapeHtml(achText)}</span>
    `;
  } else {
    const remCls = isOver ? 'is-over' : (pts.rem > 0 ? 'is-pos' : 'is-zero');
    ptsBar.innerHTML = `
      <span class="mini-tag" title="kokoroe_levels">${L('modal.titles.pts_total', { total: pts.total, open: pts.openCount })}</span>
      <span class="mini-tag info">${L('modal.titles.pts_spent', { spent: pts.spent })}</span>
      <span class="mini-tag titles-rem-badge ${remCls}">${isOver ? L('modal.titles.pts_over', { rem: pts.rem }) : L('modal.titles.pts_rem', { rem: pts.rem })}</span>
    `;
  }

  // 快捷操作鈕列（內嵌寬螢幕時併入頂部單列，窄螢幕與彈窗自動換行）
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
    if (!saveData.kokoroe_levels || typeof saveData.kokoroe_levels !== 'object') saveData.kokoroe_levels = {};
    KOKOROE_SKILL_CATALOG.forEach(sk => {
      if (sk.cat === 'extra') return; // 番外屬特殊規則覆寫（含互斥項與必定失敗），不隨全技能點滿自動開啟
      saveData.kokoroe_levels[sk.id] = sk.levels.length;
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
  revertBtn.onclick = () => {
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
    notifyDataChanged();
  };

  if (isAchMode) {
    actRow.append(maxAllBtn, resetLvBtn, revertBtn);
  } else {
    actRow.append(unlockAllBtn, maxAllBtn, resetLvBtn, revertBtn);
  }
  if (isEmbedded) {
    if (isAchMode) {
      topRow.append(actRow, ptsBar);
    } else {
      topRow.append(eqWrap, actRow, ptsBar);
    }
    topCard.appendChild(topRow);
  } else {
    if (isAchMode) {
      topRow.append(ptsBar);
    } else {
      topRow.append(eqWrap, ptsBar);
    }
    topCard.appendChild(topRow);
    topCard.appendChild(actRow);
  }

  // 點數來源說明條
  const noteKey = isAchMode ? 'modal.titles.v54_ach_note' : 'modal.titles.v14_decoupled_note';
  const noteText = L(noteKey);
  if (noteText && noteText !== noteKey) {
    const modeNote = document.createElement('div');
    modeNote.className = 'hint';
    modeNote.style.cssText = 'margin:10px 0 0 0;';
    modeNote.textContent = noteText;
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

  // --- 2. 主網格（左欄：生活 3 ＋ 社交 6；右欄：潛行 3 ＋ 催眠 1 ＋ 番外 4 ＋ 稱號解鎖 15 項） ---
  const mainGrid = document.createElement('div');
  mainGrid.className = isEmbedded ? 'titles-grid titles-grid-embedded' : 'titles-grid';

  const buildSkillRow = (skill) => {
    const curLv = Number(levelsObj[skill.id]) || 0;
    const effText = getSkillEffText(skill);

    const row = document.createElement('div');
    row.className = 'title-skill-row is-open';

    const head = document.createElement('div');
    head.className = 'title-skill-head';

    const leftMeta = document.createElement('div');
    leftMeta.className = 'title-skill-meta';

    const descSpan = document.createElement('span');
    descSpan.className = 'title-skill-desc';
    descSpan.style.color = 'var(--text-main)';
    descSpan.style.fontWeight = 'bold';
    descSpan.textContent = effText;
    descSpan.title = `kokoroe_levels.${skill.id}`;
    leftMeta.appendChild(descSpan);
    head.appendChild(leftMeta);

    const badgeWrap = document.createElement('div');
    badgeWrap.style.cssText = 'display:inline-flex; align-items:center; gap:5px; flex-shrink:0;';
    if (Array.isArray(skill.excludes) && skill.excludes.length > 0) {
      const mxTag = document.createElement('span');
      mxTag.className = 'mini-tag warn';
      const mxLoc = L('modal.titles.extra_mutex_tag');
      mxTag.textContent = (mxLoc && mxLoc !== 'modal.titles.extra_mutex_tag') ? mxLoc : '⇄ 互斥';
      badgeWrap.appendChild(mxTag);
    }
    const lvBadge = document.createElement('span');
    lvBadge.className = `mini-tag ${curLv > 0 ? 'info' : ''}`;
    lvBadge.textContent = `Lv ${curLv}/${skill.levels.length}`;
    badgeWrap.appendChild(lvBadge);
    head.appendChild(badgeWrap);
    row.appendChild(head);

    const stepBar = document.createElement('div');
    stepBar.className = 'title-steps-bar';

    const zeroBtn = document.createElement('span');
    zeroBtn.className = `title-step-node is-zero ${curLv === 0 ? 'selected' : ''}`;
    zeroBtn.textContent = L('modal.titles.lv_zero');
    zeroBtn.onclick = () => { setSkillLevel(skill.id, 0); notifyDataChanged(); };
    stepBar.appendChild(zeroBtn);

    skill.levels.forEach(st => {
      const node = document.createElement('span');
      const isReached = curLv >= st.lv;
      const isExact = curLv === st.lv;
      node.className = `title-step-node ${isReached ? 'reached' : ''} ${isExact ? 'selected' : ''}`;

      const dispName = getSkillLevelDisplayName(skill, st);
      node.innerHTML = `<strong>${escapeHtml(dispName)}</strong> <span class="title-step-val">${escapeHtml(st.val)}</span>`;

      const valNote = (st.val && st.val !== '✓') ? ` (${st.val})` : '';
      node.title = `Lv ${st.lv} ${dispName}：${effText}${valNote}｜kokoroe_levels.${skill.id}`;
      node.onclick = () => {
        setSkillLevel(skill.id, st.lv);
        notifyDataChanged();
      };
      stepBar.appendChild(node);
    });

    row.appendChild(stepBar);
    return row;
  };

  const buildCatCard = (catId, titleLabel, subHint = '') => {
    const card = document.createElement('div');
    card.className = 'card';
    const h3 = document.createElement('h3');
    const icon = KOKOROE_CAT_ICONS[catId] || '';
    const cleanLabel = String(titleLabel || '').trim();
    h3.textContent = (icon && !cleanLabel.startsWith(icon)) ? `${icon} ${cleanLabel}` : cleanLabel;
    card.appendChild(h3);
    if (subHint) {
      const hintDiv = document.createElement('div');
      hintDiv.className = 'hint';
      hintDiv.style.marginBottom = '8px';
      hintDiv.textContent = subHint;
      card.appendChild(hintDiv);
    }
    const list = document.createElement('div');
    list.className = 'title-skill-list';
    KOKOROE_SKILL_CATALOG.filter(s => s.cat === catId).forEach(s => list.appendChild(buildSkillRow(s)));
    card.appendChild(list);
    return card;
  };

  const lifeCard = buildCatCard('life', L('kokoroe.cat.life'));
  const socialCard = buildCatCard('social', L('kokoroe.cat.social'));
  const stealthCard = buildCatCard('stealth', L('kokoroe.cat.stealth'));
  const hypnoCard = buildCatCard('hypno', L('kokoroe.cat.hypno'));
  const extraCatLoc = L('kokoroe.cat.extra');
  const extraNoteLoc = L('modal.titles.extra_note');
  const extraCard = buildCatCard(
    'extra',
    (extraCatLoc && extraCatLoc !== 'kokoroe.cat.extra') ? extraCatLoc : '番外',
    (extraNoteLoc && extraNoteLoc !== 'modal.titles.extra_note')
      ? extraNoteLoc
      : '「必定成功」與「必定失敗」互斥，切換時會自動取消另一項。'
  );

  // 右欄下方：獨立「🏅 稱號解鎖（15 項：一般稱號 12 ＋ 屋敷裝修稱號 3）」
  const titlesCard = document.createElement('div');
  titlesCard.className = 'card';
  titlesCard.innerHTML = `<h3>${L('modal.titles.cat.titles_pool')}</h3>`;

  const genSub = document.createElement('div');
  genSub.style.cssText = 'font-size:0.78em; color:var(--text-sub); margin-bottom:7px;';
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
  estSub.style.cssText = 'font-size:0.78em; color:var(--text-sub); margin-bottom:7px; padding-top:10px; border-top:1px dashed #313244;';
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

  if (isEmbedded) {
    // 內嵌寬版 3 欄平衡排版（Save v54 成就制隱藏舊稱號卡，保持 3 欄高度平衡）
    const col1 = document.createElement('div');
    col1.className = 'titles-col';
    col1.append(lifeCard, stealthCard);

    const col2 = document.createElement('div');
    col2.className = 'titles-col';
    col2.append(socialCard, hypnoCard);

    const col3 = document.createElement('div');
    col3.className = 'titles-col';
    if (isAchMode) {
      col3.append(extraCard);
    } else {
      col3.append(titlesCard, extraCard);
    }

    mainGrid.append(col1, col2, col3);
  } else {
    // 彈窗 2 欄平衡排版
    const leftCol = document.createElement('div');
    leftCol.className = 'titles-col';
    const rightCol = document.createElement('div');
    rightCol.className = 'titles-col';
    if (isAchMode) {
      leftCol.append(lifeCard, socialCard);
      rightCol.append(stealthCard, hypnoCard, extraCard);
    } else {
      leftCol.append(lifeCard, socialCard, hypnoCard);
      rightCol.append(stealthCard, titlesCard, extraCard);
    }

    mainGrid.append(leftCol, rightCol);
  }
  body.appendChild(mainGrid);

  // --- 3. 存檔偵測到的未知稱號與未知心得（動態相容未來版本） ---
  const unknownTitleIds = curTitlesOpen.filter(id => id && !KNOWN_TITLE_ID_SET.has(id));
  const unknownSkillIds = Object.keys(levelsObj || {}).filter(id => id && !KNOWN_KOKOROE_ID_SET.has(id));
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
      lvLbl.style.cssText = 'font-size:0.78em; color:var(--text-sub);';
      lvLbl.textContent = L('modal.titles.unknown_lv');

      const lvInp = document.createElement('input');
      lvInp.type = 'number';
      lvInp.min = 0;
      lvInp.max = 10;
      lvInp.value = curLv;
      lvInp.classList.add('w-num-sm');
      lvInp.onchange = (e) => {
        setSkillLevel(uId, Number(e.target.value));
        notifyDataChanged();
      };

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('modal.titles.unknown_del');
      delBtn.onclick = () => {
        setSkillLevel(uId, 0);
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
