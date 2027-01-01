// === 共用遊戲邏輯層：endings_logic.js（v0.6：結局系統純邏輯引擎，嚴格零 DOM／零全域視窗依賴／零 alert・confirm） ===
// 僅收錄已實檔鎖定之 11 組結局鍵名；完整官方圖鑑（女角 9 路線 × 12、組合・後宮 11 組、主人公 4 組）供實驗模式對照與簡易新增。

const VERIFIED_HERO_ENDINGS = {
  body_only:      { id: 'body_only',      labelKey: 'ending.hero.body_only',      fallback: '只有身體還記得' },
  suggested:      { id: 'suggested',      labelKey: 'ending.hero.suggested',      fallback: '暗示' },
  cheating_lover: { id: 'cheating_lover', labelKey: 'ending.hero.cheating_lover', fallback: '出軌的戀人' }
};

const VERIFIED_COMBO_ENDINGS = {
  'combo:mayohiga':  { id: 'combo:mayohiga',  labelKey: 'ending.combo.mayohiga',  fallback: '迷途之家', defaultIds: ['yukari', 'ran'] },
  'combo:childhood': { id: 'combo:childhood', labelKey: 'ending.combo.childhood', fallback: '青梅竹馬', defaultIds: ['reimu', 'marisa'] },
  'combo:barrier':   { id: 'combo:barrier',   labelKey: 'ending.combo.barrier',   fallback: '結界',     defaultIds: ['reimu', 'yukari'] },
  'combo:scarlet':   { id: 'combo:scarlet',   labelKey: 'ending.combo.scarlet',   fallback: '紅魔館',   defaultIds: ['meiling', 'sakuya'] }
};

const VERIFIED_PC_ENDINGS = {
  'pc:magnate':    { id: 'pc:magnate',    labelKey: 'ending.pc.magnate',    fallback: '聲名遠揚的大老爺' },
  'pc:two_faced':  { id: 'pc:two_faced',  labelKey: 'ending.pc.two_faced',  fallback: '背後的另一面' },
  'pc:full_hypno': { id: 'pc:full_hypno', labelKey: 'ending.pc.full_hypno', fallback: '完全催眠' },
  'pc:resolve':    { id: 'pc:resolve',    labelKey: 'ending.pc.resolve',    fallback: '解決異變' }
};

// 實機畫廊完整官方結局清單（女角 9 條路線、組合 9 組 ＋ 後宮 2 組、主人公 4 組；未鎖定鍵名者一律標記 verified: false）
const FULL_HERO_ENDING_ROUTES = [
  { id: 'marriage',       verified: false, keySuffix: null,             variants: 2, labelKey: 'ending.route.marriage',      fallback: '結婚',           noteKey: 'ending.unverified.marriage_note', noteFallback: '實測鍵名非 marriage，尚待實檔鎖定（含 2 支線）' },
  { id: 'fwb',            verified: false, keySuffix: null,             variants: 1, labelKey: 'ending.route.fwb',           fallback: '炮友' },
  { id: 'body_only',      verified: true,  keySuffix: 'body_only',      variants: 1, labelKey: 'ending.hero.body_only',      fallback: '只有身體還記得' },
  { id: 'submit',         verified: false, keySuffix: null,             variants: 1, labelKey: 'ending.route.submit',        fallback: '服從' },
  { id: 'threat',         verified: false, keySuffix: null,             variants: 1, labelKey: 'ending.route.threat',        fallback: '威脅' },
  { id: 'suggested',      verified: true,  keySuffix: 'suggested',      variants: 1, labelKey: 'ending.hero.suggested',      fallback: '暗示' },
  { id: 'ntr',            verified: false, keySuffix: null,             variants: 1, labelKey: 'ending.route.ntr',           fallback: '被寢取',         noteKey: 'ending.unverified.ntr_note', noteFallback: '舊版實檔曾見 <hero>:ntr.<man> 格式，正式版尚待實檔確認' },
  { id: 'cheating_lover', verified: true,  keySuffix: 'cheating_lover', variants: 1, labelKey: 'ending.hero.cheating_lover', fallback: '出軌的戀人' },
  { id: 'cuckoo',         verified: false, keySuffix: null,             variants: 1, labelKey: 'ending.route.cuckoo',        fallback: '托卵' }
];

