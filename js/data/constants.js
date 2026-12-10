// === 靜態資料與選項定義（v4.8：純 v0.14+ 結構，雙域正交遊戲資料鍵名由 lang_*.js 提供） ===

const _T = (k) => (window.ACTIVE_LANG && window.ACTIVE_LANG[k]) || (typeof LANG_ZH_TW !== 'undefined' && LANG_ZH_TW[k]) || k;

const _buildPills = (prefix, vals) => vals.map(val => ({
  val,
  label: _T(`${prefix}.${val}`),
  desc: _T(`${prefix}.${val}.desc`)
}));

const _buildOpts = (prefix, vals) => vals.map(val => ({
  val,
  label: _T(`${prefix}.${val === "" ? "empty" : val}`)
}));

const _buildTalents = (prefix, ids) => ids.map(id => ({
  id,
  label: _T(`${prefix}.${id}`),
  desc: _T(`${prefix}.${id}.desc`)
}));

const _buildFlags = (prefix, props) => props.map(prop => ({
  prop,
  label: _T(`${prefix}.${prop}`),
  tooltip: _T(`${prefix}.${prop}.tip`)
}));

const _buildDict = (prefix, keys) => Object.fromEntries(keys.map(k => [k, _T(`${prefix}.${k}`)]));

const POWER_STAT_MAP = { weak: 10, mid: 50, strong: 90, strongest: 100 };

const HEROINE_DAILY_INCOME = {
  reimu: 10,
  marisa: 12,
  alice: 22,
  sanae: 25,
  nitori: 40,
  sakuya: 50
};

const PILL_OPTIONS = {
  pattern: _buildPills("man.field.pattern", ["naive", "chara", "pushy", "femboy"]),
  power: _buildPills("man.field.power", ["weak", "mid", "strong", "strongest"]),
  size: _buildPills("man.field.size", ["tiny", "small", "large", "huge"]),
  cum_speed: _buildPills("man.field.cum_speed", ["early", "normal", "late"]),
  fertility: _buildPills("hero.field.fertility", ["off", "low", "normal", "high", "certain"]),
  // 房客（男角）6 軸（v0.14+ 現行規格）
  m_taste_trait: _buildPills("man.axes.taste_trait", ["quiet", "shy", "bold"]),
  m_taste_scene: _buildPills("man.axes.taste_scene", ["single", "lonely", "taken"]),
  m_approach: _buildPills("man.axes.approach", ["court", "body"]),
  m_keep: _buildPills("man.axes.keep", ["devoted", "harem"]),
  m_stance: _buildPills("man.axes.stance", ["normal"]),
  roughness: _buildPills("man.axes.roughness", ["gentle", "normal", "rough"]),
  h_sociability: _buildPills("hero.traits.sociability", ["aloof", "reserved", "sociable", "outgoing"]),
  h_chastity: _buildPills("hero.traits.chastity", ["lover_only", "cautious", "moody", "easy"]),
  h_fickleness: _buildPills("hero.traits.fickleness", ["devoted", "careful", "fickle"]),
  h_jealousy: _buildPills("hero.traits.jealousy", ["easygoing", "jealous", "possessive"]),
  h_initiative: _buildPills("hero.traits.initiative", ["passive", "modest", "active"]),
  h_sensitivity: _buildPills("hero.traits.sensitivity", ["slightly_dull", "sensitive"]),
  h_loneliness: _buildPills("hero.traits.loneliness", ["fine", "sometimes", "lonely", "needy"]),
  h_libido: _buildPills("hero.traits.libido", ["low", "modest", "high"]),
  h_shyness: _buildPills("hero.traits.shyness", ["shy", "normal", "bold"])
};

// 幻想鄉 7 大區域裝飾圖示（與 map.zone.* 純文字名詞分離，避免汙染純淨版術語表與 AI 自動命中）
const MAP_ZONE_ICONS = {
  forest: '🌲',
  mountain: '⛰️',
  house: '🏯',
  scarlet: '🏰',
  nagaya: '🏘️',
  shrine: '⛩️',
  village: '🏮'
};

