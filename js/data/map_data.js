// === 幻想鄉 8 區 49 房座標、房間常數（視線／可上鎖／預設住戶）與精簡網格配置 ===
// 顯示文字統一由 lang_*.js 的 map.* 提供

// 12 位女主角預設自宅房間（由 heroine_registry.js 單一事實來源衍生，維持全站既有常數名相容）
const HERO_DEFAULT_HOME_ROOMS = (typeof getHeroineDefaultHomeRoomMap === 'function')
  ? getHeroineDefaultHomeRoomMap()
  : {
      reimu:   'shrine_reimu',
      marisa:  'forest_marisa',
      sanae:   'mountain_sanae',
      sakuya:  'scarlet_sakuya',
      yukari:  'mayohiga_yukari',
      ran:     'mayohiga_ran',
      alice:   'forest_alice',
      kasen:   'shrine_kasen',
      keine:   'village_keine',
      mokou:   'village_mokou',
      nitori:  'mountain_nitori',
      meiling: 'scarlet_meiling'
    };

// 房間視線常數（對應遊戲原生視線詞條，保留供日後機制分析與擴充使用）
// sealed: 完全密室 | private: 密室 | private_sound: 密室(露音) | passers: 有人經過 | public: 眾目
const ROOM_SIGHT_TYPES = ['sealed', 'private', 'private_sound', 'passers', 'public'];