const FULL_COMBO_ENDING_ROUTES = [
  { id: 'shrine',           verified: false, key: null,              kind: 'combo', variants: 6, labelKey: 'ending.combo.shrine',     fallback: '博麗神社' },
  { id: 'forest',           verified: false, key: null,              kind: 'combo', variants: 6, labelKey: 'ending.combo.forest',     fallback: '魔法森林' },
  { id: 'combo:mayohiga',   verified: true,  key: 'combo:mayohiga',  kind: 'combo', variants: 6, labelKey: 'ending.combo.mayohiga',   fallback: '迷途之家', defaultIds: ['yukari', 'ran'] },
  { id: 'village',          verified: false, key: null,              kind: 'combo', variants: 6, labelKey: 'ending.combo.village',    fallback: '人間之里' },
  { id: 'combo:childhood',  verified: true,  key: 'combo:childhood', kind: 'combo', variants: 6, labelKey: 'ending.combo.childhood',  fallback: '青梅竹馬', defaultIds: ['reimu', 'marisa'] },
  { id: 'miko',             verified: false, key: null,              kind: 'combo', variants: 6, labelKey: 'ending.combo.miko',       fallback: '巫女' },
  { id: 'combo:barrier',    verified: true,  key: 'combo:barrier',   kind: 'combo', variants: 6, labelKey: 'ending.combo.barrier',    fallback: '結界',     defaultIds: ['reimu', 'yukari'] },
  { id: 'combo:scarlet',    verified: true,  key: 'combo:scarlet',   kind: 'combo', variants: 6, labelKey: 'ending.combo.scarlet',    fallback: '紅魔館',   defaultIds: ['meiling', 'sakuya'] },
  { id: 'kappa_mage',       verified: false, key: null,              kind: 'combo', variants: 6, labelKey: 'ending.combo.kappa_mage', fallback: '河童與魔法使' },
  { id: 'manor_four',       verified: false, key: null,              kind: 'harem', variants: 6, labelKey: 'ending.harem.manor_four', fallback: '宅邸的四人' },
  { id: 'man_harem',        verified: false, key: null,              kind: 'harem', variants: 1, labelKey: 'ending.harem.man_harem',  fallback: '房客的後宮' }
];

const FULL_PC_ENDING_ROUTES = [
  { id: 'pc:magnate',    verified: true, key: 'pc:magnate',    variants: 1, labelKey: 'ending.pc.magnate',    fallback: '聲名遠揚的大老爺' },
  { id: 'pc:two_faced',  verified: true, key: 'pc:two_faced',  variants: 1, labelKey: 'ending.pc.two_faced',  fallback: '背後的另一面' },
  { id: 'pc:full_hypno', verified: true, key: 'pc:full_hypno', variants: 1, labelKey: 'ending.pc.full_hypno', fallback: '完全催眠' },
  { id: 'pc:resolve',    verified: true, key: 'pc:resolve',    variants: 1, labelKey: 'ending.pc.resolve',    fallback: '解決異變' }
];

const VERIFIED_ENDS_TRACK_SPECS = {
  magnate_since: { id: 'magnate_since', labelKey: 'ending.track.magnate_since', fallback: '大老爺路線累計起始天數' }
};

function _endL(key, fallback, vars = null) {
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

function _endDeepClone(val) {
  if (val === null || val === undefined || typeof val !== 'object') return val;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(val); } catch (_) {}
  }
  return JSON.parse(JSON.stringify(val));
}

function _endGetHeroKeys(root) {
  if (typeof getAllHeroineIds === 'function') {
    return getAllHeroineIds(root, { presentOnly: true });
  }
  if (typeof getAllHeroineKeys === 'function') {
    return getAllHeroineKeys(root);
  }
  return Object.keys(root?.heroines || {});
}

