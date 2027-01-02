// === 靜態資料與選項定義（ver 1.00 / 1.01 · Save v54 結構，雙域正交遊戲資料鍵名由 lang_*.js 提供） ===

const _T = (k) => (window.ACTIVE_LANG && window.ACTIVE_LANG[k]) || (typeof LANG_ZH_TW !== 'undefined' && LANG_ZH_TW[k]) || k;

// 選填說明安全查詢：字典無對應鍵時回傳空字串（避免把鍵名誤當提示顯示，由元件自動回退顯示存檔鍵值）
const _T_OPT = (k) => {
  if (window.ACTIVE_LANG && Object.prototype.hasOwnProperty.call(window.ACTIVE_LANG, k)) {
    return String(window.ACTIVE_LANG[k] || '').trim();
  }
  if (typeof LANG_ZH_TW !== 'undefined' && Object.prototype.hasOwnProperty.call(LANG_ZH_TW, k)) {
    return String(LANG_ZH_TW[k] || '').trim();
  }
  return '';
};

const _buildPills = (prefix, vals) => vals.map(val => ({
  val,
  label: _T(`${prefix}.${val}`),
  desc: _T_OPT(`${prefix}.${val}.desc`)
}));

const _buildOpts = (prefix, vals) => vals.map(val => ({
  val,
  label: _T(`${prefix}.${val === "" ? "empty" : val}`)
}));

const _buildTalents = (prefix, ids) => ids.map(id => ({
  id,
  label: _T(`${prefix}.${id}`),
  desc: _T_OPT(`${prefix}.${id}.desc`)
}));

const _buildFlags = (prefix, props) => props.map(prop => ({
  prop,
  label: _T(`${prefix}.${prop}`),
  tooltip: _T_OPT(`${prefix}.${prop}.tip`)
}));

const _buildDict = (prefix, keys) => Object.fromEntries(keys.map(k => [k, _T(`${prefix}.${k}`)]));

const POWER_STAT_MAP = { weak: 10, mid: 50, strong: 90, strongest: 100 };

// 女角日薪（由 heroine_registry.js 單一事實來源衍生）
const HEROINE_DAILY_INCOME = (typeof getHeroineDailyIncomeMap === 'function')
  ? getHeroineDailyIncomeMap()
  : {
      reimu: 10, marisa: 12, mokou: 12, kasen: 20, alice: 22, meiling: 22,
      sanae: 25, keine: 30, ran: 35, nitori: 40, sakuya: 50, yukari: 60
    };

const _PILL_OPTION_DEFS = {
  difficulty: ["rule.difficulty", ["very_easy", "easy", "normal", "hard", "very_hard"]],
  pattern: ["man.field.pattern", ["naive", "chara", "pushy", "femboy"]],
  power: ["man.field.power", ["weak", "mid", "strong", "strongest"]],
  size: ["man.field.size", ["tiny", "small", "large", "huge"]],
  cum_speed: ["man.field.cum_speed", ["early", "normal", "late"]],
  fertility: ["hero.field.fertility", ["off", "low", "normal", "high", "certain"]],
  // 房客（男角）6 軸（ver 1.00 / 1.01 · Save v54 完整 29 項官方順序）
  m_taste_trait: ["man.axes.taste_trait", ["quiet", "bold", "shy", "devoted", "fickle", "sensitive", "lusty"]],
  m_taste_scene: ["man.axes.taste_scene", ["taken", "single", "lonely", "estranged", "green", "developed"]],
  m_approach: ["man.axes.approach", ["court", "body", "prey", "force", "threat"]],
  m_keep: ["man.axes.keep", ["devoted", "harem", "body_only", "toss"]],
  m_stance: ["man.axes.stance", ["normal", "hide", "flaunt", "possessive"]],
  roughness: ["man.axes.roughness", ["gentle", "normal", "rough"]],
  // 女主角個性 9 維（ver 1.00 / 1.01 · Save v54 官方由左至右順序）
  h_sociability: ["hero.traits.sociability", ["aloof", "reserved", "sociable", "outgoing"]],
  h_chastity: ["hero.traits.chastity", ["anyone", "loose", "moody", "lover_only", "cautious"]],
  h_fickleness: ["hero.traits.fickleness", ["devoted", "careful", "easy", "fickle"]],
  h_jealousy: ["hero.traits.jealousy", ["indifferent", "easygoing", "jealous", "possessive"]],
  h_initiative: ["hero.traits.initiative", ["passive", "modest", "active", "aggressive"]],
  h_sensitivity: ["hero.traits.sensitivity", ["dull", "slightly_dull", "sensitive", "very_sensitive"]],
  h_loneliness: ["hero.traits.loneliness", ["fine", "sometimes", "lonely", "needy"]],
  h_libido: ["hero.traits.libido", ["low", "modest", "high", "insatiable"]],
  h_shyness: ["hero.traits.shyness", ["shy", "normal", "bold", "exhibitionist"]]
};

const PILL_OPTIONS = Object.fromEntries(
  Object.entries(_PILL_OPTION_DEFS).map(([k, [prefix, vals]]) => [k, _buildPills(prefix, vals)])
);

// 幻想鄉 8 大區域標籤（裝飾圖示由 map_data.js 的 MAP_ZONE_ICONS 單一來源提供）
function getMapZoneLabel(zoneId, withIcon = true) {
  const rawName = (typeof L === 'function' ? L(`map.zone.${zoneId}`) : _T(`map.zone.${zoneId}`));
  const icon = (typeof MAP_ZONE_ICONS !== 'undefined' && MAP_ZONE_ICONS[zoneId]) || '';
  if (!withIcon) {
    return (icon && rawName.startsWith(`${icon} `)) ? rawName.slice(icon.length + 1) : rawName;
  }
  if (!icon || rawName.startsWith(`${icon} `) || rawName.startsWith(icon)) return rawName;
  return `${icon} ${rawName}`;
}