function getMapZoneLabel(zoneId, withIcon = true) {
  const key = `map.zone.${zoneId}`;
  const rawName = (typeof L === 'function' ? L(key) : _T(key));
  const icon = MAP_ZONE_ICONS[zoneId] || '';
  if (!withIcon) {
    return (icon && rawName.startsWith(`${icon} `)) ? rawName.slice(icon.length + 1) : rawName;
  }
  if (!icon || rawName.startsWith(`${icon} `) || rawName.startsWith(icon)) return rawName;
  return `${icon} ${rawName}`;
}

const _MAP_LOCATION_PAIRS = [
  ["house", "living"], ["house", "corridor"], ["house", "shower"], ["house", "room_pc"],
  ["house", "room_1"], ["house", "room_2"], ["house", "room_3"], ["house", "room_4"], ["house", "room_5"],
  ["nagaya", "nagaya_gate"], ["nagaya", "nagaya_living"],
  ["nagaya", "nagaya_room_1"], ["nagaya", "nagaya_room_2"], ["nagaya", "nagaya_room_3"], ["nagaya", "nagaya_room_4"], ["nagaya", "nagaya_room_5"],
  ["village", "village_school"], ["village", "village_market"], ["village", "village_backshop"],
  ["village", "village_street"], ["village", "village_agency"], ["village", "village_bamboo"], ["village", "village_inn"],
  ["shrine", "shrine_grounds"], ["shrine", "shrine_hall"], ["shrine", "shrine_woods"], ["shrine", "shrine_reimu"],
  ["scarlet", "scarlet_library"], ["scarlet", "scarlet_hall"], ["scarlet", "scarlet_sakuya"], ["scarlet", "scarlet_gate"], ["scarlet", "scarlet_lake"],
  ["mountain", "mountain_trail"], ["mountain", "mountain_river"], ["mountain", "mountain_moriya"], ["mountain", "mountain_sanae"], ["mountain", "mountain_nitori"],
  ["forest", "forest_path"], ["forest", "forest_mushroom"], ["forest", "forest_marisa"], ["forest", "forest_alice"]
];

// 女角姓名單一來源（VERIFIED_OPTIONS.target_heroine 直接共用，擴充 12 女角時僅需加此陣列）
const HEROINE_IDS = ["reimu", "marisa", "sanae", "sakuya", "alice", "nitori"];
const HEROINE_NAMES = _buildDict("hero.name.full", HEROINE_IDS);
const HEROINE_SHORT_NAMES = _buildDict("hero.name.short", HEROINE_IDS);

function getHeroineName(hKey, shortOnly = false) {
  if (shortOnly) return HEROINE_SHORT_NAMES[hKey] || HEROINE_NAMES[hKey] || hKey;
  return HEROINE_NAMES[hKey] || hKey;
}

// 雙向關係狀態單一來源（VERIFIED_OPTIONS.relation 直接共用，避免重複維護）
const REL_LABELS = _buildDict("side.rel", [
  "stranger", "friend", "crush", "lover", "wavering", "quarrel", "ex", "hate", "coerced", "submit"
]);

