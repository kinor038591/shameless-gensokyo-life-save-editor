// === 日本語 (ja) ===

const LANG_JA = {
  // game_stats
  "stat.name": "名前",
  "stat.money": "お金", // [ORIG]
  "stat.owed": "借りていたお金",
  "stat.lust": "性欲", // [ORIG]
  "stat.drunk": "酔い度",
  "stat.trust": "信用", // [ORIG]
  "stat.self_trust": "自身の信用",
  "stat.charm": "魅力", // [ORIG]
  "stat.skill": "性技", // [ORIG]
  "stat.vitality": "体力", // [ORIG]
  "stat.stealth": "隠密", // [ORIG]
  "stat.ap": "行動力", // [ORIG]
  "stat.stamina": "体力", // [ORIG]
  "stat.stamina_max": "体力上限", // [TEMP]
  "stat.condoms": "ゴム",
  "drunk.0": "しらふ",
  "drunk.1": "軽酔い", // [ORIG]
  "drunk.2": "深酔い", // [ORIG]
  "drunk.3": "泥酔", // [ORIG]
  "drunk.other": "泥酔/その他 ({val}) [元の値]",
  "stat.hypno": "催眠状態", // [TEMP]
  "stat.sleep_drug": "睡眠薬効果中", // [TEMP]

  // game_pc_fields
  "pc.field.build": "体格",
  "pc.field.build.tip": "一般的な値：medium など",
  "pc.field.title": "現在の称号",
  "pc.field.title.tip": "デフォルト：landlord",
  "pc.field.skip_days": "スキップ日数設定",
  "pc.field.companion": "同行中キャラ",
  "pc.field.companion.tip": "現在同行しているキャラクターID",
  "pc.field.companion_mode": "同行モード",
  "pc.field.exp_count": "過去の経験回数",
  "pc.field.exp_partners": "過去の経験人数",
  "pc.field.hypno_cast": "催眠使用済み",
  "pc.field.dev_owned": "装置所持",
  "pc.field.dev_stage": "装置段階",
  "pc.field.dev_full": "装置最大",

  // game_titles
  "titles.hard_worker": "骨惜しみしない", // [ORIG]
  "titles.hard_worker.cond": "実績「汗かく大家」(10回働く)で開いた", // [ORIG]
  "titles.village_face": "人里の顔役", // [ORIG]
  "titles.village_face.cond": "実績「誰もが知る大家」(信用がAに届く)で開いた", // [ORIG]
  "titles.workshop_regular": "商店のお得意様", // [ORIG]
  "titles.workshop_regular.cond": "実績「常連さん」(にとりの商店で10回買う(屋敷の手直しの注文も))で開いた", // [ORIG]
  "titles.nouveau_landlord": "成金大家", // [ORIG]
  "titles.nouveau_landlord.cond": "実績「金ぴかの居間」(居間に金のにとり像を置く)で開いた", // [ORIG]
  "titles.elegant_landlord": "風流な大家", // [ORIG]
  "titles.elegant_landlord.cond": "実績「鯉の泳ぐ庭」(庭に大池を作って鯉を放す)で開いた", // [ORIG]
  "titles.famous_house": "名の通った屋敷の主", // [ORIG]
  "titles.famous_house.cond": "実績「看板を掲げる」(門に屋敷の看板を掲げる)で開いた", // [ORIG]
  "titles.landlord": "大家", // [ORIG]
  "titles.landlord.cond": "初めから", // [ORIG]
  "titles.good_landlord": "頼れる大家", // [ORIG]
  "titles.good_landlord.cond": "実績「空き部屋なし」(屋敷の個室が全部埋まる)で開いた", // [ORIG]
  "titles.traveler": "幻想郷の旅人", // [ORIG]
  "titles.traveler.cond": "実績「幻想郷を一巡り」(すべてのエリアを訪ねる)で開いた", // [ORIG]
  "titles.sweets_regular": "甘味処の常連", // [ORIG]
  "titles.sweets_regular.cond": "実績「名所の連れ歩き」(デートで5か所に行く(誰とでもよい))で開いた", // [ORIG]
  "titles.doting": "子煩悩", // [ORIG]
  "titles.doting.cond": "実績「産声」(主人公の子が生まれる)で開いた", // [ORIG]
  "titles.sneak": "忍び足の名人", // [ORIG]
  "titles.sneak.cond": "実績「魔が差す」(初めて盗む・隠密がA)で開いた", // [ORIG]
  "titles.photographer": "写真家", // [ORIG]
  "titles.photographer.cond": "実績「写真帳の頁」(写真帳に10枚)で開いた", // [ORIG]
  "titles.ladies_man": "色男", // [ORIG]
  "titles.ladies_man.cond": "実績「恋人の多い下宿」(同時に3人と恋人になる)で開いた", // [ORIG]
  "titles.hypnotist": "催眠術師", // [ORIG]
  "titles.hypnotist.cond": "実績「すべてが回り出す」(催眠装置が段階6に届く)で開いた", // [ORIG]

  // game_kokoroe
  "kokoroe.cat.life": "暮らし", // [ORIG]
  "kokoroe.wage.eff": "働いた時の稼ぎ", // [ORIG]
  "kokoroe.wage.lv.1": "勤勉", // [ORIG]
  "kokoroe.wage.lv.2": "働き者", // [ORIG]
  "kokoroe.wage.lv.3": "超労働者", // [ORIG]
  "kokoroe.trust.eff": "信用の上がり方", // [ORIG]
  "kokoroe.trust.lv.1": "愛想よし", // [ORIG]
  "kokoroe.trust.lv.2": "顔役", // [ORIG]
  "kokoroe.nitori_price.eff": "にとりの商店の値段", // [ORIG]
  "kokoroe.nitori_price.lv.1": "常連客", // [ORIG]
  "kokoroe.nitori_price.lv.2": "値切り上手", // [ORIG]
  "kokoroe.cat.social": "人づきあい", // [ORIG]
  "kokoroe.affection.eff": "好感度の上がり方", // [ORIG]
  "kokoroe.affection.lv.1": "人当たり", // [ORIG]
  "kokoroe.affection.lv.2": "人好き", // [ORIG]
  "kokoroe.affection.lv.3": "人たらし", // [ORIG]
  "kokoroe.invite.eff": "屋敷に誘った時の受けてもらいやすさ", // [ORIG]
  "kokoroe.invite.lv.1": "口上手", // [ORIG]
  "kokoroe.invite.lv.2": "頼れる家主", // [ORIG]
  "kokoroe.away_talk.eff": "屋敷の外での会話の好感度", // [ORIG]
  "kokoroe.away_talk.lv.1": "旅慣れ", // [ORIG]
  "kokoroe.away_talk.lv.2": "風来坊", // [ORIG]
  "kokoroe.date_affection.eff": "デートの好感度の上がり", // [ORIG]
  "kokoroe.date_affection.lv.1": "連れ歩き", // [ORIG]
  "kokoroe.date_affection.lv.2": "名所通", // [ORIG]
  "kokoroe.date_affection.lv.3": "逢瀬の達人", // [ORIG]
  "kokoroe.date_hint.eff": "Lv1 好みに合う答えに印 ○ ／ Lv2 合わない答えにも印 ×", // [ORIG]
  "kokoroe.date_hint.lv.1": "察し上手", // [ORIG]
  "kokoroe.date_hint.lv.2": "以心伝心", // [ORIG]
  "kokoroe.mother_talk.eff": "子供のいる子への会話の好感度", // [ORIG]
  "kokoroe.mother_talk.lv.1": "子ども好き", // [ORIG]
  "kokoroe.mother_talk.lv.2": "子守上手", // [ORIG]
  "kokoroe.cat.stealth": "こっそり", // [ORIG]
  "kokoroe.stealth.eff": "覗き損ねる・覗く・盗むで見つかる率", // [ORIG]
  "kokoroe.stealth.lv.1": "抜き足", // [ORIG]
  "kokoroe.stealth.lv.2": "差し足", // [ORIG]
  "kokoroe.stealth.lv.3": "忍び足", // [ORIG]
  "kokoroe.photo.eff": "写真を撮る時に気づかれる率", // [ORIG]
  "kokoroe.photo.lv.1": "盗み撮り", // [ORIG]
  "kokoroe.photo.lv.2": "早撮り", // [ORIG]
  "kokoroe.excuse.eff": "浮気の噂を聞いたほかの恋人に疑われる率", // [ORIG]
  "kokoroe.excuse.lv.1": "言い逃れ", // [ORIG]
  "kokoroe.excuse.lv.2": "二枚舌", // [ORIG]
  "kokoroe.cat.hypno": "催眠", // [ORIG]
  "kokoroe.hypno_odd.eff": "1人ずつかける時の「様子がおかしい」の率", // [ORIG]
  "kokoroe.hypno_odd.lv.1": "暗示上手", // [ORIG]
  "kokoroe.hypno_odd.lv.2": "術の手練れ", // [ORIG]
  "kokoroe.cat.extra": "おまけ", // [ORIG]
  "kokoroe.judge_success.eff": "主人公の判定が必ず成功する", // [ORIG]
  "kokoroe.judge_success.lv.1": "必ず成功", // [ORIG]
  "kokoroe.judge_fail.eff": "主人公の判定が必ず失敗する", // [ORIG]
  "kokoroe.judge_fail.lv.1": "必ず失敗", // [ORIG]
  "kokoroe.stamina_free.eff": "鍛える・働く・えっちで体力が減らない", // [ORIG]
  "kokoroe.stamina_free.lv.1": "体力が減らない", // [ORIG]
  "kokoroe.ap_free.eff": "行動しても行動力が減らない(時間帯は「次へ」でだけ進む)", // [ORIG]
  "kokoroe.ap_free.lv.1": "行動力が減らない", // [ORIG]

  // game_hero_names
  "hero.name.full.reimu": "博麗霊夢", // [ORIG]
  "hero.name.full.marisa": "霧雨魔理沙", // [ORIG]
  "hero.name.full.sanae": "東風谷早苗", // [ORIG]
  "hero.name.full.sakuya": "十六夜咲夜", // [ORIG]
  "hero.name.full.yukari": "八雲紫", // [ORIG]
  "hero.name.full.ran": "八雲藍", // [ORIG]
  "hero.name.full.alice": "アリス・マーガトロイド", // [ORIG]
  "hero.name.full.kasen": "茨木華扇", // [ORIG]
  "hero.name.full.keine": "上白沢慧音", // [ORIG]
  "hero.name.full.mokou": "藤原妹紅", // [ORIG]
  "hero.name.full.nitori": "河城にとり", // [ORIG]
  "hero.name.full.meiling": "紅美鈴", // [ORIG]
  "hero.name.short.reimu": "霊夢", // [ORIG]
  "hero.name.short.marisa": "魔理沙", // [ORIG]
  "hero.name.short.sanae": "早苗", // [ORIG]
  "hero.name.short.sakuya": "咲夜", // [ORIG]
  "hero.name.short.yukari": "紫", // [ORIG]
  "hero.name.short.ran": "藍", // [ORIG]
  "hero.name.short.alice": "アリス", // [ORIG]
  "hero.name.short.kasen": "華扇", // [ORIG]
  "hero.name.short.keine": "慧音", // [ORIG]
  "hero.name.short.mokou": "妹紅", // [ORIG]
  "hero.name.short.nitori": "にとり", // [ORIG]
  "hero.name.short.meiling": "美鈴", // [ORIG]

  // game_hero_traits
  "hero.traits.sociability": "人付き合い", // [ORIG]
  "hero.traits.sociability.aloof": "あんまり…", // [ORIG]
  "hero.traits.sociability.aloof.desc": "好感度が上がりにくい", // [ORIG]
  "hero.traits.sociability.reserved": "控えめ", // [ORIG]
  "hero.traits.sociability.reserved.desc": "控えめで慎重な性格", // [TEMP]
  "hero.traits.sociability.sociable": "社交的", // [ORIG]
  "hero.traits.sociability.sociable.desc": "みんなとの会話や交流が好き", // [TEMP]
  "hero.traits.chastity": "貞操観念", // [ORIG]
  "hero.traits.chastity.lover_only": "恋人だけ", // [ORIG]
  "hero.traits.chastity.lover_only.desc": "正式な恋人としか関係を持たない", // [TEMP]
  "hero.traits.chastity.cautious": "慎重", // [ORIG]
  "hero.traits.chastity.cautious.desc": "性行為に対して慎重", // [TEMP]
  "hero.traits.chastity.moody": "気分次第", // [ORIG]
  "hero.traits.chastity.moody.desc": "その場の機嫌や雰囲気次第で応じる", // [TEMP]
  "hero.traits.chastity.loose": "誰とでも", // [ORIG]
  "hero.traits.chastity.loose.desc": "性欲が高ければ誰とでも寝る", // [ORIG]
  "hero.traits.sociability.outgoing": "コミュ強", // [ORIG]
  "hero.traits.sociability.outgoing.desc": "好感度が上がりやすい", // [ORIG]
  "hero.traits.fickleness": "惚れっぽさ", // [ORIG]
  "hero.traits.fickleness.devoted": "一途", // [ORIG]
  "hero.traits.fickleness.devoted.desc": "一途で、恋人がいると他人の告白を受けない", // [TEMP]
  "hero.traits.fickleness.careful": "慎重", // [ORIG]
  "hero.traits.fickleness.careful.desc": "恋愛相手を慎重に選ぶ", // [TEMP]
  "hero.traits.fickleness.easy": "惚れっぽい", // [ORIG]
  "hero.traits.fickleness.easy.desc": "他人に惹かれて心が揺れやすい", // [TEMP]
  "hero.traits.fickleness.fickle": "移り気", // [ORIG]
  "hero.traits.fickleness.fickle.desc": "他人に惹かれて心変わりしやすい", // [TEMP]
  "hero.traits.jealousy": "嫉妬深さ", // [ORIG]
  "hero.traits.jealousy.indifferent": "無頓着", // [ORIG]
  "hero.traits.jealousy.indifferent.desc": "浮気や二股を気にしない", // [ORIG]
  "hero.traits.jealousy.easygoing": "おおらか", // [ORIG]
  "hero.traits.jealousy.easygoing.desc": "おおらかで嫉妬しにくい", // [TEMP]
  "hero.traits.jealousy.jealous": "嫉妬深い", // [ORIG]
  "hero.traits.jealousy.jealous.desc": "浮気を知ると大きく機嫌を損ねる", // [TEMP]
  "hero.traits.jealousy.possessive": "束縛", // [ORIG]
  "hero.traits.jealousy.possessive.desc": "独占欲が非常に強い", // [TEMP]
  "hero.traits.initiative": "積極性", // [ORIG]
  "hero.traits.initiative.passive": "受け身", // [ORIG]
  "hero.traits.initiative.passive.desc": "相手からの誘いを待つ", // [TEMP]
  "hero.traits.initiative.modest": "控えめ", // [ORIG]
  "hero.traits.initiative.modest.desc": "たまに自分から近づく", // [TEMP]
  "hero.traits.initiative.active": "積極的", // [ORIG]
  "hero.traits.initiative.active.desc": "自分から誘ったり夜這いをかけたりする", // [TEMP]
  "hero.traits.sensitivity": "感じやすさ", // [ORIG]
  "hero.traits.sensitivity.dull": "鈍い", // [ORIG]
  "hero.traits.sensitivity.dull.desc": "快感と開発度が伸びにくい", // [ORIG]
  "hero.traits.sensitivity.slightly_dull": "やや鈍い", // [ORIG]
  "hero.traits.sensitivity.slightly_dull.desc": "快感が溜まりにくい", // [TEMP]
  "hero.traits.sensitivity.sensitive": "敏感", // [ORIG]
  "hero.traits.sensitivity.sensitive.desc": "体が敏感で快感・絶頂しやすい", // [TEMP]
  "hero.traits.sensitivity.very_sensitive": "超敏感", // [ORIG]
  "hero.traits.sensitivity.very_sensitive.desc": "快感と開発度がとても伸びやすい", // [ORIG]
  "hero.traits.loneliness": "寂しがり", // [ORIG]
  "hero.traits.loneliness.fine": "平気", // [ORIG]
  "hero.traits.loneliness.fine.desc": "一人でも寂しさが溜まらない", // [TEMP]
  "hero.traits.loneliness.sometimes": "たまに", // [ORIG]
  "hero.traits.loneliness.sometimes.desc": "たまに寂しさを感じる", // [TEMP]
  "hero.traits.loneliness.lonely": "寂しがり", // [ORIG]
  "hero.traits.loneliness.lonely.desc": "寂しさを感じやすく、構ってほしがる", // [TEMP]
  "hero.traits.loneliness.needy": "構ってちゃん", // [ORIG]
  "hero.traits.loneliness.needy.desc": "非常に寂しがりで、放置すると他人へ慰めを求める", // [TEMP]
  "hero.traits.libido": "性欲の強さ", // [ORIG]
  "hero.traits.libido.low": "低い", // [TEMP]
  "hero.traits.libido.low.desc": "性欲の上昇が遅い", // [TEMP]
  "hero.traits.libido.modest": "控えめ", // [ORIG]
  "hero.traits.libido.modest.desc": "標準的な性欲の上昇速度", // [TEMP]
  "hero.traits.libido.high": "旺盛", // [ORIG]
  "hero.traits.libido.high.desc": "性欲が強く、欲求が溜まりやすい", // [TEMP]
  "hero.traits.libido.insatiable": "絶倫", // [ORIG]
  "hero.traits.libido.insatiable.desc": "何度でも求める", // [ORIG]
  "hero.traits.shyness": "羞恥心", // [ORIG]
  "hero.traits.shyness.shy": "恥ずかしがり", // [ORIG]
  "hero.traits.shyness.shy.desc": "恥ずかしがり屋で見られるのを嫌う", // [TEMP]
  "hero.traits.shyness.normal": "普通", // [ORIG]
  "hero.traits.shyness.normal.desc": "標準的な羞恥心", // [TEMP]
  "hero.traits.shyness.bold": "大胆", // [ORIG]
  "hero.traits.shyness.bold.desc": "大胆で見られたり露出したりするのに抵抗が少ない", // [TEMP]

  // game_hero_fields
  "hero.field.clothing.normal": "通常服", // [TEMP]
  "hero.field.clothing.underwear": "下着", // [TEMP]
  "hero.field.clothing.nude": "全裸", // [TEMP]
  "hero.field.fav_known": "把握済みの好みプレゼント",
  "hero.field.fav_known.tip": "会話で聞き出した好みのプレゼント記録",
  "hero.field.clothing": "服装状態",
  "hero.field.drunk_asleep": "泥酔して就寝",
  "hero.field.solo_checked": "単独判定",
  "hero.field.solo_checked.tip": "solo_checked：行動後に true へ変化。現時間帯の単独イベント判定済みフラグと推測",
  "hero.field.met_today": "本日面会済み",
  "hero.field.company_today": "本日同伴あり",
  "hero.field.resident_since": "入居開始日",
  "hero.field.resident_since.tip": "-1 は未入居",
  "hero.field.home_room": "帰宅先の上書き", // [UI]
  "hero.field.home_room.tip": "Save v52 追加：夜間に戻る部屋の個別上書き（空欄なら通常の自宅・入居先を使用）。", // [UI]
  "hero.field.hypno_depth": "催眠深度",
  "hero.field.lodge_with": "同棲中の男キャラ",
  "hero.field.lodge_with.tip": "男キャラの部屋へ移り住んだ際に紐づくID（own_roomsとは別管理）",
  "hero.field.body_lean": "体の傾倒先",
  "hero.field.body_lean.tip": "体が馴染み傾倒している相手（NTR／専用エンド判定に関連）",
  "hero.tc.orgasms": "累計絶頂回数",
  "hero.tc.creampies": "累計中出し回数",
  "hero.tc.creampies.tip": "実測で5回達成すると後天素質「中出し好き」が解放されます",
  "hero.tc.cheats": "累計浮気回数",
  "hero.tc.paid_sex": "金銭取引回数",
  "hero.tc.reports_man": "事後報告回数",
  "hero.tc.tip": "後天素質の解放条件に使われる累計カウンター",
  "hero.field.mark": "キスマーク／痕跡",
  "hero.field.mark.tip": "行為の痕跡を残した相手と日付。消去すると目撃状態もリセットされます",
  "hero.field.mark_seen": "痕跡を目撃済み",
  "hero.field.report_due": "事後報告の予約",
  "hero.field.report_due.tip": "翌日以降に昨夜の出来事を報告しに来る予約イベント",
  "hero.field.fertility": "妊娠のしやすさ", // [ORIG]
  "hero.field.fertility.tip": "妊娠確率に影響します",
  "hero.field.fertility.off": "オフ", // [ORIG]
  "hero.field.fertility.off.desc": "妊娠しない",
  "hero.field.fertility.low": "しにくい", // [ORIG]
  "hero.field.fertility.low.desc": "妊娠確率が低め",
  "hero.field.fertility.normal": "普通", // [ORIG]
  "hero.field.fertility.normal.desc": "標準的な妊娠確率",
  "hero.field.fertility.high": "しやすい", // [ORIG]
  "hero.field.fertility.high.desc": "妊娠確率が高め",
  "hero.field.fertility.certain": "確実", // [ORIG]
  "hero.field.fertility.certain.desc": "危険日の生中出しで確実に妊娠する",
  "hero.tc.body_paid": "体での生活費支払回数",
  "hero.tc.public_orgasms": "露出・野外絶頂回数",
  "hero.tc.forced": "強要された回数",
  "hero.field.talent_ask": "素質再判定クールダウン",
  "hero.field.talent_ask.tip": "後天素質を外した後に再度判定されるまでの累計回数しきい値（例：淫乱を外すと絶頂回数 +20 で再判定）。削除でクールダウン解除",
  "hero.field.leave_grace": "退去猶予の期限日",
  "hero.field.leave_grace.tip": "屋敷を出ていく猶予期間の終了日（-1 は未発生）",
  "hero.field.leaving": "退去予定状態",
  "hero.field.leaving.tip": "出ていきそうな子の残り日数や理由を保持する項目（消去で解除）",
  "hero.field.ask_off": "再確認オフ (ask_off)",
  "hero.field.ask_off.tip": "「淫乱／服従」への変化を断り、以後確認しなくなった項目一覧（削除すると再度確認が出ます）",

  // game_hero_talents
  "hero.talent.innate.money_weak": "お金に弱い", // [ORIG]
  "hero.talent.innate.money_weak.desc": "お金を見せられると断りにくい", // [ORIG]
  "hero.talent.innate.drinker": "酒好き", // [ORIG]
  "hero.talent.innate.drinker.desc": "夜の居間でよく飲む", // [ORIG]
  "hero.talent.innate.strong_drinker": "酒に強い", // [ORIG]
  "hero.talent.innate.strong_drinker.desc": "なかなか酔わない", // [ORIG]
  "hero.talent.innate.flirty": "ノリが軽い", // [ORIG]
  "hero.talent.innate.flirty.desc": "軽い誘いに乗りやすい", // [ORIG]
  "hero.talent.innate.night_owl": "夜更かし", // [ORIG]
  "hero.talent.innate.night_owl.desc": "深夜によく出歩く", // [ORIG]
  "hero.talent.innate.danger_heat": "危険日に昂る", // [ORIG]
  "hero.talent.innate.danger_heat.desc": "危険日は性欲が溜まりやすい", // [ORIG]
  "hero.talent.innate.guiltless": "罪悪感が薄い", // [ORIG]
  "hero.talent.innate.guiltless.desc": "浮気がばれても気にしない。\n自分の浮気にも後ろめたさが無い。\n下宿人と寝た次の日、自分から話しに来ることがある", // [ORIG]
  "hero.talent.innate.temperamental": "気分屋", // [ORIG]
  "hero.talent.innate.temperamental.desc": "機嫌が大きく動き、なかなか戻らない", // [ORIG]
  "hero.talent.innate.dependent": "依存", // [ORIG]
  "hero.talent.innate.dependent.desc": "恋人になると心変わりしにくいが、放っておくと寂しさがとても溜まる", // [ORIG]
  "hero.talent.innate.crybaby": "泣き虫", // [ORIG]
  "hero.talent.innate.crybaby.desc": "二股がばれると泣いて詰め寄り、機嫌が数日戻らない", // [ORIG]
  "hero.talent.innate.shy_stranger": "人見知り", // [ORIG]
  "hero.talent.innate.shy_stranger.desc": "知らない相手には好感度が上がりにくい", // [ORIG]
  "hero.talent.innate.cool": "冷静", // [ORIG]
  "hero.talent.innate.cool.desc": "機嫌があまり動かず、すぐ元に戻る", // [ORIG]
  "hero.talent.innate.serious": "真面目", // [ORIG]
  "hero.talent.innate.serious.desc": "昼は持ち場を離れず、昼の誘いを断る", // [ORIG]
  "hero.talent.innate.pushover": "押しに弱い", // [ORIG]
  "hero.talent.innate.pushover.desc": "強く押されると断りきれない", // [ORIG]
  "hero.talent.innate.wants_led": "責められたい", // [ORIG]
  "hero.talent.innate.wants_led.desc": "相手に主導される行為でよく感じる(無理強いは含まない)", // [ORIG]
  "hero.talent.innate.drifter": "根無し草", // [ORIG]
  "hero.talent.innate.drifter.desc": "住む誘いを受けやすいが、出ていく兆しも早い", // [ORIG]
  "hero.talent.innate.leads": "責めたがり", // [ORIG]
  "hero.talent.innate.leads.desc": "自分が主導する行為(女の子なら騎乗位·フェラ·パイズリ、男なら正常位·愛撫·寸止め)で、自分も相手もよく感じる", // [ORIG]
  "hero.talent.innate.serves": "主に仕える", // [ORIG]
  "hero.talent.innate.serves.desc": "主が屋敷に住むまで、屋敷に住む誘いを受けない", // [ORIG]
  "hero.talent.innate.solo_prone": "自慰しやすい", // [ORIG]
  "hero.talent.innate.solo_prone.desc": "一人の時に自分で慰めやすい", // [ORIG]
  "hero.talent.acq.sensitive_mouth": "口が敏感", // [ORIG]
  "hero.talent.acq.sensitive_mouth.desc": "キスと口でする時の快感が大きい", // [ORIG]
  "hero.talent.acq.sensitive_breast": "胸が敏感", // [ORIG]
  "hero.talent.acq.sensitive_breast.desc": "胸を責められると快感が大きい", // [ORIG]
  "hero.talent.acq.sensitive_pussy": "秘部が敏感", // [ORIG]
  "hero.talent.acq.sensitive_pussy.desc": "指·舐める·挿入の快感が大きい", // [ORIG]
  "hero.talent.acq.lewd": "淫乱", // [ORIG]
  "hero.talent.acq.lewd.desc": "性欲が一段強く、貞操観念が一段緩い。\n恋人でない相手にも自分から誘いやすく、無理やり押し倒されてもそのまま受け入れる。\n下宿人と寝た次の日、自分から話しに来ることがある", // [ORIG]
  "hero.talent.acq.creampie_lover": "中出し好き", // [ORIG]
  "hero.talent.acq.creampie_lover.desc": "中に出されるのを覚えてしまった。\n台詞が変わる", // [ORIG]
  "hero.talent.acq.cheater": "浮気癖", // [ORIG]
  "hero.talent.acq.cheater.desc": "恋人がいるのに何度も別の相手と寝た。\n恋人がいても誘いに乗りやすい", // [ORIG]
  "hero.talent.acq.motherly": "母性", // [ORIG]
  "hero.talent.acq.motherly.desc": "面倒を見て包みたくなる気持ちが強い。\n子を産んでも付く。\n台詞が変わる", // [ORIG]
  "hero.talent.acq.tells_all": "話したがり", // [ORIG]
  "hero.talent.acq.tells_all.desc": "下宿人とのことを何度も話すうちに、話したくなった。\n下宿人と寝た次の日、自分から話しに来る", // [ORIG]
  "hero.talent.acq.exhibitionist": "露出癖", // [ORIG]
  "hero.talent.acq.exhibitionist.desc": "人目のある所で達するうちに、見られたくなった。\n羞恥心が「見られたい」になる。\n下宿人と寝た次の日、自分から話しに来ることがある", // [ORIG]
  "hero.talent.acq.milk": "母乳", // [ORIG]
  "hero.talent.acq.milk.desc": "お腹が大きくなってから、子を産んで少しの間だけ母乳が出る。\n台詞が変わる", // [ORIG]
  "hero.talent.acq.seducer": "色仕掛け", // [ORIG]
  "hero.talent.acq.seducer.desc": "生活費を何度も体で払ううちに、体で払うのが癖になった。\nお金があっても、朝に体で払っていいか聞いてくる", // [ORIG]
  "hero.talent.acq.sells_body": "お金で寝る", // [ORIG]
  "hero.talent.acq.sells_body.desc": "お金と引き換えに何度も寝た。 お金を見せられると、もう断れない", // [ORIG]
  "hero.talent.acq.distrust": "男性不信", // [ORIG]
  "hero.talent.acq.distrust.desc": "無理強いを何度も受けて、男を信じられなくなった。\n好感度が上がりにくい", // [ORIG]

  // game_man_axes
  "man.axes.roughness": "責め方", // [ORIG]
  "man.axes.roughness.tip": "前戯の長さやピストンの激しさ", // [UI]
  "man.axes.roughness.gentle": "優しい", // [ORIG]
  "man.axes.roughness.gentle.desc": "前戯が長く、ゆっくり動く", // [ORIG]
  "man.axes.roughness.normal": "普通", // [ORIG]
  "man.axes.roughness.normal.desc": "ほどほどに焦らし、ほどほどに激しい", // [ORIG]
  "man.axes.roughness.rough": "激しい", // [ORIG]
  "man.axes.roughness.rough.desc": "前戯は短く速く突き、気を失っても続ける", // [ORIG]
  "man.axes.taste_trait.quiet": "おとなしい子", // [ORIG]
  "man.axes.taste_trait.quiet.desc": "人付き合いの控えめな子を好む", // [ORIG]
  "man.axes.taste_trait.shy": "恥ずかしがりの子", // [ORIG]
  "man.axes.taste_trait.shy.desc": "羞恥心の強い子を好む", // [ORIG]
  "man.axes.taste_trait.bold": "気の強い子", // [ORIG]
  "man.axes.taste_trait.bold.desc": "積極的な子を好む", // [ORIG]
  "man.axes.taste_scene.lonely": "寂しがりの子", // [ORIG]
  "man.axes.taste_scene.lonely.desc": "寂しさの溜まった子を好む", // [ORIG]
  "man.axes.taste_scene.taken": "恋人のいる子", // [ORIG]
  "man.axes.taste_scene.taken.desc": "恋人のいる子を好む。あなたの恋人なら貸せと迫ることも", // [ORIG]
  "man.axes.approach.court": "まじめに口説く", // [ORIG]
  "man.axes.approach.court.desc": "好感度を上げて恋人にする。デートに誘い、贈り物をする", // [ORIG]
  "man.axes.approach.body": "体から入る", // [ORIG]
  "man.axes.approach.body.desc": "仲より先に誘ってセフレにする。酒を勧め、お金で買う。堅い子にはゆっくり近づく", // [ORIG]
  "man.axes.keep.devoted": "一途", // [ORIG]
  "man.axes.keep.devoted.desc": "落とした1人だけを構い、ほかは口説かない。妊娠·駆け落ちまで進む", // [ORIG]
  "man.axes.keep.harem": "ハーレム", // [ORIG]
  "man.axes.keep.harem.desc": "落とした子を手放さず次も落とす。浮気がばれても「どっちも大事」", // [ORIG]
  "man.axes.stance.normal": "ふつう", // [ORIG]
  "man.axes.stance.normal.desc": "あなたの前でも後ろでもふつうに手を出す", // [ORIG]
  "man.axes.taste_trait": "性格の好み", // [ORIG]
  "man.axes.taste_trait.tip": "下宿人が狙いやすい女の子の性格傾向", // [UI]
  "man.axes.taste_scene": "状況の好み", // [ORIG]
  "man.axes.taste_scene.tip": "下宿人が狙いやすい女の子の状況", // [UI]
  "man.axes.approach": "落とし方", // [ORIG]
  "man.axes.approach.tip": "下宿人のアプローチ方針（まじめに口説く／体から入る）", // [UI]
  "man.axes.keep": "抱え方", // [ORIG]
  "man.axes.keep.tip": "落とした後の関係維持方針（一途／ハーレム）", // [UI]
  "man.axes.stance": "あなたへの態度", // [ORIG]
  "man.axes.stance.tip": "下宿人の行動スタンス軸（現時点で normal のみ確認。新値は自動補完）", // [UI]
  "man.axes.taste_scene.single": "恋人のいない子", // [ORIG]
  "man.axes.taste_scene.single.desc": "恋人のいない子を好み、恋人がいると知ると控える", // [ORIG]

  // game_man_fields
  "man.field.hands_off_id": "手を引かせる対象",
  "man.field.hands_off_days": "手を引かせる残り日数",
  "man.field.steer_id": "狙わせる対象",
  "man.field.steer_days": "狙わせる残り日数",
  "man.field.today": "本日の注目ヒロイン",
  "man.field.idle_slots": "待機スロット数",
  "man.field.since_day": "入居開始日",
  "man.field.numbed_day": "麻痺日数",
  "man.field.numbed_day.tip": "-1 はなし",
  "man.field.gone": "屋敷から退去済み",
  "man.field.gone.tip": "読み取り専用：ゲーム内の退去処理で管理されるため、上限や部屋整合性維持のため手動変更は無効です",
  "man.field.pattern": "タイプ",
  "man.field.pattern.tip": "初期の性格テンプレートと行動傾向を決定します",
  "man.field.power": "強さ",
  "man.field.size": "サイズ",
  "man.field.size.tip": "サイズ評価と開発時の負担に影響します",
  "man.field.cum_speed": "射精の早さ",
  "man.field.cum_speed.tip": "行為の持続時間の長さを決定します",
  "man.field.initiative": "積極性",
  "man.field.pattern.naive": "純朴な男", // [ORIG]
  "man.field.pattern.naive.desc": "実直な性格で、序盤の積極性は低め",
  "man.field.pattern.chara": "チャラ男", // [ORIG]
  "man.field.pattern.chara.desc": "軽くて外向的、ナンパや会話が得意",
  "man.field.pattern.pushy": "強引な男", // [ORIG]
  "man.field.pattern.pushy.desc": "強引な性格で、押し強く迫りやすい",
  "man.field.pattern.femboy": "男の娘", // [ORIG]
  "man.field.pattern.femboy.desc": "中性的な外見の男の娘",
  "man.field.power.weak": "弱", // [ORIG]
  "man.field.power.weak.desc": "説得も強要も苦手で、腕力は主人公より弱い",
  "man.field.power.mid": "中", // [ORIG]
  "man.field.power.mid.desc": "説得力・腕力ともに主人公と同等",
  "man.field.power.strong": "強", // [ORIG]
  "man.field.power.strong.desc": "説得が得意で主人公の恋人にも早く手を出す",
  "man.field.power.strongest": "最強", // [ORIG]
  "man.field.power.strongest.desc": "主人公の目の前でも平気で口説き、初日から恋人を狙う",
  "man.field.size.tiny": "極小", // [ORIG]
  "man.field.size.tiny.desc": "極小サイズ：挿入しやすく痛みが出にくい",
  "man.field.size.small": "小さめ", // [ORIG]
  "man.field.size.small.desc": "小さめサイズ：負担が少なめ",
  "man.field.size.large": "大きい", // [ORIG]
  "man.field.size.large.desc": "大きめサイズ：快感と負担がともに高い",
  "man.field.size.huge": "特大", // [ORIG]
  "man.field.size.huge.desc": "特大サイズ：初体験は痛みやすいが、開発後の快感が非常に高い",
  "man.field.cum_speed.early": "早漏", // [ORIG]
  "man.field.cum_speed.early.desc": "行為がすぐ終わる",
  "man.field.cum_speed.normal": "普通", // [ORIG]
  "man.field.cum_speed.normal.desc": "標準的な持続力",
  "man.field.cum_speed.late": "遅漏", // [ORIG]
  "man.field.cum_speed.late.desc": "長く続き、相手が何度も絶頂しやすい",
  "man.field.target.empty": "目標なし",
  "man.field.won": "攻略済み (won)",
  "man.field.won.tip": "下宿人が攻略・落とした女の子の記録",
  "man.field.tossed": "諦め・対象外 (tossed)",
  "man.field.tossed.tip": "下宿人が見切りをつけた女の子のリスト",
  "man.field.power.tip": "下宿人の強さ区分（手動切替では 4 能力を自動上書きしません。再抽選時の能力基準になります）", // [UI]
  "man.field.left_manor": "長屋転居歴",
  "man.field.target": "攻略対象",

  // game_man_talents
  "man.talent.night_raid": "夜這い", // [TEMP]
  "man.talent.night_raid.desc": "深夜に一人で眠るヒロインの部屋へ忍び込む",
  "man.talent.ply_drink": "酒を飲ませる", // [TEMP]
  "man.talent.ply_drink.desc": "夜に居間で酒を飲ませて酔わせ、自室へ連れ込む",
  "man.talent.blackmail": "脅迫", // [TEMP]
  "man.talent.blackmail.desc": "握った弱みを使ってヒロインを脅す",
  "man.talent.ntr_hobby": "寝取り趣味", // [ORIG]
  "man.talent.ntr_hobby.desc": "主人公の恋人を貸してほしいと頼んでくる",
  "man.talent.leads": "責めたがり", // [ORIG]
  "man.talent.leads.desc": "自分が主導すると双方の快感が高まる",
  "man.talent.wants_led": "責められたい", // [ORIG]
  "man.talent.wants_led.desc": "女性主導だと快感が高まる",
  "man.talent.grow_charm": "人たらし", // [ORIG]
  "man.talent.grow_charm.desc": "魅力の成長速度が大きく上昇する",
  "man.talent.grow_stealth": "忍び足", // [ORIG]
  "man.talent.grow_stealth.desc": "隠密の成長速度が大きく上昇する",
  "man.talent.grow_vitality": "元気いっぱい", // [ORIG]
  "man.talent.grow_vitality.desc": "鍛錬時に体力上限が上がりやすい",
  "man.talent.grow_skill": "器用", // [ORIG]
  "man.talent.grow_skill.desc": "性技の成長速度が大きく上昇する",
  "man.talent.potent": "精が強い", // [ORIG]
  "man.talent.potent.desc": "射精量が多く、妊娠させやすい",

  // game_relations
  "rel.relation": "関係",
  "rel.flags": "関係フラグ",
  "rel.flags_tip": "クリックで関係フラグを展開／折りたたむ",
  "rel.f2pc_aff": "{name} ➔ 主人公 好感",
  "rel.f2pc_mood": "{name} ➔ 主人公 機嫌",
  "rel.f2m_aff": "{name} ➔ 彼 好感",
  "rel.f2m_mood": "{name} ➔ 彼 機嫌",
  "rel.m2f_aff": "彼 ➔ {name} 好感",
  "rel.loneliness": "寂しさ", // [ORIG]
  "rel.dev": "開発度",
  "rel.avoid_until": "怯え/回避期限",
  "rel.lend_level": "貸し出し許可",
  "side.field.date_count": "デート回数",
  "side.field.together_count": "一緒に過ごした回数",
  "side.field.jealous_days": "嫉妬日数",
  "side.field.atone_days": "謝罪・償い日数",
  "side.field.low_mood_days": "機嫌低下日数",
  "side.field.mood_block_days": "機嫌固定日数",
  "side.field.assaults": "記憶している強要回数",
  "side.field.coercions": "記憶している脅迫回数",
  "side.field.negative_clear.tip": "0 にするとネガティブな記憶を消去しやすくなります",
  "side.field.was_lover": "恋愛経験", // [UI]
  "side.field.was_lover.tip": "一度恋人になると永続的にONになります（交際中・破局後ともに保持）。男キャラとの自然交際では自動ONになりません", // [UI]
  "side.field.met": "面識あり (met)", // [UI]
  "side.field.met.tip": "Save v52 追加：この相手とすでに面識があるか（初対面判定に影響）。", // [UI]
  "side.field.surpass_count": "恋人超え回数",
  "side.field.surpass_count.tip": "恋人の最高満足度を上回った累計回数",
  "side.field.faint_count": "累計気絶回数",
  "side.field.waver_to": "心変わり先の相手",
  "side.field.waver_to.tip": "関係が「心変わり (wavering)」の際に惹かれている対象",
  "side.field.how": "恋人成立の経緯",
  "side.field.how.tip": "主な値：straight（通常告白）、stole（略奪）",
  "side.field.ex_reason": "破局理由",
  "side.field.ex_reason.tip": "主な値：cheated（浮気による破局）、dumped（振られた）。空にすると記録を消去可能",
  "side.field.accepted": "公認／黙認済みヒロイン",
  "side.field.accepted.tip": "相手との同時交際を黙認した他ヒロイン一覧（ON時に accept_how: smooth を同期）",
  "side.field.lend_level.all": "すべて許可", // [TEMP]
  "side.field.lend_level.condom": "ゴム必須", // [TEMP]
  "side.field.lend_level.mouth": "口のみ", // [TEMP]
  "side.field.lend_level.none": "不許可", // [TEMP]
  "side.rel.stranger": "知り合い", // [ORIG]
  "side.rel.friend": "友人", // [ORIG]
  "side.rel.crush": "片思い", // [ORIG]
  "side.rel.lover": "恋人", // [ORIG]
  "side.rel.wavering": "心変わり", // [ORIG]
  "side.rel.quarrel": "喧嘩中", // [ORIG]
  "side.rel.ex": "元恋人", // [ORIG]
  "side.rel.hate": "苦手 / 嫌い", // [ORIG]
  "side.rel.coerced": "脅迫中", // [ORIG]
  "side.rel.submit": "服従", // [ORIG]
  "side.how.straight": "通常告白",
  "side.how.stole": "略奪",
  "side.how.back": "復縁",
  "side.ex_reason.cheated": "浮気による破局",
  "side.ex_reason.dumped": "振られた", // [ORIG]
  "side.ex_reason.mutual": "合意の破局",
  "side.ex_reason.persuaded": "説得による破局",
  "side.ex_reason.swayed": "心変わり",
  "side.ex_reason.neglect": "放置・すれ違い",
  "side.ex_reason.forced": "強要による破局",
  "side.ex_reason.hypno": "催眠による破局",
  "side.field.tiff_day": "直近の小揉め事日",
  "side.field.tiff_day.tip": "tiff_day：日常の小さな揉め事が発生した日（喧嘩中 quarrel とは別管理）",
  "side.field.hate_tier": "嫌悪段階",
  "side.field.hate_tier.tip": "hate_tier：重度の嫌悪段階（severe など）",
  "side.field.unaware_sex": "本人が覚えていない回数",
  "side.field.unaware_sex.tip": "睡眠・泥酔・忘れ薬などで本人が覚えていない回数（忘れ薬後も残ります）",
  "side.field.low_mood_days.tip": "機嫌が 40 未満の日に好感度が下がり、低機嫌日数が加算されます",
  "side.ex_reason.faded": "自然消滅", // [ORIG]
  "side.field.lend_level": "貸し出し許可",

  // game_flags
  "side.flag.is_public": "公認", // [ORIG]
  "side.flag.is_public.tip": "is_public：公認の恋人関係（全員が知っている）",
  "side.flag.was_lover": "恋愛経験", // [UI]
  "side.flag.was_lover.tip": "was_lover：この相手と恋人になった履歴（交際中・破局後ともに維持）", // [UI]
  "side.flag.disdain": "軽蔑",
  "side.flag.disdain.tip": "disdain：軽蔑・嫌悪フラグ",
  "side.flag.foul": "約束違反",
  "side.flag.foul.tip": "foul：約束違反（無断中出しや騙し行為など）",
  "side.flag.cheat_open": "浮気露見",
  "side.flag.cheat_open.tip": "cheat_open：浮気が双方の間で露見している",
  "side.flag.self_confessed": "自ら告白",
  "side.flag.self_confessed.tip": "self_confessed：ヒロインが自ら恋人へ浮気を告白した",
  "side.flag.last_dumped": "振られた直後",
  "side.flag.last_dumped.tip": "last_dumped：直近の破局で相手から振られた",
  "hero.flag.asleep": "就寝中",
  "hero.flag.asleep.tip": "asleep：現在熟睡中（夜這い可能）",
  "hero.flag.solo": "自慰中",
  "hero.flag.solo.tip": "solo：現在部屋で自慰をしている",
  "hero.flag.bathing_home": "入浴中",
  "hero.flag.bathing_home.tip": "bathing_home：現在屋敷のお風呂に入浴中",
  "hero.flag.sleepless": "不眠",
  "hero.flag.sleepless.tip": "sleepless：今夜は眠れずにいる",
  "hero.preg.known": "妊娠自覚済",
  "hero.preg.known.tip": "known：本人が妊娠を自覚している（7日目に自動ON）",
  "hero.preg.told": "妊娠報告済み",
  "hero.preg.told.tip": "told：妊娠の報告・相談イベントが完了したか（父親への認知確認、および父親不明時の「心当たりがない」会話を含む）",
  "hero.preg.forced": "強要による妊娠",
  "hero.preg.forced.tip": "forced：強要行為によって妊娠した",
  "hero.preg.man_accepts_child": "認知済",
  "hero.preg.man_accepts_child.tip": "man_accepts_child：男性側が子供の責任を引き受けた",
  "man.flag.natural_ntr": "自然NTR",
  "man.flag.natural_ntr.tip": "natural_ntr：主人公の恋人に自ら手を出す",
  "man.flag.gave_up": "諦め済",
  "man.flag.gave_up.tip": "gave_up：競争に敗れて身を引いた状態",
  "man.flag.sedated": "鎮静/昏睡中",
  "man.flag.sedated.tip": "sedated：しびれ薬等で鎮静・昏睡状態",
  "man.flag.trained": "本日鍛錬済",
  "man.flag.trained.tip": "trained：本日すでに鍛錬を行った",
  "man.flag.worked": "本日労働済",
  "man.flag.worked.tip": "worked：本日すでに仕事へ出かけた",
  "man.flag.apology_tried": "謝罪試行済",
  "man.flag.apology_tried.tip": "apology_tried：相手を怒らせた後に謝罪を試みた",
  "hero.preg.reveal": "対面時の報告待ち",
  "hero.preg.reveal.tip": "reveal：7日経過で特定の父親を認識した際にONになり、次回対面時に妊娠報告イベントが発生（父親不明時は自動でfalse）",
  "hero.preg.conceived_how": "受胎経緯",
  "hero.preg.conceived_how.tip": "conceived_how：無自覚受胎時の経緯（drunk／sleep 等）。通常受胎は空文字",
  "hero.preg.thought": "返答保留済み",
  "hero.preg.thought.tip": "thought：報告時に「少し考えさせて」を選ぶと true（次回は認知／とぼけるの二択になり、その後も true を維持）",
  "hero.preg.denied": "認知拒否・とぼけ",
  "hero.preg.denied.tip": "denied：報告時に「とぼける」を選ぶと true になり、専用の会話分岐が発生します",
  "hero.preg.puzzled": "困惑（父親不明）",
  "hero.preg.puzzled.tip": "puzzled：父親不明で7日以降に対面し「心当たりがない」会話（気遣う／知らないふり）を終えると true が追加",
  "hero.preg.alone": "一人で育てる", // [UI]
  "hero.preg.alone.tip": "alone：妊娠発覚時に主人公が否認し、一人で産み育てる状態", // [UI]

  // game_items
  "item.vigor": "回復薬", // [ORIG]
  "item.sedative": "しびれ薬", // [ORIG]
  "item.aphro": "媚薬", // [ORIG]
  "item.ovul": "排卵誘発剤", // [ORIG]
  "item.forget": "忘れ薬", // [ORIG]
  "item.stamina": "強精剤", // [ORIG]
  "item.sleep": "睡眠薬", // [ORIG]
  "item.camera": "カメラ", // [ORIG]
  "item.spy_camera": "盗撮カメラ", // [ORIG]
  "item.master_key": "万能鍵", // [ORIG]
  "item.letter_paper": "便箋", // [ORIG]
  "item.sake": "酒", // [ORIG]
  "item.ring": "指輪", // [ORIG]
  "item.holed_condom": "穴あきゴム", // [ORIG]
  "item.aphro_incense": "媚薬の香", // [ORIG]
  "item.sleep_incense": "眠りの香", // [ORIG]
  "item.yokan": "羊羹", // [ORIG]
  "item.tea": "上等な緑茶", // [ORIG]
  "item.mushroom": "珍しい茸", // [ORIG]
  "item.book": "古書", // [ORIG]
  "item.manju": "饅頭", // [ORIG]
  "item.ribbon": "絹のリボン", // [ORIG]
  "item.black_tea": "舶来の紅茶", // [ORIG]
  "item.flowers": "花束", // [ORIG]
  "item.fine_sake": "上等な酒", // [ORIG]
  "item.aburaage": "油揚げ", // [ORIG]
  "item.cloth": "人形用の布", // [ORIG]
  "item.peach": "桃", // [ORIG]
  "item.bamboo_shoot": "筍", // [ORIG]
  "item.cucumber": "胡瓜", // [ORIG]
  "item.gear": "機械の部品", // [ORIG]
  "item.fish_small": "小さな魚", // [ORIG]
  "item.fish": "魚", // [ORIG]
  "item.fish_big": "大きい魚", // [ORIG]

  // game_upgrades
  "upgrade.peephole": "覗き穴", // [ORIG]
  "upgrade.secret_passage": "隠し通路", // [ORIG]
  "upgrade.big_bed": "大きな寝台", // [ORIG]
  "upgrade.liquor_shelf": "居間の酒棚", // [ORIG]
  "upgrade.kitchen": "台所と食堂の改装", // [ORIG]
  "upgrade.futon": "布団の新調", // [ORIG]
  "upgrade.kotatsu": "居間の炬燵", // [ORIG]
  "upgrade.tatami": "畳と障子の張り替え", // [ORIG]
  "upgrade.garden": "庭と玄関の手入れ", // [ORIG]
  "upgrade.roof": "屋根と雨戸の修繕", // [ORIG]
  "upgrade.lamp": "河童の灯り", // [ORIG]
  "upgrade.pump": "井戸の手押しポンプ", // [ORIG]
  "upgrade.bath": "お風呂の改装", // [ORIG]
  "upgrade.grand_bath": "檜の大浴場", // [ORIG]
  "upgrade.gold_statue": "金のにとり像", // [ORIG]
  "upgrade.koi_pond": "庭の大池と鯉", // [ORIG]
  "upgrade.signboard": "屋敷の看板", // [ORIG]

  // game_map
  "map.zone.forest": "魔法の森", // [ORIG]
  "map.zone.mountain": "妖怪の山", // [ORIG]
  "map.zone.house": "屋敷", // [ORIG]
  "map.zone.scarlet": "紅魔館", // [ORIG]
  "map.zone.nagaya": "長屋", // [ORIG]
  "map.zone.shrine": "博麗神社", // [ORIG]
  "map.zone.village": "人里", // [ORIG]
  "map.zone.mayohiga": "マヨヒガ", // [ORIG]
  "map.room.forest_path": "森の小道", // [ORIG]
  "map.room.forest_mushroom": "茸の群生地", // [ORIG]
  "map.room.forest_marisa": "霧雨魔法店", // [ORIG]
  "map.room.forest_alice": "アリスの家", // [ORIG]
  "map.room.mayohiga_garden": "庭", // [ORIG]
  "map.room.mayohiga_engawa": "縁側", // [ORIG]
  "map.room.mayohiga_yukari": "紫の間", // [ORIG]
  "map.room.mayohiga_ran": "藍の間", // [ORIG]
  "map.room.mountain_trail": "山道", // [ORIG]
  "map.room.mountain_river": "川べり", // [ORIG]
  "map.room.mountain_moriya": "守矢神社の境内", // [ORIG]
  "map.room.mountain_sanae": "早苗の部屋", // [ORIG]
  "map.room.mountain_nitori": "にとりの家", // [ORIG]
  "map.room.living": "居間", // [ORIG]
  "map.room.shower": "お風呂", // [ORIG]
  "map.room.corridor": "廊下", // [ORIG]
  "map.room.room_pc": "自室", // [ORIG]
  "map.room.room_1": "空き部屋1", // [ORIG]
  "map.room.room_2": "空き部屋2", // [ORIG]
  "map.room.room_3": "空き部屋3", // [ORIG]
  "map.room.room_4": "空き部屋4", // [ORIG]
  "map.room.room_5": "空き部屋5", // [ORIG]
  "map.room.scarlet_library": "図書館", // [ORIG]
  "map.room.scarlet_hall": "大広間", // [ORIG]
  "map.room.scarlet_sakuya": "咲夜の部屋", // [ORIG]
  "map.room.scarlet_meiling": "美鈴の部屋", // [ORIG]
  "map.room.scarlet_gate": "門", // [ORIG]
  "map.room.scarlet_lake": "湖のほとり", // [ORIG]
  "map.room.nagaya_gate": "玄関", // [ORIG]
  "map.room.nagaya_living": "居間", // [ORIG]
  "map.room.nagaya_room_1": "一の間", // [ORIG]
  "map.room.nagaya_room_2": "二の間", // [ORIG]
  "map.room.nagaya_room_3": "三の間", // [ORIG]
  "map.room.nagaya_room_4": "四の間", // [ORIG]
  "map.room.nagaya_room_5": "五の間", // [ORIG]
  "map.room.shrine_grounds": "境内", // [ORIG]
  "map.room.shrine_hall": "拝殿", // [ORIG]
  "map.room.shrine_woods": "裏の林", // [ORIG]
  "map.room.shrine_reimu": "霊夢の部屋", // [ORIG]
  "map.room.shrine_kasen": "華扇の部屋", // [ORIG]
  "map.room.village_school": "寺子屋", // [ORIG]
  "map.room.village_market": "にとりの商店", // [ORIG]
  "map.room.village_backshop": "路地裏の店", // [ORIG]
  "map.room.village_street": "表通り", // [ORIG]
  "map.room.village_agency": "口入れ屋", // [ORIG]
  "map.room.village_bamboo": "竹林", // [ORIG]
  "map.room.village_inn": "連れ込み宿", // [ORIG]
  "map.room.village_keine": "慧音の家", // [ORIG]
  "map.room.village_mokou": "妹紅の庵", // [ORIG]
  "map.note.room_4": "ゲーム内の見取り図では「空き部屋5」（右側）と表示されますが、セーブ内部では room_4 として記録されます（既知の番号入れ替わり不具合）",
  "map.note.room_5": "ゲーム内の見取り図では「空き部屋4」（左側）と表示されますが、セーブ内部では room_5 として記録されます（既知の番号入れ替わり不具合）",
  "map.permanent_room.empty": "自室なし（外の自宅に住む）",
  "map.permanent_room.room_1": "屋敷：空き部屋 1", // [ORIG]
  "map.permanent_room.room_2": "屋敷：空き部屋 2", // [ORIG]
  "map.permanent_room.room_3": "屋敷：空き部屋 3", // [ORIG]
  "map.permanent_room.room_4": "屋敷：空き部屋 4", // [ORIG]
  "map.permanent_room.room_5": "屋敷：空き部屋 5", // [ORIG]
  "map.permanent_room.room_pc": "屋敷：自室", // [ORIG]
  "map.permanent_room.nagaya_room_1": "長屋：一の間", // [ORIG]
  "map.permanent_room.nagaya_room_2": "長屋：二の間", // [ORIG]
  "map.permanent_room.nagaya_room_3": "長屋：三の間", // [ORIG]
  "map.permanent_room.nagaya_room_4": "長屋：四の間", // [ORIG]
  "map.permanent_room.nagaya_room_5": "長屋：五の間", // [ORIG]
  "map.sight.prefix": "視線：", // [HOLD]
  "map.sight.sealed": "完全密室", // [HOLD]
  "map.sight.private": "密室", // [HOLD]
  "map.sight.private_sound": "密室(音漏れ)", // [HOLD]
  "map.sight.passers": "人通りあり", // [HOLD]
  "map.sight.public": "人目あり", // [HOLD]

  // game_events_rules
  "slot.early": "早朝", // [ORIG]
  "slot.morning": "朝", // [ORIG]
  "slot.noon": "昼", // [ORIG]
  "slot.evening": "夕方", // [ORIG]
  "slot.night": "夜", // [ORIG]
  "slot.late": "深夜", // [ORIG]
  "rule.difficulty.easy": "簡単", // [TEMP]
  "rule.difficulty.normal": "普通", // [ORIG]
  "rule.difficulty.hard": "難しい", // [TEMP]
  "event.date": "デート", // [ORIG]
  "event.date_plan": "デート予定", // [TEMP]
  "event.sex": "性交", // [TEMP]
  "event.paid": "金銭取引", // [TEMP]
  "event.entered": "入室", // [TEMP]
  "event.lover": "恋人成立", // [TEMP]
  "event.exhibit": "露出行為", // [TEMP]
  "event.leverage": "弱み/脅迫", // [TEMP]
  "event.report": "報告/相談", // [TEMP]
  "event.trace": "事後の痕跡", // [TEMP]
  "event.broke_up": "破局", // [TEMP]
  "event.sneak": "忍び込み/夜這い", // [TEMP]
  "event.pregnancy": "妊娠情報", // [TEMP]
  "event.pregnant_look": "妊娠腹の目撃", // [TEMP]
  "event.kissed": "キス目撃", // [TEMP]
  "event.solo": "自慰現場", // [TEMP]
  "event.seen": "目撃", // [TEMP]
  "event.unknown": "不明な相手", // [TEMP]
  "event.cheat": "浮気現場", // [TEMP]
  "event.weird": "怪しい行動", // [TEMP]
  "source.seen": "直接目撃", // [TEMP]
  "source.told": "本人から聞いた", // [TEMP]
  "source.heard": "噂で聞いた", // [TEMP]
  "source.public": "公然の事実", // [TEMP]
  "source.suspect": "痕跡から疑念", // [TEMP]
  "event.force": "無理強い", // [HOLD]
  "event.daily.sale": "商店大セール", // [HOLD]
  "event.daily.sale.desc": "にとりの商店の商品が割引される日。", // [HOLD]
  "event.daily.banquet": "宴会", // [HOLD]
  "event.daily.banquet.desc": "夜に大人数が集まる宴会が開かれる。", // [HOLD]
  "event.daily.heat": "火照る日", // [HOLD]
  "event.daily.heat.desc": "朝からわけもなく体が火照る。今日はみんなどこか落ち着かないようだ。", // [HOLD]

  // ui_common
  "common.unknown": "不明",
  "common.unclear": "不明",
  "common.none": "なし",
  "common.revert_to": "初期値に戻す：{val}",
  "common.revert_group": "このグループを初期状態に戻す",
  "common.param_prefix": "セーブキー：{param}",
  "btn.assets": "🎒 所持品・屋敷",
  "btn.map": "🗺️ マップ",
  "btn.dates": "📅 デート ({n})",
  "btn.intel": "🕵️ 把握情報 ({n})",
  "btn.advanced": "🧪 詳細項目", // [UI]
  "btn.hero_design": "🎛️ 性格設定",
  "btn.man_design": "🎛️ 性格設定", // [HOLD]
  "badge.preg": "🤰 妊娠 {days} 日 ({father})",
  "badge.danger_today": "🔥 危険日",
  "badge.danger_rem": "あと {days} 日",
  "common.none_unknown": "なし / 不明",
  "common.pc_default": "主人公",
  "common.raw_val": "{val} [元の値]",
  "common.close": "✕ 閉じる",
  "common.modal_title_default": "ウィンドウ",
  "common.yes": "はい",
  "common.no": "いいえ",
  "btn.titles": "🏅 称号・心得 ({spent}/{total})", // [UI]
  "btn.titles_tip": "使用 {spent} / 合計 {total} 点（残り {rem} 点）", // [UI]

  // ui_shell
  "app.page_title": "ふしだら幻想郷生活 — セーブエディタ", // [UI]
  "app.brand_title": "ふしだら幻想郷生活 体験版 — セーブエディタ", // [UI]
  "app.brand_sub": "非公式ツール・体験版 ver 0.5 / 0.51 専用", // [UI]
  "app.brand_sub_tip": "項目名にカーソルを合わせるとセーブデータの英語キー名を確認できます",
  "app.load_save": "📂 セーブ読込 (save_*.json)",
  "app.export_save": "💾 セーブ出力",
  "app.export_filename_tip": "出力ファイル名を直接変更できます",
  "app.revert_all": "↺ すべて元に戻す",
  "app.meta_empty": "ファイル未読込（クリックまたは JSON をドラッグ＆ドロップ）",
  "nav.overview": "📊 状態・関係一覧",
  "nav.dynamic": "👤 キャラ個別編集",
  "nav.compare": "🎛️ キャラ設定・募集管理",
  "nav.audit": "📜 経歴・弱み・ログ監査",
  "nav.world": "🗺️ マップ配置・システム設定",
  "nav.collection": "🔮 記憶の宝珠・写真庫",
  "sub.rel_matrix": "💞 男女関係一覧マトリクス",
  "sub.status_board": "📋 キャラ動的状態一覧",
  "sub.same_sex_overview": "👭 同性・敵対一覧",
  "sub.rel_graph": "🕸️ 関係図 (SVG)",
  "sub.stats_charts": "🏆 戦況ランク・推移",
  "sub.men_matrix": "🧑 下宿人性格デザイン表", // [HOLD]
  "sub.hero_matrix": "🎀 ヒロイン性格デザイン表",
  "sub.recruits": "🏢 口入れ屋", // [UI]
  "sub.macros": "🧪 シナリオ [実験]",
  "sub.sex_detail": "📊 性交履歴明細",
  "sub.intel_lib": "🕵️ 弱み・噂ライブラリ",
  "sub.drug_log": "💊 薬・お香の使用履歴 ({n})",
  "sub.timeline": "📜 関係変化の年表",
  "sub.dialogue": "📖 既読セリフ図鑑",
  "sub.visual_map": "🗺️ 全体マップ・居住割り当て",
  "sub.sys_rules": "⚙️ システム規則・危険日調整・借金",
  "sub.orbs_mgr": "🔮 記憶の宝珠庫 ({n})",
  "sub.photos_mgr": "📷 写真・盗撮アルバム ({n})",
  "sub.gone_men": "🚪 退去済み男キャラ ({n})",
  "msg.json_parse_err": "JSON の解析に失敗しました。ファイル形式を確認してください：\n{err}",
  "msg.confirm_revert_all": "すべての変更を破棄し、読み込み時の初期状態に戻しますか？",
  "msg.confirm_lang_reload": "言語を切り替えるためページを再読み込みします。\n未出力の編集内容は失われますがよろしいですか？",
  "nav.help": "📖 説明",
  "sub.save_diff": "🔍 セーブ差分比較",
  "ver.high_warn_html": "⚠️ <strong>高バージョンセーブ通知</strong>：読み込んだセーブは <code>Save v{ver}</code> で、本ツールの検証済み上限（体験版 ver 0.5 / 0.51 / Save v{maxVer}）より新しい形式です。編集前に必ずバックアップをお取りください。", // [UI]
  "ui.prefs.btn_tip": "文字サイズ・表示密度・補助文字の明るさを調整（自動保存）",
  "ui.prefs.title": "⚙️ 表示・読みやすさ設定",
  "ui.prefs.reset": "↺ 既定に戻す",
  "ui.prefs.scale_lbl": "文字サイズ",
  "ui.prefs.scale.sm": "小",
  "ui.prefs.scale.md": "中",
  "ui.prefs.scale.lg": "大",
  "ui.prefs.scale.xl": "特大",
  "ui.prefs.density_lbl": "レイアウト密度",
  "ui.prefs.density.compact": "狭い",
  "ui.prefs.density.normal": "標準",
  "ui.prefs.density.cozy": "ゆったり",
  "ui.prefs.contrast_lbl": "薄い文字を明るくする（遠目向け）",
  "ui.prefs.hint": "列数を崩さず文字サイズと余白だけを独立調整します。少し離れて見る時は「大・特大 ＋ 狭い」がおすすめです。",
  "ver.legacy_warn_html": "⚠️ <strong>旧バージョンセーブ通知</strong>：<code>Save v{ver}</code> を検出しました（対応下限 <code>Save v{minVer}</code> / 体験版 ver 0.5 / 0.51 未満）。旧版セーブの編集には Alpha ver 0.14 用 <a href=\"{url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.8.1 Release</a>、ver 0.13 用 <a href=\"{v013Url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.5.1 Release</a>（オフライン版）をご利用ください。", // [UI]
  "msg.invalid_save_json": "「{name}」は有効なゲーム本体セーブではありません（pc または heroines 構造が欠落）。現在の編集内容は維持されました。",
  "nav.settings_tip": "設定・ブラウザ保存データ管理センター",
  "app.btn_changes": "📋 今回の変更 ({n})",
  "app.changes_btn_tip": "今回の編集で変更された項目を一覧表示し、個別復元や該当箇所への移動を行います",
  "app.btn_snapshots": "📸 スナップショット",
  "app.btn_snapshots_auto": "📸 スナップ ({n}⚡)",
  "app.snapshots_btn_tip": "数値スナップショットと読込時自動適用の管理",
  "app.snap_banner.applied": "⚡ スナップショット {snaps} 件を自動適用しました（{applied} 項目更新{skippedNote}）：{names}",
  "app.snap_banner.skipped_note": "、{n} 項目スキップ",
  "app.snap_banner.btn_undo": "↺ 今回の自動適用を取り消す",
  "app.snap_banner.btn_manage": "📸 スナップ管理",

  // ui_tab0_overview
  "ov.rel.title": "💞 男女関係ヒートマップ一覧（キャラ名クリックで個別編集へ）",
  "ov.rel.base_f2m": "🎀 女性関係カラー",
  "ov.rel.base_m2f": "🧑 男性好感カラー",
  "ov.rel.layer_both": "⇄ 双方向数値",
  "ov.rel.layer_dev": "💗 開発度",
  "ov.rel.layer_full_flags": "🏷️ 詳細タグ",
  "ov.rel.tag_target": "🎯 目標",
  "ov.rel.both_f": "女",
  "ov.rel.both_m": "男",
  "ov.rel.tip_how": "恋人成立の経緯：{how}",
  "ov.rel.tip_waver": "心変わり先：{who}",
  "ov.rel.tip_ex": "破局理由：{reason}",
  "ov.rel.tip_accepted": "黙認済み：{names}",
  "ov.rel.badge_res": "住",
  "ov.rel.badge_res_tip": "専用部屋に入居中",
  "ov.rel.badge_lodge": "同棲",
  "ov.rel.badge_lodge_tip": "【{man}】の部屋で同棲中",
  "ov.status.hero_title": "🎀 ヒロイン動的ステータス一覧（{n} 名）",
  "ov.status.man_title": "🧑 現在の下宿人ステータス一覧",
  "ov.status.th_char": "キャラ",
  "ov.status.th_cycle": "周期 / 妊娠",
  "ov.status.th_room": "現在地",
  "ov.status.th_lone": "寂しさ", // [ORIG]
  "ov.status.th_lust": "性欲", // [ORIG]
  "ov.status.th_mood": "機嫌", // [ORIG]
  "ov.status.th_drunk": "酔い / 薬", // [UI]
  "ov.status.th_finance": "所持金 / 借金",
  "ov.status.th_flags": "状態タグ",
  "ov.status.th_alerts": "異常・イベント通知",
  "ov.status.owed_tag": "借{val}",
  "ov.status.unpaid_tag": "未払{val}",
  "ov.status.alert_spite": "冷戦 {n}日",
  "ov.status.alert_hb": "失恋 {n}日",
  "ov.status.alert_mark": "💋 痕跡({who})",
  "ov.status.alert_lodge": "🏠 同棲({who})",
  "ov.status.alert_lean": "💕 傾倒({who})",
  "ov.status.alert_report": "💬 報告予定({who})",
  "ov.status.alert_hypno": "🌀 催眠",
  "ov.status.alert_sleep": "💊 睡眠薬",
  "ov.status.alert_dates": "📅 デート {n}",
  "ov.status.alert_held": "⚠️ 脅迫中",
  "ov.status.alert_hoff": "✋ 手引き({who} {d}d)",
  "ov.status.alert_steer": "🎯 狙い({who} {d}d)",
  "ov.status.open_map_tip": "クリックで現在エリアのマップを開く",
  "ov.samesex.title": "👭 ヒロイン親密度・下宿人敵対ヒートマップ一覧",
  "ov.samesex.btn_batch": "✏️ 一括編集",
  "ov.samesex.hero_card": "🎀 ヒロイン同士の親密度",
  "ov.samesex.men_card": "⚔️ 下宿人の機嫌・主人公好感・敵対値",
  "ov.samesex.modal_title": "✏️ 同性親密度・下宿人敵対の一括編集",
  "ov.samesex.modal_hint": "💡 変更はリアルタイムでセーブと一覧に反映されます（ヒロイン親密度は双方向に自動同期）。",
  "ov.samesex.btn_hero_default": "↺ 初期設定値",
  "ov.samesex.btn_revert_save": "↺ セーブ初期値", // [UI]
  "ov.samesex.btn_hos_zero": "🧹 敵対を0に",
  "ov.samesex.btn_pc_max": "💚 主人公好感100",
  "ov.samesex.men_empty": "現在同居中の男性キャラはいません。",
  "ov.int.hostile": "険悪",
  "ov.int.distant": "よそよそしい",
  "ov.int.friends": "友人", // [ORIG]
  "ov.int.friendly": "仲良し",
  "ov.int.best": "親友",
  "ov.rel.layer_tgt_only": "🎯 狙い",
  "ov.status.th_taste_target": "目標 / 好み", // [UI]
  "ov.rel.tip_low_mood": "機嫌低下注意：{val}（{th} 未満で好感度低下）",
  "ov.status.alert_leaving": "退去間近",
  "ov.status.alert_leaving_days": "あと {d} 日で退去",
  "ov.status.alert_won": "攻略済 {n}",
  "ov.status.alert_tossed": "対象外 {n}",
  "ov.status.alert_preg_reveal": "💬 {who}へ妊娠報告待ち",
  "ov.status.alert_preg_unknown_talk": "💬 妊娠相談待ち（不明）",
  "ov.status.taste_match_tip": "この下宿人の好みに合致するヒロイン（★は性格＋状況の両方合致・ホバーで理由表示）", // [UI]
  "ov.status.alert_intel_new_tip": "直近1日で {recent} 件の新情報（累計 {total} 件・クリックで確認）", // [UI]
  "ov.rel.layer_taste": "💘 好み", // [UI]
  "ov.rel.tag_taste_both": "★両方", // [UI]
  "ov.rel.tag_taste_trait": "性格", // [UI]
  "ov.rel.tag_taste_scene": "状況", // [UI]
  "ov.status.night_stroll": "夜の散歩中", // [HOLD]
  "ov.status.night_stroll_tip": "推定条件：当日露出外出 (exhibit_day)・全裸・夜／深夜時間帯", // [UI]
  "ov.m2pc.distant": "距離がある", // [HOLD]
  "ov.m2pc.normal": "普通", // [HOLD]
  "ov.m2pc.friendly": "友好的", // [HOLD]
  "ov.m2pc.trust": "信頼", // [HOLD]
  "ov.status.ovul_short": "💊 排卵誘発", // [UI]
  "ov.status.alert_drug_tip": "現在薬効中：{drug}", // [UI]
  "ov.status.loc_sex": "💕 性交({who})", // [UI]
  "ov.status.loc_sex_tip": "{who} と親密行為中", // [UI]
  "ov.status.loc_date": "☕ デート({who})", // [UI]
  "ov.status.loc_date_tip": "現在 {who} とデート中", // [UI]
  "ov.status.loc_alone": "👥 二人({who})", // [UI]
  "ov.status.loc_alone_tip": "現在この部屋に二人きり（相手：{who}）", // [UI]
  "ov.status.loc_crowd_note": "複数人が同室中（計 {n} 名）", // [UI]
  "ov.status.loc_locked_note": "施錠中の部屋", // [UI]
  "ov.status.loc_alone_priv": "🚪 二人({who})", // [UI]
  "ov.status.loc_alone_priv_tip": "密室で二人きり（相手：{who}）", // [UI]
  "ov.status.th_intel_tip": "直近1日の新情報件数（クリックで確認／なしは —）", // [UI]
  "ov.status.preg_danger_today_tip": "🔥 危険日（妊娠未自覚の間も有効）", // [UI]
  "ov.status.preg_danger_rem_tip": "危険日まであと {days} 日（妊娠未自覚の間も有効）", // [UI]
  "ov.event.btn_today": "{icon} 今日：{name}",
  "ov.event.btn_tomorrow": "{icon} 明日：{name}",
  "ov.event.btn_next_day": "{icon} Day {day}：{name}",
  "ov.event.btn_none": "📅 イベント：なし",
  "ov.event.btn_tip_open": "クリックで特殊日付イベントの予定を確認",
  "ov.event.tip_also_next": "別途予約中：Day {day} {name}",

  // ui_tab0_graph
  "ov.graph.title": "🕸️ 関係図（クリックで注目・カードボタンで編集）",
  "ov.graph.layout_rows": "⇕ 上下2列",
  "ov.graph.layout_circle": "⭕ 円形配置",
  "ov.graph.layout_hero_poly": "🎀 ヒロイン多角形",
  "ov.graph.layout_man_poly": "🧑 男キャラ多角形",
  "ov.graph.layer_romance": "💕 恋愛",
  "ov.graph.layer_social": "🤝 交情",
  "ov.graph.layer_past": "🕰️ 過去",
  "ov.graph.layer_lean": "🔥 体傾倒",
  "ov.graph.include_pc": "👤 主人公を含む",
  "ov.graph.btn_clear_focus": "✕ 注目解除",
  "ov.graph.interact_hint": "線にホバーで詳細 · クリックで注目（カードから編集へ移動）",
  "ov.graph.no_edges": "現在のレイヤーに表示できる関係線がありません（上部から他レイヤーを有効にしてください）",
  "ov.graph.hos_badge": "敵対 {val}",
  "ov.graph.leg_lover_pub": "公認恋人 (太実線❤️)",
  "ov.graph.leg_lover_sec": "秘密恋人 (桃破線)",
  "ov.graph.leg_crush": "片思い (点線➔)",
  "ov.graph.leg_wavering": "心変わり (紫波破線)",
  "ov.graph.leg_quarrel": "喧嘩中 (橙稲妻)",
  "ov.graph.leg_hate": "苦手/嫌い (赤稲妻)",
  "ov.graph.leg_coerced": "脅迫中 (緑点線➔)",
  "ov.graph.leg_submit": "服従 (緑実線➔)",
  "ov.graph.leg_friend": "友人", // [UI]
  "ov.graph.leg_ex": "元恋人 (長破線)",
  "ov.graph.leg_lean": "体傾倒 (桃波線➔)",
  "ov.graph.focus_title": "🎯 【{name}】表示中レイヤーの関連一覧（計 {n} 本）",
  "ov.graph.btn_edit_char": "👤 このキャラを編集 ↗",
  "ov.graph.focus_empty": "現在有効なレイヤーにこのキャラの線はありません。",
  "ov.graph.focus_switch_tip": "クリックでこの相手へ注目を切替",
  "ov.graph.mode_badge_hero": "🎀 専用ビュー：ヒロイン同士の親密度（他モードのレイヤー設定に影響しません）",
  "ov.graph.mode_badge_man": "🧑 専用ビュー：下宿人同士の敵対詳細（低敵対は淡色表示・メイン設定に影響なし）", // [UI]
  "ov.graph.leg_hos_mid": "敵対 中 (50–79)",
  "ov.graph.leg_hos_high": "敵対 高 (≥80)",
  "ov.graph.leg_m2pc": "主人公への好感",
  "ov.graph.leg_hos_low": "軽度敵対 (1–49・淡色)", // [UI]
  "ov.graph.layer_dev": "💗 開発度", // [UI]
  "ov.graph.leg_dev_20": "開発度 20–59", // [UI]
  "ov.graph.leg_dev_60": "開発度 60–99", // [UI]
  "ov.graph.leg_dev_100": "開発度 100", // [UI]
  "ov.graph.leg_m2pc_wary": "主人公に反感 (-1~-39)", // [UI]
  "ov.graph.leg_m2pc_hate": "主人公を嫌悪 (≤-40)", // [UI]

  // ui_tab0_charts
  "ov.chart.kpi_children_sub": "累計出産 {n} 名",
  "ov.chart.no_record": "記録なし",
  "ov.chart.preg_title": "🤰 血統勢力図・妊娠状況まとめ（早期父親候補・危険日リスク）", // [UI]
  "ov.chart.preg_days_prog": "妊娠 {d} / 14 日",
  "ov.chart.preg_mismatch": "⚠️ 父親の誤認 / 隠蔽",
  "ov.chart.preg_children_n": "出産 {n}",
  "ov.chart.preg_bloodline": "👶 累計出産・実父内訳",
  "ov.chart.preg_unaware": "未自覚",
  "ov.chart.rivalry_title": "⚔️ ヒロイン争奪戦（リード中 vs. 挑戦者・NTR進捗）",
  "ov.chart.rivalry_empty": "現在目立った競争相手なし",
  "ov.chart.rivalry_surpass": "⚡ 恋人ベスト超え {n} 回",
  "ov.chart.rivalry_max_sat": "最高",
  "ov.chart.arena_title": "💪 男性陣アリーナ（主人公 vs. 下宿人 実力・戦績比較）",
  "ov.chart.arena_sort_sex": "性交数順",
  "ov.chart.arena_sort_org": "絶頂数順",
  "ov.chart.arena_sort_sat": "最高満足順",
  "ov.chart.arena_sort_cheat": "浮気介入順",
  "ov.chart.arena_th_char": "キャラ",
  "ov.chart.arena_th_spec": "サイズ / 持続",
  "ov.chart.arena_th_power": "基礎能力",
  "ov.chart.arena_th_conq": "恋人 / 関係あり",
  "ov.chart.arena_th_counts": "性交 / 中出し / 絶頂 / デート",
  "ov.chart.arena_th_ntr": "浮気介入 / 気絶数",
  "ov.chart.arena_power_pc": "魅{c} 技{s} 隠{st}",
  "ov.chart.arena_power_man": "魅{c} 技{s} 体{v} 隠{st}",
  "ov.chart.arena_counts_fmt": "{sex} / {cr} / {org} / {d}",
  "ov.chart.arena_ntr_fmt": "{ch} 回 / {fn} 回",
  "ov.chart.m_sex": "性交",
  "ov.chart.m_creampie": "中出し",
  "ov.chart.m_orgasms": "絶頂",
  "ov.chart.m_faints": "気絶",
  "ov.chart.m_dates": "デート", // [ORIG]
  "ov.chart.tip_share": "{val} / 合計 {total}（{pct}%）",
  "ov.chart.part_m": "口", // [ORIG]
  "ov.chart.part_b": "胸", // [ORIG]
  "ov.chart.part_p": "秘所", // [ORIG]
  "ov.chart.include_gone": "退去済含む",
  "ov.chart.swim_title": "📅 日別マイルストーン年表（単体セーブのイベント推移）",
  "ov.chart.swim_f_first": "💋 初キス/初体験",
  "ov.chart.swim_f_rel": "💍 恋人/告白失敗",
  "ov.chart.swim_f_risk": "💧 危険日中出し",
  "ov.chart.swim_f_talent": "✨ 後天素質獲得",
  "ov.chart.swim_f_end": "🏆 出産/エンディング",
  "ov.chart.swim_empty": "選択中のフィルタに該当する日付付きイベントがありません",
  "ov.chart.swim_ev_kiss": "初キス",
  "ov.chart.swim_ev_sex": "初体験",
  "ov.chart.swim_ev_lover": "恋人成立",
  "ov.chart.swim_ev_reject": "告白失敗",
  "ov.chart.swim_ev_danger": "危険日生中出し",
  "ov.chart.swim_ev_talent": "後天素質を獲得",
  "ov.chart.swim_ev_child": "出産",
  "ov.chart.swim_ev_end": "ルート/ED達成",
  "ov.chart.best_strip_lbl": "最高満足",
  "ov.chart.best_not_lead": "⚡ 非トップ",
  "ov.chart.best_detail_meta": "📍 {room} · 関係:{rel} · 絶頂 {org} · 気絶 {fn} · 中出し {cr} · 同時 {tog}",
  "ov.chart.qual_fast_slow": "早 {f} / 遅 {s}",
  "ov.chart.swim_f_preg": "🤰 妊娠経過",
  "ov.chart.swim_ev_conceived": "受精",
  "ov.chart.swim_ev_preg_known": "妊娠自覚",
  "ov.chart.swim_ev_preg_ended": "妊娠中断",
  "ov.chart.swim_preg_ended_n": "累計中断回数：{n}",
  "ov.chart.swim_multi_title": "{name} · Day {day}（計 {n} 件）",
  "ov.chart.trend_title": "📈 複数セーブ日別推移グラフ（読取専用比較）",
  "ov.chart.trend_btn_load": "📂 複数セーブを読込",
  "ov.chart.trend_btn_clear": "🗑️ 履歴セーブをクリア",
  "ov.chart.trend_hint": "💡 現在のセーブを最新点として自動追加します。ボタンまたはドラッグ＆ドロップで過去日の save_*.json を追加すると日別折れ線グラフを描画します（編集中のセーブは上書きされません）。",
  "ov.chart.trend_cur_tag": "[現在]",
  "ov.chart.trend_need_more": "📂 別日の save_*.json を1件以上選択（またはここへドラッグ）すると日別推移グラフが表示されます",
  "ov.chart.trend_m_h_aff": "🎀 ヒロイン別好感度",
  "ov.chart.trend_m_h_dev": "💗 ヒロイン別開発度",
  "ov.chart.trend_m_all_lust": "🔥 全ヒロイン性欲",
  "ov.chart.trend_m_all_parts": "📊 全ヒロイン部位開発合計",
  "ov.chart.trend_m_men_hos": "⚔️ 下宿人の平均敵対値",
  "ov.chart.trend_parse_err": "有効なセーブ JSON ではないためスキップしました：{files}",
  "ov.chart.trend_gran_all": "全データ",
  "ov.chart.trend_gran_slot": "同時間帯まとめ",
  "ov.chart.trend_gran_day": "日別最終",
  "ov.chart.trend_drawer_sum": "📦 {n} 件読込済（{range}）",
  "ov.chart.trend_drawer_shown": "{n} 点表示",
  "ov.chart.trend_drawer_open": "▾ 一覧を展開",
  "ov.chart.trend_drawer_close": "▴ 折りたたむ",
  "ov.chart.trend_leg_hint": "クリックで表示切替 · 🎯 で単独表示",
  "ov.chart.trend_show_all": "↺ すべて表示",
  "ov.chart.trend_all_hidden": "すべての線が非表示です。上の凡例をクリックして再表示してください",
  "ov.chart.trend_gran_need_more": "現在の粒度では1点のみになるため、「全データ」や「同時間帯まとめ」へ切り替えるか別日のセーブを追加してください",
  "ov.chart.swim_only_active": "イベントありのみ表示", // [UI]
  "ov.chart.view_rivalry": "⚔️ 競争・ペース", // [UI]
  "ov.chart.view_body": "🤰 血統・リスク・裏動向", // [UI]
  "ov.chart.view_timeline": "📈 タイムライン・推移", // [UI]
  "ov.chart.rec_mode_lbl": "集計視点：", // [UI]
  "ov.chart.rec_mode_vol": "主観・合意", // [UI]
  "ov.chart.rec_mode_vol_tip": "ヒロインが自覚し合意した記憶のみで集計（無自覚・強要や裏情報は非表示）", // [UI]
  "ov.chart.rec_mode_all": "全実態", // [UI]
  "ov.chart.rec_mode_all_tip": "睡眠・泥酔の無自覚や強要を含めた全実態で集計", // [UI]
  "ov.chart.rec_badge_vol": "主観・合意", // [UI]
  "ov.chart.rec_badge_all": "全実態（無自覚・強要含む）", // [UI]
  "ov.chart.first_mismatch_badge": "記憶と実態が相違", // [UI]
  "ov.chart.first_tip_aware": "主観の記憶", // [UI]
  "ov.chart.first_tip_all": "実際の記録", // [UI]
  "ov.chart.mom_surging": "🔥 直近頻繁", // [UI]
  "ov.chart.mom_warming": "⚡ 直近活発", // [UI]
  "ov.chart.mom_cooling": "❄️ 数日未接触", // [UI]
  "ov.chart.pair_avg_fmt": "{n}回 · 平均{avg}絶頂", // [UI]
  "ov.chart.tt_vol_line": "主観・合意：{s}回 · {o}絶頂（平均{avg}）· 最高{sat}", // [UI]
  "ov.chart.tt_all_line": "全実態：{s}回 · {o}絶頂（平均{avg}）· 最高{sat}", // [UI]
  "ov.chart.tt_mom_line": "期間：D{fd}～D{ld}（最終接触：D{ld}）", // [UI]
  "ov.chart.tt_noncon_line": "無自覚・非合意：睡眠 {s} · 泥酔 {d} · 強要 {f}", // [UI]
  "ov.chart.tt_first_gap": "実際の初回は Day {ad}（無自覚）、主観の記憶では Day {wd}", // [UI]
  "ov.chart.eff_title": "⚡ ヒロイン×相手 効率比較・分布", // [UI]
  "ov.chart.eff_sub_table": "⚡ 効率・満足", // [UI]
  "ov.chart.eff_sub_bars": "📊 総量グラフ", // [UI]
  "ov.chart.eff_filter_all": "すべて ({n})", // [UI]
  "ov.chart.eff_sort_hero": "ヒロイン順", // [UI]
  "ov.chart.eff_sort_avg": "平均絶頂順", // [UI]
  "ov.chart.eff_sort_sex": "回数順", // [UI]
  "ov.chart.eff_sort_sat": "最高満足順", // [UI]
  "ov.chart.eff_sort_wanted": "中出し懇願率", // [UI]
  "ov.chart.eff_sort_cheat": "浮気率順", // [UI]
  "ov.chart.eff_th_sex": "回数", // [UI]
  "ov.chart.eff_th_avg_org": "平均絶頂", // [UI]
  "ov.chart.eff_th_best": "最高満足", // [UI]
  "ov.chart.eff_th_wanted_cheat": "中出し懇願 / 浮気", // [UI]
  "ov.chart.eff_th_insight": "勢い・格差インサイト", // [UI]
  "ov.chart.eff_org_total": "計 {o} 絶頂", // [UI]
  "ov.chart.eff_cw_short": "懇願", // [UI]
  "ov.chart.eff_ch_short": "浮気", // [UI]
  "ov.chart.tag_low_vol_high_eff": "⚡ 単発高効率", // [UI]
  "ov.chart.tag_high_vol_low_eff": "📉 回数多・効率低", // [UI]
  "ov.chart.arena_sort_avg": "平均絶頂順", // [UI]
  "ov.chart.arena_th_eff": "単発実力（平均 / 最高）", // [UI]
  "ov.chart.arena_org_unit": "絶頂/回", // [UI]
  "ov.chart.arena_best_partner": "最高相性：", // [UI]
  "ov.chart.arena_noncon_fmt": "非合意：無自覚 {u} / 強要 {f}", // [UI]
  "ov.chart.arch_quality": "🔥 単発実力派", // [UI]
  "ov.chart.arch_volume": "🌊 広域・回数型", // [UI]
  "ov.chart.arch_devoted": "💎 集中深掘り型", // [UI]
  "ov.chart.arch_stealth": "🕶️ 隠密・強行派", // [UI]
  "ov.chart.arch_balanced": "⚖️ バランス型", // [UI]
  "ov.chart.badge_mem_diff": "記憶相違", // [UI]
  "ov.chart.badge_first_unaware": "初回無自覚", // [UI]
  "ov.chart.tt_first_gap_none": "実際の初回は Day {ad}（無自覚）、この相手との性交記憶はありません", // [UI]
  "ov.chart.tip_first_sex_mark": "この相手はヒロインの初体験の相手です（Day {d}）", // [UI]
  "ov.chart.nc_sleep": "睡眠 {n}", // [UI]
  "ov.chart.nc_drunk": "泥酔 {n}", // [UI]
  "ov.chart.nc_unaware": "無自覚 {n}", // [UI]
  "ov.chart.nc_forced": "強要 {n}", // [UI]
  "ov.chart.tip_noncon_badge": "無自覚・非合意", // [UI]
  "ov.chart.tip_noncon_note": "睡眠・泥酔は無自覚、強要は非合意の行為です。「自覚・非強要」モードでは効率集計から除外されます。", // [UI]
  "ov.chart.tip_mom_surging": "直近 {n} 件の記録がここ3日に集中しています（{list}／期間 D{fd}～D{ld}）。", // [UI]
  "ov.chart.tip_mom_warming": "直近3日以内に性交あり（直近記録：{list}／期間 D{fd}～D{ld}）。", // [UI]
  "ov.chart.tip_mom_cooling": "過去に複数回または高満足の記録がありますが、最終接触（Day {ld}）から {days} 日間あいています。", // [UI]
  "ov.chart.tip_low_vol_high_eff": "そのヒロインで最多回数の相手と比べ、回数は少ないものの1回あたりの絶頂効率が大きく上回っています。", // [UI]
  "ov.chart.tip_high_vol_low_eff": "そのヒロインで最多回数ですが、1回あたりの絶頂効率は他の高効率な相手に大きく劣っています。", // [UI]
  "ov.chart.arch_quality_tip": "1回あたりの平均絶頂（2.5以上）や最高満足度が全体トップクラス。", // [UI]
  "ov.chart.arch_volume_tip": "相手が3人以上かつ累計回数が多い、広域・多人数攻略型。", // [UI]
  "ov.chart.arch_devoted_tip": "行為が1〜2人に集中しており、恋人または体の傾倒関係を築いています。", // [UI]
  "ov.chart.arch_stealth_tip": "無自覚（睡眠・泥酔）や強要が全性交の40%以上を占めています。", // [UI]
  "ov.chart.arch_balanced_tip": "回数・人数・単発効率がいずれも平均的で偏りがありません。", // [UI]
  "ov.chart.rec_item_fmt": "D{d} ({o}絶頂·{sat})", // [UI]
  "ov.chart.tt_recent_line": "直近 {n} 件の記録：{list}", // [UI]
  "ov.chart.preg_active_count": "妊娠中 {n} 名", // [UI]
  "ov.chart.preg_alert_count": "⚠️ 誤認警戒 {n}", // [UI]
  "ov.chart.preg_none_active": "現在妊娠中のヒロインはいません。", // [UI]
  "ov.chart.preg_cday_fmt": "受胎 D{d}", // [UI]
  "ov.chart.preg_st_known_ok": "✅ 認識一致", // [UI]
  "ov.chart.preg_st_known_ok_tip": "妊娠を自覚しており、認識している父親と実父が一致しています。", // [UI]
  "ov.chart.preg_st_known_mis_tip": "妊娠を自覚していますが、認識している父親と実父が食い違っています。", // [UI]
  "ov.chart.preg_st_likely_ok": "🔮 一致見込み", // [UI]
  "ov.chart.preg_st_likely_ok_tip": "未自覚（7日未満）。受胎日当日の自覚ある危険日生行為（中出し・外出し）記録から、実父を正しく認識する見込みです。", // [UI]
  "ov.chart.preg_st_likely_mis": "⚠️ 警戒：父親誤認の恐れ", // [UI]
  "ov.chart.preg_st_likely_mis_tip": "未自覚。受胎ウィンドウ内の自覚ある生行為（中出し・外出し）相手に実父が含まれておらず、誤認する可能性が高いです。", // [UI]
  "ov.chart.preg_st_likely_amb": "🔮 複数候補あり", // [UI]
  "ov.chart.preg_st_likely_amb_tip": "未自覚。受胎ウィンドウ内に複数の自覚ある生行為（中出し・外出し）相手がいるため、自覚時に複数候補（不明）となる見込みです。", // [UI]
  "ov.chart.preg_st_likely_unk": "❓ 父親不明の見込み", // [UI]
  "ov.chart.preg_st_likely_unk_tip": "未自覚。受胎ウィンドウ内に自覚ある生行為記録がなく（無自覚受胎または全員ゴム使用）、父親不明となる見込みです。", // [UI]
  "ov.chart.preg_pred_lbl": "自覚時の推定父親", // [UI]
  "ov.chart.preg_pred_sec_lbl": "前回危険日の副候補", // [UI]
  "ov.chart.preg_pred_none": "不明（自覚記録なし）", // [UI]
  "ov.chart.preg_ev_primary": "受胎当日の自覚あり生行為（中出し／外出し）", // [UI]
  "ov.chart.preg_ev_secondary": "受胎前後1〜3日の自覚あり生行為（予備）", // [UI]
  "ov.chart.preg_ev_unaware": "期間内の無自覚中出し", // [UI]
  "ov.chart.preg_unaw_note": "期間内に無自覚中出し {n} 件：{list}", // [UI]
  "ov.chart.preg_log_unaware": "無自覚", // [UI]
  "ov.chart.preg_at_risk_lbl": "⚡ 未妊娠だが直近7日に危険日生中出しあり：", // [UI]
  "ov.chart.preg_calm_summary": "他 {n} 名は未妊娠かつ直近7日の危険日中出し記録なし", // [UI]
  "ov.chart.danger_scope_7d": "直近7日・受胎窓", // [UI]
  "ov.chart.danger_scope_all": "全期間累計", // [UI]
  "ov.chart.danger_unaw_badge": "無自覚 {u}", // [UI]
  "ov.chart.blood_no_children": "まだ出産済みの子ども記録はありません。", // [UI]
  "ov.chart.blood_raised_by": "養父：{who}", // [UI]
  "ov.chart.parts_matrix_title": "💗 部位開発・横断比較マトリクス（★敏感素質・見出しクリックで並替）", // [UI]
  "ov.chart.parts_sort_hint": "「口・胸・秘所・合計・敏感数」の見出しクリックで並び替え", // [UI]
  "ov.chart.parts_sort_reset": "並替リセット", // [UI]
  "ov.chart.parts_th_total": "総開発度", // [UI]
  "ov.chart.parts_th_sens": "敏感部位", // [UI]
  "ov.chart.parts_th_acts": "累計プレイ傾向", // [UI]
  "ov.chart.parts_sens_star_tip": "この部位は敏感素質を所持しています（快感上昇倍率アップ）。", // [UI]
  "ov.chart.parts_trait_sens": "敏感体質", // [UI]
  "ov.chart.parts_trait_dull": "やや鈍い", // [UI]
  "ov.chart.act_missionary": "正常位", // [UI]
  "ov.chart.act_cowgirl": "騎乗位", // [UI]
  "ov.chart.act_doggy": "後背位", // [UI]
  "ov.chart.act_breast": "胸愛撫", // [HOLD]
  "ov.chart.act_finger": "指入れ", // [HOLD]
  "ov.chart.act_cunni": "クンニ", // [HOLD]
  "ov.chart.act_blowjob": "フェラ", // [UI]
  "ov.chart.act_paizuri": "パイズリ", // [HOLD]
  "ov.chart.act_handjob": "手コキ", // [UI]
  "ov.chart.act_kiss": "キス", // [UI]
  "ov.chart.eff_sub_rhythm": "💓 ペース・限界", // [UI]
  "ov.chart.rhy_sort_tog": "同時絶頂/回", // [UI]
  "ov.chart.rhy_sort_faint": "気絶/回", // [UI]
  "ov.chart.rhy_sort_cr": "中出し/回", // [UI]
  "ov.chart.rhy_sort_fast": "速絶頂", // [UI]
  "ov.chart.rhy_th_together": "同時絶頂", // [UI]
  "ov.chart.rhy_th_faints": "気絶回数", // [UI]
  "ov.chart.rhy_th_creampie": "中出し / おねだり", // [UI]
  "ov.chart.rhy_th_climax": "速 / 遅絶頂", // [UI]
  "ov.chart.rhy_avg_fmt": "平均 {v}/回", // [UI]
  "ov.chart.rhy_avg_short": "平均 {v}", // [UI]
  "ov.chart.rhy_cr_short": "中出し", // [UI]
  "ov.chart.rhy_pace_fast": "速め {pct}%", // [UI]
  "ov.chart.rhy_pace_slow": "遅め {pct}%", // [UI]
  "ov.chart.tip_cw_note": "射精前にヒロインが中出しをおねだりした回数（相手が外出しやゴム着用で応じない場合もあります）。", // [UI]
  "ov.chart.tip_climax_pace": "速／遅は絶頂直前に男側が行ったピストンのテンポ（速いほど男側も射精に近づきます）。キスや愛撫でも絶頂するため、合計は総絶頂数と一致しない場合があります。", // [UI]
  "ov.chart.arena_acts_badge": "累計プレイ傾向", // [UI]
  "ov.chart.danger_title": "🩸 危険日の避妊傾向・妊娠リスク集計（中出し／外出し／ゴム比較）", // [UI]
  "ov.chart.danger_v_actors": "男別・避妊傾向", // [UI]
  "ov.chart.danger_th_total": "危険日計", // [UI]
  "ov.chart.danger_th_inside": "生中出し（相手別）", // [UI]
  "ov.chart.danger_th_outside": "外出し", // [UI]
  "ov.chart.danger_th_condom": "ゴム着用", // [UI]
  "ov.chart.danger_th_profile": "傾向・リスク判定", // [UI]
  "ov.chart.danger_nonlover_short": "非恋人", // [UI]
  "ov.chart.danger_already_preg": "この相手で妊娠中", // [UI]
  "ov.chart.danger_pair_th_cond": "妊娠条件・関係", // [UI]
  "ov.chart.danger_pair_th_ways": "危険日行為内訳", // [UI]
  "ov.chart.danger_pair_th_tier": "リスク評価", // [UI]
  "ov.chart.danger_w_in": "中出し {n}", // [UI]
  "ov.chart.danger_w_out": "外出し {n}", // [UI]
  "ov.chart.danger_w_con": "ゴム {n}", // [UI]
  "ov.chart.danger_tier_high": "🔴 高リスク", // [UI]
  "ov.chart.danger_tier_mid": "🟠 中リスク", // [UI]
  "ov.chart.danger_tier_low": "🟢 低リスク", // [UI]
  "ov.chart.danger_tier_off": "⚪ 妊娠OFF", // [UI]
  "ov.chart.danger_tag_unaware_risk": "無自覚中出し", // [UI]
  "ov.chart.danger_tag_unaware_risk_tip": "ヒロインが無自覚の状態で危険日に生中出しをしており、父親誤認・不明の主因になります。", // [UI]
  "ov.chart.danger_tag_nonlover_risk": "非恋人へ生中出し", // [UI]
  "ov.chart.danger_tag_nonlover_risk_tip": "現在恋人でないヒロインへ危険日に生中出しを行っています。", // [UI]
  "ov.chart.danger_tag_raw_inside": "生中出し中心", // [UI]
  "ov.chart.danger_tag_raw_inside_tip": "危険日の70%以上を生中出しで行っており、避妊傾向が低いです。", // [UI]
  "ov.chart.danger_tag_condom_pref": "ゴム避妊傾向", // [UI]
  "ov.chart.danger_tag_condom_pref_tip": "危険日に生中出しがなく、主にゴムで避妊しています。", // [UI]
  "ov.chart.danger_tag_pullout_pref": "ゴムなし外出し派", // [UI]
  "ov.chart.danger_tag_pullout_pref_tip": "危険日にゴムは使いませんが、外出しで妊娠を回避しています。", // [UI]
  "ov.chart.danger_tag_cautious": "一部避妊あり", // [UI]
  "ov.chart.danger_tag_cautious_tip": "危険日の半数以上は外出し・ゴムですが、生中出しも混在しています。", // [UI]
  "ov.chart.danger_tag_mixed": "生・避妊混在", // [UI]
  "ov.chart.danger_tag_mixed_tip": "危険日に生中出しと避妊行為の両方が見られます。", // [UI]
  "ov.chart.dark_title": "🕵️ 裏動向・記憶落差の内訳まとめ（相手別・未自覚差分）", // [UI]
  "ov.chart.dark_empty": "現在、無自覚・強要・浮気・金銭取引・記憶落差の記録はありません。", // [UI]
  "ov.chart.dark_sum_unaware": "無自覚 {n} 回", // [UI]
  "ov.chart.dark_sum_forced": "強要 {n} 回", // [UI]
  "ov.chart.dark_sum_cheat": "浮気 {n} 回", // [UI]
  "ov.chart.dark_sum_paid": "金銭取引 {n} 回", // [UI]
  "ov.chart.dark_th_unaware": "無自覚・記憶漏れ内訳", // [UI]
  "ov.chart.dark_th_forced": "強要・脅迫", // [UI]
  "ov.chart.dark_th_cheat": "浮気相手の内訳", // [UI]
  "ov.chart.dark_th_paid": "金銭取引・約束違反", // [UI]
  "ov.chart.dark_single_actor": "単独相手", // [UI]
  "ov.chart.dark_multi_actor": "複数 {n} 名", // [UI]
  "ov.chart.dark_cheat_single": "計{t}回・単独相手", // [UI]
  "ov.chart.dark_cheat_multi": "計{t}回・{n}名分散", // [UI]
  "ov.chart.dark_gap_prefix": "未自覚差分", // [UI]
  "ov.chart.dark_gap_sex": "{n} 回", // [UI]
  "ov.chart.dark_gap_cr": "中出し{n}", // [UI]
  "ov.chart.dark_gap_org": "絶頂{n}", // [UI]
  "ov.chart.dark_gap_tog": "同時絶頂{n}", // [UI]
  "ov.chart.dark_paid_fmt": "金銭取引 {n}", // [UI]
  "ov.chart.dark_holed_fmt": "穴あきゴム {n}", // [UI]
  "ov.chart.dark_outside_prom": "外出し約束記録", // [UI]
  "ov.chart.dark_outside_prom_n": "外出し約束 {n}", // [UI]
  "ov.chart.dark_outside_prom_tip": "外出しを約束した記録カウント（pairs.*.n.outside_promised）。", // [UI]
  "ov.chart.causal_title": "⚡ セーブ間の大きな変動と関連ログ", // [UI]
  "ov.chart.causal_hint": "💡 隣接セーブ間の関係変化・好感／開発／性欲の急変・妊娠／素質獲得を自動抽出し、同期間内の薬・お香・行為回数・無自覚／強要と照合します。", // [UI]
  "ov.chart.causal_f_all": "すべて", // [UI]
  "ov.chart.causal_f_major": "重要・関係変化", // [UI]
  "ov.chart.causal_f_drugs": "薬・お香関連", // [UI]
  "ov.chart.causal_ord_asc": "↑ 古い順", // [UI]
  "ov.chart.causal_ord_desc": "↓ 新しい順", // [UI]
  "ov.chart.causal_empty": "現在の絞り込み条件では、セーブ間の大きな変動は検出されませんでした。", // [UI]
  "ov.chart.causal_drug_badge": "💊 期間内投薬 {n}回", // [UI]
  "ov.chart.causal_ev_count": "{n}件の変動", // [UI]
  "ov.chart.causal_likely": "同期間の記録", // [UI]
  "ov.chart.causal_ev_preg_start": "妊娠成立（実の父親：{who}）", // [UI]
  "ov.chart.causal_ev_preg_known": "妊娠自覚（実父：{by}・認識：{bel}）", // [UI]
  "ov.chart.causal_ev_body_lean": "体が {who} へ傾倒", // [UI]
  "ov.chart.causal_ev_lodge": "{who} の部屋へ同棲開始", // [UI]
  "ov.chart.causal_ev_own_room": "居住部屋が「{room}」へ変更", // [UI]
  "ov.chart.causal_ev_talent": "後天素質を獲得：", // [UI]
  "ov.chart.causal_ev_sex_burst": "行為回数が +{n} 回増加", // [UI]
  "ov.chart.causal_ev_hos": "平均敵対値", // [UI]
  "ov.chart.causal_c_unaware": "無自覚 +{n}", // [UI]
  "ov.chart.causal_c_forced": "強要 +{n}", // [UI]
  "ov.chart.causal_c_cheat": "浮気 +{n}", // [UI]
  "ov.chart.causal_c_sex": "行為 +{n}", // [UI]
  "ov.chart.causal_c_cr": "中出し +{n}", // [UI]
  "ov.chart.causal_c_date": "デート +{n}", // [UI]
  "ov.chart.tt_exp_line": "体験：{s}回 · {o}絶頂（平均{avg}）· 最高{sat}",
  "ov.chart.tt_mem_fallback": "印象的な記録：{item}",
  "ov.chart.tab_body_alert_tip": "現在妊娠中 {p} 名 · 父親誤認の警戒 {a} 件（クリックして詳細を確認）",
  "ov.chart.preg_ovul_tag": "💊 排卵誘発",
  "ov.chart.preg_ovul_tip": "受胎日付近に排卵誘発剤または安全日の自覚中出し記録があります。7日目の自覚時にも当時の自覚中出し相手が父親候補となります。",
  "ov.chart.preg_drugged_lbl": "💊 未妊娠だが現在薬効中：",
  "ov.chart.danger_pm_logged": "🩸 危険日記録あり",
  "ov.chart.danger_pm_potential": "🔮 潜在リスク予測",
  "ov.chart.danger_potential_hint": "💡 未妊娠ヒロインの妊娠しやすさ・現在の薬効（排卵剤／媚薬）・開発度・下宿人の傾向をまとめた目安一覧です（評価バッジにホバーで要因内訳を表示）。",
  "ov.chart.danger_potential_empty": "現在、潜在リスク基準に達する未妊娠ペアはありません。",
  "ov.chart.danger_pair_th_state": "現在の状態・記録",
  "ov.chart.danger_no_log_prewarn": "記録なし（事前警戒）",
  "ov.chart.danger_tier_extreme": "🔥 極めて高リスク",
  "ov.chart.danger_tip_pos": "リスク上昇要因",
  "ov.chart.danger_tip_neg": "リスク緩和要因",
  "ov.chart.danger_tip_basis": "※ セーブ内の現在値・薬効・キャラ傾向・記録に基づく目安表示です。",
  "ov.chart.rf_fert_certain": "必ず妊娠体質",
  "ov.chart.rf_fert_high": "妊娠しやすい体質",
  "ov.chart.rf_potent": "精が強い",
  "ov.chart.rf_ovul": "💊 排卵誘発中",
  "ov.chart.rf_aphro": "💖 媚薬効果中",
  "ov.chart.rf_sleep_drug": "💤 睡眠薬効果中",
  "ov.chart.rf_dev_full": "高開発（許容Lv高）",
  "ov.chart.rf_dev_mid": "中〜高開発（緩みやすい）",
  "ov.chart.rf_aff_high": "高好感度（≥60）",
  "ov.chart.rf_lust_high": "高性欲（≥70）",
  "ov.chart.rf_drunk": "深酔い・泥酔状態",
  "ov.chart.rf_creampie_lover": "中出し好き素質",
  "ov.chart.rf_danger_heat": "危険日に昂る",
  "ov.chart.rf_chastity_easy": "貞操が緩い",
  "ov.chart.rf_chastity_guard": "貞操ガード（恋人だけ）",
  "ov.chart.rf_rough": "激しい傾向（押しが強い）",
  "ov.chart.rf_gentle": "優しい緩和（避妊寄り）",
  "ov.chart.rf_body_approach": "体から入る方針",
  "ov.chart.rf_night_raid": "夜這い素質",
  "ov.chart.rf_ply_drink": "酒を飲ませる素質",
  "ov.chart.rf_holed": "直近の穴あきゴム記録",
  "ov.chart.rf_nonlover": "非恋人リスク",
  "ov.chart.rf_raw_in": "危険日生中出し {n} 回",
  "ov.chart.rf_unaware_in": "無自覚中出し {u} 回",
  "ov.chart.rf_outside_only": "これまでの記録は外出しのみ",
  "ov.chart.rf_condom_only": "これまでの記録はゴム着用のみ",
  "ov.chart.danger_scope_live": "⏱️ 現在のセーブ状態",
  "ov.chart.danger_wl_toggle": "H解禁ヒロインのみ（ホワイトリスト）",
  "ov.chart.danger_wl_tip": "体験版では親密行為が解放済みのヒロイン（{names}）のみを対象とし、未解放キャラの誤警報を防ぎます（セーブ内に実記録がある場合は自動表示）。チェックを外すと全員を表示します。",
  "ov.chart.danger_wl_excluded": "🔒 体験版ホワイトリストにより未解放 {n} 名を除外中：{names}（右上のチェックを外すと全員表示）",
  "ov.chart.danger_wl_non_badge": "🔒 対象外",
  "ov.chart.danger_wl_non_tip": "このヒロインは体験版の親密解禁ホワイトリスト外（かつ実績記録なし）のため、体験版では親密行為が未実装の可能性があります。",
  "ov.chart.act_oral": "フェラ", // [HOLD]
  "ov.chart.preg_candidates_lbl": "父親候補", // [UI]
  "ov.chart.trend_solo_tip": "この線のみ単独表示（再クリックで全表示に戻す）",

  // ui_tab1_dynamic
  "tab1.rel_matrix.btn_anchor": "🧭 危険日（手動）", // [UI]
  "tab1.rel_matrix.btn_cal": "🌙 危険日調整", // [UI]
  "tab1.rel_matrix.th_hero": "ヒロイン ＼ 相手",
  "tab1.rel_matrix.owed_tag": "借金{val}",
  "tab1.rel.public_suffix": " (公認)",
  "tab1.rel.secret_suffix": " (秘密)",
  "tab1.rel.hate_deep": "嫌悪", // [ORIG]
  "tab1.rel.hate_mild": "反感", // [ORIG]
  "tab1.rel.tag_avoid": "😨 怯え({days}日)",
  "tab1.rel.tag_public": "公認", // [ORIG]
  "tab1.rel.tag_was_lover": "恋愛経験", // [UI]
  "tab1.rel.tag_disdain": "軽蔑",
  "tab1.rel.tag_foul": "約束違反",
  "tab1.rel.tag_cheat_open": "浮気露見",
  "tab1.rel.tag_confessed": "告白済",
  "tab1.rel.tag_dumped": "振られた", // [ORIG]
  "tab1.samesex.hero_title": "👭 ヒロイン同士の親密度マトリクス（変更は双方向に自動同期）",
  "tab1.samesex.th_man": "下宿人 ＼ 関係項目",
  "tab1.samesex.th_mood": "自身の機嫌",
  "tab1.samesex.th_aff_pc": "【{name}】への好感",
  "tab1.samesex.th_hos": "【{name}】への敵対値",
  "tab1.samesex.flag_gave_up": "諦め済",
  "tab1.pc.card_title": "👤 {name} — 能力・資産管理",
  "tab1.pc.condoms_tip": "携帯数（0になると使用不可。自室に戻ると自動で2に補充）",
  "tab1.pc.rel_card_title": "🎀 【{name}】から主人公への関係",
  "tab1.hero.card_title": "🎀 {name} — 動的ステータス・素質",
  "tab1.hero.design_modal_title": "🎛️ 【{name}】先天性格・先天素質設定",
  "tab1.hero.ro_empty": "なし / 未設定 (空)",
  "tab1.hero.ro_tip": "読み取り専用：個別変更は「🧪 詳細項目」、自動同期付き設定は右上の「🧪 シナリオ」をご利用ください", // [UI]
  "tab1.hero.detected_talent": "{id} [セーブ検出]",
  "tab1.hero.money_daily": "所持金 (毎日固定 +{inc})",
  "tab1.hero.finance_tip": "クリックで所持金・借金・本日の未払い設定を展開／折りたたむ",
  "tab1.hero.owed_lbl": "累積借金",
  "tab1.hero.owed_tip": "借金や生活費の未払いで累積した合計額",
  "tab1.hero.unpaid_lbl": "本日の未払い生活費",
  "tab1.hero.unpaid_tip": "当日の朝に支払えなかった生活費の不足分",
  "tab1.hero.btn_cal_danger": "危険日調整・手動校正ウィンドウを開く", // [UI]
  "tab1.hero.father_unset": "未設定／不明",
  "tab1.hero.preg_btn_on": "🤰 妊娠 {days} 日目 · 父親：{father} ▸",
  "tab1.hero.btn_none_fold": "なし ▸",
  "tab1.hero.preg_days": "妊娠日数",
  "tab1.hero.preg_stage_tip": "7日で腹部の膨らみ(自覚) · 14日で出産",
  "tab1.hero.preg_stage_hint": "⏱️ 目安：7日で膨らみ(自覚) · 14日で出産",
  "tab1.hero.preg_flags": "妊娠認識タグ",
  "tab1.hero.preg_by": "実の父親",
  "tab1.hero.preg_believes": "認識している父親",
  "tab1.hero.preg_raised_by": "名義上の養父",
  "tab1.hero.parts_tip": "クリックで口・胸・秘所の開発度と敏感素質を展開／折りたたむ（★は敏感所持）",
  "tab1.hero.parts_sens_lbl": "開発敏感素質",
  "tab1.hero.parts_lbl": "部位開発度 Lv",
  "tab1.hero.parts_mouth": "口の開発度 Lv",
  "tab1.hero.parts_breast": "胸の開発度 Lv",
  "tab1.hero.parts_pussy": "秘所の開発度 Lv",
  "tab1.hero.lbl_finance": "収支・借金",
  "tab1.hero.lbl_fertility": "妊娠のしやすさ", // [ORIG]
  "tab1.hero.lbl_danger_cal": "危険日調整", // [UI]
  "tab1.hero.lbl_preg": "妊娠状態",
  "tab1.hero.tip_preg": "クリックで妊娠日数・認識タグ・父親情報を展開／折りたたむ",
  "tab1.hero.tip_loneliness": "恋人の心変わり（揺らぎ）に影響。会う・一緒に過ごす・添い寝で減少",
  "tab1.hero.lbl_spite": "意地・冷戦日数",
  "tab1.hero.lbl_heartbroken": "落ち込み日数",
  "tab1.hero.tip_heartbroken": "失恋や破局後の落ち込み残り日数（期間中は「慰める」が発生）",
  "tab1.hero.lbl_self_flags": "リアルタイム状態タグ",
  "tab1.hero.tip_self_flags": "クリックでリアルタイム状態タグを展開／折りたたむ",
  "tab1.hero.lbl_acq_talents": "後天素質",
  "tab1.hero.tip_acq_talents": "クリックでイベント獲得の後天素質を展開／折りたたむ",
  "tab1.hero.rel_card_title": "💞 {actor} との関係",
  "tab1.hero.tip_hate": "hate 状態：>-40 は反感、≤-40 は嫌悪",
  "tab1.hero.tip_avoid": "現在日数以上の場合「怯え／避けている」状態になります",
  "tab1.hero.intel_unknown": "不明なイベント",
  "tab1.hero.btn_del_intel": "消去",
  "tab1.man.card_title": "🧑 {name} — 動的ステータス・目標",
  "tab1.man.design_modal_title": "🎛️ 【{name}】性格・能力・素質設定", // [HOLD]
  "tab1.man.lbl_target": "現在の目標",
  "tab1.man.tip_owed": "部屋を借りていて家賃が不足した際に累積する帳簿上の借金",
  "tab1.man.finance_tip": "クリックで所持金・借金設定を展開／折りたたむ",
  "tab1.man.tip_drunk": "酔っている時に他人が近くにいると秘密の関係を漏らしやすくなります",
  "tab1.man.lbl_flags": "状態タグ",
  "tab1.man.flags_tip": "クリックで下宿人の状態タグを展開／折りたたむ",
  "tab1.man.stats4_btn": "魅力 {c} / 技巧 {s} / 体力 {v} / 隠密 {st} ▸",
  "tab1.man.stats4_lbl": "4大ステータス",
  "tab1.man.held_on": "⚠️ 脅迫中 ({about})",
  "tab1.man.held_default": "弱み",
  "tab1.man.btn_release": "脅迫を解除",
  "tab1.man.held_off": "脅迫なし",
  "tab1.man.btn_force_hold": "⚡ 脅迫（言いなり）状態にする",
  "tab1.man.coerce_title": "⚠️ 主人公からの脅迫・強制指示",
  "tab1.man.lbl_held": "脅迫状態",
  "tab1.man.tip_held": "脅迫状態にすると、別れさせ・恋人貸し出し・狙わせる／手を引かせる指示に必ず従います",
  "tab1.man.lbl_steer": "強制ターゲット指示",
  "tab1.man.lbl_hands_off": "強制手を引かせる対象",
  "tab1.man.rel_card_title": "💞 🎀 {name} との双方向関係",
  "tab1.gone_modal.title": "🚪 退去済み男キャラの履歴データ ({n} 名)",
  "tab1.gone_modal.hint": "💡 以下の男キャラは幻想郷を去っています (gone: true)。履歴のみ保持され、関係表・デザイン表・マップには表示されません。",
  "tab1.hero.btn_gone_rels": "🚪 退去済み関係 ({n})",
  "tab1.hero.gone_rels_title": "🚪 【{name}】と退去済み男キャラの関係履歴 ({n} 名)",
  "tab1.pc.ap_tip": "初期上限 5。体力上限のランクが1上がるごとに+1（E:5 / D:6 / C:7 / B:8 / A:9 / S:10）",
  "tab1.pc.stamina_max_tip": "200ごとにランク上昇し行動力上限が増加（E:1000 / D:1200 / C:1400 / B:1600 / A:1800 / S:2000）",
  "tab1.pc.charm_tip": "好感度上昇・告白・入居勧誘に影響（20ごと：E×0.6 / D×0.8 / C×1.0 / B×1.2 / A×1.4 / S×1.6）",
  "tab1.pc.stealth_tip": "覗き・夜這い・浮気の隠蔽に影響（開錠率：E:25% / D:50% / C:75% / B~S:100%）",
  "tab1.pc.skill_tip": "相手の快感倍率（20ごと：E×0.8 / D×1.0 / C×1.2 / B×1.4 / A×1.6 / S×1.8）と、マッサージ時の各部位許可率に影響",
  "tab1.pc.trust_tip": "入居勧誘・評判操作の効果に影響（20ごと：E×1.0 / D×1.1 / C×1.2 / B×1.3 / A×1.4 / S×1.5）",
  "tab1.man.lbl_taste": "好み",
  "tab1.man.taste_tip": "性格と好み（クリックで性格デザイン画面を開く）", // [HOLD]
  "tab1.mood_drop_tip_v14": "仕様：機嫌が 40 未満（「素っ気ない」より下）の日に好感度が下がります",
  "tab1.rel_bar.title": "💞 関係一覧 ({n})", // [UI]
  "tab1.rel_bar.view_list": "📋 リスト", // [UI]
  "tab1.rel_bar.view_card": "🃏 カード", // [UI]
  "tab1.rel_bar.collapse_left": "◀ 状態を隠す", // [UI]
  "tab1.rel_bar.expand_left": "▶ 【{name}】を表示", // [UI]
  "tab1.rel_tbl.th_target": "相手", // [UI]
  "tab1.rel_tbl.th_f2pc_aff": "女 ➔ 主人公 好感", // [UI]
  "tab1.rel_tbl.th_f2pc_mood": "女 ➔ 主人公 機嫌", // [UI]
  "tab1.rel_tbl.th_f2m_aff": "女 ➔ 彼 好感", // [UI]
  "tab1.rel_tbl.th_f2m_mood": "女 ➔ 彼 機嫌", // [UI]
  "tab1.rel_tbl.th_m2f_aff": "彼 ➔ 女 好感", // [UI]
  "tab1.hero.lbl_taste_match": "好み合致の下宿人", // [UI]
  "tab1.hero.tip_taste_match": "現在いる下宿人のうち、性格の好みまたは状況の好みがこのヒロインに合致する相手（★は両方合致）", // [UI]
  "tab1.hero.taste_both_tag": "★ 両方合致", // [UI]

  // ui_tab1_macros
  "macro.exp_banner_html": "⚠️ <strong>[実験的機能]</strong> シナリオマクロは複数の関係・詳細カウント・履歴を連動して書き換えます。元に戻しにくい変化が起きる場合があるため、<strong>適用前に必ず元セーブをバックアップ</strong>してください。",
  "macro.btn_undo_empty": "↺ 戻せるシナリオなし",
  "macro.btn_undo_named": "↺ 直前のシナリオを戻す（{name}）",
  "macro.confirm_undo": "直前に適用したシナリオ「{name}」を取り消して元に戻しますか？",
  "macro.btn_go_overview": "📊 一覧で確認する ↗",
  "macro.pick_title": "🎬 適用するシナリオを選択",
  "macro.item.lover": "💍 恋人関係を確立",
  "macro.item.pregnancy": "🤰 妊娠",
  "macro.item.ntr_fall": "💔 NTR 陥落",
  "macro.item.harem": "👑 ハーレム黙認開始",
  "macro.item.pure_reset": "🕊️ ヒロイン純潔リセット",
  "macro.item.peace_reset": "🌿 屋敷全体の平和リセット",
  "macro.desc.lover": "指定ヒロインと相手を恋人にし、公認情報・ネガティブ消去・同棲／入居を連動設定します。",
  "macro.desc.pregnancy": "妊娠日数・受精日・実父・認識上の父親を一括設定し、日経過で不明に戻るのを防ぐログを同期します。",
  "macro.desc.ntr_fall": "心変わり寸前または体陥落状態を素早く構築します。開発度や恋人超え回数を調整可能（性交ログは捏造しません）。",
  "macro.desc.harem": "複数ヒロインを同時に恋人化し、嫉妬を防ぐ黙認リスト (accepted) を相互に書き込みます。",
  "macro.desc.pure_reset": "指定ヒロインの性交履歴のみを消去、または妊娠・後天素質・関係まで初期状態にリセットします。",
  "macro.desc.peace_reset": "下宿人の敵対・脅迫、ヒロインの冷戦・失恋・痕跡、借金、部屋の残留物を一括クリアします。",
  "macro.lbl.heroine": "対象ヒロイン",
  "macro.lbl.target_actor": "対象キャラ",
  "macro.lbl.aff": "好感度",
  "macro.lbl.mood": "機嫌", // [ORIG]
  "macro.lover.is_public": "公認の恋人にする",
  "macro.lover.is_public_tip": "ONで全員の把握情報に公認恋人ログを同期します",
  "macro.lover.clear_neg": "ネガティブ状態・記憶を消去",
  "macro.lover.sync_housing": "同棲／入居も同時に設定",
  "macro.lover.pc_room": "入居させる屋敷の空き部屋",
  "macro.preg.conceived_day": "受精日",
  "macro.preg.also_lover": "「認識している父親」と公認恋人にする",
  "macro.ntr.intruder": "間男・介入相手",
  "macro.ntr.stage": "陥落段階",
  "macro.ntr.stage_wavering": "⚡ 段階A：心変わり寸前",
  "macro.ntr.stage_fallen": "🔥 段階B：体陥落完了",
  "macro.ntr.dev_tip": "クイックボタンで 0 / 20 / 60 / 100 を切替（一部行為は開発度60以上が必要）",
  "macro.ntr.lodge_with": "相手の部屋へ同棲移動させる",
  "macro.ntr.boost_counts": "浮気・中出しカウントと対応後天素質を付与",
  "macro.ntr.boost_counts_tip": "cheats ≥ 3、creampies ≥ 5 に引き上げ「浮気癖」「中出し好き」を付与します",
  "macro.no_men_hint": "💡 現在同居中の男性キャラがいないため、主人公のみ選択できます。",
  "macro.harem.center": "中心キャラ",
  "macro.harem.pick_heroines": "対象ヒロイン（2名以上選択）",
  "macro.harem.pick_tip": "選択したヒロイン間で黙認リストを自動設定します",
  "macro.harem.btn_all": "すべて選択",
  "macro.pure.mode_lbl": "リセット範囲",
  "macro.pure.mode_history": "体・性交履歴のみ消去（恋愛関係は維持）",
  "macro.pure.mode_factory": "完全初期化（妊娠・後天素質・関係もすべてリセット）",
  "macro.peace.men_hos": "全下宿人の敵対値を0にし脅迫・強制指示を解除",
  "macro.peace.hero_neg": "全ヒロインの冷戦・失恋・怯え・嫉妬・痕跡を消去",
  "macro.peace.debts": "全住人の累積借金と本日未払いを0にする",
  "macro.peace.residuals": "部屋の残留お香と使用済みゴム痕跡を消去",
  "macro.preview.title": "🔍 適用前の変更差分プレビュー",
  "macro.preview.count": "⚡ {n} 件の変更予定",
  "macro.preview.none": "変更なし",
  "macro.preview.invalid": "左側の必須項目を選択してください（ハーレムは2名以上のヒロイン選択が必要です）。",
  "macro.preview.already_match": "✅ 現在のセーブはすでにこのシナリオ設定と一致しています。",
  "macro.preview.effects_title": "⚡ 連動処理・一括クリア項目：",
  "macro.btn_apply": "✨ このシナリオを適用",
  "macro.confirm_apply": "実験的シナリオ「{name}」を適用しますか？（適用前に1回分の復元スナップショットを保存します）",
  "macro.applied_msg": "✅ シナリオ「{name}」を適用しました！一覧で確認するか、上部ボタンで元に戻せます。",
  "macro.eff.sync_public": "全員の把握情報に【{hero} × {actor}】の公認恋人記録を同期",
  "macro.eff.clear_neg": "【{hero}】の対象へのネガティブフラグ・記憶・冷戦／失恋日数を消去",
  "macro.eff.preg_sync": "Day {day} に【{hero} × {actor}】の自覚あり生中出し記録を1件補完（危険日記録と表裏履歴を同期）",
  "macro.eff.ntr_talents": "【{hero}】に「浮気癖」「中出し好き」後天素質を付与",
  "macro.eff.harem_accept": "{n} 名（{names}）に【{actor}】の相互黙認リスト (accepted / smooth) を設定",
  "macro.eff.harem_public": "{n} 組の公認恋人情報を全員へ同期",
  "macro.eff.pure_history": "【{hero}】の全相手の性交履歴・初体験・部位開発・痕跡・カウントを消去",
  "macro.eff.pure_factory": "【{hero}】の妊娠・後天素質・同棲・全相手との好感／関係もすべて初期状態へリセット",
  "macro.eff.peace_men": "全下宿人の敵対値を0にし、脅迫・手引き・狙い指示を解除",
  "macro.eff.peace_hero": "全ヒロインの冷戦・失恋・痕跡・怯え・嫉妬・軽蔑・約束違反を消去",
  "macro.eff.peace_debts": "全ヒロイン・下宿人の借金および本日の未払いを0にリセット",
  "macro.eff.peace_residuals": "部屋の残留お香 (incense) と使用済みゴム (used_condoms) を消去",
  "macro.btn_reset_def": "↺ 既定値へ戻す",
  "macro.item.starter_boost": "💰 序盤資源・能力ブースト",
  "macro.item.caught_drama": "⚡ 修羅場・浮気発覚",
  "macro.desc.starter_boost": "主人公の所持金・能力ランク（体力・行動力連動）・屋敷全改装・所持品＆プレゼントを一括設定（展開＝有効／折畳＝変更なし）。", // [UI]
  "macro.desc.caught_drama": "浮気目撃情報・露見フラグ・関係「喧嘩中／心変わり」・機嫌低下・男キャラ敵対100を一括構築します。",
  "macro.boost.money_on": "所持金を変更",
  "macro.boost.stats_on": "能力・体力・行動力を調整", // [UI]
  "macro.boost.upgrades": "屋敷の改装をすべて解放",
  "macro.eff.boost_upgrades": "未解放の屋敷改装 {n} 件を解放（全 {total} 件コンプリート）",
  "macro.eff.boost_tools": "固定ツール（カメラ1／盗撮3／マスターキー1／指輪1）を上限まで補充", // [UI]
  "macro.drama.victim": "発見者 / 被害側パートナー",
  "macro.drama.intruder": "浮気相手",
  "macro.drama.next_rel": "被害側との関係変化",
  "macro.drama.rel_quarrel": "💢 喧嘩中 (quarrel) にする",
  "macro.drama.rel_wavering": "💜 心変わり (wavering) にする",
  "macro.drama.rel_keep": "現在の関係を維持",
  "macro.drama.add_intel": "発見者へ「浮気現場を直接目撃」情報を追加",
  "macro.drama.cheat_open": "浮気露見フラグ (cheat_open) をON",
  "macro.drama.drop_mood": "機嫌を15に下げ嫉妬・冷戦を3日に設定",
  "macro.drama.max_hos": "男性2名の相互敵対値を100に引き上げ",
  "macro.drama.same_actor_warn": "⚠️ 発見者と浮気相手には別のキャラを選択してください。",
  "macro.eff.drama_intel": "【{victim}】の把握情報に【{intruder} × {hero}】の浮気目撃記録を追加",
  "macro.eff.drama_mood": "【{hero}】から【{victim}】への機嫌を下げ嫉妬・冷戦日数を付与",
  "macro.eff.drama_hos": "【{victim}】と【{intruder}】の相互敵対値を 100 に設定",
  "macro.eff.unlock_estate_titles": "信用 A 屋敷改装に対応する称号 {n} 件を自動解放（+1 点/件）", // [UI]
  "macro.item.housing": "🏠 入居・同棲アレンジ", // [UI]
  "macro.desc.housing": "ヒロインの屋敷・主人公室 (room_pc) 入居、ヒロイン同士の相部屋同棲、下宿人部屋への同棲 (lodge_with)、退去を一括調整し、入居日数・現在地・関係／親密度を自動同期します。", // [UI]
  "macro.housing.mode_lbl": "アレンジ種別", // [UI]
  "macro.housing.mode_pc_room": "💕 主人公と同棲 (room_pc)", // [UI]
  "macro.housing.mode_mansion": "🏠 単独ルーム入居", // [UI]
  "macro.housing.mode_hero_cohab": "👭 ヒロイン同士で同棲", // [UI]
  "macro.housing.mode_man_lodge": "🧑 下宿人と同棲", // [UI]
  "macro.housing.mode_checkout": "🚪 退去・同棲解除", // [UI]
  "macro.housing.target_room": "入居先の部屋", // [UI]
  "macro.housing.partner_hero": "同棲相手のヒロイン", // [UI]
  "macro.housing.partner_man": "同棲相手の下宿人", // [UI]
  "macro.housing.partner_room_note": "💡 相手はすでに【{room}】に居住中のため、同じ部屋へ合流させます。", // [UI]
  "macro.housing.shared_room": "共同入居の部屋（2人まとめて入居）", // [UI]
  "macro.housing.boost_int": "2人の同性親密度を80以上（親友）に引き上げる", // [UI]
  "macro.housing.intimacy_lbl": "同性親密度", // [UI]
  "macro.housing.clear_own": "元の単独ルーム登録を解除（空き部屋の占有を防止）", // [UI]
  "macro.housing.sync_rel_pc": "恋人でない場合は主人公の恋人に設定（好感 ≥ 80）", // [UI]
  "macro.housing.sync_rel_man": "恋人でない場合はその下宿人の恋人に設定（好感 ≥ 80）", // [UI]
  "macro.housing.move_now": "現在地もその部屋へ移動する", // [UI]
  "macro.housing.move_home": "現在地も元の自宅へ戻す", // [UI]
  "macro.eff.housing_hero_cohab": "【{h1}】と【{h2}】を【{room}】で相部屋同棲に設定し、入居日数を同期", // [UI]
  "macro.preg.conceive_mode": "受胎シチュエーション",
  "macro.preg.conceive_mode_tip": "「排卵誘発剤」を選ぶと当日の記録を安全日扱い (believed: normal) にし、使用履歴も補完します",
  "macro.preg.mode_danger": "🩸 通常の危険日中出し",
  "macro.preg.mode_ovul": "💊 排卵誘発剤",
  "macro.eff.preg_ovul_log": "Day {day} に【{hero}】の排卵誘発剤使用履歴を補完",
  "macro.eff.preg_sync_ovul": "Day {day} に【{hero} × {actor}】の排卵誘発剤下での自覚あり中出し記録を1件補完（非危険日扱い・危険日記録と表裏履歴を同期）",
  "macro.preg.unaware_method": "実父の無自覚手段",
  "macro.preg.unaware_method_tip": "実父と認識上の父親が異なる（または不明の）場合、受胎日に実父の無自覚中出し記録を1件だけ裏履歴(all)へ補完します（自覚履歴 aware や好感度には影響しません）",
  "macro.preg.unaw_sleep": "💤 睡眠姦・夜這い (1回)",
  "macro.preg.unaw_drunk": "🍶 泥酔姦 (1回)",
  "macro.eff.preg_ovul_today": "受精日が当日のため、【{hero}】に当日の排卵誘発効果を同時付与",
  "macro.eff.preg_rewrite_condom": "🌀 認識書き換え：【{hero}】の受胎ウィンドウ（Day {minDay}〜{maxDay}）内にある他キャラの自覚中出し／外出し {n} 件（{list}）を「ゴムあり (condom)」へ改記し、履歴を残しつつ7日目の候補混入を防ぎます",
  "macro.eff.preg_unaware_by": "Day {day} に実父【{hero} × {actor}】の無自覚中出し記録を1件補完（{method}・無自覚の危険日記録と裏履歴のみ）",
  "macro.preg.notify_state": "7日以降の報告状態",
  "macro.preg.notify_state_tip": "7日以上で「母乳 (milk)」を自動付与。「対面時の報告待ち」は reveal を ON にし、次回対面時に確認イベントを発生させます（認知して公開／秘密・とぼける・保留を選択可能）。「妊娠報告済み」はイベントをスキップします。",
  "macro.preg.state_reveal": "💬 対面時の報告待ち",
  "macro.preg.state_told": "✅ 妊娠報告済み",
  "macro.eff.preg_reveal_ready": "対面時の報告待ちを有効化：次回対面時に【{hero}】の妊娠報告イベントが発生します（相手が下宿人の場合は二者対面で発生）",
  "macro.eff.preg_unknown_talk": "父親不明時は報告待ちフラグはOFFのまま維持され、次回対面時に【{hero}】の「心当たりがない」会話が発生します",
  "macro.lover.add_first_kiss": "💋 初キスを同時記録",
  "macro.lover.add_first_kiss_tip": "ヒロインにキス記録がない場合のみ表示。現在のセーブ日・時間帯で双方の初キス記録を書き込みます（目撃噂は生成しません）",
  "macro.lover.add_first_sex": "❤️ 初体験を同時記録（ゴムあり）",
  "macro.lover.add_first_sex_tip": "ヒロインに性経験がない場合のみ表示。常にコンドーム着用（危険日中出しなし）で現在の日時に表裏履歴と部位開発を同期します",
  "macro.lover.sex_style": "初体験の経過プリセット",
  "macro.lover.sex_style_tip": "初体験の絶頂・満足度・開発度の基本プリセットを選択（今後の成長余地を残した控えめな設定）",
  "macro.lover.sex_gentle": "🌸 穏やかな初体験",
  "macro.lover.sex_gentle_tip": "絶頂 1・同時絶頂 1・満足度 80・開発度 10・秘所 Lv 1・体位：正常位（ゴムあり）",
  "macro.lover.sex_passionate": "🔥 情熱的な初夜",
  "macro.lover.sex_passionate_tip": "絶頂 3・同時絶頂 2・満足度 160・開発度 20・秘所 Lv 3・体位：正常位（ゴムあり）",
  "macro.eff.lover_first_kiss": "Day {day} ({slot}) に【{hero} × {actor}】の初キス記録を書き込み（表裏 sexlog・kissed）",
  "macro.eff.lover_first_sex": "Day {day} ({slot}) に【{hero} × {actor}】のゴムあり初体験を記録（{style}：絶頂 {org}・同時 {tog}・満足 {sat}、表裏履歴と部位開発を同期）",
  "macro.harem.sync_intimacy": "選択ヒロイン同士の親密度を同期設定", // [UI]
  "macro.harem.sync_intimacy_tip": "ハーレム対象ヒロイン同士の親密度を一括設定します（既定 80・親友）。詰め寄りイベントでの破局リスクを軽減できます", // [UI]
  "macro.harem.intimacy_val": "相互親密度 (既定 80・親友)", // [UI]
  "macro.eff.harem_intimacy": "{n} 名のヒロイン間（計 {pairs} 組）の親密度を {val} に同期設定", // [UI]
  "macro.boost.stats_tip": "ゲーム準拠の E〜S ランクで魅力・性技・隠密・信用・体力（上限＆現在値）・行動力を一括設定（既定 A は信用 A 改装・称号条件に対応）。", // [UI]
  "macro.boost.off_lbl": "変更なし", // [UI]
  "macro.boost.on_lbl": "✓ 有効", // [UI]
  "macro.boost.rank_lbl": "能力ランク (E〜S)", // [UI]
  "macro.boost.rank_summary": "ランク {rank}", // [UI]
  "macro.boost.rank_summary_ap": "ランク {rank}・AP {ap}", // [UI]
  "macro.boost.rank_preview": "魅力/性技/隠密/信用 {stat}・体力 {stamina}/{stamina}・行動力 {ap}", // [UI]
  "macro.boost.ap_override": "行動力の上書き (任意)", // [UI]
  "macro.boost.ap_override_ph": "ランク準拠 ({ap})", // [UI]
  "macro.boost.ap_override_tip": "空欄なら上記ランク準拠 (5〜10)。数値を入力すると現在行動力を直接上書きします", // [UI]
  "macro.boost.items_on": "所持品・プレゼントを補充", // [UI]
  "macro.boost.items_tip": "既定では有効カテゴリを商店上限まで補充。数量指定時は薬・消耗品・プレゼントのみ適用（固定ツールは上限維持）", // [UI]
  "macro.boost.items_summary_cap": "{n}種・上限", // [UI]
  "macro.boost.items_summary_qty": "{n}種・{qty}個", // [UI]
  "macro.boost.items_summary_tools": "固定ツール・上限", // [UI]
  "macro.boost.tools_lbl": "固定上限ツール", // [UI]
  "macro.boost.tools_pill": "🔧 カメラ1 / 盗撮3 / 鍵1 / 指輪1", // [UI]
  "macro.boost.tools_pill_tip": "ゲーム本来の所持上限まで補充（下の数量上書き対象外）", // [UI]
  "macro.boost.adj_cats_lbl": "消耗品・プレゼント種別", // [UI]
  "macro.boost.adj_cats_tip": "ONのカテゴリは既定で上限まで補充。下で数値を入力するとその数に一括設定します", // [UI]
  "macro.boost.cat_drugs": "💊 薬 (7)", // [UI]
  "macro.boost.cat_drugs_tip": "回復薬 9／その他6種（しびれ・媚薬・排卵・忘れ・強精・睡眠）各 3", // [UI]
  "macro.boost.cat_consumables": "🧪 消耗品・お香 (5)", // [UI]
  "macro.boost.cat_consumables_tip": "便箋 9、酒 5、穴あきゴム 9、媚薬香 3、睡眠香 3", // [UI]
  "macro.boost.cat_gifts": "🎁 プレゼント (15)", // [UI]
  "macro.boost.cat_gifts_tip": "全15種プレゼントの上限はすべて 9", // [UI]
  "macro.boost.cat_drugs_short": "薬", // [UI]
  "macro.boost.cat_consumables_short": "消耗品・お香", // [UI]
  "macro.boost.cat_gifts_short": "プレゼント", // [UI]
  "macro.boost.qty_override": "数量の上書き (任意)", // [UI]
  "macro.boost.qty_override_ph": "ゲーム上限準拠", // [UI]
  "macro.boost.qty_override_tip": "空欄なら各アイテムの上限まで補充（既存数は減らしません）。数値入力時は有効カテゴリを一括でその数に設定（固定ツール除く）", // [UI]
  "macro.eff.boost_items_cap": "選択カテゴリ（{cats}）の {n} 種を商店上限まで補充", // [UI]
  "macro.eff.boost_items_override": "選択カテゴリ（{cats}）の {n} 種を {qty} 個に設定", // [UI]
  "macro.item.depart_man": "🚪 下宿人の退去",
  "macro.desc.depart_man": "指定した在籍下宿人を幻想郷から退去させます（gone: true・部屋／目標クリア・他下宿人の敵対削除、恋人／心変わり／喧嘩を ex / faded 化し公認解除；他に在籍恋人がいる場合は stolen_by と reclaim を同期記録）。適用前に影響を確認でき1ステップ復元に対応します。",
  "macro.depart.no_active_men": "現在セーブ内に退去可能な在籍下宿人がいません。",
  "macro.depart.target_man": "退去させる在籍下宿人",
  "macro.depart.lbl_gone": "退去済み (gone)",
  "macro.depart.status_summary": "📌 {name} の現在部屋：{room}｜恋人：{lovers} 名｜同室維持ヒロイン：{kept} 名。退去後は「🚪 退去済み下宿人」へ移り、過去の親密履歴や噂は保持されます。",
  "macro.eff.depart_lovers": "💔 交際中ヒロイン【{names}】（{n} 名）を元恋人へ移行（ex_reason: faded・公認解除・keep_man クリア・rel_sex_base 記録）",
  "macro.eff.depart_reclaim": "🔥 他に在籍恋人がいるため（{list}）、stolen_by / stolen_day・{man} の reclaim = 5・恋敵への敵対 +3 を同期記録",
  "macro.eff.depart_clear_keep_man": "🧹 他相手側の関係に残る {man} 宛ての keep_man 参照をクリア（{list}）",
  "macro.eff.depart_hostility": "🧹 他の下宿人（{names}・計 {n} 名）の敵対テーブルから {man} を削除",
  "macro.eff.depart_kept_rooms": "🏠 自然同室のヒロイン【{names}】は元の部屋（{room}）をそのまま維持",
  "macro.eff.depart_companion": "主人公と {man} の同行状態を解除",
  "macro.eff.unsync_public": "全員から「{hero} × {actor}」の公開恋人情報を削除",
  "macro.eff.harem_unpublic": "{n} 名のヒロインの公開恋人状態を解除し、対応する公開情報を削除",
  "macro.eff.housing_shared_man": "💡 {room} には現在下宿人【{men}】が入居中のため、適用後 {hero} は自然同室（own_rooms 共有）になります",
  "macro.eff.housing_cohab_pc_room_warn": "⚠️ 注意：{h2} は現在「自室 (room_pc)」に居住中のため、適用すると {h1} も主人公の部屋へ入居します（3人同居）",
  "macro.housing.shared_man_note": "💡 {room} には現在下宿人【{men}】が入居中です。この部屋を選ぶと自然同室（own_rooms 共有）になります。",
  "macro.housing.cohab_pc_room_warn": "⚠️ 注意：{h2} は現在「自室 (room_pc)」に居住中のため、適用すると {h1} も主人公の部屋へ入居します（3人同居）。別の客室にしたい場合は先に {h2} の部屋を変更してください。",
  "macro.pure.lbl_drugs": "体内の薬効",
  "macro.pure.lbl_man_follow": "下宿人の追従状態",
  "macro.undo_dirty_tip": "⚠️ このシナリオ適用後に他タブで手動編集が行われています。元に戻すと以降の編集も上書きされます",
  "macro.confirm_undo_dirty": "⚠️ 「{name}」の適用後に他タブで手動編集が行われています。\n\n元に戻すと適用前の状態へセーブ全体が戻り、以降の手動変更もすべて上書きされます。続行しますか？",
  "macro.item.daily_event": "🎉 特殊日付イベント",
  "macro.desc.daily_event": "特殊日付イベント（商店大セール／宴会／火照る日）の作成・予約を行います。当日ロック、単一スロット上書き、対象日デート競合を自動チェックし1ステップ復元に対応します。",
  "macro.event.status_summary": "📌 現在の状態｜今日のイベント：{today}｜予約中イベント：{next}",
  "macro.event.mode_lbl": "発生タイミング",
  "macro.event.mode_next": "📅 未来日を予約 (Day {day}・推奨)",
  "macro.event.mode_today": "☀️ 今日すぐ適用 (Day {day})",
  "macro.event.mode_today_locked": "🔒 今日は既に進行中イベント（{name}）があるため上書き・削除不可",
  "macro.event.type_lbl": "イベント種別",
  "macro.event.day_offset_lbl": "何日後に発生 (+日)",
  "macro.event.day_offset_tip": "現在 Day {curDay}。予約イベントの発生日に書き込みます（実プレイでは通常 +1 日）",
  "macro.event.set_guests_lbl": "宴会の参加ゲストを指定",
  "macro.event.set_guests_tip": "未チェック時はゲーム側の抽選に任せます。チェックすると参加ゲスト一覧を手動設定できます",
  "macro.event.guests_lbl": "宴会の招待ゲスト ({n})",
  "macro.event.heat_lust_lbl": "火照る日の早朝効果を同時適用（全員の性欲 +20）",
  "macro.event.heat_lust_tip": "実機確認：火照る日が早朝に開始すると全ヒロイン・在下宿人の性欲が +20（上限100）されます",
  "macro.event.clear_dates_lbl": "対象日の競合デートを自動削除",
  "macro.event.clear_dates_tip": "チェック時、対象日に競合するデート予定（宴会は夕方以降または招待ヒロインのみ）を自動削除し、1ステップ復元対象に含めます",
  "macro.eff.event_blocked_today": "⛔ 今日は既に進行中イベント【{name}】があるため上書きできません。「未来日を予約」を選択してください。",
  "macro.eff.event_blocked_dup": "ℹ️ 対象日 Day {day} には既に同じイベント【{name}】が予約済みです。",
  "macro.eff.event_overwrite_next": "⚠️ 単一スロット上書き警告：Save v52 の予約イベント枠は1件のみのため、既存の【Day {day} {name}】を上書きします。",
  "macro.eff.event_multi_day_note": "💡 実機では通常前日予告 (+1日) のみ観測されています。+{offset} 日後の挙動は実機にてご確認ください。",
  "macro.eff.event_guests_note": "💡 未来日向けに指定した宴会ゲストは、当日発動時にゲーム側で再抽選される場合があります。",
  "macro.eff.event_heat_lust": "🔥 火照る日の早朝効果を適用：全ヒロイン {heroes} 名と在下宿人 {men} 名の性欲を +20（上限100）。",
  "macro.eff.event_dates_remove": "🧹 対象日の競合デート {n} 件を自動削除します（1ステップ復元可）：{list}",
  "macro.eff.event_dates_warn": "⚠️ 対象日 Day {day} に {n} 件のデート予定があります（保持）：{list}",
  "macro.eff.event_live_warn": "⚠️ 本日進行中の交流があります：{list}（強制中断はしませんがイベント順序にご注意ください）",
  "macro.eff.event_guest_warn": "⚠️ 宴会ゲスト状態注意：{list}",
  "macro.preg.qday_0": "0日 受精当日",
  "macro.preg.qday_6": "6日 明日自覚",
  "macro.preg.qday_7": "7日 自覚",
  "macro.preg.qday_13": "13日 明日出産",
  "macro.preg.days_tip_v2": "有効範囲 0〜13 日（0＝受精当日・7＝自覚と母乳・13＝翌日14日目に出産）",
  "macro.preg.conceived_tip_v2": "妊娠日数と双方向連動します（許容範囲 Day {min}〜Day {max}、妊娠 0〜13 日相当。0 以下で開始前受精も指定可）。",
  "macro.preg.neg_day_warn": "⚠️ 現在の受精日は Day {cDay}（Day 1 以前の開始前受精）です。負の日数記録を避ける場合は Day 1 に変更できます（妊娠日数は {d1Days} 日へ連動）。",
  "macro.preg.btn_set_day1": "↺ Day 1 に設定",
  "macro.preg.non_danger_warn": "⚠️ Day {cDay} は【{hero}】の危険日周期外です（危険日まであと {rem} 日）。通常は排卵誘発剤が必要です。このまま適用すると危険日記録を強制追加し、7日達成時に【{actor}】を父親候補へ強制登録します。",
  "macro.preg.non_danger_warn_unk": "⚠️ Day {cDay} は【{hero}】の危険日周期外です（危険日まであと {rem} 日）。通常は排卵誘発剤が必要です。このまま適用すると危険日記録を強制追加しますが、認識上の父親が不明のため7日達成時の父親候補は空のままになります。",
  "macro.preg.btn_switch_ovul": "💊 排卵誘発剤に変更",
  "macro.preg.btn_align_danger": "📅 危険日に合わせる (Day {day})",
  "macro.preg.lbl_candidates": "妊娠の父親候補リスト",
  "macro.preg.lbl_conceived_how": "無自覚受精の手段",
  "macro.eff.preg_non_danger_force": "⚠️ Day {day} は【{hero}】の危険日周期外（あと {rem} 日）のため、通常中出し維持時は危険日記録を強制追加し、7日達成時に父親候補リスト（{actor}）へ反映します。",

  // ui_tab2_design
  "tab2.talent.on": "✓ 所持",
  "tab2.talent.off": "— 未所持",
  "tab2.jump_char_tip": "クリックで個別編集へ移動",
  "tab2.hero_modal.hint": "💡 【{name}】の先天性格と先天素質を直接調整できます。閉じると元の関係画面に戻ります。",
  "tab2.hero_modal.btn_all": "📊 全ヒロイン横断比較表へ切替 ↗",
  "tab2.hero_modal.card_traits": "🧠 【{name}】9大性格パラメータ・体質",
  "tab2.hero_modal.card_talents": "✨ 【{name}】先天素質スイッチ",
  "tab2.hero_modal.lbl_talents": "先天素質 (複数選択・ホバーで効果表示)",
  "tab2.man_modal.hint": "💡 【{name}】のタイプ・4大能力・好み＆行動6軸・素質を直接調整できます。閉じると元の画面に戻ります。", // [UI]
  "tab2.man_modal.btn_all": "📊 全下宿人横断比較表へ切替 ↗",
  "tab2.man_modal.card_base": "📌 【{name}】基本設定・4大能力",
  "tab2.man_modal.lbl_talents": "所持素質 (複数選択・ホバーで効果表示)",
  "tab2.men_matrix.empty": "現在のセーブには下宿人がいません。",
  "tab2.men_matrix.hint": "💡 各ボタンや素質名にカーソルを合わせると説明が表示されます。見出しのID（例：<code>man1</code>）をクリックすると個別編集へ移動します。",
  "tab2.men_matrix.th_item": "項目 ＼ キャラ",
  "tab2.men_matrix.sec_base": "📌 基本設定・4大ステータス",
  "tab2.men_matrix.row_stats": "4大ステータス", // [UI]
  "tab2.men_matrix.sec_talents": "✨ 下宿人素質 (クリックで切替・ホバーで効果表示)",
  "tab2.hero_matrix.sec_talents": "✨ ヒロイン先天素質スイッチ (クリックで切替)",
  "tab2.man.unknown_axis_tip": "未登録の軸値を検出：{prop} = {val}",
  "tab2.men_matrix.sec_axes_v14": "🎭 好み・行動 6 軸", // [UI]
  "tab2.man_modal.card_axes_v14": "🎭 好み・行動 6 軸と素質",
  "tab2.add_man.badge_count": "👥 現下宿人 {cur} / {max}",
  "tab2.add_man.badge_house": "🏠 屋敷空き {n}",
  "tab2.add_man.badge_nagaya": "🛖 長屋空き {n}",
  "tab2.add_man.house_tip": "屋敷は room_1 から入居するヒロインを避けるため room_5 → room_1 の逆順で割り当てます",
  "tab2.add_man.nagaya_tip": "長屋 1～5 号室（nagaya_room_1 → 5）。プレイヤーはヒロインを直接長屋へ入居させられないため下宿人用に活用できます",
  "tab2.add_man.btn_add": "➕ 下宿人を追加 [実験]",
  "tab2.add_man.btn_tip": "標準初期パネル＆ランダム名で下宿人を 1 人追加し、最小の空き番号と空き部屋を自動配室します（屋敷 room_5→1、満室時は長屋 1→5）", // [UI]
  "tab2.add_man.err_max_men": "現下宿人が上限（{max} 人）に達しています。",
  "tab2.add_man.err_no_room": "屋敷・長屋ともに空き部屋がありません。先にマップで部屋を空けてください。",
  "tab2.add_man.housing_note": "💡 [実験] 追加時は標準初期パネル・ランダム名・最小の空き番号で自動配室（屋敷 room_5→1 ➔ 長屋 1→5）されます。タイプ再抽選や名前変更はデザイン表の「📋 型 / 再抽選」をご利用ください。", // [UI]
  "tab2.add_man.added_msg": "✓ 下宿人「{name}」({key}) を {room} に追加しました（men_seq = {seq}）。下のリストで部屋変更、デザイン表の「📋 型 / 再抽選」で個性調整が可能です。", // [UI]
  "tab2.add_man.modal_title": "⚙️ 下宿人管理（追加・番号並替・部屋変更・削除）[実験]", // [UI]
  "tab2.add_man.btn_open_modal_tip": "下宿人管理ウィンドウを開く（追加・番号並替・空き番詰め・部屋変更・安全削除）", // [UI]
  "tab2.add_man.grp_house_rooms": "屋敷の空き室を指定（room_5 → room_1）",
  "tab2.add_man.grp_nagaya_rooms": "長屋の空き室を指定（1 → 5 号室）",
  "tab2.add_man.session_title": "🆕 今回エディタで追加した下宿人（{n}）",
  "tab2.add_man.session_hint": "今回追加した下宿人のみ番号並替・部屋変更・安全削除が可能です。番号並替は下部の「変更を適用」を押すまで反映されず、確定時に全関係・詳細データへ一括同期されます（既存・退去済みはロック）。", // [UI]
  "tab2.add_man.session_empty": "今回追加した下宿人はまだいません。",
  "tab2.add_man.btn_del_short": "🗑️ 削除",
  "tab2.add_man.btn_del_tip": "今回追加した下宿人を安全に削除（既存下宿人は削除不可）",
  "tab2.add_man.confirm_del": "今回追加した下宿人「{name}」({key}｜{room}) を削除しますか？\n関連する全ヒロインとの関係・敵対データと men_seq も同時に元へ戻します。",
  "tab2.add_man.removed_msg": "🗑️ 今回追加した下宿人「{name}」({key}) を削除し、men_seq を {seq} へ同期しました。",
  "tab2.add_man.btn_fill_gaps": "🔢 空き番を詰める", // [UI]
  "tab2.add_man.btn_fill_gaps_tip": "今回追加した下宿人を現在の並び順で最小の空き番号へ詰めます（既存・退去済み番号はスキップ）", // [UI]
  "tab2.add_man.no_gaps_tip": "現在詰められる空き番号はありません", // [UI]
  "tab2.add_man.show_locked": "既存・退去済み番号を表示 ({n})", // [UI]
  "tab2.add_man.show_locked_tip": "チェックすると元セーブの既存・退去済み下宿人を番号順に混在表示し、使用中ロック番号を確認できます", // [UI]
  "tab2.add_man.tag_existing": "🔒 既存", // [UI]
  "tab2.add_man.tag_gone": "🔒 退去済", // [UI]
  "tab2.add_man.locked_row_tip": "元セーブの既存・退去済み下宿人の番号はロックされており、並替・部屋変更・削除できません", // [UI]
  "tab2.add_man.room_sel_tip": "この新下宿人の入居部屋を変更します（入居済みの部屋は住人名付きで無効表示）", // [UI]
  "tab2.add_man.room_changed_msg": "✓ 下宿人「{name}」({key}) の部屋を {room} に変更しました。", // [UI]
  "tab2.add_man.move_up_tip": "1 つ前の新下宿人と番号を入れ替える", // [UI]
  "tab2.add_man.move_down_tip": "1 つ後の新下宿人と番号を入れ替える", // [UI]
  "tab2.add_man.pending_lock_tip": "先に保留中の番号並替を適用またはリセットしてください", // [UI]
  "tab2.add_man.pending_bar": "⚠️ 未適用の番号変更が {n} 件あります", // [UI]
  "tab2.add_man.btn_apply_order": "✓ 変更を適用", // [UI]
  "tab2.add_man.btn_reset_order": "↺ 並びを戻す", // [UI]
  "tab2.add_man.confirm_apply_order": `以下の {n} 件の下宿人番号変更を適用しますか？

{list}

全ヒロインとの関係・敵対値・部屋・把握情報・詳細ログも一括同期されます。`, // [UI]
  "tab2.add_man.confirm_discard_order": "未適用の番号変更が {n} 件残っています。変更を破棄して閉じますか？", // [UI]
  "tab2.add_man.order_applied_msg": "✓ {n} 件の番号変更を適用し、全データを同期しました（men_seq = {seq}）。", // [UI]
  "tab2.add_man.btn_manage_bar": "⚙️ 下宿人管理 ({cur}/{max})", // [UI]
  "tab2.hero_matrix.title_traits": "🧠 9大性格パラメータ・妊娠しやすさ", // [UI]
  "tab2.hero_matrix.th_hero_traits": "ヒロイン ＼ 性格項目", // [UI]
  "tab2.hero_matrix.th_hero_talents": "ヒロイン ＼ 先天素質", // [UI]
  "tab2.hero_matrix.hint_scale": "💡 バーは左から右へ段階に対応。クリックで即切替、ホバーで詳細表示、列見出しクリックで一時並び替え。", // [UI]
  "tab2.hero_matrix.btn_reset_sort": "↺ 元の順に戻す", // [UI]
  "tab2.hero_matrix.sort_tip": "クリックでこの列を一時並び替え（降順 ➔ 昇順 ➔ 解除）", // [UI]
  "tab2.hero_matrix.btn_full_modal_tip": "このヒロインの詳細設定ウィンドウを開く", // [UI]
  "tab2.hero_matrix.talent_changed_tip": "（セーブ初期値から変更済）", // [UI]
  "tab2.man_modal.lbl_taste_preview": "好み合致プレビュー", // [UI]
  "tab2.man_modal.tip_taste_preview": "現在の好みから対象ヒロインを即時推定（★金枠＝両方合致 ｜ 実線＝性格の好み ｜ 青破線＝状況の好み ｜ 薄破線＝寂しがり体質の潜在対象）", // [UI]
  "tab2.man_modal.taste_potential_lonely": "潜在対象：寂しがり体質（現在 寂しさ < 50）", // [UI]

  // ui_tab2_recruits
  "tab2.recruits.title": "🏢 口入れ屋の募集候補 (現在 {n} 名)", // [UI]
  "tab2.recruits.hint": "💡 項目名やボタンにカーソルを合わせると効果説明が表示されます。",
  "tab2.recruits.btn_add": "➕ デフォルト候補を追加",
  "tab2.recruits.default_name": "新人候補",
  "tab2.recruits.btn_remove": "🗑️ 削除",
  "tab2.recruits.card_title": "候補 #{idx}：{name}",
  "tab2.recruits.lbl_talents": "候補素質 (複数選択・ホバーで説明表示)",
  "tab2.recruits.name_pool": "ハル,マコ,レン,ソラ,リク,ユウ,カイ,ソウタ,ハルト,カナタ,ショウタ,ダイスケ,ケンタ,タクミ,リョウスケ,ケント,ユウト,イツキ,ツバサ,ハヤト,リツ,エイタ,ミナト,アサヒ,ナギ,サク,レイ,ツカサ,アオイ,カエデ",
  "tab2.recruits.mode_tip": "追加・再抽選時に使用するタイプ別の確率ルールを選択",
  "tab2.recruits.mode_random_arch": "🎲 ランダムタイプ（5種バランス）", // [UI]
  "tab2.recruits.mode_chaos": "🌀 完全ランダム（カオス）",
  "tab2.recruits.arch.naive": "🌱 純愛・一途タイプ", // [UI]
  "tab2.recruits.arch.chara": "🥂 チャラ男・ハーレム型", // [UI]
  "tab2.recruits.arch.pushy": "🔥 肉体派・強引タイプ", // [UI]
  "tab2.recruits.arch.femboy": "🎀 穏やか男の娘タイプ", // [UI]
  "tab2.recruits.arch.grower": "📈 成長ポテンシャル型", // [UI]
  "tab2.recruits.btn_reroll": "🎲 再抽選",
  "tab2.recruits.btn_reroll_tip": "名前を維持したまま、選択中のモードでパラメータと素質を再抽選します",
  "tab2.recruits.btn_reroll_name_tip": "パラメータと素質を維持したまま名前のみ再抽選（重複なし循環）",
  "tab2.recruits.tag_customized": "✏️ カスタム",
  "tab2.recruits.dup_badge": "⚠️ 名前重複",
  "tab2.recruits.dup_tip": "重複対象：{who}",
  "tab2.recruits.dup_pc": "主人公と重複",
  "tab2.recruits.dup_man": "下宿人「{name}」と重複",
  "tab2.recruits.dup_cand": "候補 #{idx} と重複",
  "tab2.recruits.roster_name_ph": "セット名を入力...",
  "tab2.recruits.roster_default_name": "セット #{idx} ({n}名)",
  "tab2.recruits.roster_save": "💾 現在の候補を保存",
  "tab2.recruits.roster_empty_save": "保存できる候補者がいません。",
  "tab2.recruits.roster_overwrite_confirm": "「{name}」は既に存在します。上書き保存しますか？",
  "tab2.recruits.roster_select_empty": "（保存済みセットなし）",
  "tab2.recruits.roster_opt_fmt": "📦 {name} ({n}名)",
  "tab2.recruits.roster_load": "📂 上書き読込",
  "tab2.recruits.roster_append": "➕ 追加読込",
  "tab2.recruits.roster_del": "🗑️ 削除",
  "tab2.recruits.roster_del_confirm": "保存セット「{name}」を削除しますか？",
  "tab2.recruits.roster_dup_confirm": "{n} 名の名前が重複しています（{names}）。\n重複した候補の名前を自動でランダム変更しますか？\n（「キャンセル」で元の名前を維持し警告を表示します）",
  "tab2.recruits.v14_disabled_banner": "⚠️ <strong>体験版 ver 0.5 / 0.51 注意</strong>：人里の口入れ屋では途中からの下宿人募集が停止中です（新規開始時の 0～1 人のみ）。このタブはセット保存や製品版向けに残しています。", // [UI]

  // ui_blueprint
  "bp.starter.hero_pure": "🕊️ 純情一途型（高ガード／難攻略）",
  "bp.starter.hero_active": "🔥 積極・高性欲型（誘いやすい／開放的）",
  "bp.starter.hero_needy": "🥺 依存・束縛型（寂しがり／嫉妬深い）",
  "bp.name_ph": "テンプレート名...",
  "bp.default_man_name": "男キャラ型 #{idx}",
  "bp.default_hero_name": "ヒロイン型 #{idx}",
  "bp.btn_save": "💾 テンプレ保存",
  "bp.overwrite_confirm": "「{name}」は既に存在します。上書きしますか？",
  "bp.select_empty": "（保存済みテンプレなし）",
  "bp.btn_apply": "📥 適用",
  "bp.apply_name": "名前も一緒に適用",
  "bp.btn_del": "🗑️ 削除",
  "bp.del_confirm": "テンプレート「{name}」を削除しますか？",
  "bp.btn_export_all": "📤 一括出力",
  "bp.btn_export_all_tip": "すべての男女テンプレートと募集セットを JSON でバックアップ出力します",
  "bp.btn_import_all": "📥 一括読込",
  "bp.btn_import_all_tip": "JSON バックアップからテンプレートと募集セットを読み込みます（同名は上書き）",
  "bp.import_invalid": "ファイル形式が一致しません。本ツールで出力したバックアップ JSON を選択してください。",
  "bp.import_ok": "読み込み完了！男キャラ型 {man} 件、ヒロイン型 {hero} 件、募集セット {roster} 件を取り込みました。",
  "bp.btn_open_modal": "📋 テンプレ",
  "bp.hero_modal_title": "📋 【{name}】ヒロインテンプレート",
  "bp.hero_modal_hint": "💡 【{name}】の性格・先天素質を専用または汎用テンプレートとして保存・適用できます（後天素質は維持されます）。",
  "bp.man_modal_title": "📋 【{name}】下宿人テンプレート・再抽選", // [UI]
  "bp.man_modal_hint": "💡 【{name}】の基本設定・4大能力・6軸・素質をテンプレート保存／適用できるほか、タイプ別に再抽選して差分確認後に適用できます。", // [UI]
  "bp.recruit_modal_title": "📋 候補【{name}】下宿人テンプレート・再抽選", // [UI]
  "bp.recruit_modal_hint": "💡 この候補を下宿人テンプレートとして保存・適用、またはタイプ別に再抽選プレビューできます（候補には独立4能力がないため自動変換されます）。", // [UI]
  "bp.scope_universal": "全ヒロイン共通にする",
  "bp.scope_universal_tip": "未チェック：このヒロイン専用／チェック：全ヒロインで選択可能",
  "bp.group_custom": "📌 カスタムテンプレート",
  "bp.group_starters": "✨ サンプルテンプレート（読取専用）",
  "bp.group_hero_exclusive": "🎀 {name}専用テンプレート",
  "bp.group_hero_universal": "🌐 全ヒロイン共通テンプレート",
  "bp.group_hero_readonly": "🔒 {name} 初期設定・セーブ（読取専用）",
  "bp.group_save_orig": "💾 現在セーブ（読取専用）",
  "bp.opt_default_fmt": "🔒 [初期] {name}",
  "bp.opt_orig_fmt": "💾 [セーブ] {name}",
  "bp.readonly_del_tip": "サンプル・初期設定・セーブのテンプレートは削除できません（適用後に別名保存できます）",
  "bp.preview.title": "🔍 テンプレート比較プレビュー",
  "bp.preview.same": "✅ 現在の設定と一致",
  "bp.preview.diff_count": "⚡ {n} 件の差異",
  "bp.preview.talents": "素質の変化",
  "bp.preview.no_talents": "（なし）",
  "bp.preview.empty": "プレビューできるテンプレートがありません",
  "bp.btn_open_man_modal": "📋 型 / 再抽選", // [UI]
  "bp.reroll.title": "🎲 タイプ別再抽選：", // [UI]
  "bp.reroll.btn_roll": "🎲 再抽選プレビュー", // [UI]
  "bp.reroll.chk_stats": "4大能力も含む", // [UI]
  "bp.reroll.btn_apply": "✓ 再抽選を適用", // [UI]
  "bp.reroll.btn_cancel": "↺ テンプレ比較へ戻す", // [UI]
  "bp.reroll.preview_badge": "🎲 再抽選プレビュー", // [UI]
  "bp.reroll.btn_roll_name": "🎲 名前のみ再抽選", // [UI]
  "bp.reroll.btn_roll_name_tip": "重複しないランダムな新名前のみを下のプレビューに反映します（他パラメータ維持・確認後に適用）", // [UI]
  "bp.reroll.chk_name": "名前もランダム変更", // [UI]
  "bp.reroll.name_preview_title": "🎲 ランダム改名プレビュー", // [UI]
  "bp.preview.revert_item_tip": "この項目を元に戻す（変更しない）", // [UI]
  "bp.preview.revert_talent_tip": "クリックでこの素質変更を取り消す（現在維持）", // [UI]
  "bp.preview.no_changes_tip": "現在の設定と完全に一致しているため適用不要です", // [UI]
  "bp.reroll.chk_talents": "素質も再抽選", // [UI]
  "bp.preview.sec_base": "📌 基本設定", // [UI]
  "bp.preview.sec_stats": "📊 4大ステータス", // [UI]
  "bp.preview.sec_axes": "🎭 好みと行動6軸", // [UI]
  "bp.preview.sec_hero_traits": "🧠 性格パラメータ・体質", // [UI]
  "bp.preview.sec_skipped_note": "（未選択・現在維持）", // [UI]
  "bp.preview.unlock_all": "🔓 すべて解除 ({n})", // [UI]
  "bp.preview.lock_reroll_tip": "現在のプレビュー値をロック（次回再抽選時に維持）", // [UI]
  "bp.preview.unlock_reroll_tip": "ロック中：次回再抽選時に維持されます（クリックで解除）", // [UI]
  "bp.preview.lock_tpl_tip": "現在値を保護（テンプレート適用時にスキップ）", // [UI]
  "bp.preview.unlock_tpl_tip": "現在値を保護中（クリックで解除しテンプレート値を適用）", // [UI]
  "bp.preview.inactive_lock_tip": "この項目グループは未選択のため現在値が維持されます", // [UI]
  "bp.preview.lock_talent_tip": "必須ロック：次回再抽選時にこの素質を必ず残す", // [UI]
  "bp.preview.unlock_talent_tip": "必須ロック中（クリックで解除）", // [UI]
  "bp.preview.lock_talent_rem_tip": "この素質を復元して必須ロック（次回再抽選でも維持）", // [UI]
  "bp.reroll.apply_tpl_disabled_tip": "現在は再抽選プレビュー中です。下の「✓ 再抽選結果を適用」を使うか「↺ テンプレ比較に戻る」を押してください",

  // ui_tab3_history
  "tab3.need_save": "先にメインセーブ (save_*.json) を読み込んでください。",
  "tab3.btn_expand": "▸ 展開",
  "tab3.btn_collapse": "▾ 折りたたむ",
  "tab3.btn_delete": "🗑️ 削除",
  "tab3.day_slot": "Day {day} ({slot})",
  "tab3.sex.pick_hero": "🎀 性交履歴を監査・編集するヒロインを選択",
  "tab3.sex.ledger_title": "📊 【{name}】相手別の性交総計と個別クリア",
  "tab3.sex.btn_wipe_all": "🧹 このヒロインの全相手履歴をリセット（純潔化）",
  "tab3.sex.confirm_wipe_all": "【{name}】のすべての男性との性交・キス・中出し記録を完全に消去しますか？",
  "tab3.sex.th_actor": "相手",
  "tab3.sex.th_kissed": "キス済",
  "tab3.sex.th_sex": "性交回数",
  "tab3.sex.th_consensual": "合意回数",
  "tab3.sex.th_creampie": "中出し回数",
  "tab3.sex.th_cheat": "浮気回数",
  "tab3.sex.th_max_sat": "最高満足度",
  "tab3.sex.th_clean": "個別クリア操作",
  "tab3.sex.btn_wipe_both": "両方全消去",
  "tab3.sex.btn_wipe_aware": "記憶のみ消去",
  "tab3.sex.detail_title": "🔞 個別性交スナップショットの閲覧・編集",
  "tab3.sex.mode_all": "📖 客観的事実ログ (sexlog.all)",
  "tab3.sex.mode_aware": "🧠 ヒロインの主観記憶ログ (sexlog.aware)",
  "tab3.sex.detail_empty": "このログ ({mode}) には個別記録がありません。",
  "tab3.sex.actor_sub": "相手：{actor}（直近 {n} 件を保持）",
  "tab3.sex.rec_meta": "📍 <strong>{room}</strong> ｜ 関係: <code>{rel}</code> ｜ 主導: <code>{inv}</code>",
  "tab3.sex.inv_her": "ヒロインから",
  "tab3.sex.inv_him": "男性から",
  "tab3.sex.btn_del_rec": "🗑️ この記録を削除",
  "tab3.sex.flag_cheat": "浮気",
  "tab3.sex.flag_condom": "実際はゴム有",
  "tab3.sex.flag_bel_condom": "ゴム有と認識",
  "tab3.sex.flag_drunk": "泥酔",
  "tab3.sex.flag_forced": "強要", // [ORIG]
  "tab3.sex.flag_coerced": "脅迫",
  "tab3.sex.flag_sleeping": "睡眠姦",
  "tab3.sex.flag_hypno": "催眠",
  "tab3.sex.flag_paid": "金銭取引",
  "tab3.sex.num_inside": "中出し数",
  "tab3.sex.num_holed": "穴あきゴム",
  "tab3.sex.num_orgasms": "絶頂回数",
  "tab3.sex.num_faints": "気絶回数",
  "tab3.sex.num_pct": "快感%",
  "tab3.sex.num_sat": "満足度",
  "tab3.intel.title": "🕵️ キャラが把握している目撃・弱み・秘密 (複数条件フィルタ + ソート)",
  "tab3.intel.all_holder": "すべての所持者",
  "tab3.intel.all_actor": "すべての行為者 (A)",
  "tab3.intel.all_about": "すべての対象 (B)",
  "tab3.intel.all_kind": "すべての種別 (C)",
  "tab3.intel.all_source": "すべての情報源 (D)",
  "tab3.intel.lbl_holder": "所持者",
  "tab3.intel.lbl_actor": "行為者 (A)",
  "tab3.intel.lbl_about": "対象 (B)",
  "tab3.intel.lbl_kind": "イベント種別 (C)",
  "tab3.intel.lbl_source": "情報源 (D)",
  "tab3.intel.lbl_sort": "並び替え",
  "tab3.intel.sort_desc": "日数：新しい順",
  "tab3.intel.sort_asc": "日数：古い順",
  "tab3.intel.sort_holder": "所持者順",
  "tab3.intel.row_html": "<span class=\"badge-day\">Day {day}</span> <strong>[{holder}]</strong> が把握：<strong>{actor}</strong> → <strong>{about}</strong> <code>[{kind}]</code>（情報源：{src}）",
  "tab3.intel.empty": "条件に一致する情報はありません。",
  "tab3.rumor.title": "🗣️ 人里の噂データベース (flags.town_rumors)",
  "tab3.rumor.row_html": "<span class=\"badge-day\">Day {day}</span> 噂：<strong>{actor}</strong> と <strong>{about}</strong> <code>[{kind}]</code>（拡散度：{power}）",
  "tab3.rumor.empty": "現在、人里の噂はありません。",
  "tab3.drug.title": "💊 薬・お香の使用履歴 (pc.drug_log — 計 {n} 件)",
  "tab3.drug.btn_clear": "🗑️ 使用履歴をすべて消去",
  "tab3.drug.confirm_clear": "計 {n} 件の薬・お香の使用履歴をすべて消去しますか？",
  "tab3.drug.empty": "薬やお香の使用履歴はありません。",
  "tab3.drug.unknown": "不明な薬",
  "tab3.drug.via_incense": "お香",
  "tab3.drug.via_direct": "直接投与",
  "tab3.drug.row_html": "<span class=\"badge-day\">{daySlot}</span> 対象：<strong>{actor}</strong> ｜ 薬：<code>{drug}</code> ｜ 経路：{via}",
  "tab3.tl.title": "📜 屋敷の主要な関係変化年表",
  "tab3.tl.all_char": "すべての関連キャラ",
  "tab3.tl.ev_end": "🏆 ルート／エンディング達成：<code>{key}</code>",
  "tab3.tl.ev_kiss": "💋 <strong>{name}</strong> のファーストキス相手：{actor}",
  "tab3.tl.ev_sex": "❤️ <strong>{name}</strong> の初体験相手：{actor}",
  "tab3.tl.ev_child": "👶 <strong>{name}</strong> が出産（実父：{actor}）",
  "tab3.tl.lbl_char": "関連キャラ",
  "tab3.tl.lbl_type": "種別",
  "tab3.tl.lbl_sort": "並び替え",
  "tab3.tl.type_all": "すべて",
  "tab3.tl.type_end": "🏆 達成",
  "tab3.tl.type_kiss": "💋 初キス",
  "tab3.tl.type_sex": "❤️ 初体験",
  "tab3.tl.type_child": "👶 出産",
  "tab3.tl.sort_asc": "古い順",
  "tab3.tl.sort_desc": "新しい順",
  "tab3.tl.empty": "条件に一致するイベントはありません。",
  "tab3.dlg.title": "📖 既読セリフ・イベントテキスト図鑑 (計 {n} 件)",
  "tab3.dlg.btn_add_rule": "➕ キーワード条件を追加",
  "tab3.dlg.btn_clear": "🗑️ セリフ図鑑を消去",
  "tab3.dlg.clear_tip": "flags.text_days を空にします（ファイル軽量化・既読リセット）",
  "tab3.dlg.confirm_clear": "計 {n} 件の既読セリフ記録 (flags.text_days) をすべて消去しますか？",
  "tab3.dlg.logic_and": "AND (すべて含む)",
  "tab3.dlg.logic_or": "OR (いずれか含む)",
  "tab3.dlg.logic_not": "NOT (含まない)",
  "tab3.dlg.kw_placeholder": "キーワード #{idx} を入力（例：キス、危ない日、{man}）...",
  "tab3.sex.th_unaware": "無自覚",
  "tab3.sex.th_unaware_tip": "本人が覚えていない回数（unaware_sex_count／忘れ薬後も残存）",
  "tab3.sex.first_kiss_lbl": "💋 初キス",
  "tab3.sex.first_sex_lbl": "❤️ 初えっち",
  "tab3.drug.via_meal": "食事", // [UI]
  "tab3.drug.via_feed": "飲ませる", // [UI]
  "tab3.sex.del_rec_tip": "この直近スナップショットのみ削除します（累計回数には影響しません）",
  "tab3.dlg.empty": "現在の検索条件に一致する再生済みセリフがありません。",
  "tab3.dlg.truncated": "一致した全 {total} 件中、最新 {shown} 件のみ表示しています。キーワードを追加して絞り込んでください。",
  "tab3.drug.via_tea": "お茶", // [UI]

  // ui_tab3_diff
  "diff.title": "🔍 2つのセーブ差分比較 (Save Diff)",
  "diff.hint": "💡 既定で編集中のセーブがスロット B に入ります。比較したい旧セーブをスロット A へドラッグするだけで差分を表示できます（書き戻しを解除しない限り読取専用）。",
  "diff.btn_unlock_edit": "🔓 差分書き戻し解除 [実験]",
  "diff.btn_lock_edit": "🔒 読取専用へ戻す",
  "diff.unlock_tip": "有効にすると編集中のセーブに対して個別項目の復元が行えます（上部の「すべて元に戻す」で復元可能）",
  "diff.unlock_need_cur": "差分書き戻しを使うには、どちらか一方に編集中のセーブをセットしてください",
  "diff.slot_a_title": "🅰️ 比較元の旧セーブ (Before)",
  "diff.slot_b_title": "🅱️ 比較先の新セーブ (After)",
  "diff.btn_pick_file": "📂 選択",
  "diff.btn_use_cur": "📌 現在セーブ",
  "diff.btn_swap": "⇄ 入替",
  "diff.slot_empty": "save_*.json をドラッグ＆ドロップ、または右上で選択",
  "diff.warn_order": "⚠️ 旧セーブ A（Day {dayA}）が新セーブ B（Day {dayB}）より進んでいます。入れ替えをおすすめします。",
  "diff.edit_banner": "⚠️ <strong>差分書き戻し有効中</strong>：「↶」を押すとスロット {cur}（編集中セーブ）の該当項目をスロット {other} の値へ変更します。⚠️ 付きの連動項目（妊娠・性交ログ・自室など）は個別画面やシナリオ機能での調整を推奨します。",
  "diff.need_two_files": "📂 1～2 件の save_*.json をここまたは上のスロットへドラッグして、「旧セーブ A」と「新セーブ B」を読み込むと差分を比較します",
  "diff.err_too_many_files": "セーブ差分比較は一度に 1～2 件のファイルのみ対応しています。\n複数セーブの推移を見る場合は「🏆 戦況ランク・推移」下部の折れ線グラフをご利用ください。",
  "diff.sum_title": "📰 動的ステータス変化の要約（計 {n} 件）",
  "diff.sum_shown_of": "📰 動的ステータス変化の要約（表示 {shown} / 計 {total} 件）",
  "diff.char_all": "すべてのキャラ",
  "diff.search_ph": "キャラ・項目・値で絞り込み...",
  "diff.btn_copy_sum": "📋 要約をコピー",
  "diff.btn_copied": "✅ コピー済",
  "diff.cat_all_btn": "すべて選択",
  "diff.noise_small": "微小変化を除外 (|Δ|<5)",
  "diff.noise_daily": "日常資源を非表示 (所持金/道具/性欲/機嫌)",
  "diff.noise_major_only": "重要イベントのみ",
  "diff.sum_empty": "主要なプレイデータに変化はありません。",
  "diff.filter_empty": "現在のフィルタ条件に一致する差分はありません。",
  "diff.sec_general": "🕒 時間・主人公能力・所持品",
  "diff.sec_relations": "💞 関係・好感度・同性親密・敵対値",
  "diff.sec_body": "🎀 性交実績・部位開発・妊娠・素質",
  "diff.sec_behind": "🕵️ 裏の動き（把握情報・噂・痕跡・同棲・借金）",
  "diff.btn_revert_a": "↶ Aへ戻す",
  "diff.btn_apply_b": "↶ Bを適用",
  "diff.risk_linked_tip": "高連動項目：単独で書き換えると不整合が起きる可能性があります。専用編集画面またはシナリオ機能をご利用ください",
  "diff.confirm_risky_write": "この項目は他データと強く連動しています（妊娠・性交ログ・自室・素質など）。単独で書き換えてもよろしいですか？",
  "diff.sum.time_shift": "時間経過",
  "diff.sum.item": "アイテム増減",
  "diff.sum.upgrade_add": "屋敷改装を追加",
  "diff.sum.upgrade_rem": "屋敷改装を解除",
  "diff.sum.tiff": "小さな揉め事 (tiff_day)",
  "diff.sum.hostility": "敵対値",
  "diff.sum.intimacy_delta": "性交実績の変化",
  "diff.sum.danger_add": "危険日ログ追加",
  "diff.sum.talent_add": "素質を獲得",
  "diff.sum.talent_rem": "素質を喪失",
  "diff.sum.man_joined": "新下宿人が入居",
  "diff.sum.intel_add": "把握情報が増加",
  "diff.sum.rumor_add": "人里の噂が発生",
  "diff.copy_header": "セーブ差分要約：{fileA} ➔ {fileB}",
  "diff.copy_time_fmt": "日時：{timeA} ➔ {timeB}｜表示 {n} 件",
  "diff.sum.danger_rem": "危険日記録を削除",
  "diff.sum.man_removed": "下宿人を削除",
  "diff.sum.intel_rem": "把握情報を削除",
  "diff.sum.rumor_rem": "人里の噂を削除",
  "diff.err_cross_run_missing": "⚠️ 現在の本体セーブに対象「{target}」が存在しないため、別周回データの破損防止として書き戻しを中止しました。",
  "diff.sum.spy_shots_chg": "盗撮一時保存記録",
  "diff.sum.event_today_chg": "当日の特殊日付イベント",
  "diff.sum.event_next_chg": "予約済み特殊日付イベント",

  // ui_tab4_map_rules
  "tab4.rules.card_save_info": "🕒 セーブ情報・バージョン・乱数シード",
  "tab4.rules.save_info_hint": "⚠️ 警告：version はゲーム本体と一致させる必要があります（ver 0.5 / 0.51 は 52）。不用意に変更しないでください。",
  "tab4.rules.saved_at": "保存日時",
  "tab4.rules.version": "⚠️ セーブバージョン",
  "tab4.rules.version_tip": "警告：ver 0.5 / 0.51 は 52",
  "tab4.rules.day": "現在の日数",
  "tab4.rules.slot": "現在の時間帯",
  "tab4.rules.tick": "時間帯内の行動数",
  "tab4.rules.tick_tip": "同じ時間帯に実行した行動回数。増えるほど他NPCの交流・関係が進みやすい",
  "tab4.rules.rng_seed": "乱数シード",
  "tab4.rules.rng_seed_tip": "進行に応じて変化します（参考値）",
  "tab4.rules.rng_state": "乱数ステート",
  "tab4.rules.rng_state_tip": "乱数生成器の内部状態",
  "tab4.rules.card_rules": "⚖️ ゲーム規則設定",
  "tab4.rules.v52_removed_hint": "💡 体験版 ver 0.5 / 0.51（Save v52）では旧版の消費なし行動・体力・判定上書きが「🏅 称号・心得 ➔ 🎲 番外」（kokoroe_levels）へ移動され、規則欄には難易度と宝珠保持日数のみ残っています。", // [UI]
  "tab4.rules.orb_days": "宝珠の保持日数",
  "tab4.rules.difficulty": "難易度",
  "tab4.rules.card_debt": "💰 住人の生活費借金・未払い一覧",
  "tab4.rules.debt_row_lbl": "{name} (累積 / 本日)",
  "tab4.rules.debt_row_tip": "左：累積借金 (owed) ／ 右：本日の未払い (unpaid_today)",
  "tab4.rules.owed_tip": "累積借金",
  "tab4.rules.unpaid_tip": "本日の未払い",
  "tab4.rules.card_cleanup": "🧪 現場残留フラグ・ログ消去",
  "tab4.rules.btn_clear": "クリア",
  "tab4.rules.count_places": "{n} 箇所",
  "tab4.rules.count_items": "{n} 件",
  "tab4.rules.incense": "部屋の残留お香",
  "tab4.rules.incense_tip": "部屋に残っている睡眠香・媚薬香の効果を消去",
  "tab4.rules.used_condoms": "使用済みゴム痕跡",
  "tab4.rules.used_condoms_tip": "部屋に残っている使用済みゴムの証拠を消去",
  "tab4.rules.log": "メイン画面メッセージ履歴",
  "tab4.rules.log_tip": "メイン画面のスクロールログを消去",
  "tab4.rules.men_log": "NPC行動ログ",
  "tab4.rules.men_log_tip": "下宿人の行動ログを消去",
  "tab4.map.no_chars_zone": "このエリアにキャラなし",
  "tab4.map.btn_to_world": "🗺️ 幻想郷全体マップへ切替",
  "tab4.map.page_title": "🗺️ 幻想郷全体マップ・居住割り当て",
  "tab4.map.cols_btn": "{n} 列",
  "tab4.map.btn_residents": "🛎️ 住人の入居 / 退去管理",
  "tab4.map.modal_residents_title": "🛎️ 屋敷・長屋の住人 入居 / 退去管理",
  "tab4.map.legend_html": "💡 <strong>状態アイコン</strong>：<code>💕</code>性交中 ｜ <code>☕</code>デート中 ｜ <code>💤</code>就寝/鎮静 ｜ <code>🛁</code>入浴中 ｜ <code>💓</code>自慰中 ｜ <code>🌌</code>夜の散歩中 ｜ <code>👙</code>全裸 ｜ <code>🍺1~3</code>酔い段階 ｜ <code>🔮</code>宝珠 ｜ <code>📷</code>盗撮カメラ ｜ <code>🔒</code>施錠中（上部の全体マップをクリックすると該当エリアへスクロールします）。",
  "tab4.map.modal_map_title": "🗺️ 幻想郷マップ＆屋敷・長屋見取り図（現在地・自室割り当て）",
  "tab4.map.modal_hint_zone": "💡 現在エリアの詳細見取り図を表示中。右下のボタンから全体マップへ切り替えられます。",
  "tab4.map.modal_hint_world": "💡 全体マップ上のエリアをクリックすると、そのエリアの詳細見取り図を表示します。",
  "tab4.map.sleep_btn_tip": "この部屋の永住者設定または退去処理",
  "tab4.map.modal_room_title": "🏠 【{title}】住人・自室設定",
  "tab4.map.residents_bar": "住人：{names}",
  "tab4.map.move_placeholder": "🚶 移動...",
  "tab4.map.grp_pc": "👤 主人公",
  "tab4.map.grp_hero": "🎀 ヒロイン",
  "tab4.map.grp_man": "🧑 下宿人",
  "tab4.map.room_modal_hint": "【{title} ({id})】の住人割り当てや「退去」を行います。", // [UI]
  "tab4.map.hero_res_since": "<strong>{name}</strong>（Day {day} から入居）",
  "tab4.map.btn_checkout": "🚪 退去させる",
  "tab4.map.man_res_lbl": "<strong>{name}</strong>（下宿人）",
  "tab4.map.btn_unset_room": "🚪 自室を解除",
  "tab4.map.lodge_suffix": "{name}(同棲)",
  "tab4.map.hero_lodge_lbl": "<strong>{name}</strong>（【{man}】と同棲中）",
  "tab4.map.btn_unlodge": "💔 同棲解除",
  "tab4.map.room_empty": "現在この部屋を自室にしているキャラはいません。", // [UI]
  "tab4.map.btn_assign": "➕ この部屋へ入居させる",
  "tab4.map.th_char": "キャラ",
  "tab4.map.th_own_room": "現在の自室",
  "tab4.map.mgr_stat_house": "🏠 屋敷 使用 {used}/{total}（空 {free}）", // [UI]
  "tab4.map.mgr_stat_nagaya": "🛖 長屋 使用 {used}/{total}（空 {free}）", // [UI]
  "tab4.map.mgr_stat_cohab": "💞 同棲中：{n} 名", // [UI]
  "tab4.map.mgr_summary_tip": "プルダウンの括弧内は現在の住人。ヒロイン同士で同室を選ぶと相部屋同棲になります。", // [UI]
  "tab4.map.mgr_sec_hero": "🎀 ヒロインの住処・同棲（{n} 名）", // [UI]
  "tab4.map.mgr_sec_man": "🧑 現存下宿人の寝室（{n} 名）", // [UI]
  "tab4.map.th_status": "現在の状態", // [UI]
  "tab4.map.th_action": "操作", // [UI]
  "tab4.map.th_lodgers": "同棲ヒロイン", // [UI]
  "tab4.map.status_pc_cohab": "💕 主人公と同棲", // [UI]
  "tab4.map.status_hero_cohab": "👭 【{names}】と同棲", // [UI]
  "tab4.map.status_resident": "🏠 入居中", // [UI]
  "tab4.map.status_man_lodge": "🧑 【{man}】と同棲", // [UI]
  "tab4.map.status_outside": "— 自宅住まい", // [UI]
  "tab4.map.btn_unlock_all": "🔓 すべて解錠 ({n})", // [UI]
  "tab4.map.btn_unlock_all_tip": "現在施錠されているすべての部屋を解錠します", // [UI]
  "tab4.map.lock_btn_locked_tip": "施錠中／クリックで解錠", // [UI]
  "tab4.map.lock_btn_unlocked_tip": "未施錠（施錠可能な部屋）／クリックで施錠", // [UI]
  "tab4.map.home_owner_stay": "🎀 {name}（自室）", // [UI]
  "tab4.map.home_owner_moved": "🎀 {name}（転居済）", // [UI]
  "tab4.map.status_home_room": "自宅（{room}）", // [UI]
  "tab4.map.btn_move_nagaya": "🛖 長屋へ移動",
  "tab4.map.btn_move_nagaya_tip": "下宿人を長屋の空き部屋へ移動します（left_manor と当日 since_day を記録、同室ヒロインは元の屋敷部屋を維持）",
  "tab4.map.btn_invite_mansion": "🏠 屋敷へ戻す",
  "tab4.map.btn_invite_mansion_tip": "長屋の下宿人を屋敷の客室へ戻します（left_manor と since_day は維持、5室満室時は称号を自動同期）",
  "tab4.map.confirm_unset_unlodge": "下宿人【{man}】には同棲中のヒロイン（{names}）がいます。部屋を解除すると同棲状態も解除されます。続行しますか？",
  "tab4.map.status_man_cohab": "🧑 【{names}】と同室",
  "tab4.rules.special_events": "特殊日付イベント",
  "tab4.rules.btn_view_events": "📅 イベント確認",
  "tab4.rules.event_today_tag": "{icon} 今日：{name}",
  "tab4.rules.event_next_tag": "{icon} Day {day}：{name}",
  "tab4.rules.event_none": "イベントなし",

  // ui_tab5_collection
  "tab5.orb.unknown_man": "不明な男性",
  "tab5.orb.modal_title": "🔮 記憶の宝珠を編集 — Day {day} ｜ {hero} × {man}",
  "tab5.orb.ext_progress": "📦 周回持ち帰り宝珠庫 ({file}｜計 {n}/10 個)",
  "tab5.orb.ext_single": "💎 長期保存された独立宝珠 ({file})",
  "tab5.orb.ext_default": "💎 外部宝珠エディタ（orbs/*.json 長期保存・progress.json 持ち帰り宝珠の読込／編集）",
  "tab5.orb.err_ext_fmt": "ファイル形式が一致しません。orbs/ フォルダ内の 1_orb*.json、または progress.json を選択してください。",
  "tab5.orb.err_json": "JSON 解析エラー：{err}",
  "tab5.orb.btn_load_ext": "📂 orbs/*.json または progress.json を読込",
  "tab5.orb.btn_export_prog": "💾 progress.json を出力",
  "tab5.orb.btn_export_single_ext": "💾 この独立宝珠を出力",
  "tab5.orb.btn_close_ext": "✕ 外部ファイルを閉じる",
  "tab5.orb.ext_hint": "💡 <strong>宝珠の3層保存仕様</strong>：マップ上に浮かぶ宝珠は <code>save_*.json</code>（下に表示）、回収後は <code>progress.json</code>（最大10個）、長期保存すると <code>orbs/1_orb*.json</code>（最大50個）に保存されます。直接ドラッグ＆ドロップで編集可能です。",
  "tab5.orb.result_banner": "💬 リザルト評価：{text}",
  "tab5.orb.prog_empty": "この progress.json には持ち帰り宝珠がありません。",
  "tab5.orb.confirm_del_prog": "この宝珠を progress.json から削除しますか？",
  "tab5.orb.map_title": "🔮 現在のセーブ・マップ上に浮かぶ宝珠 (計 {n} 個)",
  "tab5.orb.alert_import_ok": "{n} 個の記憶の宝珠をマップにインポートしました。",
  "tab5.orb.alert_import_fail": "ファイル形式が一致しません。有効な宝珠データが見つかりませんでした。",
  "tab5.orb.err_import_json": "宝珠 JSON の解析に失敗しました：{err}",
  "tab5.orb.btn_import": "📥 宝珠をマップへインポート",
  "tab5.orb.btn_clear_map": "🗑️ マップの宝珠を全消去",
  "tab5.orb.confirm_clear_map": "マップ上にある計 {n} 個の記憶の宝珠をすべて削除しますか？",
  "tab5.orb.map_empty": "現在マップ上に未回収の記憶の宝珠はありません。",
  "tab5.orb.you_default": "あなた",
  "tab5.orb.unknown_place": "不明な場所",
  "tab5.orb.summary_meta": "📍 {place} ｜ 絶頂 {orgasms} 回 ｜ 気絶 {faints} 回 ｜ 累計快感 {pleasure} ｜ 全 {steps} ステップ",
  "tab5.orb.tag_noncon": "｜ <span style=\"color:#f38ba8;\">[特殊/非合意]</span>",
  "tab5.orb.tag_watched": "｜ <span style=\"color:#fab387;\">[覗き見あり]</span>",
  "tab5.orb.btn_edit": "✏️ 項目・セリフを編集", // [UI]
  "tab5.orb.btn_export_one": "📤 独立宝珠として出力",
  "tab5.orb.lbl_day": "記録日",
  "tab5.orb.lbl_place": "表示場所",
  "tab5.orb.lbl_orgasms": "絶頂回数",
  "tab5.orb.lbl_faints": "気絶回数",
  "tab5.orb.lbl_pleasure": "累計最大快感",
  "tab5.orb.lbl_surpass": "記録更新メモ",
  "tab5.orb.lbl_noncon": "特殊/非合意フラグ",
  "tab5.orb.lbl_watched": "覗き見フラグ",
  "tab5.orb.lbl_hero_name": "ヒロイン表示名",
  "tab5.orb.lbl_pc_title_name": "見出し表示名 (既定「あなた」)",
  "tab5.orb.lbl_man_name": "男性側表示名",
  "tab5.orb.lbl_result_edit": "💬 リザルト評価・絶頂/満足度：",
  "tab5.orb.lbl_replace_name": "🔄 セリフ内のキャラ名を一括置換：",
  "tab5.orb.ph_old_name": "置換前の名前",
  "tab5.orb.ph_new_name": "新しい名前を入力...",
  "tab5.orb.btn_replace": "✨ 全ステップを一括置換",
  "tab5.orb.alert_replace_empty": "「置換前の名前」と「新しい名前」の両方を入力してください。",
  "tab5.orb.alert_replace_ok": "置換完了！計 {n} 行のセリフ内の「{oldVal}」➔「{newVal}」を更新しました。",
  "tab5.orb.step_cues": " ｜ 発生演出: {cues}",
  "tab5.orb.step_meter": "快感:{val}%",
  "tab5.cam.title": "📹 設置中の盗撮カメラ (pc.spy_cameras — 計 {n} 箇所)",
  "tab5.cam.bag_count": "所持在庫：{n} 台",
  "tab5.cam.hint": "💡 設置した盗撮カメラの写真は下の写真庫へ自動保存されます（<code>via: camera</code>）。ここから直接設置・回収が可能です。",
  "tab5.cam.empty": "現在盗撮カメラが設置されている部屋はありません。",
  "tab5.cam.btn_pickup": "🎒 回収 (+1)",
  "tab5.cam.btn_remove": "🗑️ 撤去のみ",
  "tab5.cam.btn_clear_pickup": "🎒 すべて回収",
  "tab5.cam.confirm_clear_pickup": "設置中の計 {n} 台の盗撮カメラをすべて回収して所持品へ戻しますか？",
  "tab5.cam.add_ph": "盗撮カメラを設置する部屋を選択...",
  "tab5.cam.btn_install": "➕ 直接設置",
  "tab5.cam.all_installed": "すべての部屋に設置済み",
  "tab5.photo.hint": "💡 手動撮影と盗撮カメラによる写真（<code>via: camera</code>）はすべてここに保存されます。売却や脅迫に使用でき、「使用済 (spent)」を外すと未使用に戻せます。",
  "tab5.photo.empty": "撮影された写真はありません。",
  "tab5.photo.filter_empty": "このフィルタに該当する写真はありません。",
  "tab5.photo.filter_all": "すべて ({n})",
  "tab5.photo.filter_manual": "📷 手動 ({n})",
  "tab5.photo.filter_cam": "📹 盗撮 ({n})",
  "tab5.photo.th_time": "撮影日時",
  "tab5.photo.th_source": "情報源",
  "tab5.photo.th_about": "被写体",
  "tab5.photo.th_kind": "種別",
  "tab5.photo.th_look": "服装 / 表情",
  "tab5.photo.th_room": "場所", // [ORIG]
  "tab5.photo.th_preg": "妊娠腹",
  "tab5.photo.th_spent": "使用済",
  "tab5.photo.th_act": "操作",
  "tab5.photo.src_manual": "📷 手動",
  "tab5.photo.src_cam": "📹 盗撮",
  "tab5.photo.tag_secret": "秘密",
  "tab5.photo.kind.hame": "ハメ撮り", // [TEMP]
  "tab5.photo.kind.bath": "入浴", // [TEMP]
  "tab5.photo.kind.solo": "自慰", // [TEMP]
  "tab5.photo.kind.sleep_sex": "睡眠姦", // [TEMP]
  "tab5.photo.kind.drunk_sex": "泥酔姦", // [TEMP]
  "tab5.photo.kind.sex": "性交盗撮", // [TEMP]
  "tab5.photo.preg_yes": "🤰 あり",
  "tab5.cam.install_tip": "選択した部屋へ直接カメラを設置します（主人公の所持在庫は消費しません）",
  "tab5.photo.title_unified": "📷 写真・盗撮統合アルバム（アルバム {p} ＋ 盗撮一時保存 {s}）",
  "tab5.photo.filter_spy_shots": "🕵️ 盗撮一時保存 ({n})",
  "tab5.photo.btn_add": "➕ 写真を追加",
  "tab5.photo.opt_all": "すべて",
  "tab5.photo.lbl_hero": "ヒロイン",
  "tab5.photo.lbl_kind": "種別",
  "tab5.photo.lbl_spent": "使用済",
  "tab5.photo.spent_unspent": "未使用",
  "tab5.photo.spent_done": "使用済",
  "tab5.photo.btn_sel_filtered": "☑ 表示中を全選択 ({n})",
  "tab5.photo.btn_unsel_filtered": "☐ 選択解除",
  "tab5.photo.btn_del_selected": "🗑️ 選択を削除 ({n})",
  "tab5.photo.confirm_del_selected": "選択した {total} 枚の写真を削除しますか？（通常アルバム：{p} 枚、盗撮一時保存：{s} 枚）",
  "tab5.photo.src_spy_shots": "🕵️ 盗撮一時",
  "tab5.photo.btn_edit": "✏️ 編集",
  "tab5.photo.modal_add_title": "➕ アルバム写真を追加",
  "tab5.photo.modal_edit_title": "✏️ アルバム写真を編集",
  "tab5.photo.field_store": "保存先",
  "tab5.photo.store_photos": "通常アルバム (pc.photos)",
  "tab5.photo.store_spy_shots": "盗撮一時保存 (pc.spy_shots)",
  "tab5.photo.field_with": "共演相手",
  "tab5.photo.field_costume": "服装",
  "tab5.photo.field_face": "表情",
  "tab5.photo.spy_no_secret_note": "盗撮一時保存には secret キーなし",
  "tab5.photo.cg_keep_note": "💡 保存時は元の cg サブオブジェクトと未知キーをすべて保持します。",
  "tab5.photo.btn_save": "💾 写真を保存",

  // ui_modals
  "modal.assets.title": "🎒 所持品・プレゼント庫 & 🏠 屋敷の改装",
  "modal.assets.note": "💡 <strong>ヒント</strong>：一部アイテム（カメラ、マスターキー等）は <strong>1</strong> 個あれば永続使用できます。プレゼント名にカーソルを合わせると好みのヒロインが表示されます。",
  "modal.assets.cat_drug": "💊 薬",
  "modal.assets.cat_tool": "🔧 道具",
  "modal.assets.cat_gift": "🎁 プレゼント（ホバーで好みの対象を表示）",
  "modal.assets.fav_tip": "🎀 好みの対象：{names}｜セーブキー：pc.items.{id}",
  "modal.assets.estate_title": "🏠 屋敷の改装アップグレード (estate.upgrades)",
  "modal.assets.btn_all": "✨ すべて解放",
  "modal.assets.btn_clear": "クリア",
  "modal.assets.estate_hint": "🏅 <strong>称号・スキルポイント</strong>：「金の荷取像」「庭の大池と錦鯉」「屋敷の看板」は本来<strong>信用 A (80) 以上</strong>で購入可能となり、購入すると称号とスキルポイントを獲得できます。",
  "modal.assets.rank_a_tag": "{label} ★信用A称号",
  "modal.cycle.modal_title": "🩸 危険日の調整・周期キャリブレーション", // [UI]
  "modal.cycle.card_title": "🩸 危険日の調整・周期キャリブレーション", // [UI]
  "modal.cycle.in_game_prefix": "ゲーム内表示：",
  "modal.cycle.opt_0": "0日 (今日が危険日)",
  "modal.cycle.opt_0_fire": "🔥 0日 (危険日)",
  "modal.cycle.opt_rem": "危険日まであと {n} 日",
  "modal.cycle.btn_lock": "🧭 校正を適用", // [UI]
  "modal.cycle.btn_clear": "自動に戻す", // [UI]
  "modal.cycle.phase_badge": "位相: {val}",
  "modal.cycle.phase_tip_ok": "読み取り専用：左のプルダウンから残り日数を調整してください", // [UI]
  "modal.dates.title": "📅 【{name}】デート予定管理",
  "modal.dates.btn_add": "➕ デート予定を追加",
  "modal.dates.empty": "現在予定されているデートはありません。",
  "modal.dates.th_day": "予定日",
  "modal.dates.th_slot": "時間帯",
  "modal.dates.th_with": "相手",
  "modal.dates.th_met": "合流済",
  "modal.dates.th_act": "操作",
  "modal.dates.btn_cancel": "🗑️ キャンセル",
  "modal.intel.title": "🕵️ 【{name}】把握情報 (knowledge)",
  "modal.intel.summary": "💡 現在 <strong>{n}</strong> 件の情報を把握しています（目撃・噂・報告など）。個別消去または一括消去が可能です。",
  "modal.intel.btn_clear": "🗑️ すべて消去",
  "modal.intel.confirm_clear": "【{name}】が把握している全 {n} 件の情報を消去しますか？",
  "modal.intel.empty": "現在把握している情報はありません。",
  "modal.intel.th_day": "日付",
  "modal.intel.th_actor": "行為者",
  "modal.intel.th_about": "対象",
  "modal.intel.th_kind": "イベント種別",
  "modal.intel.th_source": "情報源",
  "modal.intel.th_room": "場所", // [ORIG]
  "modal.intel.th_act": "操作",
  "modal.ev.opt_empty": "なし / 空",
  "modal.ev.opt_unknown": "❓ 不明",
  "modal.ev.alert_pick_actor": "先に「認識している父親 (believes)」から具体的なキャラクターを選択してください。",
  "modal.ev.alert_synced": "【{hero}】に対し、【{actor}】の危険日生中出し証拠チェーンを補完しました。",
  "modal.ev.dlog_header": "📋 危険日性交の判定ログ (self.danger_log — 計 {n} 件)：",
  "modal.ev.dlog_empty": "(記録なし)",
  "modal.ev.dlog_chip": "Day {day} ｜ {actor} ｜ 手段: <code>{way}</code> ｜ 自覚: {aware} ",
  "modal.ev.dlog_del_tip": "この危険日ログを削除",
  "modal.adv.banner_html": "🧪 <strong>実験的・未検証項目</strong>：{text}", // [UI]
  "modal.adv.banner_default": "以下の項目には挙動未検証のものが含まれます。変更前に元のセーブをバックアップしてください。", // [UI]
  "modal.adv.title": "🧪 【{name}】詳細・未検証項目", // [UI]
  "modal.adv.pc_banner": "主人公の体格、称号、過去経験数、特殊装置の状態などを含みます。",
  "modal.adv.pc_card_extra": "👤 主人公の追加ステータス",
  "modal.adv.pc_card_noncon": "🌀 催眠・特殊装置 (pack.noncon)",
  "modal.adv.hero_banner": "把握済みの好みプレゼント、服装・泥酔フラグ、催眠深度、各相手ごとの詳細カウントを含みます。",
  "modal.adv.hero_card_self": "🎀 【{name}】自身の詳細ステータス",
  "modal.adv.hero_card_sides": "💞 相手別関係の詳細カウント",
  "modal.adv.hero_sides_empty": "関係データがありません。",
  "modal.adv.hero_card_counts": "📊 後天素質カウント・痕跡・報告予定",
  "modal.adv.btn_clear_mark": "🧹 痕跡を消去",
  "modal.adv.btn_cancel_report": "✕ 予約を取消",
  "modal.adv.man_banner": "下宿人の指示残り日数（手を引かせる／狙わせる）、麻痺・催眠フラグ、行動カウントを含みます。",
  "modal.adv.man_card_cmd": "🎯 指示・行動カウント",
  "modal.adv.man_card_status": "💊 異常・薬効ステータス",
  "modal.adv.btn_sync_believes": "🔗 同期",
  "modal.adv.sync_believes_tip": "「認識している父親」を直接変更すると日経過で不明に戻る場合があります。同期を押すと危険日・記憶ログを補完します",
  "modal.titles.title": "🏅 主人公の称号・心得（スキルツリー）管理", // [UI]
  "modal.titles.equipped_lbl": "装備中の称号：", // [UI]
  "modal.titles.pts_total": "合計 {total} 点（初期 1 + 称号 {open}）", // [UI]
  "modal.titles.pts_spent": "使用 {spent} 点", // [UI]
  "modal.titles.pts_rem": "残り {rem} 点", // [UI]
  "modal.titles.pts_over": "超過 {rem} 点", // [UI]
  "modal.titles.over_warn": "⚠️ 使用ポイントが上限を超えています（そのまま適用可能ですが、ゲーム内で「振り直し」を押すと正規ポイントへ再計算されます）。", // [UI]
  "modal.titles.btn_unlock_all": "🔓 全称号を解放", // [UI]
  "modal.titles.btn_max_all": "⚡ 全心得を最大に", // [UI]
  "modal.titles.max_all_tip": "通常の 13 系統の心得をすべて最大 Lv にします（番外 4 項目は除く・ポイント上限を超過します）", // [UI]
  "modal.titles.btn_reset_lv": "🧹 心得配点をリセット", // [UI]
  "modal.titles.btn_revert": "↺ セーブ初期値", // [UI]
  "modal.titles.tag_default": "初期解放", // [UI]
  "modal.titles.lv_zero": "0", // [UI]
  "modal.titles.cond_prefix": "条件：", // [UI]
  "modal.titles.v14_decoupled_note": "💡 称号と心得は独立しています。称号を 1 つ開くごとに心得ポイントが +1 増え、通常 13 系統と番外 4 項目の心得を自由に取得できます。", // [UI]
  "modal.titles.cat.titles_pool": "🏅 称号解放・ポイント源（全 15 種）", // [UI]
  "modal.titles.sub_general_titles": "一般称号（解放ごとに +1 pt・既定「大家」は初期 1 pt／ホバーで条件表示）", // [UI]
  "modal.titles.sub_estate_titles": "屋敷改装称号（解放ごとに +1 pt・信用 A 改装と連動）", // [UI]
  "modal.titles.estate_bonus_tag": "+1 点", // [UI]
  "modal.titles.estate_owned": "改装済み", // [UI]
  "modal.titles.estate_not_owned": "未改装", // [UI]
  "modal.titles.cat.unknown": "🔍 セーブから検出されたその他の称号・心得 ({n})", // [UI]
  "modal.titles.unknown_hint": "セーブ内で検出された未登録の称号・心得IDです。解放状態やレベルを直接編集できます。", // [UI]
  "modal.titles.unknown_kind_title": "称号", // [ORIG]
  "modal.titles.unknown_kind_skill": "心得", // [ORIG]
  "modal.titles.unknown_lv": "Lv：", // [UI]
  "modal.titles.unknown_del": "削除", // [UI]
  "modal.adv.btn_clear_leaving": "退去を解除",
  "modal.adv.btn_del_ask_tip": "削除すると再度確認が出るようになります",
  "modal.adv.btn_clear_ask": "すべて消去",
  "modal.cycle.mode_auto": "🌙 自動計算（既定）", // [UI]
  "modal.cycle.mode_manual": "🧭 手動校正（今回のみ）", // [UI]
  "modal.cycle.status_auto": "🌙 自動計算式が有効です（手動合わせ不要・セーブ読込後すぐ反映）。", // [UI]
  "modal.cycle.status_manual_ready": "🧭 手動校正モード（現在は既定オフセットのまま・今回のみ有効。下で未妊娠ヒロインの表示に合わせて確定できます）。", // [UI]
  "modal.cycle.status_manual_locked": "🧭 Day {day} 基準の手動オフセットを適用中（今回のみ有効・別セーブ読込で自動に戻ります）。", // [UI]
  "modal.cycle.hint_auto_html": "<strong>現在の状態</strong>：{status}<br>下のプルダウンを変更すると <code>cycle_phase</code> が自動逆算されます。今後のアップデートで周期式が変わった場合は「🧭 手動校正」へ切り替えてください。", // [UI]
  "modal.cycle.hint_manual_html": "<strong>現在の状態</strong>：{status}<br><strong>① 基準合わせ（セーブ変更なし）</strong>：ゲーム内の未妊娠ヒロインの残り日数に合わせて「🧭 校正を適用」を押すと、そのオフセットで全画面を再計算します（各キャラの <code>cycle_phase</code> も表示）。<br><strong>② 危険日の変更（セーブ書換）</strong>：下のプルダウン変更で現在のオフセットに基づき <code>cycle_phase</code> を逆算します。", // [UI]
  "modal.intel.scope_recent": "直近1日 ({n})", // [UI]
  "modal.intel.scope_all": "すべて ({n})", // [UI]
  "modal.intel.empty_recent": "直近1日以内の新情報はありません。上の「すべて」で履歴を確認できます。", // [UI]
  "modal.intel.btn_go_hub": "↗ 弱み・噂一覧へ", // [UI]
  "modal.intel.btn_go_hub_tip": "「経歴・弱み・記録 ➔ 弱み・噂一覧」へ移動して全体検索・一括管理を行います", // [UI]
  "modal.intel.cur_day_tag": "現在 Day {day}", // [UI]
  "modal.cycle.btn_random": "🎲 ランダム", // [UI]
  "modal.cycle.btn_random_tip": "全ヒロインの位相を個別にランダム抽選（0〜3）", // [UI]
  "modal.cycle.btn_balanced": "🔀 均等シャッフル", // [UI]
  "modal.cycle.btn_balanced_tip": "全ヒロインを 0〜3 の4位相へ均等分配してシャッフル", // [UI]
  "modal.cycle.btn_wl_stagger": "🎯 対象4人分散", // [UI]
  "modal.cycle.btn_wl_stagger_tip": "体験版の対象4人（{names}）を重複なく 0〜3 に割り振り、他ヒロインも均等分散", // [UI]
  "modal.cycle.ovul_on_tip": "当日排卵誘発中／クリックで解除（薬効状態のみ変更、使用履歴は変更しません）", // [UI]
  "modal.cycle.ovul_off_tip": "クリックで当日の排卵誘発をON（薬効状態のみ変更、使用履歴には記録しません）", // [UI]
  "modal.cycle.ovul_preg_locked_tip": "妊娠中は誤設定防止のため排卵誘発スイッチをロック中", // [UI]
  "modal.assets.cat_other": "📦 その他・未分類",
  "modal.cycle.ovul_preg_clear_tip": "⚠️ 妊娠中ですが排卵誘発剤の効果が残留しています（クリックで片方向解除し、妊娠ロック状態へ戻せます）",
  "tab2.add_man.btn_go_depart": "↗ 退去シナリオへ",
  "tab2.add_man.btn_go_depart_tip": "シナリオ「🚪 下宿人の退去（幻想郷から退去）」へ移動します（差分プレビュー・1ステップ復元対応）",
  "tab2.add_man.err_remap_failed": "下宿人ID変更の適用に失敗しました（理由：{reason}）。",
  "modal.events.title": "📅 特殊日付イベント予定一覧",
  "modal.events.hint": "当日および予約済みの特殊日付イベントを確認します。新規作成・変更はシナリオマクロをご利用ください。",
  "modal.events.btn_go_macro": "🎉 イベントシナリオへ ↗",
  "modal.events.sec_today": "☀️ 当日進行中のイベント (flags.today_event)",
  "modal.events.today_locked": "🔒 進行中・削除不可",
  "modal.events.today_locked_tip": "当日イベントは早朝に開始済みのため、会話や状態の不整合を防ぐ目的で途中削除できません。",
  "modal.events.today_empty": "今日進行中の特殊日付イベントはありません。",
  "modal.events.sec_next": "📅 予約済みイベント (flags.next_event)",
  "modal.events.btn_cancel_next": "🗑️ 予約をキャンセル",
  "modal.events.confirm_cancel_next": "予約済みの【Day {day} {name}】をキャンセルしますか？",
  "modal.events.confirm_cancel_next_guests": "同日（Day {day}）向けに保存された宴会ゲスト一覧が見つかりました。一緒に削除しますか？",
  "modal.events.next_in_days": "Day {day}（+{offset} 日後）",
  "modal.events.next_date_conflict": "⚠️ 同日に {n} 件のデート予定があります：{list}",
  "modal.events.next_empty": "現在予約されているイベントはありません。",
  "modal.events.sec_history": "📜 前回の宴会履歴残留（当日イベントではありません）",
  "modal.events.btn_clear_history": "🧹 履歴残留を消去",
  "modal.events.confirm_clear_history": "過去の宴会残留記録を消去しますか？今日のイベントには影響しません。",
  "modal.events.history_desc": "ゲーム仕様上、宴会終了後もゲスト・台詞履歴キーが残ります。以下は前回の履歴です。",
  "modal.dates.title_all": "📅 セーブ内全デート予定一覧",
  "modal.dates.scope_target": "{name} ({n})",
  "modal.dates.summary_plain": "日付・時間帯・相手・合流状態を直接編集でき、同日同時間帯の予定重複を自動検知します。",
  "modal.dates.btn_history": "📍 デート場所履歴",
  "modal.dates.history_title": "📍 {name} のデート場所履歴（累計 {total} 回・訪問済 {spots} 箇所）",
  "modal.dates.history_visited": "訪問済みスポット：",
  "modal.dates.history_none": "現在デート場所の記録はありません（heroines.{hero}.dates が空）。",
  "modal.dates.history_unvisited": "未訪問の既知デートスポット：",
  "modal.dates.history_all_visited": "すべて訪問済み！",
  "modal.dates.conflict_banner": "⚠️ 同日・同時間帯のデート重複が {n} 件見つかりました（合流済みを問わず）。イベント競合にご注意ください。",
  "modal.dates.btn_view_all_conflicts": "全体表示で重複を確認",
  "modal.dates.th_owner": "誘った側",
  "modal.dates.tag_hero_conflict": "⚠️ ヒロイン重複",
  "modal.dates.tag_hero_conflict_tip": "同時間帯に別の相手ともデート予定あり：{names}",
  "modal.dates.tag_owner_conflict": "⚠️ 予定重複",
  "modal.dates.tag_owner_conflict_tip": "同じ相手が同時間帯に別ヒロインとも約束済み：{names}",
  "modal.dates.extra_keys_tip": "元の追加キーを保持中：{keys}",
  "modal.changes.title": "📋 今回の変更確認",
  "modal.changes.title_export": "📋 出力前の変更確認",
  "modal.changes.total_badge": "計 {n} 件の変更",
  "modal.changes.cat_all": "すべて ({n})",
  "modal.changes.cat_pc": "👤 主人公",
  "modal.changes.cat_hero": "🎀 ヒロイン",
  "modal.changes.cat_man": "🧑 下宿人",
  "modal.changes.cat_world": "🗺️ マップ・規則",
  "modal.changes.cat_collection": "🔮 宝珠・写真",
  "modal.changes.cat_other": "📦 その他",
  "modal.changes.search_ph": "項目名・キー名・値を検索…",
  "modal.changes.content_men_note": "💡 出力時に $.content.men へ不足中の下宿人タイプ表示名を自動補完します：{patterns}（実機での時間帯移行エラー防止・変更件数外）。",
  "modal.changes.empty_all": "未復元の変更はありません。読み込み時の状態と完全に一致しています。",
  "modal.changes.empty_filter": "現在のカテゴリまたは検索条件に一致する変更はありません。",
  "modal.changes.btn_revert": "↺ 戻す",
  "modal.changes.btn_jump": "↗ 該当箇所へ",
  "modal.changes.high_coupling_tag": "⚠️ 複合連動・元画面で調整",
  "modal.changes.arr_summary": "元 {oldN} 件 ➔ 現 {newN} 件",
  "modal.changes.added_man_summary": "下宿人 {name} を追加（関連構造 {n} 件を同時生成）",
  "modal.changes.val_missing": "(なし)",
  "modal.changes.val_deleted": "(削除)",
  "modal.changes.val_empty_str": "\"\" (空文字)",
  "modal.changes.obj_created": "複合記録を作成",
  "modal.changes.obj_cleared": "複合記録を消去",
  "modal.changes.obj_changed": "複合記録を変更",
  "modal.changes.btn_export_confirm": "💾 内容を確認して出力",
  "modal.changes.btn_snap_before": "📸 変更前の元値を保存",
  "modal.changes.btn_snap_before_tip": "変更前の元の値を記録します（既定で1回限りフラグ有効）。プレイ後の選択復元などに便利です",
  "modal.changes.btn_snap_after": "📸 変更後の目標値を保存",
  "modal.changes.btn_snap_after_tip": "変更後の目標値を記録し、次回以降の一括適用や読込時自動適用に利用できます",
  "modal.snapshots.title": "📸 数値スナップショット・自動適用管理",
  "modal.snapshots.auto_master": "⚡ 読込時自動適用マスタースイッチ",
  "modal.snapshots.order_hint": "💡 複数選択・自動適用時はリストの「上から下」へ順に適用されます（下の項目が上を上書き）。",
  "modal.snapshots.btn_preset": "➕ 定型テンプレート取得",
  "modal.snapshots.btn_new": "➕ 新規作成",
  "modal.snapshots.btn_import": "📥 JSON 読込",
  "modal.snapshots.btn_export": "📤 JSON 出力",
  "modal.snapshots.empty": "スナップショットはまだありません。上の「➕ 定型テンプレート取得」または「📋 今回の変更」から保存できます。",
  "modal.snapshots.tag_oneshot": "1× 1回限り",
  "modal.snapshots.tag_items": "{n} 項目",
  "modal.snapshots.tag_auto": "⚡ 自動",
  "modal.snapshots.btn_pick_apply": "🔎 プレビュー／選択適用",
  "modal.snapshots.btn_apply_checked": "▶ 選択したスナップを順に適用 ({n})",
  "modal.snapshots.pick_title": "🔎 プレビュー・選択適用：{name}",
  "modal.snapshots.edit_title_new": "➕ 数値スナップショット新規作成",
  "modal.snapshots.edit_title": "✏️ 数値スナップショット編集：{name}",
  "modal.snapshots.confirm_title": "⚡ 読込時自動適用の確認",
  "modal.snapshots.confirm_apply_btn": "▶ 今すぐ適用",
  "modal.snapshots.confirm_skip_btn": "スキップ（元セーブ維持）",
  "modal.snapshots.day_gap_warn": "⚠️ 作成元は Day {srcDay} で現在セーブ Day {curDay} と {gap} 日離れています。適用してよいかご確認ください。",
  "modal.settings.title": "⚙️ エディタ設定・ブラウザ保存データ管理",
  "modal.settings.sec_behavior": "🎛️ 分析・変更確認・スナップショット設定",
  "modal.settings.opt_whitelist": "戦況 2.0 で既定では体験版の親密対象ホワイトリストのみ表示（リロード後も記憶）",
  "modal.settings.opt_export_confirm": "セーブ出力前に「📋 今回の変更確認」モーダルを自動表示（既定OFF）",
  "modal.settings.opt_snap_auto": "メインセーブ読込時に有効な数値スナップショットを自動適用",
  "modal.settings.opt_snap_mode": "読込時自動適用の通知方式",
  "modal.settings.mode_banner": "バナー通知＋1クリック取消（既定）",
  "modal.settings.mode_confirm": "適用前に確認モーダルを表示",
  "modal.settings.mode_silent": "サイレント適用（変更件数のみ更新）",
  "modal.settings.sec_storage": "💾 ブラウザ保存データ（localStorage）バックアップ＆個別リセット",
  "modal.settings.btn_export_all": "📤 全保存データを一括出力 (.json)",
  "modal.settings.btn_import_all": "📥 バックアップ読込 (.json)",
  "modal.settings.btn_reset_prefs": "↺ UI・フィルタ設定のみリセット",
  "modal.settings.btn_reset_snaps": "🗑️ 数値スナップのみ削除",
  "modal.settings.btn_reset_bps": "🗑️ テンプレ・募集セットのみ削除",
  "modal.settings.btn_reset_all": "⚠️ すべて初期状態にリセット",
  "modal.settings.stat_bp_title": "📋 テンプレ・募集セット",
  "modal.settings.stat_bp_val": "下宿人 {man} · ヒロイン {hero} · セット {roster}",
  "modal.settings.stat_snap_title": "📸 数値スナップショット",
  "modal.settings.stat_snap_val": "計 {total} 件（⚡ 自動 {auto} 件）",
  "modal.settings.stat_pref_title": "🎛️ UI・フィルタ設定",
  "modal.settings.stat_pref_val": "保存済 {used} / {total} キー",
  "modal.settings.msg_import_full": "✓ フルバックアップを復元しました（テンプレ {bps}・セット {rosters}・スナップ {snaps}・設定 {prefs} キー）。言語やフィルタ変更がある場合は再読み込みを推奨します。",
  "modal.settings.msg_import_snaps": "✓ 単独スナップショットバックアップを読み込みました（{n} 件）。",
  "modal.settings.msg_import_bps": "✓ テンプレートバックアップを読み込みました（下宿人 {man}・ヒロイン {hero}・セット {roster}）。",
  "modal.settings.confirm_reset_prefs": "全 {n} 件のUI・フィルタ設定をリセットしますか？（テンプレ・スナップショットは保持されます）",
  "modal.settings.msg_reset_prefs": "✓ UI・フィルタ設定をリセットしました。すべてのタブ状態を完全に反映するには再読み込みを推奨します。",
  "modal.settings.confirm_reset_snaps": "全 {n} 件の数値スナップショットを削除しますか？この操作は元に戻せません。",
  "modal.settings.msg_reset_snaps": "✓ すべての数値スナップショットを削除しました。",
  "modal.settings.confirm_reset_bps": "すべてのカスタムテンプレートと口入れ屋募集セットを削除しますか？この操作は元に戻せません。",
  "modal.settings.msg_reset_bps": "✓ すべてのテンプレートと募集セットを削除しました。",
  "modal.settings.confirm_reset_all": "すべてのブラウザ保存データ（テンプレ・募集セット・スナップショット・全設定）を消去して再読み込みしますか？",
  "modal.snapshots.msg_imported": "✓ 数値スナップショットを {n} 件読み込みました。",
  "modal.snapshots.msg_preset_empty": "⚠️ 現在のセーブにはこのテンプレートで取得可能な項目がありません。",
  "modal.snapshots.msg_created": "✓ スナップショット「{name}」を作成しました（計 {n} 項目）。",
  "modal.snapshots.preset_pc_res": "💰 主人公リソース（行動力／体力／お金／ゴム）",
  "modal.snapshots.preset_pc_items": "🎒 主人公の所持アイテム（1個以上）",
  "modal.snapshots.preset_all_fert": "🤰 全ヒロイン妊娠のしやすさ",
  "modal.snapshots.preset_hero_pre": "🎀 選択ヒロインの交流前状態を取得",
  "modal.snapshots.msg_applied_multi": "✓ スナップショット {snaps} 件を適用しました（{applied} 項目更新{skippedNote}）。",
  "modal.snapshots.msg_applied_one": "✓ 「{name}」を適用しました（{applied} 項目更新{skippedNote}）。",
  "modal.snapshots.pick_summary": "更新予定 {apply} 件 · 一致済 {same} 件 · 対象不在スキップ {skip} 件",
  "modal.snapshots.btn_sel_updates": "☑ 更新項目を全選択",
  "modal.snapshots.th_field": "項目名",
  "modal.snapshots.th_diff": "現在値 ➔ スナップ値",
  "modal.snapshots.th_status": "状態",
  "modal.snapshots.st_apply": "更新",
  "modal.snapshots.st_same": "一致済",
  "modal.snapshots.st_skip": "⚠️ 不在スキップ",
  "modal.snapshots.btn_apply_items": "▶ 選択した項目を適用 ({n})",
  "modal.snapshots.lbl_name": "スナップショット名",
  "modal.snapshots.ph_name": "例：テスト用 体力＆行動力",
  "modal.snapshots.lbl_note": "メモ",
  "modal.snapshots.ph_note": "任意のメモ…",
  "modal.snapshots.flag_auto": "⚡ 読込時に自動適用",
  "modal.snapshots.flag_oneshot": "1× 1回限り（適用成功後に自動でOFF）",
  "modal.snapshots.items_head": "スナップショット項目一覧（計 {n} 件）",
  "modal.snapshots.op_set": "設定 (set)",
  "modal.snapshots.op_delete": "削除 (delete)",
  "modal.snapshots.quick_pick_ph": "— よく使う安全な項目を選択 —",
  "modal.snapshots.ph_path": "キーパス（例：heroines.reimu.self.drunk）",
  "modal.snapshots.ph_val": "目標値（例：0 / high）",
  "modal.snapshots.btn_add_item": "➕ 項目を追加",
  "modal.snapshots.err_high_coupling": "⚠️ このパスは高結合な複合データ（妊娠・性交履歴等）のためスナップショットに含められません。",
  "modal.snapshots.err_invalid_path": "⚠️ キーパスの形式が不正、または禁止キーが含まれています。",
  "modal.snapshots.btn_save": "💾 スナップを保存",
  "modal.snapshots.err_name_required": "⚠️ スナップショット名を入力してください。",
  "modal.snapshots.msg_saved": "✓ スナップショット「{name}」を保存しました。",
  "modal.snapshots.confirm_summary": "自動スナップショット {snaps} 件を順に適用します：更新予定 {apply} 件・一致済 {same} 件・不在スキップ {skip} 件。",
  "modal.snapshots.def_name_before": "変更前の元値スナップ",
  "modal.snapshots.def_name_after": "変更後の目標スナップ",
  "modal.snapshots.def_name_pc_res": "主人公リソーススナップ",
  "modal.snapshots.def_name_pc_items": "主人公所持アイテムスナップ",
  "modal.snapshots.def_name_hero_pre": "{name} 交流前状態",
  "modal.snapshots.def_name_all_fert": "全ヒロイン妊娠のしやすさ",
  "modal.titles.extra_note": "「必ず成功」と「必ず失敗」は排他で自動切替されます。",
  "modal.titles.extra_mutex_tag": "⇄ 排他",

  // ui_help
  "help.btn_copy_path": "📋 ショートカットパスをコピー (%APPDATA%)",
  "help.btn_copied": "✅ パスをコピーしました！",
  "help.copy_fallback": "以下のセーブパスを手動でコピーしてください：",
  "help.modal.title": "📖 セーブエディタの使い方・更新履歴・関連リンク",
  "help.tab.guide": "📖 機能ガイド",
  "help.tab.changelog": "📝 更新履歴",
  "help.tab.about": "ℹ️ このツールについて・リンク", // [UI]
  "help.welcome.start_title": "📂 クイックスタート・セーブ場所",
  "help.welcome.start_desc": "上部の「<strong>セーブ読込</strong>」ボタンをクリックするか、<code>save_*.json</code>・<code>progress.json</code>・<code>orbs/*.json</code> をウィンドウにドラッグ＆ドロップして編集を開始できます。",
  "help.welcome.path_label": "デフォルトのセーブパス（下のボタンでコピーし、エクスプローラーのアドレスバーに貼り付けて Enter で自動で開きます）：",
  "help.welcome.safety_hint": "🔒 <strong>プライバシーと安全</strong>：本ツールはブラウザ上のローカル環境のみで動作し、セーブデータを外部へ送信することはありません。編集前に必ず元データのバックアップをお取りください。",
  "help.welcome.path_display": "実際の展開先（参考）：C:\\Users\\<ユーザー名>\\AppData\\Roaming\\Godot\\app_userdata\\GodotEra2",
  "help.welcome.feat_title": "✨ 主な機能ガイド",
  "help.welcome.feat_list_html": "<ul style=\"margin:0; padding-left:18px;\"><li><strong>📊 状態・関係一覧</strong>：12ヒロイン動的状態表（特殊日付イベント入口付）、SVG関係図、ヒートマップ、戦況2.0（潜在リスク警告・裏動向・複数セーブ推移）。</li><li><strong>👤 キャラ個別編集</strong>：主人公・ヒロイン・下宿人の編集（称号・心得・所持品・重複検知デート・詳細項目）と全11種「<strong>🧪 シナリオ [実験]</strong>」。</li><li><strong>🎛️ キャラ設定・募集管理</strong>：ヒロイン性格表＆下宿人6軸表、<strong>テンプレ＆再抽選</strong>、下宿人管理、口入れ屋。</li><li><strong>📜 経歴・弱み・ログ監査</strong>：性交・危険日ログ、弱み・噂、薬履歴、年表、既読セリフ図鑑、2セーブ差分比較。</li><li><strong>🗺️ マップ配置・システム設定</strong>：幻想郷8エリア49室移動、3種の同棲・居住管理、危険日調整、借金・残留消去。</li><li><strong>🔮 記憶の宝珠・写真庫</strong>：3層記憶の宝珠編集、盗撮カメラ＆統合写真アルバム。上部に「<strong>📋 今回の変更</strong>」「<strong>📸 スナップショット</strong>」「<strong>⚙️ 設定</strong>」を搭載。</li></ul>", // [UI]
  "help.welcome.btn_open_guide": "📖 詳細な機能ガイドと更新履歴を見る",
  "help.welcome.game_title": "🎮 ゲーム本編について：『ふしだら幻想郷生活』", // [UI]
  "help.about.creator_line": "ゲーム原作者：{creator} 様（体験版のダウンロードや前作のご購入は下記公式ページよりお願いいたします）",
  "help.about.game_intro_html": `<p style="margin:0 0 8px 0;">『ふしだら幻想郷ルームシェア』の続編として開発中の作品『ふしだら幻想郷生活』（体験版）です。</p>
<p style="margin:0;">屋敷を拠点に幻想郷を巡り、出会ったキャラクターと働いたりデートしたりして交流を深め、仲良くなれば屋敷に招いて一緒に暮らせる生活シミュレーションゲームです。</p>`, // [UI]
  "help.welcome.notice_banner_html": "<div style=\"font-weight:bold; color:#fab387; margin-bottom:4px;\">⚠️ 非公式ツールについて（必ずお読みください）</div><ul style=\"margin:0; padding-left:18px;\"><li><strong>非公式の個人制作ツール</strong>：本セーブエディタは個人（<a href=\"https://github.com/kinor038591/shameless-gensokyo-life-save-editor\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline;\">GitHub：kinor038591</a>）が制作・管理しており、ゲーム原作者「<strong>大アザラシ帝国</strong>」様とは一切関係ありません。本ツールの不具合やセーブ編集に起因するトラブルはゲーム原作者様へ問い合わせず、本プロジェクトの GitHub へご報告ください。</li><li><strong>解析・素材収録なし</strong>：通常プレイで生成されるセーブデータ（JSON）の観察のみに基づいて作成しており、ゲーム本体の解析・逆コンパイルや画像・音声・シナリオ等の素材収録は一切行っていません。</li><li><strong>対応版と開発状況</strong>：現行版（<code>v4.9.4</code>）は体験版 <strong>ver 0.5 / 0.51</strong>（<code>Save v52</code>）対応です。未体験の仕様も多いため一部機能が不完全であったり、表記が実機と異なる場合があります。個人制作のため<strong>更新は不定期</strong>です。<button type=\"button\" class=\"notice-inline-link\" data-open-help=\"about\">ℹ️ 詳細・旧版ダウンロード ↗</button></li></ul>", // [UI]
  "help.link.demo": "⬇️ 体験版ダウンロード (Ci-en)",
  "help.link.prev_work": "🛒 前作『ルームシェア』購入 (DLsite)",
  "help.link.cien": "📰 ゲーム原作者 Ci-en ページ（更新情報）",
  "help.link.twitter": "𝕏 ゲーム原作者 X (Twitter) (@AzarashiEmpire)",
  "help.guide.content_html": "<div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">💡 便利な操作・ショートカット</h3><ul style=\"margin:0; padding-left:18px;\"><li><strong>内部キー名確認</strong>：項目名・素質・プレゼント・称号にカーソルを合わせると、対応するセーブの英語キー名と効果説明が表示されます。</li><li><strong>個別復元＆一括復元</strong>：変更した数値の左側に <code>↺</code> 復元ボタン（誤クリック防止配置）が表示されるほか、上部バーで一括復元できます。</li><li><strong>ジャンプ＆フォーカス</strong>：一覧表や戦況タブでキャラ名をクリックすると編集画面へ直接移動します。SVG関係図は<strong>シングルクリック</strong>で注目（<code>Esc</code>で解除）し、下部フォーカスカードから編集へ移動できます。</li><li><strong>ショートカットキー</strong>：数字キー <code>1</code>～<code>6</code> でメインタブ切替、<code>Q</code> / <code>E</code> でサブタブ循環、<code>Esc</code> でウィンドウを閉じます。</li></ul></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🏅 称号・心得（スキルツリー）＆ 🧪 シナリオ [実験]</h3><p style=\"margin:0;\">主人公画面から「<strong>🏅 称号・心得</strong>」を開き、15称号の解放と通常13心得と番外4心得（行動力／体力減らず・必ず成功／失敗）を個別に配分できます（ポイント残高表示・超過配分対応。屋敷5部屋達成や信用A改装3種購入でも自動解放されます）。「👤 キャラ個別編集」右側には全11種の「<strong>🧪 シナリオ [実験]</strong>」（「🏠 入居・同棲設定」「🚪 下宿人の退去」「🎉 特殊日付イベント」を含む）を備え、差分プレビューと1ステップ復元（<code>↺ 前回のシナリオを戻す</code>）に対応しています。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🔍 2セーブ差分比較 ＆ 🏆 戦況ランク・推移 2.0</h3><p style=\"margin:0;\">「📜 経歴監査 ➔ <strong>🔍 セーブ差分比較</strong>」では編集中セーブがスロットBへ自動セットされ、旧セーブをスロットAへドラッグするだけでカテゴリ／キャラ／即時検索／ノイズ除外・要約コピー・安全解除書き戻しが可能です。「🏆 戦況ランク・推移」は<strong>競争・ペース</strong>、<strong>血統・リスク・裏動向</strong>、<strong>年表・推移</strong>の3視点を備え、複数セーブのドラッグ読込で日別折れ線グラフ（凡例の <code>🎯</code> で単独表示）と「⚡ セーブ間の大きな変動と関連ログ」を自動生成します。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">⚙️ キャラテンプレート (Blueprint)・再抽選・口入れ屋</h3><p style=\"margin:0;\">比較表や個別窓の「📋 テンプレ / 再抽選」「📋 テンプレ」からカスタム保存・適用・4区分固定差分プレビュー・一括JSONバックアップが行えます。下宿人窓には <strong>🎲 タイプ別再抽選</strong>（個別キープ固定・4能力タイプ揺らぎ・誤閉鎖保護付き）を統合し、「⚙️ 下宿人管理」や口入れ屋と共通の5タイプ抽選機能を使用します。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🩸 危険日自動算出 &amp; 🔮 記憶の宝珠3層保存</h3><p style=\"margin:0;\">危険日は既定で検証済み公式による「<code>🌙 自動推算</code>」が動作し、調整モーダルから全員ランダム／均等シャッフル／対象4人分散や排卵誘発トグルを操作できます（将来の仕様変更時は「<code>🧭 手動校正</code>」へ切替可能）。記憶の宝珠は現場（<code>save_*.json</code>）・持ち帰り（<code>progress.json</code>）・長期保存（<code>orbs/1_orb*.json</code>）すべてに対応しています。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">📋 今回の変更・📸 数値スナップショット・⚙️ 設定センター</h3><p style=\"margin:0;\">編集後は上部の「<strong>📋 今回の変更</strong>」から全変更を一覧し、個別 <code>↺ 戻す</code> や <code>↗ 該当箇所へ</code> 移動が行えるほか、そのまま「<strong>📸 数値スナップショット</strong>」（変更前の1回限り復元用・定型テンプレ・読込時自動適用＆バナー1クリック取消）へ保存できます。上部バーの「<strong>⚙️ 設定</strong>」では戦況ホワイトリスト永続化・出力前確認・ブラウザ保存データの一括バックアップ＆個別リセットを管理でき、第11シナリオ「<strong>🎉 特殊日付イベント</strong>」と統合写真アルバムの追加／編集にも対応しています。</p></div>", // [UI]
  "help.about.sec_game": "🎮 ゲーム紹介",
  "help.about.sec_links": "🔗 ゲーム原作者「{creator}」様 公式ページ・応援リンク",
  "help.about.save_path_inline": "デフォルトのセーブパス：",
  "help.about.disclaimer": "⚠️ 免責・権利表記：本セーブエディタはゲーム原作者「大アザラシ帝国」様とは無関係の第三者が個人で制作・管理しており、個人の検証・バックアップ目的でのみご利用ください（編集前に必ず元データをバックアップしてください）。通常プレイで生成されるセーブデータ（JSON）の観察のみに基づいて作成しており、ゲーム本体の解析・逆コンパイルや画像・音声・シナリオ等のゲーム素材の収録・再配布は一切行っていません。本ツールの不具合やセーブ編集に起因するトラブルはゲーム原作者様へ問い合わせず、本プロジェクトの GitHub Issues へご報告ください。また、原作者様より公開停止や削除のご要請があった場合は、速やかに対応いたします。", // [UI]
  "help.changelog.current_badge": "現在バージョン",
  "help.changelog.older_toggle": "📜 過去の更新履歴を表示（全 {n} 件）",
  "help.changelog.v4_5.title": "🌐 v4.5 — 5言語対応・称号モーダル改善・更新履歴モジュール化",
  "help.changelog.v4_5_html": `<li><strong>簡体字中国語・韓国語 UI</strong> を追加：全画面を5言語対応（繁體中文／简体中文／日本語／English／한국어）へ拡張し、初回起動時のブラウザ言語自動判定および募集候補の名前プールも5言語に対応しました。</li>
<li><strong>🏅 称号・心得モーダル</strong>を改善：非日本語 UI 向けに、体験版 ver 0.13 の未翻訳仕様に合わせて実機照合用の日本語原名を維持している旨の案内を追加しました。</li>
<li><strong>更新履歴をバージョン別へモジュール化</strong>：各バージョンを独立管理し、現在バージョンバッジの自動付与および過去履歴の折りたたみ表示に対応しました。</li>`,
  "help.changelog.v4_4.title": "🚀 v4.4 — 称号・心得、差分比較、総覧全面強化",
  "help.changelog.v4_4_html": `<li><strong>🏅 称号・心得（スキルツリー）エディタ</strong>を追加：装備称号 (<code>pc.title</code>)・検証済み14称号と11心得ラインの配点（残ポイント試算・超過配点対応）・満室／信用A改装の称号自動解放・未知称号の自動検出を実装。</li>
<li><strong>🔍 セーブ差分比較（Tab 3）</strong>を実装：プレイヤー向け要約へ特化し、カテゴリ＆ノイズ除外の複数選択・キャラ絞込・要約コピー・安全解除式の個別書き戻しに対応。<code>quarrel</code>（喧嘩中）・<code>sells_body</code>・恋人経緯 (<code>how</code>)・同性20刻み境界も反映。</li>
<li><strong>Tab 0 総覧ダッシュボード</strong>を強化：ヒートマップの基準色切替＋複数重ね表示（開発度含む）、SVG関係図の7独立レイヤー＆新線種（本命金点線）、戦況ページの最高満足記録・3視点性交詳細分析・妊娠マイルストーン年表・複数セーブ推移グラフを搭載。</li>
<li><strong>🧪 シナリオ [実験]</strong>を全9種へ拡充（設定記憶・妊娠日数連動）、<strong>Tab 5 盗撮カメラ管理</strong>、<strong>危険日SL巻き戻り自動リセット</strong>、<code>1</code>～<code>6</code>／<code>Q</code>／<code>E</code>／<code>Esc</code> ショートカット・高バージョン警告を実装。</li>`,
  "help.changelog.v4_3.title": "🚀 v4.3 — SVG関係図・戦況推移ダッシュボード",
  "help.changelog.v4_3_html": `<li><strong>🕸️ SVG 関係図</strong>を追加：上下2列／円形／多角形レイアウト、複数レイヤー切替、上部動的凡例、クリック注目モードを搭載。</li>
<li><strong>🏆 戦況ランク・推移</strong>を追加：妊娠リスク一覧、ヒロイン争奪戦、男性陣アリーナ、日別マイルストーン年表、複数セーブ推移折れ線グラフを実装。</li>
<li>読込直後の既定画面を「📋 キャラ動的状態一覧」へ変更。破局理由 (<code>ex_reason</code>) 多言語訳を追加。</li>`,
  "help.changelog.v4_2.title": "✨ v4.2 — 6大メインタブ再編とシナリオマクロ",
  "help.changelog.v4_2_html": `<li>読み取り専用の「📊 状態・関係一覧」と「👤 キャラ個別編集」を分離した <strong>6大メインタブ構成</strong>へ刷新。</li>
<li><strong>🧪 シナリオ [実験]</strong>（差分プレビュー・1回復元）を追加し、妊娠操作を3層へ整理。</li>
<li>マップと住人管理で同棲 (<code>lodge_with</code>) に対応。ヒロイン詳細パラメータを3列構成へ拡張。</li>`,
  "help.changelog.v4_1.title": "🎛️ v4.1 — 募集生成・テンプレート・UI統一",
  "help.changelog.v4_1_html": `<li>口入れ屋の<strong>8タイプ別ランダム生成</strong>、多言語名前プール、セット保存・重複チェックを追加。</li>
<li><strong>キャラテンプレート (Blueprint)</strong>（差分プレビュー・サンプル内蔵・JSON一括バックアップ）を実装。</li>
<li>退去済み男キャラ (<code>gone: true</code>) を専用ウィンドウへ分離し、双方向関係カードと把握情報モーダルを統一。</li>`,
  "help.changelog.v4_0.title": "🧱 v4.0 および v1 ～ v3 の歩み",
  "help.changelog.v4_0_html": `<li><strong>v4.0</strong>：5層モジュール化リファクタリング、写真アルバム刷新、繁中／日／英の3言語切替・トップ案内を実装。</li>
<li><strong>v3</strong>：幻想郷7エリアの全体マップ、<code>2/3/4 列</code> 切替、住人管理、危険日基準合わせと個別性交ログ編集を実装。</li>
<li><strong>v2</strong>：5大メインタブ構成、エリア別部屋カード、妊娠証拠チェーン調整・相手別履歴クリアを追加。</li>
<li><strong>v1</strong>：初代ローカル版エディタ。関係マトリクス、システム規則、3層記憶の宝珠エディタを構築。</li>`,
  "help.link.dlsite_region_note": "※ 一部地域からは DLsite の地域制限によりトップページへリダイレクトされる場合があります（前作の作品ID：RJ01730150）。",
  "help.changelog.v4_6.title": "v4.6 — テスト体験版 ver 0.14（Save v49）クイック対応版（詳細は継続確認中）",
  "help.changelog.v4_6_html": "<li><strong>クイック対応版について</strong>：ver 0.14 の主な構造変更へ優先対応しつつ旧版 ver 0.13 互換を維持しました。未観測の軸値や細かい挙動は今後も継続検証予定であり、現段階ではデータ欠落を防ぐ保護表示を優先しています。</li><li><strong>称号と心得の切り離し対応</strong>：<code>kokoroe_levels</code> に対応（旧版 ver 0.13 の <code>title_levels</code> も自動互換）。新心得 <code>date_hint</code>（察し上手／以心伝心）および <code>hypno_odd</code>（暗示上手／催眠術師）を含む確認済み 13 系統を自由配分できるよう刷新しました。</li><li><strong>下宿人の好み・行動 6 軸と素質整理（初版）</strong>：廃止された <code>favorite</code>・<code>futanari</code> および旧 5 素質を除外し、性格の好み・状況の好み・口説き方・付き合い方・あなたへの態度・プレイ傾向の 6 軸へ再構成（未登録の軸値は破線ピルで自動保護）。Blueprint のバージョン間変換にも対応しました。</li><li><strong>一覧・関係図・口入れ屋の先行追従</strong>：動的状態一覧を「好み / 狙い」表示および <code>leaving / won / tossed</code> 通知へ更新し、関係図では ver 0.14 で無効な本命レイヤーを自動非表示化。口入れ屋タブへ体験版での途中募集停止案内を追加しました。</li><li><strong>機嫌しきい値と詳細・履歴項目の対応</strong>：機嫌低下による好感度減少ラインを ver 0.14 仕様の <code>40 未満</code> へ連動警告化。詳細モーダルへ <code>leaving / leave_grace_until / won / tossed</code> と再確認拒否の解除機能を追加し、性交履歴へ無自覚回数・初キス／初えっち場所要約を追加しました。</li>",
  "help.changelog.v4_5_1.title": "v4.5.1 — ver 0.13 最終安定版：表示・読みやすさ設定 (Aa) とレイアウト弾力化", // [UI]
  "help.changelog.v4_5_1_html": "<li><strong>表示・読みやすさ設定 (Aa)</strong>：ツールバーに文字サイズ 4 段階（小／中 110% 既定／大／特大）・レイアウト密度 3 段階・補助文字の明度補正ポップオーバーを追加しました（自動保存・画面端自動調整対応）。</li><li><strong>多言語の崩れ防止とマップ視認性調整</strong>：上部バーの文字サイズ上限分離、トップ画面の 3 列固定グリッド化、比較表入力欄の縮小不具合修正、およびマップの文字比率と単一エリアモーダル幅を最適化しました。</li>",
  "help.changelog.v4_7.title": "v4.7 — 純 ver 0.14+ アーキテクチャ刷新・下宿人抽選エンジン強化・5言語用語統一", // [UI]
  "help.changelog.v4_7_html": "<li><strong>ver 0.14+ 専念と旧セーブ保護</strong>：<code>ver 0.13</code> 互換コード（<code>title_levels</code>・旧4軸・本命・廃止素質）を全面撤去。<code>Save &lt; v49</code> 読込時は上部に案内バナーと <code>v4.5.1 Release</code> へのリンクを表示します（旧 Blueprint JSON の一方向変換インポート保護は維持）。</li><li><strong>下宿人ランダム生成の刷新＆モーダル統合</strong>：純 ver 0.14 向け 5 タイプ（基本 4 種＋特殊「成長ポテンシャル型」）、階層別素質抽選、タイプ別 4 能力オフセット揺らぎを導入。「下宿人追加」を <code>modal_man_manage.js</code> へ分離し、テンプレート窓に <strong>🎲 タイプ別再抽選</strong>（2 列差分プレビュー・自動初回プレビュー・誤閉鎖時の結果保持）を統合。</li><li><strong>ヒロイン並び順＆シナリオ調整</strong>：ヒロイン先天素質の並びを実機準拠に整理。シナリオから 6 人固定の「全員入居」を廃止（全 8 種、将来の 12 ヒロイン版はマップ側で動的対応）し、<code>leaving / ask_off / unaware_sex_count / won / tossed</code> の初期化を補完。</li><li><strong>5 言語の主要用語を統一</strong>：全タブの表記を「<strong>下宿人（房客 / Resident / 하숙인）</strong>」と「<strong>口入れ屋（職業介紹所 / Job Broker / 직업소개소）</strong>」に統一し、不要な旧キー 77 件を削除。</li>", // [UI]
  "help.changelog.v4_8.title": "🚀 v4.8 — セーブ集計モジュール・戦況2.0・12ヒロイン対応UI＆多言語全面刷新", // [UI]
  "help.changelog.v4_8_html": "<li><strong>セーブ集計モジュール＆戦況2.0</strong>：読み取り専用のセーブデータ集計モジュールを分離し、戦況タブを「<strong>⚔️ 競争・ペース</strong>（表／裏切替・初体験・勢い判定・男別傾向）」「<strong>🤰 血統・リスク・裏動向</strong>（<code>pregnancy × danger_log</code> 父親候補照合・危険日避妊集計・部位開発比較表・裏動向の内訳まとめ）」「<strong>📈 年表・推移</strong>（統一カプセル年表2.0＆複数セーブ変動・関連ログ一覧）」の3視点へ刷新しました。</li><li><strong>12ヒロイン対応レイアウト＆操作性強化</strong>：動的状態一覧の人数自動追従と妊娠バッジ省略表示、男女関係マトリクスの単一スクロール固定見出し、SVG関係図の男女4レイヤー集約（フォーカス時に極端な同性関係を自動表示）、個別編集の常駐リスト化＆左欄折りたたみ、ヒロイン性格表の行転置＆複数キー記憶ソートを実装しました。</li><li><strong>下宿人管理の下書き制・テンプレ個別ロック・第9シナリオ追加</strong>：下書き制の「⚙️ 下宿人管理」（並べ替え・欠番詰め・未保存警告）、4区分固定プレビュー＆モード別ロック、第9シナリオ「<strong>🏠 入居・同棲設定</strong>」と居住管理モーダル刷新を追加。全入力欄の <code>↺</code> ボタンを左配置へ統一し、7種類の数値リアルタイム色分けを導入しました。</li><li><strong>多言語キー構造の全面整理</strong>：セーブデータ対応キー（<code>titles.*</code>、<code>kokoroe.*</code>、<code>man.*</code>、<code>hero.*</code>、<code>side.*</code>、<code>item.*</code>、<code>map.*</code> 等）を内部構造へ統一し、マップアイコンをコード側へ分離して33セクション・孤児キー0を達成しました。</li>", // [UI]
  "help.changelog.v4_8_1.title": "✨ v4.8.1 — ver 0.14 最終安定版：戦況リスク警告強化・妊娠／恋人シナリオ拡充・UI 安定化", // [UI]
  "help.changelog.v4_8_1_html": "<li><strong>戦況 2.0 のネタバレ防止＆固定コントロール列</strong>：上部の重複 KPI カードを廃止し、視点 2 タブに異常件数バッジを集約。視点 1「自覚・任意」では裏履歴や記憶差分を完全に非表示とし、効率比較・危険日分析の切替バーをタイトル下固定配置へ刷新（空リスト時の操作不能バグも修正）。</li><li><strong>排卵誘発剤対応・全体潜在リスク警告＆体験版ホワイトリスト</strong>：妊娠判定で排卵剤（<code>ovul</code>）下の <code>believed: normal</code> 記録と薬効表示に対応。危険日分析に「🔮 全体潜在リスク警告」（体質・薬効・開発度・下宿人傾向を総合評価）と体験版 H 解禁ヒロインのホワイトリスト（霊夢・魔理沙・早苗・咲夜、実績ありは自動解放）を追加しました。</li><li><strong>妊娠状態マシン＆恋人確立シナリオ拡充</strong>：妊娠シナリオに排卵剤受胎・実父の無自覚1回裏補完（睡眠／泥酔）・7日以上での母乳自動付与と <code>reveal</code>／<code>told</code> 切替（父親不明時は自動非表示）を実装。恋人確立に未経験ヒロイン限定の初キス＆ゴムあり初体験（穏やか／情熱）を追加し、セーブ切替時の緑バナー残留も修正しました。</li><li><strong>妊娠フラグ＆通知の補完</strong>：個別編集の妊娠タグに <code>reveal</code> を追加（<code>told</code> は「妊娠報告済み」へ改称）、詳細パラメータへ <code>conceived_how</code> / <code>thought</code> / <code>denied</code> / <code>puzzled</code>、動的状態一覧へ妊娠報告待ち通知を追加しました。</li>", // [UI]
  "help.changelog.v4_9.title": "✨ v4.9 — 体験版 ver 0.5（Save v52）正式対応：12ヒロイン・マヨヒガ含む8エリア49室・アイコン刷新", // [UI]
  "help.changelog.v4_9_html": "<li><strong>12ヒロイン＆19先天素質へ全面対応</strong>：八雲紫・八雲藍・茨木華扇・上白沢慧音・藤原妹紅・紅美鈴を完全対応（関係図準拠の6色、12×12初期親密度、日給、好物ギフト24種、初期テンプレート12人分）。新先天素質6種と性格パラメータ6値（<code>chastity: loose</code> 修正・<code>libido: high／insatiable</code> 4段階化）を補完しました。</li><li><strong>素質 <code>arg</code> 保護＆クロスプール重複防止</strong>：藍の <code>serves (arg: yukari)</code> 等の引数付き素質を全域で保持・表示。<code>motherly</code> や部位敏感素質の初期保持も設計表・テンプレートで重複せず維持されます。</li><li><strong>8エリア49室マップ＆アイコン刷新</strong>：第8エリア「<strong>🏯 マヨヒガ</strong>（4室）」および人里（慧音・妹紅）・神社（華扇）・紅魔館（美鈴）の計8室を追加。長屋 <code>🛖</code>・屋敷 <code>🏠</code>・マヨヒガ <code>🏯</code>・住人管理 <code>🛎️</code> へアイコンを統一しました。</li><li><strong>Save v52 最適化＆新項目対応</strong>：対応下限を <code>Save v52</code>（<code>Trial ver 0.5</code>）へ更新（旧版は <code>v4.8.1</code>／<code>v4.5.1</code> へ案内）。廃止された <code>ap_free / stamina_free / judge</code> を整理し、<code>flags.unpaid_today</code> を遅延書き込み化、詳細モーダルに <code>home_room</code> と <code>sides.*.met</code> を追加しました。</li>", // [UI]
  "help.changelog.v4_9_1.title": "✨ v4.9.1 — 危険日自動算出・下宿人の好み推定・マップ施錠管理・序盤ブースト刷新", // [UI]
  "help.changelog.v4_9_1_html": "<li><strong>危険日自動算出・ランダム位相・未自覚妊娠の危険日表示</strong>：検証済み公式により既定を「<code>🌙 自動推算</code> ⇄ <code>🧭 手動校正</code>」へ刷新。3 種の全員シャッフル（ランダム／均等／対象4人分散）と個別 <code>💊</code> 排卵誘発トグル（妊娠中は自動ロック）を追加し、妊娠7日未満の未自覚期間も危険日当日のみ <code>🔥</code> を表示します。</li><li><strong>動的状態一覧の整理と共通リアルタイムエンジン化</strong>：一覧とマップで共通の行動・同室判定エンジンを導入。男女表に「酔い / 薬」統合列（しらふ非表示・酔い3段階色分け＆薬の寒色分離）と右端の超省スペース <code>🕵️</code> 新情報数カラムを新設し、現在地ボタンに <code>🔒</code> 施錠＆視線ツールチップ、下段に <code>💕 性交</code>・<code>☕ デート</code>・2段階二人きり（<code>👥</code>／<code>🚪</code>）タグと「夜の散歩中 (<code>🌌</code>)」を追加しました。</li><li><strong>下宿人の好み合致推定＆リアルタイムプレビュー</strong>：性格 OR 状況の判定規則と4段階枠線（★両方 ➔ 性格 ➔ 状況）を全タブ統一。Tab 0 状態表・関係マトリクス（<code>💘 好み</code> 切替追加）・Tab 1 ヒロイン頁・Tab 2 設計＆口入れ屋へ即時プレビューを統合し、<code>natural_ntr</code> を下宿人デザイン表／モーダルへ移設しました。</li><li><strong>SVG 関係図・マップ施錠管理・シナリオマクロ刷新</strong>：SVG 関係図に独立 <code>💗 開発度</code> レイヤー・等弧長楕円配置・対主人公マイナス好感の2段階稲妻線を追加。マップは 49 室の視線／施錠可否と 12 ヒロイン自室定数を整備し、23 室の <code>🔒/🔓</code> 切替・一括解錠・自室／転居済表示に対応。「👑 ハーレム黙認」の親密度同期と、「💰 序盤ブースト」の展開トグル刷新（<code>E〜S</code> 6 段階同期＋任意 AP 上書き＋商店上限アイテム補充）を実装しました。</li><li><strong>情報ジャンプ・戦況行為名・細部改善</strong>：把握情報モーダルの「↗ 弱み・噂ライブラリ」遷移先を修正し保有者を自動選択。<code>oral</code>／<code>cunni</code> 行為表示、妊娠の <code>alone</code>／<code>candidates</code>、投薬履歴の <code>meal</code>（食事）／<code>feed</code>（飲ませる）や <code>actor: \"solo\"</code> 表記を補完し、部位開発表へ体験版ホワイトリストを適用しました。</li>", // [UI]
  "help.changelog.v4_9_2.title": "🛠️ v4.9.2 — 全モジュール安定化・実機仕様の精密同期・無断キー汚染ゼロ＆第10シナリオ「下宿人の退去」",
  "help.changelog.v4_9_2_html": "<li><strong>無断キー汚染ゼロ＆全モジュール安定化</strong>：アイテム・詳細窓・キャラ個別頁（<code>man.affection</code> / <code>unpaid_today</code>）・経歴監査・宝珠／写真庫を全面<strong>遅延書き込み化</strong>し、閲覧のみで空配列や0値キーが増える問題を解消。差分比較・外部宝珠の空状態ボタン無反応バグ、ヘルプタブ無限ネスト、モーダル参照固定バグを根治しました。</li><li><strong>下宿人2段階退去＆共通住居コマンド層</strong>：実機挙動に合わせて「<strong>🛖 長屋へ移動 ⇄ 🏠 屋敷へ戻す</strong>」（<code>left_manor</code> 維持）および第10シナリオ「<strong>🚪 下宿人の退去（幻想郷から退去）</strong>」（<code>gone: true</code>・元恋人 <code>ex / faded</code> 化・<code>reclaim = 5</code>・敵対削除・同室ヒロインの <code>own_rooms</code> 維持）を実装。他タブ編集後のシナリオ復元警告と屋敷改装クリア時の新規Aランク称号撤回も追加しました。</li><li><strong>分析エンジン＆戦況 2.0 の実機仕様同期</strong>：主人公 <code>pc</code> の競技場アクションを <code>pc.recent_log</code> (inserted) 集計に対応、泥酔覚醒合意を表視点へ反映、睡眠薬（<code>pack.noncon.sleep_drug</code>）と貞操開放（<code>loose</code>）のリスク計算・部位表の <code>very_sensitive</code>／<code>dull</code>・表視点の気絶 <code>—</code> 徹底・3か所の体験版ホワイトリスト共通化・退去済み下宿人の履歴折れ線維持を実装しました。</li><li><strong>操作統一とモジュール分離</strong>：SVG関係図と推移グラフのダブルクリックを廃止し「クリック注目＋カード編集」および凡例 <code>🎯</code> 単独表示ボタンへ統一。差分比較は削除検知・別周回書き戻し保護・IME安全な即時検索を追加し、詳細窓へ <code>pregnancy.alone</code> と妊娠中排卵薬の片方向解除を補完、<code>blueprint_manager.js</code> から <code>modal_blueprint.js</code> を分離しました。</li>",
  "help.changelog.v4_9_4.title": "✨ v4.9.4 — 体験版 ver 0.51 対応、妊娠・退去シナリオの実機準拠、第 15 称号追加＆原文校正", // [UI]
  "help.changelog.v4_9_4_html": "<li><strong>🆕 体験版 ver 0.51（Save v52）対応</strong>：<code>ver 0.51</code> セーブとの完全な後方互換を確認し、下宿人の追加・整理や純潔リセット（完全初期化）を新版の状態項目に対応させました。サイト内の対応表記も <code>ver 0.5 / 0.51</code> へ統一しています。</li><li><strong>🤰 妊娠シナリオ＆戦況の父親予測を改善</strong>：妊娠 7 日未満でシナリオを適用する際、受胎前後に重なる他キャラの生行為記録を削除せず「ゴムあり」へ認識を書き換える挙動に改め、7 日以上は他キャラの履歴に一切触れず性交回数の重複加算も防ぎます。妊娠報告済みや恋人昇格時の連動も補完し、戦況の血統分析では外出しを父親候補へ含めて予測日数の範囲を実機判定へ近づけました。</li><li><strong>🚪 下宿人退去シナリオの実機準拠</strong>：退去時は喧嘩中・心変わり中のヒロインも交際中として元恋人（自然消滅）へ移行し、公認マークや残留状態をまとめて整理します（服従関係は維持）。他に在籍恋人がいる場合のみ略奪記録と恋敵への敵対上昇が発生します。</li><li><strong>🏅 第 15 称号の追加＆4 言語の実機原文校正</strong>：催眠カテゴリの称号「催眠術師」（全 15 称号）を追加し、不要となった旧版の日本語併記ツールチップを整理しました。全称号・全心得（番外 4 項目含む）・ヒロインの後天素質について 4 言語の実機原文校正を完了しています。</li>", // [UI]
  "help.changelog.v4_9_3.title": "🚀 v4.9.3 — 今回の変更確認・数値スナップショット＆自動適用・第11シナリオ特殊日付イベント・統合写真帳＆設定センター",
  "help.changelog.v4_9_3_html": "<li><strong>📋 今回の変更確認＆個別安全復元</strong>：上部バーに <code>📋 今回の変更 (N)</code> を新設。新規下宿人・同性親密度の対称キー・配列差分を自動集約し、7カテゴリフィルタ、IME安全な検索、空オブジェクト自動剪定付き <code>↺ 戻す</code>、該当画面への <code>↗ 該当箇所へ</code> 遷移、出力時 <code>$.content.men</code> 補完プレビューに対応しました。</li><li><strong>📸 数値スナップショット＆読込時自動適用</strong>：「今回の変更」から変更前元値（既定 <code>1× 1回限り</code>）や目標値を保存でき、4種の定型テンプレート抽出にも対応。項目別プレビュー選択適用、上から下の順での複数上書き、3段階の読込時通知（バナー＋1クリック取消／確認モーダル／サイレント）を備え、別セーブの不在キャラや高結合キーを安全に保護します。</li><li><strong>🎉 特殊日付イベント・統合写真帳＆実機データ補完</strong>：当日ロック・予約キャンセル・過去宴会残留消去を行う「📅 特殊日付イベント」確認モーダルと第11シナリオ「<strong>🎉 特殊日付イベント</strong>」（商店大セール／宴会／火照る日早朝 <code>lust +20</code>）を追加。写真帳は <code>pc.photos</code> と <code>pc.spy_shots</code> を統合し4ソース多軸フィルタ・選択一括削除・追加／編集モーダルに対応。後天素質 <code>distrust</code>・投薬経路 <code>tea</code>（お茶）・情報種別 <code>force</code>・番外心得 4 項目（<code>ap_free</code>／<code>stamina_free</code>／排他 <code>judge_success</code>⇄<code>judge_fail</code>）を補完しました。</li><li><strong>📅 デート重複検知・妊娠シナリオ改善＆独立 ⚙️ 設定センター</strong>：デート管理に全体表示・同日同時間帯の双方向重複検知・<code>📍 デート場所履歴</code> を追加。妊娠シナリオは 0〜13 日と受精日の双方向連動（開始前負数日・危険日周期外アラート・段階ショートカット）に対応。独立した <strong>⚙️ 設定センター</strong>（戦況ホワイトリスト永続化・出力前変更確認・<code>localStorage</code> 一括バックアップ＆4段階リセット）を新設し、好みチップや状態タグの意図しないページ遷移を整理しました。</li>",
  "help.about.dev_status_html": "<strong>開発・更新状況</strong>：本セーブエディタは現在も開発・調整を続けています。未体験のゲーム仕様も多いため、一部機能が不完全であったり、項目名が実機表記と異なる場合があります（項目名にカーソルを合わせるとセーブ内の英語キー名を確認できます）。個人制作のため<strong>更新は不定期</strong>となりますが、本ツールの不具合や実機表記との違いにお気づきの際は、スクリーンショットや実機テキストを添えて下の GitHub Issues よりお知らせいただけると助かります。", // [UI]
  "help.about.legacy_label": "旧バージョンのセーブを編集する場合は、GitHub より該当するオフライン版をご利用ください：", // [UI]
  "help.about.maintainer_line_html": "現在のバージョン：<code>{ver}</code> ｜ ツール制作・管理：<strong>{author}</strong>（個人制作・ゲーム原作者とは別）", // [UI]
  "help.about.sec_tool": "🛠️ 本セーブエディタについて", // [UI]
  "help.about.sec_versions": "📦 対応バージョン・旧版アーカイブ", // [UI]
  "help.about.ver_current_html": "現行版（<code>{ver}</code>）は体験版 <strong>ver 0.5 / 0.51</strong>（<code>Save v52</code>）専用です。これより古い、または新しいバージョンのセーブを読み込むと上部に自動で互換性通知を表示します。", // [UI]
  "help.link.github_issues": "🐛 不具合報告・要望 (Issues)", // [UI]
  "help.link.github_releases": "📦 すべての GitHub Releases を見る", // [UI]
  "help.link.github_repo": "💻 GitHub リポジトリ" // [UI]
};