// 由 map_data.js 的 MAP_ZONES_DEF 單一來源動態衍生 8 區 49 房清單
const _MAP_LOCATION_PAIRS = (() => {
  if (typeof MAP_ZONES_DEF === 'undefined' || !Array.isArray(MAP_ZONES_DEF)) return [];
  const zoneById = Object.fromEntries(MAP_ZONES_DEF.map(z => [z.id, z]));
  const orderedIds = (typeof MAP_ZONE_DISPLAY_ORDER !== 'undefined' && Array.isArray(MAP_ZONE_DISPLAY_ORDER))
    ? [...MAP_ZONE_DISPLAY_ORDER, ...MAP_ZONES_DEF.map(z => z.id).filter(id => !MAP_ZONE_DISPLAY_ORDER.includes(id))]
    : MAP_ZONES_DEF.map(z => z.id);
  const pairs = [];
  orderedIds.forEach(zId => {
    const z = zoneById[zId];
    if (!z || !Array.isArray(z.rooms)) return;
    z.rooms.forEach(r => {
      if (r?.id) pairs.push([z.id, r.id]);
    });
  });
  return pairs;
})();

// 12 位女角順序與姓名（順序由 heroine_registry.js 單一事實來源衍生，未知新女角支援動態字典與存檔顯示名回退）
const HEROINE_IDS = (typeof getHeroineRegistryList === 'function')
  ? getHeroineRegistryList().map(entry => entry.id)
  : [
      "reimu", "marisa", "sanae", "sakuya",
      "yukari", "ran", "alice", "kasen",
      "keine", "mokou", "nitori", "meiling"
    ];
const HEROINE_NAMES = _buildDict("hero.name.full", HEROINE_IDS);
const HEROINE_SHORT_NAMES = _buildDict("hero.name.short", HEROINE_IDS);

function getHeroineName(hKey, shortOnly = false) {
  if (shortOnly) {
    if (HEROINE_SHORT_NAMES[hKey]) return HEROINE_SHORT_NAMES[hKey];
    if (HEROINE_NAMES[hKey]) return HEROINE_NAMES[hKey];
  } else if (HEROINE_NAMES[hKey]) {
    return HEROINE_NAMES[hKey];
  }
  const key = String(hKey || '');
  if (!key) return '';
  if (shortOnly) {
    const dynShort = _T(`hero.name.short.${key}`);
    if (dynShort && dynShort !== `hero.name.short.${key}`) return dynShort;
  }
  const dynFull = _T(`hero.name.full.${key}`);
  if (dynFull && dynFull !== `hero.name.full.${key}`) return dynFull;
  const saveDisp = (typeof saveData !== 'undefined' && saveData?.content?.heroines?.[key]) || '';
  if (typeof saveDisp === 'string' && saveDisp.trim()) return saveDisp.trim();
  return key;
}

// 雙向關係狀態單一來源（VERIFIED_OPTIONS.relation 直接共用，避免重複維護）
const _REL_LABEL_KEYS = [
  "stranger", "friend", "crush", "lover", "wavering", "quarrel", "ex", "hate", "coerced", "submit"
];
const REL_LABELS = _buildDict("side.rel", _REL_LABEL_KEYS);

const _SLOT_OPT_KEYS = ["early", "morning", "noon", "evening", "night", "late"];
const _LEND_LEVEL_OPT_KEYS = ["all", "condom", "oral", "none"];

const VERIFIED_OPTIONS = {
  slot: _buildOpts("slot", _SLOT_OPT_KEYS),
  difficulty: PILL_OPTIONS.difficulty.map(o => ({ val: o.val, label: o.label })),
  fertility: PILL_OPTIONS.fertility.map(o => ({ val: o.val, label: o.label })),
  lend_level: _buildOpts("side.field.lend_level", _LEND_LEVEL_OPT_KEYS),
  relation: Object.entries(REL_LABELS).map(([val, label]) => ({ val, label })),
  get target_heroine() {
    const ids = (typeof getAllHeroineKeys === 'function' && typeof saveData !== 'undefined' && saveData?.heroines)
      ? getAllHeroineKeys(saveData)
      : ((typeof getAllHeroineIds === 'function') ? getAllHeroineIds(typeof saveData !== 'undefined' ? saveData : null) : HEROINE_IDS);
    const emptyLabel = (typeof L === 'function') ? L("man.field.target.empty") : _T("man.field.target.empty");
    return [
      { val: "", label: emptyLabel },
      ...ids.map(id => ({ val: id, label: getHeroineName(id, true) }))
    ];
  },
  get permanent_room() {
    const emptyLabel = (typeof L === 'function') ? L("map.permanent_room.empty") : _T("map.permanent_room.empty");
    const pcLabel = (typeof L === 'function') ? L("map.permanent_room.room_pc") : _T("map.permanent_room.room_pc");
    const ids = [
      "room_1", "room_2", "room_3", "room_4", "room_5", "room_pc",
      "nagaya_room_1", "nagaya_room_2", "nagaya_room_3", "nagaya_room_4", "nagaya_room_5"
    ];
    return [
      { val: "", label: emptyLabel },
      ...ids.map(rId => {
        if (rId === "room_pc") return { val: rId, label: pcLabel };
        const dynLbl = (typeof formatDynamicRoomLabel === 'function')
          ? formatDynamicRoomLabel(rId, { withBuildingPrefix: true })
          : _T(`map.permanent_room.${rId}`);
        return { val: rId, label: dynLbl };
      })
    ];
  },
  get map_location() {
    return _MAP_LOCATION_PAIRS.map(([zId, rId]) => {
      const rLbl = (typeof formatDynamicRoomLabel === 'function')
        ? formatDynamicRoomLabel(rId, { withBuildingPrefix: false })
        : _T(`map.room.${rId}`);
      return {
        val: rId,
        label: `${getMapZoneLabel(zId, true)}｜${rLbl}`
      };
    });
  },
  size: PILL_OPTIONS.size.map(o => ({ val: o.val, label: o.label })),
  cum_speed: PILL_OPTIONS.cum_speed.map(o => ({ val: o.val, label: o.label })),
  pattern: PILL_OPTIONS.pattern.map(o => ({ val: o.val, label: o.label })),
  power: PILL_OPTIONS.power.map(o => ({ val: o.val, label: o.label })),
  m_taste_trait: PILL_OPTIONS.m_taste_trait.map(o => ({ val: o.val, label: o.label })),
  m_taste_scene: PILL_OPTIONS.m_taste_scene.map(o => ({ val: o.val, label: o.label })),
  m_approach: PILL_OPTIONS.m_approach.map(o => ({ val: o.val, label: o.label })),
  m_keep: PILL_OPTIONS.m_keep.map(o => ({ val: o.val, label: o.label })),
  m_stance: PILL_OPTIONS.m_stance.map(o => ({ val: o.val, label: o.label })),
  roughness: PILL_OPTIONS.roughness.map(o => ({ val: o.val, label: o.label }))
};

