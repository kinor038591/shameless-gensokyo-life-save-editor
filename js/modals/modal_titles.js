// === 共用彈窗：🏅 稱號與心得（技能樹）編輯器（方案 A：顯示餘額並允許超點） ===

const TITLE_SKILL_CATALOG = [
  // 生活 (暮らし)
  {
    id: 'hard_worker', cat: 'life', jpTitle: '働き者',
    levels: [
      { lv: 1, jp: '勤勉', val: '×1.1' },
      { lv: 2, jp: '働き者', val: '×1.2' },
      { lv: 3, jp: '超労働者', val: '×1.3' }
    ]
  },
  {
    id: 'village_face', cat: 'life', jpTitle: '人里の顔役',
    levels: [
      { lv: 1, jp: '顔なじみ', val: '×1.2' },
      { lv: 2, jp: '顔役', val: '×1.4' }
    ]
  },
  {
    id: 'workshop_regular', cat: 'life', jpTitle: '商店のお得意様',
    levels: [
      { lv: 1, jp: '常連客', val: '×0.95' },
      { lv: 2, jp: '値切り上手', val: '×0.9' }
    ]
  },
  // 人際交往 (人づきあい)
  {
    id: 'landlord', cat: 'social', jpTitle: '大家', isDefault: true,
    levels: [
      { lv: 1, jp: '人当たり', val: '×1.1' },
      { lv: 2, jp: '人好き', val: '×1.2' },
      { lv: 3, jp: '人たらし', val: '×1.3' }
    ]
  },
  {
    id: 'good_landlord', cat: 'social', jpTitle: '頼れる大家',
    levels: [
      { lv: 1, jp: '口上手', val: '×1.1' },
      { lv: 2, jp: '頼れる家主', val: '×1.2' }
    ]
  },
  {
    id: 'traveler', cat: 'social', jpTitle: '幻想郷の旅人',
    levels: [
      { lv: 1, jp: '旅慣れ', val: '×1.1' },
      { lv: 2, jp: '風来坊', val: '×1.2' }
    ]
  },
  {
    id: 'sweets_regular', cat: 'social', jpTitle: '甘味処の常連',
    levels: [
      { lv: 1, jp: '連れ歩き', val: '×1.2' },
      { lv: 2, jp: '名所通', val: '×1.3' },
      { lv: 3, jp: '逢瀬の達人', val: '×1.4' }
    ]
  },
  {
    id: 'doting', cat: 'social', jpTitle: '子煩悩',
    levels: [
      { lv: 1, jp: '子ども好き', val: '×1.2' },
      { lv: 2, jp: '子煩悩', val: '×1.4' }
    ]
  },
  // 潛行 (こっそり)
  {
    id: 'sneak', cat: 'stealth', jpTitle: '忍び足の名人',
    levels: [
      { lv: 1, jp: '抜き足', val: '-10%' },
      { lv: 2, jp: '差し足', val: '-20%' },
      { lv: 3, jp: '忍び足', val: '-30%' }
    ]
  },
  {
    id: 'photographer', cat: 'stealth', jpTitle: '写真家',
    levels: [
      { lv: 1, jp: '盗み撮り', val: '-10%' },
      { lv: 2, jp: '早撮り', val: '-20%' }
    ]
  },
  {
    id: 'ladies_man', cat: 'stealth', jpTitle: '色男',
    levels: [
      { lv: 1, jp: '言い逃れ', val: '-10%' },
      { lv: 2, jp: '色男', val: '-20%' }
    ]
  }
];

const TITLE_ESTATE_CATALOG = [
  { id: 'nouveau_landlord', jpTitle: '成金大家', upgradeId: 'gold_statue' },
  { id: 'famous_house',     jpTitle: '名の通った屋敷の主', upgradeId: 'signboard' },
  { id: 'elegant_landlord', jpTitle: '風流な大家', upgradeId: 'koi_pond' }
];

// 試玩版尚未開放至階段 6 的參考列（底層 ID 待取得）
const TITLE_PENDING_REF = {
  jpTitle: '催眠術師',
  levels: [
    { lv: 1, jp: '暗示上手', val: '-20%' },
    { lv: 2, jp: '催眠術師', val: '-40%' }
  ]
};

const KNOWN_TITLE_ID_SET = new Set([
  ...TITLE_SKILL_CATALOG.map(t => t.id),
  ...TITLE_ESTATE_CATALOG.map(t => t.id)
]);

