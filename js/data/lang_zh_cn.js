// === 简体中文 (zh_cn) ===

const LANG_ZH_CN = {
  // game_stats
  "stat.name": "名字",
  "stat.money": "金钱", // [ORIG]
  "stat.owed": "借款",
  "stat.lust": "性欲", // [ORIG]
  "stat.drunk": "醉意程度",
  "stat.trust": "信用", // [ORIG]
  "stat.self_trust": "自身信任度",
  "stat.charm": "魅力", // [ORIG]
  "stat.skill": "性技", // [ORIG]
  "stat.vitality": "体力", // [ORIG]
  "stat.stealth": "隐秘", // [ORIG]
  "stat.ap": "行动力", // [ORIG]
  "stat.stamina": "体力", // [ORIG]
  "stat.stamina_max": "体力上限", // [TEMP]
  "stat.condoms": "保险套",
  "drunk.0": "清醒",
  "drunk.1": "微醉", // [ORIG]
  "drunk.2": "大醉", // [ORIG]
  "drunk.3": "烂醉", // [ORIG]
  "drunk.other": "醉倒/其他 ({val}) [原值]",
  "stat.hypno": "催眠状态", // [TEMP]
  "stat.sleep_drug": "安眠药效中", // [TEMP]

  // game_pc_fields
  "pc.field.build": "体型",
  "pc.field.build.tip": "常见值如 medium",
  "pc.field.title": "目前称号",
  "pc.field.title.tip": "默认为 landlord",
  "pc.field.skip_days": "跳过天数设定",
  "pc.field.companion": "同行角色",
  "pc.field.companion.tip": "目前同行中的角色代码",
  "pc.field.companion_mode": "同行模式",
  "pc.field.exp_count": "过去经验次数",
  "pc.field.exp_partners": "过去经验人数",
  "pc.field.hypno_cast": "已施放过催眠",
  "pc.field.dev_owned": "持有装置",
  "pc.field.dev_stage": "装置阶段",
  "pc.field.dev_full": "装置已满",

  // game_titles
  "titles.hard_worker": "不辞辛劳", // [ORIG]
  "titles.hard_worker.cond": "由成就「挥汗的房东」(工作10次)解锁", // [ORIG]
  "titles.village_face": "人里的头面人物", // [ORIG]
  "titles.village_face.cond": "由成就「无人不知的房东」(信用达到A)解锁", // [ORIG]
  "titles.workshop_regular": "商店的老主顾", // [ORIG]
  "titles.workshop_regular.cond": "由成就「老主顾」 (在荷取的商店购买10次(包括宅邸改装订单))解锁", // [ORIG]
  "titles.nouveau_landlord": "暴发户房东", // [ORIG]
  "titles.nouveau_landlord.cond": "由成就「金光闪闪的起居室」(在起居室摆上金色荷取像)解锁", // [ORIG]
  "titles.elegant_landlord": "风雅的房东", // [ORIG]
  "titles.elegant_landlord.cond": "由成就「锦鲤畅游的庭院」(在庭院里挖大池塘,放养锦鲤)解锁", // [ORIG]
  "titles.famous_house": "远近闻名的宅邸之主", // [ORIG]
  "titles.famous_house.cond": "由成就「挂起招牌」(在大门挂上宅邸的招牌)解锁", // [ORIG]
  "titles.landlord": "房东", // [ORIG]
  "titles.landlord.cond": "从一开始", // [ORIG]
  "titles.good_landlord": "可靠的房东", // [ORIG]
  "titles.good_landlord.cond": "由成就「满房」(宅邸的单间全部住满)解锁", // [ORIG]
  "titles.traveler": "幻想乡的旅人", // [ORIG]
  "titles.traveler.cond": "由成就「游遍幻想乡」(造访所有区域)解锁", // [ORIG]
  "titles.sweets_regular": "甜品店的常客", // [ORIG]
  "titles.sweets_regular.cond": "由成就「名胜结伴游」(约会时去5个地方(和谁都可以))解锁", // [ORIG]
  "titles.doting": "慈父", // [ORIG]
  "titles.doting.cond": "由成就「呱呱坠地」(主人公的孩子出生)解锁", // [ORIG]
  "titles.sneak": "蹑手蹑脚的高手", // [ORIG]
  "titles.sneak.cond": "由成就「鬼迷心窍」(第一次偷东西、隐秘A)解锁", // [ORIG]
  "titles.photographer": "摄影师", // [ORIG]
  "titles.photographer.cond": "由成就「相册的一页」(相册里有10张)解锁", // [ORIG]
  "titles.ladies_man": "情圣", // [ORIG]
  "titles.ladies_man.cond": "由成就「恋人众多的寄宿屋」(同时与3人成为恋人)解锁", // [ORIG]
  "titles.hypnotist": "催眠师", // [ORIG]
  "titles.hypnotist.cond": "由成就「一切开始运转」(催眠装置达到阶段6)解锁", // [ORIG]

  // game_kokoroe
  "kokoroe.cat.life": "生活", // [ORIG]
  "kokoroe.wage.eff": "工作时的收入", // [ORIG]
  "kokoroe.wage.lv.1": "勤勉", // [ORIG]
  "kokoroe.wage.lv.2": "勤劳者", // [ORIG]
  "kokoroe.wage.lv.3": "超级劳动者", // [ORIG]
  "kokoroe.trust.eff": "信用的上升幅度", // [ORIG]
  "kokoroe.trust.lv.1": "笑脸迎人", // [ORIG]
  "kokoroe.trust.lv.2": "头面人物", // [ORIG]
  "kokoroe.nitori_price.eff": "荷取商店的价格", // [ORIG]
  "kokoroe.nitori_price.lv.1": "常客", // [ORIG]
  "kokoroe.nitori_price.lv.2": "砍价高手", // [ORIG]
  "kokoroe.cat.social": "社交", // [ORIG]
  "kokoroe.affection.eff": "好感度的上升幅度", // [ORIG]
  "kokoroe.affection.lv.1": "待人和善", // [ORIG]
  "kokoroe.affection.lv.2": "喜欢与人相处", // [ORIG]
  "kokoroe.affection.lv.3": "万人迷", // [ORIG]
  "kokoroe.invite.eff": "邀请来宅邸时被接受的容易度", // [ORIG]
  "kokoroe.invite.lv.1": "能说会道", // [ORIG]
  "kokoroe.invite.lv.2": "可靠的屋主", // [ORIG]
  "kokoroe.away_talk.eff": "在宅邸外面交谈时的好感度", // [ORIG]
  "kokoroe.away_talk.lv.1": "惯于旅行", // [ORIG]
  "kokoroe.away_talk.lv.2": "漂泊客", // [ORIG]
  "kokoroe.date_affection.eff": "约会时好感度的提升", // [ORIG]
  "kokoroe.date_affection.lv.1": "结伴同游", // [ORIG]
  "kokoroe.date_affection.lv.2": "名胜通", // [ORIG]
  "kokoroe.date_affection.lv.3": "幽会达人", // [ORIG]
  "kokoroe.date_hint.eff": "Lv1 给合她喜好的答案做标记 ○ ／ Lv2 不合她喜好的答案也做标记 ×", // [ORIG]
  "kokoroe.date_hint.lv.1": "善解人意", // [ORIG]
  "kokoroe.date_hint.lv.2": "心有灵犀", // [ORIG]
  "kokoroe.mother_talk.eff": "与有孩子的女孩交谈时的好感度", // [ORIG]
  "kokoroe.mother_talk.lv.1": "喜欢孩子", // [ORIG]
  "kokoroe.mother_talk.lv.2": "带娃能手", // [ORIG]
  "kokoroe.cat.stealth": "暗中", // [ORIG]
  "kokoroe.stealth.eff": "偷看失手、偷看、偷窃时被发现的几率", // [ORIG]
  "kokoroe.stealth.lv.1": "轻抬脚", // [ORIG]
  "kokoroe.stealth.lv.2": "轻落步", // [ORIG]
  "kokoroe.stealth.lv.3": "蹑手蹑脚", // [ORIG]
  "kokoroe.photo.eff": "拍照时被察觉的几率", // [ORIG]
  "kokoroe.photo.lv.1": "偷拍", // [ORIG]
  "kokoroe.photo.lv.2": "快拍", // [ORIG]
  "kokoroe.excuse.eff": "听到出轨传闻的其他恋人起疑的几率", // [ORIG]
  "kokoroe.excuse.lv.1": "开脱", // [ORIG]
  "kokoroe.excuse.lv.2": "巧舌如簧", // [ORIG]
  "kokoroe.cat.hypno": "催眠", // [ORIG]
  "kokoroe.hypno_odd.eff": "逐个施加催眠时「举止反常」的几率", // [ORIG]
  "kokoroe.hypno_odd.lv.1": "暗示高手", // [ORIG]
  "kokoroe.hypno_odd.lv.2": "术法老手", // [ORIG]
  "kokoroe.cat.extra": "番外", // [ORIG]
  "kokoroe.judge_success.eff": "主人公的判定必定成功", // [ORIG]
  "kokoroe.judge_success.lv.1": "必定成功", // [ORIG]
  "kokoroe.judge_fail.eff": "主人公的判定必定失败", // [ORIG]
  "kokoroe.judge_fail.lv.1": "必定失败", // [ORIG]
  "kokoroe.stamina_free.eff": "锻炼、工作、做爱都不消耗体力", // [ORIG]
  "kokoroe.stamina_free.lv.1": "体力不减少", // [ORIG]
  "kokoroe.ap_free.eff": "行动也不会减少行动力（时段只会通过「下一步」推进）", // [ORIG]
  "kokoroe.ap_free.lv.1": "行动力不减", // [ORIG]

  // game_hero_names
  "hero.name.full.reimu": "博丽灵梦", // [ORIG]
  "hero.name.full.marisa": "雾雨魔理沙", // [ORIG]
  "hero.name.full.sanae": "东风谷早苗", // [ORIG]
  "hero.name.full.sakuya": "十六夜咲夜", // [ORIG]
  "hero.name.full.yukari": "八云紫", // [ORIG]
  "hero.name.full.ran": "八云蓝", // [ORIG]
  "hero.name.full.alice": "爱丽丝·玛格特罗依德", // [ORIG]
  "hero.name.full.kasen": "茨木华扇", // [ORIG]
  "hero.name.full.keine": "上白泽慧音", // [ORIG]
  "hero.name.full.mokou": "藤原妹红", // [ORIG]
  "hero.name.full.nitori": "河城荷取", // [ORIG]
  "hero.name.full.meiling": "红美铃", // [ORIG]
  "hero.name.short.reimu": "灵梦", // [ORIG]
  "hero.name.short.marisa": "魔理沙", // [ORIG]
  "hero.name.short.sanae": "早苗", // [ORIG]
  "hero.name.short.sakuya": "咲夜", // [ORIG]
  "hero.name.short.yukari": "紫", // [ORIG]
  "hero.name.short.ran": "蓝", // [ORIG]
  "hero.name.short.alice": "爱丽丝", // [ORIG]
  "hero.name.short.kasen": "华扇", // [ORIG]
  "hero.name.short.keine": "慧音", // [ORIG]
  "hero.name.short.mokou": "妹红", // [ORIG]
  "hero.name.short.nitori": "荷取", // [ORIG]
  "hero.name.short.meiling": "美铃", // [ORIG]

  // game_hero_traits
  "hero.traits.sociability": "社交", // [ORIG]
  "hero.traits.sociability.aloof": "不太行…", // [ORIG]
  "hero.traits.sociability.aloof.desc": "好感度不易提升", // [ORIG]
  "hero.traits.sociability.reserved": "内敛", // [TEMP]
  "hero.traits.sociability.reserved.desc": "性格内敛谨慎", // [TEMP]
  "hero.traits.sociability.sociable": "善于交际", // [ORIG]
  "hero.traits.sociability.sociable.desc": "喜欢与大家聊天互动", // [TEMP]
  "hero.traits.chastity": "贞操观念", // [ORIG]
  "hero.traits.chastity.lover_only": "只和恋人", // [ORIG]
  "hero.traits.chastity.lover_only.desc": "只愿意与正式恋人发生亲密关系", // [TEMP]
  "hero.traits.chastity.cautious": "谨慎", // [ORIG]
  "hero.traits.chastity.cautious.desc": "对亲密关系态度谨慎", // [TEMP]
  "hero.traits.chastity.moody": "看心情", // [ORIG]
  "hero.traits.chastity.moody.desc": "视当下心情与气氛决定是否接受", // [TEMP]
  "hero.traits.chastity.loose": "和谁都能上床", // [ORIG]
  "hero.traits.chastity.loose.desc": "性欲高的话和谁都会上床", // [ORIG]
  "hero.traits.sociability.outgoing": "社交达人", // [ORIG]
  "hero.traits.sociability.outgoing.desc": "好感度容易提升", // [ORIG]
  "hero.traits.fickleness": "易动心程度", // [ORIG]
  "hero.traits.fickleness.devoted": "专一", // [ORIG]
  "hero.traits.fickleness.devoted.desc": "有心上人时,不容易被别人吸引", // [ORIG]
  "hero.traits.fickleness.careful": "谨慎", // [ORIG]
  "hero.traits.fickleness.careful.desc": "对恋爱对象选择谨慎", // [TEMP]
  "hero.traits.fickleness.easy": "容易动心", // [ORIG]
  "hero.traits.fickleness.easy.desc": "较容易受到他人吸引而动心", // [TEMP]
  "hero.traits.fickleness.fickle": "见异思迁", // [ORIG]
  "hero.traits.fickleness.fickle.desc": "光是心情不好就会变心", // [ORIG]
  "hero.traits.jealousy": "忌妒心", // [ORIG]
  "hero.traits.jealousy.indifferent": "不在意", // [ORIG]
  "hero.traits.jealousy.indifferent.desc": "几乎不会吃醋，对他人的花心较无动于衷", // [TEMP]
  "hero.traits.jealousy.easygoing": "大度", // [ORIG]
  "hero.traits.jealousy.easygoing.desc": "性格大度，不易吃醋", // [TEMP]
  "hero.traits.jealousy.jealous": "爱忌妒", // [ORIG]
  "hero.traits.jealousy.jealous.desc": "忌妒心强，发现劈腿会严重掉心情", // [TEMP]
  "hero.traits.jealousy.possessive": "占有欲强", // [ORIG]
  "hero.traits.jealousy.possessive.desc": "占有欲极强", // [TEMP]
  "hero.traits.initiative": "积极性", // [ORIG]
  "hero.traits.initiative.passive": "被动", // [ORIG]
  "hero.traits.initiative.passive.desc": "被动等待对方邀约", // [TEMP]
  "hero.traits.initiative.modest": "含蓄", // [TEMP]
  "hero.traits.initiative.modest.desc": "偶尔才会主动靠近", // [TEMP]
  "hero.traits.initiative.active": "积极", // [ORIG]
  "hero.traits.initiative.active.desc": "会主动找主角或房客邀约、夜袭", // [TEMP]
  "hero.traits.sensitivity": "敏感度", // [ORIG]
  "hero.traits.sensitivity.dull": "迟钝", // [ORIG]
  "hero.traits.sensitivity.dull.desc": "快感和开发度不易提升", // [ORIG]
  "hero.traits.sensitivity.slightly_dull": "略迟钝", // [ORIG]
  "hero.traits.sensitivity.slightly_dull.desc": "快感累积较慢", // [TEMP]
  "hero.traits.sensitivity.sensitive": "敏感", // [ORIG]
  "hero.traits.sensitivity.sensitive.desc": "身体敏感，容易累积快感与高潮", // [TEMP]
  "hero.traits.sensitivity.very_sensitive": "超敏感", // [ORIG]
  "hero.traits.sensitivity.very_sensitive.desc": "快感和开发度非常容易提升", // [ORIG]
  "hero.traits.loneliness": "怕寂寞", // [ORIG]
  "hero.traits.loneliness.fine": "不怕寂寞", // [ORIG]
  "hero.traits.loneliness.fine.desc": "独处也不会累积孤独感", // [TEMP]
  "hero.traits.loneliness.sometimes": "偶尔", // [ORIG]
  "hero.traits.loneliness.sometimes.desc": "偶尔会感到寂寞", // [TEMP]
  "hero.traits.loneliness.lonely": "怕寂寞", // [ORIG]
  "hero.traits.loneliness.lonely.desc": "容易感到寂寞，渴望陪伴", // [TEMP]
  "hero.traits.loneliness.needy": "求关注", // [ORIG]
  "hero.traits.loneliness.needy.desc": "极度怕寂寞，若不理她会主动找别人慰藉", // [TEMP]
  "hero.traits.libido": "性欲强度", // [ORIG]
  "hero.traits.libido.low": "淡泊", // [TEMP]
  "hero.traits.libido.low.desc": "性欲增长缓慢", // [TEMP]
  "hero.traits.libido.modest": "节制", // [TEMP]
  "hero.traits.libido.modest.desc": "标准性欲增长速度", // [TEMP]
  "hero.traits.libido.high": "旺盛", // [ORIG]
  "hero.traits.libido.high.desc": "性欲旺盛，容易累积欲望", // [TEMP]
  "hero.traits.libido.insatiable": "绝伦", // [ORIG]
  "hero.traits.libido.insatiable.desc": "无论多少次都会索求", // [ORIG]
  "hero.traits.shyness": "羞耻心", // [ORIG]
  "hero.traits.shyness.shy": "害羞", // [ORIG]
  "hero.traits.shyness.shy.desc": "在有人看着的地方不接受", // [ORIG]
  "hero.traits.shyness.normal": "普通", // [ORIG]
  "hero.traits.shyness.normal.desc": "一般羞耻心", // [TEMP]
  "hero.traits.shyness.bold": "大胆", // [ORIG]
  "hero.traits.shyness.bold.desc": "大胆甚至喜欢被人窥视或露出", // [TEMP]

  // game_hero_fields
  "hero.field.clothing.normal": "正常穿着", // [TEMP]
  "hero.field.clothing.underwear": "内衣", // [TEMP]
  "hero.field.clothing.nude": "裸体", // [TEMP]
  "hero.field.fav_known": "已知喜爱礼物",
  "hero.field.fav_known.tip": "聊天得知的喜爱礼物记录",
  "hero.field.clothing": "服装状态",
  "hero.field.drunk_asleep": "醉倒睡着",
  "hero.field.solo_checked": "单独判定",
  "hero.field.solo_checked.tip": "solo_checked：执行动作后会转为 true，推测为本时段是否已判定过单独事件",
  "hero.field.met_today": "今日已见面",
  "hero.field.company_today": "今日有人陪伴",
  "hero.field.resident_since": "入住起始天数",
  "hero.field.resident_since.tip": "-1 代表未入住",
  "hero.field.home_room": "固定归宿覆写", // [UI]
  "hero.field.home_room.tip": "Save v52 新增：指定女角夜间默认归宿房间（留空则依默认自宅或入住房间判定）。", // [UI]
  "hero.field.hypno_depth": "催眠深度",
  "hero.field.lodge_with": "搬入房客",
  "hero.field.lodge_with.tip": "搬入某位房客房间同住时绑定的男角代码（独立于 own_rooms）",
  "hero.field.body_lean": "身体沦陷对象",
  "hero.field.body_lean.tip": "身体倾向／沦陷的对象（达成对应 NTR／专属结局的关键字段）",
  "hero.tc.orgasms": "累计高潮数",
  "hero.tc.creampies": "累计内射数",
  "hero.tc.creampies.tip": "实测满 5 次即触发解锁「喜欢内射」后天素质",
  "hero.tc.cheats": "累计出轨次数",
  "hero.tc.paid_sex": "金钱交易次数",
  "hero.tc.reports_man": "主动倾诉次数",
  "hero.tc.tip": "后天素质解锁用的底层累计计数器",
  "hero.field.mark": "吻痕／事后痕迹",
  "hero.field.mark.tip": "留有亲密痕迹的对象与天数，点击清除可一并重置目击状态",
  "hero.field.mark_seen": "痕迹已被看见",
  "hero.field.report_due": "待触发倾诉排程",
  "hero.field.report_due.tip": "隔天预计跑来报告昨夜互动的排程事件",
  "hero.field.fertility": "受孕难易度", // [ORIG]
  "hero.field.fertility.tip": "影响受孕概率",
  "hero.field.fertility.off": "关", // [ORIG]
  "hero.field.fertility.off.desc": "不会受孕",
  "hero.field.fertility.low": "难孕", // [ORIG]
  "hero.field.fertility.low.desc": "受孕概率较低",
  "hero.field.fertility.normal": "普通", // [ORIG]
  "hero.field.fertility.normal.desc": "标准受孕概率",
  "hero.field.fertility.high": "容易", // [ORIG]
  "hero.field.fertility.high.desc": "受孕概率较高",
  "hero.field.fertility.certain": "必定", // [ORIG]
  "hero.field.fertility.certain.desc": "危险日无套内射必定受孕",
  "hero.tc.body_paid": "肉体抵费次数",
  "hero.tc.public_orgasms": "公开高潮次数",
  "hero.tc.forced": "被强迫次数",
  "hero.field.talent_ask": "素质再判定冷却",
  "hero.field.talent_ask.tip": "移除已获得的后天素质后，需再达到的累计次数门槛（例如移除淫乱后高潮次数 +20 才再次询问）；删除可立即重置冷却",
  "hero.field.leave_grace": "离开缓冲截止日",
  "hero.field.leave_grace.tip": "女孩准备离开宅邸的宽限截止日（-1 表示未触发）",
  "hero.field.leaving": "即将离开状态",
  "hero.field.leaving.tip": "记录女孩准备离开宅邸的倒数与原因；点击清除可取消离开状态",
  "hero.field.ask_off": "拒绝不再询问 (ask_off)",
  "hero.field.ask_off.tip": "记录女孩事后拒绝转为「淫乱／服从」后不再询问的项目；删除即可重新触发询问",

  // game_hero_talents
  "hero.talent.innate.money_weak": "抵挡不住金钱", // [ORIG]
  "hero.talent.innate.money_weak.desc": "被亮出钱来就难以拒绝", // [ORIG]
  "hero.talent.innate.drinker": "爱喝酒", // [ORIG]
  "hero.talent.innate.drinker.desc": "经常在晚上的起居室喝酒", // [ORIG]
  "hero.talent.innate.strong_drinker": "酒量好", // [ORIG]
  "hero.talent.innate.strong_drinker.desc": "酒量极佳不易被灌醉", // [ORIG]
  "hero.talent.innate.flirty": "随性好约", // [ORIG]
  "hero.talent.innate.flirty.desc": "容易答应轻佻的邀请", // [ORIG]
  "hero.talent.innate.night_owl": "夜猫子", // [ORIG]
  "hero.talent.innate.night_owl.desc": "深夜经常外出走动", // [ORIG]
  "hero.talent.innate.danger_heat": "危险期亢奋", // [ORIG]
  "hero.talent.innate.danger_heat.desc": "危险期时性欲容易积累", // [ORIG]
  "hero.talent.innate.guiltless": "罪恶感淡薄", // [ORIG]
  "hero.talent.innate.guiltless.desc": "出轨败露也不在意。\n对自己的出轨也毫无愧疚。\n和房客上床的第二天,有时会主动来讲给你听", // [ORIG]
  "hero.talent.innate.temperamental": "喜怒无常", // [ORIG]
  "hero.talent.innate.temperamental.desc": "心情变动很大,迟迟不能恢复", // [ORIG]
  "hero.talent.innate.dependent": "依赖", // [ORIG]
  "hero.talent.innate.dependent.desc": "成为恋人后不容易变心,但放着不管的话寂寞会大量积累", // [ORIG]
  "hero.talent.innate.crybaby": "爱哭鬼", // [ORIG]
  "hero.talent.innate.crybaby.desc": "脚踏两船败露时会哭着逼问,心情好几天都不会恢复", // [ORIG]
  "hero.talent.innate.shy_stranger": "怕生", // [ORIG]
  "hero.talent.innate.shy_stranger.desc": "对陌生的对象,好感度不易提升", // [ORIG]
  "hero.talent.innate.cool": "冷静", // [ORIG]
  "hero.talent.innate.cool.desc": "心情不太变动,很快就会恢复", // [ORIG]
  "hero.talent.innate.serious": "认真", // [ORIG]
  "hero.talent.innate.serious.desc": "白天不离开岗位,会拒绝白天的邀请", // [ORIG]
  "hero.talent.innate.pushover": "架不住强推", // [ORIG]
  "hero.talent.innate.pushover.desc": "被强硬地推一把就拒绝不了", // [ORIG]
  "hero.talent.innate.wants_led": "想被主导", // [ORIG]
  "hero.talent.innate.wants_led.desc": "在被对方主导的行为中很有感觉(不包括强迫)", // [ORIG]
  "hero.talent.innate.drifter": "无根浮萍", // [ORIG]
  "hero.talent.innate.drifter.desc": "容易接受入住的邀请,但要离开的征兆也来得早", // [ORIG]
  "hero.talent.innate.leads": "喜欢主导", // [ORIG]
  "hero.talent.innate.leads.desc": "在自己主导的行为(女孩是骑乘位、口交、乳交,男人是正常位、爱抚、寸止)中,自己和对方都会很有感觉", // [ORIG]
  "hero.talent.innate.serves": "侍奉主人", // [ORIG]
  "hero.talent.innate.serves.desc": "在主人住进宅邸之前,不会接受入住宅邸的邀请", // [ORIG]
  "hero.talent.innate.solo_prone": "容易自慰", // [ORIG]
  "hero.talent.innate.solo_prone.desc": "一个人的时候容易自己抚慰自己", // [ORIG]
  "hero.talent.acq.sensitive_mouth": "嘴巴敏感", // [ORIG]
  "hero.talent.acq.sensitive_mouth.desc": "接吻和用嘴做时快感很大", // [ORIG]
  "hero.talent.acq.sensitive_breast": "胸部敏感", // [ORIG]
  "hero.talent.acq.sensitive_breast.desc": "胸部被玩弄时快感很大", // [ORIG]
  "hero.talent.acq.sensitive_pussy": "私处敏感", // [ORIG]
  "hero.talent.acq.sensitive_pussy.desc": "手指、舔舐、插入的快感很大", // [ORIG]
  "hero.talent.acq.lewd": "淫乱", // [ORIG]
  "hero.talent.acq.lewd.desc": "性欲强一级,贞操观念松一级。\n也容易主动约不是恋人的对象,被强行推倒也会就那样接受。\n和房客上床的第二天,有时会主动来讲给你听", // [ORIG]
  "hero.talent.acq.creampie_lover": "喜欢内射", // [ORIG]
  "hero.talent.acq.creampie_lover.desc": "记住了被内射的滋味。\n台词会改变", // [ORIG]
  "hero.talent.acq.cheater": "出轨癖", // [ORIG]
  "hero.talent.acq.cheater.desc": "明明有恋人,却多次和别的对象上床。\n即使有恋人也容易答应邀请", // [ORIG]
  "hero.talent.acq.motherly": "母性", // [ORIG]
  "hero.talent.acq.motherly.desc": "想照顾人、包容人的心情很强。\n生下孩子后也会获得。\n台词会改变", // [ORIG]
  "hero.talent.acq.tells_all": "话匣子", // [ORIG]
  "hero.talent.acq.tells_all.desc": "多次说起和房客之间的事后,变得想说了。\n和房客上床的第二天,会主动来讲给你听", // [ORIG]
  "hero.talent.acq.exhibitionist": "露出癖", // [ORIG]
  "hero.talent.acq.exhibitionist.desc": "在有人看着的地方一次次高潮,渐渐想被人看了。\n羞耻心会变成「想被看」。\n和房客上床的第二天,有时会主动来讲给你听", // [ORIG]
  "hero.talent.acq.milk": "母乳", // [ORIG]
  "hero.talent.acq.milk.desc": "从肚子变大起,到生下孩子后的一小段时间内会分泌母乳。\n台词会改变", // [ORIG]
  "hero.talent.acq.seducer": "色诱", // [ORIG]
  "hero.talent.acq.seducer.desc": "多次用身体抵付生活费之后,用身体抵付成了习惯。\n即使有钱,早上也会来问能不能用身体抵付", // [ORIG]
  "hero.talent.acq.sells_body": "为钱上床", // [ORIG]
  "hero.talent.acq.sells_body.desc": "多次以金钱为交换和人上床。\n被亮出钱来,就再也无法拒绝", // [ORIG]
  "hero.talent.acq.distrust": "不信任男性", // [ORIG]
  "hero.talent.acq.distrust.desc": "多次遭受强迫,变得无法相信男人。\n好感度不易提升", // [ORIG]

  // game_man_axes
  "man.axes.roughness": "玩法", // [ORIG]
  "man.axes.roughness.tip": "前戏长短与抽插激烈程度", // [UI]
  "man.axes.roughness.gentle": "温柔", // [ORIG]
  "man.axes.roughness.gentle.desc": "前戏很长，动作缓慢", // [ORIG]
  "man.axes.roughness.normal": "普通", // [ORIG]
  "man.axes.roughness.normal.desc": "适度地吊胃口，适度地激烈", // [ORIG]
  "man.axes.roughness.rough": "激烈", // [ORIG]
  "man.axes.roughness.rough.desc": "前戏很短，快速抽插，就算对方昏过去也会继续", // [ORIG]
  "man.axes.taste_trait.quiet": "文静的女孩", // [ORIG]
  "man.axes.taste_trait.quiet.desc": "喜欢在人际交往上比较拘谨的女孩", // [ORIG]
  "man.axes.taste_trait.shy": "害羞的女孩", // [ORIG]
  "man.axes.taste_trait.shy.desc": "喜欢羞耻心强的女孩", // [ORIG]
  "man.axes.taste_trait.bold": "好强的女孩", // [ORIG]
  "man.axes.taste_trait.bold.desc": "喜欢积极的女孩", // [ORIG]
  "man.axes.taste_scene.lonely": "怕寂寞的女孩", // [ORIG]
  "man.axes.taste_scene.lonely.desc": "喜欢积攒了寂寞的女孩", // [ORIG]
  "man.axes.taste_scene.taken": "有恋人的女孩", // [ORIG]
  "man.axes.taste_scene.taken.desc": "喜欢有恋人的女孩。如果是你的恋人,还可能逼你借给他", // [ORIG]
  "man.axes.approach.court": "认真追求", // [ORIG]
  "man.axes.approach.court.desc": "提升好感度，让她成为恋人。约她约会，送她礼物", // [ORIG]
  "man.axes.approach.body": "从身体开始", // [ORIG]
  "man.axes.approach.body.desc": "在关系变好之前就邀请，让她成为炮友。劝酒，用钱买。对死板的女孩会慢慢接近", // [ORIG]
  "man.axes.keep.devoted": "专一", // [ORIG]
  "man.axes.keep.devoted.desc": "只照顾攻略到的 1 个人，不追求其他人。会发展到怀孕、私奔", // [ORIG]
  "man.axes.keep.harem": "后宫", // [ORIG]
  "man.axes.keep.harem.desc": "攻略到的女孩不放手，接着攻略下一个。就算出轨败露也说「两个都很重要」", // [ORIG]
  "man.axes.stance.normal": "普通", // [ORIG]
  "man.axes.stance.normal.desc": "无论在你面前还是背后都照常出手", // [ORIG]
  "man.axes.taste_trait": "性格喜好", // [ORIG]
  "man.axes.taste_trait.tip": "房客较容易锁定的女孩性格类型", // [UI]
  "man.axes.taste_scene": "状况喜好", // [ORIG]
  "man.axes.taste_scene.tip": "房客较容易锁定的女孩当前处境", // [UI]
  "man.axes.approach": "攻略方式", // [ORIG]
  "man.axes.approach.tip": "房客攻略女孩时偏好的切入路线（认真追求／从身体开始）", // [UI]
  "man.axes.keep": "维系方式", // [ORIG]
  "man.axes.keep.tip": "确立关系后维持专一或继续扩张后宫", // [UI]
  "man.axes.stance": "对你的态度", // [ORIG]
  "man.axes.stance.tip": "房客的行为立场轴（目前仅实测观测到 normal，存档若有新值将自动补列）", // [UI]
  "man.axes.taste_scene.single": "没有恋人的女孩", // [ORIG]
  "man.axes.taste_scene.single.desc": "喜欢没有恋人的女孩，得知对方有恋人就会收手", // [ORIG]

  // game_man_fields
  "man.field.hands_off_id": "收手目标",
  "man.field.hands_off_days": "收手剩余天数",
  "man.field.steer_id": "盯上目标",
  "man.field.steer_days": "盯上剩余天数",
  "man.field.today": "今日关注女角",
  "man.field.idle_slots": "闲置时段数",
  "man.field.since_day": "入住起始天数",
  "man.field.numbed_day": "麻痹天数",
  "man.field.numbed_day.tip": "-1 代表无",
  "man.field.gone": "已离开宅邸",
  "man.field.gone.tip": "只读显示：由游戏内请离机制控制，为避免破坏 5 人上限与房间逻辑，不开放手动切换",
  "man.field.pattern": "类型",
  "man.field.pattern.tip": "决定初始性格模板与行为倾向",
  "man.field.power": "强度",
  "man.field.size": "阴茎尺寸",
  "man.field.size.tip": "影响尺寸评价与开发负担",
  "man.field.cum_speed": "射精快慢",
  "man.field.cum_speed.tip": "决定行为持续时间长短",
  "man.field.initiative": "主动性",
  "man.field.pattern.naive": "纯朴", // [ORIG]
  "man.field.pattern.naive.desc": "态度老实，初期主动性较低",
  "man.field.pattern.chara": "轻浮", // [ORIG]
  "man.field.pattern.chara.desc": "轻浮外向，擅长搭讪与聊天",
  "man.field.pattern.pushy": "强势男", // [ORIG]
  "man.field.pattern.pushy.desc": "作风霸道，容易强势进攻",
  "man.field.pattern.femboy": "男娘", // [ORIG]
  "man.field.pattern.femboy.desc": "伪娘体型，外观中性",
  "man.field.power.weak": "弱", // [ORIG]
  "man.field.power.weak.desc": "不擅长说服也不擅长逼迫，腕力比主角弱",
  "man.field.power.mid": "中", // [ORIG]
  "man.field.power.mid.desc": "说服力与腕力与主角相当",
  "man.field.power.strong": "强", // [ORIG]
  "man.field.power.strong.desc": "擅长说服，会早早对主角的恋人出手，腕力在主角之上",
  "man.field.power.strongest": "最强", // [ORIG]
  "man.field.power.strongest.desc": "即使主角在眼前仍会当面搭讪，从第一天就锁定主角的恋人",
  "man.field.size.tiny": "极小", // [ORIG]
  "man.field.size.tiny.desc": "极小尺寸：容易进入，不易造成疼痛",
  "man.field.size.small": "偏小", // [ORIG]
  "man.field.size.small.desc": "偏小尺寸：负担较低",
  "man.field.size.large": "大", // [ORIG]
  "man.field.size.large.desc": "较大尺寸：快感与负担皆高",
  "man.field.size.huge": "特大", // [ORIG]
  "man.field.size.huge.desc": "特大尺寸：极具压迫感，初体验易疼痛但开发后快感极高",
  "man.field.cum_speed.early": "早泄",
  "man.field.cum_speed.early.desc": "行为很快就结束",
  "man.field.cum_speed.normal": "普通", // [ORIG]
  "man.field.cum_speed.normal.desc": "标准的持久力",
  "man.field.cum_speed.late": "持久",
  "man.field.cum_speed.late.desc": "能够持续很久，对方更容易多次高潮",
  "man.field.target.empty": "无目标",
  "man.field.won": "已攻略对象 (won)",
  "man.field.won.tip": "记录该房客已攻略／收服的女孩名单",
  "man.field.tossed": "已放弃对象 (tossed)",
  "man.field.tossed.tip": "记录该房客已放弃或淘汰的女孩名单",
  "man.field.power.tip": "房客强度标签（手动切换不再自动覆写四维，请在下方独立微调；随机重骰时会作为四维基准）", // [UI]
  "man.field.left_manor": "曾搬至长屋",
  "man.field.target": "攻略目标",

  // game_man_talents
  "man.talent.night_raid": "夜袭", // [TEMP]
  "man.talent.night_raid.desc": "深夜潜入独自熟睡的女角房间",
  "man.talent.ply_drink": "劝酒灌醉", // [TEMP]
  "man.talent.ply_drink.desc": "夜晚在客厅劝酒灌醉目标并带回自己房间",
  "man.talent.blackmail": "威胁", // [TEMP]
  "man.talent.blackmail.desc": "利用目击或听闻的把柄威胁女角",
  "man.talent.ntr_hobby": "夺爱癖", // [ORIG]
  "man.talent.ntr_hobby.desc": "会主动拜托主角把恋人借他抱",
  "man.talent.leads": "喜欢主导", // [ORIG]
  "man.talent.leads.desc": "自己主导行为时，双方快感更高",
  "man.talent.wants_led": "想被主导", // [ORIG]
  "man.talent.wants_led.desc": "被女方主导支配时快感更高",
  "man.talent.grow_charm": "万人迷", // [ORIG]
  "man.talent.grow_charm.desc": "魅力成长速度大幅提升",
  "man.talent.grow_stealth": "蹑手蹑脚", // [ORIG]
  "man.talent.grow_stealth.desc": "隐匿成长速度大幅提升",
  "man.talent.grow_vitality": "元气满满", // [ORIG]
  "man.talent.grow_vitality.desc": "锻炼时体力上限更容易提升",
  "man.talent.grow_skill": "灵巧", // [ORIG]
  "man.talent.grow_skill.desc": "性技成长速度大幅提升",
  "man.talent.potent": "精力强", // [ORIG]
  "man.talent.potent.desc": "射精量大，极易让女角受孕",

  // game_relations
  "rel.relation": "关系状态",
  "rel.flags": "关系标记",
  "rel.flags_tip": "点击展开／收起关系标记开关",
  "rel.f2pc_aff": "{name} ➔ 主角好感",
  "rel.f2pc_mood": "{name} ➔ 主角心情",
  "rel.f2m_aff": "{name} ➔ 男方好感",
  "rel.f2m_mood": "{name} ➔ 男方心情",
  "rel.m2f_aff": "男方 ➔ {name}好感",
  "rel.loneliness": "寂寞", // [ORIG]
  "rel.dev": "开发度",
  "rel.avoid_until": "害怕/躲避至",
  "rel.lend_level": "出借允许程度",
  "side.field.date_count": "约会次数",
  "side.field.together_count": "共度次数",
  "side.field.jealous_days": "吃醋天数",
  "side.field.atone_days": "赔罪天数",
  "side.field.low_mood_days": "低落天数",
  "side.field.mood_block_days": "心情锁定天数",
  "side.field.assaults": "记得的强迫次数",
  "side.field.coercions": "记得的胁迫次数",
  "side.field.negative_clear.tip": "归零有助于洗白负面记忆",
  "side.field.was_lover": "交往经历", // [UI]
  "side.field.was_lover.tip": "一旦与该对象成为恋人即永久标记（交往期间与分手后皆会保留）；男角自然交往／分手不会自动触发，推测专属于主角线或特定事件", // [UI]
  "side.field.met": "曾见过面 (met)", // [UI]
  "side.field.met.tip": "Save v52 新增：是否曾与该对象正式碰面（影响初次见面判定）。", // [UI]
  "side.field.surpass_count": "超越恋人最佳次数",
  "side.field.surpass_count.tip": "性爱表现超越原恋人最佳记录的累计次数",
  "side.field.faint_count": "累计昏厥次数",
  "side.field.waver_to": "变心目标对象",
  "side.field.waver_to.tip": "关系处于「变心 (wavering)」时正在动摇倾向的对象",
  "side.field.how": "成为恋人途径",
  "side.field.how.tip": "常见值：straight（正常告白）、stole（横刀夺爱）",
  "side.field.ex_reason": "分手原因",
  "side.field.ex_reason.tip": "常见值：cheated（劈腿分手）、dumped（被甩）；清空可洗白分手记录",
  "side.field.accepted": "默许劈腿／后宫名单",
  "side.field.accepted.tip": "此女角已默许该对象同时交往的其他女角（开启时同步写入 accept_how: smooth）",
  "side.field.lend_level.all": "全部允许", // [TEMP]
  "side.field.lend_level.condom": "必须戴套", // [TEMP]
  "side.field.lend_level.mouth": "仅限口交", // [TEMP]
  "side.field.lend_level.none": "不允许", // [TEMP]
  "side.rel.stranger": "熟人", // [ORIG]
  "side.rel.friend": "朋友", // [ORIG]
  "side.rel.crush": "暗恋", // [ORIG]
  "side.rel.lover": "恋人", // [ORIG]
  "side.rel.wavering": "变心", // [ORIG]
  "side.rel.quarrel": "吵架中", // [ORIG]
  "side.rel.ex": "前恋人", // [ORIG]
  "side.rel.hate": "反感 / 讨厌", // [ORIG]
  "side.rel.coerced": "被威胁中", // [ORIG]
  "side.rel.submit": "顺从", // [ORIG]
  "side.how.straight": "正常告白",
  "side.how.stole": "横刀夺爱",
  "side.how.back": "破镜重圆",
  "side.ex_reason.cheated": "劈腿分手",
  "side.ex_reason.dumped": "被甩了", // [ORIG]
  "side.ex_reason.mutual": "和平分手",
  "side.ex_reason.persuaded": "被劝分手",
  "side.ex_reason.swayed": "变心移情",
  "side.ex_reason.neglect": "冷落疏远",
  "side.ex_reason.forced": "强迫事件",
  "side.ex_reason.hypno": "催眠影响",
  "side.field.tiff_day": "最近小争执日",
  "side.field.tiff_day.tip": "tiff_day：日常小拌嘴发生天数（与正式吵架中 quarrel 不同）",
  "side.field.hate_tier": "厌恶分级",
  "side.field.hate_tier.tip": "hate_tier：重度厌恶状态分级（如 severe）",
  "side.field.unaware_sex": "无意识亲密次数",
  "side.field.unaware_sex.tip": "本人在睡眠／昏迷或忘却药后不记得的亲密次数（使用忘却药会保留此计数而不恢复处女）",
  "side.field.low_mood_days.tip": "心情低于 40 即会在跨日时扣减好感并累计低心情天数",
  "side.ex_reason.faded": "不了了之", // [ORIG]
  "side.field.lend_level": "出借允许程度",

  // game_flags
  "side.flag.is_public": "公开", // [ORIG]
  "side.flag.is_public.tip": "is_public：公开恋人关系（全员知情）",
  "side.flag.was_lover": "交往经历", // [UI]
  "side.flag.was_lover.tip": "was_lover：是否已有与该对象成为恋人的记录（交往中与分手后皆会维持）", // [UI]
  "side.flag.disdain": "嫌恶",
  "side.flag.disdain.tip": "disdain：抱持轻蔑/嫌恶标记",
  "side.flag.foul": "违约",
  "side.flag.foul.tip": "foul：违反约定（如强行内射或欺骗）",
  "side.flag.cheat_open": "出轨摊牌",
  "side.flag.cheat_open.tip": "cheat_open：出轨行为已在双方间摊牌",
  "side.flag.self_confessed": "主动坦白",
  "side.flag.self_confessed.tip": "self_confessed：女方主动向恋人坦白出轨",
  "side.flag.last_dumped": "刚被甩",
  "side.flag.last_dumped.tip": "last_dumped：最近一次分手是被对方甩掉",
  "hero.flag.asleep": "熟睡中",
  "hero.flag.asleep.tip": "asleep：目前正在熟睡（可夜袭）",
  "hero.flag.solo": "自慰中",
  "hero.flag.solo.tip": "solo：当下正在房间里自我安慰",
  "hero.flag.bathing_home": "入浴中",
  "hero.flag.bathing_home.tip": "bathing_home：正在宅邸浴室洗澡",
  "hero.flag.sleepless": "失眠中",
  "hero.flag.sleepless.tip": "sleepless：当晚失眠睡不着觉",
  "hero.preg.known": "已察觉怀孕",
  "hero.preg.known.tip": "known：女方已发现自己怀孕（满7天显怀后自动开启）",
  "hero.preg.told": "已告知怀孕",
  "hero.preg.told.tip": "told：是否已完成怀孕告知／询问对话（包含向认定生父摊牌，或生父不明时触发「完全没印象」询问）",
  "hero.preg.forced": "强迫受孕",
  "hero.preg.forced.tip": "forced：因强迫行为受孕",
  "hero.preg.man_accepts_child": "男方认领",
  "hero.preg.man_accepts_child.tip": "man_accepts_child：男方已同意承担孩子责任",
  "man.flag.natural_ntr": "自然NTR",
  "man.flag.natural_ntr.tip": "natural_ntr：会主动介入主角的恋人",
  "man.flag.gave_up": "已放弃",
  "man.flag.gave_up.tip": "gave_up：竞争受挫后进入放弃退缩状态",
  "man.flag.sedated": "镇静/昏睡中",
  "man.flag.sedated.tip": "sedated：被下镇静剂处于昏睡/冷静状态",
  "man.flag.trained": "今日已训练",
  "man.flag.trained.tip": "trained：今天是否已进行过自我锻炼",
  "man.flag.worked": "今日已工作",
  "man.flag.worked.tip": "worked：今天是否已外出打工",
  "man.flag.apology_tried": "已尝试道歉",
  "man.flag.apology_tried.tip": "apology_tried：惹怒对方后已尝试道歉",
  "hero.preg.reveal": "待见面摊牌",
  "hero.preg.reveal.tip": "reveal：满 7 天察觉且认定特定生父时开启，下次见面即触发怀孕摊牌询问（生父不明时游戏固定设为 false）",
  "hero.preg.conceived_how": "受孕途径",
  "hero.preg.conceived_how.tip": "conceived_how：无自觉受孕时记录方式（如 drunk、sleep）；一般受孕为空字符串",
  "hero.preg.thought": "曾暂缓考虑",
  "hero.preg.thought.tip": "thought：见面摊牌时曾选择「让我考虑一下」后转为 true（下次见面仅剩承认／装傻，之后维持 true）",
  "hero.preg.denied": "生父装傻否认",
  "hero.preg.denied.tip": "denied：摊牌时选择「装傻」否认后转为 true，后续将触发专属对话分支",
  "hero.preg.puzzled": "困惑（生父不明）",
  "hero.preg.puzzled.tip": "puzzled：生父不明且满 7 天见面触发「完全没印象」询问（关心／装不知道）后新增为 true",
  "hero.preg.alone": "独自抚养", // [UI]
  "hero.preg.alone.tip": "alone：多人内射察觉怀孕时主角否认孩子，女角决定独自生下并抚养", // [UI]

  // game_items
  "item.vigor": "恢复药", // [ORIG]
  "item.sedative": "麻痹药", // [ORIG]
  "item.aphro": "春药", // [ORIG]
  "item.ovul": "促排卵药", // [ORIG]
  "item.forget": "遗忘药", // [ORIG]
  "item.stamina": "强精剂", // [ORIG]
  "item.sleep": "安眠药", // [ORIG]
  "item.camera": "相机", // [ORIG]
  "item.spy_camera": "偷拍相机", // [ORIG]
  "item.master_key": "万能钥匙", // [ORIG]
  "item.letter_paper": "信纸", // [ORIG]
  "item.sake": "酒", // [ORIG]
  "item.ring": "戒指", // [ORIG]
  "item.holed_condom": "扎孔的套", // [ORIG]
  "item.aphro_incense": "春药香", // [ORIG]
  "item.sleep_incense": "安眠香", // [ORIG]
  "item.yokan": "羊羹", // [ORIG]
  "item.tea": "上等绿茶", // [ORIG]
  "item.mushroom": "稀有蘑菇", // [ORIG]
  "item.book": "古书", // [ORIG]
  "item.manju": "馒头", // [ORIG]
  "item.ribbon": "丝绸缎带", // [ORIG]
  "item.black_tea": "舶来红茶", // [ORIG]
  "item.flowers": "花束", // [ORIG]
  "item.fine_sake": "上等好酒", // [ORIG]
  "item.aburaage": "油豆腐", // [ORIG]
  "item.cloth": "人偶用布", // [ORIG]
  "item.peach": "桃子", // [ORIG]
  "item.bamboo_shoot": "竹笋", // [ORIG]
  "item.cucumber": "黄瓜", // [ORIG]
  "item.gear": "机械零件", // [ORIG]
  "item.fish_small": "小鱼", // [ORIG]
  "item.fish": "鱼", // [ORIG]
  "item.fish_big": "大鱼", // [ORIG]

  // game_upgrades
  "upgrade.peephole": "窥视孔", // [ORIG]
  "upgrade.secret_passage": "暗道", // [ORIG]
  "upgrade.big_bed": "大床", // [ORIG]
  "upgrade.liquor_shelf": "起居室的酒柜", // [ORIG]
  "upgrade.kitchen": "厨房和餐厅的改装", // [ORIG]
  "upgrade.futon": "换新被褥", // [ORIG]
  "upgrade.kotatsu": "起居室的被炉", // [ORIG]
  "upgrade.tatami": "更换榻榻米与纸拉门", // [ORIG]
  "upgrade.garden": "整理庭院与玄关", // [ORIG]
  "upgrade.roof": "修缮屋顶与防雨窗", // [ORIG]
  "upgrade.lamp": "河童的灯", // [ORIG]
  "upgrade.pump": "水井手压泵", // [ORIG]
  "upgrade.bath": "改装浴室", // [ORIG]
  "upgrade.grand_bath": "桧木大浴场", // [ORIG]
  "upgrade.gold_statue": "金色荷取像", // [ORIG]
  "upgrade.koi_pond": "庭院的大池塘和锦鲤", // [ORIG]
  "upgrade.signboard": "宅邸的招牌", // [ORIG]

  // game_map
  "map.zone.forest": "魔法森林", // [ORIG]
  "map.zone.mountain": "妖怪之山", // [ORIG]
  "map.zone.house": "宅邸", // [ORIG]
  "map.zone.scarlet": "红魔馆", // [ORIG]
  "map.zone.nagaya": "长屋", // [ORIG]
  "map.zone.shrine": "博丽神社", // [ORIG]
  "map.zone.village": "人里", // [ORIG]
  "map.zone.mayohiga": "迷途之家", // [ORIG]
  "map.room.forest_path": "森林小径", // [ORIG]
  "map.room.forest_mushroom": "蘑菇丛生地", // [ORIG]
  "map.room.forest_marisa": "雾雨魔法店", // [ORIG]
  "map.room.forest_alice": "爱丽丝的家", // [ORIG]
  "map.room.mayohiga_garden": "庭院", // [ORIG]
  "map.room.mayohiga_engawa": "檐廊", // [ORIG]
  "map.room.mayohiga_yukari": "紫的房间", // [ORIG]
  "map.room.mayohiga_ran": "蓝的房间", // [ORIG]
  "map.room.mountain_trail": "山路", // [ORIG]
  "map.room.mountain_river": "河边", // [ORIG]
  "map.room.mountain_moriya": "史守神社的院子", // [ORIG]
  "map.room.mountain_sanae": "早苗的房间", // [ORIG]
  "map.room.mountain_nitori": "荷取的家", // [ORIG]
  "map.room.living": "起居室", // [ORIG]
  "map.room.shower": "浴室", // [ORIG]
  "map.room.corridor": "走廊", // [ORIG]
  "map.room.room_pc": "自己房间", // [ORIG]
  "map.room.room_1": "房间 1", // [ORIG]
  "map.room.room_2": "房间 2", // [ORIG]
  "map.room.room_3": "房间 3", // [ORIG]
  "map.room.room_4": "房间 4", // [ORIG]
  "map.room.room_5": "房间 5", // [ORIG]
  "map.room.scarlet_library": "图书馆", // [ORIG]
  "map.room.scarlet_hall": "大厅", // [ORIG]
  "map.room.scarlet_sakuya": "咲夜的房间", // [ORIG]
  "map.room.scarlet_meiling": "美铃的房间", // [ORIG]
  "map.room.scarlet_gate": "大门", // [ORIG]
  "map.room.scarlet_lake": "湖畔", // [ORIG]
  "map.room.nagaya_gate": "玄关", // [ORIG]
  "map.room.nagaya_living": "起居室", // [ORIG]
  "map.room.nagaya_room_1": "一号房", // [ORIG]
  "map.room.nagaya_room_2": "二号房", // [ORIG]
  "map.room.nagaya_room_3": "三号房", // [ORIG]
  "map.room.nagaya_room_4": "四号房", // [ORIG]
  "map.room.nagaya_room_5": "五号房", // [ORIG]
  "map.room.shrine_grounds": "神社的院子", // [ORIG]
  "map.room.shrine_hall": "拜殿", // [ORIG]
  "map.room.shrine_woods": "后面的森林", // [ORIG]
  "map.room.shrine_reimu": "灵梦的房间", // [ORIG]
  "map.room.shrine_kasen": "华扇的房间", // [ORIG]
  "map.room.village_school": "寺子屋", // [ORIG]
  "map.room.village_market": "荷取的商店", // [ORIG]
  "map.room.village_backshop": "后巷小店", // [ORIG]
  "map.room.village_street": "主街", // [ORIG]
  "map.room.village_agency": "职业介绍所", // [ORIG]
  "map.room.village_bamboo": "竹林", // [ORIG]
  "map.room.village_inn": "情人旅馆", // [ORIG]
  "map.room.village_keine": "慧音的家", // [ORIG]
  "map.room.village_mokou": "妹红的草庵", // [ORIG]
  "map.note.room_4": "游戏内平面图显示为 5 号房（右侧），但存档底层记录为 room_4（已知游戏编号对调 BUG）",
  "map.note.room_5": "游戏内平面图显示为 4 号房（左侧），但存档底层记录为 room_5（已知游戏编号对调 BUG）",
  "map.permanent_room.empty": "无专属住处（住在外面的家）",
  "map.permanent_room.room_1": "宅邸：空房间 1", // [ORIG]
  "map.permanent_room.room_2": "宅邸：空房间 2", // [ORIG]
  "map.permanent_room.room_3": "宅邸：空房间 3", // [ORIG]
  "map.permanent_room.room_4": "宅邸：空房间 4", // [ORIG]
  "map.permanent_room.room_5": "宅邸：空房间 5", // [ORIG]
  "map.permanent_room.room_pc": "宅邸：自己房间", // [ORIG]
  "map.permanent_room.nagaya_room_1": "长屋：1 号房", // [ORIG]
  "map.permanent_room.nagaya_room_2": "长屋：2 号房", // [ORIG]
  "map.permanent_room.nagaya_room_3": "长屋：3 号房", // [ORIG]
  "map.permanent_room.nagaya_room_4": "长屋：4 号房", // [ORIG]
  "map.permanent_room.nagaya_room_5": "长屋：5 号房", // [ORIG]
  "map.sight.prefix": "视线：", // [ORIG]
  "map.sight.sealed": "完全密室", // [ORIG]
  "map.sight.private": "密室", // [ORIG]
  "map.sight.private_sound": "密室(露音)", // [ORIG]
  "map.sight.passers": "有人经过", // [ORIG]
  "map.sight.public": "众目", // [ORIG]

  // game_events_rules
  "slot.early": "清晨", // [ORIG]
  "slot.morning": "早上", // [ORIG]
  "slot.noon": "白天", // [ORIG]
  "slot.evening": "傍晚", // [ORIG]
  "slot.night": "夜晚", // [ORIG]
  "slot.late": "深夜", // [ORIG]
  "rule.difficulty.easy": "简单", // [TEMP]
  "rule.difficulty.normal": "普通", // [ORIG]
  "rule.difficulty.hard": "困难", // [TEMP]
  "event.date": "约会", // [ORIG]
  "event.date_plan": "约会邀约", // [TEMP]
  "event.sex": "亲密行为", // [TEMP]
  "event.paid": "金钱交易/援交", // [TEMP]
  "event.entered": "进入房间", // [TEMP]
  "event.lover": "成为恋人", // [TEMP]
  "event.exhibit": "露出行为", // [TEMP]
  "event.leverage": "把柄/威胁", // [TEMP]
  "event.report": "主动倾诉/报告", // [TEMP]
  "event.trace": "事后痕迹/吻痕", // [TEMP]
  "event.broke_up": "分手事件", // [TEMP]
  "event.sneak": "潜入/夜袭", // [TEMP]
  "event.pregnancy": "怀孕消息", // [TEMP]
  "event.pregnant_look": "显怀被发现", // [TEMP]
  "event.kissed": "接吻目击", // [TEMP]
  "event.solo": "自慰现场", // [TEMP]
  "event.seen": "被目击", // [TEMP]
  "event.unknown": "不明对象", // [TEMP]
  "event.cheat": "劈腿现场", // [TEMP]
  "event.weird": "可疑举动", // [TEMP]
  "source.seen": "亲眼看到", // [TEMP]
  "source.told": "当事人告知", // [TEMP]
  "source.heard": "听说/传闻", // [TEMP]
  "source.public": "公开已知", // [TEMP]
  "source.suspect": "发现痕迹怀疑", // [TEMP]
  "event.force": "强迫行为", // [HOLD]
  "event.daily.sale": "商店大减价", // [HOLD]
  "event.daily.sale.desc": "荷取商店商品优惠折扣日。", // [HOLD]
  "event.daily.banquet": "宴会", // [ORIG]
  "event.daily.banquet.desc": "晚上举办多人参加的宴会。", // [HOLD]
  "event.daily.heat": "燥热之日", // [ORIG]
  "event.daily.heat.desc": "从早上开始身体就莫名地发烫。今天大家都显得有些心神不宁。", // [ORIG]

  // ui_common
  "common.unknown": "未知",
  "common.unclear": "不明",
  "common.none": "无",
  "common.revert_to": "恢复为初始值：{val}",
  "common.revert_group": "恢复这组项目为初始状态",
  "common.param_prefix": "存档键名：{param}",
  "btn.assets": "🎒 道具与屋敷",
  "btn.map": "🗺️ 地图",
  "btn.dates": "📅 约会 ({n})",
  "btn.intel": "🕵️ 掌握情报 ({n})",
  "btn.advanced": "🧪 进阶项目", // [UI]
  "btn.hero_design": "🎛️ 个性表",
  "btn.man_design": "🎛️ 个性表", // [UI]
  "badge.preg": "🤰 怀孕 {days} 天 ({father})",
  "badge.danger_today": "🔥 危险日",
  "badge.danger_rem": "剩 {days} 天",
  "common.none_unknown": "无 / 未知",
  "common.pc_default": "主角",
  "common.raw_val": "{val} [原值]",
  "common.close": "✕ 关闭",
  "common.modal_title_default": "窗口标题",
  "common.yes": "是",
  "common.no": "否",
  "btn.titles": "🏅 称号与心得 ({spent}/{total})", // [UI]
  "btn.titles_tip": "已用 {spent} / 总计 {total} 点（剩余 {rem} 点）", // [UI]

  // ui_shell
  "app.page_title": "放荡幻想乡生活 — 存档编辑器", // [UI]
  "app.brand_title": "放荡幻想乡生活 体验版 — 存档编辑器", // [UI]
  "app.brand_sub": "非官方第三方工具 · 体验版 ver 0.5 / 0.51 专用", // [UI]
  "app.brand_sub_tip": "界面以简体中文为主，鼠标悬停字段名称可查看存档英文键名",
  "app.load_save": "📂 加载存档 (save_*.json)",
  "app.export_save": "💾 导出存档",
  "app.export_filename_tip": "可直接修改导出档名",
  "app.revert_all": "↺ 全部恢复",
  "app.meta_empty": "尚未加载文件（支持点击加载或直接拖拽 JSON 至窗口）",
  "nav.overview": "📊 状态与关系总览",
  "nav.dynamic": "👤 角色动态编辑",
  "nav.compare": "🎛️ 角色人设与招募设计",
  "nav.audit": "📜 经历稽核、把柄与记录",
  "nav.world": "🗺️ 地图调度与系统规则",
  "nav.collection": "🔮 记忆宝珠与照片库",
  "sub.rel_matrix": "💞 男女关系总览矩阵",
  "sub.status_board": "📋 角色动态状态总览",
  "sub.same_sex_overview": "👭 同性与敌对总览",
  "sub.rel_graph": "🕸️ 视觉化关系网",
  "sub.stats_charts": "🏆 战况排行与趋势",
  "sub.men_matrix": "🧑 房客个性设计表", // [UI]
  "sub.hero_matrix": "🎀 女主角个性设计表",
  "sub.recruits": "🏢 职业介绍所", // [UI]
  "sub.macros": "🧪 情境剧本 [实验]",
  "sub.sex_detail": "📊 亲密经历明细",
  "sub.intel_lib": "🕵️ 把柄与流言库",
  "sub.drug_log": "💊 用药与熏香历史 ({n})",
  "sub.timeline": "📜 关系演变年表",
  "sub.dialogue": "📖 已触发台词图鉴",
  "sub.visual_map": "🗺️ 全地图位置与住房视觉化调度",
  "sub.sys_rules": "⚙️ 系统规则、危险日校准与债务",
  "sub.orbs_mgr": "🔮 记忆宝珠库 ({n})",
  "sub.photos_mgr": "📷 照片与偷拍相册 ({n})",
  "sub.gone_men": "🚪 已离开男角 ({n})",
  "msg.json_parse_err": "JSON 解析失败，请确认文件格式正确：\n{err}",
  "msg.confirm_revert_all": "确定要舍弃所有修改，将全部数值还原为刚加载时的初始状态吗？",
  "msg.confirm_lang_reload": "切换语言需要重新加载页面，未导出的修改将会遗失，确定要切换吗？",
  "nav.help": "📖 说明",
  "sub.save_diff": "🔍 存档差异对比",
  "ver.high_warn_html": "⚠️ <strong>高版本存档提醒</strong>：目前加载的存档版本为 <code>Save v{ver}</code>，高于本工具已验证上限（体验版 ver 0.5 / 0.51 / Save v{maxVer}）。可继续编辑，但修改前请务必备份原档。", // [UI]
  "ui.prefs.btn_tip": "调整字体大小、界面密度与次要文字对比度（自动记忆）",
  "ui.prefs.title": "⚙️ 显示与阅读设置",
  "ui.prefs.reset": "↺ 重置默认",
  "ui.prefs.scale_lbl": "字体大小",
  "ui.prefs.scale.sm": "小",
  "ui.prefs.scale.md": "中",
  "ui.prefs.scale.lg": "大",
  "ui.prefs.scale.xl": "特大",
  "ui.prefs.density_lbl": "界面密度",
  "ui.prefs.density.compact": "紧凑",
  "ui.prefs.density.normal": "标准",
  "ui.prefs.density.cozy": "宽松",
  "ui.prefs.contrast_lbl": "次要文字提亮（远距离阅读）",
  "ui.prefs.hint": "仅调整字号与间距，不会压缩页面栏数；远看推荐「大／特大 ＋ 紧凑」。",
  "ver.legacy_warn_html": "⚠️ <strong>旧版存档提醒</strong>：检测到 <code>Save v{ver}</code>（低于本工具支持下限 <code>Save v{minVer}</code> / 体验版 ver 0.5 / 0.51）。主线已停止兼容旧版测试存档；Alpha ver 0.14 请改用 <a href=\"{url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.8.1 Release</a>，ver 0.13 请改用 <a href=\"{v013Url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.5.1 Release</a> 离线封存版。", // [UI]
  "msg.invalid_save_json": "「{name}」不是有效的游戏主存档（缺少 pc 或 heroines 结构），已保留目前编辑进度。",
  "nav.settings_tip": "设置与浏览器记忆管理中心",
  "app.btn_changes": "📋 本次异动 ({n})",
  "app.changes_btn_tip": "检视本次编辑的所有变更项目，并可逐项还原或跳转原处",
  "app.btn_snapshots": "📸 快照",
  "app.btn_snapshots_auto": "📸 快照 ({n}⚡)",
  "app.snapshots_btn_tip": "管理数值快照与读档自动套用",
  "app.snap_banner.applied": "⚡ 已自动套用 {snaps} 组快照（更新 {applied} 项{skippedNote}）：{names}",
  "app.snap_banner.skipped_note": "，略过 {n} 项",
  "app.snap_banner.btn_undo": "↺ 撤销本次自动套用",
  "app.snap_banner.btn_manage": "📸 管理快照",

  // ui_tab0_overview
  "ov.rel.title": "💞 男女关系热力总览（点击角色名跳转编辑）",
  "ov.rel.base_f2m": "🎀 女方关系色阶",
  "ov.rel.base_m2f": "🧑 男方好感色阶",
  "ov.rel.layer_both": "⇄ 双向数值",
  "ov.rel.layer_dev": "💗 开发度",
  "ov.rel.layer_full_flags": "🏷️ 完整标记",
  "ov.rel.tag_target": "🎯 目标",
  "ov.rel.both_f": "女",
  "ov.rel.both_m": "男",
  "ov.rel.tip_how": "成为恋人途径：{how}",
  "ov.rel.tip_waver": "变心对象：{who}",
  "ov.rel.tip_ex": "分手原因：{reason}",
  "ov.rel.tip_accepted": "已默许：{names}",
  "ov.rel.badge_res": "住",
  "ov.rel.badge_res_tip": "已入住专属房间",
  "ov.rel.badge_lodge": "同居",
  "ov.rel.badge_lodge_tip": "搬入【{man}】房间同居中",
  "ov.status.hero_title": "🎀 女主角动态状态总览（{n} 人）",
  "ov.status.man_title": "🧑 现存房客动态状态总览",
  "ov.status.th_char": "角色",
  "ov.status.th_cycle": "周期 / 怀孕",
  "ov.status.th_room": "所在位置",
  "ov.status.th_lone": "寂寞", // [ORIG]
  "ov.status.th_lust": "性欲", // [ORIG]
  "ov.status.th_mood": "心情", // [ORIG]
  "ov.status.th_drunk": "醉意 / 用药", // [UI]
  "ov.status.th_finance": "财务",
  "ov.status.th_flags": "即时状态",
  "ov.status.th_alerts": "异常与事件提醒",
  "ov.status.owed_tag": "欠{val}",
  "ov.status.unpaid_tag": "未付{val}",
  "ov.status.alert_spite": "赌气 {n}天",
  "ov.status.alert_hb": "消沉 {n}天",
  "ov.status.alert_mark": "💋 吻痕({who})",
  "ov.status.alert_lodge": "🏠 同居({who})",
  "ov.status.alert_lean": "💕 沦陷({who})",
  "ov.status.alert_report": "💬 待倾诉({who})",
  "ov.status.alert_hypno": "🌀 催眠",
  "ov.status.alert_sleep": "💊 安眠药",
  "ov.status.alert_dates": "📅 约会 {n}",
  "ov.status.alert_held": "⚠️ 被威胁",
  "ov.status.alert_hoff": "✋ 收手({who} {d}d)",
  "ov.status.alert_steer": "🎯 盯上({who} {d}d)",
  "ov.status.open_map_tip": "点击开启所在区域地图",
  "ov.samesex.title": "👭 女角亲密度与房客敌对热力总览",
  "ov.samesex.btn_batch": "✏️ 批量编辑",
  "ov.samesex.hero_card": "🎀 女角同性亲密度",
  "ov.samesex.men_card": "⚔️ 房客心情、主角好感与敌对值",
  "ov.samesex.modal_title": "✏️ 同性亲密度与男角敌对批量编辑",
  "ov.samesex.modal_hint": "💡 修改会即时同步至存档与背景总览热力表；女角亲密度修改自动双向同步。",
  "ov.samesex.btn_hero_default": "↺ 游戏开局默认",
  "ov.samesex.btn_revert_save": "↺ 还原存档", // [UI]
  "ov.samesex.btn_hos_zero": "🧹 敌对清 0",
  "ov.samesex.btn_pc_max": "💚 对主角满 100",
  "ov.samesex.men_empty": "目前存档中尚无现存房客。",
  "ov.int.hostile": "交恶",
  "ov.int.distant": "疏远",
  "ov.int.friends": "朋友", // [ORIG]
  "ov.int.friendly": "要好",
  "ov.int.best": "挚友",
  "ov.rel.layer_tgt_only": "🎯 目标",
  "ov.status.th_taste_target": "目标 / 偏好", // [UI]
  "ov.rel.tip_low_mood": "低心情警示：{val}（<{th} 跨日扣好感）",
  "ov.status.alert_leaving": "即将离开",
  "ov.status.alert_leaving_days": "剩 {d} 天离开",
  "ov.status.alert_won": "已攻略 {n}",
  "ov.status.alert_tossed": "已放弃 {n}",
  "ov.status.alert_preg_reveal": "💬 待告知 {who} 怀孕",
  "ov.status.alert_preg_unknown_talk": "💬 待谈怀孕（不明）",
  "ov.status.taste_match_tip": "符合此房客偏好的女角（★ 代表性格＋状况双命中；悬停查看原因）", // [UI]
  "ov.status.alert_intel_new_tip": "近 1 日新增 {recent} 条情报（累计共 {total} 条；点击查看）", // [UI]
  "ov.rel.layer_taste": "💘 偏好", // [UI]
  "ov.rel.tag_taste_both": "★双命中", // [UI]
  "ov.rel.tag_taste_trait": "性格", // [UI]
  "ov.rel.tag_taste_scene": "状况", // [UI]
  "ov.status.night_stroll": "夜间散步中", // [ORIG]
  "ov.status.night_stroll_tip": "推测条件：当日触发露出外出 (exhibit_day)、全裸且处于晚上／深夜时段", // [UI]
  "ov.m2pc.distant": "有距离感", // [ORIG]
  "ov.m2pc.normal": "普通", // [UI]
  "ov.m2pc.friendly": "友好", // [UI]
  "ov.m2pc.trust": "信赖", // [UI]
  "ov.status.ovul_short": "💊 排卵药", // [UI]
  "ov.status.alert_drug_tip": "目前药效作用中：{drug}", // [UI]
  "ov.status.loc_sex": "💕 亲密({who})", // [UI]
  "ov.status.loc_sex_tip": "正在与 {who} 进行亲密互动", // [UI]
  "ov.status.loc_date": "☕ 约会({who})", // [UI]
  "ov.status.loc_date_tip": "本时段正与 {who} 约会", // [UI]
  "ov.status.loc_alone": "👥 独处({who})", // [UI]
  "ov.status.loc_alone_tip": "目前同房仅有两人（与 {who} 独处）", // [UI]
  "ov.status.loc_crowd_note": "多人场所（同房共 {n} 人）", // [UI]
  "ov.status.loc_locked_note": "房间已上锁", // [UI]
  "ov.status.loc_alone_priv": "🚪 独处({who})", // [UI]
  "ov.status.loc_alone_priv_tip": "密室独处（目前密室中仅与 {who} 两人）", // [UI]
  "ov.status.th_intel_tip": "近 1 日新增情报数（点击查看；无新增显示 —）", // [UI]
  "ov.status.preg_danger_today_tip": "🔥 危险日（怀孕未察觉期间仍生效）", // [UI]
  "ov.status.preg_danger_rem_tip": "距危险日剩 {days} 天（怀孕未察觉期间仍生效）", // [UI]
  "ov.event.btn_today": "{icon} 今日：{name}",
  "ov.event.btn_tomorrow": "{icon} 明日：{name}",
  "ov.event.btn_next_day": "{icon} Day {day}：{name}",
  "ov.event.btn_none": "📅 事件：无",
  "ov.event.btn_tip_open": "点击检视特殊日期事件排程",
  "ov.event.tip_also_next": "另已预约：Day {day} {name}",

  // ui_tab0_graph
  "ov.graph.title": "🕸️ 可视化关系网（单击节点聚焦・卡片按钮编辑）",
  "ov.graph.layout_rows": "⇕ 上下双排",
  "ov.graph.layout_circle": "⭕ 环形多边形",
  "ov.graph.layout_hero_poly": "🎀 女角多边形",
  "ov.graph.layout_man_poly": "🧑 男角多边形",
  "ov.graph.layer_romance": "💕 恋爱",
  "ov.graph.layer_social": "🤝 交情",
  "ov.graph.layer_past": "🕰️ 过去",
  "ov.graph.layer_lean": "🔥 身体沦陷",
  "ov.graph.include_pc": "👤 包含主角",
  "ov.graph.btn_clear_focus": "✕ 取消聚焦",
  "ov.graph.interact_hint": "悬停连线看详情 · 单击节点聚焦（卡片可跳转编辑）",
  "ov.graph.no_edges": "目前开启的图层没有任何符合条件的关系连线（可于上方点亮其他图层）",
  "ov.graph.hos_badge": "敌对 {val}",
  "ov.graph.leg_lover_pub": "公开恋人 (粗实线❤️)",
  "ov.graph.leg_lover_sec": "秘密恋人 (粉虚线)",
  "ov.graph.leg_crush": "暗恋 (点线➔)",
  "ov.graph.leg_wavering": "变心 (紫波浪虚线)",
  "ov.graph.leg_quarrel": "吵架中 (橘闪电)",
  "ov.graph.leg_hate": "反感/讨厌 (红闪电)",
  "ov.graph.leg_coerced": "被威胁 (绿点➔)",
  "ov.graph.leg_submit": "服从 (翠绿➔)",
  "ov.graph.leg_friend": "朋友", // [UI]
  "ov.graph.leg_ex": "前恋人 (长虚线)",
  "ov.graph.leg_lean": "身体沦陷 (粉波浪➔)",
  "ov.graph.focus_title": "🎯 【{name}】目前图层关联明细（共 {n} 条连线）",
  "ov.graph.btn_edit_char": "👤 前往编辑此角色 ↗",
  "ov.graph.focus_empty": "此角色在目前勾选的图层中无连线，可于上方开启更多图层检视。",
  "ov.graph.focus_switch_tip": "点击切换聚焦至此对象",
  "ov.graph.mode_badge_hero": "🎀 专属视图：女角同性亲密度（不影响主视图图层开关）",
  "ov.graph.mode_badge_man": "🧑 专属视图：房客彼此敌对详情（低敌对自动淡化，不影响主视图开关）", // [UI]
  "ov.graph.leg_hos_mid": "中度敌对 (50–79)",
  "ov.graph.leg_hos_high": "高度敌对 (≥80)",
  "ov.graph.leg_m2pc": "对主角好感",
  "ov.graph.leg_hos_low": "轻微敌对 (1–49，淡化)", // [UI]
  "ov.graph.layer_dev": "💗 开发度", // [UI]
  "ov.graph.leg_dev_20": "开发度 20–59", // [UI]
  "ov.graph.leg_dev_60": "开发度 60–99", // [UI]
  "ov.graph.leg_dev_100": "开发度 100", // [UI]
  "ov.graph.leg_m2pc_wary": "对主角反感 (-1~-39)", // [UI]
  "ov.graph.leg_m2pc_hate": "对主角讨厌 (≤-40)", // [UI]

  // ui_tab0_charts
  "ov.chart.kpi_children_sub": "历史已产子嗣 {n} 人",
  "ov.chart.no_record": "尚无记录",
  "ov.chart.preg_title": "🤰 血统版图与怀孕现况一览（含早期生父对照与危险日风险）", // [UI]
  "ov.chart.preg_days_prog": "怀孕 {d} / 14 天",
  "ov.chart.preg_mismatch": "⚠️ 父亲误认 / 隐瞒",
  "ov.chart.preg_children_n": "已产子 {n}",
  "ov.chart.preg_bloodline": "👶 历史子嗣生父分布",
  "ov.chart.preg_unaware": "尚未察觉",
  "ov.chart.rivalry_title": "⚔️ 女角争夺擂台（领跑者 vs. 挑战者与 NTR 进度）",
  "ov.chart.rivalry_empty": "目前尚无明显竞争者",
  "ov.chart.rivalry_surpass": "⚡ 超越原恋人最佳 {n} 次",
  "ov.chart.rivalry_max_sat": "最佳",
  "ov.chart.arena_title": "💪 男方竞技场（主角 vs. 房客实力与战果对决）",
  "ov.chart.arena_sort_sex": "依亲密数",
  "ov.chart.arena_sort_org": "依致高潮",
  "ov.chart.arena_sort_sat": "依最佳满足",
  "ov.chart.arena_sort_cheat": "依出轨介入",
  "ov.chart.arena_th_char": "角色",
  "ov.chart.arena_th_spec": "尺寸 / 持久",
  "ov.chart.arena_th_power": "基础能力",
  "ov.chart.arena_th_conq": "恋人 / 已攻略对象",
  "ov.chart.arena_th_counts": "亲密 / 内射 / 高潮 / 约会",
  "ov.chart.arena_th_ntr": "出轨介入 / 致昏厥",
  "ov.chart.arena_power_pc": "魅{c} 技{s} 隐{st}",
  "ov.chart.arena_power_man": "魅{c} 技{s} 体{v} 隐{st}",
  "ov.chart.arena_counts_fmt": "{sex} / {cr} / {org} / {d}",
  "ov.chart.arena_ntr_fmt": "{ch} 次 / {fn} 次",
  "ov.chart.m_sex": "亲密",
  "ov.chart.m_creampie": "内射",
  "ov.chart.m_orgasms": "高潮",
  "ov.chart.m_faints": "昏厥",
  "ov.chart.m_dates": "约会", // [ORIG]
  "ov.chart.tip_share": "数值：{val} / 总计 {total}（占 {pct}%）",
  "ov.chart.part_m": "嘴", // [ORIG]
  "ov.chart.part_b": "胸部", // [ORIG]
  "ov.chart.part_p": "私处", // [ORIG]
  "ov.chart.include_gone": "含已离开",
  "ov.chart.swim_title": "📅 逐日竞争里程碑泳道图（单档事件时间轴）",
  "ov.chart.swim_f_first": "💋 初吻/初体验",
  "ov.chart.swim_f_rel": "💍 恋人/告白被拒",
  "ov.chart.swim_f_risk": "💧 危险日无套",
  "ov.chart.swim_f_talent": "✨ 后天素质觉醒",
  "ov.chart.swim_f_end": "🏆 产子/结局",
  "ov.chart.swim_empty": "目前勾选的类别中尚无带日期的事件记录",
  "ov.chart.swim_ev_kiss": "初吻",
  "ov.chart.swim_ev_sex": "初体验",
  "ov.chart.swim_ev_lover": "成为恋人",
  "ov.chart.swim_ev_reject": "告白被拒",
  "ov.chart.swim_ev_danger": "危险日无套内射",
  "ov.chart.swim_ev_talent": "觉醒后天素质",
  "ov.chart.swim_ev_child": "产下子嗣",
  "ov.chart.swim_ev_end": "达成路线/结局",
  "ov.chart.best_strip_lbl": "最高满足",
  "ov.chart.best_not_lead": "⚡ 非领跑者",
  "ov.chart.best_detail_meta": "📍 {room} · 关系:{rel} · 高潮 {org} · 昏厥 {fn} · 内射 {cr} · 同时 {tog}",
  "ov.chart.qual_fast_slow": "快 {f} / 慢 {s}",
  "ov.chart.swim_f_preg": "🤰 怀孕进程",
  "ov.chart.swim_ev_conceived": "受孕",
  "ov.chart.swim_ev_preg_known": "察觉怀孕",
  "ov.chart.swim_ev_preg_ended": "怀孕中断",
  "ov.chart.swim_preg_ended_n": "累计中断次数：{n}",
  "ov.chart.swim_multi_title": "{name} · Day {day}（共 {n} 项事件）",
  "ov.chart.trend_title": "📈 多存档跨日演变折线图（纯只读对比）",
  "ov.chart.trend_btn_load": "📂 加载多份存档对比",
  "ov.chart.trend_btn_clear": "🗑️ 清空历史档",
  "ov.chart.trend_hint": "💡 自动纳入目前存档作为最新时间点；点击右上按钮或直接将多份不同天数的 save_*.json 拖拽至此卡片，即可绘制跨日数值曲线（不会覆盖目前编辑中的存档）。",
  "ov.chart.trend_cur_tag": "[目前]",
  "ov.chart.trend_need_more": "📂 请多选 1 份以上其他天数的 save_*.json（或直接拖拽到此区块）即可生成跨日走势折线图",
  "ov.chart.trend_m_h_aff": "🎀 单女角好感",
  "ov.chart.trend_m_h_dev": "💗 单女角开发度",
  "ov.chart.trend_m_all_lust": "🔥 全女角性欲",
  "ov.chart.trend_m_all_parts": "📊 全女角部位开发总和",
  "ov.chart.trend_m_men_hos": "⚔️ 男角平均敌对",
  "ov.chart.trend_parse_err": "以下文件不是有效的存档 JSON，已略过：{files}",
  "ov.chart.trend_gran_all": "全部点",
  "ov.chart.trend_gran_slot": "同时段去重",
  "ov.chart.trend_gran_day": "每日最终",
  "ov.chart.trend_drawer_sum": "📦 已加载 {n} 份存档（{range}）",
  "ov.chart.trend_drawer_shown": "绘制 {n} 点",
  "ov.chart.trend_drawer_open": "▾ 展开列表",
  "ov.chart.trend_drawer_close": "▴ 收起列表",
  "ov.chart.trend_leg_hint": "单击切换显示 · 点 🎯 仅看此线",
  "ov.chart.trend_show_all": "↺ 全部显示",
  "ov.chart.trend_all_hidden": "所有曲线已隐藏，点击上方图例即可恢复显示",
  "ov.chart.trend_gran_need_more": "目前时间粒度聚合后仅剩 1 个时间点，请改选「全部点」或「同时段去重」，或加载其他天数的存档",
  "ov.chart.swim_only_active": "仅显示有事件女角", // [UI]
  "ov.chart.view_rivalry": "⚔️ 竞争与节奏", // [UI]
  "ov.chart.view_body": "🤰 血统、风险与暗面", // [UI]
  "ov.chart.view_timeline": "📈 泳道与趋势", // [UI]
  "ov.chart.rec_mode_lbl": "统计视角：", // [UI]
  "ov.chart.rec_mode_vol": "主观意愿", // [UI]
  "ov.chart.rec_mode_vol_tip": "仅依女角主观且出于自愿的记忆统计，不显示无意识或强迫记录", // [UI]
  "ov.chart.rec_mode_all": "全部实绩", // [UI]
  "ov.chart.rec_mode_all_tip": "以实际全部记录统计（包含趁睡、趁醉无意识与强迫）", // [UI]
  "ov.chart.rec_badge_vol": "主观意愿", // [UI]
  "ov.chart.rec_badge_all": "全部实绩（含无意识／强迫）", // [UI]
  "ov.chart.first_mismatch_badge": "记忆与实际不符", // [UI]
  "ov.chart.first_tip_aware": "主观记忆", // [UI]
  "ov.chart.first_tip_all": "实际记录", // [UI]
  "ov.chart.mom_surging": "🔥 近期频繁", // [UI]
  "ov.chart.mom_warming": "⚡ 近期活跃", // [UI]
  "ov.chart.mom_cooling": "❄️ 多日未互动", // [UI]
  "ov.chart.pair_avg_fmt": "{n}次 · 均{avg}潮", // [UI]
  "ov.chart.tt_vol_line": "主观意愿：{s}次 · {o}高潮（均{avg}）· 最佳{sat}", // [UI]
  "ov.chart.tt_all_line": "全部实绩：{s}次 · {o}高潮（均{avg}）· 最佳{sat}", // [UI]
  "ov.chart.tt_mom_line": "期间：D{fd}～D{ld}（最近互动：D{ld}）", // [UI]
  "ov.chart.tt_noncon_line": "非主观／非意愿：趁睡 {s} · 趁醉 {d} · 强迫 {f}", // [UI]
  "ov.chart.tt_first_gap": "实际首次亲密为 Day {ad}（未自觉），女角主观记得的首次为 Day {wd}", // [UI]
  "ov.chart.eff_title": "⚡ 女角×对象效率对比与分布", // [UI]
  "ov.chart.eff_sub_table": "⚡ 效率与满足", // [UI]
  "ov.chart.eff_sub_bars": "📊 总量堆叠条", // [UI]
  "ov.chart.eff_filter_all": "全部 ({n})", // [UI]
  "ov.chart.eff_sort_hero": "依女角", // [UI]
  "ov.chart.eff_sort_avg": "依场均高潮", // [UI]
  "ov.chart.eff_sort_sex": "依次数", // [UI]
  "ov.chart.eff_sort_sat": "依最高满足", // [UI]
  "ov.chart.eff_sort_wanted": "依渴求内射", // [UI]
  "ov.chart.eff_sort_cheat": "依偷情率", // [UI]
  "ov.chart.eff_th_sex": "亲密次数", // [UI]
  "ov.chart.eff_th_avg_org": "场均高潮", // [UI]
  "ov.chart.eff_th_best": "最高满足", // [UI]
  "ov.chart.eff_th_wanted_cheat": "渴求内射 / 偷情", // [UI]
  "ov.chart.eff_th_insight": "势头与落差洞察", // [UI]
  "ov.chart.eff_org_total": "累计 {o} 潮", // [UI]
  "ov.chart.eff_cw_short": "求内射", // [UI]
  "ov.chart.eff_ch_short": "偷情", // [UI]
  "ov.chart.tag_low_vol_high_eff": "⚡ 单次高效", // [UI]
  "ov.chart.tag_high_vol_low_eff": "📉 量多效低", // [UI]
  "ov.chart.arena_sort_avg": "依场均高潮", // [UI]
  "ov.chart.arena_th_eff": "单次实力（场均 / 最高）", // [UI]
  "ov.chart.arena_org_unit": "潮/次", // [UI]
  "ov.chart.arena_best_partner": "最佳对象：", // [UI]
  "ov.chart.arena_noncon_fmt": "非意愿：无意识 {u} / 强迫 {f}", // [UI]
  "ov.chart.arch_quality": "🔥 单次实力派", // [UI]
  "ov.chart.arch_volume": "🌊 广撒网／以量取胜", // [UI]
  "ov.chart.arch_devoted": "💎 稳定深耕", // [UI]
  "ov.chart.arch_stealth": "🕶️ 暗中偷袭派", // [UI]
  "ov.chart.arch_balanced": "⚖️ 均衡发展", // [UI]
  "ov.chart.badge_mem_diff": "记忆有异", // [UI]
  "ov.chart.badge_first_unaware": "初回未自觉", // [UI]
  "ov.chart.tt_first_gap_none": "实际首次亲密为 Day {ad}（未自觉），女角主观上没有与此对象亲密的记忆", // [UI]
  "ov.chart.tip_first_sex_mark": "此对象为该女角的初体验对象（Day {d}）", // [UI]
  "ov.chart.nc_sleep": "趁睡 {n}", // [UI]
  "ov.chart.nc_drunk": "趁醉 {n}", // [UI]
  "ov.chart.nc_unaware": "无意识 {n}", // [UI]
  "ov.chart.nc_forced": "强迫 {n}", // [UI]
  "ov.chart.tip_noncon_badge": "非主观／非意愿记录", // [UI]
  "ov.chart.tip_noncon_note": "趁睡／趁醉为女角无意识状态，强迫为非自愿行为；于「主观非强迫」模式下不计入效率统计。", // [UI]
  "ov.chart.tip_mom_surging": "最近 {n} 笔记录集中于近 3 日（{list}；互动期间 D{fd}～D{ld}），近期互动密集。", // [UI]
  "ov.chart.tip_mom_warming": "近 3 日内有亲密互动（最近记录：{list}；互动期间 D{fd}～D{ld}）。", // [UI]
  "ov.chart.tip_mom_cooling": "过去曾有多次互动或高满足表现，但距上次（Day {ld}）已隔 {days} 天未再有亲密行为。", // [UI]
  "ov.chart.tip_low_vol_high_eff": "相较该女角亲密次数最多的对象，虽总次数较少，但单次场均高潮与快感效率显著领先。", // [UI]
  "ov.chart.tip_high_vol_low_eff": "虽为该女角亲密次数最多者，但单次场均高潮明显落后于其他高效率对象。", // [UI]
  "ov.chart.arch_quality_tip": "单次场均高潮（≥2.5）或单次满足度表现位居全场领先。", // [UI]
  "ov.chart.arch_volume_tip": "攻略对象达 3 人以上且累计亲密次数高，属多线广撒网型。", // [UI]
  "ov.chart.arch_devoted_tip": "亲密次数高度集中在 1～2 位女角，且已建立恋人或身体沦陷关系。", // [UI]
  "ov.chart.arch_stealth_tip": "无意识（趁睡／趁醉）与强迫次数占其总亲密次数 40% 以上。", // [UI]
  "ov.chart.arch_balanced_tip": "次数、对象数与单次效率介于各类型之间，无单一极端倾向。", // [UI]
  "ov.chart.rec_item_fmt": "D{d} ({o}潮·{sat})", // [UI]
  "ov.chart.tt_recent_line": "最近 {n} 笔记录：{list}", // [UI]
  "ov.chart.preg_active_count": "怀孕中 {n} 人", // [UI]
  "ov.chart.preg_alert_count": "⚠️ 误认预警 {n}", // [UI]
  "ov.chart.preg_none_active": "目前没有怀孕中的女主角。", // [UI]
  "ov.chart.preg_cday_fmt": "受孕 D{d}", // [UI]
  "ov.chart.preg_st_known_ok": "✅ 认知一致", // [UI]
  "ov.chart.preg_st_known_ok_tip": "女角已察觉怀孕，且认定的父亲与实际生父一致。", // [UI]
  "ov.chart.preg_st_known_mis_tip": "女角已察觉怀孕，但认定的父亲与实际生父不同（或认定为不明）。", // [UI]
  "ov.chart.preg_st_likely_ok": "🔮 预计认知一致", // [UI]
  "ov.chart.preg_st_likely_ok_tip": "尚未察觉（未满 7 天）；依受孕日当天自觉的危险日无套记录（含内射与外射），察觉后高概率正确认定生父。", // [UI]
  "ov.chart.preg_st_likely_mis": "⚠️ 预警：高概率误认生父", // [UI]
  "ov.chart.preg_st_likely_mis_tip": "尚未察觉；女角在受孕窗口内自觉的危险日无套对象（含内射与外射）并不包含实际生父，察觉时极可能误认他人为父。", // [UI]
  "ov.chart.preg_st_likely_amb": "🔮 多候选待判定", // [UI]
  "ov.chart.preg_st_likely_amb_tip": "尚未察觉；受孕窗口内有多位自觉的危险日无套对象（含内射与外射），察觉时将由游戏从候选中判定（多人时认定为不明）。", // [UI]
  "ov.chart.preg_st_likely_unk": "❓ 预计察觉为不明", // [UI]
  "ov.chart.preg_st_likely_unk_tip": "尚未察觉；受孕窗口内查无自觉的危险日无套记录（多为无意识受孕或对方皆戴套），察觉时预计判定为父亲不明。", // [UI]
  "ov.chart.preg_pred_lbl": "预计察觉认定", // [UI]
  "ov.chart.preg_pred_sec_lbl": "前次危险日备选", // [UI]
  "ov.chart.preg_pred_none": "不明（无自觉记录）", // [UI]
  "ov.chart.preg_ev_primary": "受孕当日自觉无套（内射／外射）", // [UI]
  "ov.chart.preg_ev_secondary": "受孕前后 1～3 日自觉无套（备选）", // [UI]
  "ov.chart.preg_ev_unaware": "窗口内无意识内射", // [UI]
  "ov.chart.preg_unaw_note": "窗口内含无意识内射 {n} 笔：{list}", // [UI]
  "ov.chart.preg_log_unaware": "无意识", // [UI]
  "ov.chart.preg_at_risk_lbl": "⚡ 未怀孕但近 7 日有危险日无套内射：", // [UI]
  "ov.chart.preg_calm_summary": "其他 {n} 位女角目前未怀孕且近 7 日无危险日内射记录", // [UI]
  "ov.chart.danger_scope_7d": "近 7 日／受孕窗口", // [UI]
  "ov.chart.danger_scope_all": "全生涯累计", // [UI]
  "ov.chart.danger_unaw_badge": "含无意识 {u}", // [UI]
  "ov.chart.blood_no_children": "尚无已出生子嗣记录。", // [UI]
  "ov.chart.blood_raised_by": "养父：{who}", // [UI]
  "ov.chart.parts_matrix_title": "💗 部位开发横向比较矩阵（★ 敏感素质・可点击表头排序）", // [UI]
  "ov.chart.parts_sort_hint": "点击「嘴／胸部／私处／总开发度／敏感部位」表头可切换排序", // [UI]
  "ov.chart.parts_sort_reset": "重设排序", // [UI]
  "ov.chart.parts_th_total": "总开发度", // [UI]
  "ov.chart.parts_th_sens": "敏感部位", // [UI]
  "ov.chart.parts_th_acts": "生涯行为偏好记录", // [UI]
  "ov.chart.parts_sens_star_tip": "该部位已觉醒／具备敏感素质（快感累积倍率提高）。", // [UI]
  "ov.chart.parts_trait_sens": "敏感体质", // [UI]
  "ov.chart.parts_trait_dull": "略迟钝", // [UI]
  "ov.chart.act_missionary": "正常位", // [UI]
  "ov.chart.act_cowgirl": "骑乘位", // [UI]
  "ov.chart.act_doggy": "背后位", // [UI]
  "ov.chart.act_breast": "揉胸", // [UI]
  "ov.chart.act_finger": "用手指", // [UI]
  "ov.chart.act_cunni": "舔", // [UI]
  "ov.chart.act_blowjob": "口交", // [UI]
  "ov.chart.act_paizuri": "乳交", // [UI]
  "ov.chart.act_handjob": "手交", // [UI]
  "ov.chart.act_kiss": "接吻", // [UI]
  "ov.chart.eff_sub_rhythm": "💓 节奏与极限", // [UI]
  "ov.chart.rhy_sort_tog": "场均同时高潮", // [UI]
  "ov.chart.rhy_sort_faint": "场均晕厥", // [UI]
  "ov.chart.rhy_sort_cr": "场均内射", // [UI]
  "ov.chart.rhy_sort_fast": "快高潮", // [UI]
  "ov.chart.rhy_th_together": "同时高潮", // [UI]
  "ov.chart.rhy_th_faints": "晕厥次数", // [UI]
  "ov.chart.rhy_th_creampie": "内射 / 求内射", // [UI]
  "ov.chart.rhy_th_climax": "快 / 慢高潮", // [UI]
  "ov.chart.rhy_avg_fmt": "均 {v}/场", // [UI]
  "ov.chart.rhy_avg_short": "均 {v}", // [UI]
  "ov.chart.rhy_cr_short": "内射", // [UI]
  "ov.chart.rhy_pace_fast": "偏快 {pct}%", // [UI]
  "ov.chart.rhy_pace_slow": "偏慢 {pct}%", // [UI]
  "ov.chart.tip_cw_note": "女方在射精前主动请求内射的次数（男方未必会以内射回应，亦可能外射或续戴套）。", // [UI]
  "ov.chart.tip_climax_pace": "快／慢指触发女方高潮当下男方所用的活塞节奏（快动累积男方射精较快，慢动较慢）；亲吻或爱抚等其他动作亦可触发高潮，故两者加总未必等于总高潮数。", // [UI]
  "ov.chart.arena_acts_badge": "生涯动作倾向", // [UI]
  "ov.chart.danger_title": "🩸 危险日避孕习惯与致孕风险统计（内射／外射／戴套一览）", // [UI]
  "ov.chart.danger_v_actors": "男方避孕习惯", // [UI]
  "ov.chart.danger_th_total": "危险日合计", // [UI]
  "ov.chart.danger_th_inside": "无套内射（对象明细）", // [UI]
  "ov.chart.danger_th_outside": "无套外射", // [UI]
  "ov.chart.danger_th_condom": "戴套", // [UI]
  "ov.chart.danger_th_profile": "行为与风险判读", // [UI]
  "ov.chart.danger_nonlover_short": "非恋人", // [UI]
  "ov.chart.danger_already_preg": "已由其受孕", // [UI]
  "ov.chart.danger_pair_th_cond": "受孕条件与关系", // [UI]
  "ov.chart.danger_pair_th_ways": "危险日行为明细", // [UI]
  "ov.chart.danger_pair_th_tier": "风险评级", // [UI]
  "ov.chart.danger_w_in": "内射 {n}", // [UI]
  "ov.chart.danger_w_out": "外射 {n}", // [UI]
  "ov.chart.danger_w_con": "戴套 {n}", // [UI]
  "ov.chart.danger_tier_high": "🔴 高风险", // [UI]
  "ov.chart.danger_tier_mid": "🟠 中风险", // [UI]
  "ov.chart.danger_tier_low": "🟢 低风险", // [UI]
  "ov.chart.danger_tier_off": "⚪ 关闭受孕", // [UI]
  "ov.chart.danger_tag_unaware_risk": "暗中无意识内射", // [UI]
  "ov.chart.danger_tag_unaware_risk_tip": "曾趁女角无意识时于危险日无套内射，极易导致生父误认或「父亲不明」。", // [UI]
  "ov.chart.danger_tag_nonlover_risk": "非恋人无套风险", // [UI]
  "ov.chart.danger_tag_nonlover_risk_tip": "于危险日对目前非恋人关系的女角进行无套内射，容易引发出轨怀孕风波。", // [UI]
  "ov.chart.danger_tag_raw_inside": "偏好无套内射", // [UI]
  "ov.chart.danger_tag_raw_inside_tip": "危险日 70% 以上直接无套内射，几乎不采避孕措施。", // [UI]
  "ov.chart.danger_tag_condom_pref": "倾向戴套避孕", // [UI]
  "ov.chart.danger_tag_condom_pref_tip": "危险日未有无套内射记录，以戴套避孕为主。", // [UI]
  "ov.chart.danger_tag_pullout_pref": "无套但改外射", // [UI]
  "ov.chart.danger_tag_pullout_pref_tip": "危险日虽未戴套，但皆以体外射精避开受孕。", // [UI]
  "ov.chart.danger_tag_cautious": "偶有避孕", // [UI]
  "ov.chart.danger_tag_cautious_tip": "危险日有半数以上采外射或戴套，但仍偶有直接内射。", // [UI]
  "ov.chart.danger_tag_mixed": "混合无套与避孕", // [UI]
  "ov.chart.danger_tag_mixed_tip": "危险日同时包含无套内射与外射／戴套记录。", // [UI]
  "ov.chart.dark_title": "🕵️ 暗面行为与知情落差明细（对象拆解与漏记对照）", // [UI]
  "ov.chart.dark_empty": "目前没有任何无意识侵犯、强迫、偷情出轨、金钱交易或主观知情落差记录。", // [UI]
  "ov.chart.dark_sum_unaware": "无意识 {n} 次", // [UI]
  "ov.chart.dark_sum_forced": "强迫 {n} 次", // [UI]
  "ov.chart.dark_sum_cheat": "偷情 {n} 次", // [UI]
  "ov.chart.dark_sum_paid": "金钱交易 {n} 次", // [UI]
  "ov.chart.dark_th_unaware": "无意识侵犯与漏记明细", // [UI]
  "ov.chart.dark_th_forced": "强迫与胁迫压制", // [UI]
  "ov.chart.dark_th_cheat": "偷情出轨对象拆解", // [UI]
  "ov.chart.dark_th_paid": "金钱交易与违约", // [UI]
  "ov.chart.dark_single_actor": "单一对象", // [UI]
  "ov.chart.dark_multi_actor": "分散 {n} 人", // [UI]
  "ov.chart.dark_cheat_single": "共 {t} 次 · 专一对象", // [UI]
  "ov.chart.dark_cheat_multi": "共 {t} 次 · 分散 {n} 人", // [UI]
  "ov.chart.dark_gap_prefix": "主观漏记", // [UI]
  "ov.chart.dark_gap_sex": "{n} 次行为", // [UI]
  "ov.chart.dark_gap_cr": "{n} 内射", // [UI]
  "ov.chart.dark_gap_org": "{n} 高潮", // [UI]
  "ov.chart.dark_gap_tog": "{n} 同时高潮", // [UI]
  "ov.chart.dark_paid_fmt": "金钱交易 {n}", // [UI]
  "ov.chart.dark_holed_fmt": "破洞套 {n}", // [UI]
  "ov.chart.dark_outside_prom": "约定外射记录", // [UI]
  "ov.chart.dark_outside_prom_n": "约定外射 {n}", // [UI]
  "ov.chart.dark_outside_prom_tip": "双方曾约定体外射精的记录计数（pairs.*.n.outside_promised）。", // [UI]
  "ov.chart.causal_title": "⚡ 跨档显著变动与关联记录", // [UI]
  "ov.chart.causal_hint": "💡 自动比对相邻存档之间的关系跳变、好感／开发／性欲剧变与怀孕／素质里程碑，并交叉检索该时间段内的用药熏香、亲密次数与无意识／强迫行为。", // [UI]
  "ov.chart.causal_f_all": "全部变动", // [UI]
  "ov.chart.causal_f_major": "重大里程碑与关系", // [UI]
  "ov.chart.causal_f_drugs": "含用药介入", // [UI]
  "ov.chart.causal_ord_asc": "↑ 旧到新", // [UI]
  "ov.chart.causal_ord_desc": "↓ 新到旧", // [UI]
  "ov.chart.causal_empty": "在目前筛选条件下，相邻存档之间没有侦测到显著变动。", // [UI]
  "ov.chart.causal_drug_badge": "💊 区间用药 {n} 次", // [UI]
  "ov.chart.causal_ev_count": "{n} 项变动", // [UI]
  "ov.chart.causal_likely": "同期记录", // [UI]
  "ov.chart.causal_ev_preg_start": "受孕（实际生父：{who}）", // [UI]
  "ov.chart.causal_ev_preg_known": "察觉怀孕（生父：{by} · 认知：{bel}）", // [UI]
  "ov.chart.causal_ev_body_lean": "身体沦陷对象转为 {who}", // [UI]
  "ov.chart.causal_ev_lodge": "搬入与 {who} 同居", // [UI]
  "ov.chart.causal_ev_own_room": "住房变更为「{room}」", // [UI]
  "ov.chart.causal_ev_talent": "觉醒新后天素质：", // [UI]
  "ov.chart.causal_ev_sex_burst": "亲密互动密集增加 +{n} 次", // [UI]
  "ov.chart.causal_ev_hos": "平均敌对值", // [UI]
  "ov.chart.causal_c_unaware": "无意识 +{n}", // [UI]
  "ov.chart.causal_c_forced": "强迫 +{n}", // [UI]
  "ov.chart.causal_c_cheat": "偷情 +{n}", // [UI]
  "ov.chart.causal_c_sex": "亲密 +{n}", // [UI]
  "ov.chart.causal_c_cr": "内射 +{n}", // [UI]
  "ov.chart.causal_c_date": "约会 +{n}", // [UI]
  "ov.chart.tt_exp_line": "亲密经验：{s}次 · {o}高潮（均{avg}）· 最佳{sat}",
  "ov.chart.tt_mem_fallback": "印象深刻记录：{item}",
  "ov.chart.tab_body_alert_tip": "目前怀孕 {p} 人 · 生父误认预警 {a} 笔（点击前往血统与风险查看）",
  "ov.chart.preg_ovul_tag": "💊 排卵药效",
  "ov.chart.preg_ovul_tip": "受孕当日具排卵药或非危险日有意识内射记录；满 7 天察觉时仍会依当日有意识内射判定生父。",
  "ov.chart.preg_drugged_lbl": "💊 未怀孕但正处于药效中：",
  "ov.chart.danger_pm_logged": "🩸 既有危险日记录",
  "ov.chart.danger_pm_potential": "🔮 全场潜在高危预警",
  "ov.chart.danger_potential_hint": "💡 综合未怀孕女角的受孕体质、即时用药（排卵药／春药）、开发度防线与在场房客玩法倾向进行即时定性评估（鼠标悬停风险评级可检视加减因子明细）。",
  "ov.chart.danger_potential_empty": "目前没有达潜在风险门槛的未怀孕配对。",
  "ov.chart.danger_pair_th_state": "互动现况与记录",
  "ov.chart.danger_no_log_prewarn": "尚未踩雷（纯预警）",
  "ov.chart.danger_tier_extreme": "🔥 极高风险",
  "ov.chart.danger_tip_pos": "风险推进因子",
  "ov.chart.danger_tip_neg": "缓冲减缓因子",
  "ov.chart.danger_tip_basis": "※ 依目前存档数值、用药状态、角色倾向与既有记录做定性对照，仅供战况参考。",
  "ov.chart.rf_fert_certain": "必定受孕体质",
  "ov.chart.rf_fert_high": "易受孕体质",
  "ov.chart.rf_potent": "精力强",
  "ov.chart.rf_ovul": "💊 排卵药效中",
  "ov.chart.rf_aphro": "💖 春药催化中",
  "ov.chart.rf_sleep_drug": "💤 安眠药效中",
  "ov.chart.rf_dev_full": "高开发（高允许倾向）",
  "ov.chart.rf_dev_mid": "中高开发（易破防）",
  "ov.chart.rf_aff_high": "高好感（≥60）",
  "ov.chart.rf_lust_high": "高性欲（≥70）",
  "ov.chart.rf_drunk": "大醉／烂醉状态",
  "ov.chart.rf_creampie_lover": "喜欢内射素质",
  "ov.chart.rf_danger_heat": "危险期亢奋",
  "ov.chart.rf_chastity_easy": "贞操开放",
  "ov.chart.rf_chastity_guard": "贞操防线（只和恋人）",
  "ov.chart.rf_rough": "激烈玩法（易挑战界线）",
  "ov.chart.rf_gentle": "温柔缓冲（倾向避孕）",
  "ov.chart.rf_body_approach": "从身体开始攻略",
  "ov.chart.rf_night_raid": "夜袭素质",
  "ov.chart.rf_ply_drink": "劝酒灌醉素质",
  "ov.chart.rf_holed": "近期破洞套记录",
  "ov.chart.rf_nonlover": "非恋人风险",
  "ov.chart.rf_raw_in": "危险日无套内射 {n} 次",
  "ov.chart.rf_unaware_in": "无意识内射 {u} 次",
  "ov.chart.rf_outside_only": "目前皆采体外射精",
  "ov.chart.rf_condom_only": "目前皆采戴套避孕",
  "ov.chart.danger_scope_live": "⏱️ 即时存档状态",
  "ov.chart.danger_wl_toggle": "仅含可亲密女角（白名单）",
  "ov.chart.danger_wl_tip": "目前体验版默认白名单仅纳入已开放亲密行为之女角（{names}），避免未开放亲密之角色产生误导性预警；若其他女角在存档中已有实际亲密记录将自动放行。取消勾选可检视全体女角。",
  "ov.chart.danger_wl_excluded": "🔒 已依体验版白名单略过 {n} 位未开放亲密女角：{names}（取消右上勾选可检视全体）",
  "ov.chart.danger_wl_non_badge": "🔒 非白名单",
  "ov.chart.danger_wl_non_tip": "此女角不在目前的体验版可亲密白名单内（且尚无实机亲密记录），体验版中可能尚未开放亲密行为，此列仅供参考。",
  "ov.chart.act_oral": "口交", // [UI]
  "ov.chart.preg_candidates_lbl": "疑似候选生父", // [UI]
  "ov.chart.trend_solo_tip": "仅显示此线（再点一次还原全显）",

  // ui_tab1_dynamic
  "tab1.rel_matrix.btn_anchor": "🧭 危险日（手动）", // [UI]
  "tab1.rel_matrix.btn_cal": "🌙 危险日调整", // [UI]
  "tab1.rel_matrix.th_hero": "女主角 ＼ 对象",
  "tab1.rel_matrix.owed_tag": "拖欠{val}", // [ORIG]
  "tab1.rel.public_suffix": " (公开)",
  "tab1.rel.secret_suffix": " (秘密)",
  "tab1.rel.hate_deep": "讨厌", // [ORIG]
  "tab1.rel.hate_mild": "反感", // [ORIG]
  "tab1.rel.tag_avoid": "😨 害怕({days}天)",
  "tab1.rel.tag_public": "公开", // [ORIG]
  "tab1.rel.tag_was_lover": "交往经历", // [UI]
  "tab1.rel.tag_disdain": "嫌恶",
  "tab1.rel.tag_foul": "违约",
  "tab1.rel.tag_cheat_open": "摊牌",
  "tab1.rel.tag_confessed": "坦白",
  "tab1.rel.tag_dumped": "被甩了", // [ORIG]
  "tab1.samesex.hero_title": "👭 女主角彼此间亲密度矩阵（修改自动双向同步）",
  "tab1.samesex.th_man": "房客 ＼ 关系项目",
  "tab1.samesex.th_mood": "自身心情",
  "tab1.samesex.th_aff_pc": "对【{name}】好感",
  "tab1.samesex.th_hos": "对【{name}】敌对值",
  "tab1.samesex.flag_gave_up": "已放弃",
  "tab1.pc.card_title": "👤 {name} — 能力与资产调度",
  "tab1.pc.condoms_tip": "随身携带存量（归零无法使用，回自己房间自动补充回 2）",
  "tab1.pc.rel_card_title": "🎀 【{name}】对主角的关系",
  "tab1.hero.card_title": "🎀 {name} — 动态生理状态与素质",
  "tab1.hero.design_modal_title": "🎛️ 【{name}】先天个性与先天素质设计",
  "tab1.hero.ro_empty": "无 / 未设定 (空)",
  "tab1.hero.ro_tip": "只读显示：如需微调请前往「🧪 进阶项目」，或使用本分页右侧「🧪 情境剧本」自动同步设定", // [UI]
  "tab1.hero.detected_talent": "{id} [存档侦测]",
  "tab1.hero.money_daily": "所持金 (每日固定 +{inc})",
  "tab1.hero.finance_tip": "点击展开／收起所持金、借款与今日拖欠设定",
  "tab1.hero.owed_lbl": "累积借款",
  "tab1.hero.owed_tip": "借钱与拖欠生活费累积的总借款",
  "tab1.hero.unpaid_lbl": "今日拖欠生活费",
  "tab1.hero.unpaid_tip": "当日早晨未能凑齐的生活费差额",
  "tab1.hero.btn_cal_danger": "打开危险日调整与手动校准窗口", // [UI]
  "tab1.hero.father_unset": "未设定／不明",
  "tab1.hero.preg_btn_on": "🤰 怀孕 {days} 天 · 生父：{father} ▸",
  "tab1.hero.btn_none_fold": "无 ▸",
  "tab1.hero.preg_days": "怀孕天数",
  "tab1.hero.preg_stage_tip": "7天孕肚(察觉) · 14天生产",
  "tab1.hero.preg_stage_hint": "⏱️ 阶段参考：7天孕肚(察觉) · 14天生产",
  "tab1.hero.preg_flags": "怀孕认知标签",
  "tab1.hero.preg_by": "实际生父",
  "tab1.hero.preg_believes": "以为的父亲",
  "tab1.hero.preg_raised_by": "名义养父",
  "tab1.hero.parts_tip": "点击展开调整口／胸／私处开发等级与敏感素质（★ 代表已具备敏感素质）",
  "tab1.hero.parts_sens_lbl": "开发敏感素质",
  "tab1.hero.parts_lbl": "部位开发度 Lv",
  "tab1.hero.parts_mouth": "口部开发 Lv",
  "tab1.hero.parts_breast": "胸部开发 Lv",
  "tab1.hero.parts_pussy": "私处开发 Lv",
  "tab1.hero.lbl_finance": "财务状况",
  "tab1.hero.lbl_fertility": "受孕难易度", // [ORIG]
  "tab1.hero.lbl_danger_cal": "危险日调整", // [UI]
  "tab1.hero.lbl_preg": "怀孕状态",
  "tab1.hero.tip_preg": "点击展开／收起怀孕天数、认知标签与父母信息",
  "tab1.hero.tip_loneliness": "影响恋人变心动摇，去见她、陪她或「一起睡」可降低",
  "tab1.hero.lbl_spite": "赌气/冷战天数",
  "tab1.hero.lbl_heartbroken": "消沉/低落天数",
  "tab1.hero.tip_heartbroken": "失恋或被甩后的低落消沉剩余天数（期间可进行「安慰」互动）",
  "tab1.hero.lbl_self_flags": "即时状态标签",
  "tab1.hero.tip_self_flags": "点击展开／收起即时状态标签",
  "tab1.hero.lbl_acq_talents": "后天素质",
  "tab1.hero.tip_acq_talents": "点击展开／收起事件获得之后天素质",
  "tab1.hero.rel_card_title": "💞 与 {actor} 的关系",
  "tab1.hero.tip_hate": "hate 状态下：>-40 为反感，≤-40 为讨厌",
  "tab1.hero.tip_avoid": "大于等于当前天数时显示「害怕/在躲着」状态",
  "tab1.hero.intel_unknown": "未知事件",
  "tab1.hero.btn_del_intel": "消除",
  "tab1.man.card_title": "🧑 {name} — 动态状态与目标",
  "tab1.man.design_modal_title": "🎛️ 【{name}】个性、能力与素质设计", // [UI]
  "tab1.man.lbl_target": "当前目标",
  "tab1.man.tip_owed": "有住房需缴房租但资金不足时累积的账面欠款",
  "tab1.man.finance_tip": "点击展开／收起所持金与借款设定",
  "tab1.man.tip_drunk": "喝醉时若身边有其他人较易泄漏私下关系",
  "tab1.man.lbl_flags": "状态标签",
  "tab1.man.flags_tip": "点击展开／收起男角状态标签开关",
  "tab1.man.stats4_btn": "魅力 {c} / 技巧 {s} / 体力 {v} / 隐匿 {st} ▸",
  "tab1.man.stats4_lbl": "四维数值",
  "tab1.man.held_on": "⚠️ 被威胁中 ({about})",
  "tab1.man.held_default": "把柄",
  "tab1.man.btn_release": "解除威胁",
  "tab1.man.held_off": "无威胁状态",
  "tab1.man.btn_force_hold": "⚡ 设为被威胁言听计从",
  "tab1.man.coerce_title": "⚠️ 主角威胁与强迫指令",
  "tab1.man.lbl_held": "威胁状态",
  "tab1.man.tip_held": "处于被威胁言听计从状态时，男角必定答应劝分手、出借女友与盯上/收手指令",
  "tab1.man.lbl_steer": "强迫盯上目标",
  "tab1.man.lbl_hands_off": "强迫收手目标",
  "tab1.man.rel_card_title": "💞 与 🎀 {name} 的双向关系",
  "tab1.gone_modal.title": "🚪 已离开的男角历史数据 (共 {n} 人)",
  "tab1.gone_modal.hint": "💡 以下男角已离开幻想乡 (gone: true)，仅保留历史记录，不会显示于主画面关系表、设计表与地图中。",
  "tab1.hero.btn_gone_rels": "🚪 已离开关系 ({n})",
  "tab1.hero.gone_rels_title": "🚪 【{name}】与已离开男角的历史关系 ({n} 人)",
  "tab1.pc.ap_tip": "初始上限 5，随体力上限每升一级 +1（E:5 / D:6 / C:7 / B:8 / A:9 / S:10）",
  "tab1.pc.stamina_max_tip": "每 200 升一级并增加行动点上限（E:1000 / D:1200 / C:1400 / B:1600 / A:1800 / S:2000）",
  "tab1.pc.charm_tip": "影响好感上升、告白与邀入住成功率（每 20 一级：E×0.6 / D×0.8 / C×1.0 / B×1.2 / A×1.4 / S×1.6）",
  "tab1.pc.stealth_tip": "影响偷看、夜袭与出轨隐蔽能力（开锁概率：E:25% / D:50% / C:75% / B~S:100%）",
  "tab1.pc.skill_tip": "影响对方获得的快感倍率（每 20 一级：E×0.8 / D×1.0 / C×1.2 / B×1.4 / A×1.6 / S×1.8）；亦影响按摩时各部位的允许概率",
  "tab1.pc.trust_tip": "影响邀请入住、说好话／坏话效果（每 20 一级：E×1.0 / D×1.1 / C×1.2 / B×1.3 / A×1.4 / S×1.5）",
  "tab1.man.lbl_taste": "喜好 (好み)",
  "tab1.man.taste_tip": "性格与喜好；点击可打开个性设计弹窗修改", // [UI]
  "tab1.mood_drop_tip_v14": "规则：心情低于 40 时，跨日会扣减好感度",
  "tab1.rel_bar.title": "💞 对象关系 ({n})", // [UI]
  "tab1.rel_bar.view_list": "📋 列表", // [UI]
  "tab1.rel_bar.view_card": "🃏 卡片", // [UI]
  "tab1.rel_bar.collapse_left": "◀ 收起状态栏", // [UI]
  "tab1.rel_bar.expand_left": "▶ 展开【{name}】状态", // [UI]
  "tab1.rel_tbl.th_target": "对象", // [UI]
  "tab1.rel_tbl.th_f2pc_aff": "女 ➔ 主角好感", // [UI]
  "tab1.rel_tbl.th_f2pc_mood": "女 ➔ 主角心情", // [UI]
  "tab1.rel_tbl.th_f2m_aff": "女 ➔ 男好感", // [UI]
  "tab1.rel_tbl.th_f2m_mood": "女 ➔ 男心情", // [UI]
  "tab1.rel_tbl.th_m2f_aff": "男 ➔ 女好感", // [UI]
  "tab1.hero.lbl_taste_match": "符合房客喜好", // [UI]
  "tab1.hero.tip_taste_match": "目前在场房客中，性格喜好或状况喜好命中此女角的对象（★ 代表双命中；悬停查看命中条件）", // [UI]
  "tab1.hero.taste_both_tag": "★ 双命中", // [UI]

  // ui_tab1_macros
  "macro.exp_banner_html": "⚠️ <strong>[实验性功能]</strong> 情境剧本会一次联动改写多项关系、进阶计数与事件记录，可能产生难以手动还原的联动影响。<strong>套用前请务必备份原始存档</strong>；若结果不符预期，可立即点击右侧按钮恢复上一次套用。",
  "macro.btn_undo_empty": "↺ 尚无可恢复剧本",
  "macro.btn_undo_named": "↺ 恢复上次剧本（{name}）",
  "macro.confirm_undo": "确定要恢复上次套用的剧本「{name}」并还原至套用前的状态吗？",
  "macro.btn_go_overview": "📊 回到总览确认 ↗",
  "macro.pick_title": "🎬 选择要套用的情境剧本",
  "macro.item.lover": "💍 确立恋人关系",
  "macro.item.pregnancy": "🤰 怀孕",
  "macro.item.ntr_fall": "💔 NTR 沦陷",
  "macro.item.harem": "👑 后宫默许开局",
  "macro.item.pure_reset": "🕊️ 女角纯洁还原",
  "macro.item.peace_reset": "🌿 全宅邸和平重置",
  "macro.desc.lover": "将指定女角与对象设为恋人，并可联动公开情报、清除负面状态与搬入同居／入住。",
  "macro.desc.pregnancy": "一次设定怀孕天数、受孕日、实际生父与女方以为的父亲，并自动同步底层记录防止过天重置为不明。",
  "macro.desc.ntr_fall": "快速配置女角处于动摇前夕或身体沦陷阶段，可自定义开发度与超越次数（不会伪造性交快照）。",
  "macro.desc.harem": "同时让多位女角成为指定对象的恋人，并自动互相写入默许名单避免吃醋。",
  "macro.desc.pure_reset": "一键清空指定女角的亲密经历，或进一步连同怀孕、后天素质与关系一并出厂重置。",
  "macro.desc.peace_reset": "批量清除全宅邸的男角敌对、威胁指令、女角负面情绪天数、欠款与现场残留物。",
  "macro.lbl.heroine": "目标女主角",
  "macro.lbl.target_actor": "对象角色",
  "macro.lbl.aff": "好感度",
  "macro.lbl.mood": "心情", // [ORIG]
  "macro.lover.is_public": "设为公开恋人",
  "macro.lover.is_public_tip": "开启时自动同步写入全员的公开恋人情报",
  "macro.lover.clear_neg": "清除所有负面状态与记忆",
  "macro.lover.sync_housing": "同步安排搬入同居／入住",
  "macro.lover.pc_room": "入住宅邸空房",
  "macro.preg.conceived_day": "受孕日",
  "macro.preg.also_lover": "同时与「以为的父亲」确立公开恋人",
  "macro.ntr.intruder": "介入对象",
  "macro.ntr.stage": "沦陷阶段",
  "macro.ntr.stage_wavering": "⚡ 阶段 A：动摇前夕",
  "macro.ntr.stage_fallen": "🔥 阶段 B：身体沦陷完成",
  "macro.ntr.dev_tip": "点击快速钮切换 0 / 20 / 60 / 100（部分进阶互动需 dev ≥ 60）",
  "macro.ntr.lodge_with": "同步搬入介入男角房间同居",
  "macro.ntr.boost_counts": "同步写入出轨／内射计数与对应后天素质",
  "macro.ntr.boost_counts_tip": "将 cheats 至少设为 3、creampies 至少设为 5，并赋予「出轨癖」与「喜欢内射」",
  "macro.no_men_hint": "💡 目前存档尚未有现存房客，对象列表仅显示主角。",
  "macro.harem.center": "中心对象（后宫主）",
  "macro.harem.pick_heroines": "纳入后宫的女主角（至少选 2 人）",
  "macro.harem.pick_tip": "勾选的女角彼此间会自动写入默许名单",
  "macro.harem.btn_all": "全选",
  "macro.pure.mode_lbl": "重置范围",
  "macro.pure.mode_history": "仅清身体开发与性经历（保留恋爱关系）",
  "macro.pure.mode_factory": "完全出厂重置（连怀孕／后天素质／关系全清）",
  "macro.peace.men_hos": "清空全体男角敌对值并解除威胁／收手／盯上指令",
  "macro.peace.hero_neg": "清空全体女角赌气／消沉／害怕／吃醋／心情锁定与吻痕",
  "macro.peace.debts": "清零全体住户累积借款与今日拖欠",
  "macro.peace.residuals": "清空现场残留熏香与用过避孕套",
  "macro.preview.title": "🔍 套用前变更差异预览",
  "macro.preview.count": "⚡ 预计异动 {n} 项",
  "macro.preview.none": "无异动项目",
  "macro.preview.invalid": "请完成左侧必要选项（例如后宫开局需至少勾选 2 位女主角）。",
  "macro.preview.already_match": "✅ 当前存档已完全符合此剧本设定，无需变更。",
  "macro.preview.effects_title": "⚡ 联动处理与附带清零项目：",
  "macro.btn_apply": "✨ 套用此剧本",
  "macro.confirm_apply": "确定要套用实验性剧本「{name}」吗？（套用前会自动建立单步恢复快照）",
  "macro.applied_msg": "✅ 已套用剧本「{name}」！可立即前往总览确认，或点击上方按钮恢复。",
  "macro.eff.sync_public": "同步写入全员对【{hero} × {actor}】的公开恋人情报 (knowledge)",
  "macro.eff.clear_neg": "清除【{hero}】对该对象的负面标记、负面记忆与赌气／消沉天数",
  "macro.eff.preg_sync": "于 Day {day} 补写 1 笔【{hero} × {actor}】有意识无套内射记录（同步危险日记录与表／里经历，防止过天重置）",
  "macro.eff.ntr_talents": "为【{hero}】补齐「出轨癖」与「喜欢内射」后天素质",
  "macro.eff.harem_accept": "为 {n} 位女角（{names}）互写对【{actor}】的默许名单 (accepted / smooth)",
  "macro.eff.harem_public": "为这 {n} 段公开恋人关系同步写入全员情报",
  "macro.eff.pure_history": "清空【{hero}】全部对象的性经历、初吻／初体验、部位开发、吻痕与后天计数",
  "macro.eff.pure_factory": "连同【{hero}】的怀孕状态、后天素质、同居与所有对象好感／关系全部重置为初始",
  "macro.eff.peace_men": "全体现存男角敌对值归零，并清空威胁／收手／盯上指令",
  "macro.eff.peace_hero": "全体女角赌气／消沉／吻痕与各段关系的害怕／吃醋／嫌恶／违约全清",
  "macro.eff.peace_debts": "全体女角与现存男角借款 (owed) 及今日拖欠归零",
  "macro.eff.peace_residuals": "清空房间残留熏香 (incense) 与现场避孕套 (used_condoms)",
  "macro.btn_reset_def": "↺ 恢复默认",
  "macro.item.starter_boost": "💰 开局资源与能力强化",
  "macro.item.caught_drama": "⚡ 修罗场／抓奸触发",
  "macro.desc.starter_boost": "一次调整主角金钱、能力分级（含体力与行动力）、屋敷全装修与道具礼物库存，展开即启用、收起即不调整。", // [UI]
  "macro.desc.caught_drama": "快速布置抓奸与冲突局面：写入目击出轨把柄、开启摊牌、转为「吵架中」或「变心」，并拉低心情或拉满男角敌对。",
  "macro.boost.money_on": "调整所持金",
  "macro.boost.stats_on": "调整能力、体力与行动力", // [UI]
  "macro.boost.upgrades": "解锁全部屋敷装修",
  "macro.eff.boost_upgrades": "解锁尚缺的 {n} 项屋敷装修（总计 {total} 项全开）",
  "macro.eff.boost_tools": "将固定工具（相机 1／偷拍 3／万能钥匙 1／戒指 1）补齐至游戏上限", // [UI]
  "macro.drama.victim": "发现者 / 苦主对象",
  "macro.drama.intruder": "偷情介入对象",
  "macro.drama.next_rel": "苦主关系变更",
  "macro.drama.rel_quarrel": "💢 转为吵架中 (quarrel)",
  "macro.drama.rel_wavering": "💜 转为变心 (wavering)",
  "macro.drama.rel_keep": "维持原关系",
  "macro.drama.add_intel": "写入苦主「亲眼目击出轨」情报",
  "macro.drama.cheat_open": "开启出轨摊牌标记 (cheat_open)",
  "macro.drama.drop_mood": "心情降至 15 并增加吃醋／赌气 3 天",
  "macro.drama.max_hos": "拉满两位男角彼此敌对值至 100",
  "macro.drama.same_actor_warn": "⚠️ 发现者与偷情对象不能是同一人，请至少有 1 位现存房客或切换不同对象。",
  "macro.eff.drama_intel": "于【{victim}】的掌握情报中写入亲眼目击【{intruder} × {hero}】出轨记录",
  "macro.eff.drama_mood": "降低【{hero}】对【{victim}】的心情并写入吃醋／赌气天数",
  "macro.eff.drama_hos": "将【{victim}】与【{intruder}】双方敌对值拉满至 100",
  "macro.eff.unlock_estate_titles": "同步解锁 {n} 项信用 A 屋敷装修对应称号（+1 心得点／项）", // [UI]
  "macro.item.housing": "🏠 入住与同居安排", // [UI]
  "macro.desc.housing": "快速安排女角入住宅邸／主角房 (room_pc)、女角×女角同居、搬入房客房间同居 (lodge_with) 或办理退房，自动联动入住天数、当下位置与关系／亲密度。", // [UI]
  "macro.housing.mode_lbl": "安排方式", // [UI]
  "macro.housing.mode_pc_room": "💕 与主角同居 (room_pc)", // [UI]
  "macro.housing.mode_mansion": "🏠 入住独立房间", // [UI]
  "macro.housing.mode_hero_cohab": "👭 与女角同居", // [UI]
  "macro.housing.mode_man_lodge": "🧑 与房客同居", // [UI]
  "macro.housing.mode_checkout": "🚪 退房／解除同居", // [UI]
  "macro.housing.target_room": "指定入住房间", // [UI]
  "macro.housing.partner_hero": "同居对象女主角", // [UI]
  "macro.housing.partner_man": "同居对象房客", // [UI]
  "macro.housing.partner_room_note": "💡 对方已住于【{room}】，将直接安排搬入同一房间。", // [UI]
  "macro.housing.shared_room": "共同入住房间（双方一并搬入）", // [UI]
  "macro.housing.boost_int": "将双方同性亲密度至少拉高至 80（挚友）", // [UI]
  "macro.housing.intimacy_lbl": "同性亲密度", // [UI]
  "macro.housing.clear_own": "清除原本的宅邸独立房间（避免空占空房）", // [UI]
  "macro.housing.sync_rel_pc": "若非恋人则同步设为主角恋人（好感 ≥ 80）", // [UI]
  "macro.housing.sync_rel_man": "若非恋人则同步设为与该房客的恋人（好感 ≥ 80）", // [UI]
  "macro.housing.move_now": "同步将角色当下位置移至该房间", // [UI]
  "macro.housing.move_home": "同步将当下位置移回该女角自宅", // [UI]
  "macro.eff.housing_hero_cohab": "安排【{h1}】与【{h2}】同住于【{room}】并同步双方入住天数", // [UI]
  "macro.preg.conceive_mode": "受孕情境",
  "macro.preg.conceive_mode_tip": "「排卵药受孕」会将受孕当日内射记录标记为非危险日 (believed: normal) 并补写排卵药用药历史，对齐实机行为",
  "macro.preg.mode_danger": "🩸 一般危险日内射",
  "macro.preg.mode_ovul": "💊 排卵药受孕",
  "macro.eff.preg_ovul_log": "于 Day {day} 补记【{hero}】促排卵药用药记录",
  "macro.eff.preg_sync_ovul": "于 Day {day} 补写 1 笔【{hero} × {actor}】排卵药下有意识内射记录（标记非危险日并同步危险日记录与表／里经历）",
  "macro.preg.unaware_method": "实际生父无自觉方式",
  "macro.preg.unaware_method_tip": "当实际生父与以为的父亲不同（或设为不明）时，于受孕当日仅为实际生父补写 1 笔无自觉内射记录（不触及女方主观记忆 aware，亦不扣好感）",
  "macro.preg.unaw_sleep": "💤 趁睡偷袭 (1次)",
  "macro.preg.unaw_drunk": "🍶 趁酒醉 (1次)",
  "macro.eff.preg_ovul_today": "因受孕日即今日，同步于【{hero}】挂载当日促排卵药效",
  "macro.eff.preg_rewrite_condom": "🌀 认知改写：将【{hero}】受孕窗口（Day {minDay}～{maxDay}）内 {n} 笔他方有意识内射／外射记录（{list}）改记为「戴套 (condom)」，保留互动记录且避免满 7 天时混入生父候选",
  "macro.eff.preg_unaware_by": "于 Day {day} 为实际生父补写 1 笔【{hero} × {actor}】无自觉内射记录（{method}，仅写入无自觉危险日记录与里层经历）",
  "macro.preg.notify_state": "满 7 天告知状态",
  "macro.preg.notify_state_tip": "满 7 天起会自动补上「母乳 (milk)」素质；「待见面摊牌」会开启 reveal，下次见面即触发询问事件（可自选承认公开／保密、装傻或暂缓；若以为父亲为房客则由双方见面触发）；「已告知怀孕」会直接略过询问。",
  "macro.preg.state_reveal": "💬 待见面摊牌",
  "macro.preg.state_told": "✅ 已告知怀孕",
  "macro.eff.preg_reveal_ready": "已开启待见面摊牌：下次见面将触发【{hero}】怀孕询问事件（可选承认公开／保密、装傻或考虑；若以为父亲为房客则由双方见面触发）",
  "macro.eff.preg_unknown_talk": "生父为不明时待见面摊牌由游戏维持关闭；下次见面将直接触发【{hero}】「完全没印象」询问事件（结束后自动标记已告知与困惑）",
  "macro.lover.add_first_kiss": "💋 同步记录初吻",
  "macro.lover.add_first_kiss_tip": "仅在女角尚无任何亲吻记录时显示；以存档当日与当时段写入双向初吻记录（不洒公开目击流言）",
  "macro.lover.add_first_sex": "❤️ 同步记录初体验（戴套）",
  "macro.lover.add_first_sex_tip": "仅在女角尚无任何亲密经历时显示；固定采戴套安全方式（不写入危险日内射），以存档当日与当时段同步表／里经历与部位开发",
  "macro.lover.sex_style": "初体验节奏预设",
  "macro.lover.sex_style_tip": "选择初体验的基础高潮、满足度与开发度门槛（保留成长空间，后续可于游戏中继续发展）",
  "macro.lover.sex_gentle": "🌸 温和初次",
  "macro.lover.sex_gentle_tip": "高潮 1・同时高潮 1・满足度 80・开发度 10・私处 Lv 1・体位：正常位（戴套）",
  "macro.lover.sex_passionate": "🔥 热烈初夜",
  "macro.lover.sex_passionate_tip": "高潮 3・同时高潮 2・满足度 160・开发度 20・私处 Lv 3・体位：正常位（戴套）",
  "macro.eff.lover_first_kiss": "于 Day {day} ({slot}) 写入【{hero} × {actor}】双向初吻记录（表／里 sexlog 与 kissed 标记）",
  "macro.eff.lover_first_sex": "于 Day {day} ({slot}) 写入【{hero} × {actor}】戴套初体验（{style}：高潮 {org}・同时 {tog}・满足 {sat}，同步表／里与部位开发）",
  "macro.harem.sync_intimacy": "同步设定选定女角彼此亲密度", // [UI]
  "macro.harem.sync_intimacy_tip": "将所有纳入后宫的女角两两之间的同性亲密度一并设为指定值（默认 80 挚友），可降低日后触发质问时走向分手的风险", // [UI]
  "macro.harem.intimacy_val": "彼此亲密度 (默认 80 挚友)", // [UI]
  "macro.eff.harem_intimacy": "将 {n} 位女角共 {pairs} 组两两彼此亲密度同步设为 {val}", // [UI]
  "macro.boost.stats_tip": "依游戏 E～S 六阶一键同步魅力、性技、隐秘、信用、体力（含上限与当前）及行动力；默认 A 级可兼顾信用 A 装修与称号解锁条件。", // [UI]
  "macro.boost.off_lbl": "不调整", // [UI]
  "macro.boost.on_lbl": "✓ 已启用", // [UI]
  "macro.boost.rank_lbl": "能力分级 (E～S)", // [UI]
  "macro.boost.rank_summary": "{rank} 级", // [UI]
  "macro.boost.rank_summary_ap": "{rank} 级 · AP {ap}", // [UI]
  "macro.boost.rank_preview": "魅力/性技/隐秘/信用 {stat} · 体力 {stamina}/{stamina} · 行动力 {ap}", // [UI]
  "macro.boost.ap_override": "行动力覆写 (选填)", // [UI]
  "macro.boost.ap_override_ph": "依等级 ({ap})", // [UI]
  "macro.boost.ap_override_tip": "留空时跟随上方能力分级 (5～10)；输入数值可直接覆写当前行动力 (如测试用 99)", // [UI]
  "macro.boost.items_on": "补齐道具与礼物", // [UI]
  "macro.boost.items_tip": "默认将已启用类别补齐至游戏商店购买上限；填写覆写数量时仅套用于药品、消耗品与礼物（固定工具维持原上限）", // [UI]
  "macro.boost.items_summary_cap": "{n} 类 · 游戏上限", // [UI]
  "macro.boost.items_summary_qty": "{n} 类 · 设为 {qty}", // [UI]
  "macro.boost.items_summary_tools": "固定工具 · 上限", // [UI]
  "macro.boost.tools_lbl": "固定上限工具", // [UI]
  "macro.boost.tools_pill": "🔧 相机1 / 偷拍3 / 钥匙1 / 戒指1", // [UI]
  "macro.boost.tools_pill_tip": "固定补齐至游戏原生上限，不受下方覆写数量影响", // [UI]
  "macro.boost.adj_cats_lbl": "消耗品与礼物类别", // [UI]
  "macro.boost.adj_cats_tip": "开启的类别默认补齐至游戏上限；于下方输入数值时则统一改为该数量", // [UI]
  "macro.boost.cat_drugs": "💊 药品 (7)", // [UI]
  "macro.boost.cat_drugs_tip": "恢复药 9；麻痹药／春药／排卵药／遗忘药／强精剂／安眠药 各 3", // [UI]
  "macro.boost.cat_consumables": "🧪 消耗品与熏香 (5)", // [UI]
  "macro.boost.cat_consumables_tip": "信纸 9、酒 5、扎孔的套 9、春药香 3、安眠香 3", // [UI]
  "macro.boost.cat_gifts": "🎁 礼物 (15)", // [UI]
  "macro.boost.cat_gifts_tip": "全部 15 种礼物（羊羹～机械零件）游戏上限皆为 9", // [UI]
  "macro.boost.cat_drugs_short": "药品", // [UI]
  "macro.boost.cat_consumables_short": "消耗品与熏香", // [UI]
  "macro.boost.cat_gifts_short": "礼物", // [UI]
  "macro.boost.qty_override": "覆写数量 (选填)", // [UI]
  "macro.boost.qty_override_ph": "依游戏上限", // [UI]
  "macro.boost.qty_override_tip": "留空时依各道具游戏购买上限补齐（不减少既有库存）；输入数值时将上述已开启类别统一设为该数量（固定工具维持原上限）", // [UI]
  "macro.eff.boost_items_cap": "将 {n} 种已选道具（{cats}）补齐至游戏商店上限", // [UI]
  "macro.eff.boost_items_override": "将 {n} 种已选道具（{cats}）数量统一设为 {qty} 个", // [UI]
  "macro.item.depart_man": "🚪 请离房客",
  "macro.desc.depart_man": "将指定在场房客请出幻想乡（设为 gone: true、清空房间与目标、移除他男敌对，将恋人／变心／吵架关系转为 ex / faded 并关闭公开标记；若另有在场恋人则同步写入 stolen_by 与 reclaim），套用前可检视影响清单并支持单步复原。",
  "macro.depart.no_active_men": "目前存档中没有在场房客可供请离。",
  "macro.depart.target_man": "欲请离的在场房客",
  "macro.depart.lbl_gone": "已离开 (gone)",
  "macro.depart.status_summary": "📌 {name} 目前住处：{room}｜在场恋人：{lovers} 位｜自然同房保留女角：{kept} 位。请离后将归入「🚪 已离开男角」保留历史记录，不会删除过往性爱与流言资料。",
  "macro.eff.depart_lovers": "💔 交往中女角【{names}】（{n} 位）转为前任（ex_reason: faded、关闭公开标记、清空 keep_man 并写入 rel_sex_base）",
  "macro.eff.depart_reclaim": "🔥 因女角同时另有在场恋人（{list}），同步写入 stolen_by / stolen_day、{man} 之 reclaim = 5 与情敌敌对 +3",
  "macro.eff.depart_clear_keep_man": "🧹 同步清空他方关系中指向 {man} 的 keep_man 引用（{list}）",
  "macro.eff.depart_hostility": "🧹 自其他男角（{names}，共 {n} 位）的敌对表移除 {man}",
  "macro.eff.depart_kept_rooms": "🏠 自然同房女角【{names}】维持保留原房间（{room}）不随之迁出",
  "macro.eff.depart_companion": "同步解除主角与 {man} 的同行状态",
  "macro.eff.unsync_public": "同步清除全员关于「{hero} × {actor}」的公开恋人情报",
  "macro.eff.harem_unpublic": "同步取消 {n} 位女角的公开恋人状态并清除对应公开情报",
  "macro.eff.housing_shared_man": "💡 {room} 目前有房客【{men}】入住，套用后 {hero} 将与其自然同房（共享 own_rooms）",
  "macro.eff.housing_cohab_pc_room_warn": "⚠️ 提醒：{h2} 目前住在「自己房间 (room_pc)」，套用后 {h1} 将一并搬入主角房间（三人同居于主角房）",
  "macro.housing.shared_man_note": "💡 {room} 目前已有房客【{men}】入住，选择此房将与其自然同房（共享 own_rooms）。",
  "macro.housing.cohab_pc_room_warn": "⚠️ 提醒：{h2} 目前住在「自己房间 (room_pc)」，套用后 {h1} 将一并搬入主角房间（三人同居于主角房）。若希望改住其他客房，请先调整 {h2} 的住处。",
  "macro.pure.lbl_drugs": "体内药效",
  "macro.pure.lbl_man_follow": "男角跟随状态",
  "macro.undo_dirty_tip": "⚠️ 套用此剧本后您已在其他分页修改过存档，复原将会一并覆盖后续手动编辑",
  "macro.confirm_undo_dirty": "⚠️ 检测到您在套用「{name}」后，已在其他分页进行过手动编辑。\n\n复原将会把整个存档退回套用该剧本前的状态，并覆盖之后的所有手动修改，确定要继续复原吗？",
  "macro.item.daily_event": "🎉 特殊日期事件",
  "macro.desc.daily_event": "建立或排程特殊日期事件（商店大减价 / 宴会 / 燥热之日），自动检查当日锁定、单槽覆盖与目标日约会冲突，并支持单步恢复。",
  "macro.event.status_summary": "📌 目前状态｜今日事件：{today}｜已排程未来事件：{next}",
  "macro.event.mode_lbl": "触发时机",
  "macro.event.mode_next": "📅 预约未来日 (Day {day}，推荐)",
  "macro.event.mode_today": "☀️ 今日立即生效 (Day {day})",
  "macro.event.mode_today_locked": "🔒 今日已有进行中事件（{name}），不可覆盖或移除",
  "macro.event.type_lbl": "事件类型",
  "macro.event.day_offset_lbl": "几天后触发 (+天)",
  "macro.event.day_offset_tip": "目前 Day {curDay}，将写入未来事件排程日（实档常见为 +1 天）",
  "macro.event.set_guests_lbl": "自定义宴会宾客名单",
  "macro.event.set_guests_tip": "默认不勾选交由游戏引擎抽签；勾选后可手动写入宴会宾客名单",
  "macro.event.guests_lbl": "宴会邀请宾客 ({n})",
  "macro.event.heat_lust_lbl": "补套用燥热之日清晨效果（全体性欲 +20）",
  "macro.event.heat_lust_tip": "实档验证：燥热之日于清晨转入当日时会自动对全体女角与在场房客叠加性欲 +20（上限 100）",
  "macro.event.clear_dates_lbl": "自动移除目标日冲突约会",
  "macro.event.clear_dates_tip": "勾选时自动移除目标日冲突之约会计划（宴会限傍晚以后或受邀女角），并保留于单步恢复快照",
  "macro.eff.event_blocked_today": "⛔ 今日已有进行中事件【{name}】，为免影响运行中状态不可覆盖；请改选「预约未来日」。",
  "macro.eff.event_blocked_dup": "ℹ️ 目标日 Day {day} 已排程相同事件【{name}】，无须重复建立。",
  "macro.eff.event_overwrite_next": "⚠️ 单槽覆盖提醒：Save v52 仅有单一未来事件槽位（无法同日并存多个事件），将覆盖原排程【Day {day} {name}】。",
  "macro.eff.event_multi_day_note": "💡 实档常见皆为前一日预告 (+1 天)，设为多日后 (+{offset} 天) 请以实机表现为准。",
  "macro.eff.event_guests_note": "💡 提前自定义之宴会宾客在未来日触发时，仍可能由游戏引擎依当日状态重抽。",
  "macro.eff.event_heat_lust": "🔥 同步补套用燥热之日清晨效果：全体 {heroes} 位女角与 {men} 位在场房客性欲 +20（上限 100）。",
  "macro.eff.event_dates_remove": "🧹 将自动移除 {n} 笔目标日冲突约会（可单步恢复）：{list}",
  "macro.eff.event_dates_warn": "⚠️ 目标日 Day {day} 存在 {n} 笔约会计划（维持保留）：{list}",
  "macro.eff.event_live_warn": "⚠️ 今日现场仍有进行中互动：{list}（不会强制中断，请留意事件顺序）",
  "macro.eff.event_guest_warn": "⚠️ 宴会宾客状态提醒：{list}",
  "macro.preg.qday_0": "0天 刚受孕",
  "macro.preg.qday_6": "6天 明日察觉",
  "macro.preg.qday_7": "7天 察觉",
  "macro.preg.qday_13": "13天 明日生产",
  "macro.preg.days_tip_v2": "有效范围 0–13 天（0＝受孕当日、7＝察觉与母乳、13＝次日第 14 天生产）",
  "macro.preg.conceived_tip_v2": "与怀孕天数双向联动（允许范围 Day {min} ～ Day {max}，对应怀孕 0–13 天；可为 0 或负数模拟开局前受孕）。",
  "macro.preg.neg_day_warn": "⚠️ 目前受孕日为 Day {cDay}（早于 Day 1，属开局前受孕）；若欲避免负数日记录，可改为 Day 1（怀孕天数将同步调为 {d1Days} 天）。",
  "macro.preg.btn_set_day1": "↺ 设为 Day 1",
  "macro.preg.non_danger_warn": "⚠️ Day {cDay} 非【{hero}】的危险日周期（该日距危险日尚余 {rem} 天）；实机非危险日通常需搭配促排卵药受孕。若维持此设定，剧本将强制写入危险日记录，并于满 7 天时将【{actor}】强制加入怀孕候选人名单。",
  "macro.preg.non_danger_warn_unk": "⚠️ Day {cDay} 非【{hero}】的危险日周期（该日距危险日尚余 {rem} 天）；实机非危险日通常需搭配促排卵药受孕。若维持此设定，剧本将强制写入危险日记录；因目前以为的父亲为不明，满 7 天时怀孕候选人名单将维持空白。",
  "macro.preg.btn_switch_ovul": "💊 改用排卵药",
  "macro.preg.btn_align_danger": "📅 对齐危险日 (Day {day})",
  "macro.preg.lbl_candidates": "怀孕候选人名单",
  "macro.preg.lbl_conceived_how": "无自觉受孕方式",
  "macro.eff.preg_non_danger_force": "⚠️ Day {day} 非【{hero}】危险日周期（尚余 {rem} 天），维持一般内射将强制写入危险日记录，并于满 7 天时依设定强制加入怀孕候选人名单（{actor}）。",

  // ui_tab2_design
  "tab2.talent.on": "✓ 已具备",
  "tab2.talent.off": "— 未具备",
  "tab2.jump_char_tip": "点击跳转至个体精修",
  "tab2.hero_modal.hint": "💡 直接调整【{name}】的先天个性与先天素质，关闭窗口即可无缝返回动态关系页。",
  "tab2.hero_modal.btn_all": "📊 切换至全女角横向对比总表 ↗",
  "tab2.hero_modal.card_traits": "🧠 【{name}】九大个性维度与体质",
  "tab2.hero_modal.card_talents": "✨ 【{name}】先天素质开关",
  "tab2.hero_modal.lbl_talents": "先天素质 (多选，悬停看效果)",
  "tab2.man_modal.hint": "💡 直接调整【{name}】的模板、四维能力、喜好与行为六轴与素质，关闭窗口即可返回动态编辑页。", // [UI]
  "tab2.man_modal.btn_all": "📊 切换至全男角横向对比总表 ↗",
  "tab2.man_modal.card_base": "📌 【{name}】基础设定与四维能力",
  "tab2.man_modal.lbl_talents": "具备素质 (多选，悬停看效果)",
  "tab2.men_matrix.empty": "目前存档中尚无房客。",
  "tab2.men_matrix.hint": "💡 鼠标悬停在任一胶囊或素质名称上可检视游戏原生说明；点击表头角色代码（如 <code>man1</code>）可跳转至个体精修。",
  "tab2.men_matrix.th_item": "项目 ＼ 角色",
  "tab2.men_matrix.sec_base": "📌 基础设定与四维数值",
  "tab2.men_matrix.row_stats": "四维微调", // [UI]
  "tab2.men_matrix.sec_talents": "✨ 男角素质 (点击切换具备状态，悬停查看详细效果)",
  "tab2.hero_matrix.sec_talents": "✨ 女角先天素质开关 (点击切换具备状态)",
  "tab2.man.unknown_axis_tip": "存档检测到尚未收录的轴值：{prop} = {val}",
  "tab2.men_matrix.sec_axes_v14": "🎭 喜好与行为六轴", // [UI]
  "tab2.man_modal.card_axes_v14": "🎭 喜好、行为六轴与素质",
  "tab2.add_man.badge_count": "👥 现存房客 {cur} / {max}",
  "tab2.add_man.badge_house": "🏠 宅邸空房 {n}",
  "tab2.add_man.badge_nagaya": "🛖 长屋空房 {n}",
  "tab2.add_man.house_tip": "宅邸空房按 room_5 → room_1 倒序分配，避开从 room_1 依次入住的女孩",
  "tab2.add_man.nagaya_tip": "长屋 1～5 号房（nagaya_room_1 → 5）；游戏中玩家无法直接指定女孩入住长屋，可安心安置多余房客",
  "tab2.add_man.btn_add": "➕ 新增房客 [实验]",
  "tab2.add_man.btn_tip": "以标准开局面板与随机名称新增 1 名房客，自动补入最小可用编号并分配空房（room_5→1 满转长屋 1→5）", // [UI]
  "tab2.add_man.err_max_men": "现存房客已达上限（{max} 人）。",
  "tab2.add_man.err_no_room": "宅邸与长屋皆已无空房，请先前往地图腾出房间。",
  "tab2.add_man.housing_note": "💡 [实验] 新增时固定套用标准开局面板与随机名字，自动补入最小空缺编号并按「宅邸 room_5→1 ➔ 长屋 1→5」配房；原型重骰与换名请由设计表「📋 模板 / 重骰」处理。", // [UI]
  "tab2.add_man.added_msg": "✓ 已新增房客「{name}」({key}) 至 {room}（men_seq = {seq}）；可在下方换房或至设计表使用「📋 模板 / 重骰」。", // [UI]
  "tab2.add_man.modal_title": "⚙️ 房客管理（新增、编号排序、换房与删除）[实验]", // [UI]
  "tab2.add_man.btn_open_modal_tip": "打开房客管理弹窗（新增房客、调整编号顺序、补齐缺号、变更房间与安全删除）", // [UI]
  "tab2.add_man.grp_house_rooms": "指定宅邸空房（room_5 → room_1）",
  "tab2.add_man.grp_nagaya_rooms": "指定长屋空房（1 → 5 号房）",
  "tab2.add_man.session_title": "🆕 本次编辑器新增房客（{n}）",
  "tab2.add_man.session_hint": "仅本次新增的房客可调整编号顺序、变更房间与安全删除；调整顺序后须按下方「确认套用」才会一次同步全员关系与进阶记录。原存档既有与已离开房客编号已锁定。", // [UI]
  "tab2.add_man.session_empty": "本次尚未新增任何房客。",
  "tab2.add_man.btn_del_short": "🗑️ 删除",
  "tab2.add_man.btn_del_tip": "安全删除本次新增的房客（原存档既有房客不可删除）",
  "tab2.add_man.confirm_del": "确定要删除本次新增的房客「{name}」({key}｜{room}) 吗？\n将同步清除其全员关系、敌对表并回退 men_seq。",
  "tab2.add_man.removed_msg": "🗑️ 已安全移除本次新增的房客「{name}」({key})，men_seq 已同步为 {seq}。",
  "tab2.add_man.btn_fill_gaps": "🔢 补齐缺号", // [UI]
  "tab2.add_man.btn_fill_gaps_tip": "将本次新增的房客按目前顺序紧缩补入最小可用空号（自动跳过既有与已离开编号）", // [UI]
  "tab2.add_man.no_gaps_tip": "目前编号已无可补齐的空缺", // [UI]
  "tab2.add_man.show_locked": "显示既有／已离开编号 ({n})", // [UI]
  "tab2.add_man.show_locked_tip": "勾选后穿插显示原存档既有与已离开房客，方便检视锁定占用的编号", // [UI]
  "tab2.add_man.tag_existing": "🔒 既有", // [UI]
  "tab2.add_man.tag_gone": "🔒 已离开", // [UI]
  "tab2.add_man.locked_row_tip": "原存档既有或已离开的房客编号已锁定，不可调整顺序、换房或删除", // [UI]
  "tab2.add_man.room_sel_tip": "变更此新房客的入住房间（已占用房间将停用并显示住户名）", // [UI]
  "tab2.add_man.room_changed_msg": "✓ 已将房客「{name}」({key}) 的房间变更为 {room}。", // [UI]
  "tab2.add_man.move_up_tip": "与上一位新房客互换编号", // [UI]
  "tab2.add_man.move_down_tip": "与下一位新房客互换编号", // [UI]
  "tab2.add_man.pending_lock_tip": "请先套用或还原待确认的编号顺序变更", // [UI]
  "tab2.add_man.pending_bar": "⚠️ 尚有 {n} 笔未套用的编号顺序变更", // [UI]
  "tab2.add_man.btn_apply_order": "✓ 确认套用变更", // [UI]
  "tab2.add_man.btn_reset_order": "↺ 还原顺序", // [UI]
  "tab2.add_man.confirm_apply_order": `确定要套用以下 {n} 笔房客编号变更吗？

{list}

将同步更新全员关系、敌对表、住房、情报与进阶记录。`, // [UI]
  "tab2.add_man.confirm_discard_order": "尚有 {n} 笔未套用的房客编号变更，确定要放弃变更并关闭窗口吗？", // [UI]
  "tab2.add_man.order_applied_msg": "✓ 已完成 {n} 笔房客编号调整并同步全员关联（men_seq = {seq}）。", // [UI]
  "tab2.add_man.btn_manage_bar": "⚙️ 房客管理 ({cur}/{max})", // [UI]
  "tab2.hero_matrix.title_traits": "🧠 九大个性维度与受孕体质", // [UI]
  "tab2.hero_matrix.th_hero_traits": "女主角 ＼ 个性维度", // [UI]
  "tab2.hero_matrix.th_hero_talents": "女主角 ＼ 先天素质", // [UI]
  "tab2.hero_matrix.hint_scale": "💡 刻度条由左至右对应各维度阶级，点击任一格直接切换、悬停检视各阶完整名称；点击栏标题可暂时依高低排序。", // [UI]
  "tab2.hero_matrix.btn_reset_sort": "↺ 还原原序", // [UI]
  "tab2.hero_matrix.sort_tip": "点击依此栏高低暂时排序（降序 ➔ 升序 ➔ 还原）", // [UI]
  "tab2.hero_matrix.btn_full_modal_tip": "开启单一女角完整展开设计窗口", // [UI]
  "tab2.hero_matrix.talent_changed_tip": "（与存档初始值不同）", // [UI]
  "tab2.man_modal.lbl_taste_preview": "偏好命中预览", // [UI]
  "tab2.man_modal.tip_taste_preview": "依目前偏好即时推估对应女角（★ 金框＝双命中 ｜ 实线＝性格喜好 ｜ 蓝虚线＝状况喜好 ｜ 淡化虚线＝易寂寞体质潜在命中）", // [UI]
  "tab2.man_modal.taste_potential_lonely": "潜在命中：易寂寞体质（目前寂寞 < 50）", // [UI]

  // ui_tab2_recruits
  "tab2.recruits.title": "🏢 职业介绍所待招募候选人 (目前共 {n} 人)", // [UI]
  "tab2.recruits.hint": "💡 鼠标悬停在字段名称或亮暗胶囊上，即可查看对应的游戏原生效果说明。",
  "tab2.recruits.btn_add": "➕ 新增默认招募候选人",
  "tab2.recruits.default_name": "新人候补",
  "tab2.recruits.btn_remove": "🗑️ 移除",
  "tab2.recruits.card_title": "候选人 #{idx}：{name}",
  "tab2.recruits.lbl_talents": "候选素质 (多选，悬停看说明)",
  "tab2.recruits.name_pool": "春人,诚,莲,苍,陆,悠真,海斗,飒太,阳翔,奏多,翔太,大辅,健太,拓海,凉介,健人,优斗,树,翼,隼人,律,瑛太,凑,朝阳,凪,朔,怜,司,葵,枫",
  "tab2.recruits.mode_tip": "选择新增或重骰候选人时采用的原型权重规则",
  "tab2.recruits.mode_random_arch": "🎲 随机原型（5 种平衡权重）", // [UI]
  "tab2.recruits.mode_chaos": "🌀 完全随机（混沌无限制）",
  "tab2.recruits.arch.naive": "🌱 纯爱专一型", // [UI]
  "tab2.recruits.arch.chara": "🥂 轻浮后宫型", // [UI]
  "tab2.recruits.arch.pushy": "🔥 肉体强势型", // [UI]
  "tab2.recruits.arch.femboy": "🎀 温柔男娘型", // [UI]
  "tab2.recruits.arch.grower": "📈 潜力成长股", // [UI]
  "tab2.recruits.btn_reroll": "🎲 重骰",
  "tab2.recruits.btn_reroll_tip": "保留目前名字，依上方所选模式重新随机数值与素质",
  "tab2.recruits.btn_reroll_name_tip": "保留目前所有数值与素质，仅随机更换一个新名字（洗牌不重复）",
  "tab2.recruits.tag_customized": "✏️ 自定义",
  "tab2.recruits.dup_badge": "⚠️ 撞名",
  "tab2.recruits.dup_tip": "名称重复：{who}",
  "tab2.recruits.dup_pc": "与主角撞名",
  "tab2.recruits.dup_man": "与房客「{name}」撞名",
  "tab2.recruits.dup_cand": "与候选人 #{idx} 撞名",
  "tab2.recruits.roster_name_ph": "输入组合名称...",
  "tab2.recruits.roster_default_name": "组合 #{idx} ({n}人)",
  "tab2.recruits.roster_save": "💾 保存目前组合",
  "tab2.recruits.roster_empty_save": "目前没有任何候选人可供保存！",
  "tab2.recruits.roster_overwrite_confirm": "已存在名为「{name}」的组合记录，要覆盖它吗？",
  "tab2.recruits.roster_select_empty": "（尚无已保存组合）",
  "tab2.recruits.roster_opt_fmt": "📦 {name} ({n}人)",
  "tab2.recruits.roster_load": "📂 覆盖加载",
  "tab2.recruits.roster_append": "➕ 追加",
  "tab2.recruits.roster_del": "🗑️ 删除",
  "tab2.recruits.roster_del_confirm": "确定要删除组合记录「{name}」吗？",
  "tab2.recruits.roster_dup_confirm": "侦测到 {n} 位角色撞名（{names}）。\n要自动帮撞名角色随机换名吗？\n（按「取消」将保留原名并标示警告）",
  "tab2.recruits.v14_disabled_banner": "⚠️ <strong>体验版 ver 0.5 / 0.51 说明</strong>：人里职业介绍所暂时关闭游玩中途招募（新开局固定 0～1 名房客）。此标签页保留供维护组合记录与日后正式版衔接使用。", // [UI]

  // ui_blueprint
  "bp.starter.hero_pure": "🕊️ 纯情专一型（高防御／难攻略）",
  "bp.starter.hero_active": "🔥 主动高欲开放型（易推倒／高互动）",
  "bp.starter.hero_needy": "🥺 粘人独占依赖型（易寂寞／高忌妒）",
  "bp.name_ph": "输入模板名称...",
  "bp.default_man_name": "男角模板 #{idx}",
  "bp.default_hero_name": "女角模板 #{idx}",
  "bp.btn_save": "💾 存为模板",
  "bp.overwrite_confirm": "已存在名为「{name}」的模板，要覆盖它吗？",
  "bp.select_empty": "（尚无已存模板）",
  "bp.btn_apply": "📥 套用模板",
  "bp.apply_name": "连名字一起套用",
  "bp.btn_del": "🗑️ 删除",
  "bp.del_confirm": "确定要删除模板「{name}」吗？",
  "bp.btn_export_all": "📤 导出备份",
  "bp.btn_export_all_tip": "将所有男角模板、女角模板与职业介绍所组合记录导出为 JSON 备份档",
  "bp.btn_import_all": "📥 导入备份",
  "bp.btn_import_all_tip": "从 JSON 备份档导入并合并模板与组合记录（同名项目将覆盖）",
  "bp.import_invalid": "文件格式不符！请选择由本工具导出的模板备份 JSON。",
  "bp.import_ok": "导入完成！共导入男角模板 {man} 组、女角模板 {hero} 组、职业介绍所组合 {roster} 组。",
  "bp.btn_open_modal": "📋 模板",
  "bp.hero_modal_title": "📋 【{name}】女角模板存取",
  "bp.hero_modal_hint": "💡 可将【{name}】目前个性与先天素质存为专属或通用模板，或套用已存／默认／存档模板（套用时会保留后天素质）。",
  "bp.man_modal_title": "📋 【{name}】房客模板与重骰", // [UI]
  "bp.man_modal_hint": "💡 可将【{name}】目前基础设定、四维、六轴与素质存为房客模板、套用既有模板，或依原型随机重骰并预览差异后再套用。", // [UI]
  "bp.recruit_modal_title": "📋 候选人【{name}】房客模板与重骰", // [UI]
  "bp.recruit_modal_hint": "💡 可将此候选人存为房客模板、套用已存模板，或依原型预览重骰（候选人无独立四维字段，套用时将自动转换）。", // [UI]
  "bp.scope_universal": "设为全女角通用",
  "bp.scope_universal_tip": "未勾选：仅此女角可见（专属模板）；勾选：所有女角皆可选用（通用模板）",
  "bp.group_custom": "📌 自定义模板",
  "bp.group_starters": "✨ 示范模板（只读）",
  "bp.group_hero_exclusive": "🎀 {name}专属模板",
  "bp.group_hero_universal": "🌐 全女角通用模板",
  "bp.group_hero_readonly": "🔒 {name} 默认与存档（只读）",
  "bp.group_save_orig": "💾 当前存档（只读）",
  "bp.opt_default_fmt": "🔒 [默认] {name}",
  "bp.opt_orig_fmt": "💾 [存档] {name}",
  "bp.readonly_del_tip": "内建示范、游戏默认与存档模板不可删除（可套用微调后另存为自定义模板）",
  "bp.preview.title": "🔍 模板内容预览与差异比较",
  "bp.preview.same": "✅ 与当前设定完全相同",
  "bp.preview.diff_count": "⚡ 共 {n} 项差异",
  "bp.preview.talents": "素质变更",
  "bp.preview.no_talents": "（无）",
  "bp.preview.empty": "尚无可预览的模板",
  "bp.btn_open_man_modal": "📋 模板 / 重骰", // [UI]
  "bp.reroll.title": "🎲 依原型重骰：", // [UI]
  "bp.reroll.btn_roll": "🎲 预览重骰", // [UI]
  "bp.reroll.chk_stats": "连同四维数值", // [UI]
  "bp.reroll.btn_apply": "✓ 应用重骰结果", // [UI]
  "bp.reroll.btn_cancel": "↺ 切回模板预览", // [UI]
  "bp.reroll.preview_badge": "🎲 随机预览", // [UI]
  "bp.reroll.btn_roll_name": "🎲 随机换名", // [UI]
  "bp.reroll.btn_roll_name_tip": "仅随机抽选一个不重名的新名字放入下方预览（不更动其他数值，确认后再套用）", // [UI]
  "bp.reroll.chk_name": "连同随机换名", // [UI]
  "bp.reroll.name_preview_title": "🎲 随机换名预览", // [UI]
  "bp.preview.revert_item_tip": "还原此项（不变更此项）", // [UI]
  "bp.preview.revert_talent_tip": "点击还原此素质变更（保持目前状态）", // [UI]
  "bp.preview.no_changes_tip": "目前预览与角色设定完全相同，无需套用", // [UI]
  "bp.reroll.chk_talents": "连同随机素质", // [UI]
  "bp.preview.sec_base": "📌 基础设定", // [UI]
  "bp.preview.sec_stats": "📊 四维数值", // [UI]
  "bp.preview.sec_axes": "🎭 喜好与行为六轴", // [UI]
  "bp.preview.sec_hero_traits": "🧠 个性维度与体质", // [UI]
  "bp.preview.sec_skipped_note": "（未勾选，维持现值）", // [UI]
  "bp.preview.unlock_all": "🔓 全部解锁 ({n})", // [UI]
  "bp.preview.lock_reroll_tip": "锁定目前预览值（下次重骰保留此项不动）", // [UI]
  "bp.preview.unlock_reroll_tip": "已锁定：下次重骰会保留此项，点击解锁", // [UI]
  "bp.preview.lock_tpl_tip": "锁定保留原值（套用模板时略过此项）", // [UI]
  "bp.preview.unlock_tpl_tip": "已锁定保留原值（点击取消锁定以套用模板值）", // [UI]
  "bp.preview.inactive_lock_tip": "未勾选此项目群组，套用时原即维持现值", // [UI]
  "bp.preview.lock_talent_tip": "锁定必留：下次重骰会强制保留此素质", // [UI]
  "bp.preview.unlock_talent_tip": "已锁定必留（点击解锁）", // [UI]
  "bp.preview.lock_talent_rem_tip": "恢复此素质并锁定必留（下次重骰不再移除）", // [UI]
  "bp.reroll.apply_tpl_disabled_tip": "目前为随机重骰预览模式，请使用下方「✓ 套用重骰结果」或先「↺ 切回模板预览」",

  // ui_tab3_history
  "tab3.need_save": "请先加载主存档 (save_*.json)。",
  "tab3.btn_expand": "▸ 展开",
  "tab3.btn_collapse": "▾ 收起",
  "tab3.btn_delete": "🗑️ 删除",
  "tab3.day_slot": "Day {day} (时段 {slot})",
  "tab3.sex.pick_hero": "🎀 选择要稽核／修改亲密明细的女主角",
  "tab3.sex.ledger_title": "📊 【{name}】与各对象亲密总账与单向清理",
  "tab3.sex.btn_wipe_all": "🧹 重置此女角全部对象经历（纯洁还原）",
  "tab3.sex.confirm_wipe_all": "确定要完全清空【{name}】与所有男性的亲密、接吻与内射记录吗？",
  "tab3.sex.th_actor": "对象",
  "tab3.sex.th_kissed": "已接吻",
  "tab3.sex.th_sex": "亲密次数",
  "tab3.sex.th_consensual": "合意次数",
  "tab3.sex.th_creampie": "内射次数",
  "tab3.sex.th_cheat": "出轨计数",
  "tab3.sex.th_max_sat": "最高满足度",
  "tab3.sex.th_clean": "定向清理选项",
  "tab3.sex.btn_wipe_both": "双向全清",
  "tab3.sex.btn_wipe_aware": "仅清女方记忆",
  "tab3.sex.detail_title": "🔞 单场亲密快照明细检视与修改",
  "tab3.sex.mode_all": "📖 客观事实账本 (sexlog.all)",
  "tab3.sex.mode_aware": "🧠 女方主观记忆账本 (sexlog.aware)",
  "tab3.sex.detail_empty": "此账本 ({mode}) 目前没有任何单场明细记录。",
  "tab3.sex.actor_sub": "对象：{actor}（近期保留 {n} 场记录）",
  "tab3.sex.rec_meta": "📍 <strong>{room}</strong> ｜ 关系: <code>{rel}</code> ｜ 主动方: <code>{inv}</code>",
  "tab3.sex.inv_her": "女方主动",
  "tab3.sex.inv_him": "男方主动",
  "tab3.sex.btn_del_rec": "🗑️ 删除此笔快照",
  "tab3.sex.flag_cheat": "出轨",
  "tab3.sex.flag_condom": "实际戴套",
  "tab3.sex.flag_bel_condom": "女方以为戴套",
  "tab3.sex.flag_drunk": "喝醉",
  "tab3.sex.flag_forced": "强迫", // [ORIG]
  "tab3.sex.flag_coerced": "胁迫",
  "tab3.sex.flag_sleeping": "趁睡",
  "tab3.sex.flag_hypno": "催眠",
  "tab3.sex.flag_paid": "金钱交易",
  "tab3.sex.num_inside": "内射数",
  "tab3.sex.num_holed": "破洞套",
  "tab3.sex.num_orgasms": "高潮数",
  "tab3.sex.num_faints": "昏厥数",
  "tab3.sex.num_pct": "快感%",
  "tab3.sex.num_sat": "满足度",
  "tab3.intel.title": "🕵️ 角色掌握的目击把柄与秘密 (多重条件筛选 + 排序)",
  "tab3.intel.all_holder": "全部持有者",
  "tab3.intel.all_actor": "全部行为者 (A)",
  "tab3.intel.all_about": "全部对象 (B)",
  "tab3.intel.all_kind": "全部事件类型 (C)",
  "tab3.intel.all_source": "全部情报来源 (D)",
  "tab3.intel.lbl_holder": "持有者",
  "tab3.intel.lbl_actor": "行为者 (A)",
  "tab3.intel.lbl_about": "涉事对象 (B)",
  "tab3.intel.lbl_kind": "事件类型 (C)",
  "tab3.intel.lbl_source": "情报来源 (D)",
  "tab3.intel.lbl_sort": "排序方式",
  "tab3.intel.sort_desc": "天数：新 → 旧",
  "tab3.intel.sort_asc": "天数：旧 → 新",
  "tab3.intel.sort_holder": "依持有者分类",
  "tab3.intel.row_html": "<span class=\"badge-day\">Day {day}</span> <strong>[{holder}]</strong> 得知：<strong>{actor}</strong> → <strong>{about}</strong> <code>[{kind}]</code>（来源：{src}）",
  "tab3.intel.empty": "无符合条件的情报记录。",
  "tab3.rumor.title": "🗣️ 人里流言数据库 (flags.town_rumors)",
  "tab3.rumor.row_html": "<span class=\"badge-day\">Day {day}</span> 流言：<strong>{actor}</strong> 与 <strong>{about}</strong> <code>[{kind}]</code>（扩散度：{power}）",
  "tab3.rumor.empty": "目前无人里流言记录。",
  "tab3.drug.title": "💊 用药与熏香使用历史 (pc.drug_log — 共 {n} 笔)",
  "tab3.drug.btn_clear": "🗑️ 清空全部用药历史",
  "tab3.drug.confirm_clear": "确定要清空全部 {n} 笔用药与熏香记录吗？",
  "tab3.drug.empty": "目前没有用药或熏香使用记录。",
  "tab3.drug.unknown": "未知药物",
  "tab3.drug.via_incense": "熏香",
  "tab3.drug.via_direct": "直接投药",
  "tab3.drug.row_html": "<span class=\"badge-day\">{daySlot}</span> 对象：<strong>{actor}</strong> ｜ 药物：<code>{drug}</code> ｜ 途径：{via}",
  "tab3.tl.title": "📜 宅邸重大关系演变年表",
  "tab3.tl.all_char": "全部相关角色",
  "tab3.tl.ev_end": "🏆 达成路线/结局分支：<code>{key}</code>",
  "tab3.tl.ev_kiss": "💋 <strong>{name}</strong> 的初吻对象：{actor}",
  "tab3.tl.ev_sex": "❤️ <strong>{name}</strong> 的初体验对象：{actor}",
  "tab3.tl.ev_child": "👶 <strong>{name}</strong> 产下子嗣（生父：{actor}）",
  "tab3.tl.lbl_char": "相关角色",
  "tab3.tl.lbl_type": "事件类别",
  "tab3.tl.lbl_sort": "排序",
  "tab3.tl.type_all": "全部",
  "tab3.tl.type_end": "🏆 结局",
  "tab3.tl.type_kiss": "💋 初吻",
  "tab3.tl.type_sex": "❤️ 初体验",
  "tab3.tl.type_child": "👶 产子",
  "tab3.tl.sort_asc": "旧 → 新",
  "tab3.tl.sort_desc": "新 → 旧",
  "tab3.tl.empty": "无符合条件的事件记录。",
  "tab3.dlg.title": "📖 已触发对话与事件文本图鉴 (共收录 {n} 句)",
  "tab3.dlg.btn_add_rule": "➕ 新增关键字逻辑条件",
  "tab3.dlg.btn_clear": "🗑️ 清空台词图鉴",
  "tab3.dlg.clear_tip": "清空 flags.text_days，可缩小存档体积或重置已读台词",
  "tab3.dlg.confirm_clear": "确定要清空全部 {n} 句已触发台词记录 (flags.text_days) 吗？",
  "tab3.dlg.logic_and": "AND (必须包含)",
  "tab3.dlg.logic_or": "OR (任一符合)",
  "tab3.dlg.logic_not": "NOT (排除包含)",
  "tab3.dlg.kw_placeholder": "输入关键字 #{idx}（如：キス、危ない日、{man}）...",
  "tab3.sex.th_unaware": "无意识",
  "tab3.sex.th_unaware_tip": "本人不记得的亲密次数（unaware_sex_count；使用忘却药后仍会保留）",
  "tab3.sex.first_kiss_lbl": "💋 初吻",
  "tab3.sex.first_sex_lbl": "❤️ 初体验",
  "tab3.drug.via_meal": "用餐", // [UI]
  "tab3.drug.via_feed": "喂食", // [UI]
  "tab3.sex.del_rec_tip": "仅删除此笔近期快照，不会连动修改累计亲密总次数",
  "tab3.dlg.empty": "目前搜寻条件下没有符合的已触发台词。",
  "tab3.dlg.truncated": "仅显示最新 {shown} / 共 {total} 笔符合台词，请增加关键字缩小范围。",
  "tab3.drug.via_tea": "茶饮", // [UI]

  // ui_tab3_diff
  "diff.title": "🔍 双存档差异对比器（Save Diff）",
  "diff.hint": "💡 默认自动带入目前编辑中的存档至槽位 B，只需将另一份旧存档拖拽至槽位 A 即可立即对比；亦支持一次拖拽两份外部存档（默认只读，除非手动解锁回写）。",
  "diff.btn_unlock_edit": "🔓 启用差异回写（实验）",
  "diff.btn_lock_edit": "🔒 锁定回只读",
  "diff.unlock_tip": "开启后可将目前编辑中存档的单项差异一键回溯（仍受顶部「全部恢复」保护）",
  "diff.unlock_need_cur": "其中一槽必须为目前编辑中的主存档才能启用差异回写",
  "diff.slot_a_title": "🅰️ 基准旧档 (Before)",
  "diff.slot_b_title": "🅱️ 对照新档 (After)",
  "diff.btn_pick_file": "📂 选档",
  "diff.btn_use_cur": "📌 带入主档",
  "diff.btn_swap": "⇄ 对调",
  "diff.slot_empty": "拖拽 save_*.json 至此槽位，或点右上选档",
  "diff.warn_order": "⚠️ 侦测到旧档 A（Day {dayA}）天数大于新档 B（Day {dayB}），建议对调顺序。",
  "diff.edit_banner": "⚠️ <strong>差异回写已解锁</strong>：点击「↶」将直接把槽位 {cur}（目前主存档）的该字段改为槽位 {other} 的数值；标记 ⚠️ 的联动区块（怀孕／性交记录／住处）建议改由编辑页或情境剧本操作。",
  "diff.need_two_files": "📂 请将 1～2 份 save_*.json 拖拽至此处或上方槽位，载齐「基准旧档 A」与「对照新档 B」即可开始对比",
  "diff.err_too_many_files": "差异对比一次仅支持拖拽 1～2 份存档。\n若需一次加载多份存档观察跨日走势，请前往「🏆 战况排行与趋势」底部的折线图。",
  "diff.sum_title": "📰 玩家动态变化摘要（共 {n} 项）",
  "diff.sum_shown_of": "📰 玩家动态变化摘要（显示 {shown} / 共 {total} 项）",
  "diff.char_all": "全部角色",
  "diff.search_ph": "搜索角色、项目或数值...",
  "diff.btn_copy_sum": "📋 复制摘要",
  "diff.btn_copied": "✅ 已复制",
  "diff.cat_all_btn": "全选",
  "diff.noise_small": "忽略微幅变动 (|Δ|<5)",
  "diff.noise_daily": "隐藏日常资源 (金钱/道具/性欲/心情)",
  "diff.noise_major_only": "仅看重大事件",
  "diff.sum_empty": "两份存档在主要玩法数据上没有明显变化。",
  "diff.filter_empty": "目前筛选条件下没有符合的差异项目。",
  "diff.sec_general": "🕒 时间、主角能力与资产",
  "diff.sec_relations": "💞 关系、好感与竞争敌对",
  "diff.sec_body": "🎀 亲密战绩、生理部位、怀孕与素质",
  "diff.sec_behind": "🕵️ 幕后暗流（把柄、流言、痕迹、搬迁与债务）",
  "diff.btn_revert_a": "↶ 还原为 A",
  "diff.btn_apply_b": "↶ 套用 B 值",
  "diff.risk_linked_tip": "高联动区块：单独改写此字段可能造成游戏状态不同步，建议由对应分页或情境剧本调整",
  "diff.confirm_risky_write": "此字段属于高联动数据（如怀孕、性经历、住处或素质），单独改写可能导致状态不同步，确定仍要直接回写吗？",
  "diff.sum.time_shift": "时间推进",
  "diff.sum.item": "道具变动",
  "diff.sum.upgrade_add": "新增屋敷装修",
  "diff.sum.upgrade_rem": "移除屋敷装修",
  "diff.sum.tiff": "日常小争执 (tiff_day)",
  "diff.sum.hostility": "敌对值",
  "diff.sum.intimacy_delta": "亲密经历增减",
  "diff.sum.danger_add": "新增危险期记录",
  "diff.sum.talent_add": "获得素质",
  "diff.sum.talent_rem": "失去素质",
  "diff.sum.man_joined": "新房客加入",
  "diff.sum.intel_add": "新增掌握情报",
  "diff.sum.rumor_add": "新增人里流言",
  "diff.copy_header": "存档差异摘要：{fileA} ➔ {fileB}",
  "diff.copy_time_fmt": "时间：{timeA} ➔ {timeB}｜显示 {n} 项变化",
  "diff.sum.danger_rem": "移除危险期记录",
  "diff.sum.man_removed": "房客移除",
  "diff.sum.intel_rem": "移除掌握情报",
  "diff.sum.rumor_rem": "移除人里流言",
  "diff.err_cross_run_missing": "⚠️ 目前主存档中不存在对象「{target}」，为避免跨周目结构污染已拒绝回写。",
  "diff.sum.spy_shots_chg": "偷拍暂存记录",
  "diff.sum.event_today_chg": "当日特殊日期事件",
  "diff.sum.event_next_chg": "已排程特殊日期事件",

  // ui_tab4_map_rules
  "tab4.rules.card_save_info": "🕒 存档信息、版本号与随机种子码",
  "tab4.rules.save_info_hint": "⚠️ 警告：version 必须与游戏主程序版本相符（ver 0.5 / 0.51 为 52），请勿随意修改。",
  "tab4.rules.saved_at": "存档时间",
  "tab4.rules.version": "⚠️ 存档版本号",
  "tab4.rules.version_tip": "警告：ver 0.5 / 0.51 为 52",
  "tab4.rules.day": "当前天数",
  "tab4.rules.slot": "当前时段",
  "tab4.rules.tick": "时段动作步数",
  "tab4.rules.tick_tip": "同一时段内执行动作的次数，步数越多越容易推进其他 NPC 的互动与关系",
  "tab4.rules.rng_seed": "随机种子码",
  "tab4.rules.rng_seed_tip": "会随进度变动，仅供参考",
  "tab4.rules.rng_state": "随机状态",
  "tab4.rules.rng_state_tip": "随机种子状态值",
  "tab4.rules.card_rules": "⚖️ 游戏规则设定",
  "tab4.rules.v52_removed_hint": "💡 体验版 ver 0.5 / 0.51（Save v52）已将旧版无消耗行动／体力与必定成功／失败移至「🏅 称号与心得 ➔ 🎲 番外」（kokoroe_levels），规则区目前仅保留难度与记忆宝珠有效天数。", // [UI]
  "tab4.rules.orb_days": "宝珠留存天数",
  "tab4.rules.difficulty": "游戏难度",
  "tab4.rules.card_debt": "💰 住户生活费债务与拖欠",
  "tab4.rules.debt_row_lbl": "{name} (总欠 / 今日)",
  "tab4.rules.debt_row_tip": "左：累积总借款 (owed) ／ 右：今日拖欠",
  "tab4.rules.owed_tip": "累积总借款",
  "tab4.rules.unpaid_tip": "今日拖欠",
  "tab4.rules.card_cleanup": "🧪 现场残留标志与流水账清理",
  "tab4.rules.btn_clear": "清空",
  "tab4.rules.count_places": "{n} 处",
  "tab4.rules.count_items": "{n} 条",
  "tab4.rules.incense": "房间残留熏香",
  "tab4.rules.incense_tip": "清除房间内的安眠香／春药香残留状态",
  "tab4.rules.used_condoms": "现场用过避孕套",
  "tab4.rules.used_condoms_tip": "清除留在房间内的避孕套证据",
  "tab4.rules.log": "主画面消息历史",
  "tab4.rules.log_tip": "清空主画面滚动消息记录",
  "tab4.rules.men_log": "NPC 行动流水账",
  "tab4.rules.men_log_tip": "清空房客行动流水账",
  "tab4.map.no_chars_zone": "无人在此区域",
  "tab4.map.btn_to_world": "🗺️ 切换至幻想乡大地图",
  "tab4.map.page_title": "🗺️ 幻想乡全图与住房视觉化调度",
  "tab4.map.cols_btn": "{n} 栏",
  "tab4.map.btn_residents": "🛎️ 住户入住 / 退房管理",
  "tab4.map.modal_residents_title": "🛎️ 宅邸与长屋住户入住 / 退房管理",
  "tab4.map.legend_html": "💡 <strong>即时状态图例</strong>：<code>💕</code>做爱中 ｜ <code>☕</code>约会中 ｜ <code>💤</code>熟睡/镇静 ｜ <code>🛁</code>入浴 ｜ <code>💓</code>自慰 ｜ <code>🌌</code>夜间散步中 ｜ <code>👙</code>裸体 ｜ <code>🍺1~3</code>醉酒阶段 ｜ <code>🔮</code>现场宝珠 ｜ <code>📷</code>偷拍相机 ｜ <code>🔒</code>已上锁（点击上方大地图区域可快速滚动定位至该区卡片）。",
  "tab4.map.modal_map_title": "🗺️ 幻想乡全图＆宅邸・长屋平面图（即时位置与永久睡房调度）",
  "tab4.map.modal_hint_zone": "💡 目前检视单一区域细部平面图，可点击右下角切换至幻想乡大地图选择其他区域。",
  "tab4.map.modal_hint_world": "💡 点击大地图任一区域，即可切换检视该区域的细部平面图。",
  "tab4.map.sleep_btn_tip": "设定此房间的永久住户或办理退房",
  "tab4.map.modal_room_title": "🏠 【{title}】住户与睡房设定",
  "tab4.map.residents_bar": "住户：{names}",
  "tab4.map.move_placeholder": "🚶 移动...",
  "tab4.map.grp_pc": "👤 主角",
  "tab4.map.grp_hero": "🎀 女主角",
  "tab4.map.grp_man": "🧑 房客",
  "tab4.map.room_modal_hint": "在此设定【{title} ({id})】的永久住户，或将已入住的角色办理「退房搬出」。", // [UI]
  "tab4.map.hero_res_since": "<strong>{name}</strong>（入住自 Day {day}）",
  "tab4.map.btn_checkout": "🚪 退房搬出",
  "tab4.map.man_res_lbl": "<strong>{name}</strong>（房客）",
  "tab4.map.btn_unset_room": "🚪 解除睡房",
  "tab4.map.lodge_suffix": "{name}(同居)",
  "tab4.map.hero_lodge_lbl": "<strong>{name}</strong>（与【{man}】同居）",
  "tab4.map.btn_unlodge": "💔 解除同居",
  "tab4.map.room_empty": "目前没有任何角色将此房间设为永久睡房。", // [UI]
  "tab4.map.btn_assign": "➕ 指派入住此房",
  "tab4.map.th_char": "角色",
  "tab4.map.th_own_room": "目前永久住处",
  "tab4.map.mgr_stat_house": "🏠 宅邸已用 {used}/{total}（空 {free}）", // [UI]
  "tab4.map.mgr_stat_nagaya": "🛖 长屋已用 {used}/{total}（空 {free}）", // [UI]
  "tab4.map.mgr_stat_cohab": "💞 同居中：{n} 人", // [UI]
  "tab4.map.mgr_summary_tip": "下拉菜单括号内为该房现有住户；女角互选同房即为女角同居。", // [UI]
  "tab4.map.mgr_sec_hero": "🎀 女主角住处与同居（{n} 人）", // [UI]
  "tab4.map.mgr_sec_man": "🧑 现存房客睡房（{n} 人）", // [UI]
  "tab4.map.th_status": "目前状态", // [UI]
  "tab4.map.th_action": "操作", // [UI]
  "tab4.map.th_lodgers": "同居女角", // [UI]
  "tab4.map.status_pc_cohab": "💕 与主角同居", // [UI]
  "tab4.map.status_hero_cohab": "👭 与【{names}】同居", // [UI]
  "tab4.map.status_resident": "🏠 入住中", // [UI]
  "tab4.map.status_man_lodge": "🧑 与【{man}】同居", // [UI]
  "tab4.map.status_outside": "— 住自宅", // [UI]
  "tab4.map.btn_unlock_all": "🔓 一键全解锁 ({n})", // [UI]
  "tab4.map.btn_unlock_all_tip": "解除目前所有已上锁的房间", // [UI]
  "tab4.map.lock_btn_locked_tip": "已上锁；点击解除上锁", // [UI]
  "tab4.map.lock_btn_unlocked_tip": "未上锁（可上锁房间）；点击设为上锁", // [UI]
  "tab4.map.home_owner_stay": "🎀 {name}（自宅）", // [UI]
  "tab4.map.home_owner_moved": "🎀 {name}（已迁出）", // [UI]
  "tab4.map.status_home_room": "自宅（{room}）", // [UI]
  "tab4.map.btn_move_nagaya": "🛖 搬至长屋",
  "tab4.map.btn_move_nagaya_tip": "将房客迁至长屋空房（写入 left_manor 与当日 since_day；同房女角保留原宅邸房间）",
  "tab4.map.btn_invite_mansion": "🏠 邀回宅邸",
  "tab4.map.btn_invite_mansion_tip": "邀请长屋房客回宅邸客房（保留 left_manor 与 since_day，满 5 房自动同步称号）",
  "tab4.map.confirm_unset_unlodge": "房客【{man}】目前有同居女角（{names}）。解除睡房将一并解除她们的同居状态，确定要继续吗？",
  "tab4.map.status_man_cohab": "🧑 与【{names}】同房",
  "tab4.rules.special_events": "特殊日期事件",
  "tab4.rules.btn_view_events": "📅 检视事件",
  "tab4.rules.event_today_tag": "{icon} 今日：{name}",
  "tab4.rules.event_next_tag": "{icon} Day {day}：{name}",
  "tab4.rules.event_none": "无事件",

  // ui_tab5_collection
  "tab5.orb.unknown_man": "未知男角",
  "tab5.orb.modal_title": "🔮 编辑记忆宝珠 — Day {day} ｜ {hero} × {man}",
  "tab5.orb.ext_progress": "📦 跨周目已带回宝珠库 ({file}｜共 {n}/10 颗)",
  "tab5.orb.ext_single": "💎 独立长期保存宝珠 ({file})",
  "tab5.orb.ext_default": "💎 外部宝珠编辑器（读取 / 修改 orbs/*.json 长期保存 或 progress.json 已带回宝珠库）",
  "tab5.orb.err_ext_fmt": "文件格式不符！请选择 orbs/ 文件夹内的 1_orb*.json，或游戏存档文件夹内的 progress.json。",
  "tab5.orb.err_json": "JSON 解析失败：{err}",
  "tab5.orb.btn_load_ext": "📂 加载 orbs/*.json 或 progress.json",
  "tab5.orb.btn_export_prog": "💾 导出 progress.json",
  "tab5.orb.btn_export_single_ext": "💾 导出此独立宝珠",
  "tab5.orb.btn_close_ext": "✕ 关闭外部文件",
  "tab5.orb.ext_hint": "💡 <strong>三层宝珠保存说明</strong>：地图现场漂浮宝珠存在 <code>save_*.json</code>（显示于下方）；捡取带回后存在 <code>progress.json</code>（上限 10 颗）；按下长期保存后存在 <code>orbs/1_orb*.json</code>（上限 50 颗）。可直接加载或拖拽至窗口编辑！",
  "tab5.orb.result_banner": "💬 结算评语：{text}",
  "tab5.orb.prog_empty": "此 progress.json 目前没有已带回的宝珠。",
  "tab5.orb.confirm_del_prog": "确定要从 progress.json 移除这颗宝珠吗？",
  "tab5.orb.map_title": "🔮 当前存档・地图现场漂浮宝珠 (共 {n} 颗)",
  "tab5.orb.alert_import_ok": "成功导入 {n} 颗记忆宝珠到地图现场！",
  "tab5.orb.alert_import_fail": "文件格式不符，找不到有效的宝珠结构。",
  "tab5.orb.err_import_json": "解析宝珠 JSON 失败：{err}",
  "tab5.orb.btn_import": "📥 导入宝珠至地图",
  "tab5.orb.btn_clear_map": "🗑️ 清空地图宝珠",
  "tab5.orb.confirm_clear_map": "确定要删除地图上全部 {n} 颗记忆宝珠吗？",
  "tab5.orb.map_empty": "目前地图上没有尚未捡取的记忆宝珠。",
  "tab5.orb.you_default": "你",
  "tab5.orb.unknown_place": "未知地点",
  "tab5.orb.summary_meta": "📍 {place} ｜ 高潮 {orgasms} 次 ｜ 昏厥 {faints} 次 ｜ 累计快感 {pleasure} ｜ 共 {steps} 步",
  "tab5.orb.tag_noncon": "｜ <span style=\"color:#f38ba8;\">[特殊/非合意]</span>",
  "tab5.orb.tag_watched": "｜ <span style=\"color:#fab387;\">[被偷窥]</span>",
  "tab5.orb.btn_edit": "✏️ 编辑项目与台词", // [UI]
  "tab5.orb.btn_export_one": "📤 导出独立宝珠",
  "tab5.orb.lbl_day": "记录天数",
  "tab5.orb.lbl_place": "显示地点",
  "tab5.orb.lbl_orgasms": "高潮次数",
  "tab5.orb.lbl_faints": "昏厥次数",
  "tab5.orb.lbl_pleasure": "累计最高快感",
  "tab5.orb.lbl_surpass": "超越最佳备注",
  "tab5.orb.lbl_noncon": "特殊/非合意标记",
  "tab5.orb.lbl_watched": "被偷窥标记",
  "tab5.orb.lbl_hero_name": "女角列表称呼",
  "tab5.orb.lbl_pc_title_name": "列表标题称呼 (默认「你」)",
  "tab5.orb.lbl_man_name": "男方列表称呼",
  "tab5.orb.lbl_result_edit": "💬 结算评语与高潮/满足度：",
  "tab5.orb.lbl_replace_name": "🔄 对话框角色名一键批量替换：",
  "tab5.orb.ph_old_name": "原对话名",
  "tab5.orb.ph_new_name": "输入新名称...",
  "tab5.orb.btn_replace": "✨ 替换全步骤台词",
  "tab5.orb.alert_replace_empty": "请输入「原对话名」与「新名称」！",
  "tab5.orb.alert_replace_ok": "已完成替换！共更新了 {n} 句对话台词中的「{oldVal}」➔「{newVal}」。",
  "tab5.orb.step_cues": " ｜ 触发事件: {cues}",
  "tab5.orb.step_meter": "快感:{val}%",
  "tab5.cam.title": "📹 已架设偷拍相机 (pc.spy_cameras — 共 {n} 处)",
  "tab5.cam.bag_count": "背包库存：{n} 台",
  "tab5.cam.hint": "💡 架设中的偷拍相机会自动将拍到的画面存入下方照片库（标记为 <code>via: camera</code>）。可于此处直接加装，或将相机拆回背包。",
  "tab5.cam.empty": "目前没有任何房间架设偷拍相机。",
  "tab5.cam.btn_pickup": "🎒 拆回背包 (+1)",
  "tab5.cam.btn_remove": "🗑️ 仅移除",
  "tab5.cam.btn_clear_pickup": "🎒 全部拆回背包",
  "tab5.cam.confirm_clear_pickup": "确定要将全部 {n} 台已架设的偷拍相机拆除并放回主角背包吗？",
  "tab5.cam.add_ph": "选择要架设偷拍相机的房间...",
  "tab5.cam.btn_install": "➕ 直接架设",
  "tab5.cam.all_installed": "所有房间皆已架设",
  "tab5.photo.hint": "💡 手持相机拍照与架设式偷拍相机拍到的照片（<code>via: camera</code>）皆集中保存于此；照片可用于商店贩卖或作为威胁把柄，取消勾选「已消耗 (spent)」可恢复未卖出／未使用状态。",
  "tab5.photo.empty": "目前没有任何拍摄的照片。",
  "tab5.photo.filter_empty": "此来源分类目前没有照片。",
  "tab5.photo.filter_all": "全部 ({n})",
  "tab5.photo.filter_manual": "📷 手拍 ({n})",
  "tab5.photo.filter_cam": "📹 偷拍 ({n})",
  "tab5.photo.th_time": "拍摄时间",
  "tab5.photo.th_source": "来源",
  "tab5.photo.th_about": "对象",
  "tab5.photo.th_kind": "种类",
  "tab5.photo.th_look": "服装 / 表情",
  "tab5.photo.th_room": "地点", // [ORIG]
  "tab5.photo.th_preg": "孕肚",
  "tab5.photo.th_spent": "已消耗",
  "tab5.photo.th_act": "操作",
  "tab5.photo.src_manual": "📷 手拍",
  "tab5.photo.src_cam": "📹 偷拍",
  "tab5.photo.tag_secret": "秘密",
  "tab5.photo.kind.hame": "亲密自拍", // [TEMP]
  "tab5.photo.kind.bath": "入浴", // [TEMP]
  "tab5.photo.kind.solo": "自慰", // [TEMP]
  "tab5.photo.kind.sleep_sex": "趁睡亲密", // [TEMP]
  "tab5.photo.kind.drunk_sex": "趁醉亲密", // [TEMP]
  "tab5.photo.kind.sex": "偷拍亲密", // [TEMP]
  "tab5.photo.preg_yes": "🤰 是",
  "tab5.cam.install_tip": "直接于选定房间架设偷拍相机，不会消耗主角背包内的相机库存",
  "tab5.photo.title_unified": "📷 照片与偷拍整合相册（相册 {p} ＋ 偷拍暂存 {s}）",
  "tab5.photo.filter_spy_shots": "🕵️ 偷拍暂存 ({n})",
  "tab5.photo.btn_add": "➕ 新增照片",
  "tab5.photo.opt_all": "全部",
  "tab5.photo.lbl_hero": "女角",
  "tab5.photo.lbl_kind": "种类",
  "tab5.photo.lbl_spent": "消耗",
  "tab5.photo.spent_unspent": "未消耗",
  "tab5.photo.spent_done": "已消耗",
  "tab5.photo.btn_sel_filtered": "☑ 全选目前筛选 ({n})",
  "tab5.photo.btn_unsel_filtered": "☐ 取消全选",
  "tab5.photo.btn_del_selected": "🗑️ 删除已勾选 ({n})",
  "tab5.photo.confirm_del_selected": "确定要删除已勾选的 {total} 张照片吗？（一般相册：{p} 张、偷拍暂存：{s} 张）",
  "tab5.photo.src_spy_shots": "🕵️ 偷拍暂存",
  "tab5.photo.btn_edit": "✏️ 编辑",
  "tab5.photo.modal_add_title": "➕ 新增相册照片",
  "tab5.photo.modal_edit_title": "✏️ 编辑相册照片",
  "tab5.photo.field_store": "存储位置",
  "tab5.photo.store_photos": "一般相册 (pc.photos)",
  "tab5.photo.store_spy_shots": "偷拍暂存 (pc.spy_shots)",
  "tab5.photo.field_with": "同框对象",
  "tab5.photo.field_costume": "服装",
  "tab5.photo.field_face": "表情",
  "tab5.photo.spy_no_secret_note": "偷拍暂存不含 secret 键",
  "tab5.photo.cg_keep_note": "💡 保存时将完整保留原 cg 子对象字段与所有未知键名。",
  "tab5.photo.btn_save": "💾 保存照片",

  // ui_modals
  "modal.assets.title": "🎒 随身道具礼物库 & 🏠 屋敷装修升级",
  "modal.assets.note": "💡 <strong>提示</strong>：部分道具只须 <strong>1</strong> 个即可永久使用（如相机、万能钥匙）；鼠标悬停在礼物名称上可查看喜爱该礼物的女主角。",
  "modal.assets.cat_drug": "💊 药",
  "modal.assets.cat_tool": "🔧 道具",
  "modal.assets.cat_gift": "🎁 礼物（悬停名称可查看喜爱对象）",
  "modal.assets.fav_tip": "🎀 喜爱对象：{names}｜存档键名：pc.items.{id}",
  "modal.assets.estate_title": "🏠 屋敷装修升级 (estate.upgrades)",
  "modal.assets.btn_all": "✨ 一键全开",
  "modal.assets.btn_clear": "清空",
  "modal.assets.estate_hint": "🏅 <strong>称号与技能点提示</strong>：「金色荷取像」、「庭院的大池塘和锦鲤」、「宅邸的招牌」原需<strong>信用 A (80) 以上</strong>才可购买，购得后可解锁称号并获得技能点数。",
  "modal.assets.rank_a_tag": "{label} ★信用A称号",
  "modal.cycle.modal_title": "🩸 危险日调整与周期校准", // [UI]
  "modal.cycle.card_title": "🩸 危险日调整与周期校准", // [UI]
  "modal.cycle.in_game_prefix": "游戏内：",
  "modal.cycle.opt_0": "0天 (今天危险日)",
  "modal.cycle.opt_0_fire": "🔥 0天 (危险日)",
  "modal.cycle.opt_rem": "剩 {n} 天危险日",
  "modal.cycle.btn_lock": "🧭 应用校准", // [UI]
  "modal.cycle.btn_clear": "恢复自动", // [UI]
  "modal.cycle.phase_badge": "相位: {val}",
  "modal.cycle.phase_tip_ok": "只读显示：请通过左侧下拉菜单调整距离危险日剩余天数", // [UI]
  "modal.dates.title": "📅 【{name}】约会计划管理",
  "modal.dates.btn_add": "➕ 新增约会计划",
  "modal.dates.empty": "目前没有任何已排定的约会计划。",
  "modal.dates.th_day": "约会日期",
  "modal.dates.th_slot": "时段",
  "modal.dates.th_with": "约会对象",
  "modal.dates.th_met": "已赴约",
  "modal.dates.th_act": "操作",
  "modal.dates.btn_cancel": "🗑️ 取消",
  "modal.intel.title": "🕵️ 【{name}】掌握情报 (knowledge)",
  "modal.intel.summary": "💡 目前共掌握 <strong>{n}</strong> 笔情报（包含目击、听闻与转告事件），可个别消除或一键清空。",
  "modal.intel.btn_clear": "🗑️ 清空全部",
  "modal.intel.confirm_clear": "确定要清空【{name}】掌握的全部 {n} 笔情报吗？",
  "modal.intel.empty": "目前没有掌握任何情报记录。",
  "modal.intel.th_day": "日期",
  "modal.intel.th_actor": "行为者",
  "modal.intel.th_about": "对象",
  "modal.intel.th_kind": "事件类型",
  "modal.intel.th_source": "来源",
  "modal.intel.th_room": "地点", // [ORIG]
  "modal.intel.th_act": "操作",
  "modal.ev.opt_empty": "无 / 空",
  "modal.ev.opt_unknown": "❓ 不明",
  "modal.ev.alert_pick_actor": "请先在「以为的父亲 (believes)」选择一位具体角色！",
  "modal.ev.alert_synced": "已为【{hero}】补齐对【{actor}】的危险期无套内射证据链！",
  "modal.ev.dlog_header": "📋 危险期性行为判定记录 (self.danger_log — 共 {n} 笔)：",
  "modal.ev.dlog_empty": "(目前无记录)",
  "modal.ev.dlog_chip": "Day {day} ｜ {actor} ｜ 方式: <code>{way}</code> ｜ 自觉: {aware} ",
  "modal.ev.dlog_del_tip": "删除此笔危险期记录",
  "modal.adv.banner_html": "🧪 <strong>实验性与待验证项目</strong>：{text}", // [UI]
  "modal.adv.banner_default": "以下部分项目机制尚待实测确认，修改前建议保留原始存档备份。", // [UI]
  "modal.adv.title": "🧪 【{name}】进阶与待验证项目", // [UI]
  "modal.adv.pc_banner": "包含主角体型、称号、过往经验计数与特殊装置状态。",
  "modal.adv.pc_card_extra": "👤 主角额外状态",
  "modal.adv.pc_card_noncon": "🌀 催眠与特殊装置 (pack.noncon)",
  "modal.adv.hero_banner": "包含已知喜爱礼物、服装／醉倒标志、催眠深度，以及与各对象的进阶天数与记忆计数。",
  "modal.adv.hero_card_self": "🎀 【{name}】自身进阶状态",
  "modal.adv.hero_card_sides": "💞 对象关系进阶计数",
  "modal.adv.hero_sides_empty": "无对象关系数据。",
  "modal.adv.hero_card_counts": "📊 后天素质计数与痕迹排程",
  "modal.adv.btn_clear_mark": "🧹 清除痕迹",
  "modal.adv.btn_cancel_report": "✕ 取消排程",
  "modal.adv.man_banner": "包含男角指令剩余天数（收手／盯上）、麻痹／催眠标志与行动计数。",
  "modal.adv.man_card_cmd": "🎯 指令与行动计数",
  "modal.adv.man_card_status": "💊 异常与药效状态",
  "modal.adv.btn_sync_believes": "🔗 同步",
  "modal.adv.sync_believes_tip": "直接修改「以为的父亲」过天可能被游戏重算回不明；点击同步将自动补齐危险期与记忆记录",
  "modal.titles.title": "🏅 主角称号与心得（技能树）管理", // [UI]
  "modal.titles.equipped_lbl": "当前配戴称号：", // [UI]
  "modal.titles.pts_total": "总点数 {total}（默认 1 + 称号 {open}）", // [UI]
  "modal.titles.pts_spent": "已用 {spent} 点", // [UI]
  "modal.titles.pts_rem": "剩余 {rem} 点", // [UI]
  "modal.titles.pts_over": "超额 {rem} 点", // [UI]
  "modal.titles.over_warn": "⚠️ 目前已用点数超过合法上限（允许超点套用效果，但若于游戏内点击「重新分配」会自动重算回合法点数）。", // [UI]
  "modal.titles.btn_unlock_all": "🔓 解锁全部称号", // [UI]
  "modal.titles.btn_max_all": "⚡ 全技能点满", // [UI]
  "modal.titles.max_all_tip": "将所有 13 条常规心得线一口气设为最大等级（不含番外 4 项；点数将超过上限，仅供自由测试）", // [UI]
  "modal.titles.btn_reset_lv": "🧹 清空技能配点", // [UI]
  "modal.titles.btn_revert": "↺ 还原存档", // [UI]
  "modal.titles.tag_default": "默认开放", // [UI]
  "modal.titles.lv_zero": "0", // [UI]
  "modal.titles.cond_prefix": "条件：", // [UI]
  "modal.titles.v14_decoupled_note": "💡 “称号”与“心得”彼此独立：每解锁 1 项称号提供 +1 点心得点数，13 条常规心得与 4 项番外心得皆可自由配置（悬停按钮可查看日文原名与存档键名）。", // [UI]
  "modal.titles.cat.titles_pool": "🏅 称号解锁与点数来源（15 项）", // [UI]
  "modal.titles.sub_general_titles": "一般称号（解锁各 +1 点；默认「房东」自带 1 点，悬停查看解锁条件）", // [UI]
  "modal.titles.sub_estate_titles": "宅邸装修称号（解锁各 +1 点；与信用 A 级装修联动）", // [UI]
  "modal.titles.estate_bonus_tag": "+1 心得点", // [UI]
  "modal.titles.estate_owned": "已拥有装修", // [UI]
  "modal.titles.estate_not_owned": "未拥有装修", // [UI]
  "modal.titles.cat.unknown": "🔍 存档侦测到的其他称号／技能 ({n})", // [UI]
  "modal.titles.unknown_hint": "以下为存档中侦测到、尚未建档的称号或技能 ID，可直接调整解锁状态与等级。", // [UI]
  "modal.titles.unknown_kind_title": "称号", // [ORIG]
  "modal.titles.unknown_kind_skill": "心得", // [ORIG]
  "modal.titles.unknown_lv": "等级：", // [UI]
  "modal.titles.unknown_del": "移除", // [UI]
  "modal.adv.btn_clear_leaving": "清除离开",
  "modal.adv.btn_del_ask_tip": "删除后可再次触发询问或重置冷却",
  "modal.adv.btn_clear_ask": "清空全部",
  "modal.cycle.mode_auto": "🌙 自动推算（默认）", // [UI]
  "modal.cycle.mode_manual": "🧭 手动校准（当次有效）", // [UI]
  "modal.cycle.status_auto": "🌙 已启用自动推算公式（免手动定位，加载存档即生效）。", // [UI]
  "modal.cycle.status_manual_ready": "🧭 手动校准模式（目前仍沿用默认偏移，仅本次打开有效；可在下方对齐游戏内任一未怀孕女角）。", // [UI]
  "modal.cycle.status_manual_locked": "🧭 已于 Day {day} 应用手动校准偏移（仅当次加载有效，换档后自动恢复默认公式）。", // [UI]
  "modal.cycle.hint_auto_html": "<strong>目前状态</strong>：{status}<br>直接修改下方各女角下拉菜单，即可自动反推并改写她的 <code>cycle_phase</code>；若未来游戏改版调整周期公式，可切换至“🧭 手动校准”。", // [UI]
  "modal.cycle.hint_manual_html": "<strong>目前状态</strong>：{status}<br><strong>① 对齐校准（不改存档）</strong>：选定游戏内任一位未怀孕女角今日显示的剩余天数并按下“🧭 应用校准”，全站将改用该偏移量推算（同时显示各女角 <code>cycle_phase</code>）。<br><strong>② 调整危险日（改写存档）</strong>：修改下方下拉菜单即可按当前偏移量反推写入 <code>cycle_phase</code>。", // [UI]
  "modal.intel.scope_recent": "近 1 日 ({n})", // [UI]
  "modal.intel.scope_all": "全部 ({n})", // [UI]
  "modal.intel.empty_recent": "近 1 日内没有新增情报，可点击上方“全部”查看历史记录。", // [UI]
  "modal.intel.btn_go_hub": "↗ 把柄与流言库", // [UI]
  "modal.intel.btn_go_hub_tip": "前往“经历稽核、把柄与记录 ➔ 把柄与流言库”进行跨角色筛选与批量管理", // [UI]
  "modal.intel.cur_day_tag": "今日 Day {day}", // [UI]
  "modal.cycle.btn_random": "🎲 随机相位", // [UI]
  "modal.cycle.btn_random_tip": "将全部女角的相位独立随机重骰（0～3）", // [UI]
  "modal.cycle.btn_balanced": "🔀 均匀打散", // [UI]
  "modal.cycle.btn_balanced_tip": "将全部女角平均分配至 0～3 四个相位后洗牌", // [UI]
  "modal.cycle.btn_wl_stagger": "🎯 白名单错开", // [UI]
  "modal.cycle.btn_wl_stagger_tip": "确保体验版 4 位可亲密女角（{names}）分别落于 0～3 不重复，其余女角同步均匀打散", // [UI]
  "modal.cycle.ovul_on_tip": "当日排卵药效中；点击移除（仅修改用药状态，不更动用药历史记录）", // [UI]
  "modal.cycle.ovul_off_tip": "点击开启当日排卵药效（仅写入用药状态，不写入用药历史记录）", // [UI]
  "modal.cycle.ovul_preg_locked_tip": "怀孕期间已锁定排卵药开关，避免产生异常状态", // [UI]
  "modal.assets.cat_other": "📦 其他／未分类",
  "modal.cycle.ovul_preg_clear_tip": "⚠️ 此女角已怀孕但仍残留排卵药效（点击可单向清除，清除后将恢复怀孕锁定）",
  "tab2.add_man.btn_go_depart": "↗ 前往请离",
  "tab2.add_man.btn_go_depart_tip": "前往情境剧本执行「🚪 请离房客（请出幻想乡）」，支持差异预览与单步复原",
  "tab2.add_man.err_remap_failed": "房客编号变更套用失败（原因：{reason}）。",
  "modal.events.title": "📅 特殊日期事件排程总览",
  "modal.events.hint": "检视当日与未来已排程之特殊日期事件；建立或调整排程请使用情境剧本。",
  "modal.events.btn_go_macro": "🎉 前往事件剧本 ↗",
  "modal.events.sec_today": "☀️ 当日进行中事件 (flags.today_event)",
  "modal.events.today_locked": "🔒 运行中・不可移除",
  "modal.events.today_locked_tip": "当日事件已于清晨启动运行，为避免游戏对话与状态异常，不允许中途移除。",
  "modal.events.today_empty": "今日没有进行中的特殊日期事件。",
  "modal.events.sec_next": "📅 已排程之未来事件 (flags.next_event)",
  "modal.events.btn_cancel_next": "🗑️ 取消排程",
  "modal.events.confirm_cancel_next": "确定要取消已排程之【Day {day} {name}】吗？",
  "modal.events.confirm_cancel_next_guests": "侦测到同日（Day {day}）预写之宴会宾客名单，是否一并移除？",
  "modal.events.next_in_days": "Day {day}（+{offset} 天）",
  "modal.events.next_date_conflict": "⚠️ 该日同时存在 {n} 笔约会计划：{list}",
  "modal.events.next_empty": "目前没有排程中的未来事件。",
  "modal.events.sec_history": "📜 上次宴会历史残留（非今日事件）",
  "modal.events.btn_clear_history": "🧹 清理历史残留",
  "modal.events.confirm_clear_history": "确定要清除旧日宴会残留记录吗？不影响今日事件。",
  "modal.events.history_desc": "游戏在宴会结束后不会自动清空宾客与台词记录键，以下为上次宴会历史。",
  "modal.dates.title_all": "📅 全存档约会计划总览",
  "modal.dates.scope_target": "{name} ({n})",
  "modal.dates.summary_plain": "可直接调整日期、时段、对象与赴约状态，系统将自动检查同日同时段撞期。",
  "modal.dates.btn_history": "📍 约会地点历史",
  "modal.dates.history_title": "📍 {name} 约会地点历史（累计 {total} 次 · 已访 {spots} 处）",
  "modal.dates.history_visited": "已造访地点：",
  "modal.dates.history_none": "目前尚无约会地点记录（heroines.{hero}.dates 为空）。",
  "modal.dates.history_unvisited": "尚未造访之已知约会点：",
  "modal.dates.history_all_visited": "已全数造访！",
  "modal.dates.conflict_banner": "⚠️ 侦测到 {n} 笔同日同时段约会撞期（不计赴约状态），请留意可能造成事件冲突。",
  "modal.dates.btn_view_all_conflicts": "切换至全部检视冲突",
  "modal.dates.th_owner": "邀约方",
  "modal.dates.tag_hero_conflict": "⚠️ 女角撞期",
  "modal.dates.tag_hero_conflict_tip": "同时段已有其他邀约方约此女角：{names}",
  "modal.dates.tag_owner_conflict": "⚠️ 重复邀约",
  "modal.dates.tag_owner_conflict_tip": "同一邀约方同时段已另约其他女角：{names}",
  "modal.dates.extra_keys_tip": "已保留原始附加键名：{keys}",
  "modal.changes.title": "📋 本次异动确认",
  "modal.changes.title_export": "📋 导出前异动确认",
  "modal.changes.total_badge": "共 {n} 笔异动",
  "modal.changes.cat_all": "全部 ({n})",
  "modal.changes.cat_pc": "👤 主角",
  "modal.changes.cat_hero": "🎀 女角",
  "modal.changes.cat_man": "🧑 房客",
  "modal.changes.cat_world": "🗺️ 地图与规则",
  "modal.changes.cat_collection": "🔮 宝珠与相册",
  "modal.changes.cat_other": "📦 其他",
  "modal.changes.search_ph": "搜索字段名、键名或数值…",
  "modal.changes.content_men_note": "💡 导出时将自动为 $.content.men 补齐缺少之房客类型显示名：{patterns}（避免实机换时段异常，不计入本次异动）。",
  "modal.changes.empty_all": "目前没有任何未还原的异动项目，存档与加载时完全一致。",
  "modal.changes.empty_filter": "目前分类或搜索条件下没有符合的异动项目。",
  "modal.changes.btn_revert": "↺ 还原",
  "modal.changes.btn_jump": "↗ 前往检视",
  "modal.changes.high_coupling_tag": "⚠️ 复合联动・请至原页调整",
  "modal.changes.arr_summary": "原 {oldN} 笔 ➔ 现 {newN} 笔",
  "modal.changes.added_man_summary": "新增房客 {name}（含同步建立 {n} 项关联结构）",
  "modal.changes.val_missing": "(无)",
  "modal.changes.val_deleted": "(已删除)",
  "modal.changes.val_empty_str": "\"\" (空)",
  "modal.changes.obj_created": "已写入复合记录",
  "modal.changes.obj_cleared": "已清除复合记录",
  "modal.changes.obj_changed": "复合记录已变更",
  "modal.changes.btn_export_confirm": "💾 确认无误，立即导出",
  "modal.changes.btn_snap_before": "📸 存修改前原始快照",
  "modal.changes.btn_snap_before_tip": "记录本次变更前的原始数值（默认启用一次性标记），方便互动后选择性还原",
  "modal.changes.btn_snap_after": "📸 存修改后目标快照",
  "modal.changes.btn_snap_after_tip": "记录本次变更后的目标数值，方便日后一键套用或读档自动套用",
  "modal.snapshots.title": "📸 数值快照与自动套用管理",
  "modal.snapshots.auto_master": "⚡ 读档自动套用总开关",
  "modal.snapshots.order_hint": "💡 勾选多组或启用自动套用时，将依清单「由上而下」依序套用（下方优先覆盖上方）。",
  "modal.snapshots.btn_preset": "➕ 常用模板提取",
  "modal.snapshots.btn_new": "➕ 空白新增",
  "modal.snapshots.btn_import": "📥 导入 JSON",
  "modal.snapshots.btn_export": "📤 导出 JSON",
  "modal.snapshots.empty": "目前尚未建立任何数值快照。可由上方「➕ 常用模板提取」，或于「📋 本次异动」内直接存为快照。",
  "modal.snapshots.tag_oneshot": "1× 一次性",
  "modal.snapshots.tag_items": "{n} 项",
  "modal.snapshots.tag_auto": "⚡ 自动",
  "modal.snapshots.btn_pick_apply": "🔎 预览／挑项套用",
  "modal.snapshots.btn_apply_checked": "▶ 依序套用已勾选快照 ({n})",
  "modal.snapshots.pick_title": "🔎 预览与挑项套用：{name}",
  "modal.snapshots.edit_title_new": "➕ 新增数值快照",
  "modal.snapshots.edit_title": "✏️ 编辑数值快照：{name}",
  "modal.snapshots.confirm_title": "⚡ 读档自动套用快照确认",
  "modal.snapshots.confirm_apply_btn": "▶ 立即套用",
  "modal.snapshots.confirm_skip_btn": "略过（维持原档）",
  "modal.snapshots.day_gap_warn": "⚠️ 快照来源为 Day {srcDay}，与目前存档 Day {curDay} 相差 {gap} 天，请确认是否套用。",
  "modal.settings.title": "⚙️ 编辑器设置与浏览器记忆管理",
  "modal.settings.sec_behavior": "🎛️ 分析、异动与快照偏好",
  "modal.settings.opt_whitelist": "战况 2.0 默认仅显示体验版可亲密白名单（跨刷新记忆）",
  "modal.settings.opt_export_confirm": "导出存档前自动开启「📋 本次异动确认」弹窗（默认关闭）",
  "modal.settings.opt_snap_auto": "加载主存档时自动套用已启用之数值快照",
  "modal.settings.opt_snap_mode": "读档自动套用提醒方式",
  "modal.settings.mode_banner": "横幅通知＋一键撤销（默认）",
  "modal.settings.mode_confirm": "套用前先弹窗确认",
  "modal.settings.mode_silent": "静默套用（仅更新异动计数）",
  "modal.settings.sec_storage": "💾 浏览器记忆（localStorage）备份与分区重置",
  "modal.settings.btn_export_all": "📤 完整导出全部记忆 (.json)",
  "modal.settings.btn_import_all": "📥 导入备份 (.json)",
  "modal.settings.btn_reset_prefs": "↺ 仅重置界面与筛选偏好",
  "modal.settings.btn_reset_snaps": "🗑️ 仅清除数值快照",
  "modal.settings.btn_reset_bps": "🗑️ 仅清除蓝图与招募组合",
  "modal.settings.btn_reset_all": "⚠️ 全部重置为出厂默认",
  "modal.settings.stat_bp_title": "📋 蓝图与招募组合",
  "modal.settings.stat_bp_val": "房客 {man} · 女角 {hero} · 组合 {roster}",
  "modal.settings.stat_snap_title": "📸 数值快照",
  "modal.settings.stat_snap_val": "共 {total} 组（⚡ 自动 {auto} 组）",
  "modal.settings.stat_pref_title": "🎛️ 界面与筛选偏好",
  "modal.settings.stat_pref_val": "已存 {used} / {total} 键",
  "modal.settings.msg_import_full": "✓ 已还原完整备份（蓝图 {bps} · 组合 {rosters} · 快照 {snaps} · 偏好 {prefs} 键）。若含语系或筛选变更，建议重新整理页面。",
  "modal.settings.msg_import_snaps": "✓ 已辨识并导入独立快照备份（{n} 组）。",
  "modal.settings.msg_import_bps": "✓ 已辨识并导入蓝图备份（房客 {man} · 女角 {hero} · 组合 {roster}）。",
  "modal.settings.confirm_reset_prefs": "确定要清除全部 {n} 项界面与筛选偏好（保留蓝图与数值快照）吗？",
  "modal.settings.msg_reset_prefs": "✓ 已清除界面与筛选偏好。建议重新整理页面以使所有标签页内存筛选完全重置。",
  "modal.settings.confirm_reset_snaps": "确定要清除全部 {n} 组数值快照吗？此动作无法复原。",
  "modal.settings.msg_reset_snaps": "✓ 已清除全部数值快照。",
  "modal.settings.confirm_reset_bps": "确定要清除全部自定义蓝图与职业介绍所招募组合吗？此动作无法复原。",
  "modal.settings.msg_reset_bps": "✓ 已清除全部蓝图与招募组合。",
  "modal.settings.confirm_reset_all": "确定要清除所有浏览器记忆（含蓝图、招募组合、数值快照与所有界面偏好）并重新加载页面吗？",
  "modal.snapshots.msg_imported": "✓ 已导入 {n} 组数值快照。",
  "modal.snapshots.msg_preset_empty": "⚠️ 目前存档无符合该模板之可提取字段。",
  "modal.snapshots.msg_created": "✓ 已建立快照「{name}」（共 {n} 项）。",
  "modal.snapshots.preset_pc_res": "💰 主角资源（AP／体力／金钱／保险套）",
  "modal.snapshots.preset_pc_items": "🎒 主角持有道具（非零项）",
  "modal.snapshots.preset_all_fert": "🤰 全女角受孕难易度",
  "modal.snapshots.preset_hero_pre": "🎀 提取该女角互动前状态",
  "modal.snapshots.msg_applied_multi": "✓ 已套用 {snaps} 组快照（更新 {applied} 项{skippedNote}）。",
  "modal.snapshots.msg_applied_one": "✓ 已套用「{name}」（更新 {applied} 项{skippedNote}）。",
  "modal.snapshots.pick_summary": "将更新 {apply} 项 · 已相同 {same} 项 · 缺对象略过 {skip} 项",
  "modal.snapshots.btn_sel_updates": "☑ 全选将更新项",
  "modal.snapshots.th_field": "字段名称",
  "modal.snapshots.th_diff": "目前值 ➔ 快照值",
  "modal.snapshots.th_status": "状态",
  "modal.snapshots.st_apply": "将更新",
  "modal.snapshots.st_same": "已相同",
  "modal.snapshots.st_skip": "⚠️ 缺对象略过",
  "modal.snapshots.btn_apply_items": "▶ 套用已勾选项目 ({n})",
  "modal.snapshots.lbl_name": "快照名称",
  "modal.snapshots.ph_name": "例如：测试开局体力与 AP",
  "modal.snapshots.lbl_note": "备注说明",
  "modal.snapshots.ph_note": "选填备注…",
  "modal.snapshots.flag_auto": "⚡ 读档自动套用",
  "modal.snapshots.flag_oneshot": "1× 一次性（成功套用后自动关闭）",
  "modal.snapshots.items_head": "快照字段清单（共 {n} 项）",
  "modal.snapshots.op_set": "设为 (set)",
  "modal.snapshots.op_delete": "删除键 (delete)",
  "modal.snapshots.quick_pick_ph": "— 下拉快速挑选常用安全字段 —",
  "modal.snapshots.ph_path": "键名路径（例：heroines.reimu.self.drunk）",
  "modal.snapshots.ph_val": "目标值（例：0 / high）",
  "modal.snapshots.btn_add_item": "➕ 加入字段",
  "modal.snapshots.err_high_coupling": "⚠️ 该路径属高耦合复合结构（如怀孕／亲密记录），禁止纳入数值快照。",
  "modal.snapshots.err_invalid_path": "⚠️ 键名路径格式不合法或包含禁止键名。",
  "modal.snapshots.btn_save": "💾 保存快照",
  "modal.snapshots.err_name_required": "⚠️ 请先输入快照名称。",
  "modal.snapshots.msg_saved": "✓ 已保存快照「{name}」。",
  "modal.snapshots.confirm_summary": "即将依序套用 {snaps} 组自动快照：预计更新 {apply} 项、已相同 {same} 项、缺对象略过 {skip} 项。",
  "modal.snapshots.def_name_before": "修改前原始快照",
  "modal.snapshots.def_name_after": "修改后目标快照",
  "modal.snapshots.def_name_pc_res": "主角资源快照",
  "modal.snapshots.def_name_pc_items": "主角持有道具快照",
  "modal.snapshots.def_name_hero_pre": "{name} 互动前状态",
  "modal.snapshots.def_name_all_fert": "全女角受孕难易度",
  "modal.titles.extra_note": "「必定成功」与「必定失败」互斥，切换时会自动取消另一项。",
  "modal.titles.extra_mutex_tag": "⇄ 互斥",

  // ui_help
  "help.btn_copy_path": "📋 复制快捷路径 (%APPDATA%)",
  "help.btn_copied": "✅ 已复制路径！",
  "help.copy_fallback": "请手动复制以下存档路径：",
  "help.modal.title": "📖 存档编辑器使用说明、更新日志与相关链接",
  "help.tab.guide": "📖 功能详解",
  "help.tab.changelog": "📝 更新日志",
  "help.tab.about": "ℹ️ 关于本工具与链接", // [UI]
  "help.welcome.start_title": "📂 快速开始与存档路径",
  "help.welcome.start_desc": "点击上方「<strong>加载存档</strong>」按钮，或直接将 <code>save_*.json</code>、<code>progress.json</code>、<code>orbs/*.json</code> 拖拽至窗口任意位置即可开始编辑。",
  "help.welcome.path_label": "游戏默认存档快捷路径（点击下方按钮复制后，粘贴至资源管理器地址栏按 Enter 即可自动打开）：",
  "help.welcome.safety_hint": "🔒 <strong>隐私与安全</strong>：本工具完全在浏览器本地端运行，不会上传任何存档数据。修改前建议先备份原始存档。",
  "help.welcome.path_display": "实际展开位置参考：C:\\Users\\<用户名>\\AppData\\Roaming\\Godot\\app_userdata\\GodotEra2",
  "help.welcome.feat_title": "✨ 核心功能导览",
  "help.welcome.feat_list_html": "<ul style=\"margin:0; padding-left:18px;\"><li><strong>📊 状态与关系总览</strong>：12 女角只读状态表（含特殊日期事件入口）、SVG 关系网、热力表与战况 2.0（高危预警、暗面明细与多档趋势）。</li><li><strong>👤 角色动态编辑</strong>：主角、女角与房客精修（称号心得、道具、双向撞期约会、进阶项目）及 11 组“<strong>🧪 情境剧本 [实验]</strong>”。</li><li><strong>🎛️ 角色人设与招募设计</strong>：女角刻度表与房客六轴总表、<strong>模板／原型重骰</strong>、房客管理与职业介绍所。</li><li><strong>📜 经历稽核、把柄与记录</strong>：亲密与危险期明细、把柄流言、用药历史、年表、台词图鉴与双档比对。</li><li><strong>🗺️ 地图调度与系统规则</strong>：幻想乡 8 区 49 房视觉移动、三种同居／住房调度、危险日调整与债务清理。</li><li><strong>🔮 记忆宝珠与照片库</strong>：三层记忆宝珠编辑、偷拍相机与整合相册筛选管理；顶部另附“<strong>📋 本次异动</strong>”、“<strong>📸 快照</strong>”与“<strong>⚙️ 设置</strong>”。</li></ul>", // [UI]
  "help.welcome.btn_open_guide": "📖 查看完整功能详解与更新日志",
  "help.welcome.game_title": "🎮 游戏本体介绍：《放荡幻想乡生活》", // [UI]
  "help.about.creator_line": "游戏原作者：{creator}（支持游戏原作者请至下方官方页面下载试玩版或购买前作）",
  "help.about.game_intro_html": `<p style="margin:0 0 8px 0;">前作《ふしだら幻想郷ルームシェア》的续篇作品《放荡幻想乡生活》（体验版）。</p>
<p style="margin:0;">以宅邸为据点在幻想乡四处走动，与相遇的女孩一起工作、约会；感情变好后能邀请进宅邸展开同居生活，体验充满日常互动与各种展开的幻想乡生活模拟游戏。</p>`, // [UI]
  "help.welcome.notice_banner_html": "<div style=\"font-weight:bold; color:#fab387; margin-bottom:4px;\">⚠️ 非官方工具声明（请务必阅读）</div><ul style=\"margin:0; padding-left:18px;\"><li><strong>第三方个人制作</strong>：本存档编辑器由玩家（<a href=\"https://github.com/kinor038591/shameless-gensokyo-life-save-editor\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline;\">GitHub：kinor038591</a>）制作维护，与游戏原作者「<strong>大アザラシ帝国</strong>」无任何关联。若遇到本工具的操作异常，或因修改存档导致的游戏问题，请至本项目 GitHub 反馈，请勿向游戏原作者反馈编辑器相关问题。</li><li><strong>纯观察无拆包</strong>：仅基于正常游玩产生的存档（JSON）结构观察制作，未对游戏本体反编译／拆包，亦未收录或再分发任何游戏图片、音频、剧情脚本等素材。</li><li><strong>对应版本与维护状态</strong>：目前对应体验版 <strong>ver 0.5 / 0.51</strong>（<code>Save v52</code>）。因尚有许多未体验的游戏机制，部分功能可能尚不完整、译名亦可能与实机略有差异；本项目为个人兴趣维护，<strong>将视情况不定期更新</strong>。<button type=\"button\" class=\"notice-inline-link\" data-open-help=\"about\">ℹ️ 关于本工具与旧版下载 ↗</button></li></ul>", // [UI]
  "help.link.demo": "⬇️ 下载本作体验版 (Ci-en)",
  "help.link.prev_work": "🛒 购买前作《ルームシェア》 (DLsite)",
  "help.link.cien": "📰 游戏原作者 Ci-en 专页（更新信息）",
  "help.link.twitter": "𝕏 游戏原作者 X 页面 (@AzarashiEmpire)",
  "help.guide.content_html": "<div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">💡 常用操作技巧与快捷键</h3><ul style=\"margin:0; padding-left:18px;\"><li><strong>检视底层键名</strong>：鼠标悬停在任何字段名称、素质、礼物或称号上，即可查看对应的存档英文键名与效果说明。</li><li><strong>单项与全部恢复</strong>：修改过的数值左侧会出现 <code>↺</code> 恢复钮（防连点误触）；顶部工具栏亦提供“全部恢复”。</li><li><strong>快速跳转与聚焦</strong>：总览热力表与战况看板点击角色名可直接跳转编辑；SVG 关系网<strong>单击节点</strong>聚焦关联线（<code>Esc</code> 解除），并可由底部焦点卡片直接跳转编辑。</li><li><strong>键盘快捷键</strong>：数字键 <code>1</code>～<code>6</code> 快速切换六大主标签页，<code>Q</code> / <code>E</code> 循环切换子标签页，<code>Esc</code> 关闭弹窗。</li></ul></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🏅 称号与心得（技能树）＆ 🧪 情境剧本 [实验]</h3><p style=\"margin:0;\">主角页操作栏可开启“<strong>🏅 称号与心得</strong>”，自由解锁 15 项称号并独立配置 13 条常规心得与 4 项番外心得（行动力／体力不减、必定成功／失败）（显示点数余额并允许超额配点；宅邸满 5 房或购买 3 项信用 A 装修时亦会自动解锁对应称号）。“👤 角色动态编辑”右侧提供 11 组“<strong>🧪 情境剧本 [实验]</strong>”（含“🏠 入住与同居安排”、“🚪 请离房客”与“🎉 特殊日期事件”），应用前具即时差异预览与单步恢复快照（<code>↺ 恢复上次剧本</code>）。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🔍 双存档差异比对 ＆ 🏆 战况排行与趋势 2.0</h3><p style=\"margin:0;\">“📜 经历稽核 ➔ <strong>🔍 存档差异比对</strong>”自动带入目前存档至槽位 B，拖拽旧档至槽位 A 即可透过分类多选、角色筛选、即时搜寻与降噪开关检视动态变化，并支持一键复制摘要与安全解锁回写。“🏆 战况排行与趋势”支持切换<strong>竞争与节奏</strong>、<strong>血统・风险与暗面</strong>及<strong>泳道与趋势</strong>（拖拽多份不同天数存档可绘制跨日折线、透过图例 <code>🎯</code> 单独检视并自动产出“⚡ 跨档显著变动与关联记录”）。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">⚙️ 角色模板 (Blueprint)、房客重骰与职业介绍所</h3><p style=\"margin:0;\">于人设总表或单角设计弹窗点击“📋 模板 / 重骰”或“📋 模板”，可保存／套用自定义模板并支持 4 区固定差异预览与整包 JSON 备份；房客弹窗另整合 <strong>🎲 依原型重骰</strong>（含单项留牌锁定、四维原型偏移浮动与防误关预览记忆）。职业介绍所与“⚙️ 房客管理”共用 5 组平衡原型、分层独立素质抽样与五语不重复名称池。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🩸 危险日自动推算 &amp; 🔮 记忆宝珠三层存储</h3><p style=\"margin:0;\">危险日默认采用实测公式“<code>🌙 自动推算</code>”免手动定位，点开调整窗口即可一键重骰相位（随机／均匀打散／白名单错开）或快切排卵药效（若日后改版调整公式可切换“<code>🧭 手动校准</code>”）。记忆宝珠支持地图现场（<code>save_*.json</code>）、已带回（<code>progress.json</code>）与长期保存（<code>orbs/1_orb*.json</code>），皆可直接拖拽编辑。</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">📋 本次异动、📸 数值快照与 ⚙️ 设置中心</h3><p style=\"margin:0;\">修改存档后可点顶部“<strong>📋 本次异动</strong>”一次检视所有变更、单项安全 <code>↺ 还原</code> 或 <code>↗ 前往检视</code>，并可直接存为“<strong>📸 数值快照</strong>”（支持修改前一次性还原快照、常用模板与读档自动套用＋横幅一键撤销）。顶部工具栏“<strong>⚙️ 设置</strong>”集中管理战况白名单持久化、导出前异动确认与全站浏览器记忆备份／分区重置；第 11 组剧本“<strong>🎉 特殊日期事件</strong>”与相册整合筛选 CRUD 亦已就位。</p></div>", // [UI]
  "help.about.sec_game": "🎮 游戏简介",
  "help.about.sec_links": "🔗 游戏原作者“{creator}”官方页面与支持链接",
  "help.about.save_path_inline": "默认存档路径：",
  "help.about.disclaimer": "⚠️ 免责与权利声明：本存档编辑器由与游戏原作者“大アザラシ帝国”无关的第三方个人维护，仅供个人验证与备份使用，修改前请务必备份原始存档。本工具仅依据正常游玩产生的存档（JSON）结构观察制作，未对游戏本体进行解析或反编译，亦未收录或再分发任何游戏图片、音频、剧情脚本等素材。如遇本工具操作异常或因修改存档引起的问题，请至本项目 GitHub Issues 反馈，切勿向游戏原作者反馈编辑器相关问题。若游戏原作者提出停止公开或删除要求，将立即配合处理。", // [UI]
  "help.changelog.current_badge": "当前版本",
  "help.changelog.older_toggle": "📜 展开更早版本记录（共 {n} 项）",
  "help.changelog.v4_5.title": "🌐 v4.5 — 五语言支持、称号原文对照与日志模块化",
  "help.changelog.v4_5_html": `<li>新增 <strong>简体中文与韩文界面</strong>：全站升级为五语言（繁體中文／简体中文／日本語／English／한국어），首次打开自动检测浏览器语言（区分简繁与韩文），招募候选人名称池同步支持五语。</li>
<li>优化 <strong>🏅 称号与心得弹窗</strong>：于非日文界面补上原文对照提示，说明因体验版 ver 0.13 尚未完整翻译称号与心得，刻意保留日文原名方便与实机画面对照（鼠标悬停即可查看译文）。</li>
<li>将 <strong>更新日志模块化拆分</strong>：各版本改为独立词条并自动标记当前版本，早期版本自动折叠收纳，方便日后持续维护。</li>`,
  "help.changelog.v4_4.title": "🚀 v4.4 — 称号心得、双档对比与总览全面升级",
  "help.changelog.v4_4_html": `<li>新增 <strong>🏅 称号与心得（技能树）编辑器</strong>：支持配戴称号 (<code>pc.title</code>)、14 项已验证称号与 11 条心得技能线配点（余额即时试算并允许超点）、满 5 房／信用 A 装修自动解锁称号，以及未知称号动态侦测。</li>
<li>新增 <strong>🔍 双存档差异对比器（Tab 3）</strong>：纯玩家动态摘要视角，支持分类与降噪多选（偏好记忆）、单角筛选、<code>📋 复制摘要</code> 与安全解锁局部回写；补齐 <code>quarrel</code>（吵架中）、<code>sells_body</code>、成为恋人途径 (<code>how</code>) 与同性 20 分等距分界。</li>
<li>升级 <strong>Tab 0 战情总览</strong>：热力表改为「2 选 1 底色基准 ＋ 4 叠加胶囊（含开发度）」；SVG 关系网拆为 7 独立图层（新增柔金最爱线、底层分层与新线型）；战况页新增各女角最高满足记录、3 视角亲密深度分析、泳道图怀孕进程与进阶多存档折线图。</li>
<li><strong>🧪 情境剧本</strong>扩充至 9 组（开局强化／全员入住／修罗场）并新增表单记忆与怀孕天数防呆；强化 <strong>Tab 5 偷拍相册</strong>（<code>spy_cameras</code> 架设／拆回、修正 <code>village_inn</code>）、<strong>危险日防 SL 回溯缓存</strong>、<code>1</code>～<code>6</code>／<code>Q</code>／<code>E</code>／<code>Esc</code> 快捷键与高版本存档提醒。</li>`,
  "help.changelog.v4_3.title": "🚀 v4.3 — 视觉化关系网与战况趋势",
  "help.changelog.v4_3_html": `<li>新增 <strong>🕸️ SVG 视觉化关系网</strong>：支持上下双排／环形／女角与男角专属多边形动态排版、多层复选图层滤镜、上方动态图例与单击聚焦模式。</li>
<li>新增 <strong>🏆 战况排行与趋势</strong>：整合怀孕血统看板、女角争夺擂台（<code>surpass_count</code>）、男方竞技场、单档逐日泳道图与多存档跨日折线图。</li>
<li>读档默认首页改为「📋 角色动态状态总览」；补齐分手原因 (<code>ex_reason</code>) 三语翻译与敏感部位／财务欠款折叠钮局部高亮。</li>`,
  "help.changelog.v4_2.title": "✨ v4.2 — 六大主分页重构与情境剧本宏",
  "help.changelog.v4_2_html": `<li>正式拆分为 <strong>6 大主分页</strong>：独立「📊 状态与关系总览」只读门面与「👤 角色动态编辑」。</li>
<li>新增 <strong>🧪 情境剧本 [实验]</strong>（即时 2 栏差异预览与单步恢复），并完成怀孕操作三层收敛与移除旧版 <code>modal_evidence.js</code>。</li>
<li>视觉地图与住户总管同步支持同居 (<code>lodge_with</code>)；女角进阶弹窗扩充为三栏卡片。</li>`,
  "help.changelog.v4_1.title": "🎛️ v4.1 — 招募原型、纯净模板与界面一致化",
  "help.changelog.v4_1_html": `<li>新增 <strong>中介所 8 原型权重随机生成</strong>、三语名称池、组合记录与撞名侦测。</li>
<li>新增 <strong>角色纯净模板系统 (Blueprint)</strong>（双轨女角分群、动态多语示范模板、2 栏差异预览与整包 JSON 备份）。</li>
<li>全站过滤已离开男角 (<code>gone: true</code>) 至独立弹窗；统一男女角 6 列双向关系卡与三方情报弹窗。</li>`,
  "help.changelog.v4_0.title": "🧱 v4.0 与 v1 ～ v3 演进回顾",
  "help.changelog.v4_0_html": `<li><strong>v4.0</strong>：全面五层模组化重构（<code>data / core / logic / modals / tabs</code>）、转型照片相册、上线繁中／日文／英文三语架构与首页引导。</li>
<li><strong>v3</strong>：互动式幻想乡 7 区大地图、<code>2/3/4 栏</code> 切换、住户总管弹窗、危险日基准定位与单场亲密明细编辑。</li>
<li><strong>v2</strong>：确立五大主分页架构、区域房间卡片、怀孕认知证据链校准与亲密总账单向清理。</li>
<li><strong>v1</strong>：初代纯前端存档编辑器，实作男女关系矩阵、系统规则与三层记忆宝珠编辑。</li>`,
  "help.link.dlsite_region_note": "※ 部分地区可能因 DLsite 地区限制而自动跳转至首页（前作作品编号：RJ01730150）。",
  "help.changelog.v4_6.title": "v4.6 — 测试体验版 ver 0.14（Save v49）快速对应版本（细部变更持续确认中）",
  "help.changelog.v4_6_html": "<li><strong>快速对应说明</strong>：针对 ver 0.14 主要结构异动优先适配并维持 ver 0.13 向下兼容；尚未观测到的轴值与细部机制仍需日后持续实玩确认，现阶段以防呆保留机制优先避免丢失。</li><li><strong>称号与心得脱钩对应</strong>：支持 <code>kokoroe_levels</code>（向下兼容 ver 0.13 <code>title_levels</code>），按实测收录 13 条心得（新增约会提示 <code>date_hint</code>、转正催眠 <code>hypno_odd</code>）与五语实机名称，解锁称号仅提供点数不再强绑技能。</li><li><strong>房客新六轴与素质初版重构</strong>：移除已退役的 <code>favorite</code>、<code>futanari</code> 与 5 项旧行为素质，导入性格／状况喜好、攻略方式、维系方式、对你的态度与玩法 6 轴（未观测新值自动以虚线胶囊保留），并调整 Blueprint 跨版本转换。</li><li><strong>总览、关系网与职业介绍所初步适配</strong>：动态总览改显示「喜好 / 目标」与 <code>leaving / won / tossed</code> 提醒，SVG 关系网隐藏 ver 0.14 失效的最爱图层，职业介绍所加上体验版关闭中途招募提醒与新版随机权重。</li><li><strong>规则门槛与进阶／经历字段预留</strong>：低心情跨日扣好感门槛按版本切换（ver 0.14 <code>&lt; 40</code> 红框警示），进阶弹窗纳入 <code>leaving / leave_grace_until / won / tossed</code> 与拒绝询问清除，亲密明细补入无意识次数栏与初吻／初体验地点摘要。</li>",
  "help.changelog.v4_5_1.title": "v4.5.1 — ver 0.13 最终稳定版：显示与阅读设置 (Aa) 与全站排版弹性化", // [UI]
  "help.changelog.v4_5_1_html": "<li><strong>显示与阅读设置 (Aa)</strong>：工具栏新增实时设置浮层，支持「小／中（新默认 110%）／大／特大」字号、三档界面密度（紧凑／标准／宽松）与次要文字提亮开关（自动记忆并自动避让窗口边界）。</li><li><strong>多语防挤压与表单修正</strong>：顶部工具栏／导航栏字号独立封顶、首页改为固定三栏弹性网格、消除设计总表输入框嵌套缩小并改用通用弹性宽度，同时优化全分区地图字体占比与单区地图弹窗比例。</li>",
  "help.changelog.v4_7.title": "v4.7 — 纯 ver 0.14+ 架构重构、房客随机引擎升级与全站五语名词统一", // [UI]
  "help.changelog.v4_7_html": "<li><strong>专注 ver 0.14+ 与旧版防呆引导</strong>：彻底移除 <code>ver 0.13</code> 双轨旧码（<code>title_levels</code>、旧四轴、最爱与已废除素质）；读入 <code>Save &lt; v49</code> 旧档时于顶部显示红框警告条并附上 <code>v4.5.1 Release</code> 离线封存版链接（旧版 Blueprint JSON 仍保留单向导入转换防呆）。</li><li><strong>房客随机引擎重设计与弹窗整合</strong>：精简为 5 组纯 ver 0.14 原型（4 基本套餐 ＋ 特殊项目「潜力成长股」），实作分层独立素质抽样与原型偏移四维浮动；将「新增房客」抽离为 <code>modal_man_manage.js</code>，并于房客模板弹窗整合 <strong>🎲 依原型重骰</strong>（含 2 栏差异预览、零差异自动预骰与防误关结果暂存）。</li><li><strong>女角排序与情境剧本调校</strong>：女角先天素质排序对齐实机画面；情境剧本移除写死 6 人的「全员入住宅邸」（精简为 8 组，日后由地图页动态支持多女角），并补齐 <code>leaving / ask_off / unaware_sex_count / won / tossed</code> 清理。</li><li><strong>五语核心称呼全面统一</strong>：全站五语系全面统一为「<strong>房客（下宿人 / Resident / 하숙인）</strong>」与「<strong>职业介绍所（口入れ屋 / Job Broker / 직업소개소）</strong>」，并清除 77 组废弃旧键。</li>", // [UI]
  "help.changelog.v4_8.title": "🚀 v4.8 — 存档统计汇总、战况 2.0、12 女角前瞻界面与双域正交多语重构", // [UI]
  "help.changelog.v4_8_html": "<li><strong>存档统计汇总与战况 2.0</strong>：独立纯只读存档统计汇总模块，将战况页拆分为“<strong>⚔️ 竞争与节奏</strong>（表／里双视角、初吻初体验、升温势头、场均节奏与男方流派）”、“<strong>🤰 血统、风险与暗面</strong>（<code>pregnancy × danger_log</code> 双层生父对照、危险日避孕统计一览、可排序部位矩阵与暗面记录落差明细）”与“<strong>📈 泳道与趋势</strong>（统一胶囊泳道图 2.0 与多存档显著变动关联记录）”。</li><li><strong>12 女角前瞻版面与互动升级</strong>：动态状态总览自适应人数与怀孕智能缩写；男女关系矩阵采动态高度单滚轴冻结表头；SVG 关系网主视图精简为 4 层纯男女关系并于点击聚焦时自动揭露极端同性强关联；Tab 1 默认“📋 常驻直编精简列表”并可收起左侧状态栏；Tab 2 女角设计表转置为低噪有序刻度条＋多键记忆排序。</li><li><strong>房客管理草稿制、模板双轨锁定与第 9 组情境剧本</strong>：新增草稿制“⚙️ 房客管理”弹窗（<code>▲/▼</code> 调序、补齐缺号与未保存关闭防呆）；模板／重骰改为 4 区固定预览与互不冲突的双模式锁定；情境剧本新增第 9 组“<strong>🏠 入住与同居安排</strong>”并重整住户管理弹窗；全站输入框将 <code>↺</code> 恢复钮移至左侧并导入 7 类数值即时变色。</li><li><strong>全站多语双域正交重构</strong>：存档对应键名全面对齐底层结构（<code>titles.*</code>、<code>kokoroe.*</code>、<code>man.*</code>、<code>hero.*</code>、<code>side.*</code>、<code>item.*</code>、<code>map.*</code> 等），地图图标分离至代码层，收敛为 33 个纯英文 ID 两层分区并达成 0 孤儿废键。</li>", // [UI]
  "help.changelog.v4_8_1.title": "✨ v4.8.1 — ver 0.14 最终稳定版：战况预警升级、怀孕／恋人剧本补完与官方中文译名对齐", // [UI]
  "help.changelog.v4_8_1_html": "<li><strong>战况 2.0 双视角去剧透与固定控制列</strong>：移除顶部冗余 KPI 卡片改以视角 2 标签页异常红徽章呈现；视角 1“主观意愿”彻底不揭露暗面与记忆落差；效率对比与危险日剖析统一改为标题下方固定双端控制列（消除按钮切换位移）并修复空清单造成切换按钮失效的问题。</li><li><strong>排卵药承接、全场潜在高危预警与体验版白名单</strong>：怀孕生父对照补全排卵药（<code>ovul</code>）<code>believed: normal</code> 记录与药效标示；危险日统计新增“🔮 全场潜在高危预警”（整合受孕体质、用药、开发防线与房客倾向），默认套用体验版可亲密女角白名单（灵梦／魔理沙／早苗／咲夜，已有实绩者自动放行）。</li><li><strong>怀孕状态机与确立恋人剧本升级</strong>：怀孕剧本支持排卵药受孕、实际生父无自觉（趁睡／趁酒醉 1 次里层补写）、满 7 天强制赋予母乳并新增 <code>💬 待见面摊牌 (reveal)</code> ⇄ <code>✅ 已告知怀孕 (told)</code> 切换（生父不明时自动隐藏）；确立恋人针对无初吻／无初体验女角动态提供初吻与戴套初体验（温和初次 ⇄ 热烈初夜）；修复切换存档残留绿色应用提示条。</li><li><strong>怀孕字段补完与官方中文译名对齐</strong>：Tab 1 怀孕认知标签补入 <code>待见面摊牌 (reveal)</code> 并将 <code>told</code> 更名为“已告知怀孕”，女角进阶弹窗补入 <code>conceived_how</code> / <code>thought</code> / <code>denied</code> / <code>puzzled</code>，Tab 0 动态状态总览新增待告知怀孕事件提醒；繁／简中标题同步对齐官方中文名称《放荡幻想乡生活》。</li>", // [UI]
  "help.changelog.v4_9.title": "✨ v4.9 — 正式对应体验版 ver 0.5（Save v52）：12 女角全支持、迷途之家 8 区 49 房与图标配色重整", // [UI]
  "help.changelog.v4_9_html": "<li><strong>全面支持 12 位女主角与 19 项先天素质</strong>：完整纳编八云紫、八云蓝、茨木华扇、上白泽慧音、藤原妹红、红美铃（含依实机关系图校准的 6 组代表色、12×12 开局亲密度、12 人日薪、24 项双向喜爱礼物与 12 份开局默认模板）；补齐 6 项新先天素质与 6 项新个性刻度（含 <code>chastity: loose</code> 修正与 <code>libido: high／insatiable</code> 四阶分级）。</li><li><strong>素质 <code>arg</code> 参数保护与跨池去重</strong>：全域保护八云蓝 <code>serves (arg: yukari)</code> 等带参素质，切换开关与应用模板时自动保留对象参数并显示对象名称；<code>motherly</code>／敏感部位支持跨池先天去重，确保慧音／华扇／美铃开局设定不遗失亦不重复建键。</li><li><strong>幻想乡 8 区 49 房地图与图标重整</strong>：新增第 8 区“<strong>🏯 迷途之家</strong>（庭院、檐廊、紫／蓝房间）”并补齐人里慧音／妹红、神社华扇、红魔馆美铃共 8 间新房；统一住宅与管理图标为长屋 <code>🛖</code>、宅邸 <code>🏠</code>、迷途之家 <code>🏯</code> 与住户管理 <code>🛎️</code>。</li><li><strong>Save v52 版本控管与字段对齐</strong>：支持下限正式推进至 <code>Save v52</code>（<code>Trial ver 0.5</code>，旧版 Alpha 存档附 <code>v4.8.1</code>／<code>v4.5.1</code> 封存版引导）；规则页移除已失效的 <code>ap_free / stamina_free / judge</code> 开关、<code>flags.unpaid_today</code> 改为懒写入不污染新存档，并于进阶弹窗补入 <code>home_room</code> 与 <code>sides.*.met</code>；同步更新存档路径与体验版下载链接。</li>", // [UI]
  "help.changelog.v4_9_1.title": "✨ v4.9.1 — 危险日免定位与随机相位、房客喜好推估、地图上锁与开局强化重构", // [UI]
  "help.changelog.v4_9_1_html": "<li><strong>危险日免手动定位、随机相位与未察觉怀孕提示</strong>：实测锁定周期公式改为默认“<code>🌙 自动推算</code> ⇄ <code>🧭 手动校准</code>”；调整窗口新增 3 种全员重骰（随机／均匀打散／白名单错开）与单人 <code>💊</code> 排卵药快切（怀孕期间自动锁定）；怀孕 7 天内未察觉期间于悬停补入危险日倒数并于当日显示 <code>🔥</code>。</li><li><strong>角色动态状态总览精简与共用实时引擎</strong>：抽离共用实时互动引擎供总览与地图复用；男女表合并“醉意 / 用药”栏（清醒隐藏、醉意三阶色差与用药冷紫分流）、最右侧独立超窄 <code>🕵️</code> 情报未读数栏；位置按钮显示房间 <code>🔒</code> 上锁与视线悬停，下方显示 <code>💕 亲密</code>（多人场所 <code>!</code>）、<code>☕ 约会</code>（精准判定进行中状态）与两阶独处（<code>👥</code>／<code>🚪</code>）跳转标签；补入“夜间散步中 (<code>🌌</code>)”与“交往经历”用语优化。</li><li><strong>房客喜好命中推估与实时预览</strong>：锁定性格 OR 状况并集规则并统一四阶框线与排序（双命中 ➔ 性格 ➔ 状况），同步整合至 Tab 0 状态表／关系矩阵（新增 <code>💘 偏好</code> 开关）、Tab 1 女角页与 Tab 2 设计／招募页实时预览；将 <code>natural_ntr</code> 移入房客个性设计表与弹窗。</li><li><strong>可视化关系网、地图上锁管理与情境剧本升级</strong>：SVG 关系网新增独立 <code>💗 开发度</code> 图层、椭圆等弧长环形排版与房客对主角负好感双阶闪电线；地图补齐 49 房视线／可上锁常数，支持 23 房单键 <code>🔒/🔓</code> 切换、一键全解锁与 12 女角自宅／迁出标示；情境剧本“👑 后宫默许”新增同步女角亲密度、“💰 开局资源与能力强化”重构为展开即启用界面（游戏 <code>E～S</code> 六阶同步＋选填 AP 覆写＋商店上限道具礼物库）。</li><li><strong>情报跳转、战况动作与体验细节修复</strong>：修复情报弹窗“↗ 把柄与流言库”跳转并自动预选持有者；补齐 <code>oral</code>（口交）／<code>cunni</code>（舔）动作显示、多人内射怀孕 <code>alone</code>／<code>candidates</code> 状态、用药历史 <code>meal</code>（用餐）／<code>feed</code>（喂食）途径与 <code>actor: \"solo\"</code> 本地化；部位开发矩阵套用体验版白名单、全站统一改称“🧪 进阶项目”并清理过时说明。</li>", // [UI]
  "help.changelog.v4_9_2.title": "🛠️ v4.9.2 — 全库健检稳定化、实机机制精准对齐、零静默存档污染与第 10 组请离房客剧本",
  "help.changelog.v4_9_2_html": "<li><strong>零静默存档污染与全站健检清 Bug</strong>：全面将道具库、进阶弹窗、角色动态页（<code>man.affection</code> / <code>unpaid_today</code>）、经历稽核与记忆宝珠／相簿改为<strong>懒写入</strong>，纯浏览绝不写入空数组或零值键；根治双档比对与外部宝珠空状态 <code>innerHTML +=</code> 按钮死锁、说明弹窗分页无限嵌套与多处弹窗闭包锁死问题。</li><li><strong>房客两阶段请离与共用住房指令层</strong>：依实机样本精准落地「<strong>🛖 搬至长屋 ⇄ 🏠 邀回宅邸</strong>」（保留 <code>left_manor</code>）与第 10 组情境剧本「<strong>🚪 请离房客（请出幻想乡）</strong>」（设 <code>gone: true</code>、原恋人转 <code>ex / faded</code> 并写入 <code>reclaim = 5</code>、清敌对、保留同房女角 <code>own_rooms</code>），并支持跨分页手动编辑后之剧本复原防呆提醒与屋敷清空装修连动撤回新增 A 级称号。</li><li><strong>分析引擎与战况 2.0 实机口径对齐</strong>：依实机验证修正主角 <code>pc</code> 竞技场动作改由 <code>pc.recent_log</code> (inserted) 汇总、醉倒醒来合意场次保留于表视角自愿升温、安眠药路径（<code>pack.noncon.sleep_drug</code>）与贞操开放（<code>loose</code>）风险计分、部位矩阵补齐 <code>very_sensitive</code>／<code>dull</code>、表视角严格不破梗（昏厥显示 <code>—</code>）、三处白名单开关整并同步，并保留已离场房客之历史趋势曲线。</li><li><strong>互动体验一致化与模板拆档</strong>：SVG 关系网与趋势折线图统一取消不可靠双击，改为「单击聚焦＋卡片编辑钮」与图例 <code>🎯</code> 单独检视小钮；双档比对补齐男角／把柄／流言／危险期双向移除侦测、跨周目安全回写防护与 IME 安全即时搜寻；女角进阶弹窗补入 <code>pregnancy.alone</code>、怀孕残留排卵药支持单向清除；<code>blueprint_manager.js</code> 拆离出纯 UI 模块 <code>modal_blueprint.js</code> 并统一全站 <code>escapeHtml()</code>／换档重置钩子。</li>",
  "help.changelog.v4_9_4.title": "✨ v4.9.4 — 对应体验版 ver 0.51、怀孕与请离剧本实机对齐、第 15 项称号与四语原文校对", // [UI]
  "help.changelog.v4_9_4_html": "<li><strong>🆕 对应体验版 ver 0.51（Save v52）</strong>：确认与 <code>ver 0.51</code> 存档完全向下兼容；新增／调整房客与女角纯洁还原（完全重置）同步支持新版新增状态，全站版本标示同步更新为 <code>ver 0.5 / 0.51</code>。</li><li><strong>🤰 怀孕剧本与战况生父预测优化</strong>：未满 7 天应用怀孕剧本时，改为将受孕前后期间内冲突的他方无套记录改记为“有戴套”（以改写女角对避孕的认知取代直接删除历史记录），满 7 天起不再改动其他对象记录，也不会重复灌水性经历次数；同步完善“已告知怀孕”与晋升恋人时的状态联动。战况血统分析页亦将无套外射纳入候选并缩小预测天数范围，更贴近游戏实机判定。</li><li><strong>🚪 请离房客剧本对齐实机结算</strong>：请出幻想乡时，将处于吵架或变心状态的女角一并视为交往中关系转为前恋人（不了了之），同步解除公开恋人标记与残留状态，服从关系维持原状；仅在女角同时另有其他在场恋人时，才会触发夺爱记录与情敌敌对上升。</li><li><strong>🏅 第 15 项称号补齐与四语实机原文校对</strong>：主角称号编辑器补齐催眠分类称号“催眠师”（共 15 项称号），精简称号与心得悬停提示（移除不再需要的日文原名对照）；完成全部称号、心得（含 4 项番外）与女角后天素质的四语实机原文校对。</li>", // [UI]
  "help.changelog.v4_9_3.title": "🚀 v4.9.3 — 本次异动确认、数值快照与自动套用、第 11 组特殊日期事件剧本、相册整合表与设置中心",
  "help.changelog.v4_9_3_html": "<li><strong>📋 本次异动确认弹窗与单项安全还原</strong>：顶部工具栏新增 <code>📋 本次异动 (N)</code>，双层 Diff 引擎自动收敛新增房客、同性亲密双向键与数组集合，提供 7 段分类筛选、IME 安全搜索、<code>↺ 还原</code> 单项安全撤销（含删空父键剪枝）与 <code>↗ 前往检视</code> 精准跳转，并预览导出时自动补齐的 <code>$.content.men</code> 显示名。</li><li><strong>📸 数值快照与读档自动套用</strong>：支持从“本次异动”一键存修改前原始快照（默认 <code>1× 一次性</code>）或修改后目标快照，亦内建 4 种常用懒提取模板；提供逐项预览勾选套用、由上而下多组顺序覆盖与三段式读档自动套用提醒（横幅＋一键撤销／确认弹窗／静默），严格防护跨档缺角与高耦合禁区。</li><li><strong>🎉 特殊日期事件系统、相册整合表与实机字段补齐</strong>：新增“📅 特殊日期事件”检视弹窗（支持检视当日运行中事件、取消未来排程与清理上次宴会历史残留）与第 11 组剧本“<strong>🎉 特殊日期事件</strong>”（商店大减价／宴会／燥热之日清晨 <code>lust +20</code>）；相册整合 <code>pc.photos</code> 与 <code>pc.spy_shots</code> 支持 4 来源多维筛选、勾选批量删除与新增／编辑弹窗；补齐 <code>distrust</code> 后天素质、用药途径 <code>tea</code>（茶饮）、情报类型 <code>force</code> 与 4 项番外心得（<code>ap_free</code>／<code>stamina_free</code>／互斥 <code>judge_success</code>⇄<code>judge_fail</code>）。</li><li><strong>📅 约会双向撞期、怀孕剧本优化与独立 ⚙️ 设置中心</strong>：约会弹窗新增主角／房客／全存档视角、同日同时段双向撞期侦测与 <code>📍 约会地点历史</code> 面板；怀孕剧本支持 0–13 天与受孕日双向联动（开放开局前负数日、非危险日周期提醒与阶段快捷钮）；顶部工具栏新增独立 <strong>⚙️ 设置中心</strong>（战况白名单持久化、导出前异动确认、全站 <code>localStorage</code> 备份还原与 4 级分区重置），并统一取消偏好胶囊与即时互动标签之意外跳页。</li>",
  "help.about.dev_status_html": "<strong>开发与更新状态</strong>：存档编辑器仍在持续开发与调整中。因许多游戏机制尚未实际体验过，部分功能可能尚不完整，界面译名亦可能与实机略有差异（将鼠标悬停于字段名称可查看存档英文键名）。本项目为个人兴趣维护，<strong>将视情况不定期更新</strong>；若遇到编辑器异常，或发现界面用语与游戏实机不同，欢迎附截图或实机原文至下方 GitHub Issues 协助反馈。", // [UI]
  "help.about.legacy_label": "若需编辑旧版存档，请至 GitHub 下载对应的离线封存版：", // [UI]
  "help.about.maintainer_line_html": "当前版本：<code>{ver}</code> ｜ 工具作者与维护：<strong>{author}</strong>（第三方个人项目，非游戏原作者）", // [UI]
  "help.about.sec_tool": "🛠️ 关于本存档编辑器", // [UI]
  "help.about.sec_versions": "📦 版本对应与旧版封存", // [UI]
  "help.about.ver_current_html": "现行版本（<code>{ver}</code>）专注对应体验版 <strong>ver 0.5 / 0.51</strong>（<code>Save v52</code>）；加载更旧或更新版本的存档时，工具将自动于顶部显示兼容性提醒。", // [UI]
  "help.link.github_issues": "🐛 反馈错误 / 建议 (Issues)", // [UI]
  "help.link.github_releases": "📦 查看全部 GitHub Releases", // [UI]
  "help.link.github_repo": "💻 GitHub 项目页" // [UI]
};