// 保留供舊版 Blueprint JSON 單向匯入濾除已廢除之 5 項舊素質
const LEGACY_REMOVED_MEN_TALENT_IDS = new Set([
  "womanizer", "buys_sex", "backs_off", "elope", "lend_demand"
]);

// ver 1.00 / 1.01 官方男角與主角共用 8 項素質（與遊戲開局設定完全對齊）
const OFFICIAL_MEN_TALENT_IDS = [
  "leads", "wants_led", "ntr_hobby",
  "grow_charm", "grow_stealth", "grow_vitality", "grow_skill", "potent"
];

// 舊版殘留之 3 項男角素質（遊戲已整合至行為六軸 approach: force / threat；若存檔原帶則保留顯示並標註，不參與新建與重骰）
const LEGACY_MEN_TALENT_IDS = ["night_raid", "ply_drink", "blackmail"];
const LEGACY_MEN_TALENT_SET = new Set(LEGACY_MEN_TALENT_IDS);

const OFFICIAL_MEN_TALENTS = _buildTalents("man.talent", OFFICIAL_MEN_TALENT_IDS);
const LEGACY_MEN_TALENTS = _buildTalents("man.talent", LEGACY_MEN_TALENT_IDS);

// 全男角素質查表清單（官方 8 項 ＋ 舊版殘留 3 項，供名稱顯示與舊檔兼容共用）
const VERIFIED_MEN_TALENTS = [...OFFICIAL_MEN_TALENTS, ...LEGACY_MEN_TALENTS];

// 20 項女角先天素質（補齊 ver 1.00 / 1.01 實檔確認之 weak_drinker）
const _INNATE_HEROINE_TALENT_IDS = [
  "money_weak", "drinker", "weak_drinker", "strong_drinker", "flirty", "night_owl", "danger_heat",
  "guiltless", "temperamental", "dependent", "crybaby", "shy_stranger", "cool", "serious",
  "pushover", "wants_led", "drifter", "leads", "serves", "solo_prone"
];
const INNATE_HEROINE_TALENTS = _buildTalents("hero.talent.innate", _INNATE_HEROINE_TALENT_IDS);

// 女主角官方 3 套性格類型預設（對應遊戲內「性格類型」，僅局部覆寫官方欄位）
const HEROINE_OFFICIAL_PERSONALITY_PRESETS = [
  {
    id: "devoted",
    labelKey: "hero.preset.devoted",
    traits: { chastity: "lover_only", fickleness: "devoted", jealousy: "jealous" }
  },
  {
    id: "swayed",
    labelKey: "hero.preset.swayed",
    traits: { chastity: "moody", fickleness: "fickle", initiative: "active", sensitivity: "sensitive", loneliness: "needy" }
  },
  {
    id: "slutty",
    labelKey: "hero.preset.slutty",
    traits: { chastity: "loose", fickleness: "easy", jealousy: "indifferent", initiative: "aggressive", libido: "insatiable" }
  }
];

// 主角與男房客外觀剪影群組（24 款官方剪影 ＋ 預設 "" ＋ 自訂圖片 own:<16hex>）
const ART_PRESET_GROUPS = [
  { group: "chara",  prefix: "man:chara:",  count: 4 },
  { group: "naive",  prefix: "man:naive:",  count: 4 },
  { group: "pushy",  prefix: "man:pushy:",  count: 4 },
  { group: "femboy", prefix: "man:femboy:", count: 4 },
  { group: "extra",  prefix: "free:extra:", count: 8 }
];

const ART_PRESET_IDS = ART_PRESET_GROUPS.flatMap(g =>
  Array.from({ length: g.count }, (_, idx) => `${g.prefix}${idx + 1}`)
);

function formatArtDisplayLabel(artVal) {
  const raw = String(artVal ?? "").trim();
  const tr = (k, fb, vars = null) => {
    let s = (typeof L === "function") ? L(k, vars) : _T(k);
    if (!s || s === k) {
      s = fb;
      if (vars) Object.entries(vars).forEach(([vk, vv]) => { s = s.replaceAll(`{${vk}}`, String(vv)); });
    }
    return s;
  };
  if (!raw) return tr("art.default", "預設（隨體格／類型）");
  if (raw.startsWith("own:")) {
    return tr("art.own_badge", "自訂圖片 ({id})", { id: raw.slice(4) });
  }
  const mMan = /^man:(chara|naive|pushy|femboy):(\d+)$/.exec(raw);
  if (mMan) {
    const grpLbl = tr(`art.group.${mMan[1]}`, mMan[1]);
    return `${grpLbl} ${mMan[2]}`;
  }
  const mExtra = /^free:extra:(\d+)$/.exec(raw);
  if (mExtra) {
    const grpLbl = tr("art.group.extra", "額外");
    return `${grpLbl} ${mExtra[1]}`;
  }
  return raw;
}

function getArtPresetOptions() {
  return [
    { val: "", label: formatArtDisplayLabel("") },
    ...ART_PRESET_IDS.map(id => ({ val: id, label: `${formatArtDisplayLabel(id)} (${id})` }))
  ];
}

// 13 項女角後天／敏感素質（含實檔確認之 distrust；其中 motherly / sensitive_* 部分新女角開局即跨池持有）
const _ACQUIRED_HEROINE_TALENT_IDS = [
  "sensitive_mouth", "sensitive_breast", "sensitive_pussy", "lewd", "creampie_lover",
  "cheater", "motherly", "tells_all", "exhibitionist", "milk", "seducer", "sells_body", "distrust"
];
const ACQUIRED_HEROINE_TALENTS = _buildTalents("hero.talent.acq", _ACQUIRED_HEROINE_TALENT_IDS);
(() => {
  const d = ACQUIRED_HEROINE_TALENTS.find(t => t.id === "distrust");
  if (d) {
    if (!d.label || d.label === "hero.talent.acq.distrust") d.label = "不信任男性";
    if (!d.desc || d.desc === "hero.talent.acq.distrust.desc") d.desc = "因遭強迫等經歷而對男性產生戒心與不信任。";
  }
})();

// 允許女角開局範本持有但歸屬於後天／敏感池的跨池素質（供設計表與藍圖去重並保留開局設定）
const CROSS_POOL_INNATE_TALENT_IDS = ["motherly", "sensitive_mouth", "sensitive_breast", "sensitive_pussy"];
const CROSS_POOL_INNATE_TALENT_SET = new Set(CROSS_POOL_INNATE_TALENT_IDS);