function resolveEndingDisplayMeta(endKey, info = null, root = null) {
  const key = String(endKey || '').trim();
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const heroKeys = _endGetHeroKeys(r);
  const heroSet = new Set(heroKeys);
  const obj = (info && typeof info === 'object' && !Array.isArray(info)) ? info : {};
  const dayNum = Number(obj.day);
  const day = (Number.isFinite(dayNum) && dayNum > 0) ? Math.floor(dayNum) : 0;

  let slot = 'combo';
  let category = 'other';
  let heroKey = '';
  let suffix = '';
  let verified = false;
  let title = key;
  let defaultIds = [];

  if (Object.prototype.hasOwnProperty.call(VERIFIED_PC_ENDINGS, key)) {
    const spec = VERIFIED_PC_ENDINGS[key];
    slot = 'pc';
    category = 'pc';
    suffix = key.slice(3);
    verified = true;
    title = _endL(spec.labelKey, spec.fallback);
  } else if (Object.prototype.hasOwnProperty.call(VERIFIED_COMBO_ENDINGS, key)) {
    const spec = VERIFIED_COMBO_ENDINGS[key];
    slot = 'combo';
    category = 'combo';
    suffix = key.slice(6);
    verified = true;
    title = _endL(spec.labelKey, spec.fallback);
    defaultIds = spec.defaultIds.slice();
  } else if (key.startsWith('pc:')) {
    slot = 'pc';
    category = 'pc';
    suffix = key.slice(3);
    title = suffix || key;
  } else if (key.startsWith('combo:') || key.startsWith('harem:') || key.startsWith('man:')) {
    slot = 'combo';
    category = 'combo';
    const idx = key.indexOf(':');
    suffix = idx >= 0 ? key.slice(idx + 1) : key;
    title = suffix || key;
  } else {
    const idx = key.indexOf(':');
    if (idx > 0) {
      const pref = key.slice(0, idx);
      const rest = key.slice(idx + 1);
      if (heroSet.has(pref)) {
        slot = pref;
        category = 'hero';
        heroKey = pref;
        suffix = rest;
        defaultIds = [pref];
        if (Object.prototype.hasOwnProperty.call(VERIFIED_HERO_ENDINGS, rest)) {
          const spec = VERIFIED_HERO_ENDINGS[rest];
          verified = true;
          title = _endL(spec.labelKey, spec.fallback);
        } else {
          title = rest || key;
        }
      } else {
        slot = 'combo';
        category = 'other';
        suffix = rest;
        title = key;
      }
    }
  }

  const ids = Array.isArray(obj.ids) && obj.ids.length > 0
    ? obj.ids.map(x => String(x || '').trim()).filter(Boolean)
    : defaultIds;

  const extraFields = {};
  Object.entries(obj).forEach(([k, v]) => {
    if (k !== 'day' && k !== 'ids') extraFields[k] = v;
  });

  return {
    endKey: key,
    slot,
    category,
    heroKey,
    suffix,
    verified,
    title,
    day,
    ids,
    extraFields
  };
}

function isEndingSeenInProgress(endKey, prog = null) {
  const p = prog !== undefined ? prog : (typeof progressData !== 'undefined' ? progressData : null);
  if (!p || typeof p !== 'object') return null;
  const key = String(endKey || '').trim();
  if (!key) return false;
  if (p.gallery && typeof p.gallery === 'object' && Boolean(p.gallery[key])) return true;
  if (p.records && typeof p.records === 'object' && Boolean(p.records[`end.${key}`])) return true;
  return false;
}

function getEndingsCount(root = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r || !r.ends || typeof r.ends !== 'object' || Array.isArray(r.ends)) return 0;
  return Object.keys(r.ends).length;
}