const VERIFIED_OPTIONS = {
  slot: _buildOpts("slot", ["early", "morning", "noon", "evening", "night", "late"]),
  judge: _buildOpts("rule.judge", ["difficulty", "auto_success", "auto_fail"]),
  difficulty: _buildOpts("rule.difficulty", ["easy", "normal", "hard"]),
  fertility: PILL_OPTIONS.fertility.map(o => ({ val: o.val, label: o.label })),
  lend_level: _buildOpts("side.field.lend_level", ["all", "condom", "mouth", "none"]),
  relation: Object.entries(REL_LABELS).map(([val, label]) => ({ val, label })),
  get target_heroine() {
    const ids = (typeof getAllHeroineKeys === 'function' && typeof saveData !== 'undefined' && saveData?.heroines)
      ? getAllHeroineKeys(saveData)
      : HEROINE_IDS;
    const emptyLabel = (typeof L === 'function') ? L("man.field.target.empty") : _T("man.field.target.empty");
    return [
      { val: "", label: emptyLabel },
      ...ids.map(id => ({ val: id, label: getHeroineName(id, true) }))
    ];
  },
  permanent_room: _buildOpts("map.permanent_room", [
    "", "room_1", "room_2", "room_3", "room_4", "room_5", "room_pc",
    "nagaya_room_1", "nagaya_room_2", "nagaya_room_3", "nagaya_room_4", "nagaya_room_5"
  ]),
  map_location: _MAP_LOCATION_PAIRS.map(([zId, rId]) => ({
    val: rId,
    label: `${getMapZoneLabel(zId, true)}｜${_T(`map.room.${rId}`)}`
  })),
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

// 保留供舊版 v0.13 Blueprint JSON 單向匯入濾除已廢除之 5 項舊素質
const LEGACY_REMOVED_MEN_TALENT_IDS = new Set([
  "womanizer", "buys_sex", "backs_off", "elope", "lend_demand"
]);

// 現行 11 項房客（男角）素質（v0.14+）
const VERIFIED_MEN_TALENTS = _buildTalents("man.talent", [
  "night_raid", "ply_drink", "blackmail", "ntr_hobby",
  "leads", "wants_led",
  "grow_charm", "grow_stealth", "grow_vitality", "grow_skill", "potent"
]);

const INNATE_HEROINE_TALENTS = _buildTalents("hero.talent.innate", [
  "money_weak", "drinker", "strong_drinker", "flirty", "night_owl", "danger_heat",
  "guiltless", "temperamental", "dependent", "crybaby", "shy_stranger", "cool", "serious"
]);

const ACQUIRED_HEROINE_TALENTS = _buildTalents("hero.talent.acq", [
  "sensitive_mouth", "sensitive_breast", "sensitive_pussy", "lewd", "creampie_lover",
  "cheater", "motherly", "tells_all", "exhibitionist", "milk", "seducer", "sells_body"
]);

const VERIFIED_UPGRADES = [
  "peephole", "secret_passage", "big_bed", "liquor_shelf", "kitchen", "futon",
  "kotatsu", "tatami", "garden", "roof", "lamp", "pump", "bath", "grand_bath",
  "gold_statue", "koi_pond", "signboard"
].map(id => ({ id, label: _T(`upgrade.${id}`) }));

const VERIFIED_ITEMS = [
  "vigor", "sedative", "aphro", "ovul", "forget", "stamina", "sleep",
  "camera", "spy_camera", "master_key", "letter_paper", "sake", "ring", "holed_condom", "aphro_incense", "sleep_incense",
  "yokan", "tea", "mushroom", "book", "manju", "ribbon", "black_tea", "flowers", "fine_sake", "aburaage", "cloth", "peach", "bamboo_shoot", "cucumber", "gear",
  "fish_small", "fish", "fish_big"
].map(id => ({ id, label: _T(`item.${id}`) }));

const SIDE_FLAG_SPECS = _buildFlags("side.flag", [
  "is_public", "disdain", "foul", "cheat_open", "self_confessed", "last_dumped"
]);

const HEROINE_SELF_FLAG_SPECS = _buildFlags("hero.flag", [
  "asleep", "solo", "bathing_home", "sleepless"
]);

const HEROINE_PREG_FLAG_SPECS = _buildFlags("hero.preg", [
  "known", "reveal", "told", "forced", "man_accepts_child"
]);

const MAN_FLAG_SPECS = _buildFlags("man.flag", [
  "natural_ntr", "gave_up", "sedated", "trained", "worked", "apology_tried"
]);

const SPECIAL_EVENT_LABELS = _buildDict("event", [
  "date", "date_plan", "sex", "paid", "entered", "lover", "exhibit", "leverage",
  "report", "trace", "broke_up", "sneak", "pregnancy", "pregnant_look",
  "kissed", "solo", "seen", "unknown", "cheat", "weird"
]);

const SOURCE_LABELS = _buildDict("source", ["seen", "told", "heard", "public", "suspect"]);

// 各禮物對應的喜愛女主角（供道具懸停提示使用）
const GIFT_FAVORITE_HEROINES = {
  yokan: ["reimu"],
  tea: ["reimu"],
  mushroom: ["marisa"],
  book: ["marisa"],
  manju: ["sanae"],
  ribbon: ["sanae", "sakuya"],
  black_tea: ["sakuya", "alice"],
  cloth: ["alice"],
  cucumber: ["nitori"],
  gear: ["nitori"]
};

// 各女主角對應的喜愛禮物清單（供 favorites_known 開關使用）
const HEROINE_FAVORITE_GIFTS = {
  reimu: ["yokan", "tea"],
  marisa: ["mushroom", "book"],
  sanae: ["manju", "ribbon"],
  sakuya: ["black_tea", "ribbon"],
  alice: ["cloth", "black_tea"],
  nitori: ["cucumber", "gear"]
};