const MAP_ZONES_DEF = [
  {
    id: 'forest', icon: '🌲', // 魔法森林
    pos: { left: '26%', top: '18%' },
    compactRows: [
      [{ id: 'forest_path', span: 3 }], // 森林小徑
      [
        { id: 'forest_mushroom', span: 1 }, // 蘑菇叢生地
        { id: 'forest_marisa', span: 1 },   // 霧雨魔法店
        { id: 'forest_alice', span: 1 }     // 愛麗絲的家
      ]
    ],
    rooms: [
      { id: 'forest_path',     x: 1,  y: 1, w: 30, h: 3, sight: 'passers', lockable: false }, // 森林小徑
      { id: 'forest_mushroom', x: 1,  y: 4, w: 10, h: 4, sight: 'passers', lockable: false }, // 蘑菇叢生地
      { id: 'forest_marisa',   x: 11, y: 4, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'marisa' }, // 霧雨魔法店
      { id: 'forest_alice',    x: 21, y: 4, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'alice' }   // 愛麗絲的家
    ]
  },
  {
    id: 'mountain', icon: '⛰️', // 妖怪之山
    pos: { left: '58%', top: '18%' },
    compactRows: [
      [
        { id: 'mountain_trail', span: 2 },              // 山路
        { id: 'mountain_river', span: 1 }               // 河邊
      ],
      [
        { id: 'mountain_moriya', span: 2, rowSpan: 2 }, // 守矢神社的院子（跨 2 列對齊早苗與荷取）
        { id: 'mountain_sanae', span: 1 }               // 早苗的房間
      ],
      [
        { id: 'mountain_nitori', span: 1 }              // 荷取的家
      ]
    ],
    rooms: [
      { id: 'mountain_trail',  x: 1,  y: 1, w: 22, h: 3, sight: 'passers', lockable: false }, // 山路
      { id: 'mountain_river',  x: 23, y: 1, w: 8,  h: 3, sight: 'passers', lockable: false }, // 河邊
      { id: 'mountain_moriya', x: 1,  y: 4, w: 20, h: 6, sight: 'passers', lockable: false }, // 守矢神社的院子
      { id: 'mountain_sanae',  x: 21, y: 4, w: 10, h: 3, sight: 'private', lockable: true, defaultOwner: 'sanae' },  // 早苗的房間
      { id: 'mountain_nitori', x: 21, y: 7, w: 10, h: 3, sight: 'private', lockable: true, defaultOwner: 'nitori' }  // 荷取的家
    ]
  },
  {
    id: 'mayohiga', icon: '🏯', // 迷途之家
    pos: { left: '84%', top: '18%' },
    compactRows: [
      [{ id: 'mayohiga_garden', span: 3 }], // 庭院
      [
        { id: 'mayohiga_engawa', span: 1 }, // 檐廊
        { id: 'mayohiga_yukari', span: 1 }, // 紫的房間
        { id: 'mayohiga_ran', span: 1 }     // 藍的房間
      ]
    ],
    rooms: [
      { id: 'mayohiga_garden', x: 1,  y: 1, w: 30, h: 3, sight: 'passers', lockable: false }, // 庭院
      { id: 'mayohiga_engawa', x: 1,  y: 4, w: 10, h: 4, sight: 'passers', lockable: false }, // 檐廊
      { id: 'mayohiga_yukari', x: 11, y: 4, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'yukari' }, // 紫的房間
      { id: 'mayohiga_ran',    x: 21, y: 4, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'ran' }     // 藍的房間
    ]
  },
  {
    id: 'house', icon: '🏠', // 宅邸
    pos: { left: '42%', top: '48%' },
    compactRows: [
      [
        { id: 'living', span: 2 }, // 起居室
        { id: 'shower', span: 1 }  // 浴室
      ],
      [{ id: 'corridor', span: 3 }], // 走廊
      [
        { id: 'room_pc', span: 1, isSleepRoom: true }, // 自己房間
        { id: 'room_1', span: 1, isSleepRoom: true },  // 房間 1
        { id: 'room_2', span: 1, isSleepRoom: true }   // 房間 2
      ],
      [
        { id: 'room_3', span: 1, isSleepRoom: true },                      // 房間 3
        { id: 'room_4', span: 1, isSleepRoom: true, noteKey: 'map.note.room_4' }, // 房間 4
        { id: 'room_5', span: 1, isSleepRoom: true, noteKey: 'map.note.room_5' }  // 房間 5
      ]
    ],
    rooms: [
      { id: 'living',   x: 1,  y: 1, w: 24, h: 3, sight: 'passers',       lockable: false }, // 起居室
      { id: 'shower',   x: 25, y: 1, w: 6,  h: 3, sight: 'private_sound', lockable: false }, // 浴室
      { id: 'corridor', x: 1,  y: 4, w: 30, h: 2, sight: 'passers',       lockable: false }, // 走廊
      { id: 'room_pc',  x: 1,  y: 6, w: 10, h: 3, sight: 'private',       lockable: false, isSleepRoom: true, defaultOwner: 'pc' }, // 自己房間
      { id: 'room_1',   x: 11, y: 6, w: 10, h: 3, sight: 'private',       lockable: true,  isSleepRoom: true }, // 房間 1
      { id: 'room_2',   x: 21, y: 6, w: 10, h: 3, sight: 'private',       lockable: true,  isSleepRoom: true }, // 房間 2
      { id: 'room_3',   x: 1,  y: 9, w: 10, h: 3, sight: 'private',       lockable: true,  isSleepRoom: true }, // 房間 3
      { id: 'room_4',   x: 11, y: 9, w: 10, h: 3, sight: 'private',       lockable: true,  isSleepRoom: true, noteKey: 'map.note.room_4' }, // 房間 4
      { id: 'room_5',   x: 21, y: 9, w: 10, h: 3, sight: 'private',       lockable: true,  isSleepRoom: true, noteKey: 'map.note.room_5' }  // 房間 5
    ]
  },
  {
    id: 'scarlet', icon: '🏰', // 紅魔館
    pos: { left: '72%', top: '50%' },
    compactRows: [
      [
        { id: 'scarlet_library', span: 1 }, // 圖書館
        { id: 'scarlet_hall', span: 1 },    // 大廳
        { id: 'scarlet_sakuya', span: 1 }   // 咲夜的房間
      ],
      [
        { id: 'scarlet_meiling', span: 1 }, // 美鈴的房間
        { id: 'scarlet_gate', span: 1 },    // 大門
        { id: 'scarlet_lake', span: 1 }     // 湖畔
      ]
    ],
    rooms: [
      { id: 'scarlet_library', x: 1,  y: 1, w: 10, h: 4, sight: 'private', lockable: false }, // 圖書館（無主密室，不可上鎖）
      { id: 'scarlet_hall',    x: 11, y: 1, w: 10, h: 4, sight: 'passers', lockable: false }, // 大廳
      { id: 'scarlet_sakuya',  x: 21, y: 1, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'sakuya' },  // 咲夜的房間
      { id: 'scarlet_meiling', x: 1,  y: 5, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'meiling' }, // 美鈴的房間
      { id: 'scarlet_gate',    x: 11, y: 5, w: 10, h: 4, sight: 'passers', lockable: false }, // 大門
      { id: 'scarlet_lake',    x: 21, y: 5, w: 10, h: 4, sight: 'passers', lockable: false }  // 湖畔
    ]
  },
  {
    id: 'nagaya', icon: '🛖', // 長屋
    pos: { left: '18%', top: '52%' },
    compactRows: [
      [
        { id: 'nagaya_gate', span: 1 },   // 玄關
        { id: 'nagaya_living', span: 1 }  // 起居室
      ],
      [
        { id: 'nagaya_room_1', span: 1, isSleepRoom: true }, // 一號房
        { id: 'nagaya_room_2', span: 1, isSleepRoom: true }, // 二號房
        { id: 'nagaya_room_3', span: 1, isSleepRoom: true }  // 三號房
      ],
      [
        { id: 'nagaya_room_4', span: 1, isSleepRoom: true }, // 四號房
        { id: 'nagaya_room_5', span: 1, isSleepRoom: true }, // 五號房
        { isSpacer: true, span: 1 }
      ]
    ],
    rooms: [
      { id: 'nagaya_gate',   x: 1,  y: 1, w: 15, h: 3, sight: 'passers', lockable: false }, // 玄關
      { id: 'nagaya_living', x: 16, y: 1, w: 15, h: 3, sight: 'passers', lockable: false }, // 起居室
      { id: 'nagaya_room_1', x: 1,  y: 4, w: 6,  h: 4, sight: 'private', lockable: true, isSleepRoom: true }, // 一號房
      { id: 'nagaya_room_2', x: 7,  y: 4, w: 6,  h: 4, sight: 'private', lockable: true, isSleepRoom: true }, // 二號房
      { id: 'nagaya_room_3', x: 13, y: 4, w: 6,  h: 4, sight: 'private', lockable: true, isSleepRoom: true }, // 三號房
      { id: 'nagaya_room_4', x: 19, y: 4, w: 6,  h: 4, sight: 'private', lockable: true, isSleepRoom: true }, // 四號房
      { id: 'nagaya_room_5', x: 25, y: 4, w: 6,  h: 4, sight: 'private', lockable: true, isSleepRoom: true }  // 五號房
    ]
  },
  {
    id: 'shrine', icon: '⛩️', // 博麗神社
    pos: { left: '76%', top: '82%' },
    compactRows: [
      [
        { id: 'shrine_grounds', span: 1 }, // 神社的院子
        { id: 'shrine_hall', span: 1 }     // 拜殿
      ],
      [
        { id: 'shrine_woods', span: 1 },   // 後面的森林
        { id: 'shrine_reimu', span: 1 },   // 靈夢的房間
        { id: 'shrine_kasen', span: 1 }    // 華扇的房間
      ]
    ],
    rooms: [
      { id: 'shrine_grounds', x: 1,  y: 1, w: 15, h: 4, sight: 'passers', lockable: false }, // 神社的院子
      { id: 'shrine_hall',    x: 16, y: 1, w: 15, h: 4, sight: 'private', lockable: false }, // 拜殿（無主密室，不可上鎖）
      { id: 'shrine_woods',   x: 1,  y: 5, w: 10, h: 4, sight: 'passers', lockable: false }, // 後面的森林
      { id: 'shrine_reimu',   x: 11, y: 5, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'reimu' }, // 靈夢的房間
      { id: 'shrine_kasen',   x: 21, y: 5, w: 10, h: 4, sight: 'private', lockable: true, defaultOwner: 'kasen' }  // 華扇的房間
    ]
  },
  {
    id: 'village', icon: '🏮', // 人里
    pos: { left: '34%', top: '82%' },
    compactRows: [
      [
        { id: 'village_school', span: 1 },   // 寺子屋
        { id: 'village_market', span: 1 },   // 荷取的商店
        { id: 'village_backshop', span: 1 }  // 後巷小店
      ],
      [{ id: 'village_street', span: 3 }],   // 主街
      [
        { id: 'village_agency', span: 1 },   // 職業介紹所
        { id: 'village_bamboo', span: 1 },   // 竹林
        { id: 'village_inn', span: 1 }       // 情人旅館
      ],
      [
        { id: 'village_keine', span: 1 },    // 慧音的家
        { id: 'village_mokou', span: 1 },    // 妹紅的草庵
        { isSpacer: true, span: 1 }
      ]
    ],
    rooms: [
      { id: 'village_school',   x: 1,  y: 1, w: 10, h: 3, sight: 'public',  lockable: false }, // 寺子屋
      { id: 'village_market',   x: 11, y: 1, w: 10, h: 3, sight: 'public',  lockable: false }, // 荷取的商店
      { id: 'village_backshop', x: 21, y: 1, w: 10, h: 3, sight: 'public',  lockable: false }, // 後巷小店
      { id: 'village_street',   x: 1,  y: 4, w: 30, h: 2, sight: 'passers', lockable: false }, // 主街
      { id: 'village_agency',   x: 1,  y: 6, w: 6,  h: 3, sight: 'public',  lockable: false }, // 職業介紹所
      { id: 'village_bamboo',   x: 7,  y: 6, w: 6,  h: 3, sight: 'passers', lockable: false }, // 竹林
      { id: 'village_keine',    x: 13, y: 6, w: 6,  h: 3, sight: 'private', lockable: true, defaultOwner: 'keine' }, // 慧音的家
      { id: 'village_mokou',    x: 19, y: 6, w: 6,  h: 3, sight: 'private', lockable: true, defaultOwner: 'mokou' }, // 妹紅的草庵
      { id: 'village_inn',      x: 25, y: 6, w: 6,  h: 3, sight: 'sealed',  lockable: true }   // 情人旅館（完全密室，須同行進入）
    ]
  }
];

