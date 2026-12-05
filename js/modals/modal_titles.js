// === 共用彈窗：🏅 稱號與心得（技能樹）編輯器（v4.6：支援 v0.14 稱號／心得脫鉤與 kokoroe_levels，向下相容 v0.13） ===

// 13 條心得技能線（v0.14 存於 kokoroe_levels[id]；v0.13 舊檔自動對應 title_levels[legacyId]）
const KOKOROE_SKILL_CATALOG = [
  // 生活 (暮らし / Daily life)
  {
    id: 'wage', legacyId: 'hard_worker', cat: 'life',
    effKey: 'modal.titles.item.hard_worker.eff', lvKeyPrefix: 'hard_worker',
    levels: [
      { lv: 1, jp: '勤勉', val: '×1.1' },
      { lv: 2, jp: '働き者', val: '×1.2' },
      { lv: 3, jp: '超労働者', val: '×1.3' }
    ]
  },
  {
    id: 'trust', legacyId: 'village_face', cat: 'life',
    effKey: 'modal.titles.item.village_face.eff', lvKeyPrefix: 'village_face',
    levels: [
      { lv: 1, jp: '顔なじみ', val: '×1.2' },
      { lv: 2, jp: '顔役', val: '×1.4' }
    ]
  },
  {
    id: 'nitori_price', legacyId: 'workshop_regular', cat: 'life',
    effKey: 'modal.titles.item.workshop_regular.eff', lvKeyPrefix: 'workshop_regular',
    levels: [
      { lv: 1, jp: '常連客', val: '×0.95' },
      { lv: 2, jp: '値切り上手', val: '×0.9' }
    ]
  },
  // 社交 (人づきあい / Socializing)
  {
    id: 'affection', legacyId: 'landlord', cat: 'social',
    effKey: 'modal.titles.item.landlord.eff', lvKeyPrefix: 'landlord',
    levels: [
      { lv: 1, jp: '人当たり', val: '×1.1' },
      { lv: 2, jp: '人好き', val: '×1.2' },
      { lv: 3, jp: '人たらし', val: '×1.3' }
    ]
  },
  {
    id: 'invite', legacyId: 'good_landlord', cat: 'social',
    effKey: 'modal.titles.item.good_landlord.eff', lvKeyPrefix: 'good_landlord',
    levels: [
      { lv: 1, jp: '口上手', val: '×1.1' },
      { lv: 2, jp: '頼れる家主', val: '×1.2' }
    ]
  },
  {
    id: 'away_talk', legacyId: 'traveler', cat: 'social',
    effKey: 'modal.titles.item.traveler.eff', lvKeyPrefix: 'traveler',
    levels: [
      { lv: 1, jp: '旅慣れ', val: '×1.1' },
      { lv: 2, jp: '風来坊', val: '×1.2' }
    ]
  },
  {
    id: 'date_affection', legacyId: 'sweets_regular', cat: 'social',
    effKey: 'modal.titles.item.sweets_regular.eff', lvKeyPrefix: 'sweets_regular',
    levels: [
      { lv: 1, jp: '連れ歩き', val: '×1.2' },
      { lv: 2, jp: '名所通', val: '×1.3' },
      { lv: 3, jp: '逢瀬の達人', val: '×1.4' }
    ]
  },
  {
    id: 'date_hint', legacyId: null, cat: 'social',
    effKey: 'modal.titles.item.date_hint.eff', lvKeyPrefix: 'date_hint',
    levels: [
      { lv: 1, jp: '察し上手', val: '○' },
      { lv: 2, jp: '以心伝心', val: '○×' }
    ]
  },
  {
    id: 'mother_talk', legacyId: 'doting', cat: 'social',
    effKey: 'modal.titles.item.doting.eff', lvKeyPrefix: 'doting',
    levels: [
      { lv: 1, jp: '子ども好き', val: '×1.2' },
      { lv: 2, jp: '子煩悩', val: '×1.4' }
    ]
  },
  // 潛行 (こっそり / Sneaking)
  {
    id: 'stealth', legacyId: 'sneak', cat: 'stealth',
    effKey: 'modal.titles.item.sneak.eff', lvKeyPrefix: 'sneak',
    levels: [
      { lv: 1, jp: '抜き足', val: '-10%' },
      { lv: 2, jp: '差し足', val: '-20%' },
      { lv: 3, jp: '忍び足', val: '-30%' }
    ]
  },
  {
    id: 'photo', legacyId: 'photographer', cat: 'stealth',
    effKey: 'modal.titles.item.photographer.eff', lvKeyPrefix: 'photographer',
    levels: [
      { lv: 1, jp: '盗み撮り', val: '-10%' },
      { lv: 2, jp: '早撮り', val: '-20%' }
    ]
  },
  {
    id: 'excuse', legacyId: 'ladies_man', cat: 'stealth',
    effKey: 'modal.titles.item.ladies_man.eff', lvKeyPrefix: 'ladies_man',
    levels: [
      { lv: 1, jp: '言い逃れ', val: '-10%' },
      { lv: 2, jp: '色男', val: '-20%' }
    ]
  },
  // 催眠 (催眠 / Hypnosis)
  {
    id: 'hypno_odd', legacyId: null, cat: 'hypno',
    effKey: 'modal.titles.hypno_eff', lvKeyPrefix: 'hypno_odd',
    levels: [
      { lv: 1, jp: '暗示上手', val: '-20%' },
      { lv: 2, jp: '催眠術師', val: '-40%' }
    ]
  }
];