// 具 arg 參數之素質預設對應表（例：八雲藍 serves 預設 arg: "yukari"）
const HEROINE_TALENT_DEFAULT_ARGS = {
  serves: { ran: "yukari", _default: "yukari" }
};

function getDefaultTalentArg(talentId, heroKey = "") {
  const rule = HEROINE_TALENT_DEFAULT_ARGS[talentId];
  if (!rule) return "";
  let resolved = "";
  if (typeof rule === "string") {
    resolved = rule;
  } else if (heroKey && Object.prototype.hasOwnProperty.call(rule, heroKey)) {
    resolved = rule[heroKey];
  } else {
    resolved = rule._default || "";
  }
  // 防呆：serves 不可指定本人為侍奉對象（如八雲紫套用範本時自動避開自己）
  if (talentId === "serves" && heroKey && resolved === heroKey) {
    const pool = (typeof getAllHeroineKeys === "function" && typeof saveData !== "undefined" && saveData?.heroines)
      ? getAllHeroineKeys(saveData)
      : HEROINE_IDS;
    resolved = pool.find(k => k !== heroKey) || "";
  }
  return resolved;
}

function formatTalentDisplayLabel(talentObjOrId, specOrLabel = null) {
  const isObj = Boolean(talentObjOrId && typeof talentObjOrId === "object");
  const id = isObj ? String(talentObjOrId.id || "") : String(talentObjOrId || "");
  const arg = isObj ? String(talentObjOrId.arg || "").trim() : "";

  let baseLabel = "";
  if (typeof specOrLabel === "string") {
    baseLabel = specOrLabel;
  } else if (specOrLabel && typeof specOrLabel === "object" && specOrLabel.label) {
    baseLabel = specOrLabel.label;
  } else {
    const found =
      INNATE_HEROINE_TALENTS.find(t => t.id === id) ||
      ACQUIRED_HEROINE_TALENTS.find(t => t.id === id) ||
      VERIFIED_MEN_TALENTS.find(t => t.id === id);
    baseLabel = found ? found.label : id;
  }

  if (!arg) return baseLabel;
  const argLabel = (HEROINE_SHORT_NAMES[arg] || HEROINE_NAMES[arg])
    ? getHeroineName(arg, true)
    : arg;
  return `${baseLabel} (${argLabel})`;
}

const ESTATE_COMFORT_UPGRADE_IDS = [
  "futon", "kotatsu", "tatami", "garden", "roof", "lamp", "pump", "bath"
];
const ESTATE_A_RANK_UPGRADE_IDS = ["gold_statue", "koi_pond", "signboard"];
const ESTATE_UPGRADE_GROUPS = [
  { id: "stealth",  ids: ["peephole", "secret_passage"] },
  { id: "facility", ids: ["big_bed", "liquor_shelf", "kitchen", "grand_bath"] },
  { id: "comfort",  ids: ESTATE_COMFORT_UPGRADE_IDS },
  { id: "rank_a",   ids: ESTATE_A_RANK_UPGRADE_IDS }
];

const _VERIFIED_UPGRADE_IDS = [
  "peephole", "secret_passage", "big_bed", "liquor_shelf", "kitchen", "futon",
  "kotatsu", "tatami", "garden", "roof", "lamp", "pump", "bath", "grand_bath",
  "gold_statue", "koi_pond", "signboard"
];
const VERIFIED_UPGRADES = _VERIFIED_UPGRADE_IDS.map(id => ({ id, label: _T(`upgrade.${id}`), desc: _T_OPT(`upgrade.${id}.desc`) }));

// 上限為 1 之永久單持道具（啟用=1 / 關閉=0，大於 1 無實質意義）
const SINGLE_USE_PERMANENT_ITEM_IDS = new Set(["camera", "master_key", "ring"]);

const _VERIFIED_ITEM_IDS = [
  "vigor", "sedative", "aphro", "ovul", "forget", "stamina", "sleep",
  "camera", "spy_camera", "master_key", "letter_paper", "sake", "ring", "holed_condom", "aphro_incense", "sleep_incense",
  "yokan", "tea", "mushroom", "book", "manju", "ribbon", "black_tea", "flowers", "fine_sake", "aburaage", "cloth", "peach", "bamboo_shoot", "cucumber", "gear",
  "fish_small", "fish", "fish_big"
];
const VERIFIED_ITEMS = _VERIFIED_ITEM_IDS.map(id => ({ id, label: _T(`item.${id}`), desc: _T_OPT(`item.${id}.desc`) }));

const _SIDE_FLAG_KEYS = ["is_public", "disdain", "foul", "cheat_open", "self_confessed", "last_dumped"];
const SIDE_FLAG_SPECS = _buildFlags("side.flag", _SIDE_FLAG_KEYS);

const _HEROINE_SELF_FLAG_KEYS = ["asleep", "solo", "bathing_home", "sleepless"];
const HEROINE_SELF_FLAG_SPECS = _buildFlags("hero.flag", _HEROINE_SELF_FLAG_KEYS);

const _HEROINE_PREG_FLAG_KEYS = ["known", "reveal", "told", "forced", "man_accepts_child"];
const HEROINE_PREG_FLAG_SPECS = _buildFlags("hero.preg", _HEROINE_PREG_FLAG_KEYS);

const _MAN_FLAG_KEYS = ["gave_up", "sedated", "trained", "worked", "apology_tried"];
const MAN_FLAG_SPECS = _buildFlags("man.flag", _MAN_FLAG_KEYS);

const _SPECIAL_EVENT_KEYS = [
  "date", "date_plan", "sex", "paid", "entered", "lover", "exhibit", "leverage",
  "report", "trace", "broke_up", "sneak", "pregnancy", "pregnant_look",
  "kissed", "solo", "seen", "unknown", "cheat", "weird", "force"
];
const SPECIAL_EVENT_LABELS = _buildDict("event", _SPECIAL_EVENT_KEYS);
if (!SPECIAL_EVENT_LABELS.force || SPECIAL_EVENT_LABELS.force === "event.force") {
  SPECIAL_EVENT_LABELS.force = "強迫行為";
}

const _SOURCE_KEYS = ["seen", "told", "heard", "public", "suspect"];
const SOURCE_LABELS = _buildDict("source", _SOURCE_KEYS);