function getEndingsOverviewData(root = null, prog = null, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const p = prog !== undefined ? prog : (typeof progressData !== 'undefined' ? progressData : null);
  const ir = initRoot !== undefined ? initRoot : (typeof initialSaveData !== 'undefined' ? initialSaveData : null);

  const heroKeys = _endGetHeroKeys(r);
  const progressLoaded = Boolean(p && typeof p === 'object');
  const slots = {};

  heroKeys.forEach(hk => {
    slots[hk] = { slotId: hk, kind: 'hero', items: [], total: 0, unseen: 0 };
  });
  slots.combo = { slotId: 'combo', kind: 'combo', items: [], total: 0, unseen: 0 };
  slots.pc = { slotId: 'pc', kind: 'pc', items: [], total: 0, unseen: 0 };

  const endsObj = (r && r.ends && typeof r.ends === 'object' && !Array.isArray(r.ends)) ? r.ends : {};
  const initEndsObj = (ir && ir.ends && typeof ir.ends === 'object' && !Array.isArray(ir.ends)) ? ir.ends : {};

  const allItems = [];
  let verifiedCount = 0;
  let unknownCount = 0;
  let seenCount = 0;
  let unseenCount = 0;

  Object.entries(endsObj).forEach(([endKey, info]) => {
    const meta = resolveEndingDisplayMeta(endKey, info, r);
    const seen = isEndingSeenInProgress(endKey, p);
    const item = {
      ...meta,
      seen,
      inInitial: Object.prototype.hasOwnProperty.call(initEndsObj, endKey)
    };
    if (meta.verified) verifiedCount++;
    else unknownCount++;
    if (seen === true) seenCount++;
    else if (seen === false) unseenCount++;

    if (!slots[meta.slot]) {
      slots[meta.slot] = { slotId: meta.slot, kind: meta.category, items: [], total: 0, unseen: 0 };
    }
    slots[meta.slot].items.push(item);
    slots[meta.slot].total++;
    if (seen === false) slots[meta.slot].unseen++;
    allItems.push(item);
  });

  const sortEndingItems = (list) => {
    list.sort((a, b) => (a.day - b.day) || a.endKey.localeCompare(b.endKey));
  };
  Object.values(slots).forEach(sl => sortEndingItems(sl.items));
  sortEndingItems(allItems);

  const removedItems = [];
  Object.entries(initEndsObj).forEach(([endKey, info]) => {
    if (!Object.prototype.hasOwnProperty.call(endsObj, endKey)) {
      const meta = resolveEndingDisplayMeta(endKey, info, r);
      removedItems.push({ ...meta, seen: isEndingSeenInProgress(endKey, p) });
    }
  });
  sortEndingItems(removedItems);

  const trackObj = (r && r.ends_track && typeof r.ends_track === 'object' && !Array.isArray(r.ends_track))
    ? r.ends_track
    : {};
  const trackItems = Object.entries(trackObj).map(([tk, tv]) => {
    const spec = VERIFIED_ENDS_TRACK_SPECS[tk];
    return {
      key: tk,
      value: tv,
      verified: Boolean(spec),
      label: spec ? _endL(spec.labelKey, spec.fallback) : tk
    };
  });

  return {
    heroKeys,
    totalCount: allItems.length,
    verifiedCount,
    unknownCount,
    progressLoaded,
    seenCount,
    unseenCount,
    slots,
    allItems,
    removedItems,
    trackItems
  };
}

// 取得指定分類之官方完整結局圖鑑（供實驗模式呈現：已達成／已鎖定可新增／未收錄佔位卡）
function getFullEndingCatalogForSlot(slotId, root = null, prog = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const p = prog !== undefined ? prog : (typeof progressData !== 'undefined' ? progressData : null);
  const endsObj = (r && r.ends && typeof r.ends === 'object' && !Array.isArray(r.ends)) ? r.ends : {};
  const matchedKeys = new Set();

  const buildUnverifiedNote = (spec) => (
    spec.noteKey ? _endL(spec.noteKey, spec.noteFallback || '') : ''
  );

  let kind = 'hero';
  let routes = [];

  if (slotId === 'combo') {
    kind = 'combo';
    routes = FULL_COMBO_ENDING_ROUTES.map(spec => {
      const targetKey = spec.verified ? spec.key : '';
      const info = targetKey && Object.prototype.hasOwnProperty.call(endsObj, targetKey) ? endsObj[targetKey] : null;
      if (info) matchedKeys.add(targetKey);
      return {
        id: spec.id,
        kind: spec.kind || 'combo',
        title: _endL(spec.labelKey, spec.fallback),
        verified: Boolean(spec.verified),
        targetKey,
        defaultIds: Array.isArray(spec.defaultIds) ? spec.defaultIds.slice() : [],
        variants: spec.variants || 1,
        note: buildUnverifiedNote(spec),
        achieved: Boolean(info),
        day: info ? (Math.floor(Number(info.day)) || 0) : 0,
        ids: info && Array.isArray(info.ids) ? info.ids.slice() : (spec.defaultIds || []),
        seen: targetKey && info ? isEndingSeenInProgress(targetKey, p) : null
      };
    });
  } else if (slotId === 'pc') {
    kind = 'pc';
    routes = FULL_PC_ENDING_ROUTES.map(spec => {
      const targetKey = spec.key;
      const info = Object.prototype.hasOwnProperty.call(endsObj, targetKey) ? endsObj[targetKey] : null;
      if (info) matchedKeys.add(targetKey);
      return {
        id: spec.id,
        kind: 'pc',
        title: _endL(spec.labelKey, spec.fallback),
        verified: true,
        targetKey,
        defaultIds: [],
        variants: spec.variants || 1,
        note: '',
        achieved: Boolean(info),
        day: info ? (Math.floor(Number(info.day)) || 0) : 0,
        ids: [],
        seen: info ? isEndingSeenInProgress(targetKey, p) : null
      };
    });
  } else {
    kind = 'hero';
    routes = FULL_HERO_ENDING_ROUTES.map(spec => {
      const targetKey = (spec.verified && spec.keySuffix) ? `${slotId}:${spec.keySuffix}` : '';
      const info = targetKey && Object.prototype.hasOwnProperty.call(endsObj, targetKey) ? endsObj[targetKey] : null;
      if (info) matchedKeys.add(targetKey);
      return {
        id: spec.id,
        kind: 'hero',
        title: _endL(spec.labelKey, spec.fallback),
        verified: Boolean(spec.verified),
        targetKey,
        defaultIds: [slotId],
        variants: spec.variants || 1,
        note: buildUnverifiedNote(spec),
        achieved: Boolean(info),
        day: info ? (Math.floor(Number(info.day)) || 0) : 0,
        ids: [slotId],
        seen: targetKey && info ? isEndingSeenInProgress(targetKey, p) : null
      };
    });
  }

  // 收集同分類中不在已鎖定表內之其他實檔條目（如未知鍵或動態鍵）
  const extraAchieved = [];
  Object.entries(endsObj).forEach(([ek, info]) => {
    if (matchedKeys.has(ek)) return;
    const meta = resolveEndingDisplayMeta(ek, info, r);
    if (meta.slot === slotId) {
      extraAchieved.push({ ...meta, seen: isEndingSeenInProgress(ek, p) });
    }
  });
  extraAchieved.sort((a, b) => (a.day - b.day) || a.endKey.localeCompare(b.endKey));

  return { slotId, kind, routes, extraAchieved };
}