// 快速查詢表：依 roomId 取得所屬區域與房間常數
const MAP_ROOM_META_BY_ID = (() => {
  const map = {};
  MAP_ZONES_DEF.forEach(z => {
    z.rooms.forEach(r => {
      map[r.id] = { ...r, zoneId: z.id, zoneIcon: z.icon };
    });
  });
  return map;
})();

function getRoomMetaById(roomId) {
  return MAP_ROOM_META_BY_ID[roomId] || null;
}

function isRoomLockable(roomId) {
  return Boolean(MAP_ROOM_META_BY_ID[roomId]?.lockable);
}

// 單一事實來源：衍生區域順序、區域圖示與宅邸／長屋睡房 ID（供 constants.js / game_logic.js / tab_4_map.js 共用）
const MAP_ZONE_DISPLAY_ORDER = [
  'house', 'nagaya', 'village', 'shrine', 'scarlet', 'mountain', 'forest', 'mayohiga'
];

const MAP_ZONE_ICONS = Object.fromEntries(
  MAP_ZONES_DEF.map(z => [z.id, z.icon || ''])
);

const MANSION_GUEST_ROOM_IDS = ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'];
const NAGAYA_ROOM_IDS = ['nagaya_room_1', 'nagaya_room_2', 'nagaya_room_3', 'nagaya_room_4', 'nagaya_room_5'];