// 各女主角對應的喜愛禮物清單（由 heroine_registry.js 單一事實來源衍生，12 女角 24 項）
const HEROINE_FAVORITE_GIFTS = (typeof getHeroineFavoriteGiftsMap === 'function')
  ? getHeroineFavoriteGiftsMap()
  : {
      reimu: ["yokan", "tea"],
      marisa: ["mushroom", "book"],
      sanae: ["manju", "ribbon"],
      sakuya: ["black_tea", "ribbon"],
      yukari: ["black_tea", "fine_sake"],
      ran: ["tea", "aburaage"],
      alice: ["cloth", "black_tea"],
      kasen: ["manju", "peach"],
      keine: ["book", "tea"],
      mokou: ["fine_sake", "bamboo_shoot"],
      nitori: ["cucumber", "gear"],
      meiling: ["manju", "flowers"]
    };

// 各禮物對應的喜愛女主角（由 HEROINE_FAVORITE_GIFTS 自動反推，維持單一事實來源）
const GIFT_FAVORITE_HEROINES = (() => {
  const rev = {};
  Object.entries(HEROINE_FAVORITE_GIFTS).forEach(([hKey, gifts]) => {
    (gifts || []).forEach(gId => {
      if (!rev[gId]) rev[gId] = [];
      if (!rev[gId].includes(hKey)) rev[gId].push(hKey);
    });
  });
  return rev;
})();

// 特殊日期事件常數（ver 1.00–1.02 / Save v54 實檔確認 sale / banquet / heat / sleepless；圖示與純文字字典分離）
const DAILY_EVENT_IDS = ["sale", "banquet", "heat", "sleepless"];

const DAILY_EVENT_ICONS = {
  sale:      "🛍️",
  banquet:   "🍶",
  heat:      "🔥",
  sleepless: "🌙"
};

const _DAILY_EVENT_FALLBACKS = {
  sale:      { label: "商店大減價", desc: "荷取商店商品優惠折扣日。" },
  banquet:   { label: "宴會",       desc: "晚上舉辦多人參加的宴會。" },
  heat:      { label: "燥熱之日",   desc: "從早上開始身體就莫名地發燙。今天大家都顯得有些心神不寧。" },
  sleepless: { label: "難眠之夜",   desc: "深夜有女孩難以入眠，前往探望可觸發特別對話。" }
};

const DAILY_EVENT_DEFS = _buildPills("event.daily", DAILY_EVENT_IDS).map(item => {
  const id = item.val;
  const fb = _DAILY_EVENT_FALLBACKS[id] || { label: id, desc: "" };
  const label = (item.label && item.label !== `event.daily.${id}`) ? item.label : fb.label;
  const desc = (item.desc && item.desc !== `event.daily.${id}.desc`) ? item.desc : fb.desc;
  return { id, icon: DAILY_EVENT_ICONS[id] || "📅", label, desc };
});

function getDailyEventDef(eventId) {
  const id = String(eventId || "").trim();
  if (!id) return { id: "", icon: "📅", label: "-", desc: "" };
  const found = DAILY_EVENT_DEFS.find(ev => ev.id === id);
  if (found) return found;
  return { id, icon: "📅", label: id, desc: "" };
}

// 已知約會地點 ID 清單（ver 1.00–1.02 實檔鎖定全 13 處，供約會地點歷史檢視共用）
const KNOWN_DATE_SPOT_IDS = [
  "forest_mushroom",
  "mayohiga_engawa",
  "mayohiga_garden",
  "mountain_moriya",
  "mountain_trail",
  "scarlet_hall",
  "scarlet_lake",
  "scarlet_library",
  "shrine_grounds",
  "shrine_woods",
  "village_bamboo",
  "village_market",
  "village_street"
];

// === 新版 6 分類心得技能樹目錄（ver 1.00–1.02 / Save v54 實檔全 42 項鎖定；逐階獨立耗點，全滿 179pt <= Lv 20 上限 180pt） ===
const KOKOROE_CAT_ORDER = ["life", "social", "stealth", "sex", "hypno", "extra"];

const KOKOROE_CAT_ICONS = {
  life:    "💼",
  social:  "💬",
  stealth: "👁️",
  sex:     "💕",
  hypno:   "🌀",
  extra:   "🎲"
};

