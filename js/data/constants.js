// === 靜態資料與選項定義（純鍵值版，所有顯示文字統一由 lang_*.js 提供） ===

const _T = (k) => (window.ACTIVE_LANG && window.ACTIVE_LANG[k]) || (typeof LANG_ZH_TW !== 'undefined' && LANG_ZH_TW[k]) || k;

const _buildPills = (group, vals) => vals.map(val => ({
  val,
  label: _T(`const.pill.${group}.${val}`),
  desc: _T(`const.pill.${group}.${val}.desc`)
}));

const _buildOpts = (group, vals) => vals.map(val => ({
  val,
  label: _T(`const.opt.${group}.${val === "" ? "empty" : val}`)
}));

const _buildTalents = (prefix, ids) => ids.map(id => ({
  id,
  label: _T(`const.talent.${prefix}.${id}`),
  desc: _T(`const.talent.${prefix}.${id}.desc`)
}));

const _buildFlags = (prefix, props) => props.map(prop => ({
  prop,
  label: _T(`const.flag.${prefix}.${prop}`),
  tooltip: _T(`const.flag.${prefix}.${prop}.tip`)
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

// v0.14 (Save v49+) 結構偵測輔助函式（相容舊版 v0.13）
function isV14Save(root = (typeof saveData !== 'undefined' ? saveData : null)) {
  if (!root) return false;
  return Number(root.version) >= 49 || Boolean(root.kokoroe_levels);
}

function isManV14(m, root = (typeof saveData !== 'undefined' ? saveData : null)) {
  if (m?.axes && (
    'approach' in m.axes || 'keep' in m.axes || 'stance' in m.axes ||
    'taste_trait' in m.axes || 'taste_scene' in m.axes
  )) {
    return true;
  }
  return isV14Save(root);
}

const PILL_OPTIONS = {
  pattern: _buildPills("pattern", ["naive", "chara", "pushy", "femboy"]),
  pattern_v13: _buildPills("pattern", ["naive", "chara", "pushy", "femboy", "futanari"]),
  power: _buildPills("power", ["weak", "mid", "strong", "strongest"]),
  size: _buildPills("size", ["tiny", "small", "large", "huge"]),
  cum_speed: _buildPills("cum_speed", ["early", "normal", "late"]),
  favorite: _buildPills("favorite", ["reimu", "marisa", "sanae", "sakuya", "alice", "nitori"]),
  fertility: _buildPills("fertility", ["off", "low", "normal", "high", "certain"]),
  // v0.14 男角新 6 軸（roughness 沿用）
  m_taste_trait: _buildPills("m_taste_trait", ["quiet", "shy", "bold"]),
  m_taste_scene: _buildPills("m_taste_scene", ["single", "lonely", "taken"]),
  m_approach: _buildPills("m_approach", ["court", "body"]),
  m_keep: _buildPills("m_keep", ["devoted", "harem"]),
  m_stance: _buildPills("m_stance", ["normal"]),
  roughness: _buildPills("roughness", ["gentle", "normal", "rough"]),
  // v0.13 舊版男角軸（相容舊檔）
  eagerness: _buildPills("eagerness", ["shy", "normal", "eager"]),
  pushiness: _buildPills("pushiness", ["yields", "persists", "forceful"]),
  levity: _buildPills("levity", ["stiff", "normal", "light"]),
  h_sociability: _buildPills("h_sociability", ["aloof", "reserved", "sociable", "outgoing"]),
  h_chastity: _buildPills("h_chastity", ["lover_only", "cautious", "moody", "easy"]),
  h_fickleness: _buildPills("h_fickleness", ["devoted", "careful", "fickle"]),
  h_jealousy: _buildPills("h_jealousy", ["easygoing", "jealous", "possessive"]),
  h_initiative: _buildPills("h_initiative", ["passive", "modest", "active"]),
  h_sensitivity: _buildPills("h_sensitivity", ["slightly_dull", "sensitive"]),
  h_loneliness: _buildPills("h_loneliness", ["fine", "sometimes", "lonely", "needy"]),
  h_libido: _buildPills("h_libido", ["low", "modest", "high"]),
  h_shyness: _buildPills("h_shyness", ["shy", "normal", "bold"])
};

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

const VERIFIED_OPTIONS = {
  slot: _buildOpts("slot", ["early", "morning", "noon", "evening", "night", "late"]),
  judge: _buildOpts("judge", ["difficulty", "auto_success", "auto_fail"]),
  difficulty: _buildOpts("difficulty", ["easy", "normal", "hard"]),
  fertility: PILL_OPTIONS.fertility.map(o => ({ val: o.val, label: o.label })),
  lend_level: _buildOpts("lend_level", ["all", "condom", "mouth", "none"]),
  relation: _buildOpts("relation", ["stranger", "friend", "crush", "lover", "wavering", "quarrel", "ex", "hate", "coerced", "submit"]),
  target_heroine: _buildOpts("target_heroine", ["", "reimu", "marisa", "sanae", "sakuya", "alice", "nitori"]),
  permanent_room: _buildOpts("permanent_room", [
    "", "room_1", "room_2", "room_3", "room_4", "room_5", "room_pc",
    "nagaya_room_1", "nagaya_room_2", "nagaya_room_3", "nagaya_room_4", "nagaya_room_5"
  ]),
  map_location: _MAP_LOCATION_PAIRS.map(([zId, rId]) => ({
    val: rId,
    label: `${_T(`map.zone.${zId}`)}｜${_T(`map.room.${rId}`)}`
  })),
  size: PILL_OPTIONS.size.map(o => ({ val: o.val, label: o.label })),
  cum_speed: PILL_OPTIONS.cum_speed.map(o => ({ val: o.val, label: o.label })),
  pattern: PILL_OPTIONS.pattern.map(o => ({ val: o.val, label: o.label })),
  pattern_v13: PILL_OPTIONS.pattern_v13.map(o => ({ val: o.val, label: o.label })),
  power: PILL_OPTIONS.power.map(o => ({ val: o.val, label: o.label })),
  favorite: PILL_OPTIONS.favorite.map(o => ({ val: o.val, label: o.label })),
  m_taste_trait: PILL_OPTIONS.m_taste_trait.map(o => ({ val: o.val, label: o.label })),
  m_taste_scene: PILL_OPTIONS.m_taste_scene.map(o => ({ val: o.val, label: o.label })),
  m_approach: PILL_OPTIONS.m_approach.map(o => ({ val: o.val, label: o.label })),
  m_keep: PILL_OPTIONS.m_keep.map(o => ({ val: o.val, label: o.label })),
  m_stance: PILL_OPTIONS.m_stance.map(o => ({ val: o.val, label: o.label })),
  eagerness: PILL_OPTIONS.eagerness.map(o => ({ val: o.val, label: o.label })),
  pushiness: PILL_OPTIONS.pushiness.map(o => ({ val: o.val, label: o.label })),
  roughness: PILL_OPTIONS.roughness.map(o => ({ val: o.val, label: o.label })),
  levity: PILL_OPTIONS.levity.map(o => ({ val: o.val, label: o.label }))
};

const REL_LABELS = _buildDict("const.rel", [
  "stranger", "friend", "crush", "lover", "wavering", "quarrel", "ex", "hate", "coerced", "submit"
]);

// v0.14 移除的 5 項舊男角行為素質（改由 approach / keep / stance 新軸接管）
const LEGACY_REMOVED_MEN_TALENT_IDS = new Set([
  "womanizer", "buys_sex", "backs_off", "elope", "lend_demand"
]);

// 完整 16 項清單（保留給 v0.13 舊檔與仲介所相容）
const VERIFIED_MEN_TALENTS = _buildTalents("men", [
  "night_raid", "ply_drink", "blackmail", "womanizer", "buys_sex", "ntr_hobby",
  "lend_demand", "leads", "wants_led", "backs_off", "elope",
  "grow_charm", "grow_stealth", "grow_vitality", "grow_skill", "potent"
]);

// v0.14 現行 11 項男角素質
const VERIFIED_MEN_TALENTS_V14 = VERIFIED_MEN_TALENTS.filter(t => !LEGACY_REMOVED_MEN_TALENT_IDS.has(t.id));

function getActiveMenTalents(v14Mode = isV14Save()) {
  return v14Mode ? VERIFIED_MEN_TALENTS_V14 : VERIFIED_MEN_TALENTS;
}

const INNATE_HEROINE_TALENTS = _buildTalents("hero", [
  "money_weak", "drinker", "strong_drinker", "flirty", "night_owl", "danger_heat",
  "guiltless", "temperamental", "dependent", "crybaby", "shy_stranger", "cool", "serious"
]);

const ACQUIRED_HEROINE_TALENTS = _buildTalents("acq", [
  "sensitive_mouth", "sensitive_breast", "sensitive_pussy", "lewd", "creampie_lover",
  "cheater", "motherly", "tells_all", "exhibitionist", "milk", "seducer", "sells_body"
]);

const VERIFIED_UPGRADES = [
  "peephole", "secret_passage", "big_bed", "liquor_shelf", "kitchen", "futon",
  "kotatsu", "tatami", "garden", "roof", "lamp", "pump", "bath", "grand_bath",
  "gold_statue", "koi_pond", "signboard"
].map(id => ({ id, label: _T(`const.upgrade.${id}`) }));

const VERIFIED_ITEMS = [
  "vigor", "sedative", "aphro", "ovul", "forget", "stamina", "sleep",
  "camera", "spy_camera", "master_key", "letter_paper", "sake", "ring", "holed_condom", "aphro_incense", "sleep_incense",
  "yokan", "tea", "mushroom", "book", "manju", "ribbon", "black_tea", "flowers", "fine_sake", "aburaage", "cloth", "peach", "bamboo_shoot", "cucumber", "gear",
  "fish_small", "fish", "fish_big"
].map(id => ({ id, label: _T(`const.item.${id}`) }));

const HEROINE_NAMES = _buildDict("const.hero.full", ["reimu", "marisa", "sanae", "sakuya", "alice", "nitori"]);
const HEROINE_SHORT_NAMES = _buildDict("const.hero.short", ["reimu", "marisa", "sanae", "sakuya", "alice", "nitori"]);

function getHeroineName(hKey, shortOnly = false) {
  if (shortOnly) return HEROINE_SHORT_NAMES[hKey] || HEROINE_NAMES[hKey] || hKey;
  return HEROINE_NAMES[hKey] || hKey;
}

const SIDE_FLAG_SPECS = _buildFlags("side", [
  "is_public", "disdain", "foul", "cheat_open", "self_confessed", "last_dumped"
]);

const HEROINE_SELF_FLAG_SPECS = _buildFlags("hself", [
  "asleep", "solo", "bathing_home", "sleepless"
]);

const HEROINE_PREG_FLAG_SPECS = _buildFlags("hpreg", [
  "known", "told", "forced", "man_accepts_child"
]);

const MAN_FLAG_SPECS = _buildFlags("man", [
  "natural_ntr", "gave_up", "sedated", "trained", "worked", "apology_tried"
]);

const SPECIAL_EVENT_LABELS = _buildDict("const.event", [
  "date", "date_plan", "sex", "paid", "entered", "lover", "exhibit", "leverage",
  "report", "trace", "broke_up", "sneak", "pregnancy", "pregnant_look",
  "kissed", "solo", "seen", "unknown", "cheat", "weird"
]);

const SOURCE_LABELS = _buildDict("const.source", ["seen", "told", "heard", "public", "suspect"]);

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