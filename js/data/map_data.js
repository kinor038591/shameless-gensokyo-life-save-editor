// === 幻想鄉 7 區座標、房間定義與精簡網格配置（顯示文字統一由 lang_*.js 的 map.* 提供） ===

const MAP_ZONES_DEF = [
  {
    id: 'forest', // 魔法森林
    pos: { left: '30%', top: '20%' },
    compactRows: [
      [{ id: 'forest_path', span: 3 }], // 森林小徑
      [
        { id: 'forest_mushroom', span: 1 }, // 蘑菇叢生地
        { id: 'forest_marisa', span: 1 },   // 霧雨魔法店
        { id: 'forest_alice', span: 1 }     // 愛麗絲的家
      ]
    ],
    rooms: [
      { id: 'forest_path', x: 1, y: 1, w: 30, h: 3 },     // 森林小徑
      { id: 'forest_mushroom', x: 1, y: 4, w: 10, h: 4 }, // 蘑菇叢生地
      { id: 'forest_marisa', x: 11, y: 4, w: 10, h: 4 },  // 霧雨魔法店
      { id: 'forest_alice', x: 21, y: 4, w: 10, h: 4 }    // 愛麗絲的家
    ]
  },
  {
    id: 'mountain', // 妖怪之山
    pos: { left: '60%', top: '20%' },
    compactRows: [
      [
        { id: 'mountain_trail', span: 2 }, // 山路
        { id: 'mountain_river', span: 1 }  // 河邊
      ],
      [
        { id: 'mountain_moriya', span: 2 }, // 史守神社的院子
        { id: 'mountain_sanae', span: 1 }   // 早苗的房間
      ],
      [
        { isSpacer: true, span: 2 },
        { id: 'mountain_nitori', span: 1 }  // 荷取的家
      ]
    ],
    rooms: [
      { id: 'mountain_trail', x: 1, y: 1, w: 22, h: 3 },   // 山路
      { id: 'mountain_river', x: 23, y: 1, w: 8, h: 3 },   // 河邊
      { id: 'mountain_moriya', x: 1, y: 4, w: 20, h: 6 },  // 史守神社的院子
      { id: 'mountain_sanae', x: 21, y: 4, w: 10, h: 3 },  // 早苗的房間
      { id: 'mountain_nitori', x: 21, y: 7, w: 10, h: 3 }  // 荷取的家
    ]
  },
  {
    id: 'house', // 宅邸
    pos: { left: '40%', top: '50%' },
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
      { id: 'living', x: 1, y: 1, w: 24, h: 3 },                                    // 起居室
      { id: 'shower', x: 25, y: 1, w: 6, h: 3 },                                    // 浴室
      { id: 'corridor', x: 1, y: 4, w: 30, h: 2 },                                  // 走廊
      { id: 'room_pc', x: 1, y: 6, w: 10, h: 3, isSleepRoom: true },                // 自己房間
      { id: 'room_1', x: 11, y: 6, w: 10, h: 3, isSleepRoom: true },                // 房間 1
      { id: 'room_2', x: 21, y: 6, w: 10, h: 3, isSleepRoom: true },                // 房間 2
      { id: 'room_3', x: 1, y: 9, w: 10, h: 3, isSleepRoom: true },                 // 房間 3
      { id: 'room_4', x: 11, y: 9, w: 10, h: 3, isSleepRoom: true, noteKey: 'map.note.room_4' }, // 房間 4
      { id: 'room_5', x: 21, y: 9, w: 10, h: 3, isSleepRoom: true, noteKey: 'map.note.room_5' }  // 房間 5
    ]
  },
  {
    id: 'scarlet', // 紅魔館
    pos: { left: '70%', top: '50%' },
    compactRows: [
      [
        { id: 'scarlet_library', span: 1 }, // 圖書館
        { id: 'scarlet_hall', span: 1 },    // 大廳
        { id: 'scarlet_sakuya', span: 1 }   // 咲夜的房間
      ],
      [
        { isSpacer: true, span: 1 },
        { id: 'scarlet_gate', span: 1 },    // 大門
        { id: 'scarlet_lake', span: 1 }     // 湖畔
      ]
    ],
    rooms: [
      { id: 'scarlet_library', x: 1, y: 1, w: 10, h: 4 }, // 圖書館
      { id: 'scarlet_hall', x: 11, y: 1, w: 10, h: 4 },   // 大廳
      { id: 'scarlet_sakuya', x: 21, y: 1, w: 10, h: 4 }, // 咲夜的房間
      { id: 'scarlet_gate', x: 11, y: 5, w: 10, h: 4 },   // 大門
      { id: 'scarlet_lake', x: 21, y: 5, w: 10, h: 4 }    // 湖畔
    ]
  },
  {
    id: 'nagaya', // 長屋
    pos: { left: '24%', top: '55%' },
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
      { id: 'nagaya_gate', x: 1, y: 1, w: 15, h: 3 },                 // 玄關
      { id: 'nagaya_living', x: 16, y: 1, w: 15, h: 3 },              // 起居室
      { id: 'nagaya_room_1', x: 1, y: 4, w: 6, h: 4, isSleepRoom: true },  // 一號房
      { id: 'nagaya_room_2', x: 7, y: 4, w: 6, h: 4, isSleepRoom: true },  // 二號房
      { id: 'nagaya_room_3', x: 13, y: 4, w: 6, h: 4, isSleepRoom: true }, // 三號房
      { id: 'nagaya_room_4', x: 19, y: 4, w: 6, h: 4, isSleepRoom: true }, // 四號房
      { id: 'nagaya_room_5', x: 25, y: 4, w: 6, h: 4, isSleepRoom: true }  // 五號房
    ]
  },
  {
    id: 'shrine', // 博麗神社
    pos: { left: '75%', top: '80%' },
    compactRows: [
      [
        { id: 'shrine_grounds', span: 1 }, // 神社的院子
        { id: 'shrine_hall', span: 1 }     // 拜殿
      ],
      [
        { id: 'shrine_woods', span: 1 },   // 後面的森林
        { id: 'shrine_reimu', span: 1 },   // 靈夢的房間
        { isSpacer: true, span: 1 }
      ]
    ],
    rooms: [
      { id: 'shrine_grounds', x: 1, y: 1, w: 15, h: 4 }, // 神社的院子
      { id: 'shrine_hall', x: 16, y: 1, w: 15, h: 4 },   // 拜殿
      { id: 'shrine_woods', x: 1, y: 5, w: 10, h: 4 },   // 後面的森林
      { id: 'shrine_reimu', x: 11, y: 5, w: 10, h: 4 }   // 靈夢的房間
    ]
  },
  {
    id: 'village', // 人里
    pos: { left: '35%', top: '85%' },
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
        { id: 'village_nagaya', span: 1 }    // 情人旅館
      ]
    ],
    rooms: [
      { id: 'village_school', x: 1, y: 1, w: 10, h: 3 },   // 寺子屋
      { id: 'village_market', x: 11, y: 1, w: 10, h: 3 },  // 荷取的商店
      { id: 'village_backshop', x: 21, y: 1, w: 10, h: 3 },// 後巷小店
      { id: 'village_street', x: 1, y: 4, w: 30, h: 2 },   // 主街
      { id: 'village_agency', x: 1, y: 6, w: 6, h: 3 },    // 職業介紹所
      { id: 'village_bamboo', x: 7, y: 6, w: 6, h: 3 },    // 竹林
      { id: 'village_nagaya', x: 25, y: 6, w: 6, h: 3 }    // 情人旅館
    ]
  }
];