const KOKOROE_SKILL_CATALOG = [
  // 生活 (10 項，滿點 36pt)
  { id: "wage",         cat: "life", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }, { lv: 3, val: "×1.3", cost: 3 }] },
  { id: "trust",        cat: "life", levels: [{ lv: 1, val: "×1.2", cost: 1 }, { lv: 2, val: "×1.4", cost: 2 }] },
  { id: "nitori_price", cat: "life", levels: [{ lv: 1, val: "×0.95", cost: 1 }, { lv: 2, val: "×0.9", cost: 2 }] },
  { id: "back_price",   cat: "life", levels: [{ lv: 1, val: "×0.95", cost: 1 }, { lv: 2, val: "×0.9", cost: 2 }] },
  { id: "train",        cat: "life", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }, { lv: 3, val: "×1.3", cost: 3 }] },
  { id: "rest",         cat: "life", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "fishing",      cat: "life", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "fish_price",   cat: "life", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "photo_price",  cat: "life", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "brawl",        cat: "life", levels: [{ lv: 1, val: "+10%", cost: 1 }, { lv: 2, val: "+20%", cost: 2 }] },
  // 社交 (11 項，滿點 42pt)
  { id: "affection",      cat: "social", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }, { lv: 3, val: "×1.3", cost: 3 }] },
  { id: "invite",         cat: "social", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "away_talk",      cat: "social", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "date_affection", cat: "social", levels: [{ lv: 1, val: "×1.2", cost: 1 }, { lv: 2, val: "×1.3", cost: 2 }, { lv: 3, val: "×1.4", cost: 3 }] },
  { id: "date_hint",      cat: "social", levels: [{ lv: 1, val: "○", cost: 1 }, { lv: 2, val: "○×", cost: 2 }] },
  { id: "mother_talk",    cat: "social", levels: [{ lv: 1, val: "×1.2", cost: 1 }, { lv: 2, val: "×1.4", cost: 2 }] },
  { id: "gift",           cat: "social", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }, { lv: 3, val: "×1.3", cost: 3 }] },
  { id: "lonely",         cat: "social", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "mood",           cat: "social", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "touch",          cat: "social", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }] },
  { id: "mediate",        cat: "social", levels: [{ lv: 1, val: "×0.9", cost: 1 }, { lv: 2, val: "×0.8", cost: 2 }] },
  // 暗中 (7 項，滿點 24pt)
  { id: "stealth",   cat: "stealth", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }, { lv: 3, val: "-30%", cost: 3 }] },
  { id: "photo",     cat: "stealth", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }] },
  { id: "excuse",    cat: "stealth", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }] },
  { id: "lurk",      cat: "stealth", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }] },
  { id: "sneak_sex", cat: "stealth", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }] },
  { id: "drug_mix",  cat: "stealth", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }] },
  { id: "inn",       cat: "stealth", levels: [{ lv: 1, val: "-10%", cost: 1 }, { lv: 2, val: "-20%", cost: 2 }] },
  // 色色的事 (9 項含 2 組二選一互斥，滿點 24pt)
  { id: "skill_gain",    cat: "sex", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "dev_gain",      cat: "sex", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }, { lv: 3, val: "×1.3", cost: 3 }] },
  { id: "sex_stamina",   cat: "sex", levels: [{ lv: 1, val: "×0.9", cost: 1 }, { lv: 2, val: "×0.8", cost: 2 }] },
  { id: "sex_affection", cat: "sex", levels: [{ lv: 1, val: "×1.1", cost: 1 }, { lv: 2, val: "×1.2", cost: 2 }] },
  { id: "sex_invite",    cat: "sex", levels: [{ lv: 1, val: "×0.9", cost: 1 }, { lv: 2, val: "×0.8", cost: 2 }] },
  { id: "fertile",       cat: "sex", excludes: ["sterile"],     mutexGroup: "preg",   levels: [{ lv: 1, val: "×2.0", cost: 3 }] },
  { id: "sterile",       cat: "sex", excludes: ["fertile"],     mutexGroup: "preg",   levels: [{ lv: 1, val: "×0.0", cost: 3 }] },
  { id: "endure_up",     cat: "sex", excludes: ["endure_down"], mutexGroup: "endure", levels: [{ lv: 1, val: "×1.2", cost: 1 }, { lv: 2, val: "×1.4", cost: 2 }] },
  { id: "endure_down",   cat: "sex", excludes: ["endure_up"],   mutexGroup: "endure", levels: [{ lv: 1, val: "×0.8", cost: 1 }, { lv: 2, val: "×0.6", cost: 2 }] },
  // 催眠 (1 項，滿點 3pt)
  { id: "hypno_odd", cat: "hypno", levels: [{ lv: 1, val: "-20%", cost: 1 }, { lv: 2, val: "-40%", cost: 2 }] },
  // 番外 (4 項含 1 組二選一互斥，滿點 50pt)
  { id: "judge_success", cat: "extra", excludes: ["judge_fail"],    mutexGroup: "judge", levels: [{ lv: 1, val: "✓", cost: 15 }] },
  { id: "judge_fail",    cat: "extra", excludes: ["judge_success"], mutexGroup: "judge", levels: [{ lv: 1, val: "✓", cost: 1 }] },
  { id: "stamina_free",  cat: "extra", levels: [{ lv: 1, val: "✓", cost: 15 }] },
  { id: "ap_free",       cat: "extra", levels: [{ lv: 1, val: "✓", cost: 20 }] }
];

const KOKOROE_SKILL_MAP = new Map(KOKOROE_SKILL_CATALOG.map(s => [s.id, s]));
const KNOWN_KOKOROE_ID_SET = new Set(KOKOROE_SKILL_CATALOG.map(s => s.id));
// 舊版 Save < 54 僅涵蓋之 17 項心得（向下相容）
const LEGACY_KOKOROE_ID_SET = new Set([
  "wage", "trust", "nitori_price",
  "affection", "invite", "away_talk", "date_affection", "date_hint", "mother_talk",
  "stealth", "photo", "excuse",
  "hypno_odd",
  "judge_success", "judge_fail", "stamina_free", "ap_free"
]);

// === 新版成就系統目錄（ver 1.00–1.02 / Save v54：共 157 項／8 分類，含 4 項隱藏成就 100% 實檔鎖定） ===
const ACHIEVEMENT_GAME_TOTAL = 157;
const LANDLORD_MAX_LEVEL = 20;
const LANDLORD_ACH_PER_LEVEL = 5;
const LANDLORD_POINTS_PER_LEVEL = 9;

const ACHIEVEMENT_CATEGORIES = [
  { id: "house",    icon: "🏠", gameTotal: 12 },
  { id: "gensokyo", icon: "🌏", gameTotal: 27 },
  { id: "romance",  icon: "💖", gameTotal: 12 },
  { id: "sex",      icon: "💕", gameTotal: 28 },
  { id: "men",      icon: "👥", gameTotal: 14 },
  { id: "ending",   icon: "🖼️", gameTotal: 18 },
  { id: "noncon",   icon: "🌀", gameTotal: 22 },
  { id: "heroine",  icon: "🎀", gameTotal: 24 }
];

