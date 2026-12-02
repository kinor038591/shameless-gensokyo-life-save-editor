// === 共用彈窗：主角隨身道具（含喜愛禮物懸停提示）與屋敷裝修升級 ===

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

function openPcAssetsModal() {
  openModal(L('modal.assets.title'), renderPcAssetsAndEstateModal);
}

function renderPcAssetsAndEstateModal(body) {
  const pc = saveData?.pc;

  const noteBanner = document.createElement('div');
  noteBanner.className = 'hint';
  noteBanner.innerHTML = L('modal.assets.note');
  body.appendChild(noteBanner);

  if (pc?.items) {
    const allItemKeys = new Set(Object.keys(pc.items));
    const categorizedIds = new Set([
      ...ITEM_CATEGORY_MAP.drug.ids,
      ...ITEM_CATEGORY_MAP.tool.ids,
      ...ITEM_CATEGORY_MAP.gift.ids
    ]);
    const itemLabelMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i.label]));

    const buildItemGroupBox = (titleKey, color, idsList) => {
      const sec = document.createElement('div');
      sec.style.marginBottom = '14px';
      sec.innerHTML = `<h4 style="color:${color}; margin:0 0 8px 0; border-bottom:1px solid #313244; padding-bottom:5px;">${L(titleKey)}</h4>`;
      const iGrid = document.createElement('div');
      iGrid.className = 'item-grid';
      idsList.forEach(id => {
        if (pc.items[id] === undefined && !itemLabelMap.has(id)) return;
        if (pc.items[id] === undefined) pc.items[id] = 0;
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

        row.appendChild(lbl);
        row.appendChild(createInput(pc.items, id, "number", null, null, false, ["pc", "items", id]));
        iGrid.appendChild(row);
      });
      sec.appendChild(iGrid);
      return sec;
    };

    const drugIds = ITEM_CATEGORY_MAP.drug.ids.filter(id => allItemKeys.has(id) || itemLabelMap.has(id));
    const toolIds = ITEM_CATEGORY_MAP.tool.ids.filter(id => allItemKeys.has(id) || itemLabelMap.has(id));
    const extraIds = [...allItemKeys].filter(id => !categorizedIds.has(id));
    const giftIds = [...new Set([...ITEM_CATEGORY_MAP.gift.ids.filter(id => allItemKeys.has(id) || itemLabelMap.has(id)), ...extraIds])];

    body.appendChild(buildItemGroupBox(ITEM_CATEGORY_MAP.drug.titleKey, ITEM_CATEGORY_MAP.drug.color, drugIds));
    body.appendChild(buildItemGroupBox(ITEM_CATEGORY_MAP.tool.titleKey, ITEM_CATEGORY_MAP.tool.color, toolIds));
    body.appendChild(buildItemGroupBox(ITEM_CATEGORY_MAP.gift.titleKey, ITEM_CATEGORY_MAP.gift.color, giftIds));
  }

  if (!saveData.estate) saveData.estate = { upgrades: [] };
  if (!Array.isArray(saveData.estate.upgrades)) saveData.estate.upgrades = [];

  const estSec = document.createElement('div');
  const estHead = document.createElement('div');
  estHead.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; border-bottom:1px solid #313244; padding-bottom:6px; margin-bottom:8px;';
  estHead.innerHTML = `<h4 style="color:#cba6f7; margin:0;">${L('modal.assets.estate_title')}</h4>`;

  const btnGrp = document.createElement('div');
  btnGrp.style.cssText = 'display:flex; gap:8px;';
  const allBtn = document.createElement('button');
  allBtn.className = 'small-btn'; allBtn.textContent = L('modal.assets.btn_all');
  allBtn.onclick = () => {
    saveData.estate.upgrades = [...new Set([...saveData.estate.upgrades, ...VERIFIED_UPGRADES.map(u => u.id)])];
    if (typeof syncEstateUpgradeTitles === 'function') syncEstateUpgradeTitles(saveData);
    notifyDataChanged();
  };
  const clrBtn = document.createElement('button');
  clrBtn.className = 'small-btn secondary'; clrBtn.textContent = L('modal.assets.btn_clear');
  clrBtn.onclick = () => { saveData.estate.upgrades = []; notifyDataChanged(); };
  btnGrp.appendChild(allBtn); btnGrp.appendChild(clrBtn);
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
  saveData.estate.upgrades.forEach(id => {
    if (!upSpecs.some(u => u.id === id)) upSpecs.push({ id, label: L('common.raw_val', { val: id }) });
  });
  estSec.appendChild(createArrayTogglePills(saveData.estate, "upgrades", upSpecs, ["estate", "upgrades"], false, (id, isNowOn) => {
    if (isNowOn && typeof syncEstateUpgradeTitles === 'function') syncEstateUpgradeTitles(saveData, [id]);
  }));
  body.appendChild(estSec);
}