const KNOWN_TITLE_JP_MAP = new Map([
  ...TITLE_SKILL_CATALOG.map(t => [t.id, t.jpTitle]),
  ...TITLE_ESTATE_CATALOG.map(t => [t.id, t.jpTitle])
]);

function openPcTitlesModal() {
  if (!saveData?.pc) return;
  openModal(L('modal.titles.title'), renderPcTitlesModal);
}

function getTitleTransTip(tId, jpTitle) {
  const transKey = `modal.titles.item.${tId}.trans`;
  const trans = L(transKey);
  const parts = [`${jpTitle} (${tId})`];
  if (trans && trans !== transKey && trans !== jpTitle) parts.push(trans);
  return parts.join('｜');
}

function renderPcTitlesModal(body) {
  if (!saveData?.pc) return;
  if (!Array.isArray(saveData.titles_open)) saveData.titles_open = [];
  if (!saveData.title_levels || typeof saveData.title_levels !== 'object') saveData.title_levels = {};
  if (!saveData.pc.title) saveData.pc.title = 'landlord';

  const openSet = new Set(saveData.titles_open);
  const pts = getPcTitlePointsInfo(saveData);
  const isOver = pts.rem < 0;

  const setTitleUnlocked = (tId, unlock) => {
    if (tId === 'landlord') return;
    if (unlock) {
      if (!saveData.titles_open.includes(tId)) saveData.titles_open.push(tId);
    } else {
      saveData.titles_open = saveData.titles_open.filter(x => x !== tId);
      if (saveData.title_levels[tId] !== undefined) delete saveData.title_levels[tId];
      if (saveData.pc.title === tId) saveData.pc.title = 'landlord';
    }
  };

  const setSkillLevel = (tId, lv) => {
    const n = Math.max(0, Number(lv) || 0);
    if (n === 0) {
      delete saveData.title_levels[tId];
    } else {
      if (tId !== 'landlord' && !saveData.titles_open.includes(tId)) {
        saveData.titles_open.push(tId);
      }
      saveData.title_levels[tId] = n;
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
      o.textContent = (trans && trans !== transKey && trans !== jp) ? `${jp} — ${trans}` : jp;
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

  // 右：點數餘額面板
  const ptsBar = document.createElement('div');
  ptsBar.className = 'titles-pts-bar';
  const remCls = isOver ? 'is-over' : (pts.rem > 0 ? 'is-pos' : 'is-zero');
  ptsBar.innerHTML = `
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
    TITLE_SKILL_CATALOG.forEach(t => { if (!t.isDefault) setTitleUnlocked(t.id, true); });
    TITLE_ESTATE_CATALOG.forEach(t => setTitleUnlocked(t.id, true));
    notifyDataChanged();
  };

  const maxAllBtn = document.createElement('button');
  maxAllBtn.className = 'small-btn purple-btn';
  maxAllBtn.textContent = L('modal.titles.btn_max_all');
  maxAllBtn.title = L('modal.titles.max_all_tip');
  maxAllBtn.onclick = () => {
    TITLE_SKILL_CATALOG.forEach(t => {
      if (!t.isDefault) setTitleUnlocked(t.id, true);
      saveData.title_levels[t.id] = t.levels.length;
    });
    notifyDataChanged();
  };

  const resetLvBtn = document.createElement('button');
  resetLvBtn.className = 'small-btn secondary';
  resetLvBtn.textContent = L('modal.titles.btn_reset_lv');
  resetLvBtn.onclick = () => {
    saveData.title_levels = {};
    notifyDataChanged();
  };

  const revertBtn = document.createElement('button');
  revertBtn.className = 'small-btn secondary';
  revertBtn.textContent = L('modal.titles.btn_revert');
  revertBtn.onclick = () => {
    saveData.pc.title = initialSaveData?.pc?.title || 'landlord';
    saveData.titles_open = Array.isArray(initialSaveData?.titles_open) ? structuredClone(initialSaveData.titles_open) : [];
    saveData.title_levels = initialSaveData?.title_levels ? structuredClone(initialSaveData.title_levels) : {};
    notifyDataChanged();
  };

  actRow.append(unlockAllBtn, maxAllBtn, resetLvBtn, revertBtn);
  topCard.appendChild(actRow);

  // 非日文介面顯示「為何保留日文原文」對照提示（v0.13 體驗版尚未完整翻譯稱號與心得）
  if ((window.CURRENT_LANG_CODE || 'zh_tw') !== 'ja') {
    const jpNoteText = L('modal.titles.jp_orig_note');
    if (jpNoteText && jpNoteText !== 'modal.titles.jp_orig_note') {
      const jpNote = document.createElement('div');
      jpNote.className = 'hint';
      jpNote.style.cssText = 'margin:10px 0 0 0;';
      jpNote.textContent = jpNoteText;
      topCard.appendChild(jpNote);
    }
  }

  if (isOver) {
    const overNote = document.createElement('div');
    overNote.className = 'hint';
    overNote.style.cssText = 'border-left:3px solid #fab387; color:#fab387; margin:10px 0 0 0;';
    overNote.textContent = L('modal.titles.over_warn');
    topCard.appendChild(overNote);
  }
  body.appendChild(topCard);

  // --- 2. 心得技能樹（左右兩欄：左＝生活＋人際交往；右＝潛行＋催眠參考＋裝修稱號） ---
  const mainGrid = document.createElement('div');
  mainGrid.className = 'titles-grid';

  const buildSkillRow = (item) => {
    const isUnlocked = Boolean(item.isDefault) || openSet.has(item.id);
    const curLv = Number(saveData.title_levels[item.id]) || 0;
    const effText = L(`modal.titles.item.${item.id}.eff`);
    const condText = L(`modal.titles.item.${item.id}.cond`);
    const transTip = getTitleTransTip(item.id, item.jpTitle);

    const row = document.createElement('div');
    row.className = `title-skill-row ${isUnlocked ? 'is-open' : 'is-locked'}`;

    const head = document.createElement('div');
    head.className = 'title-skill-head';

    const leftMeta = document.createElement('div');
    leftMeta.className = 'title-skill-meta';

    const tBtn = document.createElement('button');
    tBtn.className = `title-unlock-pill ${isUnlocked ? 'active' : ''}`;
    tBtn.disabled = Boolean(item.isDefault);
    tBtn.textContent = item.isDefault
      ? `🏠 ${item.jpTitle} · ${L('modal.titles.tag_default')}`
      : `${isUnlocked ? '✓' : '🔒'} ${item.jpTitle}`;
    tBtn.title = `${transTip}｜${L('modal.titles.cond_prefix')}${condText}`;
    if (!item.isDefault) {
      tBtn.onclick = () => {
        setTitleUnlocked(item.id, !isUnlocked);
        notifyDataChanged();
      };
    }

    const descSpan = document.createElement('span');
    descSpan.className = 'title-skill-desc';
    descSpan.textContent = `${effText} ｜ ${L('modal.titles.cond_prefix')}${condText}`;

    leftMeta.append(tBtn, descSpan);
    head.appendChild(leftMeta);

    const lvBadge = document.createElement('span');
    lvBadge.className = `mini-tag ${curLv > 0 ? 'info' : ''}`;
    lvBadge.textContent = `Lv ${curLv}/${item.levels.length}`;
    head.appendChild(lvBadge);
    row.appendChild(head);

    const stepBar = document.createElement('div');
    stepBar.className = 'title-steps-bar';

    const zeroBtn = document.createElement('span');
    zeroBtn.className = `title-step-node is-zero ${curLv === 0 ? 'selected' : ''}`;
    zeroBtn.textContent = L('modal.titles.lv_zero');
    zeroBtn.onclick = () => { setSkillLevel(item.id, 0); notifyDataChanged(); };
    stepBar.appendChild(zeroBtn);

    item.levels.forEach(st => {
      const node = document.createElement('span');
      const isReached = curLv >= st.lv;
      const isExact = curLv === st.lv;
      node.className = `title-step-node ${isReached ? 'reached' : ''} ${isExact ? 'selected' : ''}`;
      node.innerHTML = `<strong>${st.jp}</strong> <span class="title-step-val">${st.val}</span>`;
      const stTransKey = `modal.titles.lv.${item.id}.${st.lv}`;
      const stTrans = L(stTransKey);
      const stName = (stTrans && stTrans !== stTransKey && stTrans !== st.jp) ? `${st.jp}（${stTrans}）` : st.jp;
      node.title = `Lv ${st.lv} ${stName}：${effText} ${st.val}`;
      node.onclick = () => {
        setSkillLevel(item.id, st.lv);
        notifyDataChanged();
      };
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
    TITLE_SKILL_CATALOG.filter(t => t.cat === catId).forEach(t => list.appendChild(buildSkillRow(t)));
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

  // 催眠參考列（底層 ID 未確認，唯讀灰階參考）
  const hypnoCard = document.createElement('div');
  hypnoCard.className = 'card';
  hypnoCard.innerHTML = `<h3>${L('modal.titles.cat.hypno')}</h3>`;
  const hRow = document.createElement('div');
  hRow.className = 'title-skill-row is-locked is-pending';
  hRow.innerHTML = `
    <div class="title-skill-head">
      <div class="title-skill-meta">
        <span class="title-unlock-pill">🔒 ${TITLE_PENDING_REF.jpTitle}</span>
        <span class="title-skill-desc">${L('modal.titles.hypno_eff')} ｜ ${L('modal.titles.cond_prefix')}${L('modal.titles.hypno_cond')}</span>
      </div>
      <span class="mini-tag warn">ID ?</span>
    </div>
    <div class="title-steps-bar">
      ${TITLE_PENDING_REF.levels.map(st => `<span class="title-step-node is-disabled"><strong>${st.jp}</strong> <span class="title-step-val">${st.val}</span></span>`).join('')}
    </div>
    <div style="font-size:0.74em; color:#7f849c; margin-top:5px;">${L('modal.titles.hypno_pending_note')}</div>
  `;
  hypnoCard.appendChild(hRow);
  rightCol.appendChild(hypnoCard);

  // 屋敷裝修純加點稱號 (3 項)
  const estCard = document.createElement('div');
  estCard.className = 'card';
  estCard.innerHTML = `<h3>${L('modal.titles.cat.estate')}</h3>`;
  const ownedUpSet = new Set(saveData.estate?.upgrades || []);
  const estList = document.createElement('div');
  estList.className = 'title-estate-list';

  TITLE_ESTATE_CATALOG.forEach(item => {
    const isUnlocked = openSet.has(item.id);
    const hasUp = ownedUpSet.has(item.upgradeId);
    const upLabel = L(`const.upgrade.${item.upgradeId}`);
    const row = document.createElement('div');
    row.className = `title-estate-row ${isUnlocked ? 'is-open' : ''}`;

    const tBtn = document.createElement('button');
    tBtn.className = `title-unlock-pill ${isUnlocked ? 'active' : ''}`;
    tBtn.textContent = `${isUnlocked ? '✓' : '🔒'} ${item.jpTitle}`;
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
  estCard.appendChild(estList);
  rightCol.appendChild(estCard);

  mainGrid.append(leftCol, rightCol);
  body.appendChild(mainGrid);

  // --- 3. 存檔偵測到的未知稱號／技能（動態相容未來版本與催眠術師） ---
  const unknownIds = Array.from(new Set([
    ...saveData.titles_open,
    ...Object.keys(saveData.title_levels || {})
  ])).filter(id => id && !KNOWN_TITLE_ID_SET.has(id));

  if (unknownIds.length > 0) {
    const unkCard = document.createElement('div');
    unkCard.className = 'card';
    unkCard.style.marginTop = '12px';
    unkCard.innerHTML = `<h3>${L('modal.titles.cat.unknown', { n: unknownIds.length })}</h3><div class="hint">${L('modal.titles.unknown_hint')}</div>`;

    const uList = document.createElement('div');
    uList.className = 'title-estate-list';
    unknownIds.forEach(uId => {
      const isOpen = openSet.has(uId);
      const curLv = Number(saveData.title_levels[uId]) || 0;
      const row = document.createElement('div');
      row.className = `title-estate-row ${isOpen ? 'is-open' : ''}`;

      const tBtn = document.createElement('button');
      tBtn.className = `title-unlock-pill ${isOpen ? 'active' : ''}`;
      tBtn.textContent = `${isOpen ? '✓' : '🔒'} ${uId}`;
      tBtn.onclick = () => {
        setTitleUnlocked(uId, !isOpen);
        notifyDataChanged();
      };

      const ctrls = document.createElement('div');
      ctrls.style.cssText = 'display:flex; align-items:center; gap:6px;';
      const lvLbl = document.createElement('span');
      lvLbl.style.cssText = 'font-size:0.78em; color:#a6adc8;';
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
        setTitleUnlocked(uId, false);
        notifyDataChanged();
      };

      ctrls.append(lvLbl, lvInp, delBtn);
      row.append(tBtn, ctrls);
      uList.appendChild(row);
    });
    unkCard.appendChild(uList);
    body.appendChild(unkCard);
  }
}