// 固定 133 項成就（含 4 項隱藏成就；另由 12 位女主角動態展開 lover_<id> / sex_<id> 共 24 項，合計 157 項 100% 鎖定）
const ACHIEVEMENT_CATALOG = [
  // 1. 宅邸與住戶 (12/12 全鎖定，含隱藏 1)
  { id: "tenant_first", cat: "house" },
  { id: "tenants_3",    cat: "house" },
  { id: "house_full",   cat: "house" },
  { id: "repair_1",     cat: "house" },
  { id: "repair_5",     cat: "house" },
  { id: "repair_all",   cat: "house" },
  { id: "deco_statue",  cat: "house" },
  { id: "deco_pond",    cat: "house" },
  { id: "deco_sign",    cat: "house" },
  { id: "close_pair",   cat: "house" },
  { id: "letter",       cat: "house" },
  { id: "girls_talk",   cat: "house", hidden: true },
  // 2. 幻想鄉與賺錢 (27/27 全鎖定)
  { id: "areas_all",     cat: "gensokyo" },
  { id: "work_1",        cat: "gensokyo" },
  { id: "work_10",       cat: "gensokyo" },
  { id: "work_50",       cat: "gensokyo" },
  { id: "train_1",       cat: "gensokyo" },
  { id: "train_10",      cat: "gensokyo" },
  { id: "train_50",      cat: "gensokyo" },
  { id: "ability_a",     cat: "gensokyo" },
  { id: "ability_s",     cat: "gensokyo" },
  { id: "ability_all_a", cat: "gensokyo" },
  { id: "money_1",       cat: "gensokyo", edgeMoney: 1000 },
  { id: "money_2",       cat: "gensokyo", edgeMoney: 5000 },
  { id: "money_3",       cat: "gensokyo", edgeMoney: 20000 },
  { id: "trust_c",       cat: "gensokyo" },
  { id: "trust_b",       cat: "gensokyo" },
  { id: "trust_a",       cat: "gensokyo" },
  { id: "shop_1",        cat: "gensokyo" },
  { id: "shop_10",       cat: "gensokyo" },
  { id: "shop_50",       cat: "gensokyo" },
  { id: "gift_1",        cat: "gensokyo" },
  { id: "gift_10",       cat: "gensokyo" },
  { id: "gift_30",       cat: "gensokyo" },
  { id: "steal_1",       cat: "gensokyo" },
  { id: "steal_10",      cat: "gensokyo" },
  { id: "photo_1",       cat: "gensokyo" },
  { id: "photo_10",      cat: "gensokyo" },
  { id: "photo_30",      cat: "gensokyo" },
  // 3. 戀愛 (12/12 全鎖定)
  { id: "friend",        cat: "romance" },
  { id: "public",        cat: "romance" },
  { id: "lovers_2",      cat: "romance" },
  { id: "lovers_3",      cat: "romance" },
  { id: "lovers_4",      cat: "romance" },
  { id: "drama",         cat: "romance" },
  { id: "accepted",      cat: "romance" },
  { id: "makeup",        cat: "romance" },
  { id: "date_1",        cat: "romance" },
  { id: "date_10",       cat: "romance" },
  { id: "date_30",       cat: "romance" },
  { id: "date_places_5", cat: "romance" },
  // 4. 色色的事 (28/28 全鎖定)
  { id: "kiss",          cat: "sex" },
  { id: "sex_1",         cat: "sex" },
  { id: "sex_10",        cat: "sex" },
  { id: "sex_50",        cat: "sex" },
  { id: "first_partner", cat: "sex" },
  { id: "together",      cat: "sex" },
  { id: "orgasm_peak",   cat: "sex" },
  { id: "edge_all",      cat: "sex" },
  { id: "creampie",      cat: "sex" },
  { id: "pregnant_1",    cat: "sex" },
  { id: "pregnant_5",    cat: "sex" },
  { id: "pregnant_10",   cat: "sex" },
  { id: "mothers_2",     cat: "sex" },
  { id: "mothers_5",     cat: "sex" },
  { id: "mothers_all",   cat: "sex" },
  { id: "preg_at_once",  cat: "sex" },
  { id: "birth",         cat: "sex" },
  { id: "children_3",    cat: "sex" },
  { id: "paizuri",       cat: "sex" },
  { id: "visit",         cat: "sex" },
  { id: "invited",       cat: "sex" },
  { id: "bath",          cat: "sex" },
  { id: "drunk",         cat: "sex" },
  { id: "ffm",           cat: "sex" },
  { id: "outdoors",      cat: "sex" },
  { id: "dev_max",       cat: "sex" },
  { id: "sex_all",       cat: "sex" },
  { id: "caught",        cat: "sex" },
  // 5. 房客 (14/14 全鎖定，含隱藏 1)
  { id: "man_in",        cat: "men" },
  { id: "evict",         cat: "men" },
  { id: "steal_lover",   cat: "men" },
  { id: "peep_man",      cat: "men" },
  { id: "orb",           cat: "men" },
  { id: "man_date",      cat: "men" },
  { id: "cheated",       cat: "men" },
  { id: "man_child",     cat: "men" },
  { id: "taken_1",       cat: "men" },
  { id: "taken_2",       cat: "men" },
  { id: "taken_4",       cat: "men" },
  { id: "report",        cat: "men" },
  { id: "report_thrill", cat: "men" },
  { id: "kept",          cat: "men", hidden: true },
  // 6. 結局 (18/18 全鎖定，含隱藏 1)
  { id: "endings_5",     cat: "ending" },
  { id: "endings_10",    cat: "ending" },
  { id: "endings_20",    cat: "ending" },
  { id: "marriage",      cat: "ending" },
  { id: "combo_end",     cat: "ending" },
  { id: "harem_end",     cat: "ending" },
  { id: "magnate_end",   cat: "ending" },
  { id: "resolve_end",   cat: "ending" },
  { id: "ntr_end",       cat: "ending" },
  { id: "cheating_end",  cat: "ending" },
  { id: "cuckoo_end",    cat: "ending", hidden: true },
  { id: "man_harem_end", cat: "ending" },
  { id: "two_faced_end", cat: "ending" },
  { id: "new_game_plus", cat: "ending" },
  { id: "complete_25",   cat: "ending" },
  { id: "complete_50",   cat: "ending" },
  { id: "complete_75",   cat: "ending" },
  { id: "complete_100",  cat: "ending" },
  // 7. 催眠・強迫 (22/22 全鎖定，含隱藏 1；未知或 MOD 項於介面原樣檢視與保留)
  { id: "hypno_first",    cat: "noncon" },
  { id: "hypno_sex",      cat: "noncon" },
  { id: "hypno_lover",    cat: "noncon" },
  { id: "hypno_order",    cat: "noncon" },
  { id: "suggest",        cat: "noncon" },
  { id: "erase",          cat: "noncon" },
  { id: "device_2",       cat: "noncon" },
  { id: "device_4",       cat: "noncon" },
  { id: "device_6",       cat: "noncon" },
  { id: "fallen_1",       cat: "noncon" },
  { id: "fallen_3",       cat: "noncon" },
  { id: "fallen_6",       cat: "noncon" },
  { id: "sleep_sex",      cat: "noncon" },
  { id: "forced",         cat: "noncon" },
  { id: "leverage",       cat: "noncon" },
  { id: "man_obey",       cat: "noncon" },
  { id: "submit_1",       cat: "noncon" },
  { id: "submit_3",       cat: "noncon" },
  { id: "chain",          cat: "noncon" },
  { id: "lend",           cat: "noncon" },
  { id: "unaware_father", cat: "noncon" },
  { id: "accused",        cat: "noncon", hidden: true }
];

const ACHIEVEMENT_FIXED_MAP = new Map(ACHIEVEMENT_CATALOG.map(a => [a.id, a]));
const KNOWN_ACHIEVEMENT_ID_SET = (() => {
  const s = new Set(ACHIEVEMENT_CATALOG.map(a => a.id));
  const baseHeroes = (typeof HEROINE_IDS !== "undefined" && Array.isArray(HEROINE_IDS))
    ? HEROINE_IDS
    : ["reimu", "marisa", "sanae", "sakuya", "yukari", "ran", "alice", "kasen", "keine", "mokou", "nitori", "meiling"];
  baseHeroes.forEach(h => {
    s.add(`lover_${h}`);
    s.add(`sex_${h}`);
  });
  return s;
})();

