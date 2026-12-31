// === 共用彈窗：主角隨身道具與禮物庫（單持永久道具 0/1 膠囊 ＋ 消耗品懶寫入 ＋ 喜愛禮物提示；宅邸改裝與生活費已獨立至 Tab 5） ===

const ITEM_CATEGORY_MAP = {
  drug: {
    titleKey: 'modal.assets.cat_drug',
    color: '#a6e3a1',
    ids: ['vigor', 'sedative', 'aphro', 'ovul', 'forget', 'stamina', 'sleep']
  },
  tool: {
    titleKey: 'modal.assets.cat_tool',
    color: '#89dceb',
    ids: ['camera', 'spy_camera', 'master_key', 'letter_paper', 'sake', 'ring', 'holed_condom', 'aphro_incense', 'sleep_incense']
  },
  gift: {
    titleKey: 'modal.assets.cat_gift',
    color: '#f9e2af',
    ids: ['yokan', 'tea', 'mushroom', 'book', 'manju', 'ribbon', 'black_tea', 'flowers', 'fine_sake', 'aburaage', 'cloth', 'peach', 'bamboo_shoot', 'cucumber', 'gear']
  }
};

const ESTATE_A_RANK_TITLES = new Set(['gold_statue', 'koi_pond', 'signboard']);
const ESTATE_UPGRADE_TITLE_PAIRS = [
  ['gold_statue', 'nouveau_landlord'],
  ['signboard', 'famous_house'],
  ['koi_pond', 'elegant_landlord']
];

// 屋敷裝修清空／移除時，相容舊版稱號系統撤回原存檔未持有之本次新增 A 級裝修稱號（Save v54 自動略過）
function reconcileEstateUpgradeTitles(root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  if (!root) return false;
  if (typeof hasLegacyTitleSystem === 'function' && !hasLegacyTitleSystem(root)) return false;
  const upSet = new Set(Array.isArray(root.estate?.upgrades) ? root.estate.upgrades : []);
  const initTitles = Array.isArray(initRoot?.titles_open) ? initRoot.titles_open : [];
  let changed = false;

  ESTATE_UPGRADE_TITLE_PAIRS.forEach(([upId, titleId]) => {
    if (upSet.has(upId)) {
      if (typeof syncEstateUpgradeTitles === 'function') {
        if (syncEstateUpgradeTitles(root, [upId])) changed = true;
      }
      return;
    }
    const hadInInit = initTitles.includes(titleId);
    if (!hadInInit) {
      if (Array.isArray(root.titles_open) && root.titles_open.includes(titleId)) {
        root.titles_open = root.titles_open.filter(t => t !== titleId);
        changed = true;
      }
      if (root.pc?.title === titleId) {
        root.pc.title = 'landlord';
        changed = true;
      }
    }
  });
  return changed;
}