// 一般稱號 (11 項：預設 landlord 自帶 1 點，其餘解鎖各 +1 點)
const TITLE_GENERAL_CATALOG = [
  { id: 'landlord',         jpTitle: '大家', isDefault: true },
  { id: 'hard_worker',      jpTitle: '働き者' },
  { id: 'village_face',     jpTitle: '人里の顔役' },
  { id: 'workshop_regular', jpTitle: '商店のお得意様' },
  { id: 'good_landlord',    jpTitle: '頼れる大家' },
  { id: 'traveler',         jpTitle: '幻想郷の旅人' },
  { id: 'sweets_regular',   jpTitle: '甘味処の常連' },
  { id: 'doting',           jpTitle: '子煩悩' },
  { id: 'sneak',            jpTitle: '忍び足の名人' },
  { id: 'photographer',     jpTitle: '写真家' },
  { id: 'ladies_man',       jpTitle: '色男' }
];

// 屋敷裝修稱號 (3 項：解鎖各 +1 點，與信用 A 裝修連動)
const TITLE_ESTATE_CATALOG = [
  { id: 'nouveau_landlord', jpTitle: '成金大家', upgradeId: 'gold_statue' },
  { id: 'famous_house',     jpTitle: '名の通った屋敷の主', upgradeId: 'signboard' },
  { id: 'elegant_landlord', jpTitle: '風流な大家', upgradeId: 'koi_pond' }
];

const KNOWN_TITLE_ID_SET = new Set([
  ...TITLE_GENERAL_CATALOG.map(t => t.id),
  ...TITLE_ESTATE_CATALOG.map(t => t.id)
]);

const KNOWN_TITLE_JP_MAP = new Map([
  ...TITLE_GENERAL_CATALOG.map(t => [t.id, t.jpTitle]),
  ...TITLE_ESTATE_CATALOG.map(t => [t.id, t.jpTitle])
]);

const KNOWN_KOKOROE_ID_SET = new Set(KOKOROE_SKILL_CATALOG.map(s => s.id));
const KNOWN_LEGACY_SKILL_ID_SET = new Set(KOKOROE_SKILL_CATALOG.map(s => s.legacyId).filter(Boolean));

function openPcTitlesModal() {
  if (!saveData?.pc) return;
  openModal(L('modal.titles.title'), renderPcTitlesModal);
}

function getLocalizedTitleLabel(tId, jpTitle) {
  if ((window.CURRENT_LANG_CODE || 'zh_tw') === 'ja') return jpTitle || tId;
  const transKey = `modal.titles.item.${tId}.trans`;
  const trans = L(transKey);
  if (trans && trans !== transKey) return trans;
  return jpTitle || tId;
}