function addEndingEntry(root, endKey, opts = {}) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const key = String(endKey || '').trim();
  if (!r || typeof r !== 'object' || !key) return { ok: false, reason: 'invalid_key' };

  const rawDay = Number(opts.day);
  const fallbackDay = Math.max(1, Math.floor(Number(r.day) || 1));
  const day = (Number.isFinite(rawDay) && rawDay >= 1) ? Math.min(9999, Math.floor(rawDay)) : fallbackDay;

  if (!r.ends || typeof r.ends !== 'object' || Array.isArray(r.ends)) {
    r.ends = {};
  }
  const existed = Object.prototype.hasOwnProperty.call(r.ends, key);
  const entry = { day };

  let ids = Array.isArray(opts.ids)
    ? opts.ids.map(x => String(x || '').trim()).filter(Boolean)
    : [];
  if (ids.length === 0 && Object.prototype.hasOwnProperty.call(VERIFIED_COMBO_ENDINGS, key)) {
    ids = VERIFIED_COMBO_ENDINGS[key].defaultIds.slice();
  }
  if (ids.length > 0 && (key.startsWith('combo:') || key.startsWith('harem:') || ids.length > 1)) {
    entry.ids = ids;
  }

  r.ends[key] = entry;
  return { ok: true, key, existed, entry };
}

function deleteEndingEntry(root, endKey, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot !== undefined ? initRoot : (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const key = String(endKey || '').trim();
  if (!r || !key || !r.ends || typeof r.ends !== 'object') return false;
  if (!Object.prototype.hasOwnProperty.call(r.ends, key)) return false;
  delete r.ends[key];
  if (Object.keys(r.ends).length === 0 && ir?.ends === undefined) {
    delete r.ends;
  }
  return true;
}

function restoreEndingEntry(root, endKey, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot !== undefined ? initRoot : (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const key = String(endKey || '').trim();
  if (!r || !key || !ir?.ends || !Object.prototype.hasOwnProperty.call(ir.ends, key)) return false;
  if (!r.ends || typeof r.ends !== 'object' || Array.isArray(r.ends)) {
    r.ends = {};
  }
  r.ends[key] = _endDeepClone(ir.ends[key]);
  return true;
}

function getHeroineSwimlaneEndings(root, hKey) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const hk = String(hKey || '').trim();
  if (!r || !hk || !r.ends || typeof r.ends !== 'object') return [];
  const out = [];
  Object.entries(r.ends).forEach(([endKey, info]) => {
    const meta = resolveEndingDisplayMeta(endKey, info, r);
    if (meta.day <= 0) return;
    const matchHero = meta.heroKey === hk || (Array.isArray(meta.ids) && meta.ids.includes(hk));
    if (!matchHero) return;
    out.push({
      endKey: meta.endKey,
      day: meta.day,
      title: meta.title,
      verified: meta.verified,
      isCombo: meta.category === 'combo' || (meta.ids.length > 1),
      ids: meta.ids
    });
  });
  out.sort((a, b) => (a.day - b.day) || a.endKey.localeCompare(b.endKey));
  return out;
}
