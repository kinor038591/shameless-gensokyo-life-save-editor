// === 共用彈窗：主角隨身道具（懶寫入防汙染 ＋ 喜愛禮物提示）與屋敷裝修升級（v4.9.2） ===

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

// 決策 6d（B7A-BUG-09）：屋敷裝修清空／移除時，比照滿房稱號撤回原存檔未持有之本次新增 A 級裝修稱號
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

function openPcAssetsModal() {
  openModal(L('modal.assets.title'), renderPcAssetsAndEstateModal);
}

function renderPcAssetsAndEstateModal(body) {
  const pc = saveData?.pc;

  const noteBanner = document.createElement('div');
  noteBanner.className = 'hint';
  noteBanner.innerHTML = L('modal.assets.note');
  body.appendChild(noteBanner);

  if (pc) {
    const itemsObj = (pc.items && typeof pc.items === 'object') ? pc.items : {};
    const allItemKeys = new Set(Object.keys(itemsObj));
    const categorizedIds = new Set([
      ...ITEM_CATEGORY_MAP.drug.ids,
      ...ITEM_CATEGORY_MAP.tool.ids,
      ...ITEM_CATEGORY_MAP.gift.ids
    ]);
    const itemLabelMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i.label]));

    const buildItemGroupBox = (titleText, color, idsList) => {
      const sec = document.createElement('div');
      sec.style.marginBottom = '14px';
      const h4 = document.createElement('h4');
      h4.style.cssText = `color:${color}; margin:0 0 8px 0; border-bottom:1px solid #313244; padding-bottom:5px;`;
      h4.textContent = titleText;
      sec.appendChild(h4);

      const iGrid = document.createElement('div');
      iGrid.className = 'item-grid';
      idsList.forEach(id => {
        const hasCur = Object.prototype.hasOwnProperty.call(itemsObj, id);
        if (!hasCur && !itemLabelMap.has(id)) return;

        // B7A-BUG-02：懶寫入代理，純瀏覽不寫入 0 值鍵汙染 pc.items；歸零且原檔未持有時自動刪除
        const curVal = hasCur ? Number(itemsObj[id]) : 0;
        const initVal = getInitialByPath(['pc', 'items', id]);
        const hadInit = initVal !== undefined;

        const row = document.createElement('div');
        row.className = 'item-row';

        const lbl = document.createElement('span');
        const rawLabel = itemLabelMap.get(id) || id;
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

    const drugIds = ITEM_CATEGORY_MAP.drug.ids.filter(id => allItemKeys.has(id) || itemLabelMap.has(id));
    const toolIds = ITEM_CATEGORY_MAP.tool.ids.filter(id => allItemKeys.has(id) || itemLabelMap.has(id));
    const giftIds = ITEM_CATEGORY_MAP.gift.ids.filter(id => allItemKeys.has(id) || itemLabelMap.has(id));
    // B7A-BUG-09：將魚類／未分類道具移至獨立「其他」小區，不混入「禮物」欄
    const extraIds = [...allItemKeys].filter(id => !categorizedIds.has(id));

    body.appendChild(buildItemGroupBox(L('modal.assets.cat_drug'), ITEM_CATEGORY_MAP.drug.color, drugIds));
    body.appendChild(buildItemGroupBox(L('modal.assets.cat_tool'), ITEM_CATEGORY_MAP.tool.color, toolIds));
    body.appendChild(buildItemGroupBox(L('modal.assets.cat_gift'), ITEM_CATEGORY_MAP.gift.color, giftIds));
    if (extraIds.length > 0) {
      const otherLblLoc = L('modal.assets.cat_other');
      const otherLbl = (otherLblLoc && otherLblLoc !== 'modal.assets.cat_other') ? otherLblLoc : '📦 其他／未分類';
      body.appendChild(buildItemGroupBox(otherLbl, '#bac2de', extraIds));
    }
  }

  // 懶讀取 estate.upgrades（若原檔已有 estate 直接對接；若無則僅在點擊修改時才建立）
  const hasEstateObj = Boolean(saveData.estate && typeof saveData.estate === 'object');
  const curUpgrades = Array.isArray(saveData.estate?.upgrades) ? saveData.estate.upgrades : [];
  const estateBindTarget = hasEstateObj
    ? (Array.isArray(saveData.estate.upgrades) ? saveData.estate : { upgrades: [...curUpgrades] })
    : { upgrades: [] };
  const commitEstateUpgradesIfProxy = () => {
    if (estateBindTarget !== saveData.estate) {
      if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
      saveData.estate.upgrades = [...estateBindTarget.upgrades];
    }
  };

  const estSec = document.createElement('div');
  const estHead = document.createElement('div');
  estHead.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; border-bottom:1px solid #313244; padding-bottom:6px; margin-bottom:8px;';
  const estH4 = document.createElement('h4');
  estH4.style.cssText = 'color:#cba6f7; margin:0;';
  estH4.textContent = L('modal.assets.estate_title');
  estHead.appendChild(estH4);

  const btnGrp = document.createElement('div');
  btnGrp.style.cssText = 'display:flex; gap:8px;';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'small-btn';
  allBtn.textContent = L('modal.assets.btn_all');
  allBtn.onclick = () => {
    if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
    const prevUps = Array.isArray(saveData.estate.upgrades) ? saveData.estate.upgrades : [];
    saveData.estate.upgrades = [...new Set([...prevUps, ...VERIFIED_UPGRADES.map(u => u.id)])];
    if (typeof syncEstateUpgradeTitles === 'function') syncEstateUpgradeTitles(saveData);
    notifyDataChanged();
  };
  const clrBtn = document.createElement('button');
  clrBtn.type = 'button';
  clrBtn.className = 'small-btn secondary';
  clrBtn.textContent = L('modal.assets.btn_clear');
  clrBtn.onclick = () => {
    if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
    saveData.estate.upgrades = [];
    reconcileEstateUpgradeTitles(saveData);
    notifyDataChanged();
  };
  btnGrp.appendChild(allBtn);
  btnGrp.appendChild(clrBtn);
  estHead.appendChild(btnGrp);
  estSec.appendChild(estHead);

  const estHint = document.createElement('div');
  estHint.className = 'hint';
  estHint.innerHTML = L('modal.assets.estate_hint');
  estSec.appendChild(estHint);

  const upSpecs = VERIFIED_UPGRADES.map(u => ESTATE_A_RANK_TITLES.has(u.id)
    ? { ...u, label: L('modal.assets.rank_a_tag', { label: u.label }) }
    : u
  );
  curUpgrades.forEach(id => {
    if (!upSpecs.some(u => u.id === id)) upSpecs.push({ id, label: L('common.raw_val', { val: id }) });
  });
  estSec.appendChild(createArrayTogglePills(estateBindTarget, "upgrades", upSpecs, ["estate", "upgrades"], false, (id, isNowOn) => {
    commitEstateUpgradesIfProxy();
    if (isNowOn && id && typeof syncEstateUpgradeTitles === 'function') {
      syncEstateUpgradeTitles(saveData, [id]);
    } else {
      reconcileEstateUpgradeTitles(saveData);
    }
  }));
  body.appendChild(estSec);
}