function getTitleTransTip(tId, jpTitle) {
  const transKey = `modal.titles.item.${tId}.trans`;
  const trans = L(transKey);
  const parts = [`${jpTitle} (${tId})`];
  if (trans && trans !== transKey && trans !== jpTitle) parts.push(trans);
  const condKey = `modal.titles.item.${tId}.cond`;
  const cond = L(condKey);
  if (cond && cond !== condKey) parts.push(`${L('modal.titles.cond_prefix')}${cond}`);
  return parts.join('｜');
}

function getSkillLevelDisplayName(skill, st) {
  if ((window.CURRENT_LANG_CODE || 'zh_tw') === 'ja') return st.jp;
  const k = `modal.titles.lv.${skill.lvKeyPrefix}.${st.lv}`;
  const trans = L(k);
  return (trans && trans !== k) ? trans : st.jp;
}

function renderPcTitlesModal(body) {
  if (!saveData?.pc) return;
  if (!Array.isArray(saveData.titles_open)) saveData.titles_open = [];
  if (!saveData.pc.title) saveData.pc.title = 'landlord';

  const isV14 = typeof usesKokoroeLevels === 'function' ? usesKokoroeLevels(saveData) : Boolean(saveData.kokoroe_levels);
  const levelsProp = isV14 ? 'kokoroe_levels' : 'title_levels';
  if (!saveData[levelsProp] || typeof saveData[levelsProp] !== 'object') saveData[levelsProp] = {};
  const levelsObj = saveData[levelsProp];

  const openSet = new Set(saveData.titles_open);
  const pts = getPcTitlePointsInfo(saveData);
  const isOver = pts.rem < 0;

  const setTitleUnlocked = (tId, unlock) => {
    if (tId === 'landlord') return;
    if (unlock) {
      if (!saveData.titles_open.includes(tId)) saveData.titles_open.push(tId);
    } else {
      saveData.titles_open = saveData.titles_open.filter(x => x !== tId);
      // 僅舊版 v0.13（title_levels 與稱號綁定）在取消稱號時連動清空技能
      if (!isV14 && saveData.title_levels && saveData.title_levels[tId] !== undefined) {
        delete saveData.title_levels[tId];
      }
      if (saveData.pc.title === tId) saveData.pc.title = 'landlord';
    }
  };

  const setSkillLevel = (skillKey, lv) => {
    if (!skillKey) return;
    const n = Math.max(0, Number(lv) || 0);
    if (n === 0) {
      delete levelsObj[skillKey];
    } else {
      // 舊版 v0.13 點技能時同步解鎖對應稱號；v0.14+ 完全脫鉤
      if (!isV14 && skillKey !== 'landlord' && !saveData.titles_open.includes(skillKey)) {
        saveData.titles_open.push(skillKey);
      }
      levelsObj[skillKey] = n;
    }
  };

  // --- 1. 頂部配戴稱號 ＋ 點數餘額 ＋ 快捷按鈕列 ---
  const topCard = document.createElement('div');
  topCard.className = 'card titles-top-card';

  const topRow = document.createElement('div');
  topRow.className = 'titles-top-row';

  // 左：當前配戴稱號下拉
  const eqWrap = document.createElement('div');
  eqWrap.className = 'titles-equip-wrap';
  const eqLbl = document.createElement('label');
  eqLbl.textContent = L('modal.titles.equipped_lbl');
  eqLbl.title = L('common.param_prefix', { param: 'pc.title' });

  const eqCtrl = document.createElement('div');
  eqCtrl.className = 'ctrl-wrap';
  const eqSel = document.createElement('select');
  eqSel.classList.add('w-sel-lg');

  const availTitleIds = ['landlord', ...saveData.titles_open.filter(id => id && id !== 'landlord')];
  if (saveData.pc.title && !availTitleIds.includes(saveData.pc.title)) {
    availTitleIds.push(saveData.pc.title);
  }
  availTitleIds.forEach(tId => {
    const o = document.createElement('option');
    o.value = tId;
    const jp = KNOWN_TITLE_JP_MAP.get(tId);
    const transKey = `modal.titles.item.${tId}.trans`;
    const trans = L(transKey);
    if (jp) {
      o.textContent = (trans && trans !== transKey && trans !== jp) ? `${trans} (${jp})` : jp;
    } else {
      o.textContent = L('common.raw_val', { val: tId });
    }
    if (saveData.pc.title === tId) o.selected = true;
    eqSel.appendChild(o);
  });
  eqSel.onchange = (e) => {
    saveData.pc.title = e.target.value;
    notifyDataChanged();
  };
  eqCtrl.appendChild(eqSel);

  const initTitle = getInitialByPath(['pc', 'title']);
  if (initTitle !== undefined && saveData.pc.title !== initTitle) {
    const revBtn = document.createElement('button');
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_to', { val: initTitle });
    revBtn.textContent = '↺';
    revBtn.onclick = () => { saveData.pc.title = initTitle; notifyDataChanged(); };
    eqCtrl.appendChild(revBtn);
  }
  eqWrap.append(eqLbl, eqCtrl);

  // 右：模式徽章 ＋ 點數餘額面板
  const ptsBar = document.createElement('div');
  ptsBar.className = 'titles-pts-bar';
  const remCls = isOver ? 'is-over' : (pts.rem > 0 ? 'is-pos' : 'is-zero');
  const modeLbl = isV14 ? L('modal.titles.mode_v14') : L('modal.titles.mode_legacy');
  ptsBar.innerHTML = `
    <span class="mini-tag ${isV14 ? 'info' : 'warn'}" title="${levelsProp}">${modeLbl}</span>
    <span class="mini-tag">${L('modal.titles.pts_total', { total: pts.total, open: pts.openCount })}</span>
    <span class="mini-tag info">${L('modal.titles.pts_spent', { spent: pts.spent })}</span>
    <span class="mini-tag titles-rem-badge ${remCls}">${isOver ? L('modal.titles.pts_over', { rem: pts.rem }) : L('modal.titles.pts_rem', { rem: pts.rem })}</span>
  `;

  topRow.append(eqWrap, ptsBar);
  topCard.appendChild(topRow);

  // 快捷操作鈕列
  const actRow = document.createElement('div');
  actRow.className = 'titles-quick-bar';

  const unlockAllBtn = document.createElement('button');
  unlockAllBtn.className = 'small-btn info-btn';
  unlockAllBtn.textContent = L('modal.titles.btn_unlock_all');
  unlockAllBtn.onclick = () => {
    TITLE_GENERAL_CATALOG.forEach(t => { if (!t.isDefault) setTitleUnlocked(t.id, true); });
    TITLE_ESTATE_CATALOG.forEach(t => setTitleUnlocked(t.id, true));
    notifyDataChanged();
  };

  const maxAllBtn = document.createElement('button');
  maxAllBtn.className = 'small-btn purple-btn';
  maxAllBtn.textContent = L('modal.titles.btn_max_all');
  maxAllBtn.title = L('modal.titles.max_all_tip');
  maxAllBtn.onclick = () => {
    KOKOROE_SKILL_CATALOG.forEach(sk => {
      const key = isV14 ? sk.id : sk.legacyId;
      if (!key) return;
      if (!isV14 && key !== 'landlord') setTitleUnlocked(key, true);
      levelsObj[key] = sk.levels.length;
    });
    notifyDataChanged();
  };

  const resetLvBtn = document.createElement('button');
  resetLvBtn.className = 'small-btn secondary';
  resetLvBtn.textContent = L('modal.titles.btn_reset_lv');
  resetLvBtn.onclick = () => {
    saveData[levelsProp] = {};
    notifyDataChanged();
  };

  const revertBtn = document.createElement('button');
  revertBtn.className = 'small-btn secondary';
  revertBtn.textContent = L('modal.titles.btn_revert');
  revertBtn.onclick = () => {
    saveData.pc.title = initialSaveData?.pc?.title || 'landlord';
    saveData.titles_open = Array.isArray(initialSaveData?.titles_open) ? structuredClone(initialSaveData.titles_open) : [];
    saveData[levelsProp] = initialSaveData?.[levelsProp] ? structuredClone(initialSaveData[levelsProp]) : {};
    notifyDataChanged();
  };

  actRow.append(unlockAllBtn, maxAllBtn, resetLvBtn, revertBtn);
  topCard.appendChild(actRow);

  // 模式說明條（v0.14 脫鉤說明 / v0.13 原文對照說明）
  const modeNoteKey = isV14 ? 'modal.titles.v14_decoupled_note' : 'modal.titles.jp_orig_note';
  const modeNoteText = L(modeNoteKey);
  if (modeNoteText && modeNoteText !== modeNoteKey && (isV14 || (window.CURRENT_LANG_CODE || 'zh_tw') !== 'ja')) {
    const modeNote = document.createElement('div');
    modeNote.className = 'hint';
    modeNote.style.cssText = 'margin:10px 0 0 0;';
    modeNote.textContent = modeNoteText;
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

  // --- 2. 主網格（左欄：生活 3 ＋ 社交 6；右欄：潛行 3 ＋ 催眠 1 ＋ 稱號解鎖 14 項） ---
  const mainGrid = document.createElement('div');
  mainGrid.className = 'titles-grid';

  const buildSkillRow = (skill) => {
    const skillKey = isV14 ? skill.id : skill.legacyId;
    const isLegacyUnsupported = !isV14 && !skillKey;
    const curLv = skillKey ? (Number(levelsObj[skillKey]) || 0) : 0;
    const effText = L(skill.effKey);
    const isLegacyTitleOpen = (!isV14 && skillKey) ? (skillKey === 'landlord' || openSet.has(skillKey)) : true;

    const row = document.createElement('div');
    row.className = `title-skill-row ${isLegacyUnsupported ? 'is-locked is-pending' : (curLv > 0 || isLegacyTitleOpen ? 'is-open' : 'is-locked')}`;

    const head = document.createElement('div');
    head.className = 'title-skill-head';

    const leftMeta = document.createElement('div');
    leftMeta.className = 'title-skill-meta';

    const descSpan = document.createElement('span');
    descSpan.className = 'title-skill-desc';
    descSpan.style.color = 'var(--text-main)';
    descSpan.style.fontWeight = 'bold';
    descSpan.textContent = effText;
    descSpan.title = `${levelsProp}.${skillKey || skill.id}`;
    leftMeta.appendChild(descSpan);

    if (isLegacyUnsupported) {
      const v14Tag = document.createElement('span');
      v14Tag.className = 'mini-tag warn';
      v14Tag.textContent = L('modal.titles.legacy_only_v14_tag');
      leftMeta.appendChild(v14Tag);
    } else if (!isV14 && skill.legacyId) {
      const bindTitle = getLocalizedTitleLabel(skill.legacyId, KNOWN_TITLE_JP_MAP.get(skill.legacyId));
      const bindTag = document.createElement('span');
      bindTag.className = `mini-tag ${isLegacyTitleOpen ? 'info' : ''}`;
      bindTag.textContent = `${isLegacyTitleOpen ? '✓' : '🔒'} ${bindTitle}`;
      bindTag.title = L('modal.titles.legacy_bind_tip', { title: bindTitle });
      leftMeta.appendChild(bindTag);
    }

    head.appendChild(leftMeta);

    const lvBadge = document.createElement('span');
    lvBadge.className = `mini-tag ${curLv > 0 ? 'info' : ''}`;
    lvBadge.textContent = `Lv ${curLv}/${skill.levels.length}`;
    head.appendChild(lvBadge);
    row.appendChild(head);

    const stepBar = document.createElement('div');
    stepBar.className = 'title-steps-bar';

    const zeroBtn = document.createElement('span');
    zeroBtn.className = `title-step-node is-zero ${curLv === 0 ? 'selected' : ''} ${isLegacyUnsupported ? 'is-disabled' : ''}`;
    zeroBtn.textContent = L('modal.titles.lv_zero');
    if (!isLegacyUnsupported) {
      zeroBtn.onclick = () => { setSkillLevel(skillKey, 0); notifyDataChanged(); };
    }
    stepBar.appendChild(zeroBtn);

    skill.levels.forEach(st => {
      const node = document.createElement('span');
      const isReached = curLv >= st.lv;
      const isExact = curLv === st.lv;
      node.className = `title-step-node ${isReached ? 'reached' : ''} ${isExact ? 'selected' : ''} ${isLegacyUnsupported ? 'is-disabled' : ''}`;

      const dispName = getSkillLevelDisplayName(skill, st);
      node.innerHTML = `<strong>${dispName}</strong> <span class="title-step-val">${st.val}</span>`;

      const tipName = (dispName !== st.jp) ? `${dispName}（${st.jp}）` : st.jp;
      node.title = `Lv ${st.lv} ${tipName}：${effText} (${st.val})｜${levelsProp}.${skillKey || skill.id}`;

      if (!isLegacyUnsupported) {
        node.onclick = () => {
          setSkillLevel(skillKey, st.lv);
          notifyDataChanged();
        };
      }
      stepBar.appendChild(node);
    });

    row.appendChild(stepBar);
    return row;
  };

  const buildCatCard = (catId, titleKey) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${L(titleKey)}</h3>`;
    const list = document.createElement('div');
    list.className = 'title-skill-list';
    KOKOROE_SKILL_CATALOG.filter(s => s.cat === catId).forEach(s => list.appendChild(buildSkillRow(s)));
    card.appendChild(list);
    return card;
  };

  const leftCol = document.createElement('div');
  leftCol.className = 'titles-col';
  leftCol.appendChild(buildCatCard('life', 'modal.titles.cat.life'));
  leftCol.appendChild(buildCatCard('social', 'modal.titles.cat.social'));

  const rightCol = document.createElement('div');
  rightCol.className = 'titles-col';
  rightCol.appendChild(buildCatCard('stealth', 'modal.titles.cat.stealth'));
  rightCol.appendChild(buildCatCard('hypno', 'modal.titles.cat.hypno'));

  // 右欄下方：獨立「🏅 稱號解鎖（14 項：一般稱號 11 ＋ 屋敷裝修稱號 3）」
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
    const dispLabel = getLocalizedTitleLabel(item.id, item.jpTitle);
    const tBtn = document.createElement('button');
    tBtn.className = `title-unlock-pill ${isUnlocked ? 'active' : ''}`;
    tBtn.disabled = Boolean(item.isDefault);
    tBtn.textContent = item.isDefault
      ? `🏠 ${dispLabel} · ${L('modal.titles.tag_default')}`
      : `${isUnlocked ? '✓' : '🔒'} ${dispLabel}`;
    tBtn.title = getTitleTransTip(item.id, item.jpTitle);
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
    const upLabel = L(`const.upgrade.${item.upgradeId}`);
    const dispLabel = getLocalizedTitleLabel(item.id, item.jpTitle);
    const row = document.createElement('div');
    row.className = `title-estate-row ${isUnlocked ? 'is-open' : ''}`;

    const tBtn = document.createElement('button');
    tBtn.className = `title-unlock-pill ${isUnlocked ? 'active' : ''}`;
    tBtn.textContent = `${isUnlocked ? '✓' : '🔒'} ${dispLabel}`;
    tBtn.title = getTitleTransTip(item.id, item.jpTitle);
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
  rightCol.appendChild(titlesCard);

  mainGrid.append(leftCol, rightCol);
  body.appendChild(mainGrid);

  // --- 3. 存檔偵測到的未知稱號與未知心得（動態相容未來版本） ---
  const unknownTitleIds = saveData.titles_open.filter(id => id && !KNOWN_TITLE_ID_SET.has(id));
  const knownSkillSet = isV14 ? KNOWN_KOKOROE_ID_SET : KNOWN_LEGACY_SKILL_ID_SET;
  const unknownSkillIds = Object.keys(levelsObj || {}).filter(id => id && !knownSkillSet.has(id));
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
      tBtn.className = 'title-unlock-pill active';
      tBtn.textContent = `✓ ${uId}`;
      tBtn.onclick = () => { setTitleUnlocked(uId, false); notifyDataChanged(); };
      left.append(kindTag, tBtn);

      const delBtn = document.createElement('button');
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