function getHeroineAchievementIds(root = null) {
  const ids = (typeof getAllHeroineIds === "function")
    ? getAllHeroineIds(root || (typeof saveData !== "undefined" ? saveData : null))
    : ((typeof HEROINE_IDS !== "undefined" && Array.isArray(HEROINE_IDS)) ? HEROINE_IDS : []);
  const out = [];
  ids.forEach(hId => {
    out.push({ id: `lover_${hId}`, cat: "heroine", heroId: hId, kind: "lover" });
    out.push({ id: `sex_${hId}`,   cat: "heroine", heroId: hId, kind: "sex" });
  });
  return out;
}

function getAllKnownAchievementEntries(root = null) {
  return [...ACHIEVEMENT_CATALOG, ...getHeroineAchievementIds(root)];
}

// 語系免重載熱切換：原地刷新所有本地化選項／名稱／素質／道具／事件對照表（保留原 const 物件與陣列參考）
function _replaceArrayInPlace(arr, nextItems) {
  if (!Array.isArray(arr)) return;
  arr.splice(0, arr.length, ...nextItems);
}

function _replaceObjInPlace(obj, nextEntries) {
  if (!obj || typeof obj !== 'object') return;
  Object.keys(obj).forEach(k => delete obj[k]);
  Object.assign(obj, nextEntries);
}

function refreshLocalizedConstants() {
  Object.entries(_PILL_OPTION_DEFS).forEach(([k, [prefix, vals]]) => {
    _replaceArrayInPlace(PILL_OPTIONS[k], _buildPills(prefix, vals));
  });

  _replaceObjInPlace(HEROINE_NAMES, _buildDict("hero.name.full", HEROINE_IDS));
  _replaceObjInPlace(HEROINE_SHORT_NAMES, _buildDict("hero.name.short", HEROINE_IDS));
  _replaceObjInPlace(REL_LABELS, _buildDict("side.rel", _REL_LABEL_KEYS));

  _replaceArrayInPlace(VERIFIED_OPTIONS.slot, _buildOpts("slot", _SLOT_OPT_KEYS));
  _replaceArrayInPlace(VERIFIED_OPTIONS.lend_level, _buildOpts("side.field.lend_level", _LEND_LEVEL_OPT_KEYS));
  _replaceArrayInPlace(VERIFIED_OPTIONS.relation, Object.entries(REL_LABELS).map(([val, label]) => ({ val, label })));
  [
    "difficulty", "fertility", "size", "cum_speed", "pattern", "power",
    "m_taste_trait", "m_taste_scene", "m_approach", "m_keep", "m_stance", "roughness"
  ].forEach(k => {
    _replaceArrayInPlace(VERIFIED_OPTIONS[k], PILL_OPTIONS[k].map(o => ({ val: o.val, label: o.label })));
  });

  _replaceArrayInPlace(OFFICIAL_MEN_TALENTS, _buildTalents("man.talent", OFFICIAL_MEN_TALENT_IDS));
  _replaceArrayInPlace(LEGACY_MEN_TALENTS, _buildTalents("man.talent", LEGACY_MEN_TALENT_IDS));
  _replaceArrayInPlace(VERIFIED_MEN_TALENTS, [...OFFICIAL_MEN_TALENTS, ...LEGACY_MEN_TALENTS]);
  _replaceArrayInPlace(INNATE_HEROINE_TALENTS, _buildTalents("hero.talent.innate", _INNATE_HEROINE_TALENT_IDS));
  const nextAcq = _buildTalents("hero.talent.acq", _ACQUIRED_HEROINE_TALENT_IDS);
  const dAcq = nextAcq.find(t => t.id === "distrust");
  if (dAcq) {
    if (!dAcq.label || dAcq.label === "hero.talent.acq.distrust") dAcq.label = "不信任男性";
    if (!dAcq.desc || dAcq.desc === "hero.talent.acq.distrust.desc") dAcq.desc = "因遭強迫等經歷而對男性產生戒心與不信任。";
  }
  _replaceArrayInPlace(ACQUIRED_HEROINE_TALENTS, nextAcq);

  _replaceArrayInPlace(VERIFIED_UPGRADES, _VERIFIED_UPGRADE_IDS.map(id => ({ id, label: _T(`upgrade.${id}`), desc: _T_OPT(`upgrade.${id}.desc`) })));
  _replaceArrayInPlace(VERIFIED_ITEMS, _VERIFIED_ITEM_IDS.map(id => ({ id, label: _T(`item.${id}`), desc: _T_OPT(`item.${id}.desc`) })));

  _replaceArrayInPlace(SIDE_FLAG_SPECS, _buildFlags("side.flag", _SIDE_FLAG_KEYS));
  _replaceArrayInPlace(HEROINE_SELF_FLAG_SPECS, _buildFlags("hero.flag", _HEROINE_SELF_FLAG_KEYS));
  _replaceArrayInPlace(HEROINE_PREG_FLAG_SPECS, _buildFlags("hero.preg", _HEROINE_PREG_FLAG_KEYS));
  _replaceArrayInPlace(MAN_FLAG_SPECS, _buildFlags("man.flag", _MAN_FLAG_KEYS));

  const nextEvLabels = _buildDict("event", _SPECIAL_EVENT_KEYS);
  if (!nextEvLabels.force || nextEvLabels.force === "event.force") nextEvLabels.force = "強迫行為";
  _replaceObjInPlace(SPECIAL_EVENT_LABELS, nextEvLabels);
  _replaceObjInPlace(SOURCE_LABELS, _buildDict("source", _SOURCE_KEYS));

  const nextDaily = _buildPills("event.daily", DAILY_EVENT_IDS).map(item => {
    const id = item.val;
    const fb = _DAILY_EVENT_FALLBACKS[id] || { label: id, desc: "" };
    const label = (item.label && item.label !== `event.daily.${id}`) ? item.label : fb.label;
    const desc = (item.desc && item.desc !== `event.daily.${id}.desc`) ? item.desc : fb.desc;
    return { id, icon: DAILY_EVENT_ICONS[id] || "📅", label, desc };
  });
  _replaceArrayInPlace(DAILY_EVENT_DEFS, nextDaily);
}