// 共用單持永久道具 0/1 懶寫入切換膠囊（供隨身道具彈窗與宅邸改裝「萬能鑰匙」連動共用；原檔缺鍵關閉時自動剪枝，保留 >1 原值不靜默截斷）
function buildSingleItemToggleControl(itemId, labelText, descText = '', opts = null) {
  const pc = saveData?.pc;
  const itemsObj = (pc?.items && typeof pc.items === 'object') ? pc.items : {};
  const hasCur = Object.prototype.hasOwnProperty.call(itemsObj, itemId);
  const curVal = hasCur ? Number(itemsObj[itemId]) : 0;
  const isOn = curVal >= 1;
  const initVal = getInitialByPath(['pc', 'items', itemId]);
  const hadInit = initVal !== undefined;
  const initNum = hadInit ? Number(initVal) : 0;
  const isChanged = hadInit ? (!hasCur || curVal !== initNum) : (hasCur && curVal !== 0);

  const wrap = document.createElement('span');
  wrap.className = 'ctrl-wrap';
  wrap.style.cssText = 'display:inline-flex; align-items:center; gap:4px;';

  if (isChanged) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.textContent = '↺';
    revBtn.title = L('common.revert_to', { val: hadInit ? initNum : L('common.none') });
    revBtn.onclick = (e) => {
      e.stopPropagation();
      if (!pc) return;
      if (hadInit) {
        if (!pc.items || typeof pc.items !== 'object') pc.items = {};
        pc.items[itemId] = structuredClone(initVal);
      } else if (pc.items) {
        delete pc.items[itemId];
        if (initialSaveData?.pc?.items === undefined && Object.keys(pc.items).length === 0) {
          delete pc.items;
        }
      }
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  const pill = document.createElement('span');
  pill.className = `pill${isOn ? ' selected' : ''}${opts?.extraClass ? ` ${opts.extraClass}` : ''}`;
  const prefix = opts?.prefix || '';
  pill.textContent = curVal > 1 ? `${prefix}${labelText} (${curVal})` : `${prefix}${labelText}`;
  const keyTip = L('common.param_prefix', { param: `pc.items.${itemId}` });
  pill.title = descText ? `${descText}｜${keyTip}` : keyTip;
  pill.onclick = () => {
    if (!pc) return;
    if (isOn) {
      if (!hadInit) {
        if (pc.items) {
          delete pc.items[itemId];
          if (initialSaveData?.pc?.items === undefined && Object.keys(pc.items).length === 0) {
            delete pc.items;
          }
        }
      } else {
        if (!pc.items || typeof pc.items !== 'object') pc.items = {};
        pc.items[itemId] = 0;
      }
    } else {
      if (!pc.items || typeof pc.items !== 'object') pc.items = {};
      pc.items[itemId] = 1;
    }
    notifyDataChanged();
  };
  wrap.appendChild(pill);
  return wrap;
}

function openPcAssetsModal() {
  openModal(L('modal.assets.title'), renderPcAssetsAndEstateModal);
}

function renderPcAssetsAndEstateModal(body) {
  const pc = saveData?.pc;

  // 頂部提示與「前往宅邸改裝與生活費」捷徑列
  const topRow = document.createElement('div');
  topRow.style.cssText = 'display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; margin-bottom:12px;';

  const noteBanner = document.createElement('div');
  noteBanner.className = 'hint';
  noteBanner.style.cssText = 'flex:1 1 320px; margin-bottom:0;';
  noteBanner.innerHTML = L('modal.assets.note');
  topRow.appendChild(noteBanner);

  const goEstateBtn = document.createElement('button');
  goEstateBtn.type = 'button';
  goEstateBtn.className = 'small-btn purple-btn';
  const goEstLoc = L('modal.assets.btn_go_estate');
  goEstateBtn.textContent = (goEstLoc && goEstLoc !== 'modal.assets.btn_go_estate')
    ? goEstLoc
    : '🏯 前往宅邸改裝與生活費 ↗';
  goEstateBtn.onclick = () => {
    if (typeof closeAllModals === 'function') closeAllModals(true);
    if (typeof switchSection === 'function') switchSection('map', 'estate_mgr');
  };
  topRow.appendChild(goEstateBtn);
  body.appendChild(topRow);

  if (!pc) return;

  const itemsObj = (pc.items && typeof pc.items === 'object') ? pc.items : {};
  const allItemKeys = new Set(Object.keys(itemsObj));
  const categorizedIds = new Set([
    ...ITEM_CATEGORY_MAP.drug.ids,
    ...ITEM_CATEGORY_MAP.tool.ids,
    ...ITEM_CATEGORY_MAP.gift.ids
  ]);
  const itemSpecMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i]));
  const singleSet = (typeof SINGLE_USE_PERMANENT_ITEM_IDS !== 'undefined')
    ? SINGLE_USE_PERMANENT_ITEM_IDS
    : new Set(['camera', 'master_key', 'ring']);

  const buildItemGroupBox = (titleText, color, idsList, { splitSinglePills = false } = {}) => {
    const sec = document.createElement('div');
    sec.style.marginBottom = '14px';
    const h4 = document.createElement('h4');
    h4.style.cssText = `color:${color}; margin:0 0 8px 0; border-bottom:1px solid #313244; padding-bottom:5px;`;
    h4.textContent = titleText;
    sec.appendChild(h4);

    let numericIds = idsList;
    if (splitSinglePills) {
      const singleIds = idsList.filter(id => singleSet.has(id) && (allItemKeys.has(id) || itemSpecMap.has(id)));
      numericIds = idsList.filter(id => !singleSet.has(id));
      if (singleIds.length > 0) {
        const singleRow = document.createElement('div');
        singleRow.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px; padding:7px 10px; background:#11111b; border:1px solid #313244; border-radius:6px;';
        const sLbl = document.createElement('span');
        sLbl.style.cssText = 'font-size:0.8em; color:var(--text-sub); white-space:nowrap;';
        const sLblLoc = L('modal.assets.permanent_tools_lbl');
        sLbl.textContent = (sLblLoc && sLblLoc !== 'modal.assets.permanent_tools_lbl') ? sLblLoc : '永久道具（開關）';
        singleRow.appendChild(sLbl);

        const pGrp = document.createElement('div');
        pGrp.className = 'pill-group';
        singleIds.forEach(id => {
          const spec = itemSpecMap.get(id);
          pGrp.appendChild(buildSingleItemToggleControl(id, spec?.label || id, spec?.desc || ''));
        });
        singleRow.appendChild(pGrp);
        sec.appendChild(singleRow);
      }
    }

    const iGrid = document.createElement('div');
    iGrid.className = 'item-grid';
    numericIds.forEach(id => {
      const hasCur = Object.prototype.hasOwnProperty.call(itemsObj, id);
      if (!hasCur && !itemSpecMap.has(id)) return;

      // 懶寫入代理：純瀏覽不寫入 0 值鍵汙染 pc.items；歸零且原檔未持有時自動刪除
      const curVal = hasCur ? Number(itemsObj[id]) : 0;
      const initVal = getInitialByPath(['pc', 'items', id]);
      const hadInit = initVal !== undefined;

      const row = document.createElement('div');
      row.className = 'item-row';

      const lbl = document.createElement('span');
      const rawLabel = itemSpecMap.get(id)?.label || id;
      const favHeroines = (typeof GIFT_FAVORITE_HEROINES !== 'undefined') ? GIFT_FAVORITE_HEROINES[id] : null;
      if (favHeroines && favHeroines.length > 0) {
        const favNames = favHeroines.map(hKey => getHeroineName(hKey, true)).join('、');
        lbl.textContent = `★ ${rawLabel}`;
        lbl.style.cssText = 'cursor:help; border-bottom:1px dotted #f9e2af; color:#f9e2af;';
        lbl.title = L('modal.assets.fav_tip', { names: favNames, id });
      } else {
        lbl.textContent = rawLabel;
        lbl.title = L('common.param_prefix', { param: `pc.items.${id}` });
      }

      let ctrlEl;
      if (hasCur) {
        ctrlEl = createInput(pc.items, id, "number", null, (nextVal) => {
          const n = Number(nextVal) || 0;
          if (!hadInit && n === 0 && pc.items) {
            delete pc.items[id];
          }
        }, false, hadInit ? ["pc", "items", id] : null);
        if (!hadInit && curVal !== 0) {
          const rawInp = ctrlEl.querySelector('input');
          if (rawInp) rawInp.classList.add('is-changed');
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.textContent = '↺';
          revBtn.title = L('common.revert_to', { val: 0 });
          revBtn.onclick = () => {
            if (pc.items) delete pc.items[id];
            notifyDataChanged();
          };
          ctrlEl.insertBefore(revBtn, ctrlEl.firstChild);
        }
      } else {
        const proxyObj = { [id]: 0 };
        ctrlEl = createInput(proxyObj, id, "number", null, (nextVal) => {
          const n = Number(nextVal) || 0;
          if (!hadInit && n === 0) return;
          if (!pc.items || typeof pc.items !== 'object') pc.items = {};
          pc.items[id] = n;
        }, false, null);
        if (hadInit) {
          const rawInp = ctrlEl.querySelector('input');
          if (rawInp) rawInp.classList.add('is-changed');
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.textContent = '↺';
          revBtn.title = L('common.revert_to', { val: initVal });
          revBtn.onclick = () => {
            if (!pc.items || typeof pc.items !== 'object') pc.items = {};
            pc.items[id] = structuredClone(initVal);
            notifyDataChanged();
          };
          ctrlEl.insertBefore(revBtn, ctrlEl.firstChild);
        }
      }

      row.appendChild(lbl);
      row.appendChild(ctrlEl);
      iGrid.appendChild(row);
    });
    sec.appendChild(iGrid);
    return sec;
  };

  const drugIds = ITEM_CATEGORY_MAP.drug.ids.filter(id => allItemKeys.has(id) || itemSpecMap.has(id));
  const toolIds = ITEM_CATEGORY_MAP.tool.ids.filter(id => allItemKeys.has(id) || itemSpecMap.has(id));
  const giftIds = ITEM_CATEGORY_MAP.gift.ids.filter(id => allItemKeys.has(id) || itemSpecMap.has(id));
  const extraIds = [...allItemKeys].filter(id => !categorizedIds.has(id));

  body.appendChild(buildItemGroupBox(L('modal.assets.cat_drug'), ITEM_CATEGORY_MAP.drug.color, drugIds));
  body.appendChild(buildItemGroupBox(L('modal.assets.cat_tool'), ITEM_CATEGORY_MAP.tool.color, toolIds, { splitSinglePills: true }));
  body.appendChild(buildItemGroupBox(L('modal.assets.cat_gift'), ITEM_CATEGORY_MAP.gift.color, giftIds));
  if (extraIds.length > 0) {
    const otherLblLoc = L('modal.assets.cat_other');
    const otherLbl = (otherLblLoc && otherLblLoc !== 'modal.assets.cat_other') ? otherLblLoc : '📦 其他／未分類';
    body.appendChild(buildItemGroupBox(otherLbl, '#bac2de', extraIds));
  }
}
