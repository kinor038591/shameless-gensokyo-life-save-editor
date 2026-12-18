# ShamelessGensokyoLife Save Editor — 多語言實機原文核對清單 (I18N_CHECKLIST)

- **產生時間**：2026-12-18 14:52:28
- **涵蓋嚴格度**：S 必原文 ＋ A 建議原文（共 **530** 條，已折疊同術語別名 5 條，已排除純 [UI] 5 條，待驗錯 [OCR] 1 條，待觀測 [HOLD] 27 條，計分語系已確認 **421 / 530 (79%)**）
- **`[x]` 計分語系**：日本語 (`ja`)、English (`en`)、简体中文 (`zh_cn`)、한국어 (`ko`)
- **標記說明**：`[x]` 代表計分語系皆為 `[ORIG]`（或 `[UI]`）；`[OCR]` 為實機擷取待驗錯；`[HOLD]` 為遊戲相關但目前難觀測原文；`[TEMP]` 為暫譯待核對；`(缺)` 為尚未填寫。

> 🌐 **公開協作精簡版**：已隱藏內部作業備註與術語參照碼。若表格中標註 `[TEMP]`、`[OCR]` 或 `(缺)` 與遊戲實機顯示不符，歡迎於 GitHub Issue 提供實機原文或截圖協助完善！

## 各語系進度總覽

| 語系 | 已填入譯文 | S 級必原文實機確認 | ORIG / UI / OCR / HOLD / TEMP |
| :--- | :---: | :---: | :---: |
| 繁體中文 (`zh_tw`) | 2626/2626 (100%) | 0/344 (0%) | 0 / 2626 / 0 / 0 / 0 |
| 日本語 (`ja`) | 2626/2626 (100%) | 339/344 (99%) | 458 / 547 / 0 / 27 / 1594 |
| English (`en`) | 2626/2626 (100%) | 336/344 (98%) | 448 / 547 / 0 / 27 / 1604 |
| 简体中文 (`zh_cn`) | 2626/2626 (100%) | 337/344 (98%) | 466 / 559 / 0 / 5 / 1596 |
| 한국어 (`ko`) | 2626/2626 (100%) | 335/344 (97%) | 446 / 547 / 1 / 27 / 1605 |

## 🎮 遊戲實機

### 角色通用數值與狀態 (stat / drunk) `game_stats`（11 / 14）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `stat.money` | S | 金錢 `[UI]` | お金 | Money | 金钱 | 돈 |
| [x] | `stat.lust` | S | 性慾 `[UI]` | 性欲 | Lust | 性欲 | 성욕 |
| [x] | `stat.trust` | S | 信用 `[UI]` | 信用 | Trust | 信用 | 신용 |
| [x] | `stat.charm` | S | 魅力 `[UI]` | 魅力 | Charm | 魅力 | 매력 |
| [x] | `stat.skill` | S | 性技 `[UI]` | 性技 | Technique | 性技 | 성기술 |
| [x] | `stat.vitality` | S | 體力 `[UI]` | 体力 | Stamina | 体力 | 체력 |
| [x] | `stat.stealth` | S | 隱秘 `[UI]` | 隠密 | Stealth | 隐秘 | 은밀 |
| [x] | `stat.ap` | S | 行動力 `[UI]` | 行動力 | Action Points | 行动力 | 행동력 |
| [ ] | `stat.stamina_max` | A | 體力上限 `[UI]` | 体力上限 `[TEMP]` | Max Stamina `[TEMP]` | 体力上限 `[TEMP]` | 체력 상한 `[TEMP]` |
| [x] | `drunk.1` | S | 微醉 `[UI]` | 軽酔い | Lightly drunk | 微醉 | 가볍게 취함 |
| [x] | `drunk.2` | S | 大醉 `[UI]` | 深酔い | Very drunk | 大醉 | 거나하게 취함 |
| [x] | `drunk.3` | S | 爛醉 `[UI]` | 泥酔 | Wasted | 烂醉 | 만취 |
| [ ] | `stat.hypno` | A | 催眠狀態 `[UI]` | 催眠状態 `[TEMP]` | Hypnotized `[TEMP]` | 催眠状态 `[TEMP]` | 최면 상태 `[TEMP]` |
| [ ] | `stat.sleep_drug` | A | 安眠藥效中 `[UI]` | 睡眠薬効果中 `[TEMP]` | Sleeping Pill Active `[TEMP]` | 安眠药效中 `[TEMP]` | 수면제 약효 중 `[TEMP]` |

### 主角稱號與解鎖條件 (titles) `game_titles`（30 / 30）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `titles.hard_worker` | S | 不辭辛勞 `[UI]` | 骨惜しみしない | Tireless | 不辞辛劳 | 몸 사리지 않는 일꾼 |
| [x] | `titles.hard_worker.cond` | A | 由成就「揮汗的房東」(工作10次)解鎖 `[UI]` | 実績「汗かく大家」(10回働く)で開いた | Unlocked by achievement "The Landlord Breaks a Sweat" (Work 10 … | 由成就「挥汗的房东」(工作10次)解锁 | 업적 「땀 흘리는 집주인」 (10번 일하기) 달성으로 열렸다 |
| [x] | `titles.village_face` | S | 人里的頭面人物 `[UI]` | 人里の顔役 | Village Bigwig | 人里的头面人物 | 인간 마을의 유지 |
| [x] | `titles.village_face.cond` | A | 由成就「無人不知的房東」(信用達到A)解鎖 `[UI]` | 実績「誰もが知る大家」(信用がAに届く)で開いた | Unlocked by achievement "The Landlord Everyone Knows" (Trust re… | 由成就「无人不知的房东」(信用达到A)解锁 | 업적 「모두가 아는 집주인」 (신용이 A에 도달하기) 달성으로 열렸다 |
| [x] | `titles.workshop_regular` | S | 商店的老主顧 `[UI]` | 商店のお得意様 | Valued Customer | 商店的老主顾 | 상점의 단골손님 |
| [x] | `titles.workshop_regular.cond` | A | 由成就「老主顧」 (在荷取的商店購買10次(包括宅邸改裝訂單))解鎖 `[UI]` | 実績「常連さん」(にとりの商店で10回買う(屋敷の手直しの注文も))で開いた | Unlocked by achievement "Regular Customer" (Buy at Nitori's sho… | 由成就「老主顾」 (在荷取的商店购买10次(包括宅邸改装订单))解锁 | 업적 「단골손님」 (니토리의 상점에서 10번 사기 (저택 개조 주문도 포함)) 달성으로 열렸다 |
| [x] | `titles.nouveau_landlord` | S | 暴發戶房東 `[UI]` | 成金大家 | Nouveau-Riche Landlord | 暴发户房东 | 벼락부자 집주인 |
| [x] | `titles.nouveau_landlord.cond` | A | 由成就「金光閃閃的起居室」(在起居室擺上金色荷取像)解鎖 `[UI]` | 実績「金ぴかの居間」(居間に金のにとり像を置く)で開いた | Unlocked by achievement "The Gilded Living Room" (Place the gol… | 由成就「金光闪闪的起居室」(在起居室摆上金色荷取像)解锁 | 업적 「번쩍번쩍한 거실」 (거실에 황금 니토리 상 두기) 달성으로 열렸다 |
| [x] | `titles.elegant_landlord` | S | 風雅的房東 `[UI]` | 風流な大家 | Refined Landlord | 风雅的房东 | 풍류를 아는 집주인 |
| [x] | `titles.elegant_landlord.cond` | A | 由成就「錦鯉畅游的庭院」(在庭院里挖大池塘,放養錦鯉)解鎖 `[UI]` | 実績「鯉の泳ぐ庭」(庭に大池を作って鯉を放す)で開いた | Unlocked by achievement "A Garden of Koi" (Dig a large pond in … | 由成就「锦鲤畅游的庭院」(在庭院里挖大池塘,放养锦鲤)解锁 | 업적 「잉어가 헤엄치는 정원」 (정원에 큰 연못을 만들고 잉어 풀기) 달성으로 열렸다 |
| [x] | `titles.famous_house` | S | 遠近聞名的宅邸之主 `[UI]` | 名の通った屋敷の主 | Master of a Famous Mansion | 远近闻名的宅邸之主 | 이름난 저택의 주인 |
| [x] | `titles.famous_house.cond` | A | 由成就「掛起招牌」(在大門掛上宅邸的招牌)解鎖 `[UI]` | 実績「看板を掲げる」(門に屋敷の看板を掲げる)で開いた | Unlocked by achievement "Hanging the Signboard" (Hang the mansi… | 由成就「挂起招牌」(在大门挂上宅邸的招牌)解锁 | 업적 「간판 걸기」 (정문에 저택 간판 걸기) 달성으로 열렸다 |
| [x] | `titles.landlord` | S | 房東 `[UI]` | 大家 | Landlord | 房东 | 집주인 |
| [x] | `titles.landlord.cond` | A | 從一開始 `[UI]` | 初めから | From the start | 从一开始 | 처음부터 |
| [x] | `titles.good_landlord` | S | 可靠的房東 `[UI]` | 頼れる大家 | Dependable Landlord | 可靠的房东 | 믿음직한 집주인 |
| [x] | `titles.good_landlord.cond` | A | 由成就「滿房」(宅邸的單間全部住滿)解鎖 `[UI]` | 実績「空き部屋なし」(屋敷の個室が全部埋まる)で開いた | Unlocked by achievement "No Vacancy" (Every private room in the… | 由成就「满房」(宅邸的单间全部住满)解锁 | 업적 「빈방 없음」 (저택의 개인실이 전부 차기) 달성으로 열렸다 |
| [x] | `titles.traveler` | S | 幻想鄉的旅人 `[UI]` | 幻想郷の旅人 | Gensokyo Traveler | 幻想乡的旅人 | 환상향의 나그네 |
| [x] | `titles.traveler.cond` | A | 由成就「游遍幻想鄉」(造訪所有區域)解鎖 `[UI]` | 実績「幻想郷を一巡り」(すべてのエリアを訪ねる)で開いた | Unlocked by achievement "A Tour of Gensokyo" (Visit every area) | 由成就「游遍幻想乡」(造访所有区域)解锁 | 업적 「환상향 한 바퀴」 (모든 지역을 방문하기) 달성으로 열렸다 |
| [x] | `titles.sweets_regular` | S | 甜品店的常客 `[UI]` | 甘味処の常連 | Sweet Shop Regular | 甜品店的常客 | 디저트 가게 단골 |
| [x] | `titles.sweets_regular.cond` | A | 由成就「名勝結伴游」(約會時去5個地方(和誰都可以))解鎖 `[UI]` | 実績「名所の連れ歩き」(デートで5か所に行く(誰とでもよい))で開いた | Unlocked by achievement "Touring the Sights Together" (Go to 5 … | 由成就「名胜结伴游」(约会时去5个地方(和谁都可以))解锁 | 업적 「명소 나들이」 (데이트로 5곳에 가기 (누구와든 좋다)) 달성으로 열렸다 |
| [x] | `titles.doting` | S | 慈父 `[UI]` | 子煩悩 | Doting Father | 慈父 | 자식 바보 |
| [x] | `titles.doting.cond` | A | 由成就「呱呱墜地」(主人公的孩子出生)解鎖 `[UI]` | 実績「産声」(主人公の子が生まれる)で開いた | Unlocked by achievement "First Cry" (Your child is born) | 由成就「呱呱坠地」(主人公的孩子出生)解锁 | 업적 「첫 울음소리」 (주인공의 아이가 태어나기) 달성으로 열렸다 |
| [x] | `titles.sneak` | S | 躡手躡腳的高手 `[UI]` | 忍び足の名人 | Master of the Silent Step | 蹑手蹑脚的高手 | 발소리 죽이기의 명인 |
| [x] | `titles.sneak.cond` | A | 由成就「鬼迷心竅」(第一次偷東西、隱秘A)解鎖 `[UI]` | 実績「魔が差す」(初めて盗む・隠密がA)で開いた | Unlocked by achievement "A Moment of Weakness" (Steal for the f… | 由成就「鬼迷心窍」(第一次偷东西、隐秘A)解锁 | 업적 「마가 끼다」 (처음으로 훔치기·은밀 A) 달성으로 열렸다 |
| [x] | `titles.photographer` | S | 攝影師 `[UI]` | 写真家 | Photographer | 摄影师 | 사진가 |
| [x] | `titles.photographer.cond` | A | 由成就「相冊的一頁」(相冊里有10張)解鎖 `[UI]` | 実績「写真帳の頁」(写真帳に10枚)で開いた | Unlocked by achievement "Pages of the Album" (10 photos in the … | 由成就「相册的一页」(相册里有10张)解锁 | 업적 「사진첩의 한 페이지」 (사진첩에 10장) 달성으로 열렸다 |
| [x] | `titles.ladies_man` | S | 情聖 `[UI]` | 色男 | Ladies' Man | 情圣 | 바람둥이 |
| [x] | `titles.ladies_man.cond` | A | 由成就「戀人眾多的寄宿屋」(同時與3人成為戀人)解鎖 `[UI]` | 実績「恋人の多い下宿」(同時に3人と恋人になる)で開いた | Unlocked by achievement "A Boarding House of Many Lovers" (Have… | 由成就「恋人众多的寄宿屋」(同时与3人成为恋人)解锁 | 업적 「연인이 많은 하숙」 (동시에 3명과 연인이 되기) 달성으로 열렸다 |
| [x] | `titles.hypnotist` | S | 催眠師 `[UI]` | 催眠術師 | Hypnotist | 催眠师 | 최면술사 |
| [x] | `titles.hypnotist.cond` | A | 由成就「一切開始運轉」(催眠裝置達到階段6)解鎖 `[UI]` | 実績「すべてが回り出す」(催眠装置が段階6に届く)で開いた | Unlocked by achievement "Everything Starts Turning" (The hypnos… | 由成就「一切开始运转」(催眠装置达到阶段6)解锁 | 업적 「모든 것이 돌아가기 시작한다」 (최면 장치를 6단계까지 올리기) 달성으로 열렸다 |

### 主角心得技能樹 (kokoroe) `game_kokoroe`（56 / 56）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `kokoroe.cat.life` | A | 生活 `[UI]` | 暮らし | Daily Life | 生活 | 생활 |
| [x] | `kokoroe.wage.eff` | A | 工作時的收入 `[UI]` | 働いた時の稼ぎ | Earnings from work | 工作时的收入 | 일했을 때의 벌이 |
| [x] | `kokoroe.wage.lv.1` | S | 勤勉 `[UI]` | 勤勉 | Diligence | 勤勉 | 근면 |
| [x] | `kokoroe.wage.lv.2` | S | 勤勞者 `[UI]` | 働き者 | Hard Worker | 勤劳者 | 부지런한 일꾼 |
| [x] | `kokoroe.wage.lv.3` | S | 超級勞動者 `[UI]` | 超労働者 | Super Worker | 超级劳动者 | 철인 노동자 |
| [x] | `kokoroe.trust.eff` | A | 信用的上升幅度 `[UI]` | 信用の上がり方 | How Trust rises | 信用的上升幅度 | 신용이 오르는 정도 |
| [x] | `kokoroe.trust.lv.1` | S | 笑臉迎人 `[UI]` | 愛想よし | Affable | 笑脸迎人 | 상냥함 |
| [x] | `kokoroe.trust.lv.2` | S | 頭面人物 `[UI]` | 顔役 | Bigwig | 头面人物 | 유지 |
| [x] | `kokoroe.nitori_price.eff` | A | 荷取商店的價格 `[UI]` | にとりの商店の値段 | Prices at Nitori's Shop | 荷取商店的价格 | 니토리의 상점 가격 |
| [x] | `kokoroe.nitori_price.lv.1` | S | 常客 `[UI]` | 常連客 | Regular Customer | 常客 | 단골손님 |
| [x] | `kokoroe.nitori_price.lv.2` | S | 砍價高手 `[UI]` | 値切り上手 | Skilled Haggler | 砍价高手 | 흥정의 고수 |
| [x] | `kokoroe.cat.social` | A | 社交 `[UI]` | 人づきあい | Socializing | 社交 | 대인 관계 |
| [x] | `kokoroe.affection.eff` | A | 好感度的上升幅度 `[UI]` | 好感度の上がり方 | How Affection rises | 好感度的上升幅度 | 호감도가 오르는 정도 |
| [x] | `kokoroe.affection.lv.1` | S | 待人和善 `[UI]` | 人当たり | Amiable | 待人和善 | 붙임성 |
| [x] | `kokoroe.affection.lv.2` | S | 喜歡與人相處 `[UI]` | 人好き | People Person | 喜欢与人相处 | 호감형 |
| [x] | `kokoroe.affection.lv.3` | S | 萬人迷 `[UI]` | 人たらし | Charmer | 万人迷 | 마성의 매력 |
| [x] | `kokoroe.invite.eff` | A | 邀請來宅邸時被接受的容易度 `[UI]` | 屋敷に誘った時の受けてもらいやすさ | Chance mansion invitations are accepted | 邀请来宅邸时被接受的容易度 | 저택에 살자고 권했을 때 받아들여지기 쉬운 정도 |
| [x] | `kokoroe.invite.lv.1` | S | 能說會道 `[UI]` | 口上手 | Smooth Talker | 能说会道 | 말솜씨 |
| [x] | `kokoroe.invite.lv.2` | S | 可靠的屋主 `[UI]` | 頼れる家主 | Dependable | 可靠的屋主 | 듬직한 집주인 |
| [x] | `kokoroe.away_talk.eff` | A | 在宅邸外面交談時的好感度 `[UI]` | 屋敷の外での会話の好感度 | Affection from talks outside the mansion | 在宅邸外面交谈时的好感度 | 저택 밖에서 나누는 대화의 호감도 |
| [x] | `kokoroe.away_talk.lv.1` | S | 慣於旅行 `[UI]` | 旅慣れ | Seasoned Traveler | 惯于旅行 | 여행에 익숙함 |
| [x] | `kokoroe.away_talk.lv.2` | S | 漂泊客 `[UI]` | 風来坊 | Wanderer | 漂泊客 | 떠돌이 |
| [x] | `kokoroe.date_affection.eff` | A | 約會時好感度的提升 `[UI]` | デートの好感度の上がり | Affection gained on dates | 约会时好感度的提升 | 데이트로 오르는 호감도 |
| [x] | `kokoroe.date_affection.lv.1` | S | 結伴同遊 `[UI]` | 連れ歩き | Out and About | 结伴同游 | 함께 다니기 |
| [x] | `kokoroe.date_affection.lv.2` | S | 名勝通 `[UI]` | 名所通 | Sightseeing Buff | 名胜通 | 명소통 |
| [x] | `kokoroe.date_affection.lv.3` | S | 幽會達人 `[UI]` | 逢瀬の達人 | Master of Trysts | 幽会达人 | 밀회의 달인 |
| [x] | `kokoroe.date_hint.eff` | A | Lv1 給合她喜好的答案做標記 ○ ／ Lv2 不合她喜好的答案也做標記 × `[UI]` | Lv1 好みに合う答えに印 ○ ／ Lv2 合わない答えにも印 × | Lv1 Marks answers she'd like ○ / Lv2 Also marks answers she wou… | Lv1 给合她喜好的答案做标记 ○ ／ Lv2 不合她喜好的答案也做标记 × | Lv1 취향에 맞는 답에 표시 ○ / Lv2 맞지 않는 답에도 표시 × |
| [x] | `kokoroe.date_hint.lv.1` | S | 善解人意 `[UI]` | 察し上手 | Perceptive | 善解人意 | 눈치 빠름 |
| [x] | `kokoroe.date_hint.lv.2` | S | 心有靈犀 `[UI]` | 以心伝心 | Unspoken Bond | 心有灵犀 | 이심전심 |
| [x] | `kokoroe.mother_talk.eff` | A | 與有孩子的女孩交談時的好感度 `[UI]` | 子供のいる子への会話の好感度 | Affection from talks with mothers | 与有孩子的女孩交谈时的好感度 | 아이가 있는 히로인과의 대화 호감도 |
| [x] | `kokoroe.mother_talk.lv.1` | S | 喜歡孩子 `[UI]` | 子ども好き | Loves Kids | 喜欢孩子 | 아이를 좋아함 |
| [x] | `kokoroe.mother_talk.lv.2` | S | 帶娃能手 `[UI]` | 子守上手 | Good with Kids | 带娃能手 | 아이 돌보기 명수 |
| [x] | `kokoroe.cat.stealth` | A | 暗中 `[UI]` | こっそり | Sneaking | 暗中 | 몰래 |
| [x] | `kokoroe.stealth.eff` | A | 偷看失手、偷看、偷竊時被發現的幾率 `[UI]` | 覗き損ねる・覗く・盗むで見つかる率 | Chance of being caught when a peek fails, peeking or stealing | 偷看失手、偷看、偷窃时被发现的几率 | 엿보기 실패·엿보기·훔치기에서 들킬 확률 |
| [x] | `kokoroe.stealth.lv.1` | S | 輕抬腳 `[UI]` | 抜き足 | Tiptoe | 轻抬脚 | 발끝 걷기 |
| [x] | `kokoroe.stealth.lv.2` | S | 輕落步 `[UI]` | 差し足 | Soft Step | 轻落步 | 살금걸음 |
| [x] | `kokoroe.stealth.lv.3` | S | 躡手躡腳 `[UI]` | 忍び足 | Silent Step | 蹑手蹑脚 | 발소리 죽이기 |
| [x] | `kokoroe.photo.eff` | A | 拍照時被察覺的機率 `[UI]` | 写真を撮る時に気づかれる率 | Chance of being noticed taking photos | 拍照时被察觉的几率 | 사진을 찍을 때 들킬 확률 |
| [x] | `kokoroe.photo.lv.1` | S | 偷拍 `[UI]` | 盗み撮り | Sneak Shots | 偷拍 | 몰래 찍기 |
| [x] | `kokoroe.photo.lv.2` | S | 快拍 `[UI]` | 早撮り | Quick Shutter | 快拍 | 순간 포착 |
| [x] | `kokoroe.excuse.eff` | A | 聽到出軌傳聞的其他戀人起疑的機率 `[UI]` | 浮気の噂を聞いたほかの恋人に疑われる率 | Chance other lovers suspect you over cheating rumors | 听到出轨传闻的其他恋人起疑的几率 | 바람 소문을 들은 다른 연인에게 의심받을 확률 |
| [x] | `kokoroe.excuse.lv.1` | S | 開脫 `[UI]` | 言い逃れ | Smooth Excuses | 开脱 | 발뺌 |
| [x] | `kokoroe.excuse.lv.2` | S | 巧舌如簧 `[UI]` | 二枚舌 | Forked Tongue | 巧舌如簧 | 일구이언 |
| [x] | `kokoroe.cat.hypno` | A | 催眠 `[UI]` | 催眠 | Hypnosis | 催眠 | 최면 |
| [x] | `kokoroe.hypno_odd.eff` | A | 逐個施加催眠時「舉止反常」的機率 `[UI]` | 1人ずつかける時の「様子がおかしい」の率 | Chance of "something's off" when hypnotizing one at a time | 逐个施加催眠时「举止反常」的几率 | 한 명씩 걸 때 「모습이 이상하다」 상태가 될 확률 |
| [x] | `kokoroe.hypno_odd.lv.1` | S | 暗示高手 `[UI]` | 暗示上手 | Suggestion Adept | 暗示高手 | 암시의 명수 |
| [x] | `kokoroe.hypno_odd.lv.2` | S | 術法老手 `[UI]` | 術の手練れ | Master of the Art | 术法老手 | 술법의 달인 |
| [x] | `kokoroe.cat.extra` | A | 番外 `[UI]` | おまけ | Extras | 番外 | 덤 |
| [x] | `kokoroe.judge_success.eff` | A | 主角的判定必定成功 `[UI]` | 主人公の判定が必ず成功する | Your checks always succeed | 主人公的判定必定成功 | 주인공의 판정이 반드시 성공한다 |
| [x] | `kokoroe.judge_success.lv.1` | S | 必定成功 `[UI]` | 必ず成功 | Always Succeed | 必定成功 | 반드시 성공 |
| [x] | `kokoroe.judge_fail.eff` | A | 主角的判定必定失敗 `[UI]` | 主人公の判定が必ず失敗する | Your checks always fail | 主人公的判定必定失败 | 주인공의 판정이 반드시 실패한다 |
| [x] | `kokoroe.judge_fail.lv.1` | S | 必定失敗 `[UI]` | 必ず失敗 | Always Fail | 必定失败 | 반드시 실패 |
| [x] | `kokoroe.stamina_free.eff` | A | 鍛鍊、工作、親密行為都不消耗體力 `[UI]` | 鍛える・働く・えっちで体力が減らない | Training, working and sex don't use up Stamina | 锻炼、工作、做爱都不消耗体力 | 단련·일·야한 짓으로 체력이 줄지 않는다 |
| [x] | `kokoroe.stamina_free.lv.1` | S | 體力不減少 `[UI]` | 体力が減らない | Stamina never drops | 体力不减少 | 체력이 줄지 않는다 |
| [x] | `kokoroe.ap_free.eff` | A | 行動也不會減少行動力（時段只會透過「下一步」推進） `[UI]` | 行動しても行動力が減らない(時間帯は「次へ」でだけ進む) | Actions don't use up Action points (the time of day only advanc… | 行动也不会减少行动力（时段只会通过「下一步」推进） | 행동해도 행동력이 줄지 않는다 (시간대는 「다음」으로만 넘어간다) |
| [x] | `kokoroe.ap_free.lv.1` | S | 行動力不減 `[UI]` | 行動力が減らない | AP never drops | 行动力不减 | 행동력이 줄지 않는다 |

### 女角姓名 (hero.name) `game_hero_names`（24 / 24）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `hero.name.full.reimu` | S | 博麗靈夢 `[UI]` | 博麗霊夢 | Reimu Hakurei | 博丽灵梦 | 하쿠레이 레이무 |
| [x] | `hero.name.full.marisa` | S | 霧雨魔理沙 `[UI]` | 霧雨魔理沙 | Marisa Kirisame | 雾雨魔理沙 | 키리사메 마리사 |
| [x] | `hero.name.full.sanae` | S | 東風谷早苗 `[UI]` | 東風谷早苗 | Sanae Kochiya | 东风谷早苗 | 코치야 사나에 |
| [x] | `hero.name.full.sakuya` | S | 十六夜咲夜 `[UI]` | 十六夜咲夜 | Sakuya Izayoi | 十六夜咲夜 | 이자요이 사쿠야 |
| [x] | `hero.name.full.yukari` | S | 八雲紫 `[UI]` | 八雲紫 | Yukari Yakumo | 八云紫 | 야쿠모 유카리 |
| [x] | `hero.name.full.ran` | S | 八雲藍 `[UI]` | 八雲藍 | Ran Yakumo | 八云蓝 | 야쿠모 란 |
| [x] | `hero.name.full.alice` | S | 愛麗絲·瑪格特羅依德 `[UI]` | アリス・マーガトロイド | Alice Margatroid | 爱丽丝·玛格特罗依德 | 앨리스 마가트로이드 |
| [x] | `hero.name.full.kasen` | S | 茨木華扇 `[UI]` | 茨木華扇 | Kasen Ibaraki | 茨木华扇 | 이바라키 카센 |
| [x] | `hero.name.full.keine` | S | 上白澤慧音 `[UI]` | 上白沢慧音 | Keine Kamishirasawa | 上白泽慧音 | 카미시라사와 케이네 |
| [x] | `hero.name.full.mokou` | S | 藤原妹紅 `[UI]` | 藤原妹紅 | Fujiwara no Mokou | 藤原妹红 | 후지와라노 모코우 |
| [x] | `hero.name.full.nitori` | S | 河城荷取 `[UI]` | 河城にとり | Nitori Kawashiro | 河城荷取 | 카와시로 니토리 |
| [x] | `hero.name.full.meiling` | S | 紅美鈴 `[UI]` | 紅美鈴 | Hong Meiling | 红美铃 | 홍 메이린 |
| [x] | `hero.name.short.reimu` | S | 靈夢 `[UI]` | 霊夢 | Reimu | 灵梦 | 레이무 |
| [x] | `hero.name.short.marisa` | S | 魔理沙 `[UI]` | 魔理沙 | Marisa | 魔理沙 | 마리사 |
| [x] | `hero.name.short.sanae` | S | 早苗 `[UI]` | 早苗 | Sanae | 早苗 | 사나에 |
| [x] | `hero.name.short.sakuya` | S | 咲夜 `[UI]` | 咲夜 | Sakuya | 咲夜 | 사쿠야 |
| [x] | `hero.name.short.yukari` | S | 紫 `[UI]` | 紫 | Yukari | 紫 | 유카리 |
| [x] | `hero.name.short.ran` | S | 藍 `[UI]` | 藍 | Ran | 蓝 | 란 |
| [x] | `hero.name.short.alice` | S | 愛麗絲 `[UI]` | アリス | Alice | 爱丽丝 | 앨리스 |
| [x] | `hero.name.short.kasen` | S | 華扇 `[UI]` | 華扇 | Kasen | 华扇 | 카센 |
| [x] | `hero.name.short.keine` | S | 慧音 `[UI]` | 慧音 | Keine | 慧音 | 케이네 |
| [x] | `hero.name.short.mokou` | S | 妹紅 `[UI]` | 妹紅 | Mokou | 妹红 | 모코우 |
| [x] | `hero.name.short.nitori` | S | 荷取 `[UI]` | にとり | Nitori | 荷取 | 니토리 |
| [x] | `hero.name.short.meiling` | S | 美鈴 `[UI]` | 美鈴 | Meiling | 美铃 | 메이린 |

### 女角九維個性 (hero.traits) `game_hero_traits`（38 / 75）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `hero.traits.sociability` | S | 社交 `[UI]` | 人付き合い | Sociability | 社交 | 사교성 |
| [x] | `hero.traits.sociability.aloof` | S | 不太行… `[UI]` | あんまり… | Not much... | 不太行… | 별로… |
| [ ] | `hero.traits.sociability.aloof.desc` | A | 好感度不易提升 `[UI]` | 好感度が上がりにくい | Rarely socializes proactively `[TEMP]` | 好感度不易提升 | 먼저 다른 사람과 어울리는 일이 드묾 `[TEMP]` |
| [ ] | `hero.traits.sociability.reserved` | S | 減少 `[UI]` | 控えめ | Reserved `[TEMP]` | 内敛 `[TEMP]` | 내성적 `[TEMP]` |
| [ ] | `hero.traits.sociability.reserved.desc` | A | 性格內斂謹慎 `[UI]` | 控えめで慎重な性格 `[TEMP]` | Reserved and cautious `[TEMP]` | 性格内敛谨慎 `[TEMP]` | 내성적이고 신중한 성격 `[TEMP]` |
| [x] | `hero.traits.sociability.sociable` | S | 善於交際 `[UI]` | 社交的 | Sociable | 善于交际 | 사교적 |
| [ ] | `hero.traits.sociability.sociable.desc` | A | 喜歡與大家聊天互動 `[UI]` | みんなとの会話や交流が好き `[TEMP]` | Enjoys chatting and interacting `[TEMP]` | 喜欢与大家聊天互动 `[TEMP]` | 다른 사람들과 대화하고 교류하는 것을 좋아함 `[TEMP]` |
| [x] | `hero.traits.chastity` | S | 貞操觀念 `[UI]` | 貞操観念 | Chastity | 贞操观念 | 정조 관념 |
| [x] | `hero.traits.chastity.lover_only` | S | 只和戀人 `[UI]` | 恋人だけ | Lover only | 只和恋人 | 연인만 |
| [ ] | `hero.traits.chastity.lover_only.desc` | A | 只願意與正式戀人發生親密關係 `[UI]` | 正式な恋人としか関係を持たない `[TEMP]` | Only intimate with an official lover `[TEMP]` | 只愿意与正式恋人发生亲密关系 `[TEMP]` | 정식으로 사귀는 연인과만 친밀한 관계를 맺으려 함 `[TEMP]` |
| [x] | `hero.traits.chastity.cautious` | S | 謹慎 `[UI]` | 慎重 | Careful | 谨慎 | 신중 |
| [ ] | `hero.traits.chastity.cautious.desc` | A | 對親密關係態度謹慎 `[UI]` | 性行為に対して慎重 `[TEMP]` | Cautious about physical intimacy `[TEMP]` | 对亲密关系态度谨慎 `[TEMP]` | 친밀한 관계에 신중한 태도를 보임 `[TEMP]` |
| [x] | `hero.traits.chastity.moody` | S | 看心情 `[UI]` | 気分次第 | Depends on mood | 看心情 | 기분 나름 |
| [ ] | `hero.traits.chastity.moody.desc` | A | 視當下心情與氣氛決定是否接受 `[UI]` | その場の機嫌や雰囲気次第で応じる `[TEMP]` | Decides based on current mood and atmosphere `[TEMP]` | 视当下心情与气氛决定是否接受 `[TEMP]` | 그때의 기분과 분위기에 따라 받아들일지 결정함 `[TEMP]` |
| [x] | `hero.traits.chastity.loose` | S | 和誰都能上床 `[UI]` | 誰とでも | Sleeps with anyone | 和谁都能上床 | 누구하고든 잔다 |
| [ ] | `hero.traits.chastity.loose.desc` | A | 性欲高的話和誰都會上床 `[UI]` | 性欲が高ければ誰とでも寝る | Open chastity, readily accepts invitations from anyone `[TEMP]` | 性欲高的话和谁都会上床 | 정조 관념이 개방적이며, 누구의 제안이든 쉽게 받아들임 `[TEMP]` |
| [x] | `hero.traits.sociability.outgoing` | S | 社交達人 `[UI]` | コミュ強 | Social butterfly | 社交达人 | 인싸 |
| [ ] | `hero.traits.sociability.outgoing.desc` | A | 好感度容易提升 `[UI]` | 好感度が上がりやすい | Very high sociability, warms up quickly `[TEMP]` | 好感度容易提升 | 사교성이 매우 뛰어나며, 사람들과 금방 친해짐 `[TEMP]` |
| [x] | `hero.traits.fickleness` | S | 易動心程度 `[UI]` | 惚れっぽさ | Fickleness | 易动心程度 | 잘 반하는 정도 |
| [x] | `hero.traits.fickleness.devoted` | S | 專一 `[UI]` | 一途 | Devoted | 专一 | 일편단심 |
| [ ] | `hero.traits.fickleness.devoted.desc` | A | 有心上人時,不容易被別人吸引 `[UI]` | 一途で、恋人がいると他人の告白を受けない `[TEMP]` | Devoted; refuses other confessions while having a lover `[TEMP]` | 有心上人时,不容易被别人吸引 | 한결같이 한 사람만 사랑하며, 연인이 있어도 다른 사람의 고백을 절대 받아들이지 않음 `[TEMP]` |
| [x] | `hero.traits.fickleness.careful` | S | 謹慎 `[UI]` | 慎重 | Careful | 谨慎 | 신중 |
| [ ] | `hero.traits.fickleness.careful.desc` | A | 對戀愛對象選擇謹慎 `[UI]` | 恋愛相手を慎重に選ぶ `[TEMP]` | Careful when choosing a romantic partner `[TEMP]` | 对恋爱对象选择谨慎 `[TEMP]` | 연애 상대를 신중하게 선택함 `[TEMP]` |
| [x] | `hero.traits.fickleness.easy` | S | 容易動心 `[UI]` | 惚れっぽい | Falls easily | 容易动心 | 잘 반함 |
| [ ] | `hero.traits.fickleness.easy.desc` | A | 較容易受到他人吸引而動心 `[UI]` | 他人に惹かれて心が揺れやすい `[TEMP]` | Fairly easy to sway toward someone new `[TEMP]` | 较容易受到他人吸引而动心 `[TEMP]` | 다른 사람에게 비교적 쉽게 끌려 마음이 흔들림 `[TEMP]` |
| [x] | `hero.traits.fickleness.fickle` | S | 見異思遷 `[UI]` | 移り気 | Fickle | 见异思迁 | 변덕 |
| [ ] | `hero.traits.fickleness.fickle.desc` | A | 光是心情不好就會變心 `[UI]` | 他人に惹かれて心変わりしやすい `[TEMP]` | Easily swayed by others (prone to drifting) `[TEMP]` | 光是心情不好就会变心 | 다른 사람에게 쉽게 끌려 마음이 흔들림 (감정이 멀어지거나 변심함) `[TEMP]` |
| [x] | `hero.traits.jealousy` | S | 忌妒心 `[UI]` | 嫉妬深さ | Jealousy | 忌妒心 | 질투심 |
| [x] | `hero.traits.jealousy.indifferent` | S | 不在意 `[UI]` | 無頓着 | Indifferent | 不在意 | 무심 |
| [ ] | `hero.traits.jealousy.indifferent.desc` | A | 幾乎不會吃醋，對他人的花心較無動於衷 `[UI]` | 浮気や二股を気にしない | Rarely jealous and mostly unfazed by partners seeing others `[TEMP]` | 几乎不会吃醋，对他人的花心较无动于衷 `[TEMP]` | 거의 질투하지 않으며 상대의 외도에도 크게 개의치 않음 `[TEMP]` |
| [x] | `hero.traits.jealousy.easygoing` | S | 大度 `[UI]` | おおらか | Easygoing | 大度 | 너그러움 |
| [ ] | `hero.traits.jealousy.easygoing.desc` | A | 性格大度，不易吃醋 `[UI]` | おおらかで嫉妬しにくい `[TEMP]` | Easygoing, rarely gets jealous `[TEMP]` | 性格大度，不易吃醋 `[TEMP]` | 마음이 넓어 질투를 잘 하지 않음 `[TEMP]` |
| [x] | `hero.traits.jealousy.jealous` | S | 愛忌妒 `[UI]` | 嫉妬深い | Jealous | 爱忌妒 | 질투가 심함 |
| [ ] | `hero.traits.jealousy.jealous.desc` | A | 忌妒心強，發現劈腿會嚴重掉心情 `[UI]` | 浮気を知ると大きく機嫌を損ねる `[TEMP]` | Strong jealousy; mood drops sharply if cheating is discovered `[TEMP]` | 忌妒心强，发现劈腿会严重掉心情 `[TEMP]` | 질투심이 강하며, 바람을 피운 사실을 알게 되면 기분이 크게 떨어짐 `[TEMP]` |
| [x] | `hero.traits.jealousy.possessive` | S | 佔有慾強 `[UI]` | 束縛 | Possessive | 占有欲强 | 속박 |
| [ ] | `hero.traits.jealousy.possessive.desc` | A | 占有欲極強 `[UI]` | 独占欲が非常に強い `[TEMP]` | Extremely possessive `[TEMP]` | 占有欲极强 `[TEMP]` | 소유욕이 매우 강함 `[TEMP]` |
| [x] | `hero.traits.initiative` | S | 積極性 `[UI]` | 積極性 | Assertiveness | 积极性 | 적극성 |
| [x] | `hero.traits.initiative.passive` | S | 被動 `[UI]` | 受け身 | Passive | 被动 | 수동적 |
| [ ] | `hero.traits.initiative.passive.desc` | A | 被動等待對方邀約 `[UI]` | 相手からの誘いを待つ `[TEMP]` | Waits passively for invitations `[TEMP]` | 被动等待对方邀约 `[TEMP]` | 상대가 먼저 약속을 제안하기를 기다림 `[TEMP]` |
| [ ] | `hero.traits.initiative.modest` | S | 減少 `[UI]` | 控えめ | Modest `[TEMP]` | 含蓄 `[TEMP]` | 조심스러움 `[TEMP]` |
| [ ] | `hero.traits.initiative.modest.desc` | A | 偶爾才會主動靠近 `[UI]` | たまに自分から近づく `[TEMP]` | Occasionally approaches first `[TEMP]` | 偶尔才会主动靠近 `[TEMP]` | 가끔 먼저 다가감 `[TEMP]` |
| [x] | `hero.traits.initiative.active` | S | 積極 `[UI]` | 積極的 | Active | 积极 | 적극적 |
| [ ] | `hero.traits.initiative.active.desc` | A | 會主動找主角或房客邀約、夜襲 `[UI]` | 自分から誘ったり夜這いをかけたりする `[TEMP]` | Actively invites or initiates late-night visits `[TEMP]` | 会主动找主角或房客邀约、夜袭 `[TEMP]` | 주인공이나 하숙인을 먼저 찾아가 약속을 제안하거나 밤에 기습함 `[TEMP]` |
| [x] | `hero.traits.sensitivity` | S | 敏感度 `[UI]` | 感じやすさ | Sensitivity | 敏感度 | 민감도 |
| [x] | `hero.traits.sensitivity.dull` | S | 遲鈍 `[UI]` | 鈍い | Dull | 迟钝 | 둔함 |
| [x] | `hero.traits.sensitivity.dull.desc` | A | 快感和開發度不易提升 `[UI]` | 快感と開発度が伸びにくい | Pleasure and Trained grow slowly | 快感和开发度不易提升 | 쾌감과 개발도가 잘 오르지 않는다 |
| [x] | `hero.traits.sensitivity.slightly_dull` | S | 略遲鈍 `[UI]` | やや鈍い | Somewhat dull | 略迟钝 | 약간 둔함 |
| [ ] | `hero.traits.sensitivity.slightly_dull.desc` | A | 快感累積較慢 `[UI]` | 快感が溜まりにくい `[TEMP]` | Pleasure builds up slower `[TEMP]` | 快感累积较慢 `[TEMP]` | 쾌감이 천천히 쌓임 `[TEMP]` |
| [x] | `hero.traits.sensitivity.sensitive` | S | 敏感度 `[UI]` | 敏感 | Sensitive | 敏感 | 예민 |
| [ ] | `hero.traits.sensitivity.sensitive.desc` | A | 身體敏感，容易累積快感與高潮 `[UI]` | 体が敏感で快感・絶頂しやすい `[TEMP]` | Sensitive body, builds pleasure and climaxes easily `[TEMP]` | 身体敏感，容易累积快感与高潮 `[TEMP]` | 몸이 민감하여 쾌감이 쉽게 쌓이고 절정에 이르기 쉬움 `[TEMP]` |
| [x] | `hero.traits.sensitivity.very_sensitive` | S | 超敏感 `[UI]` | 超敏感 | Very sensitive | 超敏感 | 초민감 |
| [x] | `hero.traits.sensitivity.very_sensitive.desc` | A | 快感和開發度非常容易提升 `[UI]` | 快感と開発度がとても伸びやすい | Pleasure and Trained grow very quickly | 快感和开发度非常容易提升 | 쾌감과 개발도가 무척 잘 오른다 |
| [x] | `hero.traits.loneliness` | S | 怕寂寞 `[UI]` | 寂しがり | Gets lonely | 怕寂寞 | 외로움을 탐 |
| [x] | `hero.traits.loneliness.fine` | S | 不怕寂寞 `[UI]` | 平気 | Fine | 不怕寂寞 | 아무렇지 않음 |
| [ ] | `hero.traits.loneliness.fine.desc` | A | 獨處也不會累積孤獨感 `[UI]` | 一人でも寂しさが溜まらない `[TEMP]` | Does not accumulate loneliness when alone `[TEMP]` | 独处也不会累积孤独感 `[TEMP]` | 혼자 있어도 외로움이 쌓이지 않음 `[TEMP]` |
| [x] | `hero.traits.loneliness.sometimes` | S | 偶爾 `[UI]` | たまに | Sometimes | 偶尔 | 가끔 |
| [ ] | `hero.traits.loneliness.sometimes.desc` | A | 偶爾會感到寂寞 `[UI]` | たまに寂しさを感じる `[TEMP]` | Occasionally feels lonely `[TEMP]` | 偶尔会感到寂寞 `[TEMP]` | 가끔 외로움을 느낌 `[TEMP]` |
| [ ] | `hero.traits.loneliness.lonely.desc` | A | 容易感到寂寞，渴望陪伴 `[UI]` | 寂しさを感じやすく、構ってほしがる `[TEMP]` | Gets lonely easily and craves company `[TEMP]` | 容易感到寂寞，渴望陪伴 `[TEMP]` | 외로움을 쉽게 느끼며 누군가 곁에 있어 주기를 바람 `[TEMP]` |
| [x] | `hero.traits.loneliness.needy` | S | 求關注 `[UI]` | 構ってちゃん | Needy | 求关注 | 관심받고 싶어 함 |
| [ ] | `hero.traits.loneliness.needy.desc` | A | 極度怕寂寞，若不理她會主動找別人慰藉 `[UI]` | 非常に寂しがりで、放置すると他人へ慰めを求める `[TEMP]` | Very needy; seeks comfort from others if neglected `[TEMP]` | 极度怕寂寞，若不理她会主动找别人慰藉 `[TEMP]` | 외로움을 매우 타며, 자신을 외면하면 다른 사람에게 위로를 구함 `[TEMP]` |
| [x] | `hero.traits.libido` | S | 性慾強度 `[UI]` | 性欲の強さ | Libido | 性欲强度 | 성욕의 강도 |
| [ ] | `hero.traits.libido.low` | S | 減少 `[UI]` | 低い `[TEMP]` | Low `[TEMP]` | 淡泊 `[TEMP]` | 낮음 `[TEMP]` |
| [ ] | `hero.traits.libido.low.desc` | A | 性慾增長緩慢 `[UI]` | 性欲の上昇が遅い `[TEMP]` | Lust rises slowly `[TEMP]` | 性欲增长缓慢 `[TEMP]` | 성욕이 천천히 증가함 `[TEMP]` |
| [ ] | `hero.traits.libido.modest` | S | 減少 `[UI]` | 控えめ | Modest `[TEMP]` | 节制 `[TEMP]` | 절제됨 `[TEMP]` |
| [ ] | `hero.traits.libido.modest.desc` | A | 標準性慾增長速度 `[UI]` | 標準的な性欲の上昇速度 `[TEMP]` | Standard lust growth rate `[TEMP]` | 标准性欲增长速度 `[TEMP]` | 표준적인 성욕 증가 속도 `[TEMP]` |
| [ ] 🔍 | `hero.traits.libido.high` | S | 旺盛 `[UI]` | 旺盛 | High | 旺盛 | 왕성 `[OCR]` |
| [ ] | `hero.traits.libido.high.desc` | A | 性慾旺盛，容易累積慾望 `[UI]` | 性欲が強く、欲求が溜まりやすい `[TEMP]` | High libido, gets aroused easily `[TEMP]` | 性欲旺盛，容易累积欲望 `[TEMP]` | 성욕이 왕성하여 욕구가 쉽게 쌓임 `[TEMP]` |
| [x] | `hero.traits.libido.insatiable` | S | 絕倫 `[UI]` | 絶倫 | Insatiable | 绝伦 | 절륜 |
| [ ] | `hero.traits.libido.insatiable.desc` | A | 無論多少次都會索求 `[UI]` | 何度でも求める | Insatiable libido, becomes aroused extremely quickly `[TEMP]` | 无论多少次都会索求 | 몇 번이고 원한다 |
| [x] | `hero.traits.shyness` | S | 羞恥心 `[UI]` | 羞恥心 | Shyness | 羞耻心 | 수치심 |
| [x] | `hero.traits.shyness.shy` | S | 害羞 `[UI]` | 恥ずかしがり | Shy | 害羞 | 부끄럼쟁이 |
| [ ] | `hero.traits.shyness.shy.desc` | A | 在有人看着的地方不接受 `[UI]` | 恥ずかしがり屋で見られるのを嫌う `[TEMP]` | Shy and dislikes being watched `[TEMP]` | 在有人看着的地方不接受 | 쉽게 부끄러워하며 다른 사람에게 보이는 것을 꺼림 `[TEMP]` |
| [ ] | `hero.traits.shyness.normal.desc` | A | 一般羞恥心 `[UI]` | 標準的な羞恥心 `[TEMP]` | Average shyness `[TEMP]` | 一般羞耻心 `[TEMP]` | 평범한 수치심을 지님 `[TEMP]` |
| [x] | `hero.traits.shyness.bold` | S | 大膽 `[UI]` | 大胆 | Bold | 大胆 | 대담 |
| [ ] | `hero.traits.shyness.bold.desc` | A | 大膽甚至喜歡被人窺視或露出 `[UI]` | 大胆で見られたり露出したりするのに抵抗が少ない `[TEMP]` | Bold; little resistance to being watched or exposed `[TEMP]` | 大胆甚至喜欢被人窥视或露出 `[TEMP]` | 대담하며, 심지어 다른 사람에게 엿보이거나 몸을 드러내는 것을 좋아함 `[TEMP]` |

### 女角欄位、受孕與計數 (hero.field / tc) `game_hero_fields`（5 / 8）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] | `hero.field.clothing.normal` | A | 正常穿著 `[UI]` | 通常服 `[TEMP]` | Normal `[TEMP]` | 正常穿着 `[TEMP]` | 일반 복장 `[TEMP]` |
| [ ] | `hero.field.clothing.underwear` | A | 被脫 `[UI]` | 下着 `[TEMP]` | Underwear `[TEMP]` | 内衣 `[TEMP]` | 속옷 `[TEMP]` |
| [ ] | `hero.field.clothing.nude` | A | 裸體 `[UI]` | 全裸 `[TEMP]` | Nude `[TEMP]` | 裸体 `[TEMP]` | 알몸 `[TEMP]` |
| [x] | `hero.field.fertility` | S | 受孕難易度 `[UI]` | 妊娠のしやすさ | Pregnancy chance | 受孕难易度 | 임신하기 쉬운 정도 |
| [x] | `hero.field.fertility.off` | S | 關 `[UI]` | オフ | Off | 关 | 끄기 |
| [x] | `hero.field.fertility.low` | S | 難孕 `[UI]` | しにくい | Low | 难孕 | 되기 어려움 |
| [x] | `hero.field.fertility.high` | S | 容易 `[UI]` | しやすい | High | 容易 | 되기 쉬움 |
| [x] | `hero.field.fertility.certain` | S | 必定 `[UI]` | 確実 | Certain | 必定 | 확실 |

### 女角先／後天素質 (hero.talent) `game_hero_talents`（64 / 64）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `hero.talent.innate.money_weak` | S | 抵擋不住金錢 `[UI]` | お金に弱い | Weak to money | 抵挡不住金钱 | 돈에 약함 |
| [x] | `hero.talent.innate.money_weak.desc` | A | 被亮出錢來就難以拒絕 `[UI]` | お金を見せられると断りにくい | Hard for her to refuse when shown money | 被亮出钱来就难以拒绝 | 돈을 보면 거절하기 어렵다 |
| [x] | `hero.talent.innate.drinker` | S | 愛喝酒 `[UI]` | 酒好き | Drinker | 爱喝酒 | 술 좋아함 |
| [x] | `hero.talent.innate.drinker.desc` | A | 經常在晚上的起居室喝酒 `[UI]` | 夜の居間でよく飲む | Often drinks in the living room at night | 经常在晚上的起居室喝酒 | 밤의 거실에서 자주 마신다 |
| [x] | `hero.talent.innate.strong_drinker` | S | 酒量好 `[UI]` | 酒に強い | Holds their liquor | 酒量好 | 술에 강함 |
| [x] | `hero.talent.innate.strong_drinker.desc` | A | 酒量極佳不易被灌醉 `[UI]` | なかなか酔わない | Hardly ever gets drunk | 酒量极佳不易被灌醉 | 좀처럼 취하지 않는다 |
| [x] | `hero.talent.innate.flirty` | S | 見異思遷 `[UI]` | ノリが軽い | Breezy | 随性好约 | 가벼운 성격 |
| [x] | `hero.talent.innate.flirty.desc` | A | 容易答應輕佻的邀請 `[UI]` | 軽い誘いに乗りやすい | Easily goes along with casual invitations | 容易答应轻佻的邀请 | 가벼운 권유에 넘어가기 쉽다 |
| [x] | `hero.talent.innate.night_owl` | S | 夜貓子 `[UI]` | 夜更かし | Night owl | 夜猫子 | 올빼미 |
| [x] | `hero.talent.innate.night_owl.desc` | A | 深夜經常外出走動 `[UI]` | 深夜によく出歩く | Often wanders around late at night | 深夜经常外出走动 | 늦은 밤에 자주 돌아다닌다 |
| [x] | `hero.talent.innate.danger_heat` | S | 危險期亢奮 `[UI]` | 危険日に昂る | Risky-day heat | 危险期亢奋 | 위험일에 달아오름 |
| [x] | `hero.talent.innate.danger_heat.desc` | A | 危險期時性欲容易積累 `[UI]` | 危険日は性欲が溜まりやすい | Her Lust builds up easily on risky days | 危险期时性欲容易积累 | 위험일에는 성욕이 쌓이기 쉽다 |
| [x] | `hero.talent.innate.guiltless` | S | 罪惡感淡薄 `[UI]` | 罪悪感が薄い | Little guilt | 罪恶感淡薄 | 죄책감이 옅음 |
| [x] | `hero.talent.innate.guiltless.desc` | A | 出軌敗露也不在意。 對自己的出軌也毫無愧疚。 和房客上床的第二天,有時會主動來講給你聽 `[UI]` | 浮気がばれても気にしない。 自分の浮気にも後ろめたさが無い。 下宿人と寝た次の日、自分から話しに来ることがある | Doesn't mind when cheating comes out. Feels no guilt about her … | 出轨败露也不在意。 对自己的出轨也毫无愧疚。 和房客上床的第二天,有时会主动来讲给你听 | 바람이 들켜도 신경 쓰지 않는다. 자신의 바람에도 켕기는 게 없다. 하숙인과 잔 다음 날, 스스로 이야기하러 올 … |
| [x] | `hero.talent.innate.temperamental` | S | 喜怒無常 `[UI]` | 気分屋 | Moody | 喜怒无常 | 변덕쟁이 |
| [x] | `hero.talent.innate.temperamental.desc` | A | 心情變動很大,遲遲不能恢復 `[UI]` | 機嫌が大きく動き、なかなか戻らない | Her Mood swings widely and is slow to recover | 心情变动很大,迟迟不能恢复 | 기분이 크게 오르내리고, 좀처럼 돌아오지 않는다 |
| [x] | `hero.talent.innate.dependent` | S | 依賴 `[UI]` | 依存 | Dependent | 依赖 | 의존 |
| [x] | `hero.talent.innate.dependent.desc` | A | 成為戀人後不容易變心,但放着不管的話寂寞會大量積累 `[UI]` | 恋人になると心変わりしにくいが、放っておくと寂しさがとても溜まる | Once lovers, her heart rarely strays, but left alone, her Lonel… | 成为恋人后不容易变心,但放着不管的话寂寞会大量积累 | 연인이 되면 마음이 잘 변하지 않지만, 내버려 두면 외로움이 무척 쌓인다 |
| [x] | `hero.talent.innate.crybaby` | S | 愛哭鬼 `[UI]` | 泣き虫 | Crybaby | 爱哭鬼 | 울보 |
| [x] | `hero.talent.innate.crybaby.desc` | A | 腳踏兩船敗露時會哭着逼問,心情好幾天都不會恢復 `[UI]` | 二股がばれると泣いて詰め寄り、機嫌が数日戻らない | When two-timing comes out, she confronts you in tears, and her … | 脚踏两船败露时会哭着逼问,心情好几天都不会恢复 | 양다리가 들키면 울면서 따지고, 기분이 며칠 돌아오지 않는다 |
| [x] | `hero.talent.innate.shy_stranger` | S | 怕生 `[UI]` | 人見知り | Shy with strangers | 怕生 | 낯가림 |
| [x] | `hero.talent.innate.shy_stranger.desc` | A | 對陌生的對象,好感度不易提升 `[UI]` | 知らない相手には好感度が上がりにくい | Affection rises slowly with people she doesn't know | 对陌生的对象,好感度不易提升 | 모르는 상대에게는 호감도가 잘 오르지 않는다 |
| [x] | `hero.talent.innate.cool` | S | 冷靜 `[UI]` | 冷静 | Calm | 冷静 | 침착 |
| [x] | `hero.talent.innate.cool.desc` | A | 心情不太變動,很快就會恢復 `[UI]` | 機嫌があまり動かず、すぐ元に戻る | Her Mood barely moves and recovers quickly | 心情不太变动,很快就会恢复 | 기분이 별로 흔들리지 않고, 금방 원래대로 돌아온다 |
| [x] | `hero.talent.innate.serious` | S | 認真 `[UI]` | 真面目 | Diligent | 认真 | 성실 |
| [x] | `hero.talent.innate.serious.desc` | A | 白天不離開崗位,會拒絕白天的邀請 `[UI]` | 昼は持ち場を離れず、昼の誘いを断る | Won't leave her post during the day, and turns down daytime inv… | 白天不离开岗位,会拒绝白天的邀请 | 낮에는 자리를 뜨지 않고, 낮의 권유를 거절한다 |
| [x] | `hero.talent.innate.pushover` | S | 架不住強推 `[UI]` | 押しに弱い | Pushover | 架不住强推 | 밀어붙이기에 약함 |
| [x] | `hero.talent.innate.pushover.desc` | A | 被強硬地推一把就拒絕不了 `[UI]` | 強く押されると断りきれない | Can't say no when pushed hard | 被强硬地推一把就拒绝不了 | 세게 밀어붙이면 끝까지 거절하지 못한다 |
| [x] | `hero.talent.innate.wants_led` | S | 想被主導 `[UI]` | 責められたい | Likes to be led | 想被主导 | 주도당하고 싶어 함 |
| [x] | `hero.talent.innate.wants_led.desc` | A | 在被對方主導的行為中很有感覺(不包括強迫) `[UI]` | 相手に主導される行為でよく感じる(無理強いは含まない) | Feels more in acts where the partner takes the lead (forced act… | 在被对方主导的行为中很有感觉(不包括强迫) | 상대에게 주도당하는 행위에서 잘 느낀다 (억지로 하는 것은 포함하지 않는다) |
| [x] | `hero.talent.innate.drifter` | S | 無根浮萍 `[UI]` | 根無し草 | Drifter | 无根浮萍 | 떠돌이 |
| [x] | `hero.talent.innate.drifter.desc` | A | 容易接受入住的邀請,但要離開的征兆也來得早 `[UI]` | 住む誘いを受けやすいが、出ていく兆しも早い | Readily accepts invitations to move in, but soon shows signs of… | 容易接受入住的邀请,但要离开的征兆也来得早 | 살자는 권유를 받아들이기 쉽지만, 떠날 조짐도 빠르다 |
| [x] | `hero.talent.innate.leads` | S | 喜歡主導 `[UI]` | 責めたがり | Likes to lead | 喜欢主导 | 주도하고 싶어 함 |
| [x] | `hero.talent.innate.leads.desc` | A | 在自己主導的行為(女孩是騎乘位、口交、乳交,男人是正常位、愛撫、寸止)中,自己和對方都會很有感覺 `[UI]` | 自分が主導する行為(女の子なら騎乗位·フェラ·パイズリ、男なら正常位·愛撫·寸止め)で、自分も相手もよく感じる | In acts where they take the lead (for girls: cowgirl, blowjobs,… | 在自己主导的行为(女孩是骑乘位、口交、乳交,男人是正常位、爱抚、寸止)中,自己和对方都会很有感觉 | 자신이 주도하는 행위 (여자라면 기승위·펠라·파이즈리, 남자라면 정상위·애무·직전에 멈추기) 에서 자신도 상대도 … |
| [x] | `hero.talent.innate.serves` | S | 侍奉主人 `[UI]` | 主に仕える | Serves a master | 侍奉主人 | 주인을 섬김 |
| [x] | `hero.talent.innate.serves.desc` | A | 在主人住進宅邸之前,不會接受入住宅邸的邀請 `[UI]` | 主が屋敷に住むまで、屋敷に住む誘いを受けない | Won't accept an invitation to live in the mansion until her mas… | 在主人住进宅邸之前,不会接受入住宅邸的邀请 | 주인이 저택에 살 때까지, 저택에 살자는 권유를 받아들이지 않는다 |
| [x] | `hero.talent.innate.solo_prone` | S | 容易自慰 `[UI]` | 自慰しやすい | Masturbates easily | 容易自慰 | 자위하기 쉬움 |
| [x] | `hero.talent.innate.solo_prone.desc` | A | 一個人的時候容易自己撫慰自己 `[UI]` | 一人の時に自分で慰めやすい | Tends to pleasure herself when alone | 一个人的时候容易自己抚慰自己 | 혼자 있을 때 스스로 몸을 달래기 쉽다 |
| [x] | `hero.talent.acq.sensitive_mouth` | S | 嘴巴敏感 `[UI]` | 口が敏感 | Sensitive mouth | 嘴巴敏感 | 입이 예민 |
| [x] | `hero.talent.acq.sensitive_mouth.desc` | A | 接吻和用嘴做時快感很大 `[UI]` | キスと口でする時の快感が大きい | Great pleasure from kissing and oral | 接吻和用嘴做时快感很大 | 키스와 입으로 할 때의 쾌감이 크다 |
| [x] | `hero.talent.acq.sensitive_breast` | S | 胸部敏感 `[UI]` | 胸が敏感 | Sensitive breasts | 胸部敏感 | 가슴이 예민 |
| [x] | `hero.talent.acq.sensitive_breast.desc` | A | 胸部被玩弄時快感很大 `[UI]` | 胸を責められると快感が大きい | Great pleasure when her breasts are played with | 胸部被玩弄时快感很大 | 가슴을 애무당하면 쾌감이 크다 |
| [x] | `hero.talent.acq.sensitive_pussy` | S | 私處敏感 `[UI]` | 秘部が敏感 | Sensitive pussy | 私处敏感 | 음부가 예민 |
| [x] | `hero.talent.acq.sensitive_pussy.desc` | A | 手指、舔舐、插入的快感很大 `[UI]` | 指·舐める·挿入の快感が大きい | Great pleasure from fingering, licking and penetration | 手指、舔舐、插入的快感很大 | 손가락·핥기·삽입의 쾌감이 크다 |
| [x] | `hero.talent.acq.lewd` | S | 淫亂 `[UI]` | 淫乱 | Lewd | 淫乱 | 음란 |
| [x] | `hero.talent.acq.lewd.desc` | A | 性欲強一級,貞操觀念鬆一級。 也容易主動約不是戀人的對象,被強行推倒也會就那樣接受。 和房客上床的第二天,有時會主動來講給你聽 `[UI]` | 性欲が一段強く、貞操観念が一段緩い。 恋人でない相手にも自分から誘いやすく、無理やり押し倒されてもそのまま受け入れる。 下宿人… | Her Lust is one level stronger and her Chastity one level loose… | 性欲强一级,贞操观念松一级。 也容易主动约不是恋人的对象,被强行推倒也会就那样接受。 和房客上床的第二天,有时会主动来讲给你听 | 성욕이 한 단계 강하고, 정조 관념이 한 단계 느슨하다. 연인이 아닌 상대에게도 스스로 권하기 쉽고, 억지로 덮쳐… |
| [x] | `hero.talent.acq.creampie_lover` | S | 喜歡內射 `[UI]` | 中出し好き | Loves creampies | 喜欢内射 | 질내사정 좋아함 |
| [x] | `hero.talent.acq.creampie_lover.desc` | A | 記住了被內射的滋味。 台詞會改變 `[UI]` | 中に出されるのを覚えてしまった。 台詞が変わる | Has learned to love being cum inside. Her lines change | 记住了被内射的滋味。 台词会改变 | 질내사정의 맛을 알아 버렸다. 대사가 바뀐다 |
| [x] | `hero.talent.acq.cheater` | S | 出軌癖 `[UI]` | 浮気癖 | Serial cheater | 出轨癖 | 바람기 |
| [x] | `hero.talent.acq.cheater.desc` | A | 明明有戀人,卻多次和別的對象上床。 即使有戀人也容易答應邀請 `[UI]` | 恋人がいるのに何度も別の相手と寝た。 恋人がいても誘いに乗りやすい | Slept with others many times despite having a lover. Easily goe… | 明明有恋人,却多次和别的对象上床。 即使有恋人也容易答应邀请 | 연인이 있는데도 몇 번이고 다른 상대와 잤다. 연인이 있어도 권유에 넘어가기 쉽다 |
| [x] | `hero.talent.acq.motherly` | S | 母性 `[UI]` | 母性 | Motherly | 母性 | 모성 |
| [x] | `hero.talent.acq.motherly.desc` | A | 想照顧人、包容人的心情很強。 生下孩子後也會獲得。 台詞會改變 `[UI]` | 面倒を見て包みたくなる気持ちが強い。 子を産んでも付く。 台詞が変わる | A strong urge to care for and embrace others. Also gained by gi… | 想照顾人、包容人的心情很强。 生下孩子后也会获得。 台词会改变 | 보살피고 감싸 주고 싶은 마음이 강하다. 아이를 낳아도 생긴다. 대사가 바뀐다 |
| [x] | `hero.talent.acq.tells_all` | S | 話匣子 `[UI]` | 話したがり | Tells all | 话匣子 | 말하고 싶어 함 |
| [x] | `hero.talent.acq.tells_all.desc` | A | 多次說起和房客之間的事後,變得想說了。 和房客上床的第二天,會主動來講給你聽 `[UI]` | 下宿人とのことを何度も話すうちに、話したくなった。 下宿人と寝た次の日、自分から話しに来る | After telling about her times with lodgers again and again, she… | 多次说起和房客之间的事后,变得想说了。 和房客上床的第二天,会主动来讲给你听 | 하숙인과의 일을 몇 번이고 이야기하는 사이, 이야기하고 싶어졌다. 하숙인과 잔 다음 날, 스스로 이야기하러 온다 |
| [x] | `hero.talent.acq.exhibitionist` | S | 露出癖 `[UI]` | 露出癖 | Exhibitionist | 露出癖 | 노출증 |
| [x] | `hero.talent.acq.exhibitionist.desc` | A | 在有人看着的地方一次次高潮,漸漸想被人看了。 羞恥心會變成「想被看」。 和房客上床的第二天,有時會主動來講給你聽 `[UI]` | 人目のある所で達するうちに、見られたくなった。 羞恥心が「見られたい」になる。 下宿人と寝た次の日、自分から話しに来ることがある | Coming where others could see made her want to be seen. Her Shy… | 在有人看着的地方一次次高潮,渐渐想被人看了。 羞耻心会变成「想被看」。 和房客上床的第二天,有时会主动来讲给你听 | 남의 눈이 있는 곳에서 절정에 이르는 사이, 보여지고 싶어졌다. 수치심이 「보여지고 싶음」 이 된다. 하숙인과 잔… |
| [x] | `hero.talent.acq.milk` | S | 母乳 `[UI]` | 母乳 | Lactating | 母乳 | 모유 |
| [x] | `hero.talent.acq.milk.desc` | A | 從肚子變大起,到生下孩子後的一小段時間內會分泌母乳。 台詞會改變 `[UI]` | お腹が大きくなってから、子を産んで少しの間だけ母乳が出る。 台詞が変わる | Once her belly has grown big, and for a short while after givin… | 从肚子变大起,到生下孩子后的一小段时间内会分泌母乳。 台词会改变 | 배가 불러 온 뒤부터 아이를 낳고 잠시 뒤까지만 모유가 나온다. 대사가 바뀐다 |
| [x] | `hero.talent.acq.seducer` | S | 色誘 `[UI]` | 色仕掛け | Seductress | 色诱 | 미인계 |
| [x] | `hero.talent.acq.seducer.desc` | A | 多次用身體抵付生活費之後,用身體抵付成了習慣。 即使有錢,早上也會來問能不能用身體抵付 `[UI]` | 生活費を何度も体で払ううちに、体で払うのが癖になった。 お金があっても、朝に体で払っていいか聞いてくる | After paying her living costs with her body again and again, it… | 多次用身体抵付生活费之后,用身体抵付成了习惯。 即使有钱,早上也会来问能不能用身体抵付 | 생활비를 몇 번이나 몸으로 갚는 사이, 몸으로 갚는 게 버릇이 되었다. 돈이 있어도 아침에 몸으로 갚아도 되냐고 … |
| [x] | `hero.talent.acq.sells_body` | S | 為錢上床 `[UI]` | お金で寝る | Sleeps for money | 为钱上床 | 돈을 받고 잔다 |
| [x] | `hero.talent.acq.sells_body.desc` | A | 多次以金錢為交換和人上床。 被亮出錢來,就再也無法拒絕 `[UI]` | お金と引き換えに何度も寝た。 お金を見せられると、もう断れない | Has slept for money many times. When shown money, she can no lo… | 多次以金钱为交换和人上床。 被亮出钱来,就再也无法拒绝 | 돈을 받고 몇 번이나 잤다. 돈을 보면 더는 거절하지 못한다 |
| [x] | `hero.talent.acq.distrust` | S | 不信任男性 `[UI]` | 男性不信 | Distrusts men | 不信任男性 | 남성 불신 |
| [x] | `hero.talent.acq.distrust.desc` | A | 多次遭受強迫,變得無法相信男人。 好感度不易提升 `[UI]` | 無理強いを何度も受けて、男を信じられなくなった。 好感度が上がりにくい | Forced so many times that she can no longer trust men. Affectio… | 多次遭受强迫,变得无法相信男人。 好感度不易提升 | 억지로 당하는 일을 몇 번이고 겪어, 남자를 믿지 못하게 되었다. 호감도가 잘 오르지 않는다 |

### 房客六軸 (man.axes) `game_man_axes`（34 / 34）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `man.axes.roughness` | A | 玩法 `[UI]` | 責め方 | Style | 玩法 | 다루는 법 |
| [x] | `man.axes.roughness.gentle` | S | 溫柔 `[UI]` | 優しい | Gentle | 温柔 | 다정함 |
| [x] | `man.axes.roughness.gentle.desc` | A | 前戲很長，動作緩慢 `[UI]` | 前戯が長く、ゆっくり動く | Long foreplay, moves slowly | 前戏很长，动作缓慢 | 전희가 길고, 천천히 움직인다 |
| [x] | `man.axes.roughness.normal` | A | 普通 `[UI]` | 普通 | Normal | 普通 | 보통 |
| [x] | `man.axes.roughness.normal.desc` | A | 適度地吊胃口，適度地激烈 `[UI]` | ほどほどに焦らし、ほどほどに激しい | Teases a fair amount, rough a fair amount | 适度地吊胃口，适度地激烈 | 적당히 애태우고, 적당히 격하다 |
| [x] | `man.axes.roughness.rough` | S | 激烈 `[UI]` | 激しい | Intense | 激烈 | 격렬함 |
| [x] | `man.axes.roughness.rough.desc` | A | 前戲很短，快速抽插，就算對方昏過去也會繼續 `[UI]` | 前戯は短く速く突き、気を失っても続ける | Short foreplay and fast thrusts. Keeps going even after she pas… | 前戏很短，快速抽插，就算对方昏过去也会继续 | 전희는 짧게 하고 빠르게 찌르며, 기절해도 계속한다 |
| [x] | `man.axes.taste_trait.quiet` | S | 文靜的女孩 `[UI]` | おとなしい子 | Quiet girls | 文静的女孩 | 얌전한 히로인 |
| [x] | `man.axes.taste_trait.quiet.desc` | A | 喜歡在人際交往上比較拘謹的女孩 `[UI]` | 人付き合いの控えめな子を好む | Likes girls who are reserved around people | 喜欢在人际交往上比较拘谨的女孩 | 대인 관계가 소극적인 히로인을 좋아한다 |
| [x] | `man.axes.taste_trait.shy` | S | 害羞的女孩 `[UI]` | 恥ずかしがりの子 | Shy girls | 害羞的女孩 | 부끄럼 타는 히로인 |
| [x] | `man.axes.taste_trait.shy.desc` | A | 喜歡羞恥心強的女孩 `[UI]` | 羞恥心の強い子を好む | Likes girls who are easily embarrassed | 喜欢羞耻心强的女孩 | 수치심이 강한 히로인을 좋아한다 |
| [x] | `man.axes.taste_trait.bold` | S | 好強的女孩 `[UI]` | 気の強い子 | Strong-willed girls | 好强的女孩 | 기가 센 히로인 |
| [x] | `man.axes.taste_trait.bold.desc` | A | 喜歡積極的女孩 `[UI]` | 積極的な子を好む | Likes assertive girls | 喜欢积极的女孩 | 적극적인 히로인을 좋아한다 |
| [x] | `man.axes.taste_scene.lonely` | S | 怕寂寞的女孩 `[UI]` | 寂しがりの子 | Lonely girls | 怕寂寞的女孩 | 외로움 타는 히로인 |
| [x] | `man.axes.taste_scene.lonely.desc` | A | 容易鎖定累積了寂寞感的女角 `[UI]` | 寂しさの溜まった子を好む | Likes girls whose Loneliness has built up | 喜欢积攒了寂寞的女孩 | 외로움이 쌓인 히로인을 좋아한다 |
| [x] | `man.axes.taste_scene.taken` | S | 有戀人的女孩 `[UI]` | 恋人のいる子 | Taken girls | 有恋人的女孩 | 연인이 있는 히로인 |
| [x] | `man.axes.taste_scene.taken.desc` | A | 喜歡有戀人的女孩。如果是你的戀人,還可能逼你借給他 `[UI]` | 恋人のいる子を好む。あなたの恋人なら貸せと迫ることも | Likes girls who have a lover. If she's your lover, he may deman… | 喜欢有恋人的女孩。如果是你的恋人,还可能逼你借给他 | 연인이 있는 히로인을 좋아한다. 당신의 연인이라면 빌려 달라고 조르기도 |
| [x] | `man.axes.approach.court` | S | 認真追求 `[UI]` | まじめに口説く | Court her properly | 认真追求 | 진지하게 꼬시기 |
| [x] | `man.axes.approach.court.desc` | A | 提升好感度，讓她成為戀人。會約她約會、送她禮物 `[UI]` | 好感度を上げて恋人にする。デートに誘い、贈り物をする | Raises her Affection and makes her his lover. Asks her on dates… | 提升好感度，让她成为恋人。约她约会，送她礼物 | 호감도를 올려 연인으로 만든다. 데이트를 신청하고, 선물을 한다 |
| [x] | `man.axes.approach.body` | S | 從身體開始 `[UI]` | 体から入る | Body first | 从身体开始 | 몸부터 시작하기 |
| [x] | `man.axes.approach.body.desc` | A | 在關係變好之前就邀請，讓她成為炮友。會勸酒、用錢買；對死板的女孩會慢慢接近 `[UI]` | 仲より先に誘ってセフレにする。酒を勧め、お金で買う。堅い子にはゆっくり近づく | Asks her for sex before they're close and makes her his fuck bu… | 在关系变好之前就邀请，让她成为炮友。劝酒，用钱买。对死板的女孩会慢慢接近 | 가까워지기 전에 권해서 섹스 파트너로 만든다. 술을 권하고, 돈으로 산다. 고지식한 히로인에게는 천천히 다가간다 |
| [x] | `man.axes.keep.devoted` | S | 專一 `[UI]` | 一途 | Devoted | 专一 | 일편단심 |
| [x] | `man.axes.keep.devoted.desc` | A | 只照顧攻略到的 1 個人，不追求其他人。會發展到懷孕、私奔 `[UI]` | 落とした1人だけを構い、ほかは口説かない。妊娠·駆け落ちまで進む | Gives attention only to the one girl he's won and courts no one… | 只照顾攻略到的 1 个人，不追求其他人。会发展到怀孕、私奔 | 공략한 1명만 챙기고, 다른 히로인은 꼬시지 않는다. 임신·사랑의 도피까지 간다 |
| [x] | `man.axes.keep.harem` | S | 後宮 `[UI]` | ハーレム | Harem | 后宫 | 하렘 |
| [x] | `man.axes.keep.harem.desc` | A | 攻略到的女孩不放手，接著攻略下一個。就算出軌敗露也說「兩個都很重要」 `[UI]` | 落とした子を手放さず次も落とす。浮気がばれても「どっちも大事」 | Holds on to the girls he's won and goes after the next. Even wh… | 攻略到的女孩不放手，接着攻略下一个。就算出轨败露也说「两个都很重要」 | 공략한 히로인을 놓지 않고 다음도 공략한다. 바람이 들켜도 「둘 다 소중해」 |
| [x] | `man.axes.stance.normal` | S | 普通 `[UI]` | ふつう | Normal | 普通 | 보통 |
| [x] | `man.axes.stance.normal.desc` | A | 無論在你面前還是背後都照常出手 `[UI]` | あなたの前でも後ろでもふつうに手を出す | Makes his moves as usual, in front of you or behind your back | 无论在你面前还是背后都照常出手 | 당신 앞에서든 뒤에서든 평범하게 손을 댄다 |
| [x] | `man.axes.taste_trait` | S | 性格喜好 `[UI]` | 性格の好み | Taste in personality | 性格喜好 | 성격 취향 |
| [x] | `man.axes.taste_scene` | S | 狀況喜好 `[UI]` | 状況の好み | Taste in situation | 状况喜好 | 상황 취향 |
| [x] | `man.axes.approach` | S | 攻略方式 `[UI]` | 落とし方 | Approach | 攻略方式 | 공략법 |
| [x] | `man.axes.keep` | S | 維繫方式 `[UI]` | 抱え方 | Keeping | 维系方式 | 거느리는 법 |
| [x] | `man.axes.stance` | S | 對你的態度 `[UI]` | あなたへの態度 | Attitude toward you | 对你的态度 | 당신에 대한 태도 |
| [x] | `man.axes.taste_scene.single` | S | 沒有戀人的女孩 `[UI]` | 恋人のいない子 | Single girls | 没有恋人的女孩 | 연인이 없는 히로인 |
| [x] | `man.axes.taste_scene.single.desc` | A | 偏好沒有戀人的女孩，得知對方有戀人就會收手 `[UI]` | 恋人のいない子を好み、恋人がいると知ると控える | Likes girls without a lover, and holds back once he learns she … | 喜欢没有恋人的女孩，得知对方有恋人就会收手 | 연인이 없는 히로인을 좋아하고, 연인이 있다는 걸 알면 자제한다 |

### 房客規格與欄位 (man.field) `game_man_fields`（12 / 12）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `man.field.pattern.naive` | S | 純樸 `[UI]` | 純朴な男 | Earnest guy | 纯朴 | 순박한 남자 |
| [x] | `man.field.pattern.chara` | S | 輕浮 `[UI]` | チャラ男 | Playboy | 轻浮 | 날라리 남자 |
| [x] | `man.field.pattern.pushy` | S | 強勢男 `[UI]` | 強引な男 | Pushy guy | 强势男 | 막무가내 남자 |
| [x] | `man.field.pattern.femboy` | S | 男娘 `[UI]` | 男の娘 | Femboy | 男娘 | 여자 같은 남자 |
| [x] | `man.field.power.weak` | S | 弱 `[UI]` | 弱 | Weak | 弱 | 약 |
| [x] | `man.field.power.mid` | S | 中 `[UI]` | 中 | Medium | 中 | 보통 |
| [x] | `man.field.power.strong` | S | 強 `[UI]` | 強 | Strong | 强 | 강 |
| [x] | `man.field.power.strongest` | S | 最強 `[UI]` | 最強 | Strongest | 最强 | 최강 |
| [x] | `man.field.size.tiny` | S | 極小 `[UI]` | 極小 | Tiny | 极小 | 아주 작게 |
| [x] | `man.field.size.small` | S | 偏小 `[UI]` | 小さめ | Smallish | 偏小 | 작은 편 |
| [x] | `man.field.size.large` | S | 大 `[UI]` | 大きい | Big | 大 | 큼 |
| [x] | `man.field.size.huge` | S | 特大 `[UI]` | 特大 | Extra large | 特大 | 특대 |

### 房客素質 (man.talent) `game_man_talents`（8 / 11）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] | `man.talent.night_raid` | A | 夜襲 `[UI]` | 夜這い `[TEMP]` | Night raid `[TEMP]` | 夜袭 `[TEMP]` | 야습 `[TEMP]` |
| [ ] | `man.talent.ply_drink` | A | 勸酒灌醉 `[UI]` | 酒を飲ませる `[TEMP]` | Ply with drink `[TEMP]` | 劝酒灌醉 `[TEMP]` | 술 권해 만취 `[TEMP]` |
| [ ] | `man.talent.blackmail` | A | 威脅 `[UI]` | 脅迫 `[TEMP]` | Blackmail `[TEMP]` | 威胁 `[TEMP]` | 협박 `[TEMP]` |
| [x] | `man.talent.ntr_hobby` | S | 奪愛癖 `[UI]` | 寝取り趣味 | Partner-stealing kink | 夺爱癖 | 네토리 취향 |
| [x] | `man.talent.leads` | S | 喜歡主導 `[UI]` | 責めたがり | Likes to lead | 喜欢主导 | 주도하고 싶어 함 |
| [x] | `man.talent.wants_led` | S | 想被主導 `[UI]` | 責められたい | Likes to be led | 想被主导 | 주도당하고 싶어 함 |
| [x] | `man.talent.grow_charm` | S | 萬人迷 `[UI]` | 人たらし | Charmer | 万人迷 | 사람 홀리기 |
| [x] | `man.talent.grow_stealth` | S | 躡手躡腳 `[UI]` | 忍び足 | Light-footed | 蹑手蹑脚 | 발소리 죽이기 |
| [x] | `man.talent.grow_vitality` | S | 元氣滿滿 `[UI]` | 元気いっぱい | Full of energy | 元气满满 | 기운 넘침 |
| [x] | `man.talent.grow_skill` | S | 靈巧 `[UI]` | 器用 | Dexterous | 灵巧 | 손재주 |
| [x] | `man.talent.potent` | S | 精力強 `[UI]` | 精が強い | Potent | 精力强 | 정력이 강함 |

### 雙向關係與途徑 (side / rel) `game_relations`（12 / 16）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `rel.loneliness` | S | 寂寞 `[UI]` | 寂しさ | Loneliness | 寂寞 | 외로움 |
| [ ] | `side.field.lend_level.all` | A | 全部允許 `[UI]` | すべて許可 `[TEMP]` | Allow All `[TEMP]` | 全部允许 `[TEMP]` | 전부 허용 `[TEMP]` |
| [ ] | `side.field.lend_level.condom` | A | 必須戴套 `[UI]` | ゴム必須 `[TEMP]` | Condom Required `[TEMP]` | 必须戴套 `[TEMP]` | 콘돔 필수 `[TEMP]` |
| [ ] | `side.field.lend_level.mouth` | A | 僅限口交 `[UI]` | 口のみ `[TEMP]` | Oral Only `[TEMP]` | 仅限口交 `[TEMP]` | 구강만 허용 `[TEMP]` |
| [ ] | `side.field.lend_level.none` | A | 不允許 `[UI]` | 不許可 `[TEMP]` | Not Allowed `[TEMP]` | 不允许 `[TEMP]` | 허용 안 함 `[TEMP]` |
| [x] | `side.rel.stranger` | S | 熟人 `[UI]` | 知り合い | Acquaintance | 熟人 | 아는 사이 |
| [x] | `side.rel.friend` | S | 朋友 `[UI]` | 友人 | Friend | 朋友 | 친구 |
| [x] | `side.rel.crush` | S | 暗戀 `[UI]` | 片思い | Crush | 暗恋 | 짝사랑 |
| [x] | `side.rel.lover` | S | 戀人 `[UI]` | 恋人 | Lover | 恋人 | 연인 |
| [x] | `side.rel.wavering` | S | 變心 `[UI]` | 心変わり | Drifting | 变心 | 변심 |
| [x] | `side.rel.quarrel` | S | 吵架中 `[UI]` | 喧嘩中 | Fighting | 吵架中 | 싸우는 중 |
| [x] | `side.rel.ex` | S | 前戀人 `[UI]` | 元恋人 | Ex-Lover | 前恋人 | 전 연인 |
| [x] | `side.rel.hate` | S | 反感 / 討厭 `[UI]` | 苦手 / 嫌い | Wary / Dislike | 反感 / 讨厌 | 껄끄러워함 / 싫어함 |
| [x] | `side.rel.coerced` | S | 被威脅中 `[UI]` | 脅迫中 | Blackmailed | 被威胁中 | 협박 중 |
| [x] | `side.rel.submit` | S | 順從 `[UI]` | 服従 | Submission | 顺从 | 복종 |
| [x] | `side.ex_reason.faded` | A | 不了了之 `[UI]` | 自然消滅 | Faded Out | 不了了之 | 자연 소멸 |

### 隨身道具與禮物 (item) `game_items`（34 / 34）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `item.vigor` | S | 恢復藥 `[UI]` | 回復薬 | Recovery potion | 恢复药 | 회복약 |
| [x] | `item.sedative` | S | 麻痺藥 `[UI]` | しびれ薬 | Numbing potion | 麻痹药 | 마비약 |
| [x] | `item.aphro` | S | 春藥 `[UI]` | 媚薬 | Aphrodisiac | 春药 | 미약 |
| [x] | `item.ovul` | S | 促排卵藥 `[UI]` | 排卵誘発剤 | Ovulation inducer | 促排卵药 | 배란 유도제 |
| [x] | `item.forget` | S | 遺忘藥 `[UI]` | 忘れ薬 | Amnesia potion | 遗忘药 | 망각약 |
| [x] | `item.stamina` | S | 強精劑 `[UI]` | 強精剤 | Virility tonic | 强精剂 | 정력제 |
| [x] | `item.sleep` | S | 安眠藥 `[UI]` | 睡眠薬 | Sleeping pill | 安眠药 | 수면제 |
| [x] | `item.camera` | S | 相機 `[UI]` | カメラ | Camera | 相机 | 카메라 |
| [x] | `item.spy_camera` | S | 偷拍相機 `[UI]` | 盗撮カメラ | Hidden camera | 偷拍相机 | 몰래카메라 |
| [x] | `item.master_key` | S | 萬能鑰匙 `[UI]` | 万能鍵 | Master key | 万能钥匙 | 만능 열쇠 |
| [x] | `item.letter_paper` | S | 信紙 `[UI]` | 便箋 | Letter paper | 信纸 | 편지지 |
| [x] | `item.sake` | S | 酒 `[UI]` | 酒 | Sake | 酒 | 술 |
| [x] | `item.ring` | S | 戒指 `[UI]` | 指輪 | Ring | 戒指 | 반지 |
| [x] | `item.holed_condom` | S | 扎孔的套 `[UI]` | 穴あきゴム | Pricked condom | 扎孔的套 | 구멍 난 콘돔 |
| [x] | `item.aphro_incense` | S | 春藥香 `[UI]` | 媚薬の香 | Aphrodisiac incense | 春药香 | 미약 향 |
| [x] | `item.sleep_incense` | S | 安眠香 `[UI]` | 眠りの香 | Sleep incense | 安眠香 | 수면 향 |
| [x] | `item.yokan` | S | 羊羹 `[UI]` | 羊羹 | Yokan | 羊羹 | 양갱 |
| [x] | `item.tea` | S | 上等綠茶 `[UI]` | 上等な緑茶 | Fine green tea | 上等绿茶 | 고급 녹차 |
| [x] | `item.mushroom` | S | 稀有蘑菇 `[UI]` | 珍しい茸 | Rare mushroom | 稀有蘑菇 | 진귀한 버섯 |
| [x] | `item.book` | S | 古書 `[UI]` | 古書 | Old book | 古书 | 고서 |
| [x] | `item.manju` | S | 饅頭 `[UI]` | 饅頭 | Manju | 馒头 | 만주 |
| [x] | `item.ribbon` | S | 絲綢緞帶 `[UI]` | 絹のリボン | Silk ribbon | 丝绸缎带 | 비단 리본 |
| [x] | `item.black_tea` | S | 舶來紅茶 `[UI]` | 舶来の紅茶 | Imported black tea | 舶来红茶 | 수입 홍차 |
| [x] | `item.flowers` | S | 花束 `[UI]` | 花束 | Bouquet | 花束 | 꽃다발 |
| [x] | `item.fine_sake` | S | 上等好酒 `[UI]` | 上等な酒 | Fine sake | 上等好酒 | 고급 술 |
| [x] | `item.aburaage` | S | 油豆腐 `[UI]` | 油揚げ | Fried tofu | 油豆腐 | 유부 |
| [x] | `item.cloth` | S | 人偶用布 `[UI]` | 人形用の布 | Doll cloth | 人偶用布 | 인형용 천 |
| [x] | `item.peach` | S | 桃子 `[UI]` | 桃 | Peach | 桃子 | 복숭아 |
| [x] | `item.bamboo_shoot` | S | 竹筍 `[UI]` | 筍 | Bamboo shoot | 竹笋 | 죽순 |
| [x] | `item.cucumber` | S | 黃瓜 `[UI]` | 胡瓜 | Cucumber | 黄瓜 | 오이 |
| [x] | `item.gear` | S | 機械零件 `[UI]` | 機械の部品 | Machine parts | 机械零件 | 기계 부품 |
| [x] | `item.fish_small` | S | 小魚 `[UI]` | 小さな魚 | Small fish | 小鱼 | 작은 물고기 |
| [x] | `item.fish` | S | 魚 `[UI]` | 魚 | Fish | 鱼 | 물고기 |
| [x] | `item.fish_big` | S | 大魚 `[UI]` | 大きい魚 | Big fish | 大鱼 | 큰 물고기 |

### 屋敷裝修升級 (upgrade) `game_upgrades`（17 / 17）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `upgrade.peephole` | S | 窺視孔 `[UI]` | 覗き穴 | Peephole | 窥视孔 | 엿보기 구멍 |
| [x] | `upgrade.secret_passage` | S | 暗道 `[UI]` | 隠し通路 | Secret passage | 暗道 | 비밀 통로 |
| [x] | `upgrade.big_bed` | S | 大床 `[UI]` | 大きな寝台 | Big bed | 大床 | 큰 침대 |
| [x] | `upgrade.liquor_shelf` | S | 起居室的酒櫃 `[UI]` | 居間の酒棚 | Living room liquor shelf | 起居室的酒柜 | 거실 술 선반 |
| [x] | `upgrade.kitchen` | S | 廚房和餐廳的改裝 `[UI]` | 台所と食堂の改装 | Kitchen and dining room remodel | 厨房和餐厅的改装 | 부엌과 식당 개조 |
| [x] | `upgrade.futon` | S | 換新被褥 `[UI]` | 布団の新調 | New futon | 换新被褥 | 이불 새로 장만 |
| [x] | `upgrade.kotatsu` | S | 起居室的被爐 `[UI]` | 居間の炬燵 | Living room kotatsu | 起居室的被炉 | 거실의 고타스 |
| [x] | `upgrade.tatami` | S | 更換榻榻米與紙拉門 `[UI]` | 畳と障子の張り替え | New tatami and shoji | 更换榻榻米与纸拉门 | 다다미와 장지 교체 |
| [x] | `upgrade.garden` | S | 整理庭院與玄關 `[UI]` | 庭と玄関の手入れ | Garden and entrance upkeep | 整理庭院与玄关 | 마당과 현관 손질 |
| [x] | `upgrade.roof` | S | 修繕屋頂與防雨窗 `[UI]` | 屋根と雨戸の修繕 | Roof and shutter repairs | 修缮屋顶与防雨窗 | 지붕과 덧문 수리 |
| [x] | `upgrade.lamp` | S | 河童的燈 `[UI]` | 河童の灯り | Kappa lamp | 河童的灯 | 갓파의 등불 |
| [x] | `upgrade.pump` | S | 水井手壓泵 `[UI]` | 井戸の手押しポンプ | Well hand pump | 水井手压泵 | 우물 수동 펌프 |
| [x] | `upgrade.bath` | S | 改裝浴室 `[UI]` | お風呂の改装 | Bath renovation | 改装浴室 | 욕실 개조 |
| [x] | `upgrade.grand_bath` | S | 檜木大浴場 `[UI]` | 檜の大浴場 | Cypress grand bath | 桧木大浴场 | 노송나무 대욕장 |
| [x] | `upgrade.gold_statue` | S | 金色荷取像 `[UI]` | 金のにとり像 | Golden Nitori statue | 金色荷取像 | 황금 니토리 상 |
| [x] | `upgrade.koi_pond` | S | 庭院的大池塘和錦鯉 `[UI]` | 庭の大池と鯉 | Big garden pond with koi | 庭院的大池塘和锦鲤 | 정원의 큰 연못과 잉어 |
| [x] | `upgrade.signboard` | S | 宅邸的招牌 `[UI]` | 屋敷の看板 | Mansion signboard | 宅邸的招牌 | 저택 간판 |

### 幻想鄉地圖與房間 (map) `game_map`（67 / 73）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `map.zone.forest` | S | 魔法森林 `[UI]` | 魔法の森 | Forest of Magic | 魔法森林 | 마법의 숲 |
| [x] | `map.zone.mountain` | S | 妖怪之山 `[UI]` | 妖怪の山 | Youkai Mountain | 妖怪之山 | 요괴의 산 |
| [x] | `map.zone.house` | S | 宅邸 `[UI]` | 屋敷 | Mansion | 宅邸 | 저택 |
| [x] | `map.zone.scarlet` | S | 紅魔館 `[UI]` | 紅魔館 | Scarlet Devil Mansion | 红魔馆 | 홍마관 |
| [x] | `map.zone.nagaya` | S | 長屋 `[UI]` | 長屋 | Row House | 长屋 | 연립 주택 |
| [x] | `map.zone.shrine` | S | 博麗神社 `[UI]` | 博麗神社 | Hakurei Shrine | 博丽神社 | 하쿠레이 신사 |
| [x] | `map.zone.village` | S | 人里 `[UI]` | 人里 | Human Village | 人里 | 인간 마을 |
| [x] | `map.zone.mayohiga` | S | 迷途之家 `[UI]` | マヨヒガ | Mayohiga | 迷途之家 | 마요히가 |
| [x] | `map.room.forest_path` | S | 森林小徑 `[UI]` | 森の小道 | Forest path | 森林小径 | 숲속 오솔길 |
| [x] | `map.room.forest_mushroom` | S | 蘑菇叢生地 `[UI]` | 茸の群生地 | Mushroom patch | 蘑菇丛生地 | 버섯 군생지 |
| [x] | `map.room.forest_marisa` | S | 霧雨魔法店 `[UI]` | 霧雨魔法店 | Kirisame Magic Shop | 雾雨魔法店 | 키리사메 마법점 |
| [x] | `map.room.forest_alice` | S | 愛麗絲的家 `[UI]` | アリスの家 | Alice's House | 爱丽丝的家 | 앨리스의 집 |
| [x] | `map.room.mayohiga_garden` | S | 庭院 `[UI]` | 庭 | Garden | 庭院 | 정원 |
| [x] | `map.room.mayohiga_engawa` | S | 檐廊 `[UI]` | 縁側 | Veranda | 檐廊 | 툇마루 |
| [x] | `map.room.mayohiga_yukari` | S | 紫的房間 `[UI]` | 紫の間 | Yukari's Room | 紫的房间 | 유카리의 방 |
| [x] | `map.room.mayohiga_ran` | S | 藍的房間 `[UI]` | 藍の間 | Ran's Room | 蓝的房间 | 란의 방 |
| [x] | `map.room.mountain_trail` | S | 山路 `[UI]` | 山道 | Mountain trail | 山路 | 산길 |
| [x] | `map.room.mountain_river` | S | 河邊 `[UI]` | 川べり | Riverbank | 河边 | 냇가 |
| [x] | `map.room.mountain_moriya` | S | 史守神社的院子 `[UI]` | 守矢神社の境内 | Moriya Shrine grounds | 史守神社的院子 | 모리야 신사 경내 |
| [x] | `map.room.mountain_sanae` | S | 早苗的房間 `[UI]` | 早苗の部屋 | Sanae's Room | 早苗的房间 | 사나에의 방 |
| [x] | `map.room.mountain_nitori` | S | 荷取的家 `[UI]` | にとりの家 | Nitori's House | 荷取的家 | 니토리의 집 |
| [x] | `map.room.living` | S | 起居室 `[UI]` | 居間 | Living room | 起居室 | 거실 |
| [x] | `map.room.shower` | S | 浴室 `[UI]` | お風呂 | Bath | 浴室 | 욕실 |
| [x] | `map.room.corridor` | S | 走廊 `[UI]` | 廊下 | Hall | 走廊 | 복도 |
| [x] | `map.room.room_pc` | S | 自己房間 `[UI]` | 自室 | Your room | 自己房间 | 내 방 |
| [x] | `map.room.room_1` | S | 房間 1 `[UI]` | 空き部屋1 | Vacant room 1 | 房间 1 | 빈방 1 |
| [x] | `map.room.room_2` | S | 房間 2 `[UI]` | 空き部屋2 | Vacant room 2 | 房间 2 | 빈방 2 |
| [x] | `map.room.room_3` | S | 房間 3 `[UI]` | 空き部屋3 | Vacant room 3 | 房间 3 | 빈방 3 |
| [x] | `map.room.room_4` | S | 房間 4 `[UI]` | 空き部屋4 | Vacant room 4 | 房间 4 | 빈방 4 |
| [x] | `map.room.room_5` | S | 房間 5 `[UI]` | 空き部屋5 | Vacant room 5 | 房间 5 | 빈방 5 |
| [x] | `map.room.scarlet_library` | S | 圖書館 `[UI]` | 図書館 | Library | 图书馆 | 도서관 |
| [x] | `map.room.scarlet_hall` | S | 大廳 `[UI]` | 大広間 | Great Hall | 大厅 | 큰 홀 |
| [x] | `map.room.scarlet_sakuya` | S | 咲夜的房間 `[UI]` | 咲夜の部屋 | Sakuya's Room | 咲夜的房间 | 사쿠야의 방 |
| [x] | `map.room.scarlet_meiling` | S | 美鈴的房間 `[UI]` | 美鈴の部屋 | Meiling's Room | 美铃的房间 | 메이린의 방 |
| [x] | `map.room.scarlet_gate` | S | 大門 `[UI]` | 門 | Gate | 大门 | 정문 |
| [x] | `map.room.scarlet_lake` | S | 湖畔 `[UI]` | 湖のほとり | Lakeshore | 湖畔 | 호숫가 |
| [x] | `map.room.nagaya_gate` | S | 玄關 `[UI]` | 玄関 | Entrance | 玄关 | 현관 |
| [x] | `map.room.nagaya_room_1` | S | 一號房 `[UI]` | 一の間 | Room 1 | 一号房 | 1호실 |
| [x] | `map.room.nagaya_room_2` | S | 二號房 `[UI]` | 二の間 | Room 2 | 二号房 | 2호실 |
| [x] | `map.room.nagaya_room_3` | S | 三號房 `[UI]` | 三の間 | Room 3 | 三号房 | 3호실 |
| [x] | `map.room.nagaya_room_4` | S | 四號房 `[UI]` | 四の間 | Room 4 | 四号房 | 4호실 |
| [x] | `map.room.nagaya_room_5` | S | 五號房 `[UI]` | 五の間 | Room 5 | 五号房 | 5호실 |
| [x] | `map.room.shrine_grounds` | S | 神社的院子 `[UI]` | 境内 | Shrine Grounds | 神社的院子 | 경내 |
| [x] | `map.room.shrine_hall` | S | 拜殿 `[UI]` | 拝殿 | Worship Hall | 拜殿 | 배전 |
| [x] | `map.room.shrine_woods` | S | 後面的森林 `[UI]` | 裏の林 | Back Woods | 后面的森林 | 뒤편 숲 |
| [x] | `map.room.shrine_reimu` | S | 靈夢的房間 `[UI]` | 霊夢の部屋 | Reimu's Room | 灵梦的房间 | 레이무의 방 |
| [x] | `map.room.shrine_kasen` | S | 華扇的房間 `[UI]` | 華扇の部屋 | Kasen's Room | 华扇的房间 | 카센의 방 |
| [x] | `map.room.village_school` | S | 寺子屋 `[UI]` | 寺子屋 | Terakoya School | 寺子屋 | 서당 |
| [x] | `map.room.village_market` | S | 荷取的商店 `[UI]` | にとりの商店 | Nitori's Shop | 荷取的商店 | 니토리의 상점 |
| [x] | `map.room.village_backshop` | S | 後巷小店 `[UI]` | 路地裏の店 | Back-alley shop | 后巷小店 | 뒷골목 가게 |
| [x] | `map.room.village_street` | S | 主街 `[UI]` | 表通り | Main Street | 主街 | 큰길 |
| [x] | `map.room.village_agency` | S | 職業介紹所 `[UI]` | 口入れ屋 | Job Broker | 职业介绍所 | 중개소 |
| [x] | `map.room.village_bamboo` | S | 竹林 `[UI]` | 竹林 | Bamboo Forest | 竹林 | 대나무 숲 |
| [x] | `map.room.village_inn` | S | 情人旅館 `[UI]` | 連れ込み宿 | Love Inn | 情人旅馆 | 밀회 여관 |
| [x] | `map.room.village_keine` | S | 慧音的家 `[UI]` | 慧音の家 | Keine's House | 慧音的家 | 케이네의 집 |
| [x] | `map.room.village_mokou` | S | 妹紅的草庵 `[UI]` | 妹紅の庵 | Mokou's Hut | 妹红的草庵 | 모코우의 암자 |
| [x] | `map.permanent_room.room_1` | S | 宅邸：空房間 1 `[UI]` | 屋敷：空き部屋 1 | Mansion: Vacant room 1 | 宅邸：空房间 1 | 저택：빈방 1 |
| [x] | `map.permanent_room.room_2` | S | 宅邸：空房間 2 `[UI]` | 屋敷：空き部屋 2 | Mansion: Vacant room 2 | 宅邸：空房间 2 | 저택：빈방 2 |
| [x] | `map.permanent_room.room_3` | S | 宅邸：空房間 3 `[UI]` | 屋敷：空き部屋 3 | Mansion: Vacant room 3 | 宅邸：空房间 3 | 저택：빈방 3 |
| [x] | `map.permanent_room.room_4` | S | 宅邸：空房間 4 `[UI]` | 屋敷：空き部屋 4 | Mansion: Vacant room 4 | 宅邸：空房间 4 | 저택：빈방 4 |
| [x] | `map.permanent_room.room_5` | S | 宅邸：空房間 5 `[UI]` | 屋敷：空き部屋 5 | Mansion: Vacant room 5 | 宅邸：空房间 5 | 저택：빈방 5 |
| [x] | `map.permanent_room.room_pc` | S | 宅邸：自己房間 `[UI]` | 屋敷：自室 | Mansion: Your room | 宅邸：自己房间 | 저택：내방 |
| [x] | `map.permanent_room.nagaya_room_1` | S | 長屋：1 號房 `[UI]` | 長屋：一の間 | Row House: Room 1 | 长屋：1 号房 | 연립주택：1호실 |
| [x] | `map.permanent_room.nagaya_room_2` | S | 長屋：2 號房 `[UI]` | 長屋：二の間 | Row House: Room 2 | 长屋：2 号房 | 연립주택：2호실 |
| [x] | `map.permanent_room.nagaya_room_3` | S | 長屋：3 號房 `[UI]` | 長屋：三の間 | Row House: Room 3 | 长屋：3 号房 | 연립주택：3호실 |
| [x] | `map.permanent_room.nagaya_room_4` | S | 長屋：4 號房 `[UI]` | 長屋：四の間 | Row House: Room 4 | 长屋：4 号房 | 연립주택：4호실 |
| [x] | `map.permanent_room.nagaya_room_5` | S | 長屋：5 號房 `[UI]` | 長屋：五の間 | Row House: Room 5 | 长屋：5 号房 | 연립주택：5호실 |
| [ ] ⏳ | `map.sight.prefix` | A | 視線： `[UI]` | 視線： `[HOLD]` | Sight: `[HOLD]` | 视线： | 시선: `[HOLD]` |
| [ ] ⏳ | `map.sight.sealed` | A | 完全密室 `[UI]` | 完全密室 `[HOLD]` | Completely Private `[HOLD]` | 完全密室 | 완전 밀실 `[HOLD]` |
| [ ] ⏳ | `map.sight.private` | A | 密室 `[UI]` | 密室 `[HOLD]` | Private `[HOLD]` | 密室 | 밀실 `[HOLD]` |
| [ ] ⏳ | `map.sight.private_sound` | A | 密室(露音) `[UI]` | 密室(音漏れ) `[HOLD]` | Private (Audible) `[HOLD]` | 密室(露音) | 밀실(소리 샘) `[HOLD]` |
| [ ] ⏳ | `map.sight.passers` | A | 有人經過 `[UI]` | 人通りあり `[HOLD]` | Passersby `[HOLD]` | 有人经过 | 사람이 지나감 `[HOLD]` |
| [ ] ⏳ | `map.sight.public` | A | 眾目 `[UI]` | 人目あり `[HOLD]` | Public View `[HOLD]` | 众目 | 공개 장소 `[HOLD]` |

### 時段、規則、事件與來源 (slot/rule/event) `game_events_rules`（7 / 40）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `slot.early` | S | 清晨 `[UI]` | 早朝 | Early morning | 清晨 | 이른 아침 |
| [x] | `slot.morning` | S | 早上 `[UI]` | 朝 | Morning | 早上 | 아침 |
| [x] | `slot.noon` | S | 白天 `[UI]` | 昼 | Daytime | 白天 | 낮 |
| [x] | `slot.evening` | S | 傍晚 `[UI]` | 夕方 | Evening | 傍晚 | 저녁 |
| [x] | `slot.night` | S | 夜晚 `[UI]` | 夜 | Night | 夜晚 | 밤 |
| [x] | `slot.late` | S | 深夜 `[UI]` | 深夜 | Late Night | 深夜 | 심야 |
| [ ] | `rule.difficulty.easy` | A | 簡單 `[UI]` | 簡単 `[TEMP]` | Easy `[TEMP]` | 简单 `[TEMP]` | 쉬움 `[TEMP]` |
| [ ] | `rule.difficulty.hard` | A | 困難 `[UI]` | 難しい `[TEMP]` | Hard `[TEMP]` | 困难 `[TEMP]` | 어려움 `[TEMP]` |
| [x] | `event.date` | A | 約會 `[UI]` | デート | Date | 约会 | 데이트 |
| [ ] | `event.date_plan` | A | 約會邀約 `[UI]` | デート予定 `[TEMP]` | Date Plan `[TEMP]` | 约会邀约 `[TEMP]` | 데이트 신청 `[TEMP]` |
| [ ] | `event.sex` | A | 親密行為 `[UI]` | 性交 `[TEMP]` | Intimacy `[TEMP]` | 亲密行为 `[TEMP]` | 성관계 `[TEMP]` |
| [ ] | `event.paid` | A | 金錢交易/援交 `[UI]` | 金銭取引 `[TEMP]` | Paid Sex `[TEMP]` | 金钱交易/援交 `[TEMP]` | 돈 거래/원조교제 `[TEMP]` |
| [ ] | `event.entered` | A | 進入房間 `[UI]` | 入室 `[TEMP]` | Entered Room `[TEMP]` | 进入房间 `[TEMP]` | 빈방 입장 `[TEMP]` |
| [ ] | `event.lover` | A | 成為戀人 `[UI]` | 恋人成立 `[TEMP]` | Became Lovers `[TEMP]` | 成为恋人 `[TEMP]` | 연인이 됨 `[TEMP]` |
| [ ] | `event.exhibit` | A | 露出行為 `[UI]` | 露出行為 `[TEMP]` | Exhibitionism `[TEMP]` | 露出行为 `[TEMP]` | 노출 행위 `[TEMP]` |
| [ ] | `event.leverage` | A | 把柄/威脅 `[UI]` | 弱み/脅迫 `[TEMP]` | Leverage `[TEMP]` | 把柄/威胁 `[TEMP]` | 약점/협박 `[TEMP]` |
| [ ] | `event.report` | A | 主動傾訴/報告 `[UI]` | 報告/相談 `[TEMP]` | Report / Confide `[TEMP]` | 主动倾诉/报告 `[TEMP]` | 자진 고백/보고 `[TEMP]` |
| [ ] | `event.trace` | A | 事後痕跡/吻痕 `[UI]` | 事後の痕跡 `[TEMP]` | Aftermath Trace `[TEMP]` | 事后痕迹/吻痕 `[TEMP]` | 사후 흔적/키스마크 `[TEMP]` |
| [ ] | `event.broke_up` | A | 分手事件 `[UI]` | 破局 `[TEMP]` | Breakup `[TEMP]` | 分手事件 `[TEMP]` | 이별 사건 `[TEMP]` |
| [ ] | `event.sneak` | A | 潛入/夜襲 `[UI]` | 忍び込み/夜這い `[TEMP]` | Sneak / Night Raid `[TEMP]` | 潜入/夜袭 `[TEMP]` | 잠입/야습 `[TEMP]` |
| [ ] | `event.pregnancy` | A | 懷孕消息 `[UI]` | 妊娠情報 `[TEMP]` | Pregnancy News `[TEMP]` | 怀孕消息 `[TEMP]` | 임신 소식 `[TEMP]` |
| [ ] | `event.pregnant_look` | A | 顯懷被發現 `[UI]` | 妊娠腹の目撃 `[TEMP]` | Noticed Bump `[TEMP]` | 显怀被发现 `[TEMP]` | 임신 티가 나 들킴 `[TEMP]` |
| [ ] | `event.kissed` | A | 接吻目擊 `[UI]` | キス目撃 `[TEMP]` | Kiss Witnessed `[TEMP]` | 接吻目击 `[TEMP]` | 키스 목격 `[TEMP]` |
| [ ] | `event.solo` | A | 自慰現場 `[UI]` | 自慰現場 `[TEMP]` | Solo Witnessed `[TEMP]` | 自慰现场 `[TEMP]` | 자위 현장 `[TEMP]` |
| [ ] | `event.seen` | A | 被目擊 `[UI]` | 目撃 `[TEMP]` | Witnessed `[TEMP]` | 被目击 `[TEMP]` | 목격됨 `[TEMP]` |
| [ ] | `event.unknown` | A | 不明對象 `[UI]` | 不明な相手 `[TEMP]` | Unknown Partner `[TEMP]` | 不明对象 `[TEMP]` | 불명 대상 `[TEMP]` |
| [ ] | `event.cheat` | A | 劈腿現場 `[UI]` | 浮気現場 `[TEMP]` | Cheating Scene `[TEMP]` | 劈腿现场 `[TEMP]` | 바람 현장 `[TEMP]` |
| [ ] | `event.weird` | A | 可疑舉動 `[UI]` | 怪しい行動 `[TEMP]` | Suspicious Act `[TEMP]` | 可疑举动 `[TEMP]` | 수상한 행동 `[TEMP]` |
| [ ] | `source.seen` | A | 親眼看到 `[UI]` | 直接目撃 `[TEMP]` | Witnessed `[TEMP]` | 亲眼看到 `[TEMP]` | 직접 목격 `[TEMP]` |
| [ ] | `source.told` | A | 當事人告知 `[UI]` | 本人から聞いた `[TEMP]` | Told Directly `[TEMP]` | 当事人告知 `[TEMP]` | 당사자에게 들음 `[TEMP]` |
| [ ] | `source.heard` | A | 聽說/傳聞 `[UI]` | 噂で聞いた `[TEMP]` | Heard Rumor `[TEMP]` | 听说/传闻 `[TEMP]` | 소문/전해 들음 `[TEMP]` |
| [ ] | `source.public` | A | 公開已知 `[UI]` | 公然の事実 `[TEMP]` | Public Knowledge `[TEMP]` | 公开已知 `[TEMP]` | 공개되어 알려짐 `[TEMP]` |
| [ ] | `source.suspect` | A | 發現痕跡懷疑 `[UI]` | 痕跡から疑念 `[TEMP]` | Suspected from Traces `[TEMP]` | 发现痕迹怀疑 `[TEMP]` | 흔적 발견 후 의심 `[TEMP]` |
| [ ] ⏳ | `event.force` | A | 強迫行為 `[UI]` | 無理強い `[HOLD]` | Forced Act `[HOLD]` | 强迫行为 `[HOLD]` | 강요 행위 `[HOLD]` |
| [ ] ⏳ | `event.daily.sale` | S | 商店大減價 `[UI]` | 商店大セール `[HOLD]` | Shop Sale `[HOLD]` | 商店大减价 `[HOLD]` | 상점 대세일 `[HOLD]` |
| [ ] ⏳ | `event.daily.sale.desc` | A | 荷取商店商品優惠折扣日。 `[UI]` | にとりの商店の商品が割引される日。 `[HOLD]` | Discount day at Nitori's Shop. `[HOLD]` | 荷取商店商品优惠折扣日。 `[HOLD]` | 니토리의 상점 상품이 할인되는 날. `[HOLD]` |
| [ ] ⏳ | `event.daily.banquet` | S | 宴會 `[UI]` | 宴会 `[HOLD]` | Banquet `[HOLD]` | 宴会 `[HOLD]` | 연회 `[HOLD]` |
| [ ] ⏳ | `event.daily.banquet.desc` | A | 晚上舉辦多人參加的宴會。 `[UI]` | 夜に大人数が集まる宴会が開かれる。 `[HOLD]` | A group banquet held in the evening. `[HOLD]` | 晚上举办多人参加的宴会。 `[HOLD]` | 저녁에 여러 사람이 모이는 연회가 열린다. `[HOLD]` |
| [ ] ⏳ | `event.daily.heat` | S | 燥熱之日 `[UI]` | 火照る日 `[HOLD]` | Restless Heat Day `[HOLD]` | 燥热之日 | 후끈한 날 `[HOLD]` |
| [ ] ⏳ | `event.daily.heat.desc` | A | 從早上開始身體就莫名地發燙。今天大家都顯得有些心神不寧。 `[UI]` | 朝からわけもなく体が火照る。今日はみんなどこか落ち着かないようだ。 `[HOLD]` | Everyone's body feels strangely flushed since morning, leaving … `[HOLD]` | 从早上开始身体就莫名地发烫。今天大家都显得有些心神不宁。 | 아침부터 이유 없이 몸이 달아오른다. 오늘은 다들 어딘가 안절부절못하는 듯하다. `[HOLD]` |

## 🖥️ 編輯器介面

### 通用文字、按鈕與徽章 (common/btn/badge) `ui_common`（0 / 1）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] ⏳ | `btn.man_design` | A | 🎛️ 個性表 `[UI]` | 🎛️ 性格設定 `[HOLD]` | 🎛️ Personality `[HOLD]` | 🎛️ 个性表 `[UI]` | 🎛️ 성격표 `[HOLD]` |

### 頂部工具列、導覽與設定 (app/nav/sub/ui) `ui_shell`（0 / 1）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] ⏳ | `sub.men_matrix` | A | 🧑 房客個性設計表 `[UI]` | 🧑 下宿人性格デザイン表 `[HOLD]` | 🧑 Residents Personality Table `[HOLD]` | 🧑 房客个性设计表 `[UI]` | 🧑 하숙인 성격 비교표 `[HOLD]` |

### Tab 0 — 狀態與關係總覽 (ov.rel/status) `ui_tab0_overview`（0 / 5）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] ⏳ | `ov.status.night_stroll` | A | 夜間散步中 `[UI]` | 夜の散歩中 `[HOLD]` | Night Stroll `[HOLD]` | 夜间散步中 | 야간 산책 중 `[HOLD]` |
| [ ] ⏳ | `ov.m2pc.distant` | A | 有距離感 `[UI]` | 距離がある `[HOLD]` | Distant `[HOLD]` | 有距离感 | 거리감 있음 `[HOLD]` |
| [ ] ⏳ | `ov.m2pc.normal` | A | 普通 `[UI]` | 普通 `[HOLD]` | Neutral `[HOLD]` | 普通 `[UI]` | 보통 `[HOLD]` |
| [ ] ⏳ | `ov.m2pc.friendly` | A | 友好 `[UI]` | 友好的 `[HOLD]` | Friendly `[HOLD]` | 友好 `[UI]` | 우호적 `[HOLD]` |
| [ ] ⏳ | `ov.m2pc.trust` | A | 信賴 `[UI]` | 信頼 `[HOLD]` | Trusted `[HOLD]` | 信赖 `[UI]` | 신뢰 `[HOLD]` |

### Tab 0 — 戰況排行與趨勢 (ov.chart) `ui_tab0_charts`（0 / 5）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] ⏳ | `ov.chart.act_breast` | A | 揉胸 `[UI]` | 胸愛撫 `[HOLD]` | Breast Play `[HOLD]` | 揉胸 `[UI]` | 가슴 애무 `[HOLD]` |
| [ ] ⏳ | `ov.chart.act_finger` | A | 用手指 `[UI]` | 指入れ `[HOLD]` | Fingering `[HOLD]` | 用手指 `[UI]` | 손가락 애무 `[HOLD]` |
| [ ] ⏳ | `ov.chart.act_cunni` | A | 舔 `[UI]` | クンニ `[HOLD]` | Cunnilingus `[HOLD]` | 舔 `[UI]` | 커닐링구스 `[HOLD]` |
| [ ] ⏳ | `ov.chart.act_paizuri` | A | 乳交 `[UI]` | パイズリ `[HOLD]` | Paizuri `[HOLD]` | 乳交 `[UI]` | 파이즈리 `[HOLD]` |
| [ ] ⏳ | `ov.chart.act_oral` | A | 口交 `[UI]` | フェラ `[HOLD]` | Oral `[HOLD]` | 口交 `[UI]` | 펠라 `[HOLD]` |

### Tab 1 — 角色動態編輯 (tab1) `ui_tab1_dynamic`（0 / 2）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] ⏳ | `tab1.man.design_modal_title` | A | 🎛️ 【{name}】個性、能力與素質設計 `[UI]` | 🎛️ 【{name}】性格・能力・素質設定 `[HOLD]` | 🎛️ [{name}] Personality, Stats & Talents `[HOLD]` | 🎛️ 【{name}】个性、能力与素质设计 `[UI]` | 🎛️ 【{name}】 성격, 능력 및 소질 설정 `[HOLD]` |
| [ ] ⏳ | `tab1.man.taste_tip` | A | 性格與喜好；點擊可開啟個性設計彈窗修改 `[UI]` | 性格と好み（クリックで性格デザイン画面を開く） `[HOLD]` | Personality & preferences (click to edit in Personality modal) `[HOLD]` | 性格与喜好；点击可打开个性设计弹窗修改 `[UI]` | 성격 및 취향 (클릭해 성격 설계 창에서 편집) `[HOLD]` |

### Tab 5 — 記憶寶珠與照片庫 (tab5) `ui_tab5_collection`（0 / 6）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [ ] | `tab5.photo.kind.hame` | A | 親密自拍 `[UI]` | ハメ撮り `[TEMP]` | Intimate `[TEMP]` | 亲密自拍 `[TEMP]` | 관계 셀카 `[TEMP]` |
| [ ] | `tab5.photo.kind.bath` | A | 入浴 `[UI]` | 入浴 `[TEMP]` | Bathing `[TEMP]` | 入浴 `[TEMP]` | 목욕 `[TEMP]` |
| [ ] | `tab5.photo.kind.solo` | A | 自慰 `[UI]` | 自慰 `[TEMP]` | Solo `[TEMP]` | 自慰 `[TEMP]` | 자위 `[TEMP]` |
| [ ] | `tab5.photo.kind.sleep_sex` | A | 趁睡親密 `[UI]` | 睡眠姦 `[TEMP]` | Sleep Sex `[TEMP]` | 趁睡亲密 `[TEMP]` | 수면 중 관계 `[TEMP]` |
| [ ] | `tab5.photo.kind.drunk_sex` | A | 趁醉親密 `[UI]` | 泥酔姦 `[TEMP]` | Drunk Sex `[TEMP]` | 趁醉亲密 `[TEMP]` | 만취 중 관계 `[TEMP]` |
| [ ] | `tab5.photo.kind.sex` | A | 偷拍親密 `[UI]` | 性交盗撮 `[TEMP]` | Sex Capture `[TEMP]` | 偷拍亲密 `[TEMP]` | 관계 도촬 `[TEMP]` |

### 共用彈窗介面 (modal.*) `ui_modals`（2 / 2）

| 進度 | 鍵名 | 分級 | 繁體中文 | 日本語 | English | 简体中文 | 한국어 |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| [x] | `modal.titles.unknown_kind_title` | S | 稱號 `[UI]` | 称号 | Title | 称号 | 칭호 |
| [x] | `modal.titles.unknown_kind_skill` | S | 心得 `[UI]` | 心得 | Know-how | 心得 | 마음가짐 |
