// === 한국어 (ko) ===

const LANG_KO = {
  // game_stats
  "stat.name": "이름",
  "stat.money": "돈", // [ORIG]
  "stat.owed": "빌린 돈",
  "stat.lust": "성욕", // [ORIG]
  "stat.drunk": "취기 정도",
  "stat.trust": "신용", // [ORIG]
  "stat.self_trust": "자기 신뢰도",
  "stat.charm": "매력", // [ORIG]
  "stat.skill": "성기술", // [ORIG]
  "stat.vitality": "체력", // [ORIG]
  "stat.stealth": "은밀", // [ORIG]
  "stat.ap": "행동력", // [ORIG]
  "stat.stamina": "체력", // [ORIG]
  "stat.stamina_max": "체력 상한", // [TEMP]
  "stat.condoms": "콘돔",
  "drunk.0": "맨정신",
  "drunk.1": "가볍게 취함", // [ORIG]
  "drunk.2": "거나하게 취함", // [ORIG]
  "drunk.3": "만취", // [ORIG]
  "drunk.other": "만취/기타 ({val}) [원래 값]",
  "stat.hypno": "최면 상태", // [TEMP]
  "stat.sleep_drug": "수면제 약효 중", // [TEMP]

  // game_pc_fields
  "pc.field.build": "체형",
  "pc.field.build.tip": "일반적인 값: medium 등",
  "pc.field.title": "현재 칭호",
  "pc.field.title.tip": "기본값은 landlord",
  "pc.field.skip_days": "건너뛸 일수 설정",
  "pc.field.companion": "동행 캐릭터",
  "pc.field.companion.tip": "현재 동행 중인 캐릭터 코드",
  "pc.field.companion_mode": "동행 모드",
  "pc.field.exp_count": "과거 경험 횟수",
  "pc.field.exp_partners": "과거 경험 인원수",
  "pc.field.hypno_cast": "최면 시전 이력",
  "pc.field.dev_owned": "장치 보유",
  "pc.field.dev_stage": "장치 단계",
  "pc.field.dev_full": "장치 가득 참",

  // game_titles
  "titles.hard_worker": "몸 사리지 않는 일꾼", // [ORIG]
  "titles.hard_worker.cond": "업적 「땀 흘리는 집주인」 (10번 일하기) 달성으로 열렸다", // [ORIG]
  "titles.village_face": "인간 마을의 유지", // [ORIG]
  "titles.village_face.cond": "업적 「모두가 아는 집주인」 (신용이 A에 도달하기) 달성으로 열렸다", // [ORIG]
  "titles.workshop_regular": "상점의 단골손님", // [ORIG]
  "titles.workshop_regular.cond": "업적 「단골손님」 (니토리의 상점에서 10번 사기 (저택 개조 주문도 포함)) 달성으로 열렸다", // [ORIG]
  "titles.nouveau_landlord": "벼락부자 집주인", // [ORIG]
  "titles.nouveau_landlord.cond": "업적 「번쩍번쩍한 거실」 (거실에 황금 니토리 상 두기) 달성으로 열렸다", // [ORIG]
  "titles.elegant_landlord": "풍류를 아는 집주인", // [ORIG]
  "titles.elegant_landlord.cond": "업적 「잉어가 헤엄치는 정원」 (정원에 큰 연못을 만들고 잉어 풀기) 달성으로 열렸다", // [ORIG]
  "titles.famous_house": "이름난 저택의 주인", // [ORIG]
  "titles.famous_house.cond": "업적 「간판 걸기」 (정문에 저택 간판 걸기) 달성으로 열렸다", // [ORIG]
  "titles.landlord": "집주인", // [ORIG]
  "titles.landlord.cond": "처음부터", // [ORIG]
  "titles.good_landlord": "믿음직한 집주인", // [ORIG]
  "titles.good_landlord.cond": "업적 「빈방 없음」 (저택의 개인실이 전부 차기) 달성으로 열렸다", // [ORIG]
  "titles.traveler": "환상향의 나그네", // [ORIG]
  "titles.traveler.cond": "업적 「환상향 한 바퀴」 (모든 지역을 방문하기) 달성으로 열렸다", // [ORIG]
  "titles.sweets_regular": "디저트 가게 단골", // [ORIG]
  "titles.sweets_regular.cond": "업적 「명소 나들이」 (데이트로 5곳에 가기 (누구와든 좋다)) 달성으로 열렸다", // [ORIG]
  "titles.doting": "자식 바보", // [ORIG]
  "titles.doting.cond": "업적 「첫 울음소리」 (주인공의 아이가 태어나기) 달성으로 열렸다", // [ORIG]
  "titles.sneak": "발소리 죽이기의 명인", // [ORIG]
  "titles.sneak.cond": "업적 「마가 끼다」 (처음으로 훔치기·은밀 A) 달성으로 열렸다", // [ORIG]
  "titles.photographer": "사진가", // [ORIG]
  "titles.photographer.cond": "업적 「사진첩의 한 페이지」 (사진첩에 10장) 달성으로 열렸다", // [ORIG]
  "titles.ladies_man": "바람둥이", // [ORIG]
  "titles.ladies_man.cond": "업적 「연인이 많은 하숙」 (동시에 3명과 연인이 되기) 달성으로 열렸다", // [ORIG]
  "titles.hypnotist": "최면술사", // [ORIG]
  "titles.hypnotist.cond": "업적 「모든 것이 돌아가기 시작한다」 (최면 장치를 6단계까지 올리기) 달성으로 열렸다", // [ORIG]

  // game_kokoroe
  "kokoroe.cat.life": "생활", // [ORIG]
  "kokoroe.wage.eff": "일했을 때의 벌이", // [ORIG]
  "kokoroe.wage.lv.1": "근면", // [ORIG]
  "kokoroe.wage.lv.2": "부지런한 일꾼", // [ORIG]
  "kokoroe.wage.lv.3": "철인 노동자", // [ORIG]
  "kokoroe.trust.eff": "신용이 오르는 정도", // [ORIG]
  "kokoroe.trust.lv.1": "상냥함", // [ORIG]
  "kokoroe.trust.lv.2": "유지", // [ORIG]
  "kokoroe.nitori_price.eff": "니토리의 상점 가격", // [ORIG]
  "kokoroe.nitori_price.lv.1": "단골손님", // [ORIG]
  "kokoroe.nitori_price.lv.2": "흥정의 고수", // [ORIG]
  "kokoroe.cat.social": "대인 관계", // [ORIG]
  "kokoroe.affection.eff": "호감도가 오르는 정도", // [ORIG]
  "kokoroe.affection.lv.1": "붙임성", // [ORIG]
  "kokoroe.affection.lv.2": "호감형", // [ORIG]
  "kokoroe.affection.lv.3": "마성의 매력", // [ORIG]
  "kokoroe.invite.eff": "저택에 살자고 권했을 때 받아들여지기 쉬운 정도", // [ORIG]
  "kokoroe.invite.lv.1": "말솜씨", // [ORIG]
  "kokoroe.invite.lv.2": "듬직한 집주인", // [ORIG]
  "kokoroe.away_talk.eff": "저택 밖에서 나누는 대화의 호감도", // [ORIG]
  "kokoroe.away_talk.lv.1": "여행에 익숙함", // [ORIG]
  "kokoroe.away_talk.lv.2": "떠돌이", // [ORIG]
  "kokoroe.date_affection.eff": "데이트로 오르는 호감도", // [ORIG]
  "kokoroe.date_affection.lv.1": "함께 다니기", // [ORIG]
  "kokoroe.date_affection.lv.2": "명소통", // [ORIG]
  "kokoroe.date_affection.lv.3": "밀회의 달인", // [ORIG]
  "kokoroe.date_hint.eff": "Lv1 취향에 맞는 답에 표시 ○ / Lv2 맞지 않는 답에도 표시 ×", // [ORIG]
  "kokoroe.date_hint.lv.1": "눈치 빠름", // [ORIG]
  "kokoroe.date_hint.lv.2": "이심전심", // [ORIG]
  "kokoroe.mother_talk.eff": "아이가 있는 히로인과의 대화 호감도", // [ORIG]
  "kokoroe.mother_talk.lv.1": "아이를 좋아함", // [ORIG]
  "kokoroe.mother_talk.lv.2": "아이 돌보기 명수", // [ORIG]
  "kokoroe.cat.stealth": "몰래", // [ORIG]
  "kokoroe.stealth.eff": "엿보기 실패·엿보기·훔치기에서 들킬 확률", // [ORIG]
  "kokoroe.stealth.lv.1": "발끝 걷기", // [ORIG]
  "kokoroe.stealth.lv.2": "살금걸음", // [ORIG]
  "kokoroe.stealth.lv.3": "발소리 죽이기", // [ORIG]
  "kokoroe.photo.eff": "사진을 찍을 때 들킬 확률", // [ORIG]
  "kokoroe.photo.lv.1": "몰래 찍기", // [ORIG]
  "kokoroe.photo.lv.2": "순간 포착", // [ORIG]
  "kokoroe.excuse.eff": "바람 소문을 들은 다른 연인에게 의심받을 확률", // [ORIG]
  "kokoroe.excuse.lv.1": "발뺌", // [ORIG]
  "kokoroe.excuse.lv.2": "일구이언", // [ORIG]
  "kokoroe.cat.hypno": "최면", // [ORIG]
  "kokoroe.hypno_odd.eff": "한 명씩 걸 때 「모습이 이상하다」 상태가 될 확률", // [ORIG]
  "kokoroe.hypno_odd.lv.1": "암시의 명수", // [ORIG]
  "kokoroe.hypno_odd.lv.2": "술법의 달인", // [ORIG]
  "kokoroe.cat.extra": "덤", // [ORIG]
  "kokoroe.judge_success.eff": "주인공의 판정이 반드시 성공한다", // [ORIG]
  "kokoroe.judge_success.lv.1": "반드시 성공", // [ORIG]
  "kokoroe.judge_fail.eff": "주인공의 판정이 반드시 실패한다", // [ORIG]
  "kokoroe.judge_fail.lv.1": "반드시 실패", // [ORIG]
  "kokoroe.stamina_free.eff": "단련·일·야한 짓으로 체력이 줄지 않는다", // [ORIG]
  "kokoroe.stamina_free.lv.1": "체력이 줄지 않는다", // [ORIG]
  "kokoroe.ap_free.eff": "행동해도 행동력이 줄지 않는다 (시간대는 「다음」으로만 넘어간다)", // [ORIG]
  "kokoroe.ap_free.lv.1": "행동력이 줄지 않는다", // [ORIG]

  // game_hero_names
  "hero.name.full.reimu": "하쿠레이 레이무", // [ORIG]
  "hero.name.full.marisa": "키리사메 마리사", // [ORIG]
  "hero.name.full.sanae": "코치야 사나에", // [ORIG]
  "hero.name.full.sakuya": "이자요이 사쿠야", // [ORIG]
  "hero.name.full.yukari": "야쿠모 유카리", // [ORIG]
  "hero.name.full.ran": "야쿠모 란", // [ORIG]
  "hero.name.full.alice": "앨리스 마가트로이드", // [ORIG]
  "hero.name.full.kasen": "이바라키 카센", // [ORIG]
  "hero.name.full.keine": "카미시라사와 케이네", // [ORIG]
  "hero.name.full.mokou": "후지와라노 모코우", // [ORIG]
  "hero.name.full.nitori": "카와시로 니토리", // [ORIG]
  "hero.name.full.meiling": "홍 메이린", // [ORIG]
  "hero.name.short.reimu": "레이무", // [ORIG]
  "hero.name.short.marisa": "마리사", // [ORIG]
  "hero.name.short.sanae": "사나에", // [ORIG]
  "hero.name.short.sakuya": "사쿠야", // [ORIG]
  "hero.name.short.yukari": "유카리", // [ORIG]
  "hero.name.short.ran": "란", // [ORIG]
  "hero.name.short.alice": "앨리스", // [ORIG]
  "hero.name.short.kasen": "카센", // [ORIG]
  "hero.name.short.keine": "케이네", // [ORIG]
  "hero.name.short.mokou": "모코우", // [ORIG]
  "hero.name.short.nitori": "니토리", // [ORIG]
  "hero.name.short.meiling": "메이린", // [ORIG]

  // game_hero_traits
  "hero.traits.sociability": "사교성", // [ORIG]
  "hero.traits.sociability.aloof": "별로…", // [ORIG]
  "hero.traits.sociability.aloof.desc": "먼저 다른 사람과 어울리는 일이 드묾", // [TEMP]
  "hero.traits.sociability.reserved": "내성적", // [TEMP]
  "hero.traits.sociability.reserved.desc": "내성적이고 신중한 성격", // [TEMP]
  "hero.traits.sociability.sociable": "사교적", // [ORIG]
  "hero.traits.sociability.sociable.desc": "다른 사람들과 대화하고 교류하는 것을 좋아함", // [TEMP]
  "hero.traits.chastity": "정조 관념", // [ORIG]
  "hero.traits.chastity.lover_only": "연인만", // [ORIG]
  "hero.traits.chastity.lover_only.desc": "정식으로 사귀는 연인과만 친밀한 관계를 맺으려 함", // [TEMP]
  "hero.traits.chastity.cautious": "신중", // [ORIG]
  "hero.traits.chastity.cautious.desc": "친밀한 관계에 신중한 태도를 보임", // [TEMP]
  "hero.traits.chastity.moody": "기분 나름", // [ORIG]
  "hero.traits.chastity.moody.desc": "그때의 기분과 분위기에 따라 받아들일지 결정함", // [TEMP]
  "hero.traits.chastity.loose": "누구하고든 잔다", // [ORIG]
  "hero.traits.chastity.loose.desc": "정조 관념이 개방적이며, 누구의 제안이든 쉽게 받아들임", // [TEMP]
  "hero.traits.sociability.outgoing": "인싸", // [ORIG]
  "hero.traits.sociability.outgoing.desc": "사교성이 매우 뛰어나며, 사람들과 금방 친해짐", // [TEMP]
  "hero.traits.fickleness": "잘 반하는 정도", // [ORIG]
  "hero.traits.fickleness.devoted": "일편단심", // [ORIG]
  "hero.traits.fickleness.devoted.desc": "한결같이 한 사람만 사랑하며, 연인이 있어도 다른 사람의 고백을 절대 받아들이지 않음", // [TEMP]
  "hero.traits.fickleness.careful": "신중", // [ORIG]
  "hero.traits.fickleness.careful.desc": "연애 상대를 신중하게 선택함", // [TEMP]
  "hero.traits.fickleness.easy": "잘 반함", // [ORIG]
  "hero.traits.fickleness.easy.desc": "다른 사람에게 비교적 쉽게 끌려 마음이 흔들림", // [TEMP]
  "hero.traits.fickleness.fickle": "변덕", // [ORIG]
  "hero.traits.fickleness.fickle.desc": "다른 사람에게 쉽게 끌려 마음이 흔들림 (감정이 멀어지거나 변심함)", // [TEMP]
  "hero.traits.jealousy": "질투심", // [ORIG]
  "hero.traits.jealousy.indifferent": "무심", // [ORIG]
  "hero.traits.jealousy.indifferent.desc": "거의 질투하지 않으며 상대의 외도에도 크게 개의치 않음", // [TEMP]
  "hero.traits.jealousy.easygoing": "너그러움", // [ORIG]
  "hero.traits.jealousy.easygoing.desc": "마음이 넓어 질투를 잘 하지 않음", // [TEMP]
  "hero.traits.jealousy.jealous": "질투가 심함", // [ORIG]
  "hero.traits.jealousy.jealous.desc": "질투심이 강하며, 바람을 피운 사실을 알게 되면 기분이 크게 떨어짐", // [TEMP]
  "hero.traits.jealousy.possessive": "속박", // [ORIG]
  "hero.traits.jealousy.possessive.desc": "소유욕이 매우 강함", // [TEMP]
  "hero.traits.initiative": "적극성", // [ORIG]
  "hero.traits.initiative.passive": "수동적", // [ORIG]
  "hero.traits.initiative.passive.desc": "상대가 먼저 약속을 제안하기를 기다림", // [TEMP]
  "hero.traits.initiative.modest": "조심스러움", // [TEMP]
  "hero.traits.initiative.modest.desc": "가끔 먼저 다가감", // [TEMP]
  "hero.traits.initiative.active": "적극적", // [ORIG]
  "hero.traits.initiative.active.desc": "주인공이나 하숙인을 먼저 찾아가 약속을 제안하거나 밤에 기습함", // [TEMP]
  "hero.traits.sensitivity": "민감도", // [ORIG]
  "hero.traits.sensitivity.dull": "둔함", // [ORIG]
  "hero.traits.sensitivity.dull.desc": "쾌감과 개발도가 잘 오르지 않는다", // [ORIG]
  "hero.traits.sensitivity.slightly_dull": "약간 둔함", // [ORIG]
  "hero.traits.sensitivity.slightly_dull.desc": "쾌감이 천천히 쌓임", // [TEMP]
  "hero.traits.sensitivity.sensitive": "예민", // [ORIG]
  "hero.traits.sensitivity.sensitive.desc": "몸이 민감하여 쾌감이 쉽게 쌓이고 절정에 이르기 쉬움", // [TEMP]
  "hero.traits.sensitivity.very_sensitive": "초민감", // [ORIG]
  "hero.traits.sensitivity.very_sensitive.desc": "쾌감과 개발도가 무척 잘 오른다", // [ORIG]
  "hero.traits.loneliness": "외로움을 탐", // [ORIG]
  "hero.traits.loneliness.fine": "아무렇지 않음", // [ORIG]
  "hero.traits.loneliness.fine.desc": "혼자 있어도 외로움이 쌓이지 않음", // [TEMP]
  "hero.traits.loneliness.sometimes": "가끔", // [ORIG]
  "hero.traits.loneliness.sometimes.desc": "가끔 외로움을 느낌", // [TEMP]
  "hero.traits.loneliness.lonely": "외로움을 탐", // [ORIG]
  "hero.traits.loneliness.lonely.desc": "외로움을 쉽게 느끼며 누군가 곁에 있어 주기를 바람", // [TEMP]
  "hero.traits.loneliness.needy": "관심받고 싶어 함", // [ORIG]
  "hero.traits.loneliness.needy.desc": "외로움을 매우 타며, 자신을 외면하면 다른 사람에게 위로를 구함", // [TEMP]
  "hero.traits.libido": "성욕의 강도", // [ORIG]
  "hero.traits.libido.low": "낮음", // [TEMP]
  "hero.traits.libido.low.desc": "성욕이 천천히 증가함", // [TEMP]
  "hero.traits.libido.modest": "절제됨", // [TEMP]
  "hero.traits.libido.modest.desc": "표준적인 성욕 증가 속도", // [TEMP]
  "hero.traits.libido.high": "왕성", // [ORIG]
  "hero.traits.libido.high.desc": "성욕이 왕성하여 욕구가 쉽게 쌓임", // [TEMP]
  "hero.traits.libido.insatiable": "절륜", // [ORIG]
  "hero.traits.libido.insatiable.desc": "몇 번이고 원한다", // [ORIG]
  "hero.traits.shyness": "수치심", // [ORIG]
  "hero.traits.shyness.shy": "부끄럼쟁이", // [ORIG]
  "hero.traits.shyness.shy.desc": "쉽게 부끄러워하며 다른 사람에게 보이는 것을 꺼림", // [TEMP]
  "hero.traits.shyness.normal": "보통", // [ORIG]
  "hero.traits.shyness.normal.desc": "평범한 수치심을 지님", // [TEMP]
  "hero.traits.shyness.bold": "대담", // [ORIG]
  "hero.traits.shyness.bold.desc": "대담하며, 심지어 다른 사람에게 엿보이거나 몸을 드러내는 것을 좋아함", // [TEMP]

  // game_hero_fields
  "hero.field.clothing.normal": "일반 복장", // [TEMP]
  "hero.field.clothing.underwear": "속옷", // [TEMP]
  "hero.field.clothing.nude": "알몸", // [TEMP]
  "hero.field.fav_known": "알려진 선호 선물",
  "hero.field.fav_known.tip": "대화를 통해 알게 된 선호 선물 기록",
  "hero.field.clothing": "복장 상태",
  "hero.field.drunk_asleep": "만취 수면",
  "hero.field.solo_checked": "단독 판정",
  "hero.field.solo_checked.tip": "solo_checked: 행동 실행 후 true로 전환되며, 이번 시간대에 단독 이벤트를 이미 판정했는지 여부로 추정",
  "hero.field.met_today": "오늘 만남",
  "hero.field.company_today": "오늘 동석자 있음",
  "hero.field.resident_since": "입주 시작일",
  "hero.field.resident_since.tip": "-1은 미입주를 의미",
  "hero.field.home_room": "귀가 방 재지정", // [UI]
  "hero.field.home_room.tip": "Save v52 추가: 야간 기본 귀가 방을 개별 지정합니다(비워 두면 기본 자택/입주 방 사용).", // [UI]
  "hero.field.hypno_depth": "최면 깊이",
  "hero.field.lodge_with": "동거 입주 남캐",
  "hero.field.lodge_with.tip": "특정 하숙인의 빈방에 들어가 동거할 때 연동되는 남캐 코드 (own_rooms와 별개)",
  "hero.field.body_lean": "신체 함락 대상",
  "hero.field.body_lean.tip": "신체가 기울거나 함락된 대상 (해당 NTR/전용 엔딩 달성의 핵심 필드)",
  "hero.tc.orgasms": "누적 절정 횟수",
  "hero.tc.creampies": "누적 질내사정 횟수",
  "hero.tc.creampies.tip": "실측 결과 5회 달성 시 「질내사정 선호」 후천 소질 해금 발동",
  "hero.tc.cheats": "누적 바람 횟수",
  "hero.tc.paid_sex": "돈 거래 횟수",
  "hero.tc.reports_man": "자진 고백 횟수",
  "hero.tc.tip": "후천 소질 해금에 사용되는 내부 누적 카운터",
  "hero.field.mark": "키스마크/사후 흔적",
  "hero.field.mark.tip": "친밀한 흔적을 남긴 대상과 일수. 제거를 클릭하면 목격 상태도 함께 리셋됩니다",
  "hero.field.mark_seen": "흔적 목격됨",
  "hero.field.report_due": "대기 중인 고백 일정",
  "hero.field.report_due.tip": "다음 날 전날 밤의 일을 보고하러 올 예정인 예약 이벤트",
  "hero.field.fertility": "임신하기 쉬운 정도", // [ORIG]
  "hero.field.fertility.tip": "임신 확률에 영향",
  "hero.field.fertility.off": "끄기", // [ORIG]
  "hero.field.fertility.off.desc": "임신하지 않음",
  "hero.field.fertility.low": "되기 어려움", // [ORIG]
  "hero.field.fertility.low.desc": "임신 확률이 낮음",
  "hero.field.fertility.normal": "보통", // [ORIG]
  "hero.field.fertility.normal.desc": "표준적인 임신 확률",
  "hero.field.fertility.high": "되기 쉬움", // [ORIG]
  "hero.field.fertility.high.desc": "임신 확률이 높음",
  "hero.field.fertility.certain": "확실", // [ORIG]
  "hero.field.fertility.certain.desc": "가임기에 콘돔 없이 질내사정하면 확실히 임신함",
  "hero.tc.body_paid": "몸으로 비용 지불 횟수",
  "hero.tc.public_orgasms": "공개 절정 횟수",
  "hero.tc.forced": "강요당한 횟수",
  "hero.field.talent_ask": "소질 재판정 쿨타임",
  "hero.field.talent_ask.tip": "획득한 후천 소질을 제거한 뒤 다시 판정되기까지의 누적 횟수 임계값 (예: 음란 제거 시 절정 +20 후 재확인). 삭제 시 쿨다운 초기화",
  "hero.field.leave_grace": "퇴거 유예 마감일",
  "hero.field.leave_grace.tip": "히로인이 저택을 떠나기 전 유예 마감일 (-1 = 비활성)",
  "hero.field.leaving": "퇴거 예정 상태",
  "hero.field.leaving.tip": "저택 퇴거 임박 카운트다운 및 사유 (삭제 시 해제)",
  "hero.field.ask_off": "다시 묻지 않기 (ask_off)",
  "hero.field.ask_off.tip": "「음란/복종」 전환을 거절해 더 이상 묻지 않는 항목 목록 (삭제 시 다시 확인창 표시)",

  // game_hero_talents
  "hero.talent.innate.money_weak": "돈에 약함", // [ORIG]
  "hero.talent.innate.money_weak.desc": "돈을 보면 거절하기 어렵다", // [ORIG]
  "hero.talent.innate.drinker": "술 좋아함", // [ORIG]
  "hero.talent.innate.drinker.desc": "밤의 거실에서 자주 마신다", // [ORIG]
  "hero.talent.innate.strong_drinker": "술에 강함", // [ORIG]
  "hero.talent.innate.strong_drinker.desc": "좀처럼 취하지 않는다", // [ORIG]
  "hero.talent.innate.flirty": "가벼운 성격", // [ORIG]
  "hero.talent.innate.flirty.desc": "가벼운 권유에 넘어가기 쉽다", // [ORIG]
  "hero.talent.innate.night_owl": "올빼미", // [ORIG]
  "hero.talent.innate.night_owl.desc": "늦은 밤에 자주 돌아다닌다", // [ORIG]
  "hero.talent.innate.danger_heat": "위험일에 달아오름", // [ORIG]
  "hero.talent.innate.danger_heat.desc": "위험일에는 성욕이 쌓이기 쉽다", // [ORIG]
  "hero.talent.innate.guiltless": "죄책감이 옅음", // [ORIG]
  "hero.talent.innate.guiltless.desc": "바람이 들켜도 신경 쓰지 않는다.\n자신의 바람에도 켕기는 게 없다.\n하숙인과 잔 다음 날, 스스로 이야기하러 올 때가 있다", // [ORIG]
  "hero.talent.innate.temperamental": "변덕쟁이", // [ORIG]
  "hero.talent.innate.temperamental.desc": "기분이 크게 오르내리고, 좀처럼 돌아오지 않는다", // [ORIG]
  "hero.talent.innate.dependent": "의존", // [ORIG]
  "hero.talent.innate.dependent.desc": "연인이 되면 마음이 잘 변하지 않지만, 내버려 두면 외로움이 무척 쌓인다", // [ORIG]
  "hero.talent.innate.crybaby": "울보", // [ORIG]
  "hero.talent.innate.crybaby.desc": "양다리가 들키면 울면서 따지고, 기분이 며칠 돌아오지 않는다", // [ORIG]
  "hero.talent.innate.shy_stranger": "낯가림", // [ORIG]
  "hero.talent.innate.shy_stranger.desc": "모르는 상대에게는 호감도가 잘 오르지 않는다", // [ORIG]
  "hero.talent.innate.cool": "침착", // [ORIG]
  "hero.talent.innate.cool.desc": "기분이 별로 흔들리지 않고, 금방 원래대로 돌아온다", // [ORIG]
  "hero.talent.innate.serious": "성실", // [ORIG]
  "hero.talent.innate.serious.desc": "낮에는 자리를 뜨지 않고, 낮의 권유를 거절한다", // [ORIG]
  "hero.talent.innate.pushover": "밀어붙이기에 약함", // [ORIG]
  "hero.talent.innate.pushover.desc": "세게 밀어붙이면 끝까지 거절하지 못한다", // [ORIG]
  "hero.talent.innate.wants_led": "주도당하고 싶어 함", // [ORIG]
  "hero.talent.innate.wants_led.desc": "상대에게 주도당하는 행위에서 잘 느낀다 (억지로 하는 것은 포함하지 않는다)", // [ORIG]
  "hero.talent.innate.drifter": "떠돌이", // [ORIG]
  "hero.talent.innate.drifter.desc": "살자는 권유를 받아들이기 쉽지만, 떠날 조짐도 빠르다", // [ORIG]
  "hero.talent.innate.leads": "주도하고 싶어 함", // [ORIG]
  "hero.talent.innate.leads.desc": "자신이 주도하는 행위 (여자라면 기승위·펠라·파이즈리, 남자라면 정상위·애무·직전에 멈추기) 에서 자신도 상대도 잘 느낀다", // [ORIG]
  "hero.talent.innate.serves": "주인을 섬김", // [ORIG]
  "hero.talent.innate.serves.desc": "주인이 저택에 살 때까지, 저택에 살자는 권유를 받아들이지 않는다", // [ORIG]
  "hero.talent.innate.solo_prone": "자위하기 쉬움", // [ORIG]
  "hero.talent.innate.solo_prone.desc": "혼자 있을 때 스스로 몸을 달래기 쉽다", // [ORIG]
  "hero.talent.acq.sensitive_mouth": "입이 예민", // [ORIG]
  "hero.talent.acq.sensitive_mouth.desc": "키스와 입으로 할 때의 쾌감이 크다", // [ORIG]
  "hero.talent.acq.sensitive_breast": "가슴이 예민", // [ORIG]
  "hero.talent.acq.sensitive_breast.desc": "가슴을 애무당하면 쾌감이 크다", // [ORIG]
  "hero.talent.acq.sensitive_pussy": "음부가 예민", // [ORIG]
  "hero.talent.acq.sensitive_pussy.desc": "손가락·핥기·삽입의 쾌감이 크다", // [ORIG]
  "hero.talent.acq.lewd": "음란", // [ORIG]
  "hero.talent.acq.lewd.desc": "성욕이 한 단계 강하고, 정조 관념이 한 단계 느슨하다.\n연인이 아닌 상대에게도 스스로 권하기 쉽고, 억지로 덮쳐져도 그대로 받아들인다.\n하숙인과 잔 다음 날, 스스로 이야기하러 올 때가 있다", // [ORIG]
  "hero.talent.acq.creampie_lover": "질내사정 좋아함", // [ORIG]
  "hero.talent.acq.creampie_lover.desc": "질내사정의 맛을 알아 버렸다.\n대사가 바뀐다", // [ORIG]
  "hero.talent.acq.cheater": "바람기", // [ORIG]
  "hero.talent.acq.cheater.desc": "연인이 있는데도 몇 번이고 다른 상대와 잤다.\n연인이 있어도 권유에 넘어가기 쉽다", // [ORIG]
  "hero.talent.acq.motherly": "모성", // [ORIG]
  "hero.talent.acq.motherly.desc": "보살피고 감싸 주고 싶은 마음이 강하다.\n아이를 낳아도 생긴다.\n대사가 바뀐다", // [ORIG]
  "hero.talent.acq.tells_all": "말하고 싶어 함", // [ORIG]
  "hero.talent.acq.tells_all.desc": "하숙인과의 일을 몇 번이고 이야기하는 사이, 이야기하고 싶어졌다.\n하숙인과 잔 다음 날, 스스로 이야기하러 온다", // [ORIG]
  "hero.talent.acq.exhibitionist": "노출증", // [ORIG]
  "hero.talent.acq.exhibitionist.desc": "남의 눈이 있는 곳에서 절정에 이르는 사이, 보여지고 싶어졌다.\n수치심이 「보여지고 싶음」 이 된다.\n하숙인과 잔 다음 날, 스스로 이야기하러 올 때가 있다", // [ORIG]
  "hero.talent.acq.milk": "모유", // [ORIG]
  "hero.talent.acq.milk.desc": "배가 불러 온 뒤부터 아이를 낳고 잠시 뒤까지만 모유가 나온다.\n대사가 바뀐다", // [ORIG]
  "hero.talent.acq.seducer": "미인계", // [ORIG]
  "hero.talent.acq.seducer.desc": "생활비를 몇 번이나 몸으로 갚는 사이, 몸으로 갚는 게 버릇이 되었다.\n돈이 있어도 아침에 몸으로 갚아도 되냐고 물어 온다", // [ORIG]
  "hero.talent.acq.sells_body": "돈을 받고 잔다", // [ORIG]
  "hero.talent.acq.sells_body.desc": "돈을 받고 몇 번이나 잤다.\n돈을 보면 더는 거절하지 못한다", // [ORIG]
  "hero.talent.acq.distrust": "남성 불신", // [ORIG]
  "hero.talent.acq.distrust.desc": "억지로 당하는 일을 몇 번이고 겪어, 남자를 믿지 못하게 되었다.\n호감도가 잘 오르지 않는다", // [ORIG]

  // game_man_axes
  "man.axes.roughness": "다루는 법", // [ORIG]
  "man.axes.roughness.tip": "전희 길이와 피스톤 격렬함 정도", // [UI]
  "man.axes.roughness.gentle": "다정함", // [ORIG]
  "man.axes.roughness.gentle.desc": "전희가 길고, 천천히 움직인다", // [ORIG]
  "man.axes.roughness.normal": "보통", // [ORIG]
  "man.axes.roughness.normal.desc": "적당히 애태우고, 적당히 격하다", // [ORIG]
  "man.axes.roughness.rough": "격렬함", // [ORIG]
  "man.axes.roughness.rough.desc": "전희는 짧게 하고 빠르게 찌르며, 기절해도 계속한다", // [ORIG]
  "man.axes.taste_trait.quiet": "얌전한 히로인", // [ORIG]
  "man.axes.taste_trait.quiet.desc": "대인 관계가 소극적인 히로인을 좋아한다", // [ORIG]
  "man.axes.taste_trait.shy": "부끄럼 타는 히로인", // [ORIG]
  "man.axes.taste_trait.shy.desc": "수치심이 강한 히로인을 좋아한다", // [ORIG]
  "man.axes.taste_trait.bold": "기가 센 히로인", // [ORIG]
  "man.axes.taste_trait.bold.desc": "적극적인 히로인을 좋아한다", // [ORIG]
  "man.axes.taste_scene.lonely": "외로움 타는 히로인", // [ORIG]
  "man.axes.taste_scene.lonely.desc": "외로움이 쌓인 히로인을 좋아한다", // [ORIG]
  "man.axes.taste_scene.taken": "연인이 있는 히로인", // [ORIG]
  "man.axes.taste_scene.taken.desc": "연인이 있는 히로인을 좋아한다. 당신의 연인이라면 빌려 달라고 조르기도", // [ORIG]
  "man.axes.approach.court": "진지하게 꼬시기", // [ORIG]
  "man.axes.approach.court.desc": "호감도를 올려 연인으로 만든다. 데이트를 신청하고, 선물을 한다", // [ORIG]
  "man.axes.approach.body": "몸부터 시작하기", // [ORIG]
  "man.axes.approach.body.desc": "가까워지기 전에 권해서 섹스 파트너로 만든다. 술을 권하고, 돈으로 산다. 고지식한 히로인에게는 천천히 다가간다", // [ORIG]
  "man.axes.keep.devoted": "일편단심", // [ORIG]
  "man.axes.keep.devoted.desc": "공략한 1명만 챙기고, 다른 히로인은 꼬시지 않는다. 임신·사랑의 도피까지 간다", // [ORIG]
  "man.axes.keep.harem": "하렘", // [ORIG]
  "man.axes.keep.harem.desc": "공략한 히로인을 놓지 않고 다음도 공략한다. 바람이 들켜도 「둘 다 소중해」", // [ORIG]
  "man.axes.stance.normal": "보통", // [ORIG]
  "man.axes.stance.normal.desc": "당신 앞에서든 뒤에서든 평범하게 손을 댄다", // [ORIG]
  "man.axes.taste_trait": "성격 취향", // [ORIG]
  "man.axes.taste_trait.tip": "하숙인이 노리기 쉬운 히로인 성격 유형", // [UI]
  "man.axes.taste_scene": "상황 취향", // [ORIG]
  "man.axes.taste_scene.tip": "하숙인이 노리기 쉬운 히로인 상황 조건", // [UI]
  "man.axes.approach": "공략법", // [ORIG]
  "man.axes.approach.tip": "히로인을 공략하는 접근 방식 (진지한 구애 / 몸부터 시작)", // [UI]
  "man.axes.keep": "거느리는 법", // [ORIG]
  "man.axes.keep.tip": "관계 성립 후 일편단심 유지 또는 하렘 확장 여부", // [UI]
  "man.axes.stance": "당신에 대한 태도", // [ORIG]
  "man.axes.stance.tip": "하숙인의 행동 스탠스 축 (현재 normal만 확인, 새 값은 자동 표시)", // [UI]
  "man.axes.taste_scene.single": "연인이 없는 히로인", // [ORIG]
  "man.axes.taste_scene.single.desc": "연인이 없는 히로인을 좋아하고, 연인이 있다는 걸 알면 자제한다", // [ORIG]

  // game_man_fields
  "man.field.hands_off_id": "손 떼기 대상",
  "man.field.hands_off_days": "손 떼기 남은 일수",
  "man.field.steer_id": "노리기 대상",
  "man.field.steer_days": "노리기 남은 일수",
  "man.field.today": "오늘 주목한 히로인",
  "man.field.idle_slots": "대기 시간대 수",
  "man.field.since_day": "입주 시작일",
  "man.field.numbed_day": "마비 일수",
  "man.field.numbed_day.tip": "-1은 없음을 의미",
  "man.field.gone": "저택을 떠남",
  "man.field.gone.tip": "읽기 전용 표시: 게임 내 퇴거 메커니즘으로 제어되며, 5명 상한 및 빈방 로직이 망가지는 것을 방지하기 위해 수동 전환을 지원하지 않습니다",
  "man.field.pattern": "유형",
  "man.field.pattern.tip": "초기 성격 템플릿과 행동 성향을 결정",
  "man.field.power": "강도",
  "man.field.size": "음경 크기",
  "man.field.size.tip": "크기 평가와 개발 부담에 영향",
  "man.field.cum_speed": "사정 속도",
  "man.field.cum_speed.tip": "행위 지속 시간 길이를 결정",
  "man.field.initiative": "주도성",
  "man.field.pattern.naive": "순박한 남자", // [ORIG]
  "man.field.pattern.naive.desc": "순박하고 성실하며, 초반에는 주도성이 낮음",
  "man.field.pattern.chara": "날라리 남자", // [ORIG]
  "man.field.pattern.chara.desc": "날라리 남자처럼 가볍고 외향적이며, 처음 보는 사람에게 말을 걸고 대화하는 데 능숙함",
  "man.field.pattern.pushy": "막무가내 남자", // [ORIG]
  "man.field.pattern.pushy.desc": "고압적인 태도로 쉽게 강압적으로 밀어붙임",
  "man.field.pattern.femboy": "여자 같은 남자", // [ORIG]
  "man.field.pattern.femboy.desc": "여성스러운 남성 체형으로 중성적인 외모",
  "man.field.power.weak": "약", // [ORIG]
  "man.field.power.weak.desc": "설득이나 강압에 서툴고, 완력도 주인공보다 약함",
  "man.field.power.mid": "보통", // [ORIG]
  "man.field.power.mid.desc": "설득력과 완력이 주인공과 비슷함",
  "man.field.power.strong": "강", // [ORIG]
  "man.field.power.strong.desc": "설득에 능숙하며, 주인공의 연인에게 일찍부터 접근하고 완력도 주인공보다 강함",
  "man.field.power.strongest": "최강", // [ORIG]
  "man.field.power.strongest.desc": "주인공이 눈앞에 있어도 대놓고 말을 걸며, 첫날부터 주인공의 연인을 노림",
  "man.field.size.tiny": "아주 작게", // [ORIG]
  "man.field.size.tiny.desc": "아주 작은 크기: 삽입하기 쉽고 통증을 유발하기 어려움",
  "man.field.size.small": "작은 편", // [ORIG]
  "man.field.size.small.desc": "작은 편인 크기: 부담이 적음",
  "man.field.size.large": "큼", // [ORIG]
  "man.field.size.large.desc": "큰 크기: 쾌감과 부담이 모두 높음",
  "man.field.size.huge": "특대", // [ORIG]
  "man.field.size.huge.desc": "특대 크기: 압박감이 매우 큼. 처음에는 통증을 느끼기 쉽지만 익숙해진 후에는 쾌감이 매우 높음",
  "man.field.cum_speed.early": "조루",
  "man.field.cum_speed.early.desc": "행위가 금방 끝남",
  "man.field.cum_speed.normal": "보통", // [ORIG]
  "man.field.cum_speed.normal.desc": "표준적인 지속력",
  "man.field.cum_speed.late": "지루",
  "man.field.cum_speed.late.desc": "오랫동안 지속할 수 있어 상대가 여러 번 절정에 이르기 쉬움",
  "man.field.target.empty": "대상 없음",
  "man.field.won": "공략 완료 (won)",
  "man.field.won.tip": "하숙인이 공략에 성공한 히로인 기록",
  "man.field.tossed": "포기 대상 (tossed)",
  "man.field.tossed.tip": "하숙인이 포기하거나 제외한 히로인 목록",
  "man.field.power.tip": "하숙인 강도 등급 (수동 전환 시 4대 능력치를 자동 덮어쓰지 않으며, 리롤 시 능력치 기준으로 사용됩니다)", // [UI]
  "man.field.left_manor": "나가야 이주 이력",
  "man.field.target": "공략 대상",

  // game_man_talents
  "man.talent.night_raid": "야습", // [TEMP]
  "man.talent.night_raid.desc": "심야에 혼자 잠든 여성 캐릭터의 방에 잠입함",
  "man.talent.ply_drink": "술 권해 만취", // [TEMP]
  "man.talent.ply_drink.desc": "밤에 거실에서 술을 권해 대상을 취하게 한 뒤 자기 방으로 데려감",
  "man.talent.blackmail": "협박", // [TEMP]
  "man.talent.blackmail.desc": "목격하거나 전해 들은 약점을 이용해 여성 캐릭터를 협박함",
  "man.talent.ntr_hobby": "네토리 취향", // [ORIG]
  "man.talent.ntr_hobby.desc": "주인공에게 연인을 빌려 달라고 먼저 부탁함",
  "man.talent.leads": "주도하고 싶어 함", // [ORIG]
  "man.talent.leads.desc": "자신이 행위를 주도하면 양쪽의 쾌감이 더 높아짐",
  "man.talent.wants_led": "주도당하고 싶어 함", // [ORIG]
  "man.talent.wants_led.desc": "여성이 주도하고 지배할 때 쾌감이 더 높아짐",
  "man.talent.grow_charm": "사람 홀리기", // [ORIG]
  "man.talent.grow_charm.desc": "매력 성장 속도가 크게 증가함",
  "man.talent.grow_stealth": "발소리 죽이기", // [ORIG]
  "man.talent.grow_stealth.desc": "은신 성장 속도가 크게 증가함",
  "man.talent.grow_vitality": "기운 넘침", // [ORIG]
  "man.talent.grow_vitality.desc": "훈련할 때 체력 최대치가 더 쉽게 증가함",
  "man.talent.grow_skill": "손재주", // [ORIG]
  "man.talent.grow_skill.desc": "성기술 성장 속도가 크게 증가함",
  "man.talent.potent": "정력이 강함", // [ORIG]
  "man.talent.potent.desc": "사정량이 많아 여성 캐릭터를 매우 쉽게 임신시킴",

  // game_relations
  "rel.relation": "관계 상태",
  "rel.flags": "관계 플래그",
  "rel.flags_tip": "클릭하여 관계 플래그 펼치기/접기",
  "rel.f2pc_aff": "{name} ➔ 주인공 호감",
  "rel.f2pc_mood": "{name} ➔ 주인공 기분",
  "rel.f2m_aff": "{name} ➔ 남성 호감",
  "rel.f2m_mood": "{name} ➔ 남성 기분",
  "rel.m2f_aff": "남성 ➔ {name} 호감",
  "rel.loneliness": "외로움", // [ORIG]
  "rel.dev": "개발도",
  "rel.avoid_until": "공포/회피 기한",
  "rel.lend_level": "대여 허용 수준",
  "side.field.date_count": "데이트 횟수",
  "side.field.together_count": "함께 보낸 횟수",
  "side.field.jealous_days": "질투 일수",
  "side.field.atone_days": "사과 일수",
  "side.field.low_mood_days": "우울 일수",
  "side.field.mood_block_days": "기분 고정 일수",
  "side.field.assaults": "기억하는 강요 횟수",
  "side.field.coercions": "기억하는 협박 횟수",
  "side.field.negative_clear.tip": "0으로 돌리면 부정적 기억을 지우는 데 도움이 됩니다",
  "side.field.was_lover": "연애 경험", // [UI]
  "side.field.was_lover.tip": "한번 연인이 되면 영구적으로 표시됩니다 (교제 중 및 이별 후 모두 유지). 남캐와의 자연 교제에서는 자동 발동되지 않음", // [UI]
  "side.field.met": "면식 있음 (met)", // [UI]
  "side.field.met.tip": "Save v52 추가: 해당 인물과 정식으로 만난 적이 있는지 여부(첫 만남 판정에 영향).", // [UI]
  "side.field.surpass_count": "연인 최고 기록 경신 횟수",
  "side.field.surpass_count.tip": "성행위 만족도가 기존 연인의 최고 기록을 뛰어넘은 누적 횟수",
  "side.field.faint_count": "누적 실신 횟수",
  "side.field.waver_to": "변심 목표 대상",
  "side.field.waver_to.tip": "관계가 「변심 (wavering)」 상태일 때 마음이 흔들리고 있는 대상",
  "side.field.how": "연인이 된 경로",
  "side.field.how.tip": "일반적인 값: straight (정상 고백), stole (가로채기)",
  "side.field.ex_reason": "이별 사유",
  "side.field.ex_reason.tip": "일반적인 값: cheated (바람으로 이별), dumped (차임). 초기화하면 이별 기록을 지울 수 있습니다",
  "side.field.accepted": "바람/하렘 묵인 명단",
  "side.field.accepted.tip": "이 히로인이 해당 상대와 동시 교제하는 것을 묵인한 다른 히로인 목록 (활성화 시 accept_how: smooth 동시 기록)",
  "side.field.lend_level.all": "전부 허용", // [TEMP]
  "side.field.lend_level.condom": "콘돔 필수", // [TEMP]
  "side.field.lend_level.mouth": "구강만 허용", // [TEMP]
  "side.field.lend_level.none": "허용 안 함", // [TEMP]
  "side.rel.stranger": "아는 사이", // [ORIG]
  "side.rel.friend": "친구", // [ORIG]
  "side.rel.crush": "짝사랑", // [ORIG]
  "side.rel.lover": "연인", // [ORIG]
  "side.rel.wavering": "변심", // [ORIG]
  "side.rel.quarrel": "싸우는 중", // [ORIG]
  "side.rel.ex": "전 연인", // [ORIG]
  "side.rel.hate": "껄끄러워함 / 싫어함", // [ORIG]
  "side.rel.coerced": "협박 중", // [ORIG]
  "side.rel.submit": "복종", // [ORIG]
  "side.how.straight": "정상 고백",
  "side.how.stole": "가로채기",
  "side.how.back": "재결합",
  "side.ex_reason.cheated": "바람으로 이별",
  "side.ex_reason.dumped": "차였다", // [ORIG]
  "side.ex_reason.mutual": "합의 이별",
  "side.ex_reason.persuaded": "설득당해 이별",
  "side.ex_reason.swayed": "변심",
  "side.ex_reason.neglect": "소홀함/소원해짐",
  "side.ex_reason.forced": "강요 사건",
  "side.ex_reason.hypno": "최면 영향",
  "side.field.tiff_day": "최근 소소한 다툼일",
  "side.field.tiff_day.tip": "tiff_day: 일상적인 말다툼이 발생한 일수 (정식 싸우는 중 quarrel과 별개)",
  "side.field.hate_tier": "혐오 단계",
  "side.field.hate_tier.tip": "hate_tier: 중증 혐오 상태 등급 (예: severe)",
  "side.field.unaware_sex": "무자각 횟수",
  "side.field.unaware_sex.tip": "수면·기절·망각약 등으로 본인이 기억하지 못하는 횟수 (망각약 사용 후에도 유지)",
  "side.field.low_mood_days.tip": "기분이 40 미만이면 날짜 경과 시 호감도가 하락하고 저기분 일수가 누적됩니다",
  "side.ex_reason.faded": "자연 소멸", // [ORIG]
  "side.field.lend_level": "대여 허용 수준",

  // game_flags
  "side.flag.is_public": "공개", // [ORIG]
  "side.flag.is_public.tip": "is_public: 공개 연인 관계 (전원 인지)",
  "side.flag.was_lover": "연애 경험", // [UI]
  "side.flag.was_lover.tip": "was_lover: 해당 상대와 연인이 된 이력 (교제 중 및 이별 후에도 유지)", // [UI]
  "side.flag.disdain": "경멸",
  "side.flag.disdain.tip": "disdain: 경멸/혐오 감정을 품은 플래그",
  "side.flag.foul": "약속 위반",
  "side.flag.foul.tip": "foul: 약속 위반 (강제 질내사정이나 속임수 등)",
  "side.flag.cheat_open": "외도 발각",
  "side.flag.cheat_open.tip": "cheat_open: 외도 행위가 양측 사이에서 이미 드러남",
  "side.flag.self_confessed": "자진 고백",
  "side.flag.self_confessed.tip": "self_confessed: 여성이 연인에게 외도를 자진 고백함",
  "side.flag.last_dumped": "방금 차임",
  "side.flag.last_dumped.tip": "last_dumped: 가장 최근의 이별에서 상대에게 차임",
  "hero.flag.asleep": "숙면 중",
  "hero.flag.asleep.tip": "asleep: 현재 숙면 중 (야습 가능)",
  "hero.flag.solo": "자위 중",
  "hero.flag.solo.tip": "solo: 현재 방에서 자위 중",
  "hero.flag.bathing_home": "목욕 중",
  "hero.flag.bathing_home.tip": "bathing_home: 저택 욕실에서 목욕 중",
  "hero.flag.sleepless": "불면 중",
  "hero.flag.sleepless.tip": "sleepless: 그날 밤 불면으로 잠들지 못함",
  "hero.preg.known": "임신 인지",
  "hero.preg.known.tip": "known: 여성이 자신의 임신을 인지함 (7일 차에 임신 징후가 나타나면 자동 활성화)",
  "hero.preg.told": "임신 고지 완료",
  "hero.preg.told.tip": "told: 임신 보고/상담 이벤트가 완료되었는지 여부 (인식 생부에게 알린 경우 및 생부 불명 시 「기억이 안 난다」 대화 포함)",
  "hero.preg.forced": "강요 임신",
  "hero.preg.forced.tip": "forced: 강요 행위로 인해 임신함",
  "hero.preg.man_accepts_child": "남성 측 책임 인정",
  "hero.preg.man_accepts_child.tip": "man_accepts_child: 남성이 아이에 대한 책임을 지기로 동의함",
  "man.flag.natural_ntr": "자연 NTR",
  "man.flag.natural_ntr.tip": "natural_ntr: 주인공의 연인 사이에 적극적으로 개입함",
  "man.flag.gave_up": "포기함",
  "man.flag.gave_up.tip": "gave_up: 경쟁에서 좌절한 뒤 포기하고 물러난 상태",
  "man.flag.sedated": "진정/혼수 중",
  "man.flag.sedated.tip": "sedated: 진정제에 취해 혼수/침착 상태에 있음",
  "man.flag.trained": "오늘 훈련 완료",
  "man.flag.trained.tip": "trained: 오늘 자기 단련을 진행했는지 여부",
  "man.flag.worked": "오늘 근무 완료",
  "man.flag.worked.tip": "worked: 오늘 외출해 아르바이트를 했는지 여부",
  "man.flag.apology_tried": "사과 시도함",
  "man.flag.apology_tried.tip": "apology_tried: 상대를 화나게 한 뒤 사과를 시도함",
  "hero.preg.reveal": "대면 보고 대기",
  "hero.preg.reveal.tip": "reveal: 7일차에 특정 생부를 인식할 때 켜지며, 다음 대면 시 임신 보고 이벤트 발동 (생부 불명 시 자동으로 false)",
  "hero.preg.conceived_how": "수태 경위",
  "hero.preg.conceived_how.tip": "conceived_how: 무자각 수태 시 경위 기록 (drunk, sleep 등). 일반 수태는 빈 문자열",
  "hero.preg.thought": "답변 보류 이력",
  "hero.preg.thought.tip": "thought: 보고 시 「생각할 시간을 달라」 선택 시 true로 전환 (다음 대면은 인정/모른 척만 남으며 이후에도 true 유지)",
  "hero.preg.denied": "생부 부인(모른 척)",
  "hero.preg.denied.tip": "denied: 보고 시 「모른 척」 선택 시 true로 전환되며 전용 대사 분기 발생",
  "hero.preg.puzzled": "당혹 (생부 불명)",
  "hero.preg.puzzled.tip": "puzzled: 생부 불명 상태로 7일차 이후 대면해 「기억이 안 난다」 대화(걱정/모른 척)를 마친 뒤 true로 추가",
  "hero.preg.alone": "홀로 양육", // [UI]
  "hero.preg.alone.tip": "alone: 임신 인지 시 주인공이 부인하여 히로인이 홀로 아이를 낳아 기르기로 한 상태", // [UI]

  // game_items
  "item.vigor": "회복약", // [ORIG]
  "item.sedative": "마비약", // [ORIG]
  "item.aphro": "미약", // [ORIG]
  "item.ovul": "배란 유도제", // [ORIG]
  "item.forget": "망각약", // [ORIG]
  "item.stamina": "정력제", // [ORIG]
  "item.sleep": "수면제", // [ORIG]
  "item.camera": "카메라", // [ORIG]
  "item.spy_camera": "몰래카메라", // [ORIG]
  "item.master_key": "만능 열쇠", // [ORIG]
  "item.letter_paper": "편지지", // [ORIG]
  "item.sake": "술", // [ORIG]
  "item.ring": "반지", // [ORIG]
  "item.holed_condom": "구멍 난 콘돔", // [ORIG]
  "item.aphro_incense": "미약 향", // [ORIG]
  "item.sleep_incense": "수면 향", // [ORIG]
  "item.yokan": "양갱", // [ORIG]
  "item.tea": "고급 녹차", // [ORIG]
  "item.mushroom": "진귀한 버섯", // [ORIG]
  "item.book": "고서", // [ORIG]
  "item.manju": "만주", // [ORIG]
  "item.ribbon": "비단 리본", // [ORIG]
  "item.black_tea": "수입 홍차", // [ORIG]
  "item.flowers": "꽃다발", // [ORIG]
  "item.fine_sake": "고급 술", // [ORIG]
  "item.aburaage": "유부", // [ORIG]
  "item.cloth": "인형용 천", // [ORIG]
  "item.peach": "복숭아", // [ORIG]
  "item.bamboo_shoot": "죽순", // [ORIG]
  "item.cucumber": "오이", // [ORIG]
  "item.gear": "기계 부품", // [ORIG]
  "item.fish_small": "작은 물고기", // [ORIG]
  "item.fish": "물고기", // [ORIG]
  "item.fish_big": "큰 물고기", // [ORIG]

  // game_upgrades
  "upgrade.peephole": "엿보기 구멍", // [ORIG]
  "upgrade.secret_passage": "비밀 통로", // [ORIG]
  "upgrade.big_bed": "큰 침대", // [ORIG]
  "upgrade.liquor_shelf": "거실 술 선반", // [ORIG]
  "upgrade.kitchen": "부엌과 식당 개조", // [ORIG]
  "upgrade.futon": "이불 새로 장만", // [ORIG]
  "upgrade.kotatsu": "거실의 고타스", // [ORIG]
  "upgrade.tatami": "다다미와 장지 교체", // [ORIG]
  "upgrade.garden": "마당과 현관 손질", // [ORIG]
  "upgrade.roof": "지붕과 덧문 수리", // [ORIG]
  "upgrade.lamp": "갓파의 등불", // [ORIG]
  "upgrade.pump": "우물 수동 펌프", // [ORIG]
  "upgrade.bath": "욕실 개조", // [ORIG]
  "upgrade.grand_bath": "노송나무 대욕장", // [ORIG]
  "upgrade.gold_statue": "황금 니토리 상", // [ORIG]
  "upgrade.koi_pond": "정원의 큰 연못과 잉어", // [ORIG]
  "upgrade.signboard": "저택 간판", // [ORIG]

  // game_map
  "map.zone.forest": "마법의 숲", // [ORIG]
  "map.zone.mountain": "요괴의 산", // [ORIG]
  "map.zone.house": "저택", // [ORIG]
  "map.zone.scarlet": "홍마관", // [ORIG]
  "map.zone.nagaya": "연립 주택", // [ORIG]
  "map.zone.shrine": "하쿠레이 신사", // [ORIG]
  "map.zone.village": "인간 마을", // [ORIG]
  "map.zone.mayohiga": "마요히가", // [ORIG]
  "map.room.forest_path": "숲속 오솔길", // [ORIG]
  "map.room.forest_mushroom": "버섯 군생지", // [ORIG]
  "map.room.forest_marisa": "키리사메 마법점", // [ORIG]
  "map.room.forest_alice": "앨리스의 집", // [ORIG]
  "map.room.mayohiga_garden": "정원", // [ORIG]
  "map.room.mayohiga_engawa": "툇마루", // [ORIG]
  "map.room.mayohiga_yukari": "유카리의 방", // [ORIG]
  "map.room.mayohiga_ran": "란의 방", // [ORIG]
  "map.room.mountain_trail": "산길", // [ORIG]
  "map.room.mountain_river": "냇가", // [ORIG]
  "map.room.mountain_moriya": "모리야 신사 경내", // [ORIG]
  "map.room.mountain_sanae": "사나에의 방", // [ORIG]
  "map.room.mountain_nitori": "니토리의 집", // [ORIG]
  "map.room.living": "거실", // [ORIG]
  "map.room.shower": "욕실", // [ORIG]
  "map.room.corridor": "복도", // [ORIG]
  "map.room.room_pc": "내 방", // [ORIG]
  "map.room.room_1": "빈방 1", // [ORIG]
  "map.room.room_2": "빈방 2", // [ORIG]
  "map.room.room_3": "빈방 3", // [ORIG]
  "map.room.room_4": "빈방 4", // [ORIG]
  "map.room.room_5": "빈방 5", // [ORIG]
  "map.room.scarlet_library": "도서관", // [ORIG]
  "map.room.scarlet_hall": "큰 홀", // [ORIG]
  "map.room.scarlet_sakuya": "사쿠야의 방", // [ORIG]
  "map.room.scarlet_meiling": "메이린의 방", // [ORIG]
  "map.room.scarlet_gate": "정문", // [ORIG]
  "map.room.scarlet_lake": "호숫가", // [ORIG]
  "map.room.nagaya_gate": "현관", // [ORIG]
  "map.room.nagaya_living": "거실", // [ORIG]
  "map.room.nagaya_room_1": "1호실", // [ORIG]
  "map.room.nagaya_room_2": "2호실", // [ORIG]
  "map.room.nagaya_room_3": "3호실", // [ORIG]
  "map.room.nagaya_room_4": "4호실", // [ORIG]
  "map.room.nagaya_room_5": "5호실", // [ORIG]
  "map.room.shrine_grounds": "경내", // [ORIG]
  "map.room.shrine_hall": "배전", // [ORIG]
  "map.room.shrine_woods": "뒤편 숲", // [ORIG]
  "map.room.shrine_reimu": "레이무의 방", // [ORIG]
  "map.room.shrine_kasen": "카센의 방", // [ORIG]
  "map.room.village_school": "서당", // [ORIG]
  "map.room.village_market": "니토리의 상점", // [ORIG]
  "map.room.village_backshop": "뒷골목 가게", // [ORIG]
  "map.room.village_street": "큰길", // [ORIG]
  "map.room.village_agency": "중개소", // [ORIG]
  "map.room.village_bamboo": "대나무 숲", // [ORIG]
  "map.room.village_inn": "밀회 여관", // [ORIG]
  "map.room.village_keine": "케이네의 집", // [ORIG]
  "map.room.village_mokou": "모코우의 암자", // [ORIG]
  "map.note.room_4": "게임 내 평면도에서는 5번 방(오른쪽)으로 표시되지만 세이브 내부에서는 room_4로 기록됩니다 (알려진 게임 방 번호 뒤바뀜 버그)",
  "map.note.room_5": "게임 내 평면도에서는 4번 방(왼쪽)으로 표시되지만 세이브 내부에서는 room_5로 기록됩니다 (알려진 게임 방 번호 뒤바뀜 버그)",
  "map.permanent_room.empty": "전용 거처 없음 (외부의 집에서 거주)",
  "map.permanent_room.room_1": "저택：빈방 1", // [ORIG]
  "map.permanent_room.room_2": "저택：빈방 2", // [ORIG]
  "map.permanent_room.room_3": "저택：빈방 3", // [ORIG]
  "map.permanent_room.room_4": "저택：빈방 4", // [ORIG]
  "map.permanent_room.room_5": "저택：빈방 5", // [ORIG]
  "map.permanent_room.room_pc": "저택：내방", // [ORIG]
  "map.permanent_room.nagaya_room_1": "연립주택：1호실", // [ORIG]
  "map.permanent_room.nagaya_room_2": "연립주택：2호실", // [ORIG]
  "map.permanent_room.nagaya_room_3": "연립주택：3호실", // [ORIG]
  "map.permanent_room.nagaya_room_4": "연립주택：4호실", // [ORIG]
  "map.permanent_room.nagaya_room_5": "연립주택：5호실", // [ORIG]
  "map.sight.prefix": "시선: ", // [HOLD]
  "map.sight.sealed": "완전 밀실", // [HOLD]
  "map.sight.private": "밀실", // [HOLD]
  "map.sight.private_sound": "밀실(소리 샘)", // [HOLD]
  "map.sight.passers": "사람이 지나감", // [HOLD]
  "map.sight.public": "공개 장소", // [HOLD]

  // game_events_rules
  "slot.early": "이른 아침", // [ORIG]
  "slot.morning": "아침", // [ORIG]
  "slot.noon": "낮", // [ORIG]
  "slot.evening": "저녁", // [ORIG]
  "slot.night": "밤", // [ORIG]
  "slot.late": "심야", // [ORIG]
  "rule.difficulty.easy": "쉬움", // [TEMP]
  "rule.difficulty.normal": "보통", // [ORIG]
  "rule.difficulty.hard": "어려움", // [TEMP]
  "event.date": "데이트", // [ORIG]
  "event.date_plan": "데이트 신청", // [TEMP]
  "event.sex": "성관계", // [TEMP]
  "event.paid": "돈 거래/원조교제", // [TEMP]
  "event.entered": "빈방 입장", // [TEMP]
  "event.lover": "연인이 됨", // [TEMP]
  "event.exhibit": "노출 행위", // [TEMP]
  "event.leverage": "약점/협박", // [TEMP]
  "event.report": "자진 고백/보고", // [TEMP]
  "event.trace": "사후 흔적/키스마크", // [TEMP]
  "event.broke_up": "이별 사건", // [TEMP]
  "event.sneak": "잠입/야습", // [TEMP]
  "event.pregnancy": "임신 소식", // [TEMP]
  "event.pregnant_look": "임신 티가 나 들킴", // [TEMP]
  "event.kissed": "키스 목격", // [TEMP]
  "event.solo": "자위 현장", // [TEMP]
  "event.seen": "목격됨", // [TEMP]
  "event.unknown": "불명 대상", // [TEMP]
  "event.cheat": "바람 현장", // [TEMP]
  "event.weird": "수상한 행동", // [TEMP]
  "source.seen": "직접 목격", // [TEMP]
  "source.told": "당사자에게 들음", // [TEMP]
  "source.heard": "소문/전해 들음", // [TEMP]
  "source.public": "공개되어 알려짐", // [TEMP]
  "source.suspect": "흔적 발견 후 의심", // [TEMP]
  "event.force": "강요 행위", // [HOLD]
  "event.daily.sale": "상점 대세일", // [HOLD]
  "event.daily.sale.desc": "니토리의 상점 상품이 할인되는 날.", // [HOLD]
  "event.daily.banquet": "연회", // [HOLD]
  "event.daily.banquet.desc": "저녁에 여러 사람이 모이는 연회가 열린다.", // [HOLD]
  "event.daily.heat": "후끈한 날", // [HOLD]
  "event.daily.heat.desc": "아침부터 이유 없이 몸이 달아오른다. 오늘은 다들 어딘가 안절부절못하는 듯하다.", // [HOLD]

  // ui_common
  "common.unknown": "알 수 없음",
  "common.unclear": "불명",
  "common.none": "없음",
  "common.revert_to": "초기값으로 복원: {val}",
  "common.revert_group": "이 그룹을 초기 상태로 복원",
  "common.param_prefix": "세이브 키: {param}",
  "btn.assets": "🎒 아이템 & 저택",
  "btn.map": "🗺️ 지도",
  "btn.dates": "📅 데이트 ({n})",
  "btn.intel": "🕵️ 보유 정보 ({n})",
  "btn.advanced": "🧪 고급 항목", // [UI]
  "btn.hero_design": "🎛️ 성격표",
  "btn.man_design": "🎛️ 성격표", // [HOLD]
  "badge.preg": "🤰 임신 {days}일 ({father})",
  "badge.danger_today": "🔥 위험일",
  "badge.danger_rem": "{days}일 남음",
  "common.none_unknown": "없음 / 알 수 없음",
  "common.pc_default": "주인공",
  "common.raw_val": "{val} [원본값]",
  "common.close": "✕ 닫기",
  "common.modal_title_default": "창 제목",
  "common.yes": "예",
  "common.no": "아니오",
  "btn.titles": "🏅 칭호 및 비결 ({spent}/{total})", // [UI]
  "btn.titles_tip": "사용 {spent} / 총 {total}포인트 (잔여 {rem}포인트)", // [UI]

  // ui_shell
  "app.page_title": "문란한 환상향 생활 — 세이브 에디터", // [UI]
  "app.brand_title": "문란한 환상향 생활 체험판 — 세이브 에디터", // [UI]
  "app.brand_sub": "비공식 도구 · 체험판 ver 0.5 / 0.51 전용", // [UI]
  "app.brand_sub_tip": "항목 이름에 마우스를 올리면 세이브 파일의 영문 키 이름을 확인할 수 있습니다",
  "app.load_save": "📂 세이브 불러오기 (save_*.json)",
  "app.export_save": "💾 세이브 내보내기",
  "app.export_filename_tip": "내보낼 파일명을 직접 수정할 수 있습니다",
  "app.revert_all": "↺ 모두 복원",
  "app.meta_empty": "불러온 파일 없음 (클릭하거나 JSON 파일을 창에 드래그 앤 드롭하세요)",
  "nav.overview": "📊 상태 및 관계 개요",
  "nav.dynamic": "👤 캐릭터 개별 편집",
  "nav.compare": "🎛️ 캐릭터 설정 및 모집 관리",
  "nav.audit": "📜 경력·약점·기록 조회",
  "nav.world": "🗺️ 지도 배치 및 시스템 규칙",
  "nav.collection": "🔮 기억의 보주 및 사진첩",
  "sub.rel_matrix": "💞 남녀 관계 매트릭스",
  "sub.status_board": "📋 캐릭터 상태 현황판",
  "sub.same_sex_overview": "👭 동성 및 적대 개요",
  "sub.rel_graph": "🕸️ 시각화 관계도",
  "sub.stats_charts": "🏆 전황 랭킹 및 추이",
  "sub.men_matrix": "🧑 하숙인 성격 비교표", // [HOLD]
  "sub.hero_matrix": "🎀 히로인 성격 비교표",
  "sub.recruits": "🏢 직업소개소", // [UI]
  "sub.macros": "🧪 시나리오 매크로 [실험]",
  "sub.sex_detail": "📊 성교 경력 상세",
  "sub.intel_lib": "🕵️ 약점 및 소문 보관함",
  "sub.drug_log": "💊 약물·향 사용 기록 ({n})",
  "sub.timeline": "📜 관계 변화 연표",
  "sub.dialogue": "📖 해금된 대사 도감",
  "sub.visual_map": "🗺️ 전체 지도 위치 및 방 배정",
  "sub.sys_rules": "⚙️ 시스템 규칙, 위험일 보정 및 부채",
  "sub.orbs_mgr": "🔮 기억의 보주 보관함 ({n})",
  "sub.photos_mgr": "📷 사진 및 도촬 앨범 ({n})",
  "sub.gone_men": "🚪 떠난 남성 캐릭터 ({n})",
  "msg.json_parse_err": "JSON 파싱에 실패했습니다. 파일 형식이 올바른지 확인하세요:\n{err}",
  "msg.confirm_revert_all": "모든 수정 사항을 취소하고 처음 불러왔을 때의 초기 상태로 되돌리시겠습니까?",
  "msg.confirm_lang_reload": "언어를 변경하려면 페이지를 새로고침해야 하며, 내보내지 않은 수정 사항은 사라집니다. 전환하시겠습니까?",
  "nav.help": "📖 안내",
  "sub.save_diff": "🔍 세이브 차이 비교",
  "ver.high_warn_html": "⚠️ <strong>상위 버전 세이브 알림</strong>: 현재 불러온 세이브 버전은 <code>Save v{ver}</code>로, 이 도구의 검증 상한(체험판 ver 0.5 / 0.51 / Save v{maxVer})보다 높습니다. 계속 편집할 수 있으나 수정 전 반드시 원본 파일을 백업하세요.", // [UI]
  "ui.prefs.btn_tip": "글자 크기, 화면 밀도 및 보조 텍스트 대비 조정 (자동 저장)",
  "ui.prefs.title": "⚙️ 화면 및 가독성 설정",
  "ui.prefs.reset": "↺ 기본값",
  "ui.prefs.scale_lbl": "글자 크기",
  "ui.prefs.scale.sm": "소",
  "ui.prefs.scale.md": "중",
  "ui.prefs.scale.lg": "대",
  "ui.prefs.scale.xl": "특대",
  "ui.prefs.density_lbl": "화면 밀도",
  "ui.prefs.density.compact": "좁게",
  "ui.prefs.density.normal": "표준",
  "ui.prefs.density.cozy": "넓게",
  "ui.prefs.contrast_lbl": "흐린 글자 밝게 표시 (원거리 읽기)",
  "ui.prefs.hint": "레이아웃 열 수를 유지한 채 글자 크기와 여백만 조정합니다. 멀리서 볼 때는 「대/특대 + 좁게」 조합을 추천합니다.",
  "ver.legacy_warn_html": "⚠️ <strong>구버전 세이브 안내</strong>: <code>Save v{ver}</code>가 감지되었습니다(지원 하한 <code>Save v{minVer}</code> / 체험판 ver 0.5 / 0.51 미만). 구버전 세이브 편집은 Alpha ver 0.14용 <a href=\"{url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.8.1 Release</a> 또는 ver 0.13용 <a href=\"{v013Url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.5.1 Release</a> 오프라인 버전을 이용해 주세요.", // [UI]
  "msg.invalid_save_json": "\"{name}\"은(는) 유효한 게임 본편 세이브가 아닙니다(pc 또는 heroines 구조 누락). 현재 편집 내용이 유지되었습니다.",
  "nav.settings_tip": "설정 및 브라우저 저장 데이터 관리 센터",
  "app.btn_changes": "📋 이번 변경 ({n})",
  "app.changes_btn_tip": "이번 편집의 모든 변경 항목을 확인하고 개별 복원하거나 해당 위치로 이동합니다",
  "app.btn_snapshots": "📸 스냅샷",
  "app.btn_snapshots_auto": "📸 스냅샷 ({n}⚡)",
  "app.snapshots_btn_tip": "수치 스냅샷 및 불러오기 시 자동 적용 관리",
  "app.snap_banner.applied": "⚡ 스냅샷 {snaps}개를 자동 적용했습니다 ({applied}개 항목 업데이트{skippedNote}): {names}",
  "app.snap_banner.skipped_note": ", {n}개 건너뜀",
  "app.snap_banner.btn_undo": "↺ 이번 자동 적용 되돌리기",
  "app.snap_banner.btn_manage": "📸 스냅샷 관리",

  // ui_tab0_overview
  "ov.rel.title": "💞 남녀 관계 히트맵 총람 (캐릭터 이름 클릭 시 편집으로 이동)",
  "ov.rel.base_f2m": "🎀 여성 관계 색상 단계",
  "ov.rel.base_m2f": "🧑 남성 호감 색상 단계",
  "ov.rel.layer_both": "⇄ 양방향 수치",
  "ov.rel.layer_dev": "💗 개발도",
  "ov.rel.layer_full_flags": "🏷️ 전체 플래그",
  "ov.rel.tag_target": "🎯 목표",
  "ov.rel.both_f": "여",
  "ov.rel.both_m": "남",
  "ov.rel.tip_how": "연인이 된 경로: {how}",
  "ov.rel.tip_waver": "변심 대상: {who}",
  "ov.rel.tip_ex": "이별 사유: {reason}",
  "ov.rel.tip_accepted": "묵인함: {names}",
  "ov.rel.badge_res": "입주",
  "ov.rel.badge_res_tip": "전용 빈방 입주 완료",
  "ov.rel.badge_lodge": "동거",
  "ov.rel.badge_lodge_tip": "【{man}】의 빈방으로 이사해 동거 중",
  "ov.status.hero_title": "🎀 히로인 동적 상태 총람 ({n}명)",
  "ov.status.man_title": "🧑 현존 하숙인 동적 상태 총람",
  "ov.status.th_char": "캐릭터",
  "ov.status.th_cycle": "주기 / 임신",
  "ov.status.th_room": "현재 위치",
  "ov.status.th_lone": "외로움", // [ORIG]
  "ov.status.th_lust": "성욕", // [ORIG]
  "ov.status.th_mood": "기분", // [ORIG]
  "ov.status.th_drunk": "취기 / 약물", // [UI]
  "ov.status.th_finance": "재정",
  "ov.status.th_flags": "실시간 상태",
  "ov.status.th_alerts": "이상 및 이벤트 알림",
  "ov.status.owed_tag": "차입{val}",
  "ov.status.unpaid_tag": "미납{val}",
  "ov.status.alert_spite": "토라짐 {n}일",
  "ov.status.alert_hb": "침울 {n}일",
  "ov.status.alert_mark": "💋 키스마크({who})",
  "ov.status.alert_lodge": "🏠 동거({who})",
  "ov.status.alert_lean": "💕 함락({who})",
  "ov.status.alert_report": "💬 고백 대기({who})",
  "ov.status.alert_hypno": "🌀 최면",
  "ov.status.alert_sleep": "💊 수면제",
  "ov.status.alert_dates": "📅 데이트 {n}",
  "ov.status.alert_held": "⚠️ 협박 중",
  "ov.status.alert_hoff": "✋ 손 떼기({who} {d}d)",
  "ov.status.alert_steer": "🎯 노리기({who} {d}d)",
  "ov.status.open_map_tip": "클릭하여 현재 구역 지도 열기",
  "ov.samesex.title": "👭 히로인 친밀도 및 하숙인 적대 히트맵 총람",
  "ov.samesex.btn_batch": "✏️ 일괄 편집",
  "ov.samesex.hero_card": "🎀 히로인 동성 친밀도",
  "ov.samesex.men_card": "⚔️ 하숙인 기분, 주인공 호감 및 적대치",
  "ov.samesex.modal_title": "✏️ 동성 친밀도 및 남캐 적대치 일괄 편집",
  "ov.samesex.modal_hint": "💡 수정 사항은 세이브와 배경 총람 히트맵에 즉시 동기화되며, 히로인 친밀도는 양방향 자동 동기화됩니다.",
  "ov.samesex.btn_hero_default": "↺ 게임 초기 기본값",
  "ov.samesex.btn_revert_save": "↺ 세이브로 복원", // [UI]
  "ov.samesex.btn_hos_zero": "🧹 적대치 0으로 초기화",
  "ov.samesex.btn_pc_max": "💚 주인공 호감 100",
  "ov.samesex.men_empty": "현재 세이브에 남아 있는 하숙인가 없습니다.",
  "ov.int.hostile": "적대",
  "ov.int.distant": "소원함",
  "ov.int.friends": "친구", // [ORIG]
  "ov.int.friendly": "친함",
  "ov.int.best": "절친",
  "ov.rel.layer_tgt_only": "🎯 목표",
  "ov.status.th_taste_target": "목표 / 취향", // [UI]
  "ov.rel.tip_low_mood": "기분 저하 주의: {val} ({th} 미만 시 호감도 하락)",
  "ov.status.alert_leaving": "퇴거 임박",
  "ov.status.alert_leaving_days": "{d}일 후 퇴거",
  "ov.status.alert_won": "공략 {n}",
  "ov.status.alert_tossed": "포기 {n}",
  "ov.status.alert_preg_reveal": "💬 {who}에게 임신 보고 대기",
  "ov.status.alert_preg_unknown_talk": "💬 임신 상담 대기 (불명)",
  "ov.status.taste_match_tip": "이 하숙인의 취향에 맞는 히로인 (★는 성격+상황 모두 일치 · 마우스 오버 시 사유 표시)", // [UI]
  "ov.status.alert_intel_new_tip": "최근 1일간 새 정보 {recent}건 (누적 {total}건 · 클릭하여 확인)", // [UI]
  "ov.rel.layer_taste": "💘 취향", // [UI]
  "ov.rel.tag_taste_both": "★모두", // [UI]
  "ov.rel.tag_taste_trait": "성격", // [UI]
  "ov.rel.tag_taste_scene": "상황", // [UI]
  "ov.status.night_stroll": "야간 산책 중", // [HOLD]
  "ov.status.night_stroll_tip": "추정 조건: 당일 노출 외출(exhibit_day), 알몸, 밤/심야 시간대", // [UI]
  "ov.m2pc.distant": "거리감 있음", // [HOLD]
  "ov.m2pc.normal": "보통", // [HOLD]
  "ov.m2pc.friendly": "우호적", // [HOLD]
  "ov.m2pc.trust": "신뢰", // [HOLD]
  "ov.status.ovul_short": "💊 배란유발", // [UI]
  "ov.status.alert_drug_tip": "현재 약효 작용 중: {drug}", // [UI]
  "ov.status.loc_sex": "💕 관계({who})", // [UI]
  "ov.status.loc_sex_tip": "{who}와(과) 친밀 행위 중", // [UI]
  "ov.status.loc_date": "☕ 데이트({who})", // [UI]
  "ov.status.loc_date_tip": "현재 시간대에 {who}와(과) 데이트 중", // [UI]
  "ov.status.loc_alone": "👥 단둘({who})", // [UI]
  "ov.status.loc_alone_tip": "현재 방에 단둘이 있음 (상대: {who})", // [UI]
  "ov.status.loc_crowd_note": "다인실 ({n}명 함께 있음)", // [UI]
  "ov.status.loc_locked_note": "잠겨 있는 방", // [UI]
  "ov.status.loc_alone_priv": "🚪 단둘({who})", // [UI]
  "ov.status.loc_alone_priv_tip": "밀실에서 단둘이 있음 (상대: {who})", // [UI]
  "ov.status.th_intel_tip": "최근 1일 새 정보 수 (클릭하여 확인 · 없으면 —)", // [UI]
  "ov.status.preg_danger_today_tip": "🔥 위험일 (임신 미인지 기간에도 계속 적용)", // [UI]
  "ov.status.preg_danger_rem_tip": "위험일까지 {days}일 남음 (임신 미인지 기간에도 계속 적용)", // [UI]
  "ov.event.btn_today": "{icon} 오늘: {name}",
  "ov.event.btn_tomorrow": "{icon} 내일: {name}",
  "ov.event.btn_next_day": "{icon} Day {day}: {name}",
  "ov.event.btn_none": "📅 이벤트: 없음",
  "ov.event.btn_tip_open": "클릭하여 특수 날짜 이벤트 일정 확인",
  "ov.event.tip_also_next": "추가 예약됨: Day {day} {name}",

  // ui_tab0_graph
  "ov.graph.title": "🕸️ 시각화 관계망 (노드 클릭 시 포커스·카드 버튼으로 편집)",
  "ov.graph.layout_rows": "⇕ 상하 2열",
  "ov.graph.layout_circle": "⭕ 원형 다각형",
  "ov.graph.layout_hero_poly": "🎀 히로인 다각형",
  "ov.graph.layout_man_poly": "🧑 남캐 다각형",
  "ov.graph.layer_romance": "💕 연애",
  "ov.graph.layer_social": "🤝 친분",
  "ov.graph.layer_past": "🕰️ 과거",
  "ov.graph.layer_lean": "🔥 신체 함락",
  "ov.graph.include_pc": "👤 주인공 포함",
  "ov.graph.btn_clear_focus": "✕ 포커스 해제",
  "ov.graph.interact_hint": "연결선 마우스 오버 시 상세 보기 · 노드 클릭 시 포커스 (카드에서 편집 이동)",
  "ov.graph.no_edges": "현재 활성화된 레이어에 조건에 맞는 관계 연결선이 없습니다 (상단에서 다른 레이어를 켤 수 있습니다)",
  "ov.graph.hos_badge": "적대 {val}",
  "ov.graph.leg_lover_pub": "공개 연인 (굵은 실선❤️)",
  "ov.graph.leg_lover_sec": "비밀 연인 (분홍 점선)",
  "ov.graph.leg_crush": "짝사랑 (점선➔)",
  "ov.graph.leg_wavering": "변심 (보라 물결 점선)",
  "ov.graph.leg_quarrel": "싸우는 중 (주황 번개)",
  "ov.graph.leg_hate": "반감/싫어함 (빨간 번개)",
  "ov.graph.leg_coerced": "협박 중 (초록 점➔)",
  "ov.graph.leg_submit": "복종 (청록➔)",
  "ov.graph.leg_friend": "친구", // [UI]
  "ov.graph.leg_ex": "전 연인 (긴 점선)",
  "ov.graph.leg_lean": "신체 함락 (분홍 물결➔)",
  "ov.graph.focus_title": "🎯 【{name}】 현재 레이어 연결 상세 (총 {n}개 연결선)",
  "ov.graph.btn_edit_char": "👤 이 캐릭터 편집으로 이동 ↗",
  "ov.graph.focus_empty": "이 캐릭터는 현재 선택된 레이어에 연결선이 없습니다. 상단에서 더 많은 레이어를 켜서 확인하세요.",
  "ov.graph.focus_switch_tip": "클릭하여 이 대상으로 포커스 전환",
  "ov.graph.mode_badge_hero": "🎀 전용 뷰: 히로인 동성 친밀도 (메인 뷰 레이어 스위치에 영향 없음)",
  "ov.graph.mode_badge_man": "🧑 전용 보기: 하숙인 간 적대 상세 (낮은 적대는 흐리게 표시, 메인 스위치와 독립)", // [UI]
  "ov.graph.leg_hos_mid": "중간 적대 (50–79)",
  "ov.graph.leg_hos_high": "높은 적대 (≥80)",
  "ov.graph.leg_m2pc": "주인공 호감",
  "ov.graph.leg_hos_low": "경미한 적대 (1–49, 흐림)", // [UI]
  "ov.graph.layer_dev": "💗 개발도", // [UI]
  "ov.graph.leg_dev_20": "개발도 20–59", // [UI]
  "ov.graph.leg_dev_60": "개발도 60–99", // [UI]
  "ov.graph.leg_dev_100": "개발도 100", // [UI]
  "ov.graph.leg_m2pc_wary": "주인공 반감 (-1~-39)", // [UI]
  "ov.graph.leg_m2pc_hate": "주인공 싫어함 (≤-40)", // [UI]

  // ui_tab0_charts
  "ov.chart.kpi_children_sub": "역대 출산 자녀 {n}명",
  "ov.chart.no_record": "기록 없음",
  "ov.chart.preg_title": "🤰 혈통 판도 및 임신 현황 요약 (조기 생부 후보 · 위험일 리스크)", // [UI]
  "ov.chart.preg_days_prog": "임신 {d} / 14일",
  "ov.chart.preg_mismatch": "⚠️ 아버지 오인 / 은폐",
  "ov.chart.preg_children_n": "출산 {n}",
  "ov.chart.preg_bloodline": "👶 역대 자녀 생부 분포",
  "ov.chart.preg_unaware": "미인지",
  "ov.chart.rivalry_title": "⚔️ 히로인 쟁탈전 (선두주자 vs. 도전자 및 NTR 진행도)",
  "ov.chart.rivalry_empty": "현재 뚜렷한 경쟁자 없음",
  "ov.chart.rivalry_surpass": "⚡ 기존 연인 최고 기록 경신 {n}회",
  "ov.chart.rivalry_max_sat": "최고",
  "ov.chart.arena_title": "💪 남성 아레나 (주인공 vs. 하숙인 실력 및 전적 대결)",
  "ov.chart.arena_sort_sex": "관계 수순",
  "ov.chart.arena_sort_org": "절정 유도순",
  "ov.chart.arena_sort_sat": "최고 만족순",
  "ov.chart.arena_sort_cheat": "바람 개입순",
  "ov.chart.arena_th_char": "캐릭터",
  "ov.chart.arena_th_spec": "크기 / 지루",
  "ov.chart.arena_th_power": "기초 능력",
  "ov.chart.arena_th_conq": "연인 / 공략 완료 대상",
  "ov.chart.arena_th_counts": "관계 / 질내사정 / 절정 / 데이트",
  "ov.chart.arena_th_ntr": "바람 개입 / 실신 유도",
  "ov.chart.arena_power_pc": "매{c} 기{s} 은{st}",
  "ov.chart.arena_power_man": "매{c} 기{s} 체{v} 은{st}",
  "ov.chart.arena_counts_fmt": "{sex} / {cr} / {org} / {d}",
  "ov.chart.arena_ntr_fmt": "{ch}회 / {fn}회",
  "ov.chart.m_sex": "관계",
  "ov.chart.m_creampie": "질내사정",
  "ov.chart.m_orgasms": "절정",
  "ov.chart.m_faints": "실신",
  "ov.chart.m_dates": "데이트", // [ORIG]
  "ov.chart.tip_share": "수치: {val} / 합계 {total} ({pct}% 차지)",
  "ov.chart.part_m": "입", // [ORIG]
  "ov.chart.part_b": "가슴", // [ORIG]
  "ov.chart.part_p": "음부", // [ORIG]
  "ov.chart.include_gone": "떠난 캐릭터 포함",
  "ov.chart.swim_title": "📅 일자별 경쟁 마일스톤 스윔레인 (단일 세이브 이벤트 타임라인)",
  "ov.chart.swim_f_first": "💋 첫 키스/첫 경험",
  "ov.chart.swim_f_rel": "💍 연인/고백 거절",
  "ov.chart.swim_f_risk": "💧 위험일 노콘",
  "ov.chart.swim_f_talent": "✨ 후천 소질 각성",
  "ov.chart.swim_f_end": "🏆 출산/엔딩",
  "ov.chart.swim_empty": "현재 선택한 분류에 날짜가 기록된 이벤트가 없습니다",
  "ov.chart.swim_ev_kiss": "첫 키스",
  "ov.chart.swim_ev_sex": "첫 경험",
  "ov.chart.swim_ev_lover": "연인이 됨",
  "ov.chart.swim_ev_reject": "고백 거절됨",
  "ov.chart.swim_ev_danger": "위험일 노콘 질내사정",
  "ov.chart.swim_ev_talent": "후천 소질 각성",
  "ov.chart.swim_ev_child": "출산",
  "ov.chart.swim_ev_end": "루트/엔딩 달성",
  "ov.chart.best_strip_lbl": "최고 만족",
  "ov.chart.best_not_lead": "⚡ 비선두",
  "ov.chart.best_detail_meta": "📍 {room} · 관계:{rel} · 절정 {org} · 실신 {fn} · 질내사정 {cr} · 동시 {tog}",
  "ov.chart.qual_fast_slow": "빠름 {f} / 느림 {s}",
  "ov.chart.swim_f_preg": "🤰 임신 진행",
  "ov.chart.swim_ev_conceived": "수태",
  "ov.chart.swim_ev_preg_known": "임신 인지",
  "ov.chart.swim_ev_preg_ended": "임신 중단",
  "ov.chart.swim_preg_ended_n": "누적 중단 횟수: {n}",
  "ov.chart.swim_multi_title": "{name} · Day {day} (총 {n}건 이벤트)",
  "ov.chart.trend_title": "📈 다중 세이브 일자별 변화 추이 그래프 (읽기 전용 비교)",
  "ov.chart.trend_btn_load": "📂 다중 세이브 불러와 비교",
  "ov.chart.trend_btn_clear": "🗑️ 비교 파일 초기화",
  "ov.chart.trend_hint": "💡 현재 세이브를 최신 시점으로 자동 포함합니다. 우측 상단 버튼을 클릭하거나 여러 날짜의 save_*.json 파일을 이 카드로 드래그하면 일자별 수치 추이 곡선을 그릴 수 있습니다 (현재 편집 중인 세이브는 덮어쓰지 않음).",
  "ov.chart.trend_cur_tag": "[현재]",
  "ov.chart.trend_need_more": "📂 다른 날짜의 save_*.json 파일을 1개 이상 추가로 선택(또는 이 영역에 드래그)하면 일자별 추이 그래프가 생성됩니다",
  "ov.chart.trend_m_h_aff": "🎀 단일 히로인 호감",
  "ov.chart.trend_m_h_dev": "💗 단일 히로인 개발도",
  "ov.chart.trend_m_all_lust": "🔥 전체 히로인 성욕",
  "ov.chart.trend_m_all_parts": "📊 전체 히로인 부위 개발 총합",
  "ov.chart.trend_m_men_hos": "⚔️ 남캐 평균 적대",
  "ov.chart.trend_parse_err": "다음 파일은 유효한 세이브 JSON이 아니므로 건너뛰었습니다: {files}",
  "ov.chart.trend_gran_all": "전체 지점",
  "ov.chart.trend_gran_slot": "동일 시간대 중복 제거",
  "ov.chart.trend_gran_day": "일자별 최종",
  "ov.chart.trend_drawer_sum": "📦 세이브 {n}개 불러옴 ({range})",
  "ov.chart.trend_drawer_shown": "{n}개 지점 표시",
  "ov.chart.trend_drawer_open": "▾ 목록 펼치기",
  "ov.chart.trend_drawer_close": "▴ 목록 접기",
  "ov.chart.trend_leg_hint": "클릭하여 표시 전환 · 🎯 클릭 시 단독 보기",
  "ov.chart.trend_show_all": "↺ 모두 표시",
  "ov.chart.trend_all_hidden": "모든 곡선이 숨겨졌습니다. 상단 범례를 클릭하면 다시 표시됩니다",
  "ov.chart.trend_gran_need_more": "현재 시간 단위로 집계한 결과 시점이 1개뿐입니다. 「전체 지점」 또는 「동일 시간대 중복 제거」로 변경하거나 다른 날짜의 세이브를 불러오세요",
  "ov.chart.swim_only_active": "이벤트 있는 히로인만 표시", // [UI]
  "ov.chart.view_rivalry": "⚔️ 경쟁 및 페이스", // [UI]
  "ov.chart.view_body": "🤰 혈통·리스크·암면", // [UI]
  "ov.chart.view_timeline": "📈 타임라인 및 추이", // [UI]
  "ov.chart.rec_mode_lbl": "집계 시점:", // [UI]
  "ov.chart.rec_mode_vol": "주관·합의", // [UI]
  "ov.chart.rec_mode_vol_tip": "히로인이 자각하고 합의한 기억만으로 집계 (무자각·강요 및 이면 정보 숨김)", // [UI]
  "ov.chart.rec_mode_all": "전체 실적", // [UI]
  "ov.chart.rec_mode_all_tip": "수면·만취 무자각 및 강요를 포함한 모든 실제 기록으로 집계", // [UI]
  "ov.chart.rec_badge_vol": "주관·합의", // [UI]
  "ov.chart.rec_badge_all": "전체 실적 (무자각·강요 포함)", // [UI]
  "ov.chart.first_mismatch_badge": "기억·실제 불일치", // [UI]
  "ov.chart.first_tip_aware": "주관 기억", // [UI]
  "ov.chart.first_tip_all": "실제 기록", // [UI]
  "ov.chart.mom_surging": "🔥 최근 빈번", // [UI]
  "ov.chart.mom_warming": "⚡ 최근 활발", // [UI]
  "ov.chart.mom_cooling": "❄️ 며칠간 미접촉", // [UI]
  "ov.chart.pair_avg_fmt": "{n}회 · 평균 {avg}절정", // [UI]
  "ov.chart.tt_vol_line": "주관·합의: {s}회 · {o}절정 (평균 {avg}) · 최고 {sat}", // [UI]
  "ov.chart.tt_all_line": "전체 실적: {s}회 · {o}절정(평균 {avg}) · 최고 {sat}", // [UI]
  "ov.chart.tt_mom_line": "기간: D{fd}~D{ld} (최근: D{ld})", // [UI]
  "ov.chart.tt_noncon_line": "무자각·비자발: 수면 {s} · 만취 {d} · 강요 {f}", // [UI]
  "ov.chart.tt_first_gap": "실제 첫 관계는 Day {ad}(무자각), 히로인의 주관 기억상 첫 관계는 Day {wd}", // [UI]
  "ov.chart.eff_title": "⚡ 히로인×상대 효율 비교 및 분포", // [UI]
  "ov.chart.eff_sub_table": "⚡ 효율·만족", // [UI]
  "ov.chart.eff_sub_bars": "📊 총량 누적 막대", // [UI]
  "ov.chart.eff_filter_all": "전체 ({n})", // [UI]
  "ov.chart.eff_sort_hero": "히로인순", // [UI]
  "ov.chart.eff_sort_avg": "회당 절정순", // [UI]
  "ov.chart.eff_sort_sex": "횟수순", // [UI]
  "ov.chart.eff_sort_sat": "최고 만족순", // [UI]
  "ov.chart.eff_sort_wanted": "질내사정 갈망률", // [UI]
  "ov.chart.eff_sort_cheat": "바람 비율순", // [UI]
  "ov.chart.eff_th_sex": "횟수", // [UI]
  "ov.chart.eff_th_avg_org": "회당 절정", // [UI]
  "ov.chart.eff_th_best": "최고 만족", // [UI]
  "ov.chart.eff_th_wanted_cheat": "갈망 / 바람", // [UI]
  "ov.chart.eff_th_insight": "상승세 및 격차", // [UI]
  "ov.chart.eff_org_total": "누적 {o}절정", // [UI]
  "ov.chart.eff_cw_short": "갈망", // [UI]
  "ov.chart.eff_ch_short": "바람", // [UI]
  "ov.chart.tag_low_vol_high_eff": "⚡ 단발 고효율", // [UI]
  "ov.chart.tag_high_vol_low_eff": "📉 다회·저효율", // [UI]
  "ov.chart.arena_sort_avg": "회당 절정순", // [UI]
  "ov.chart.arena_th_eff": "단발 실력 (평균 / 최고)", // [UI]
  "ov.chart.arena_org_unit": "절정/회", // [UI]
  "ov.chart.arena_best_partner": "최고 궁합:", // [UI]
  "ov.chart.arena_noncon_fmt": "비자발: 무자각 {u} / 강요 {f}", // [UI]
  "ov.chart.arch_quality": "🔥 단발 실력파", // [UI]
  "ov.chart.arch_volume": "🌊 다수 공략형", // [UI]
  "ov.chart.arch_devoted": "💎 집중 공략형", // [UI]
  "ov.chart.arch_stealth": "🕶️ 은밀·강행파", // [UI]
  "ov.chart.arch_balanced": "⚖️ 균형형", // [UI]
  "ov.chart.badge_mem_diff": "기억 상이", // [UI]
  "ov.chart.badge_first_unaware": "첫회 무자각", // [UI]
  "ov.chart.tt_first_gap_none": "실제 첫 관계는 Day {ad}(무자각), 이 상대와의 자각된 관계 기억이 없습니다", // [UI]
  "ov.chart.tip_first_sex_mark": "이 상대는 해당 히로인의 첫 경험 상대입니다 (Day {d})", // [UI]
  "ov.chart.nc_sleep": "수면 {n}", // [UI]
  "ov.chart.nc_drunk": "만취 {n}", // [UI]
  "ov.chart.nc_unaware": "무자각 {n}", // [UI]
  "ov.chart.nc_forced": "강요 {n}", // [UI]
  "ov.chart.tip_noncon_badge": "무자각·비자발 기록", // [UI]
  "ov.chart.tip_noncon_note": "수면·만취는 무자각, 강요는 비자발 행위로 「자각·비강요」 모드에서는 효율 집계에서 제외됩니다.", // [UI]
  "ov.chart.tip_mom_surging": "최근 기록 {n}건이 최근 3일에 집중되어 있습니다 ({list}; 기간 D{fd}~D{ld}).", // [UI]
  "ov.chart.tip_mom_warming": "최근 3일 이내 친밀한 상호작용 있음 (최근 기록: {list}; 기간 D{fd}~D{ld}).", // [UI]
  "ov.chart.tip_mom_cooling": "과거 여러 차례 또는 높은 만족도 기록이 있으나 마지막 관계(Day {ld}) 이후 {days}일간 상호작용이 없습니다.", // [UI]
  "ov.chart.tip_low_vol_high_eff": "해당 히로인의 최다 횟수 상대보다 횟수는 적지만 회당 평균 절정 효율이 크게 앞섭니다.", // [UI]
  "ov.chart.tip_high_vol_low_eff": "해당 히로인과 가장 많이 관계를 맺었으나 회당 평균 절정 수는 다른 고효율 상대에게 크게 뒤처집니다.", // [UI]
  "ov.chart.arch_quality_tip": "회당 평균 절정(2.5 이상) 또는 최고 만족도에서 전체 상위권입니다.", // [UI]
  "ov.chart.arch_volume_tip": "3명 이상의 히로인을 공략하며 누적 횟수가 많은 다수 공략형입니다.", // [UI]
  "ov.chart.arch_devoted_tip": "1~2명의 히로인에게 집중되어 있으며 연인 또는 신체 함락 관계를 형성했습니다.", // [UI]
  "ov.chart.arch_stealth_tip": "전체 관계 중 무자각(수면·만취) 및 강요 비율이 40% 이상입니다.", // [UI]
  "ov.chart.arch_balanced_tip": "횟수, 대상 수, 단발 효율이 고르게 분포된 균형형입니다.", // [UI]
  "ov.chart.rec_item_fmt": "D{d} ({o}절정·{sat})", // [UI]
  "ov.chart.tt_recent_line": "최근 기록 {n}건: {list}", // [UI]
  "ov.chart.preg_active_count": "임신 중 {n}명", // [UI]
  "ov.chart.preg_alert_count": "⚠️ 오인 경보 {n}", // [UI]
  "ov.chart.preg_none_active": "현재 임신 중인 히로인이 없습니다.", // [UI]
  "ov.chart.preg_cday_fmt": "임신일 D{d}", // [UI]
  "ov.chart.preg_st_known_ok": "✅ 인지 일치", // [UI]
  "ov.chart.preg_st_known_ok_tip": "임신을 자각했으며 인식하는 아버지가 실제 생부와 일치합니다.", // [UI]
  "ov.chart.preg_st_known_mis_tip": "임신을 자각했으나 인식하는 아버지가 실제 생부와 다르거나 불명입니다.", // [UI]
  "ov.chart.preg_st_likely_ok": "🔮 일치 예상", // [UI]
  "ov.chart.preg_st_likely_ok_tip": "아직 미자각(7일 미만). 임신 당일의 자각된 위험일 노콘 기록(질내·외사정 포함)상 자각 후 실제 생부를 맞힐 가능성이 높습니다.", // [UI]
  "ov.chart.preg_st_likely_mis": "⚠️ 경보: 생부 오인 가능성 높음", // [UI]
  "ov.chart.preg_st_likely_mis_tip": "미자각 상태. 임신 창구 내 자각한 노콘 상대(질내·외사정 포함)에 실제 생부가 없어 다른 사람을 아버지로 오인할 가능성이 높습니다.", // [UI]
  "ov.chart.preg_st_likely_amb": "🔮 복수 후보 대기", // [UI]
  "ov.chart.preg_st_likely_amb_tip": "미자각 상태. 임신 창구 내 자각된 노콘 상대(질내·외사정 포함)가 여러 명 있어 자각 시 복수 후보(불명)로 판정될 전망입니다.", // [UI]
  "ov.chart.preg_st_likely_unk": "❓ 생부 불명 예상", // [UI]
  "ov.chart.preg_st_likely_unk_tip": "미자각 상태. 임신 창구 내 자각된 노콘 기록이 없어(무자각 임신 또는 전원 콘돔 사용) 자각 시 아버지 불명으로 판정될 전망입니다.", // [UI]
  "ov.chart.preg_pred_lbl": "자각 시 예상 아버지", // [UI]
  "ov.chart.preg_pred_sec_lbl": "이전 위험일 보조 후보", // [UI]
  "ov.chart.preg_pred_none": "불명 (자각 기록 없음)", // [UI]
  "ov.chart.preg_ev_primary": "임신 당일 자각 노콘 (질내/외사정)", // [UI]
  "ov.chart.preg_ev_secondary": "임신 전후 1~3일 자각 노콘 (예비)", // [UI]
  "ov.chart.preg_ev_unaware": "기간 내 무자각 질내사정", // [UI]
  "ov.chart.preg_unaw_note": "기간 내 무자각 질내사정 {n}건: {list}", // [UI]
  "ov.chart.preg_log_unaware": "무자각", // [UI]
  "ov.chart.preg_at_risk_lbl": "⚡ 미임신이나 최근 7일 위험일 노콘 질내사정 있음:", // [UI]
  "ov.chart.preg_calm_summary": "그 외 {n}명은 미임신이며 최근 7일간 위험일 질내사정 기록 없음", // [UI]
  "ov.chart.danger_scope_7d": "최근 7일·임신창", // [UI]
  "ov.chart.danger_scope_all": "전체 누적", // [UI]
  "ov.chart.danger_unaw_badge": "무자각 {u}", // [UI]
  "ov.chart.blood_no_children": "아직 출산한 자녀 기록이 없습니다.", // [UI]
  "ov.chart.blood_raised_by": "양부: {who}", // [UI]
  "ov.chart.parts_matrix_title": "💗 부위 개발 가로 비교 매트릭스 (★ 민감 소질 · 헤더 클릭 정렬)", // [UI]
  "ov.chart.parts_sort_hint": "입/가슴/음부/총 개발도/민감 부위 헤더를 클릭해 정렬", // [UI]
  "ov.chart.parts_sort_reset": "정렬 초기화", // [UI]
  "ov.chart.parts_th_total": "총 개발도", // [UI]
  "ov.chart.parts_th_sens": "민감 부위", // [UI]
  "ov.chart.parts_th_acts": "누적 행위 기록", // [UI]
  "ov.chart.parts_sens_star_tip": "해당 부위에 민감 소질을 보유하고 있습니다 (쾌감 누적 배율 상승).", // [UI]
  "ov.chart.parts_trait_sens": "민감 체질", // [UI]
  "ov.chart.parts_trait_dull": "약간 둔함", // [UI]
  "ov.chart.act_missionary": "정상위", // [UI]
  "ov.chart.act_cowgirl": "기승위", // [UI]
  "ov.chart.act_doggy": "후배위", // [UI]
  "ov.chart.act_breast": "가슴 애무", // [HOLD]
  "ov.chart.act_finger": "손가락 애무", // [HOLD]
  "ov.chart.act_cunni": "커닐링구스", // [HOLD]
  "ov.chart.act_blowjob": "펠라", // [UI]
  "ov.chart.act_paizuri": "파이즈리", // [HOLD]
  "ov.chart.act_handjob": "핸드잡", // [UI]
  "ov.chart.act_kiss": "키스", // [UI]
  "ov.chart.eff_sub_rhythm": "💓 페이스·한계", // [UI]
  "ov.chart.rhy_sort_tog": "평균 동시절정", // [UI]
  "ov.chart.rhy_sort_faint": "평균 실신", // [UI]
  "ov.chart.rhy_sort_cr": "평균 질내사정", // [UI]
  "ov.chart.rhy_sort_fast": "빠른 절정", // [UI]
  "ov.chart.rhy_th_together": "동시 절정", // [UI]
  "ov.chart.rhy_th_faints": "실신 횟수", // [UI]
  "ov.chart.rhy_th_creampie": "질내사정 / 요청", // [UI]
  "ov.chart.rhy_th_climax": "빠름 / 느림 절정", // [UI]
  "ov.chart.rhy_avg_fmt": "평균 {v}/회", // [UI]
  "ov.chart.rhy_avg_short": "평균 {v}", // [UI]
  "ov.chart.rhy_cr_short": "질내사정", // [UI]
  "ov.chart.rhy_pace_fast": "빠름 {pct}%", // [UI]
  "ov.chart.rhy_pace_slow": "느림 {pct}%", // [UI]
  "ov.chart.tip_cw_note": "사정 전 히로인이 질내사정을 요청한 횟수 (상대가 외사정하거나 콘돔을 유지할 수도 있습니다).", // [UI]
  "ov.chart.tip_climax_pace": "빠름/느림은 절정 순간 남성의 피스톤 템포를 뜻합니다(빠를수록 남성도 빨리 사정에 가까워짐). 키스나 애무로도 절정할 수 있어 합계는 총 절정 수와 다를 수 있습니다.", // [UI]
  "ov.chart.arena_acts_badge": "누적 행위 성향", // [UI]
  "ov.chart.danger_title": "🩸 위험일 피임 성향 및 임신 리스크 집계 (질내/외사정/콘돔 비교)", // [UI]
  "ov.chart.danger_v_actors": "남성별 피임 성향", // [UI]
  "ov.chart.danger_th_total": "위험일 합계", // [UI]
  "ov.chart.danger_th_inside": "노콘 질내사정 (대상별)", // [UI]
  "ov.chart.danger_th_outside": "외사정", // [UI]
  "ov.chart.danger_th_condom": "콘돔", // [UI]
  "ov.chart.danger_th_profile": "행동·리스크 판정", // [UI]
  "ov.chart.danger_nonlover_short": "비연인", // [UI]
  "ov.chart.danger_already_preg": "이미 임신", // [UI]
  "ov.chart.danger_pair_th_cond": "임신 조건·관계", // [UI]
  "ov.chart.danger_pair_th_ways": "위험일 행위 내역", // [UI]
  "ov.chart.danger_pair_th_tier": "리스크 등급", // [UI]
  "ov.chart.danger_w_in": "질내 {n}", // [UI]
  "ov.chart.danger_w_out": "외사정 {n}", // [UI]
  "ov.chart.danger_w_con": "콘돔 {n}", // [UI]
  "ov.chart.danger_tier_high": "🔴 고위험", // [UI]
  "ov.chart.danger_tier_mid": "🟠 중위험", // [UI]
  "ov.chart.danger_tier_low": "🟢 저위험", // [UI]
  "ov.chart.danger_tier_off": "⚪ 임신 꺼짐", // [UI]
  "ov.chart.danger_tag_unaware_risk": "무자각 질내사정", // [UI]
  "ov.chart.danger_tag_unaware_risk_tip": "히로인이 무자각인 상태에서 위험일 노콘 질내사정을 하여 생부 오인이나 불명의 주요 원인이 됩니다.", // [UI]
  "ov.chart.danger_tag_nonlover_risk": "비연인 노콘 리스크", // [UI]
  "ov.chart.danger_tag_nonlover_risk_tip": "현재 연인이 아닌 히로인에게 위험일 노콘 질내사정을 했습니다.", // [UI]
  "ov.chart.danger_tag_raw_inside": "노콘 질내사정 선호", // [UI]
  "ov.chart.danger_tag_raw_inside_tip": "위험일 행위의 70% 이상이 노콘 질내사정입니다.", // [UI]
  "ov.chart.danger_tag_condom_pref": "콘돔 피임 선호", // [UI]
  "ov.chart.danger_tag_condom_pref_tip": "위험일 노콘 질내사정 없이 주로 콘돔으로 피임합니다.", // [UI]
  "ov.chart.danger_tag_pullout_pref": "노콘·외사정 선호", // [UI]
  "ov.chart.danger_tag_pullout_pref_tip": "위험일에 콘돔은 쓰지 않지만 외사정으로 임신을 피합니다.", // [UI]
  "ov.chart.danger_tag_cautious": "부분 피임", // [UI]
  "ov.chart.danger_tag_cautious_tip": "위험일의 절반 이상은 외사정이나 콘돔을 쓰지만 가끔 질내사정도 합니다.", // [UI]
  "ov.chart.danger_tag_mixed": "혼합형", // [UI]
  "ov.chart.danger_tag_mixed_tip": "위험일에 노콘 질내사정과 피임 행위가 혼재되어 있습니다.", // [UI]
  "ov.chart.dark_title": "🕵️ 암면 행위 및 기억 격차 상세 내역 (대상별 비교)", // [UI]
  "ov.chart.dark_empty": "현재 무자각 침해, 강요, 바람, 금전 거래 또는 기억 격차 기록이 없습니다.", // [UI]
  "ov.chart.dark_sum_unaware": "무자각 {n}회", // [UI]
  "ov.chart.dark_sum_forced": "강요 {n}회", // [UI]
  "ov.chart.dark_sum_cheat": "바람 {n}회", // [UI]
  "ov.chart.dark_sum_paid": "금전 거래 {n}회", // [UI]
  "ov.chart.dark_th_unaware": "무자각 및 누락 내역", // [UI]
  "ov.chart.dark_th_forced": "강요·협박", // [UI]
  "ov.chart.dark_th_cheat": "바람 대상 상세", // [UI]
  "ov.chart.dark_th_paid": "금전 거래·약속 위반", // [UI]
  "ov.chart.dark_single_actor": "단일 대상", // [UI]
  "ov.chart.dark_multi_actor": "{n}명 분산", // [UI]
  "ov.chart.dark_cheat_single": "총 {t}회 · 단일 대상", // [UI]
  "ov.chart.dark_cheat_multi": "총 {t}회 · {n}명 분산", // [UI]
  "ov.chart.dark_gap_prefix": "주관 누락", // [UI]
  "ov.chart.dark_gap_sex": "{n}회", // [UI]
  "ov.chart.dark_gap_cr": "질내 {n}", // [UI]
  "ov.chart.dark_gap_org": "절정 {n}", // [UI]
  "ov.chart.dark_gap_tog": "동시절정 {n}", // [UI]
  "ov.chart.dark_paid_fmt": "금전 거래 {n}", // [UI]
  "ov.chart.dark_holed_fmt": "구멍 난 콘돔 {n}", // [UI]
  "ov.chart.dark_outside_prom": "외사정 약속 기록", // [UI]
  "ov.chart.dark_outside_prom_n": "외사정 약속 {n}", // [UI]
  "ov.chart.dark_outside_prom_tip": "외사정을 약속한 기록 횟수 (pairs.*.n.outside_promised).", // [UI]
  "ov.chart.causal_title": "⚡ 세이브 간 주요 변동 및 관련 기록", // [UI]
  "ov.chart.causal_hint": "💡 인접 세이브 간의 관계 변화, 호감/개발/성욕 급변, 임신/소질 마일스톤을 자동 추출하여 해당 구간의 약물/향, 행위 횟수, 무자각/강요 기록과 교차 대조합니다.", // [UI]
  "ov.chart.causal_f_all": "전체 변동", // [UI]
  "ov.chart.causal_f_major": "중요·관계 변화", // [UI]
  "ov.chart.causal_f_drugs": "약물·향 개입", // [UI]
  "ov.chart.causal_ord_asc": "↑ 오래된 순", // [UI]
  "ov.chart.causal_ord_desc": "↓ 최신 순", // [UI]
  "ov.chart.causal_empty": "현재 필터 조건에서 인접 세이브 간 유의미한 변동이 감지되지 않았습니다.", // [UI]
  "ov.chart.causal_drug_badge": "💊 구간 약물 {n}회", // [UI]
  "ov.chart.causal_ev_count": "{n}건 변동", // [UI]
  "ov.chart.causal_likely": "동기간 기록", // [UI]
  "ov.chart.causal_ev_preg_start": "임신 성립 (실제 생부: {who})", // [UI]
  "ov.chart.causal_ev_preg_known": "임신 자각 (실제: {by} · 인식: {bel})", // [UI]
  "ov.chart.causal_ev_body_lean": "신체 함락 대상이 {who}(으)로 전환", // [UI]
  "ov.chart.causal_ev_lodge": "{who}의 방으로 동거 입주", // [UI]
  "ov.chart.causal_ev_own_room": "거주 방이 「{room}」(으)로 변경", // [UI]
  "ov.chart.causal_ev_talent": "새 후천 소질 획득:", // [UI]
  "ov.chart.causal_ev_sex_burst": "친밀 행위 +{n}회 급증", // [UI]
  "ov.chart.causal_ev_hos": "평균 적대치", // [UI]
  "ov.chart.causal_c_unaware": "무자각 +{n}", // [UI]
  "ov.chart.causal_c_forced": "강요 +{n}", // [UI]
  "ov.chart.causal_c_cheat": "바람 +{n}", // [UI]
  "ov.chart.causal_c_sex": "행위 +{n}", // [UI]
  "ov.chart.causal_c_cr": "질내 +{n}", // [UI]
  "ov.chart.causal_c_date": "데이트 +{n}", // [UI]
  "ov.chart.tt_exp_line": "경험: {s}회 · {o}절정 (평균 {avg}) · 최고 {sat}",
  "ov.chart.tt_mem_fallback": "기억에 남는 기록: {item}",
  "ov.chart.tab_body_alert_tip": "현재 임신 {p}명 · 생부 오인 경고 {a}건 (클릭하여 상세 확인)",
  "ov.chart.preg_ovul_tag": "💊 배란유발제",
  "ov.chart.preg_ovul_tip": "수태일 부근에 배란유발제 또는 비위험일 자각 질내사정 기록이 있습니다. 7일차 인지 시에도 당시 자각 질내사정 상대가 생부 후보가 됩니다.",
  "ov.chart.preg_drugged_lbl": "💊 미임신이지만 현재 약효 중:",
  "ov.chart.danger_pm_logged": "🩸 위험일 기록 기준",
  "ov.chart.danger_pm_potential": "🔮 잠재 고위험 예측",
  "ov.chart.danger_potential_hint": "💡 미임신 히로인의 임신 체질, 현재 약효(배란유발제/미약), 개발도 및 현 하숙인의 플레이 성향을 종합한 정성적 요약입니다 (위험 등급에 마우스를 올리면 요인 상세 표시).",
  "ov.chart.danger_potential_empty": "현재 잠재 위험 기준에 해당하는 미임신 조합이 없습니다.",
  "ov.chart.danger_pair_th_state": "현재 상태 및 기록",
  "ov.chart.danger_no_log_prewarn": "위험일 기록 없음 (사전 경고)",
  "ov.chart.danger_tier_extreme": "🔥 초고위험",
  "ov.chart.danger_tip_pos": "위험 상승 요인",
  "ov.chart.danger_tip_neg": "위험 완화 요인",
  "ov.chart.danger_tip_basis": "※ 현재 세이브 수치, 약효 상태, 캐릭터 성향 및 기록을 바탕으로 한 참고 요약입니다.",
  "ov.chart.rf_fert_certain": "확정 임신 체질",
  "ov.chart.rf_fert_high": "높은 임신율",
  "ov.chart.rf_potent": "정력 강함",
  "ov.chart.rf_ovul": "💊 배란유발제 적용",
  "ov.chart.rf_aphro": "💖 미약 적용 중",
  "ov.chart.rf_sleep_drug": "💤 수면제 적용 중",
  "ov.chart.rf_dev_full": "고개발 (높은 허용)",
  "ov.chart.rf_dev_mid": "중고개발 (방어 완화)",
  "ov.chart.rf_aff_high": "높은 호감도 (≥60)",
  "ov.chart.rf_lust_high": "높은 성욕 (≥70)",
  "ov.chart.rf_drunk": "만취 상태",
  "ov.chart.rf_creampie_lover": "질내사정 선호 소질",
  "ov.chart.rf_danger_heat": "위험일 흥분",
  "ov.chart.rf_chastity_easy": "개방적 정조",
  "ov.chart.rf_chastity_guard": "정조 방어선 (연인만)",
  "ov.chart.rf_rough": "격렬한 성향 (경계 돌파)",
  "ov.chart.rf_gentle": "다정함 완화 (피임 성향)",
  "ov.chart.rf_body_approach": "신체 우선 공략",
  "ov.chart.rf_night_raid": "야습 소질",
  "ov.chart.rf_ply_drink": "술 권유 소질",
  "ov.chart.rf_holed": "최근 구멍난 콘돔 기록",
  "ov.chart.rf_nonlover": "비연인 리스크",
  "ov.chart.rf_raw_in": "위험일 노콘 질내사정 {n}회",
  "ov.chart.rf_unaware_in": "무자각 질내사정 {u}회",
  "ov.chart.rf_outside_only": "현재까지 외사정만 기록",
  "ov.chart.rf_condom_only": "현재까지 콘돔 착용만 기록",
  "ov.chart.danger_scope_live": "⏱️ 현재 세이브 상태",
  "ov.chart.danger_wl_toggle": "친밀 해금 히로인만 (화이트리스트)",
  "ov.chart.danger_wl_tip": "체험판 기본 화이트리스트는 친밀 행위가 해금된 히로인({names})만 포함해 미해금 캐릭터의 오경보를 방지합니다(세이브에 실제 기록이 있으면 자동 포함). 체크 해제 시 전체 표시.",
  "ov.chart.danger_wl_excluded": "🔒 체험판 화이트리스트로 미해금 {n}명 제외됨: {names} (우측 상단 체크 해제 시 전체 표시)",
  "ov.chart.danger_wl_non_badge": "🔒 화이트리스트 외",
  "ov.chart.danger_wl_non_tip": "이 히로인은 현재 체험판 친밀 해금 화이트리스트 외(실제 기록 없음)로, 체험판에서 친밀 행위가 미구현일 수 있습니다.",
  "ov.chart.act_oral": "펠라", // [HOLD]
  "ov.chart.preg_candidates_lbl": "추정 친부 후보", // [UI]
  "ov.chart.trend_solo_tip": "이 선만 단독 표시 (다시 클릭하면 전체 표시)",

  // ui_tab1_dynamic
  "tab1.rel_matrix.btn_anchor": "🧭 위험일 (수동)", // [UI]
  "tab1.rel_matrix.btn_cal": "🌙 위험일 조정", // [UI]
  "tab1.rel_matrix.th_hero": "히로인 ＼ 대상",
  "tab1.rel_matrix.owed_tag": "체납{val}",
  "tab1.rel.public_suffix": " (공개)",
  "tab1.rel.secret_suffix": " (비밀)",
  "tab1.rel.hate_deep": "싫어함",
  "tab1.rel.hate_mild": "반감",
  "tab1.rel.tag_avoid": "😨 공포({days}일)",
  "tab1.rel.tag_public": "공개", // [ORIG]
  "tab1.rel.tag_was_lover": "연애 경험", // [UI]
  "tab1.rel.tag_disdain": "경멸",
  "tab1.rel.tag_foul": "약속 위반",
  "tab1.rel.tag_cheat_open": "담판",
  "tab1.rel.tag_confessed": "실토",
  "tab1.rel.tag_dumped": "차였다", // [ORIG]
  "tab1.samesex.hero_title": "👭 히로인 간 친밀도 매트릭스 (수정 시 양방향 자동 동기화)",
  "tab1.samesex.th_man": "하숙인 ＼ 관계 항목",
  "tab1.samesex.th_mood": "자체 기분",
  "tab1.samesex.th_aff_pc": "【{name}】 호감",
  "tab1.samesex.th_hos": "【{name}】 적대치",
  "tab1.samesex.flag_gave_up": "포기함",
  "tab1.pc.card_title": "👤 {name} — 능력 및 자산 관리",
  "tab1.pc.condoms_tip": "휴대 수량 (0이 되면 사용 불가, 내 방으로 돌아가면 자동으로 2개로 보충)",
  "tab1.pc.rel_card_title": "🎀 【{name}】의 주인공에 대한 관계",
  "tab1.hero.card_title": "🎀 {name} — 동적 생리 상태 및 소질",
  "tab1.hero.design_modal_title": "🎛️ 【{name}】 선천 성격 및 선천 소질 설정",
  "tab1.hero.ro_empty": "없음 / 미설정 (비어 있음)",
  "tab1.hero.ro_tip": "읽기 전용 표시: 세부 조정은 「🧪 고급 항목」으로 이동하거나, 이 탭 우측의 「🧪 상황 시나리오」 자동 동기화 설정을 이용하세요", // [UI]
  "tab1.hero.detected_talent": "{id} [세이브 감지]",
  "tab1.hero.money_daily": "소지금 (매일 고정 +{inc})",
  "tab1.hero.finance_tip": "클릭하여 소지금, 빌린 돈 및 오늘 체납 설정 펼치기/접기",
  "tab1.hero.owed_lbl": "누적 빌린 돈",
  "tab1.hero.owed_tip": "빌린 돈과 생활비 체납이 누적된 총 차입액",
  "tab1.hero.unpaid_lbl": "오늘 체납 생활비",
  "tab1.hero.unpaid_tip": "당일 아침에 마련하지 못한 생활비 부족분",
  "tab1.hero.btn_cal_danger": "위험일 조정 및 수동 보정 창 열기", // [UI]
  "tab1.hero.father_unset": "미설정/불명",
  "tab1.hero.preg_btn_on": "🤰 임신 {days}일 · 생부: {father} ▸",
  "tab1.hero.btn_none_fold": "없음 ▸",
  "tab1.hero.preg_days": "임신 일수",
  "tab1.hero.preg_stage_tip": "7일 배 부름(인지) · 14일 출산",
  "tab1.hero.preg_stage_hint": "⏱️ 단계 참고: 7일 배 부름(인지) · 14일 출산",
  "tab1.hero.preg_flags": "임신 인지 태그",
  "tab1.hero.preg_by": "실제 생부",
  "tab1.hero.preg_believes": "인식하는 아버지",
  "tab1.hero.preg_raised_by": "명의상 양부",
  "tab1.hero.parts_tip": "클릭하여 입/가슴/음부 개발 레벨 및 민감 소질 조정 (★는 민감 소질 보유 의미)",
  "tab1.hero.parts_sens_lbl": "민감 소질 개발",
  "tab1.hero.parts_lbl": "부위 개발도 Lv",
  "tab1.hero.parts_mouth": "입 개발 Lv",
  "tab1.hero.parts_breast": "가슴 개발 Lv",
  "tab1.hero.parts_pussy": "음부 개발 Lv",
  "tab1.hero.lbl_finance": "재정 상태",
  "tab1.hero.lbl_fertility": "임신하기 쉬운 정도", // [ORIG]
  "tab1.hero.lbl_danger_cal": "위험일 조정", // [UI]
  "tab1.hero.lbl_preg": "임신 상태",
  "tab1.hero.tip_preg": "클릭하여 임신 일수, 인지 태그 및 부모 정보 펼치기/접기",
  "tab1.hero.tip_loneliness": "연인의 변심 및 흔들림에 영향을 주며, 만나거나 함께 시간을 보내거나 「함께 자기」로 낮출 수 있음",
  "tab1.hero.lbl_spite": "토라짐/냉전 일수",
  "tab1.hero.lbl_heartbroken": "침울/우울 일수",
  "tab1.hero.tip_heartbroken": "실연 또는 차인 후 침울/우울 상태 남은 일수 (기간 중 「위로」 상호작용 가능)",
  "tab1.hero.lbl_self_flags": "실시간 상태 태그",
  "tab1.hero.tip_self_flags": "클릭하여 실시간 상태 태그 펼치기/접기",
  "tab1.hero.lbl_acq_talents": "후천 소질",
  "tab1.hero.tip_acq_talents": "클릭하여 이벤트로 획득한 후천 소질 펼치기/접기",
  "tab1.hero.rel_card_title": "💞 {actor}와의 관계",
  "tab1.hero.tip_hate": "hate 상태에서: >-40은 반감, ≤-40은 싫어함",
  "tab1.hero.tip_avoid": "현재 일수 이상일 때 「공포/피하는 중」 상태 표시",
  "tab1.hero.intel_unknown": "알 수 없는 사건",
  "tab1.hero.btn_del_intel": "제거",
  "tab1.man.card_title": "🧑 {name} — 동적 상태 및 목표",
  "tab1.man.design_modal_title": "🎛️ 【{name}】 성격, 능력 및 소질 설정", // [HOLD]
  "tab1.man.lbl_target": "현재 목표",
  "tab1.man.tip_owed": "방세가 필요하지만 자금이 부족할 때 누적되는 장부상 미납금",
  "tab1.man.finance_tip": "클릭하여 소지금 및 빌린 돈 설정 펼치기/접기",
  "tab1.man.tip_drunk": "취했을 때 주변에 다른 사람이 있으면 비밀 관계가 유출되기 쉬움",
  "tab1.man.lbl_flags": "상태 태그",
  "tab1.man.flags_tip": "클릭하여 남캐 상태 태그 스위치 펼치기/접기",
  "tab1.man.stats4_btn": "매력 {c} / 기교 {s} / 체력 {v} / 은신 {st} ▸",
  "tab1.man.stats4_lbl": "4대 능력치",
  "tab1.man.held_on": "⚠️ 협박 중 ({about})",
  "tab1.man.held_default": "약점",
  "tab1.man.btn_release": "협박 해제",
  "tab1.man.held_off": "협박 상태 없음",
  "tab1.man.btn_force_hold": "⚡ 협박 중(복종) 상태로 설정",
  "tab1.man.coerce_title": "⚠️ 주인공 협박 및 강요 지시",
  "tab1.man.lbl_held": "협박 상태",
  "tab1.man.tip_held": "협박 중(복종) 상태일 때 남캐는 이별 권유, 여자친구 대여 및 노리기/손 떼기 지시를 확실히 수락합니다",
  "tab1.man.lbl_steer": "강요 노리기 대상",
  "tab1.man.lbl_hands_off": "강요 손 떼기 대상",
  "tab1.man.rel_card_title": "💞 🎀 {name}와의 양방향 관계",
  "tab1.gone_modal.title": "🚪 떠난 남캐 기록 (총 {n}명)",
  "tab1.gone_modal.hint": "💡 아래 남캐는 환상향을 떠났으며 (gone: true), 기록만 보관되고 메인 화면의 관계표, 설정표 및 지도에는 표시되지 않습니다.",
  "tab1.hero.btn_gone_rels": "🚪 떠난 캐릭터 관계 ({n})",
  "tab1.hero.gone_rels_title": "🚪 【{name}】과(와) 떠난 남캐의 과거 관계 ({n}명)",
  "tab1.pc.ap_tip": "초기 상한 5, 체력 상한 등급이 오를 때마다 +1 (E:5 / D:6 / C:7 / B:8 / A:9 / S:10)",
  "tab1.pc.stamina_max_tip": "200마다 등급 상승 및 행동력 상한 증가 (E:1000 / D:1200 / C:1400 / B:1600 / A:1800 / S:2000)",
  "tab1.pc.charm_tip": "호감도 상승, 고백 및 입주 권유 성공률에 영향 (20마다 1등급: E×0.6 / D×0.8 / C×1.0 / B×1.2 / A×1.4 / S×1.6)",
  "tab1.pc.stealth_tip": "엿보기, 야습 및 바람 은폐 능력에 영향 (자물쇠 따기 확률: E:25% / D:50% / C:75% / B~S:100%)",
  "tab1.pc.skill_tip": "상대가 얻는 쾌감 배율에 영향 (20마다 1등급: E×0.8 / D×1.0 / C×1.2 / B×1.4 / A×1.6 / S×1.8). 마사지 시 각 부위 허용 확률에도 영향",
  "tab1.pc.trust_tip": "입주 권유, 칭찬/험담 효과에 영향 (20마다 1등급: E×1.0 / D×1.1 / C×1.2 / B×1.3 / A×1.4 / S×1.5)",
  "tab1.man.lbl_taste": "취향 (好み)",
  "tab1.man.taste_tip": "성격 및 취향 (클릭해 성격 설계 창에서 편집)", // [HOLD]
  "tab1.mood_drop_tip_v14": "규칙: 기분이 40 미만이면 날짜가 넘어갈 때 호감도가 하락합니다",
  "tab1.rel_bar.title": "💞 관계 목록 ({n})", // [UI]
  "tab1.rel_bar.view_list": "📋 목록", // [UI]
  "tab1.rel_bar.view_card": "🃏 카드", // [UI]
  "tab1.rel_bar.collapse_left": "◀ 상태창 접기", // [UI]
  "tab1.rel_bar.expand_left": "▶ 【{name}】 상태 펼치기", // [UI]
  "tab1.rel_tbl.th_target": "대상", // [UI]
  "tab1.rel_tbl.th_f2pc_aff": "여 ➔ 주인공 호감", // [UI]
  "tab1.rel_tbl.th_f2pc_mood": "여 ➔ 주인공 기분", // [UI]
  "tab1.rel_tbl.th_f2m_aff": "여 ➔ 남 호감", // [UI]
  "tab1.rel_tbl.th_f2m_mood": "여 ➔ 남 기분", // [UI]
  "tab1.rel_tbl.th_m2f_aff": "남 ➔ 여 호감", // [UI]
  "tab1.hero.lbl_taste_match": "취향 일치 하숙인", // [UI]
  "tab1.hero.tip_taste_match": "현재 하숙인 중 성격 취향 또는 상황 취향이 이 히로인과 일치하는 대상 (★는 모두 일치 · 마우스 오버 시 확인)", // [UI]
  "tab1.hero.taste_both_tag": "★ 모두 일치", // [UI]

  // ui_tab1_macros
  "macro.exp_banner_html": "⚠️ <strong>[실험적 기능]</strong> 상황 시나리오는 여러 관계, 고급 카운트 및 이벤트 기록을 한 번에 연동 수정하므로 수동으로 되돌리기 어려운 연쇄 영향이 발생할 수 있습니다. <strong>적용 전 반드시 원본 세이브를 백업하세요</strong>. 결과가 기대와 다르면 우측 버튼으로 직전 적용을 즉시 되돌릴 수 있습니다.",
  "macro.btn_undo_empty": "↺ 되돌릴 시나리오 없음",
  "macro.btn_undo_named": "↺ 이전 시나리오 되돌리기 ({name})",
  "macro.confirm_undo": "이전에 적용한 시나리오 「{name}」을(를) 되돌리고 적용 전 상태로 복원하시겠습니까?",
  "macro.btn_go_overview": "📊 총람으로 돌아가 확인 ↗",
  "macro.pick_title": "🎬 적용할 상황 시나리오 선택",
  "macro.item.lover": "💍 연인 관계 성립",
  "macro.item.pregnancy": "🤰 임신",
  "macro.item.ntr_fall": "💔 NTR 함락",
  "macro.item.harem": "👑 하렘 묵인 시작",
  "macro.item.pure_reset": "🕊️ 히로인 순결 복원",
  "macro.item.peace_reset": "🌿 저택 전체 평화 초기화",
  "macro.desc.lover": "지정한 히로인과 대상을 연인으로 설정하며, 공개 정보 동기화, 부정적 상태 제거 및 동거/입주 처리를 함께 연동할 수 있습니다.",
  "macro.desc.pregnancy": "임신 일수, 수태일, 실제 생부와 여성이 인식하는 아버지를 한 번에 설정하고, 날짜 경과 시 불명으로 리셋되지 않도록 내부 기록을 자동 동기화합니다.",
  "macro.desc.ntr_fall": "히로인을 흔들림 직전 또는 신체 함락 단계로 빠르게 설정하며, 개발도와 최고 기록 경신 횟수를 지정할 수 있습니다 (성관계 스냅샷은 위조하지 않음).",
  "macro.desc.harem": "여러 히로인을 지정 대상의 연인이 되게 하고, 질투를 방지하기 위해 서로 묵인 명단에 자동 등록합니다.",
  "macro.desc.pure_reset": "지정한 히로인의 성관계 경험을 원클릭 초기화하거나, 임신·후천 소질·관계까지 모두 초기 상태로 되돌립니다.",
  "macro.desc.peace_reset": "저택 전체 남캐의 적대치와 협박 지시, 히로인의 부정적 감정 일수, 미납금 및 현장 잔류물을 일괄 정리합니다.",
  "macro.lbl.heroine": "대상 히로인",
  "macro.lbl.target_actor": "상대 캐릭터",
  "macro.lbl.aff": "호감도",
  "macro.lbl.mood": "기분", // [ORIG]
  "macro.lover.is_public": "공개 연인으로 설정",
  "macro.lover.is_public_tip": "활성화 시 전원에게 공개 연인 정보를 자동 동기화 기록",
  "macro.lover.clear_neg": "모든 부정적 상태 및 기억 제거",
  "macro.lover.sync_housing": "동거/입주 자동 연동 배정",
  "macro.lover.pc_room": "저택 빈방 입주",
  "macro.preg.conceived_day": "수태일",
  "macro.preg.also_lover": "「인식하는 아버지」와 공개 연인 동시 성립",
  "macro.ntr.intruder": "개입 대상",
  "macro.ntr.stage": "함락 단계",
  "macro.ntr.stage_wavering": "⚡ 단계 A: 흔들림 직전",
  "macro.ntr.stage_fallen": "🔥 단계 B: 신체 함락 완료",
  "macro.ntr.dev_tip": "빠른 버튼으로 0 / 20 / 60 / 100 전환 (일부 고급 상호작용은 dev ≥ 60 필요)",
  "macro.ntr.lodge_with": "개입 남캐의 빈방으로 이사해 동거 동기화",
  "macro.ntr.boost_counts": "바람/질내사정 카운트 및 해당 후천 소질 동기화 기록",
  "macro.ntr.boost_counts_tip": "cheats를 최소 3, creampies를 최소 5로 설정하고 「바람기」와 「질내사정 선호」를 부여",
  "macro.no_men_hint": "💡 현재 세이브에 남아 있는 하숙인가 없어 대상 목록에 주인공만 표시됩니다.",
  "macro.harem.center": "중심 대상 (하렘 주인)",
  "macro.harem.pick_heroines": "하렘에 포함할 히로인 (최소 2명 선택)",
  "macro.harem.pick_tip": "선택된 히로인끼리 묵인 명단이 자동으로 상호 등록됩니다",
  "macro.harem.btn_all": "모두 선택",
  "macro.pure.mode_lbl": "초기화 범위",
  "macro.pure.mode_history": "신체 개발 및 성경험만 초기화 (연애 관계 유지)",
  "macro.pure.mode_factory": "완전 공장 초기화 (임신/후천 소질/관계 전체 초기화)",
  "macro.peace.men_hos": "전체 남캐 적대치 초기화 및 협박/손 떼기/노리기 지시 해제",
  "macro.peace.hero_neg": "전체 히로인의 토라짐/침울/공포/질투/기분 고정 및 키스마크 초기화",
  "macro.peace.debts": "전체 입주자의 누적 빌린 돈 및 오늘 체납 0으로 초기화",
  "macro.peace.residuals": "현장 잔류 향 및 사용된 콘돔 초기화",
  "macro.preview.title": "🔍 적용 전 변경 차이 미리보기",
  "macro.preview.count": "⚡ 변경 예정 {n}건",
  "macro.preview.none": "변경 항목 없음",
  "macro.preview.invalid": "왼쪽 필수 옵션을 먼저 완료하세요 (예: 하렘 시작은 히로인 2명 이상 선택 필요).",
  "macro.preview.already_match": "✅ 현재 세이브가 이미 이 시나리오 설정과 완전히 일치하여 변경할 필요가 없습니다.",
  "macro.preview.effects_title": "⚡ 연동 처리 및 부가 초기화 항목:",
  "macro.btn_apply": "✨ 이 시나리오 적용",
  "macro.confirm_apply": "실험적 시나리오 「{name}」을(를) 적용하시겠습니까? (적용 전 단일 단계 되돌리기 스냅샷이 자동 생성됩니다)",
  "macro.applied_msg": "✅ 시나리오 「{name}」을(를) 적용했습니다! 바로 총람에서 확인하거나 상단 버튼으로 되돌릴 수 있습니다.",
  "macro.eff.sync_public": "전원에게 【{hero} × {actor}】의 공개 연인 정보 (knowledge) 동기화 기록",
  "macro.eff.clear_neg": "【{hero}】의 해당 대상에 대한 부정적 플래그, 부정적 기억 및 토라짐/침울 일수 제거",
  "macro.eff.preg_sync": "Day {day}에 【{hero} × {actor}】 자각 노콘 질내사정 기록 1건 보완 (위험일 기록 및 표/이 경력 동기화)",
  "macro.eff.ntr_talents": "【{hero}】에게 「바람기」 및 「질내사정 선호」 후천 소질 보완",
  "macro.eff.harem_accept": "{n}명의 히로인({names})에게 【{actor}】에 대한 묵인 명단 (accepted / smooth) 상호 등록",
  "macro.eff.harem_public": "이 {n}건의 공개 연인 관계를 전원 정보에 동기화 기록",
  "macro.eff.pure_history": "【{hero}】의 모든 대상 성경험, 첫 키스/첫 경험, 부위 개발, 키스마크 및 후천 카운트 초기화",
  "macro.eff.pure_factory": "【{hero}】의 임신 상태, 후천 소질, 동거 및 모든 대상과의 호감/관계를 초기 상태로 일괄 리셋",
  "macro.eff.peace_men": "전체 현존 남캐의 적대치를 0으로 돌리고 협박/손 떼기/노리기 지시 초기화",
  "macro.eff.peace_hero": "전체 히로인의 토라짐/침울/키스마크 및 각 관계의 공포/질투/경멸/약속 위반 일괄 초기화",
  "macro.eff.peace_debts": "전체 히로인 및 현존 남캐의 빌린 돈 (owed)과 오늘 체납을 0으로 초기화",
  "macro.eff.peace_residuals": "빈방 잔류 향(incense) 및 현장 콘돔(used_condoms) 초기화",
  "macro.btn_reset_def": "↺ 기본값 복원",
  "macro.item.starter_boost": "💰 초반 자원 및 능력 강화",
  "macro.item.caught_drama": "⚡ 수라장 / 외도 발각 트리거",
  "macro.desc.starter_boost": "주인공 소지금, 능력 등급(체력·행동력 연동), 저택 전체 개조 및 아이템·선물 재고를 일괄 설정합니다 (펼침=적용 / 접힘=미변경).", // [UI]
  "macro.desc.caught_drama": "외도 발각 및 갈등 상황을 빠르게 배치합니다: 바람 목격 약점 기록, 담판 활성화, 「싸우는 중」 또는 「변심」 전환, 기분 하락 또는 남캐 적대치 최대화.",
  "macro.boost.money_on": "소지금 조정",
  "macro.boost.stats_on": "능력·체력·행동력 조정", // [UI]
  "macro.boost.upgrades": "모든 저택 인테리어 해금",
  "macro.eff.boost_upgrades": "미보유 저택 인테리어 {n}종 해금 (총 {total}종 전체 개방)",
  "macro.eff.boost_tools": "고정 도구(카메라 1 / 몰래카메라 3 / 만능열쇠 1 / 반지 1)를 상한까지 보충", // [UI]
  "macro.drama.victim": "발견자 / 피해 대상",
  "macro.drama.intruder": "외도 개입 대상",
  "macro.drama.next_rel": "피해 대상 관계 변경",
  "macro.drama.rel_quarrel": "💢 싸우는 중으로 전환 (quarrel)",
  "macro.drama.rel_wavering": "💜 변심으로 전환 (wavering)",
  "macro.drama.rel_keep": "기존 관계 유지",
  "macro.drama.add_intel": "피해 대상에게 「바람 직접 목격」 정보 기록",
  "macro.drama.cheat_open": "바람 담판 플래그 활성화 (cheat_open)",
  "macro.drama.drop_mood": "기분을 15로 낮추고 질투/토라짐 3일 추가",
  "macro.drama.max_hos": "두 남캐의 상호 적대치를 100으로 최대화",
  "macro.drama.same_actor_warn": "⚠️ 발견자와 외도 대상은 동일 인물일 수 없습니다. 현존 하숙인가 1명 이상 있거나 다른 대상으로 전환하세요.",
  "macro.eff.drama_intel": "【{victim}】의 보유 정보에 【{intruder} × {hero}】의 바람 직접 목격 기록 작성",
  "macro.eff.drama_mood": "【{hero}】의 【{victim}】에 대한 기분을 낮추고 질투/토라짐 일수 기록",
  "macro.eff.drama_hos": "【{victim}】과(와) 【{intruder}】 쌍방의 적대치를 100으로 최대화",
  "macro.eff.unlock_estate_titles": "신용 A 저택 인테리어 대응 칭호 {n}종 동시 해금 (항목당 +1 비결 포인트)", // [UI]
  "macro.item.housing": "🏠 입주 및 동거 설정", // [UI]
  "macro.desc.housing": "히로인의 저택·주인공 방(room_pc) 입주, 히로인 간 동거, 하숙인 방 동거(lodge_with), 퇴실을 한 번에 설정하며 입주 일수·현재 위치·관계/친밀도를 자동 동기화합니다.", // [UI]
  "macro.housing.mode_lbl": "배정 방식", // [UI]
  "macro.housing.mode_pc_room": "💕 주인공과 동거 (room_pc)", // [UI]
  "macro.housing.mode_mansion": "🏠 단독 방 입주", // [UI]
  "macro.housing.mode_hero_cohab": "👭 히로인과 동거", // [UI]
  "macro.housing.mode_man_lodge": "🧑 하숙인과 동거", // [UI]
  "macro.housing.mode_checkout": "🚪 퇴실 / 동거 해제", // [UI]
  "macro.housing.target_room": "입주할 방", // [UI]
  "macro.housing.partner_hero": "동거 상대 히로인", // [UI]
  "macro.housing.partner_man": "동거 상대 하숙인", // [UI]
  "macro.housing.partner_room_note": "💡 상대가 이미 【{room}】에 거주 중이므로 같은 방으로 합류시킵니다.", // [UI]
  "macro.housing.shared_room": "공동 입주 방 (둘 다 함께 입주)", // [UI]
  "macro.housing.boost_int": "둘의 동성 친밀도를 최소 80(절친)으로 상향", // [UI]
  "macro.housing.intimacy_lbl": "동성 친밀도", // [UI]
  "macro.housing.clear_own": "기존 단독 방 배정 해제 (빈방 중복 점유 방지)", // [UI]
  "macro.housing.sync_rel_pc": "연인이 아니면 주인공 연인으로 설정 (호감 ≥ 80)", // [UI]
  "macro.housing.sync_rel_man": "연인이 아니면 해당 하숙인의 연인으로 설정 (호감 ≥ 80)", // [UI]
  "macro.housing.move_now": "현재 위치도 해당 방으로 즉시 이동", // [UI]
  "macro.housing.move_home": "현재 위치도 원래 자택으로 이동", // [UI]
  "macro.eff.housing_hero_cohab": "【{h1}】과(와) 【{h2}】이(가) 【{room}】에서 동거하도록 설정하고 입주 일수 동기화", // [UI]
  "macro.preg.conceive_mode": "수태 상황",
  "macro.preg.conceive_mode_tip": "「배란유발제 수태」는 수태 당일 기록을 비위험일(believed: normal)로 기록하고 투약 이력도 함께 보완합니다",
  "macro.preg.mode_danger": "🩸 일반 위험일 질내사정",
  "macro.preg.mode_ovul": "💊 배란유발제 수태",
  "macro.eff.preg_ovul_log": "Day {day}에 【{hero}】 배란 유도제 사용 기록 보완",
  "macro.eff.preg_sync_ovul": "Day {day}에 【{hero} × {actor}】 배란유발제 상태의 자각 질내사정 기록 1건 보완 (비위험일 표시 및 위험일 기록·경력 동기화)",
  "macro.preg.unaware_method": "실제 생부 무자각 방식",
  "macro.preg.unaware_method_tip": "실제 생부와 인식하는 아버지가 다를 때(또는 불명일 때) 수태일에 실제 생부의 무자각 질내사정 기록 1건만 이면 기록(all)에 보완합니다 (자각 기록 aware 및 호감도 미변경)",
  "macro.preg.unaw_sleep": "💤 수면 중 습격 (1회)",
  "macro.preg.unaw_drunk": "🍶 만취 상태 (1회)",
  "macro.eff.preg_ovul_today": "수태일이 오늘이므로 【{hero}】에게 당일 배란 유도 효과를 함께 적용",
  "macro.eff.preg_rewrite_condom": "🌀 인지 재작성: 【{hero}】의 임신 창구(Day {minDay}~{maxDay}) 내 타인의 자각 질내/외사정 기록 {n}건({list})을 「콘돔 (condom)」으로 변경해 기록을 보존하면서 7일차 생부 후보 혼입을 방지합니다",
  "macro.eff.preg_unaware_by": "Day {day}에 실제 생부 【{hero} × {actor}】 무자각 질내사정 기록 1건 보완 ({method}, 무자각 위험일 기록 및 이면 경력에만 반영)",
  "macro.preg.notify_state": "7일 이상 고지 상태",
  "macro.preg.notify_state_tip": "7일 이상 시 「모유 (milk)」 소질이 자동 부여됩니다. 「대면 보고 대기」는 reveal을 켜서 다음 대면 시 확인 이벤트를 발동하며(인정 후 공개/비밀·모른 척·보류 선택 가능), 「임신 고지 완료」는 이벤트를 건너뜁니다.",
  "macro.preg.state_reveal": "💬 대면 보고 대기",
  "macro.preg.state_told": "✅ 임신 고지 완료",
  "macro.eff.preg_reveal_ready": "대면 보고 대기 활성화: 다음 만남 시 【{hero}】의 임신 확인 이벤트가 발동합니다 (인식하는 아버지가 하숙인이면 둘이 만날 때 발동)",
  "macro.eff.preg_unknown_talk": "아버지 불명 시 대면 보고 대기는 꺼짐으로 유지되며, 다음 만남 시 【{hero}】의 「전혀 기억이 없다」 확인 이벤트가 바로 발동합니다",
  "macro.lover.add_first_kiss": "💋 첫 키스 동시 기록",
  "macro.lover.add_first_kiss_tip": "히로인의 키스 기록이 없을 때만 표시됩니다. 현재 세이브 날짜/시간대로 양쪽 첫 키스 기록을 작성합니다 (목격 소문 미생성)",
  "macro.lover.add_first_sex": "❤️ 첫 경험 동시 기록 (콘돔 착용)",
  "macro.lover.add_first_sex_tip": "히로인의 성경험이 없을 때만 표시됩니다. 항상 콘돔 착용(질내사정 없음)으로 현재 날짜/시간대에 표/이 기록과 부위 개발을 동기화합니다",
  "macro.lover.sex_style": "첫 경험 강도 프리셋",
  "macro.lover.sex_style_tip": "첫 경험의 기본 절정·만족도·개발도 프리셋 선택 (추후 게임 내 자연스러운 성장 여지를 남김)",
  "macro.lover.sex_gentle": "🌸 부드러운 첫 경험",
  "macro.lover.sex_gentle_tip": "절정 1 · 동시절정 1 · 만족도 80 · 개발도 10 · 음부 Lv 1 · 정상위 (콘돔)",
  "macro.lover.sex_passionate": "🔥 격렬한 첫날밤",
  "macro.lover.sex_passionate_tip": "절정 3 · 동시절정 2 · 만족도 160 · 개발도 20 · 음부 Lv 3 · 정상위 (콘돔)",
  "macro.eff.lover_first_kiss": "Day {day} ({slot})에 【{hero} × {actor}】 양방향 첫 키스 기록 작성 (표/이 sexlog 및 kissed 플래그)",
  "macro.eff.lover_first_sex": "Day {day} ({slot})에 【{hero} × {actor}】 콘돔 첫 경험 기록 작성 ({style}: 절정 {org}, 동시 {tog}, 만족 {sat}; 표/이 기록 및 부위 개발 동기화)",
  "macro.harem.sync_intimacy": "선택한 히로인 간 상호 친밀도 동기화", // [UI]
  "macro.harem.sync_intimacy_tip": "하렘에 포함된 모든 히로인 쌍의 동성 친밀도를 지정값(기본 80·절친)으로 설정하여 추후 추궁 이벤트에서 결별할 위험을 줄입니다", // [UI]
  "macro.harem.intimacy_val": "상호 친밀도 (기본 80·절친)", // [UI]
  "macro.eff.harem_intimacy": "{n}명 히로인 간 총 {pairs}쌍의 상호 친밀도를 {val}(으)로 동기화", // [UI]
  "macro.boost.stats_tip": "게임 E~S 등급으로 매력·성기술·은밀·신용·체력(상한·현재)·행동력을 일괄 동기화합니다 (기본 A는 신용 A 개조·칭호 조건 충족).", // [UI]
  "macro.boost.off_lbl": "미변경", // [UI]
  "macro.boost.on_lbl": "✓ 활성화", // [UI]
  "macro.boost.rank_lbl": "능력 등급 (E~S)", // [UI]
  "macro.boost.rank_summary": "{rank}등급", // [UI]
  "macro.boost.rank_summary_ap": "{rank}등급 · AP {ap}", // [UI]
  "macro.boost.rank_preview": "매력/성기술/은밀/신용 {stat} · 체력 {stamina}/{stamina} · 행동력 {ap}", // [UI]
  "macro.boost.ap_override": "행동력 재지정 (선택)", // [UI]
  "macro.boost.ap_override_ph": "등급 기준 ({ap})", // [UI]
  "macro.boost.ap_override_tip": "비워 두면 등급 기준(5~10) 적용 · 숫자를 입력하면 현재 행동력을 직접 덮어씁니다 (예: 테스트용 99)", // [UI]
  "macro.boost.items_on": "아이템 및 선물 보충", // [UI]
  "macro.boost.items_tip": "기본값은 상점 구매 상한까지 보충하며, 수량 재지정 시 약품·소모품·선물에만 적용됩니다 (고정 도구는 기존 상한 유지)", // [UI]
  "macro.boost.items_summary_cap": "{n}종 · 상한", // [UI]
  "macro.boost.items_summary_qty": "{n}종 · {qty}개", // [UI]
  "macro.boost.items_summary_tools": "고정 도구 · 상한", // [UI]
  "macro.boost.tools_lbl": "고정 상한 도구", // [UI]
  "macro.boost.tools_pill": "🔧 카메라1 / 도촬3 / 열쇠1 / 반지1", // [UI]
  "macro.boost.tools_pill_tip": "항상 게임 기본 상한까지 보충되며 아래 수량 재지정의 영향을 받지 않습니다", // [UI]
  "macro.boost.adj_cats_lbl": "소모품 및 선물 분류", // [UI]
  "macro.boost.adj_cats_tip": "활성화된 분류는 기본 상한까지 보충되며, 아래 숫자를 입력하면 해당 수량으로 일괄 설정됩니다", // [UI]
  "macro.boost.cat_drugs": "💊 약품 (7)", // [UI]
  "macro.boost.cat_drugs_tip": "회복약 9 / 마비·미약·배란·망각·정력·수면 각 3", // [UI]
  "macro.boost.cat_consumables": "🧪 소모품·향 (5)", // [UI]
  "macro.boost.cat_consumables_tip": "편지지 9, 술 5, 구멍 난 콘돔 9, 미약 향 3, 수면 향 3", // [UI]
  "macro.boost.cat_gifts": "🎁 선물 (15)", // [UI]
  "macro.boost.cat_gifts_tip": "전체 15종 선물(양갱~기계 부품)의 게임 상한은 모두 9", // [UI]
  "macro.boost.cat_drugs_short": "약품", // [UI]
  "macro.boost.cat_consumables_short": "소모품·향", // [UI]
  "macro.boost.cat_gifts_short": "선물", // [UI]
  "macro.boost.qty_override": "수량 재지정 (선택)", // [UI]
  "macro.boost.qty_override_ph": "게임 상한 기준", // [UI]
  "macro.boost.qty_override_tip": "비워 두면 각 아이템 상점 상한까지 보충(기존 재고 유지) · 숫자 입력 시 활성화된 분류를 해당 수량으로 일괄 설정(고정 도구 제외)", // [UI]
  "macro.eff.boost_items_cap": "선택 분류({cats})의 {n}종 아이템을 상점 상한까지 보충", // [UI]
  "macro.eff.boost_items_override": "선택 분류({cats})의 {n}종 아이템 수량을 {qty}개로 설정", // [UI]
  "macro.item.depart_man": "🚪 하숙인 퇴거",
  "macro.desc.depart_man": "지정한 재실 하숙인을 환상향에서 퇴거시킵니다(gone: true, 방/목표 초기화, 타 남성 적대 삭제, 연인/변심/다툼을 ex / faded로 전환 및 공개 해제, 다른 재실 연인이 있으면 stolen_by와 reclaim 기록). 적용 전 미리보기와 1단계 되돌리기를 지원합니다.",
  "macro.depart.no_active_men": "현재 세이브에 퇴거시킬 수 있는 재실 하숙인이 없습니다.",
  "macro.depart.target_man": "퇴거시킬 재실 하숙인",
  "macro.depart.lbl_gone": "퇴거됨 (gone)",
  "macro.depart.status_summary": "📌 {name} 현재 방: {room} | 연인: {lovers}명 | 동실 유지 히로인: {kept}명. 퇴거 후 「🚪 떠난 남성」으로 이동하며 과거 친밀 기록과 소문은 보존됩니다.",
  "macro.eff.depart_lovers": "💔 교제 중 히로인 [{names}]({n}명)을 전 연인으로 전환 (ex_reason: faded, 공개 해제, keep_man 초기화 및 rel_sex_base 기록)",
  "macro.eff.depart_reclaim": "🔥 다른 재실 연인이 함께 있으므로({list}) stolen_by / stolen_day, {man}의 reclaim = 5 및 연적 적대 +3을 동시 기록",
  "macro.eff.depart_clear_keep_man": "🧹 다른 상대 관계에 남아 있는 {man} 대상 keep_man 참조 초기화 ({list})",
  "macro.eff.depart_hostility": "🧹 다른 하숙인({names}, 총 {n}명)의 적대 목록에서 {man} 제거",
  "macro.eff.depart_kept_rooms": "🏠 자연 동실 히로인 [{names}]은(는) 기존 방({room})을 그대로 유지",
  "macro.eff.depart_companion": "주인공과 {man}의 동행 상태도 함께 해제",
  "macro.eff.unsync_public": "전원에게서 「{hero} × {actor}」 공개 연인 정보 함께 삭제",
  "macro.eff.harem_unpublic": "{n}명의 히로인의 공개 연인 상태를 해제하고 관련 공개 정보 삭제",
  "macro.eff.housing_shared_man": "💡 {room}에 현재 하숙인 [{men}]이(가) 입주 중이므로 적용 후 {hero}와(과) 자연 동실(own_rooms 공유)이 됩니다",
  "macro.eff.housing_cohab_pc_room_warn": "⚠️ 알림: {h2}이(가) 현재 「내 방 (room_pc)」에 거주 중이므로 적용 시 {h1}도 주인공 방으로 함께 입주합니다(3인 동거)",
  "macro.housing.shared_man_note": "💡 {room}에 현재 하숙인 [{men}]이(가) 입주 중입니다. 이 방을 선택하면 자연 동실(own_rooms 공유)이 됩니다.",
  "macro.housing.cohab_pc_room_warn": "⚠️ 알림: {h2}이(가) 현재 「내 방 (room_pc)」에 거주 중이므로 적용 시 {h1}도 주인공 방으로 함께 입주합니다(3인 동거). 다른 객실을 원하면 먼저 {h2}의 방을 변경하세요.",
  "macro.pure.lbl_drugs": "체내 약효",
  "macro.pure.lbl_man_follow": "하숙인 동행 상태",
  "macro.undo_dirty_tip": "⚠️ 이 시나리오 적용 후 다른 탭에서 수동 편집이 이루어졌습니다. 되돌리면 이후 수정 사항도 덮어씌워집니다",
  "macro.confirm_undo_dirty": "⚠️ 「{name}」 적용 후 다른 탭에서 수동 편집이 감지되었습니다.\n\n되돌리기를 실행하면 세이브 전체가 시나리오 적용 전 상태로 돌아가며 이후 수정 사항이 모두 덮어씌워집니다. 계속하시겠습니까?",
  "macro.item.daily_event": "🎉 특수 날짜 이벤트",
  "macro.desc.daily_event": "특수 날짜 이벤트(상점 대세일 / 연회 / 후끈한 날)를 생성하거나 예약하며, 당일 잠금·단일 슬롯 덮어쓰기·대상일 데이트 충돌을 자동 확인하고 1단계 되돌리기를 지원합니다.",
  "macro.event.status_summary": "📌 현재 상태 | 오늘 이벤트: {today} | 예약된 이벤트: {next}",
  "macro.event.mode_lbl": "발동 시점",
  "macro.event.mode_next": "📅 미래 날짜 예약 (Day {day}, 권장)",
  "macro.event.mode_today": "☀️ 오늘 즉시 적용 (Day {day})",
  "macro.event.mode_today_locked": "🔒 오늘 진행 중인 이벤트({name})가 있어 덮어쓰거나 제거할 수 없습니다",
  "macro.event.type_lbl": "이벤트 유형",
  "macro.event.day_offset_lbl": "며칠 후 발동 (+일)",
  "macro.event.day_offset_tip": "현재 Day {curDay}. 예약 이벤트 발동일에 기록됩니다 (실제 플레이에서는 보통 +1일).",
  "macro.event.set_guests_lbl": "연회 손님 명단 직접 지정",
  "macro.event.set_guests_tip": "미체크 시 게임 엔진 추첨에 맡기며, 체크 시 연회 손님 명단을 수동으로 지정할 수 있습니다",
  "macro.event.guests_lbl": "연회 초대 손님 ({n})",
  "macro.event.heat_lust_lbl": "후끈한 날 이른 아침 효과 함께 적용 (전원 성욕 +20)",
  "macro.event.heat_lust_tip": "실측 확인: 후끈한 날이 이른 아침에 시작되면 모든 히로인과 현재 하숙인의 성욕이 +20(최대 100) 증가합니다",
  "macro.event.clear_dates_lbl": "대상일의 충돌 데이트 자동 제거",
  "macro.event.clear_dates_tip": "체크 시 대상일에 충돌하는 데이트 일정(연회는 저녁 이후 또는 초대된 히로인 한정)을 자동 제거하며 1단계 되돌리기에 포함됩니다",
  "macro.eff.event_blocked_today": "⛔ 오늘 이미 진행 중인 이벤트【{name}】이(가) 있어 덮어쓸 수 없습니다. 「미래 날짜 예약」을 선택해 주세요.",
  "macro.eff.event_blocked_dup": "ℹ️ 대상일 Day {day}에 동일한 이벤트【{name}】이(가) 이미 예약되어 있습니다.",
  "macro.eff.event_overwrite_next": "⚠️ 단일 슬롯 덮어쓰기 알림: Save v52는 예약 이벤트 슬롯이 1개뿐이므로 기존 【Day {day} {name}】 일정을 덮어씁니다.",
  "macro.eff.event_multi_day_note": "💡 실제 게임에서는 보통 하루 전 예고(+1일)로 동작합니다. +{offset}일 후 설정은 실기 동작을 확인해 주세요.",
  "macro.eff.event_guests_note": "💡 미래 날짜 연회에 미리 지정한 손님은 당일 발동 시 게임 엔진에 의해 다시 추첨될 수 있습니다.",
  "macro.eff.event_heat_lust": "🔥 후끈한 날 이른 아침 효과 적용: 전체 히로인 {heroes}명 및 현재 하숙인 {men}명의 성욕 +20(최대 100).",
  "macro.eff.event_dates_remove": "🧹 대상일의 충돌 데이트 {n}건을 자동 제거합니다 (1단계 되돌리기 가능): {list}",
  "macro.eff.event_dates_warn": "⚠️ 대상일 Day {day}에 {n}건의 데이트 일정이 있습니다 (유지됨): {list}",
  "macro.eff.event_live_warn": "⚠️ 오늘 진행 중인 상호작용이 있습니다: {list} (강제 중단하지 않으나 이벤트 순서에 유의하세요)",
  "macro.eff.event_guest_warn": "⚠️ 연회 손님 상태 알림: {list}",
  "macro.preg.qday_0": "0일 방금 수태",
  "macro.preg.qday_6": "6일 내일 자각",
  "macro.preg.qday_7": "7일 자각",
  "macro.preg.qday_13": "13일 내일 출산",
  "macro.preg.days_tip_v2": "유효 범위 0–13일 (0=수태 당일, 7=자각 및 모유, 13=다음 날 14일째 출산)",
  "macro.preg.conceived_tip_v2": "임신 일수와 양방향 연동됩니다 (허용 범위 Day {min}~Day {max}, 임신 0–13일 대응. 0 이하로 시작 전 수태 설정 가능).",
  "macro.preg.neg_day_warn": "⚠️ 현재 수태일이 Day {cDay}(Day 1 이전 시작 전 수태)입니다. 음수 날짜 기록을 피하려면 Day 1로 변경할 수 있습니다 (임신 일수는 {d1Days}일로 동기화).",
  "macro.preg.btn_set_day1": "↺ Day 1로 설정",
  "macro.preg.non_danger_warn": "⚠️ Day {cDay}는 【{hero}】의 위험일 주기가 아닙니다 (위험일까지 {rem}일 남음). 비위험일 수태는 보통 배란 유도제가 필요하며, 유지 시 위험일 기록을 강제 작성하고 7일째에 【{actor}】을(를) 임신 후보 명단에 강제 등록합니다.",
  "macro.preg.non_danger_warn_unk": "⚠️ Day {cDay}는 【{hero}】의 위험일 주기가 아닙니다 (위험일까지 {rem}일 남음). 비위험일 수태는 보통 배란 유도제가 필요하며, 유지 시 위험일 기록을 강제 작성하지만 인식하는 아버지가 불명이므로 7일째에도 임신 후보 명단은 비어 있습니다.",
  "macro.preg.btn_switch_ovul": "💊 배란 유도제로 변경",
  "macro.preg.btn_align_danger": "📅 위험일 맞춤 (Day {day})",
  "macro.preg.lbl_candidates": "임신 후보 명단",
  "macro.preg.lbl_conceived_how": "무자각 수태 방식",
  "macro.eff.preg_non_danger_force": "⚠️ Day {day}는 【{hero}】의 위험일 주기가 아니므로({rem}일 남음), 일반 질내사정 유지 시 위험일 기록을 강제 작성하고 7일째에 임신 후보 명단({actor})에 반영합니다.",

  // ui_tab2_design
  "tab2.talent.on": "✓ 보유함",
  "tab2.talent.off": "— 미보유",
  "tab2.jump_char_tip": "클릭하여 개별 상세 편집으로 이동",
  "tab2.hero_modal.hint": "💡 【{name}】의 선천 성격과 선천 소질을 바로 조정하며, 창을 닫으면 동적 관계 탭으로 바로 돌아갑니다.",
  "tab2.hero_modal.btn_all": "📊 전체 히로인 가로 비교표로 전환 ↗",
  "tab2.hero_modal.card_traits": "🧠 【{name}】 9대 성격 차원 및 체질",
  "tab2.hero_modal.card_talents": "✨ 【{name}】 선천 소질 스위치",
  "tab2.hero_modal.lbl_talents": "선천 소질 (다중 선택, 마우스 오버 시 효과 표시)",
  "tab2.man_modal.hint": "💡 【{name}】의 유형, 4대 능력치, 취향·행동 6축 및 소질을 바로 조정하며, 창을 닫으면 캐릭터 편집 화면으로 돌아갑니다.", // [UI]
  "tab2.man_modal.btn_all": "📊 전체 남캐 가로 비교표로 전환 ↗",
  "tab2.man_modal.card_base": "📌 【{name}】 기본 설정 및 4대 능력치",
  "tab2.man_modal.lbl_talents": "보유 소질 (다중 선택, 마우스 오버 시 효과 표시)",
  "tab2.men_matrix.empty": "현재 세이브에 하숙인이 없습니다.",
  "tab2.men_matrix.hint": "💡 캡슐이나 소질 이름에 마우스를 올리면 게임 원본 설명을 볼 수 있으며, 표 헤더의 캐릭터 코드(예: <code>man1</code>)를 클릭하면 개별 상세 편집으로 이동합니다.",
  "tab2.men_matrix.th_item": "항목 ＼ 캐릭터",
  "tab2.men_matrix.sec_base": "📌 기본 설정 및 4대 능력치",
  "tab2.men_matrix.row_stats": "4대 능력치", // [UI]
  "tab2.men_matrix.sec_talents": "✨ 남캐 소질 (클릭하여 보유 상태 전환, 마우스 오버 시 상세 효과 확인)",
  "tab2.hero_matrix.sec_talents": "✨ 히로인 선천 소질 스위치 (클릭하여 보유 상태 전환)",
  "tab2.man.unknown_axis_tip": "미등록 축 값 감지됨: {prop} = {val}",
  "tab2.men_matrix.sec_axes_v14": "🎭 취향 및 행동 6축", // [UI]
  "tab2.man_modal.card_axes_v14": "🎭 취향, 행동 6축 및 소질",
  "tab2.add_man.badge_count": "👥 현 하숙인 {cur} / {max}",
  "tab2.add_man.badge_house": "🏠 저택 빈방 {n}",
  "tab2.add_man.badge_nagaya": "🛖 나가야 빈방 {n}",
  "tab2.add_man.house_tip": "저택은 room_1부터 입주하는 히로인과 겹치지 않도록 room_5 → room_1 역순으로 배정합니다",
  "tab2.add_man.nagaya_tip": "나가야 1~5호실 (nagaya_room_1 → 5) — 플레이어가 히로인을 직접 입주시킬 수 없어 추가 하숙인 배정에 적합합니다",
  "tab2.add_man.btn_add": "➕ 하숙인 추가 [실험]",
  "tab2.add_man.btn_tip": "표준 초기 패널과 랜덤 이름으로 하숙인 1명을 추가하며 최소 빈 번호와 빈방(room_5→1, 만실 시 나가야 1→5)을 자동 배정합니다", // [UI]
  "tab2.add_man.err_max_men": "현 하숙인이 최대 인원({max}명)에 도달했습니다.",
  "tab2.add_man.err_no_room": "저택과 나가야 모두 빈방이 없습니다. 먼저 지도 탭에서 방을 비워 주세요.",
  "tab2.add_man.housing_note": "💡 [실험] 추가 시 표준 초기 패널·랜덤 이름·최소 빈 번호로 자동 배정됩니다(저택 room_5→1 ➔ 나가야 1→5). 원형 리롤 및 이름 변경은 비교표의 「📋 프리셋 / 리롤」에서 진행하세요.", // [UI]
  "tab2.add_man.added_msg": "✓ 하숙인 「{name}」({key})을(를) {room}에 추가했습니다 (men_seq = {seq}). 아래에서 방을 변경하거나 비교표의 「📋 프리셋 / 리롤」을 이용하세요.", // [UI]
  "tab2.add_man.modal_title": "⚙️ 하숙인 관리 (추가, 번호 정렬, 방 변경 및 삭제) [실험]", // [UI]
  "tab2.add_man.btn_open_modal_tip": "하숙인 관리 창 열기 (추가, 번호 정렬, 빈 번호 채우기, 방 변경 및 안전 삭제)", // [UI]
  "tab2.add_man.grp_house_rooms": "저택 빈방 지정 (room_5 → room_1)",
  "tab2.add_man.grp_nagaya_rooms": "나가야 빈방 지정 (1 → 5호실)",
  "tab2.add_man.session_title": "🆕 이번 세션에서 추가한 하숙인 ({n})",
  "tab2.add_man.session_hint": "이번 세션에서 추가한 하숙인만 번호 정렬, 방 변경 및 안전 삭제가 가능합니다. 순서 변경은 하단의 「변경 적용 확인」을 눌러야 전체 관계 및 기록에 일괄 반영됩니다 (기존·퇴거 번호 잠금).", // [UI]
  "tab2.add_man.session_empty": "이번 세션에서 추가한 하숙인이 아직 없습니다.",
  "tab2.add_man.btn_del_short": "🗑️ 삭제",
  "tab2.add_man.btn_del_tip": "이번 세션에서 추가한 하숙인 안전 삭제 (기존 하숙인은 삭제 불가)",
  "tab2.add_man.confirm_del": "이번 세션에서 추가한 하숙인 「{name}」({key} | {room})을(를) 삭제하시겠습니까?\n관련 히로인 관계, 적대 수치 및 men_seq가 함께 정리됩니다.",
  "tab2.add_man.removed_msg": "🗑️ 이번 세션에 추가한 하숙인 「{name}」({key})을(를) 제거하고 men_seq를 {seq}(으)로 동기화했습니다.",
  "tab2.add_man.btn_fill_gaps": "🔢 빈 번호 채우기", // [UI]
  "tab2.add_man.btn_fill_gaps_tip": "이번 세션 추가 하숙인을 현재 순서대로 최소 빈 번호에 맞춰 채웁니다 (기존·퇴거 잠금 번호 제외)", // [UI]
  "tab2.add_man.no_gaps_tip": "채울 수 있는 빈 번호가 없습니다", // [UI]
  "tab2.add_man.show_locked": "기존·퇴거 잠금 번호 표시 ({n})", // [UI]
  "tab2.add_man.show_locked_tip": "체크 시 원본 세이브의 기존·퇴거 하숙인을 번호순으로 함께 표시해 잠긴 번호를 확인할 수 있습니다", // [UI]
  "tab2.add_man.tag_existing": "🔒 기존", // [UI]
  "tab2.add_man.tag_gone": "🔒 퇴거함", // [UI]
  "tab2.add_man.locked_row_tip": "원본 세이브의 기존 또는 퇴거한 하숙인 번호는 잠겨 있어 정렬·방 변경·삭제가 불가합니다", // [UI]
  "tab2.add_man.room_sel_tip": "이 신규 하숙인의 입주 방을 변경합니다 (입주 중인 방은 거주자 이름과 함께 비활성화됨)", // [UI]
  "tab2.add_man.room_changed_msg": "✓ 하숙인 「{name}」({key})의 방을 {room}(으)로 변경했습니다.", // [UI]
  "tab2.add_man.move_up_tip": "이전 신규 하숙인과 번호 맞바꾸기", // [UI]
  "tab2.add_man.move_down_tip": "다음 신규 하숙인과 번호 맞바꾸기", // [UI]
  "tab2.add_man.pending_lock_tip": "먼저 대기 중인 번호 순서 변경을 적용하거나 초기화해 주세요", // [UI]
  "tab2.add_man.pending_bar": "⚠️ 적용되지 않은 번호 순서 변경 {n}건", // [UI]
  "tab2.add_man.btn_apply_order": "✓ 변경 적용 확인", // [UI]
  "tab2.add_man.btn_reset_order": "↺ 순서 초기화", // [UI]
  "tab2.add_man.confirm_apply_order": `다음 {n}건의 하숙인 번호 변경을 적용하시겠습니까?

{list}

전체 히로인 관계, 적대치, 방, 보유 정보 및 고급 기록이 함께 동기화됩니다.`, // [UI]
  "tab2.add_man.confirm_discard_order": "적용되지 않은 하숙인 번호 변경이 {n}건 남아 있습니다. 변경 사항을 취소하고 닫으시겠습니까?", // [UI]
  "tab2.add_man.order_applied_msg": "✓ {n}건의 하숙인 번호 변경 및 전체 데이터 동기화를 완료했습니다 (men_seq = {seq}).", // [UI]
  "tab2.add_man.btn_manage_bar": "⚙️ 하숙인 관리 ({cur}/{max})", // [UI]
  "tab2.hero_matrix.title_traits": "🧠 9대 성격 차원 및 임신 체질", // [UI]
  "tab2.hero_matrix.th_hero_traits": "히로인 ＼ 성격 항목", // [UI]
  "tab2.hero_matrix.th_hero_talents": "히로인 ＼ 선천 소질", // [UI]
  "tab2.hero_matrix.hint_scale": "💡 막대는 왼쪽에서 오른쪽으로 단계에 대응합니다. 칸을 클릭해 바로 전환하고, 마우스를 올려 상세 확인, 열 제목 클릭으로 임시 정렬.", // [UI]
  "tab2.hero_matrix.btn_reset_sort": "↺ 원래 순서", // [UI]
  "tab2.hero_matrix.sort_tip": "클릭하여 이 열 기준으로 임시 정렬 (내림차순 ➔ 오름차순 ➔ 해제)", // [UI]
  "tab2.hero_matrix.btn_full_modal_tip": "이 히로인의 전체 펼침 설정 창 열기", // [UI]
  "tab2.hero_matrix.talent_changed_tip": "(세이브 초기값과 다름)", // [UI]
  "tab2.man_modal.lbl_taste_preview": "취향 일치 히로인 미리보기", // [UI]
  "tab2.man_modal.tip_taste_preview": "현재 취향에 맞는 히로인을 실시간 추정 (★ 금테＝모두 일치 ｜ 실선＝성격 취향 ｜ 파란 점선＝상황 취향 ｜ 연한 점선＝외로움 체질 잠재 일치)", // [UI]
  "tab2.man_modal.taste_potential_lonely": "잠재 일치: 외로움 체질 (현재 외로움 < 50)", // [UI]

  // ui_tab2_recruits
  "tab2.recruits.title": "🏢 직업소개소 모집 후보 (현재 총 {n}명)", // [UI]
  "tab2.recruits.hint": "💡 항목 이름이나 활성/비활성 캡슐에 마우스를 올리면 해당 게임 원본 효과 설명을 확인할 수 있습니다.",
  "tab2.recruits.btn_add": "➕ 기본 모집 후보자 추가",
  "tab2.recruits.default_name": "신입 후보",
  "tab2.recruits.btn_remove": "🗑️ 제거",
  "tab2.recruits.card_title": "후보자 #{idx}: {name}",
  "tab2.recruits.lbl_talents": "후보 소질 (다중 선택, 마우스 오버 시 설명 표시)",
  "tab2.recruits.name_pool": "하루토,마코토,렌,아오,리쿠,유마,카이토,소타,히나타,카나타,쇼타,다이스케,켄타,타쿠미,료스케,켄토,유토,이츠키,츠바사,하야토,리츠,에이타,미나토,아사히,나기,사쿠,레이,츠카사,아오이,카에데",
  "tab2.recruits.mode_tip": "후보자 추가 또는 리롤 시 적용할 원형 가중치 규칙 선택",
  "tab2.recruits.mode_random_arch": "🎲 랜덤 원형 (5종 균형 가중치)", // [UI]
  "tab2.recruits.mode_chaos": "🌀 완전 랜덤 (혼돈 무제한)",
  "tab2.recruits.arch.naive": "🌱 순애 일편단심형", // [UI]
  "tab2.recruits.arch.chara": "🥂 날라리 하렘형", // [UI]
  "tab2.recruits.arch.pushy": "🔥 육체파 강압형", // [UI]
  "tab2.recruits.arch.femboy": "🎀 다정한 남낭형", // [UI]
  "tab2.recruits.arch.grower": "📈 잠재 성장주형", // [UI]
  "tab2.recruits.btn_reroll": "🎲 리롤",
  "tab2.recruits.btn_reroll_tip": "현재 이름을 유지하고 위에서 선택한 모드에 따라 수치와 소질을 다시 무작위 생성",
  "tab2.recruits.btn_reroll_name_tip": "현재 모든 수치와 소질을 유지하고 새 이름만 무작위 변경 (중복 없이 셔플)",
  "tab2.recruits.tag_customized": "✏️ 사용자 지정",
  "tab2.recruits.dup_badge": "⚠️ 이름 중복",
  "tab2.recruits.dup_tip": "이름 중복: {who}",
  "tab2.recruits.dup_pc": "주인공과 이름 중복",
  "tab2.recruits.dup_man": "하숙인 「{name}」과(와) 이름 중복",
  "tab2.recruits.dup_cand": "후보자 #{idx}와(과) 이름 중복",
  "tab2.recruits.roster_name_ph": "조합 이름 입력...",
  "tab2.recruits.roster_default_name": "조합 #{idx} ({n}명)",
  "tab2.recruits.roster_save": "💾 현재 조합 저장",
  "tab2.recruits.roster_empty_save": "저장할 후보자가 없습니다!",
  "tab2.recruits.roster_overwrite_confirm": "「{name}」 이름의 조합 기록이 이미 존재합니다. 덮어쓰시겠습니까?",
  "tab2.recruits.roster_select_empty": "(저장된 조합 없음)",
  "tab2.recruits.roster_opt_fmt": "📦 {name} ({n}명)",
  "tab2.recruits.roster_load": "📂 덮어쓰기 불러오기",
  "tab2.recruits.roster_append": "➕ 추가",
  "tab2.recruits.roster_del": "🗑️ 삭제",
  "tab2.recruits.roster_del_confirm": "조합 기록 「{name}」을(를) 삭제하시겠습니까?",
  "tab2.recruits.roster_dup_confirm": "{n}명의 캐릭터 이름 중복({names})이 감지되었습니다.\n중복된 캐릭터의 이름을 자동으로 무작위 변경하시겠습니까?\n(「취소」를 누르면 기존 이름을 유지하고 경고를 표시합니다)",
  "tab2.recruits.v14_disabled_banner": "⚠️ <strong>체험판 ver 0.5 / 0.51 안내</strong>: 마을 직업소개소의 도중 모집 기능이 현재 비활성화되어 있습니다(새 게임 시작 시 0~1명). 이 탭은 조합 저장 및 정식판 대비용으로 유지됩니다.", // [UI]

  // ui_blueprint
  "bp.starter.hero_pure": "🕊️ 순정 일편단심형 (고방어/공략 난이도 높음)",
  "bp.starter.hero_active": "🔥 적극 고성욕 개방형 (공략 쉬움/높은 상호작용)",
  "bp.starter.hero_needy": "🥺 집착·독점·의존형 (외로움을 잘 탐/높은 질투)",
  "bp.name_ph": "프리셋 이름 입력...",
  "bp.default_man_name": "남캐 프리셋 #{idx}",
  "bp.default_hero_name": "히로인 프리셋 #{idx}",
  "bp.btn_save": "💾 프리셋으로 저장",
  "bp.overwrite_confirm": "「{name}」 이름의 프리셋이 이미 존재합니다. 덮어쓰시겠습니까?",
  "bp.select_empty": "(저장된 프리셋 없음)",
  "bp.btn_apply": "📥 프리셋 적용",
  "bp.apply_name": "이름도 함께 적용",
  "bp.btn_del": "🗑️ 삭제",
  "bp.del_confirm": "프리셋 「{name}」을(를) 삭제하시겠습니까?",
  "bp.btn_export_all": "📤 백업 내보내기",
  "bp.btn_export_all_tip": "모든 남캐 프리셋, 히로인 프리셋 및 직업소개소 조합 기록을 JSON 백업 파일로 내보냅니다",
  "bp.btn_import_all": "📥 백업 가져오기",
  "bp.btn_import_all_tip": "JSON 백업 파일에서 프리셋 및 조합 기록을 가져와 병합합니다 (동일 이름 항목은 덮어씀)",
  "bp.import_invalid": "파일 형식이 올바르지 않습니다! 이 도구에서 내보낸 프리셋 백업 JSON을 선택해 주세요.",
  "bp.import_ok": "가져오기 완료! 남캐 프리셋 {man}개, 히로인 프리셋 {hero}개, 직업소개소 조합 {roster}개를 가져왔습니다.",
  "bp.btn_open_modal": "📋 프리셋",
  "bp.hero_modal_title": "📋 【{name}】 히로인 프리셋 관리",
  "bp.hero_modal_hint": "💡 【{name}】의 현재 성격과 선천 소질을 전용 또는 공용 프리셋으로 저장하거나, 저장/기본/세이브 프리셋을 적용할 수 있습니다 (적용 시 후천 소질은 유지됨).",
  "bp.man_modal_title": "📋 【{name}】 하숙인 프리셋 및 리롤", // [UI]
  "bp.man_modal_hint": "💡 【{name}】의 기본 설정·4대 능력치·6축·소질을 하숙인 프리셋으로 저장/적용하거나, 원형별 리롤 후 차이를 미리 보고 적용할 수 있습니다.", // [UI]
  "bp.recruit_modal_title": "📋 후보 【{name}】 하숙인 프리셋 및 리롤", // [UI]
  "bp.recruit_modal_hint": "💡 이 후보를 하숙인 프리셋으로 저장/적용하거나 원형별 리롤을 미리 볼 수 있습니다 (후보는 독립 4대 능력치가 없어 적용 시 자동 변환됩니다).", // [UI]
  "bp.scope_universal": "전체 히로인 공용으로 설정",
  "bp.scope_universal_tip": "미체크: 이 히로인에게만 표시 (전용 프리셋) / 체크: 모든 히로인이 선택 가능 (공용 프리셋)",
  "bp.group_custom": "📌 사용자 지정 프리셋",
  "bp.group_starters": "✨ 예시 프리셋 (읽기 전용)",
  "bp.group_hero_exclusive": "🎀 {name} 전용 프리셋",
  "bp.group_hero_universal": "🌐 전체 히로인 공용 프리셋",
  "bp.group_hero_readonly": "🔒 {name} 기본값 및 세이브 (읽기 전용)",
  "bp.group_save_orig": "💾 현재 세이브 (읽기 전용)",
  "bp.opt_default_fmt": "🔒 [기본값] {name}",
  "bp.opt_orig_fmt": "💾 [세이브] {name}",
  "bp.readonly_del_tip": "내장 예시, 게임 기본값 및 세이브 프리셋은 삭제할 수 없습니다 (적용 후 수정하여 사용자 지정 프리셋으로 별도 저장 가능)",
  "bp.preview.title": "🔍 프리셋 내용 미리보기 및 차이 비교",
  "bp.preview.same": "✅ 현재 설정과 완전히 동일",
  "bp.preview.diff_count": "⚡ 총 {n}개 항목 차이",
  "bp.preview.talents": "소질 변경",
  "bp.preview.no_talents": "(없음)",
  "bp.preview.empty": "미리볼 프리셋이 없습니다",
  "bp.btn_open_man_modal": "📋 프리셋 / 리롤", // [UI]
  "bp.reroll.title": "🎲 원형별 리롤:", // [UI]
  "bp.reroll.btn_roll": "🎲 리롤 미리보기", // [UI]
  "bp.reroll.chk_stats": "4대 능력치 포함", // [UI]
  "bp.reroll.btn_apply": "✓ 리롤 결과 적용", // [UI]
  "bp.reroll.btn_cancel": "↺ 프리셋 비교로 복귀", // [UI]
  "bp.reroll.preview_badge": "🎲 리롤 미리보기", // [UI]
  "bp.reroll.btn_roll_name": "🎲 이름 랜덤", // [UI]
  "bp.reroll.btn_roll_name_tip": "다른 능력치는 유지한 채 중복되지 않는 새 이름만 아래 미리보기에 반영합니다 (확인 후 적용)", // [UI]
  "bp.reroll.chk_name": "랜덤 이름 포함", // [UI]
  "bp.reroll.name_preview_title": "🎲 랜덤 이름 미리보기", // [UI]
  "bp.preview.revert_item_tip": "이 항목 복원 (현재 값 유지)", // [UI]
  "bp.preview.revert_talent_tip": "클릭하여 이 소질 변경 취소 (현재 상태 유지)", // [UI]
  "bp.preview.no_changes_tip": "현재 캐릭터 설정과 완전히 동일하여 적용할 항목이 없습니다", // [UI]
  "bp.reroll.chk_talents": "소질 랜덤 포함", // [UI]
  "bp.preview.sec_base": "📌 기본 설정", // [UI]
  "bp.preview.sec_stats": "📊 4대 능력치", // [UI]
  "bp.preview.sec_axes": "🎭 취향 및 행동 6축", // [UI]
  "bp.preview.sec_hero_traits": "🧠 성격 차원 및 체질", // [UI]
  "bp.preview.sec_skipped_note": "(미체크 · 현재 유지)", // [UI]
  "bp.preview.unlock_all": "🔓 모두 잠금 해제 ({n})", // [UI]
  "bp.preview.lock_reroll_tip": "현재 미리보기 값 잠금 (다음 리롤 시 유지)", // [UI]
  "bp.preview.unlock_reroll_tip": "잠금됨: 다음 리롤 시 유지됩니다 (클릭하여 해제)", // [UI]
  "bp.preview.lock_tpl_tip": "현재 값 유지 잠금 (프리셋 적용 시 건너뜀)", // [UI]
  "bp.preview.unlock_tpl_tip": "현재 값 유지 중 (클릭하여 잠금 해제 후 프리셋 값 적용)", // [UI]
  "bp.preview.inactive_lock_tip": "이 그룹이 체크 해제되어 현재 값이 그대로 유지됩니다", // [UI]
  "bp.preview.lock_talent_tip": "필수 유지 잠금: 다음 리롤 시 이 소질을 반드시 유지", // [UI]
  "bp.preview.unlock_talent_tip": "필수 유지 잠금됨 (클릭하여 해제)", // [UI]
  "bp.preview.lock_talent_rem_tip": "이 소질을 복원하고 필수 유지로 잠금 (다음 리롤 시 유지)", // [UI]
  "bp.reroll.apply_tpl_disabled_tip": "현재 리롤 미리보기 모드입니다. 아래 「✓ 리롤 결과 적용」을 사용하거나 먼저 「↺ 프리셋 비교로 복귀」를 누르세요",

  // ui_tab3_history
  "tab3.need_save": "먼저 메인 세이브 파일(save_*.json)을 불러오세요.",
  "tab3.btn_expand": "▸ 펼치기",
  "tab3.btn_collapse": "▾ 접기",
  "tab3.btn_delete": "🗑️ 삭제",
  "tab3.day_slot": "Day {day} (시간대 {slot})",
  "tab3.sex.pick_hero": "🎀 관계 상세 내역을 확인/수정할 히로인 선택",
  "tab3.sex.ledger_title": "📊 【{name}】의 대상별 관계 총괄 및 단방향 정리",
  "tab3.sex.btn_wipe_all": "🧹 이 히로인의 모든 대상 경험 초기화 (순결 복원)",
  "tab3.sex.confirm_wipe_all": "【{name}】의 모든 남성과의 성관계, 키스 및 질내사정 기록을 완전히 초기화하시겠습니까?",
  "tab3.sex.th_actor": "대상",
  "tab3.sex.th_kissed": "키스 여부",
  "tab3.sex.th_sex": "관계 횟수",
  "tab3.sex.th_consensual": "합의 횟수",
  "tab3.sex.th_creampie": "질내사정 횟수",
  "tab3.sex.th_cheat": "바람 횟수",
  "tab3.sex.th_max_sat": "최고 만족도",
  "tab3.sex.th_clean": "선택 정리 옵션",
  "tab3.sex.btn_wipe_both": "양방향 전체 삭제",
  "tab3.sex.btn_wipe_aware": "여성 기억만 삭제",
  "tab3.sex.detail_title": "🔞 개별 관계 스냅샷 상세 조회 및 수정",
  "tab3.sex.mode_all": "📖 객관적 사실 기록 (sexlog.all)",
  "tab3.sex.mode_aware": "🧠 여성 주관적 기억 기록 (sexlog.aware)",
  "tab3.sex.detail_empty": "이 기록({mode})에는 현재 개별 상세 내역이 없습니다.",
  "tab3.sex.actor_sub": "대상: {actor} (최근 {n}건 기록 보관)",
  "tab3.sex.rec_meta": "📍 <strong>{room}</strong> ｜ 관계: <code>{rel}</code> ｜ 주도: <code>{inv}</code>",
  "tab3.sex.inv_her": "여성 주도",
  "tab3.sex.inv_him": "남성 주도",
  "tab3.sex.btn_del_rec": "🗑️ 이 스냅샷 삭제",
  "tab3.sex.flag_cheat": "바람",
  "tab3.sex.flag_condom": "실제 콘돔 착용",
  "tab3.sex.flag_bel_condom": "여성이 콘돔 착용으로 인식",
  "tab3.sex.flag_drunk": "만취",
  "tab3.sex.flag_forced": "강요", // [ORIG]
  "tab3.sex.flag_coerced": "협박",
  "tab3.sex.flag_sleeping": "수면 중",
  "tab3.sex.flag_hypno": "최면",
  "tab3.sex.flag_paid": "돈 거래",
  "tab3.sex.num_inside": "질내사정 수",
  "tab3.sex.num_holed": "구멍 난 콘돔",
  "tab3.sex.num_orgasms": "절정 수",
  "tab3.sex.num_faints": "실신 수",
  "tab3.sex.num_pct": "쾌감%",
  "tab3.sex.num_sat": "만족도",
  "tab3.intel.title": "🕵️ 캐릭터가 보유한 목격 약점 및 비밀 (다중 조건 필터 + 정렬)",
  "tab3.intel.all_holder": "전체 보유자",
  "tab3.intel.all_actor": "전체 행위자 (A)",
  "tab3.intel.all_about": "전체 대상 (B)",
  "tab3.intel.all_kind": "전체 사건 유형 (C)",
  "tab3.intel.all_source": "전체 정보 출처 (D)",
  "tab3.intel.lbl_holder": "보유자",
  "tab3.intel.lbl_actor": "행위자 (A)",
  "tab3.intel.lbl_about": "관련 대상 (B)",
  "tab3.intel.lbl_kind": "사건 유형 (C)",
  "tab3.intel.lbl_source": "정보 출처 (D)",
  "tab3.intel.lbl_sort": "정렬 방식",
  "tab3.intel.sort_desc": "일수: 최신 → 과거",
  "tab3.intel.sort_asc": "일수: 과거 → 최신",
  "tab3.intel.sort_holder": "보유자별 분류",
  "tab3.intel.row_html": "<span class=\"badge-day\">Day {day}</span> <strong>[{holder}]</strong> 인지: <strong>{actor}</strong> → <strong>{about}</strong> <code>[{kind}]</code> (출처: {src})",
  "tab3.intel.empty": "조건에 맞는 정보 기록이 없습니다.",
  "tab3.rumor.title": "🗣️ 인간 마을 소문 데이터베이스 (flags.town_rumors)",
  "tab3.rumor.row_html": "<span class=\"badge-day\">Day {day}</span> 소문: <strong>{actor}</strong> 및 <strong>{about}</strong> <code>[{kind}]</code> (확산도: {power})",
  "tab3.rumor.empty": "현재 인간 마을 소문 기록이 없습니다.",
  "tab3.drug.title": "💊 약물 및 향 사용 기록 (pc.drug_log — 총 {n}건)",
  "tab3.drug.btn_clear": "🗑️ 전체 투약 기록 초기화",
  "tab3.drug.confirm_clear": "총 {n}건의 약물 및 향 사용 기록을 모두 초기화하시겠습니까?",
  "tab3.drug.empty": "현재 약물 또는 향 사용 기록이 없습니다.",
  "tab3.drug.unknown": "알 수 없는 약물",
  "tab3.drug.via_incense": "향",
  "tab3.drug.via_direct": "직접 투약",
  "tab3.drug.row_html": "<span class=\"badge-day\">{daySlot}</span> 대상: <strong>{actor}</strong> ｜ 약물: <code>{drug}</code> ｜ 경로: {via}",
  "tab3.tl.title": "📜 저택 주요 관계 변천 연표",
  "tab3.tl.all_char": "전체 관련 캐릭터",
  "tab3.tl.ev_end": "🏆 달성 루트/엔딩 분기: <code>{key}</code>",
  "tab3.tl.ev_kiss": "💋 <strong>{name}</strong>의 첫 키스 상대: {actor}",
  "tab3.tl.ev_sex": "❤️ <strong>{name}</strong>의 첫 경험 상대: {actor}",
  "tab3.tl.ev_child": "👶 <strong>{name}</strong> 출산 (생부: {actor})",
  "tab3.tl.lbl_char": "관련 캐릭터",
  "tab3.tl.lbl_type": "사건 분류",
  "tab3.tl.lbl_sort": "정렬",
  "tab3.tl.type_all": "전체",
  "tab3.tl.type_end": "🏆 엔딩",
  "tab3.tl.type_kiss": "💋 첫 키스",
  "tab3.tl.type_sex": "❤️ 첫 경험",
  "tab3.tl.type_child": "👶 출산",
  "tab3.tl.sort_asc": "과거 → 최신",
  "tab3.tl.sort_desc": "최신 → 과거",
  "tab3.tl.empty": "조건에 맞는 사건 기록이 없습니다.",
  "tab3.dlg.title": "📖 발동된 대화 및 이벤트 텍스트 도감 (총 {n}문장 수록)",
  "tab3.dlg.btn_add_rule": "➕ 키워드 논리 조건 추가",
  "tab3.dlg.btn_clear": "🗑️ 대사 도감 초기화",
  "tab3.dlg.clear_tip": "flags.text_days를 초기화하여 세이브 용량을 줄이거나 기독 대사를 리셋할 수 있습니다",
  "tab3.dlg.confirm_clear": "발동된 {n}개의 대사 기록(flags.text_days)을 모두 초기화하시겠습니까?",
  "tab3.dlg.logic_and": "AND (필수 포함)",
  "tab3.dlg.logic_or": "OR (하나 이상 일치)",
  "tab3.dlg.logic_not": "NOT (포함 제외)",
  "tab3.dlg.kw_placeholder": "키워드 #{idx} 입력 (예: キス, 危ない日, {man})...",
  "tab3.sex.th_unaware": "무자각",
  "tab3.sex.th_unaware_tip": "본인이 기억하지 못하는 횟수 (unaware_sex_count · 망각약 후에도 유지)",
  "tab3.sex.first_kiss_lbl": "💋 첫 키스",
  "tab3.sex.first_sex_lbl": "❤️ 첫 경험",
  "tab3.drug.via_meal": "식사", // [UI]
  "tab3.drug.via_feed": "먹이기", // [UI]
  "tab3.sex.del_rec_tip": "이 최근 스냅샷만 삭제하며 누적 친밀 횟수에는 영향을 주지 않습니다",
  "tab3.dlg.empty": "현재 검색 조건에 일치하는 재생된 대사가 없습니다.",
  "tab3.dlg.truncated": "일치하는 전체 {total}건 중 최신 {shown}건만 표시합니다. 키워드를 추가해 범위를 좁혀 주세요.",
  "tab3.drug.via_tea": "차", // [UI]

  // ui_tab3_diff
  "diff.title": "🔍 두 세이브 차이 비교기 (Save Diff)",
  "diff.hint": "💡 기본적으로 현재 편집 중인 세이브가 슬롯 B에 자동 입력되며, 다른 이전 세이브를 슬롯 A에 드래그하면 즉시 비교할 수 있습니다. 외부 세이브 두 개를 한 번에 드래그할 수도 있습니다 (수동으로 덮어쓰기 잠금을 해제하지 않는 한 기본 읽기 전용).",
  "diff.btn_unlock_edit": "🔓 차이 반영 활성화 (실험)",
  "diff.btn_lock_edit": "🔒 읽기 전용으로 잠금",
  "diff.unlock_tip": "활성화 시 현재 편집 중인 세이브의 개별 차이를 원클릭으로 되돌릴 수 있습니다 (상단 「전체 복원」 보호 유지)",
  "diff.unlock_need_cur": "두 슬롯 중 하나가 현재 편집 중인 메인 세이브여야 차이 반영을 활성화할 수 있습니다",
  "diff.slot_a_title": "🅰️ 기준 이전 파일 (Before)",
  "diff.slot_b_title": "🅱️ 비교 최신 파일 (After)",
  "diff.btn_pick_file": "📂 파일 선택",
  "diff.btn_use_cur": "📌 메인 파일 불러오기",
  "diff.btn_swap": "⇄ 맞바꾸기",
  "diff.slot_empty": "save_*.json을 이 슬롯에 드래그하거나 우측 상단에서 파일 선택",
  "diff.warn_order": "⚠️ 이전 파일 A(Day {dayA})의 일수가 최신 파일 B(Day {dayB})보다 큽니다. 순서를 맞바꾸는 것을 권장합니다.",
  "diff.edit_banner": "⚠️ <strong>차이 반영 잠금 해제됨</strong>: 「↶」를 클릭하면 슬롯 {cur}(현재 메인 세이브)의 해당 항목을 슬롯 {other}의 값으로 바로 변경합니다. ⚠️ 표시가 있는 연동 항목(임신/성관계 기록/거처)은 편집 탭이나 상황 시나리오에서 작업하는 것을 권장합니다.",
  "diff.need_two_files": "📂 save_*.json 파일 1~2개를 이곳이나 상단 슬롯에 드래그하여 「기준 이전 파일 A」와 「비교 최신 파일 B」를 모두 불러오면 비교가 시작됩니다",
  "diff.err_too_many_files": "차이 비교는 한 번에 1~2개의 세이브 파일만 드래그할 수 있습니다.\n여러 세이브를 한 번에 불러와 일자별 추이를 보려면 「🏆 전황 랭킹 및 추이」 하단의 추이 그래프를 이용하세요.",
  "diff.sum_title": "📰 플레이어 동적 변화 요약 (총 {n}건)",
  "diff.sum_shown_of": "📰 플레이어 동적 변화 요약 ({shown}건 표시 / 총 {total}건)",
  "diff.char_all": "전체 캐릭터",
  "diff.search_ph": "캐릭터, 항목 또는 수치 검색...",
  "diff.btn_copy_sum": "📋 요약 복사",
  "diff.btn_copied": "✅ 복사됨",
  "diff.cat_all_btn": "모두 선택",
  "diff.noise_small": "미세한 변동 무시 (|Δ|<5)",
  "diff.noise_daily": "일상 자원 숨기기 (돈/아이템/성욕/기분)",
  "diff.noise_major_only": "주요 이벤트만 보기",
  "diff.sum_empty": "두 세이브 간 주요 플레이 데이터에 뚜렷한 변화가 없습니다.",
  "diff.filter_empty": "현재 필터 조건에 맞는 차이 항목이 없습니다.",
  "diff.sec_general": "🕒 시간, 주인공 능력 및 자산",
  "diff.sec_relations": "💞 관계, 호감 및 경쟁·적대",
  "diff.sec_body": "🎀 관계 전적, 신체 부위, 임신 및 소질",
  "diff.sec_behind": "🕵️ 물밑 동향 (약점, 소문, 흔적, 이주 및 채무)",
  "diff.btn_revert_a": "↶ A로 복원",
  "diff.btn_apply_b": "↶ B 값 적용",
  "diff.risk_linked_tip": "고연동 항목: 이 필드만 단독 수정하면 게임 상태가 어긋날 수 있으므로 해당 탭이나 상황 시나리오에서 조정하는 것을 권장합니다",
  "diff.confirm_risky_write": "이 항목은 고연동 데이터(임신, 성경험, 거처 또는 소질 등)에 해당하며, 단독 수정 시 상태 불일치가 발생할 수 있습니다. 그래도 직접 반영하시겠습니까?",
  "diff.sum.time_shift": "시간 경과",
  "diff.sum.item": "아이템 변동",
  "diff.sum.upgrade_add": "저택 인테리어 추가",
  "diff.sum.upgrade_rem": "저택 인테리어 제거",
  "diff.sum.tiff": "일상 소소한 다툼 (tiff_day)",
  "diff.sum.hostility": "적대치",
  "diff.sum.intimacy_delta": "관계 경험 증감",
  "diff.sum.danger_add": "위험기 기록 추가",
  "diff.sum.talent_add": "소질 획득",
  "diff.sum.talent_rem": "소질 상실",
  "diff.sum.man_joined": "새 하숙인 합류",
  "diff.sum.intel_add": "보유 정보 추가",
  "diff.sum.rumor_add": "인간 마을 소문 추가",
  "diff.copy_header": "세이브 차이 요약: {fileA} ➔ {fileB}",
  "diff.copy_time_fmt": "시간: {timeA} ➔ {timeB}｜{n}건 변화 표시",
  "diff.sum.danger_rem": "위험일 기록 삭제",
  "diff.sum.man_removed": "하숙인 제거",
  "diff.sum.intel_rem": "보유 정보 삭제",
  "diff.sum.rumor_rem": "마을 소문 삭제",
  "diff.err_cross_run_missing": "⚠️ 현재 본편 세이브에 대상 「{target}」이(가) 존재하지 않아 회차 간 구조 오염 방지를 위해 되돌리기를 거부했습니다.",
  "diff.sum.spy_shots_chg": "도촬 임시 저장 기록",
  "diff.sum.event_today_chg": "당일 특수 날짜 이벤트",
  "diff.sum.event_next_chg": "예약된 특수 날짜 이벤트",

  // ui_tab4_map_rules
  "tab4.rules.card_save_info": "🕒 세이브 정보, 버전 및 랜덤 시드",
  "tab4.rules.save_info_hint": "⚠️ 경고: version은 게임 본체 버전과 일치해야 합니다 (ver 0.5 / 0.51는 52). 임의로 수정하지 마세요.",
  "tab4.rules.saved_at": "저장 시각",
  "tab4.rules.version": "⚠️ 세이브 버전",
  "tab4.rules.version_tip": "경고: ver 0.5 / 0.51는 52",
  "tab4.rules.day": "현재 일수",
  "tab4.rules.slot": "현재 시간대",
  "tab4.rules.tick": "시간대 행동 스텝",
  "tab4.rules.tick_tip": "같은 시간대에 실행한 행동 횟수로, 스텝이 많을수록 다른 NPC의 상호작용과 관계가 진전되기 쉬움",
  "tab4.rules.rng_seed": "랜덤 시드",
  "tab4.rules.rng_seed_tip": "진행에 따라 변동되며 참고용입니다",
  "tab4.rules.rng_state": "랜덤 상태",
  "tab4.rules.rng_state_tip": "랜덤 시드 상태 값",
  "tab4.rules.card_rules": "⚖️ 게임 규칙 설정",
  "tab4.rules.v52_removed_hint": "💡 체험판 ver 0.5 / 0.51(Save v52)에서는 구버전의 행동력·체력 미소모 및 판정 덮어쓰기가 「🏅 칭호 및 비결 ➔ 🎲 번외」(kokoroe_levels)로 이동하여 여기에는 난이도와 보주 유지 일수만 남았습니다.", // [UI]
  "tab4.rules.orb_days": "보주 유지 일수",
  "tab4.rules.difficulty": "게임 난이도",
  "tab4.rules.card_debt": "💰 입주자 생활비 채무 및 체납",
  "tab4.rules.debt_row_lbl": "{name} (총 미납 / 오늘)",
  "tab4.rules.debt_row_tip": "좌: 누적 총 빌린 돈 (owed) / 우: 오늘 체납",
  "tab4.rules.owed_tip": "누적 총 빌린 돈",
  "tab4.rules.unpaid_tip": "오늘 체납",
  "tab4.rules.card_cleanup": "🧪 현장 잔류 플래그 및 로그 정리",
  "tab4.rules.btn_clear": "초기화",
  "tab4.rules.count_places": "{n}곳",
  "tab4.rules.count_items": "{n}건",
  "tab4.rules.incense": "빈방 잔류 향",
  "tab4.rules.incense_tip": "빈방 안의 수면 향/미약 향 잔류 상태 제거",
  "tab4.rules.used_condoms": "현장 사용 콘돔",
  "tab4.rules.used_condoms_tip": "빈방 안에 남은 콘돔 증거 제거",
  "tab4.rules.log": "메인 화면 메시지 기록",
  "tab4.rules.log_tip": "메인 화면 스크롤 메시지 기록 초기화",
  "tab4.rules.men_log": "NPC 행동 로그",
  "tab4.rules.men_log_tip": "하숙인 행동 로그 초기화",
  "tab4.map.no_chars_zone": "이 구역에 아무도 없음",
  "tab4.map.btn_to_world": "🗺️ 환상향 전체 지도로 전환",
  "tab4.map.page_title": "🗺️ 환상향 전체 지도 및 주거 시각화 배치",
  "tab4.map.cols_btn": "{n}열",
  "tab4.map.btn_residents": "🛎️ 입주자 입주 / 퇴실 관리",
  "tab4.map.modal_residents_title": "🛎️ 저택 및 나가야 입주자 입주 / 퇴실 관리",
  "tab4.map.legend_html": "💡 <strong>실시간 상태 범례</strong>: <code>💕</code>관계 중 ｜ <code>☕</code>데이트 중 ｜ <code>💤</code>숙면/진정 ｜ <code>🛁</code>목욕 ｜ <code>💓</code>자위 ｜ <code>🌌</code>야간 산책 중 ｜ <code>👙</code>알몸 ｜ <code>🍺1~3</code>취기 단계 ｜ <code>🔮</code>현장 보주 ｜ <code>📷</code>몰래카메라 ｜ <code>🔒</code>잠김 (상단 전체 지도 구역을 클릭하면 해당 구역 카드로 빠르게 스크롤됩니다).",
  "tab4.map.modal_map_title": "🗺️ 환상향 전체 지도 & 저택·나가야 평면도 (실시간 위치 및 영구 침실 배치)",
  "tab4.map.modal_hint_zone": "💡 현재 단일 구역 상세 평면도를 보고 있으며, 우측 하단을 클릭해 환상향 전체 지도로 전환하여 다른 구역을 선택할 수 있습니다.",
  "tab4.map.modal_hint_world": "💡 전체 지도에서 구역을 클릭하면 해당 구역의 상세 평면도로 전환됩니다.",
  "tab4.map.sleep_btn_tip": "이 빈방의 영구 입주자를 설정하거나 퇴실 처리합니다",
  "tab4.map.modal_room_title": "🏠 【{title}】 입주자 및 침실 설정",
  "tab4.map.residents_bar": "입주자: {names}",
  "tab4.map.move_placeholder": "🚶 이동...",
  "tab4.map.grp_pc": "👤 주인공",
  "tab4.map.grp_hero": "🎀 히로인",
  "tab4.map.grp_man": "🧑 하숙인",
  "tab4.map.room_modal_hint": "여기에서 【{title} ({id})】의 영구 입주자를 설정하거나, 이미 입주한 캐릭터를 「퇴실 이사」 처리할 수 있습니다.", // [UI]
  "tab4.map.hero_res_since": "<strong>{name}</strong> (Day {day}부터 입주)",
  "tab4.map.btn_checkout": "🚪 퇴실 이사",
  "tab4.map.man_res_lbl": "<strong>{name}</strong> (하숙인)",
  "tab4.map.btn_unset_room": "🚪 침실 해제",
  "tab4.map.lodge_suffix": "{name}(동거)",
  "tab4.map.hero_lodge_lbl": "<strong>{name}</strong> (【{man}】과(와) 동거 중)",
  "tab4.map.btn_unlodge": "💔 동거 해제",
  "tab4.map.room_empty": "현재 이 빈방을 영구 침실로 설정한 캐릭터가 없습니다.", // [UI]
  "tab4.map.btn_assign": "➕ 이 방에 입주 배정",
  "tab4.map.th_char": "캐릭터",
  "tab4.map.th_own_room": "현재 영구 거처",
  "tab4.map.mgr_stat_house": "🏠 저택 사용 {used}/{total} (빈방 {free})", // [UI]
  "tab4.map.mgr_stat_nagaya": "🛖 나가야 사용 {used}/{total} (빈방 {free})", // [UI]
  "tab4.map.mgr_stat_cohab": "💞 동거 중: {n}명", // [UI]
  "tab4.map.mgr_summary_tip": "드롭다운 괄호 안은 현재 입주자입니다. 히로인 둘을 같은 방에 배정하면 히로인 동거가 됩니다.", // [UI]
  "tab4.map.mgr_sec_hero": "🎀 히로인 거처 및 동거 ({n}명)", // [UI]
  "tab4.map.mgr_sec_man": "🧑 현존 하숙인 침실 ({n}명)", // [UI]
  "tab4.map.th_status": "현재 상태", // [UI]
  "tab4.map.th_action": "작업", // [UI]
  "tab4.map.th_lodgers": "동거 히로인", // [UI]
  "tab4.map.status_pc_cohab": "💕 주인공과 동거", // [UI]
  "tab4.map.status_hero_cohab": "👭 【{names}】과(와) 동거", // [UI]
  "tab4.map.status_resident": "🏠 입주 중", // [UI]
  "tab4.map.status_man_lodge": "🧑 【{man}】과(와) 동거", // [UI]
  "tab4.map.status_outside": "— 외부 거주", // [UI]
  "tab4.map.btn_unlock_all": "🔓 모두 잠금 해제 ({n})", // [UI]
  "tab4.map.btn_unlock_all_tip": "현재 잠겨 있는 모든 방의 잠금을 해제합니다", // [UI]
  "tab4.map.lock_btn_locked_tip": "잠김 · 클릭하여 잠금 해제", // [UI]
  "tab4.map.lock_btn_unlocked_tip": "잠금 해제됨 (잠금 가능한 방) · 클릭하여 잠금", // [UI]
  "tab4.map.home_owner_stay": "🎀 {name} (자택)", // [UI]
  "tab4.map.home_owner_moved": "🎀 {name} (이사함)", // [UI]
  "tab4.map.status_home_room": "자택 ({room})", // [UI]
  "tab4.map.btn_move_nagaya": "🛖 나가야 이동",
  "tab4.map.btn_move_nagaya_tip": "하숙인을 나가야 빈 방으로 옮깁니다 (left_manor 및 당일 since_day 기록, 동실 히로인은 기존 저택 방 유지)",
  "tab4.map.btn_invite_mansion": "🏠 저택 초대",
  "tab4.map.btn_invite_mansion_tip": "나가야 하숙인을 저택 객실로 다시 초대합니다 (left_manor 및 since_day 유지, 5방 만실 시 칭호 자동 동기화)",
  "tab4.map.confirm_unset_unlodge": "하숙인 [{man}]에게 현재 동거 중인 히로인({names})이 있습니다. 방을 해제하면 동거 상태도 함께 해제됩니다. 계속하시겠습니까?",
  "tab4.map.status_man_cohab": "🧑 [{names}]와(과) 동실",
  "tab4.rules.special_events": "특수 날짜 이벤트",
  "tab4.rules.btn_view_events": "📅 이벤트 보기",
  "tab4.rules.event_today_tag": "{icon} 오늘: {name}",
  "tab4.rules.event_next_tag": "{icon} Day {day}: {name}",
  "tab4.rules.event_none": "이벤트 없음",

  // ui_tab5_collection
  "tab5.orb.unknown_man": "알 수 없는 남캐",
  "tab5.orb.modal_title": "🔮 기억 보주 편집 — Day {day} ｜ {hero} × {man}",
  "tab5.orb.ext_progress": "📦 회차 연동 회수 보주 보관함 ({file}｜총 {n}/10개)",
  "tab5.orb.ext_single": "💎 독립 장기 보관 보주 ({file})",
  "tab5.orb.ext_default": "💎 외부 보주 에디터 (orbs/*.json 장기 보관 또는 progress.json 회수 보주 보관함 불러오기/수정)",
  "tab5.orb.err_ext_fmt": "파일 형식이 올바르지 않습니다! orbs/ 폴더의 1_orb*.json 또는 게임 세이브 폴더의 progress.json을 선택하세요.",
  "tab5.orb.err_json": "JSON 파싱 실패: {err}",
  "tab5.orb.btn_load_ext": "📂 orbs/*.json 또는 progress.json 불러오기",
  "tab5.orb.btn_export_prog": "💾 progress.json 내보내기",
  "tab5.orb.btn_export_single_ext": "💾 이 독립 보주 내보내기",
  "tab5.orb.btn_close_ext": "✕ 외부 파일 닫기",
  "tab5.orb.ext_hint": "💡 <strong>3단계 보주 저장 안내</strong>: 지도 현장에 떠 있는 보주는 <code>save_*.json</code>에 저장되며(아래 표시), 주워 회수하면 <code>progress.json</code>(최대 10개)에 저장되고, 장기 보관을 누르면 <code>orbs/1_orb*.json</code>(최대 50개)에 저장됩니다. 직접 불러오거나 창으로 드래그해 편집할 수 있습니다!",
  "tab5.orb.result_banner": "💬 정산 코멘트: {text}",
  "tab5.orb.prog_empty": "이 progress.json에는 현재 회수된 보주가 없습니다.",
  "tab5.orb.confirm_del_prog": "progress.json에서 이 보주를 제거하시겠습니까?",
  "tab5.orb.map_title": "🔮 현재 세이브·지도 현장 부유 보주 (총 {n}개)",
  "tab5.orb.alert_import_ok": "기억 보주 {n}개를 지도 현장에 성공적으로 가져왔습니다!",
  "tab5.orb.alert_import_fail": "파일 형식이 올바르지 않아 유효한 보주 구조를 찾을 수 없습니다.",
  "tab5.orb.err_import_json": "보주 JSON 파싱 실패: {err}",
  "tab5.orb.btn_import": "📥 지도로 보주 가져오기",
  "tab5.orb.btn_clear_map": "🗑️ 지도 보주 초기화",
  "tab5.orb.confirm_clear_map": "지도 위의 기억 보주 {n}개를 모두 삭제하시겠습니까?",
  "tab5.orb.map_empty": "현재 지도 위에 아직 줍지 않은 기억 보주가 없습니다.",
  "tab5.orb.you_default": "당신",
  "tab5.orb.unknown_place": "알 수 없는 장소",
  "tab5.orb.summary_meta": "📍 {place} ｜ 절정 {orgasms}회 ｜ 실신 {faints}회 ｜ 누적 쾌감 {pleasure} ｜ 총 {steps}스텝",
  "tab5.orb.tag_noncon": "｜ <span style=\"color:#f38ba8;\">[특수/비합의]</span>",
  "tab5.orb.tag_watched": "｜ <span style=\"color:#fab387;\">[엿보기 당함]</span>",
  "tab5.orb.btn_edit": "✏️ 항목 및 대사 편집", // [UI]
  "tab5.orb.btn_export_one": "📤 독립 보주 내보내기",
  "tab5.orb.lbl_day": "기록 일수",
  "tab5.orb.lbl_place": "표시 장소",
  "tab5.orb.lbl_orgasms": "절정 횟수",
  "tab5.orb.lbl_faints": "실신 횟수",
  "tab5.orb.lbl_pleasure": "누적 최고 쾌감",
  "tab5.orb.lbl_surpass": "최고 기록 경신 비고",
  "tab5.orb.lbl_noncon": "특수/비합의 플래그",
  "tab5.orb.lbl_watched": "엿보기 당함 플래그",
  "tab5.orb.lbl_hero_name": "히로인 목록 호칭",
  "tab5.orb.lbl_pc_title_name": "목록 제목 호칭 (기본값 「당신」)",
  "tab5.orb.lbl_man_name": "남성 목록 호칭",
  "tab5.orb.lbl_result_edit": "💬 정산 코멘트 및 절정/만족도:",
  "tab5.orb.lbl_replace_name": "🔄 대화창 캐릭터 이름 일괄 치환:",
  "tab5.orb.ph_old_name": "기존 대화명",
  "tab5.orb.ph_new_name": "새 이름 입력...",
  "tab5.orb.btn_replace": "✨ 전체 스텝 대사 치환",
  "tab5.orb.alert_replace_empty": "「기존 대화명」과 「새 이름」을 입력하세요!",
  "tab5.orb.alert_replace_ok": "치환이 완료되었습니다! 총 {n}개의 대화 대사에서 「{oldVal}」➔「{newVal}」로 업데이트했습니다.",
  "tab5.orb.step_cues": " ｜ 발동 이벤트: {cues}",
  "tab5.orb.step_meter": "쾌감:{val}%",
  "tab5.cam.title": "📹 설치된 몰래카메라 (pc.spy_cameras — 총 {n}곳)",
  "tab5.cam.bag_count": "인벤토리 보유: {n}대",
  "tab5.cam.hint": "💡 설치된 몰래카메라는 촬영한 화면을 아래 사진 보관함에 자동으로 저장합니다(<code>via: camera</code>로 표시). 여기서 바로 설치하거나 카메라를 가방으로 회수할 수 있습니다.",
  "tab5.cam.empty": "현재 몰래카메라가 설치된 방이 없습니다.",
  "tab5.cam.btn_pickup": "🎒 가방으로 회수 (+1)",
  "tab5.cam.btn_remove": "🗑️ 제거만",
  "tab5.cam.btn_clear_pickup": "🎒 모두 가방으로 회수",
  "tab5.cam.confirm_clear_pickup": "설치된 몰래카메라 {n}대를 모두 철거해 주인공의 가방에 넣을까요?",
  "tab5.cam.add_ph": "몰래카메라를 설치할 방 선택...",
  "tab5.cam.btn_install": "➕ 바로 설치",
  "tab5.cam.all_installed": "모든 방에 설치됨",
  "tab5.photo.hint": "💡 카메라로 직접 찍은 사진과 설치형 몰래카메라로 촬영한 사진(<code>via: camera</code>)이 모두 여기에 저장됩니다. 사진은 상점에 판매하거나 협박의 증거로 사용할 수 있습니다. '사용됨 (spent)' 체크를 해제하면 판매 또는 사용 전 상태로 복원됩니다.",
  "tab5.photo.empty": "촬영된 사진이 없습니다.",
  "tab5.photo.filter_empty": "현재 출처 분류에 사진이 없습니다.",
  "tab5.photo.filter_all": "전체 ({n})",
  "tab5.photo.filter_manual": "📷 직접 촬영 ({n})",
  "tab5.photo.filter_cam": "📹 몰래카메라 ({n})",
  "tab5.photo.th_time": "촬영 시간",
  "tab5.photo.th_source": "출처",
  "tab5.photo.th_about": "대상",
  "tab5.photo.th_kind": "종류",
  "tab5.photo.th_look": "복장 / 표정",
  "tab5.photo.th_room": "장소", // [ORIG]
  "tab5.photo.th_preg": "임신한 배",
  "tab5.photo.th_spent": "사용됨",
  "tab5.photo.th_act": "작업",
  "tab5.photo.src_manual": "📷 직접 촬영",
  "tab5.photo.src_cam": "📹 몰래카메라",
  "tab5.photo.tag_secret": "비밀",
  "tab5.photo.kind.hame": "관계 셀카", // [TEMP]
  "tab5.photo.kind.bath": "목욕", // [TEMP]
  "tab5.photo.kind.solo": "자위", // [TEMP]
  "tab5.photo.kind.sleep_sex": "수면 중 관계", // [TEMP]
  "tab5.photo.kind.drunk_sex": "만취 중 관계", // [TEMP]
  "tab5.photo.kind.sex": "관계 도촬", // [TEMP]
  "tab5.photo.preg_yes": "🤰 예",
  "tab5.cam.install_tip": "선택한 방에 몰래카메라를 직접 설치합니다 (주인공 가방 재고는 소모되지 않음)",
  "tab5.photo.title_unified": "📷 사진·도촬 통합 앨범 (사진첩 {p} + 도촬 임시 {s})",
  "tab5.photo.filter_spy_shots": "🕵️ 도촬 임시 ({n})",
  "tab5.photo.btn_add": "➕ 사진 추가",
  "tab5.photo.opt_all": "전체",
  "tab5.photo.lbl_hero": "히로인",
  "tab5.photo.lbl_kind": "종류",
  "tab5.photo.lbl_spent": "사용",
  "tab5.photo.spent_unspent": "미사용",
  "tab5.photo.spent_done": "사용 완료",
  "tab5.photo.btn_sel_filtered": "☑ 현재 필터 전체 선택 ({n})",
  "tab5.photo.btn_unsel_filtered": "☐ 전체 선택 해제",
  "tab5.photo.btn_del_selected": "🗑️ 선택 삭제 ({n})",
  "tab5.photo.confirm_del_selected": "선택한 사진 {total}장을 삭제하시겠습니까? (일반 앨범: {p}장, 도촬 임시: {s}장)",
  "tab5.photo.src_spy_shots": "🕵️ 도촬 임시",
  "tab5.photo.btn_edit": "✏️ 편집",
  "tab5.photo.modal_add_title": "➕ 앨범 사진 추가",
  "tab5.photo.modal_edit_title": "✏️ 앨범 사진 편집",
  "tab5.photo.field_store": "저장 위치",
  "tab5.photo.store_photos": "일반 앨범 (pc.photos)",
  "tab5.photo.store_spy_shots": "도촬 임시 (pc.spy_shots)",
  "tab5.photo.field_with": "함께 찍힌 대상",
  "tab5.photo.field_costume": "복장",
  "tab5.photo.field_face": "표정",
  "tab5.photo.spy_no_secret_note": "도촬 임시 기록에는 secret 키 없음",
  "tab5.photo.cg_keep_note": "💡 저장 시 기존 cg 하위 객체 필드와 알 수 없는 키를 모두 그대로 유지합니다.",
  "tab5.photo.btn_save": "💾 사진 저장",

  // ui_modals
  "modal.assets.title": "🎒 소지품·선물 보관함 & 🏠 저택 개조 업그레이드",
  "modal.assets.note": "💡 <strong>팁</strong>: 일부 도구(카메라, 만능열쇠 등)는 <strong>1</strong>개만 있어도 영구적으로 사용할 수 있습니다. 선물 이름에 마우스를 올리면 해당 선물을 좋아하는 히로인을 확인할 수 있습니다.",
  "modal.assets.cat_drug": "💊 약품",
  "modal.assets.cat_tool": "🔧 도구",
  "modal.assets.cat_gift": "🎁 선물 (이름에 마우스를 올려 선호 대상 확인)",
  "modal.assets.fav_tip": "🎀 선호 대상: {names}｜세이브 키: pc.items.{id}",
  "modal.assets.estate_title": "🏠 저택 개조 업그레이드 (estate.upgrades)",
  "modal.assets.btn_all": "✨ 모두 해금",
  "modal.assets.btn_clear": "초기화",
  "modal.assets.estate_hint": "🏅 <strong>칭호 및 스킬 포인트 팁</strong>: 「황금 니토리 상」, 「정원의 큰 연못과 잉어」, 「저택의 간판」은 원래 <strong>신용 A (80) 이상</strong>이어야 구매 가능하며, 구매 시 칭호가 해금되고 스킬 포인트를 획득합니다.",
  "modal.assets.rank_a_tag": "{label} ★신용A 칭호",
  "modal.cycle.modal_title": "🩸 위험일 조정 및 주기 보정", // [UI]
  "modal.cycle.card_title": "🩸 위험일 조정 및 주기 보정", // [UI]
  "modal.cycle.in_game_prefix": "게임 내: ",
  "modal.cycle.opt_0": "0일 (오늘 위험일)",
  "modal.cycle.opt_0_fire": "🔥 0일 (위험일)",
  "modal.cycle.opt_rem": "위험일까지 {n}일 남음",
  "modal.cycle.btn_lock": "🧭 보정 적용", // [UI]
  "modal.cycle.btn_clear": "자동으로 복원", // [UI]
  "modal.cycle.phase_badge": "위상: {val}",
  "modal.cycle.phase_tip_ok": "읽기 전용 표시: 왼쪽 드롭다운에서 위험일까지 남은 일수를 조정하세요", // [UI]
  "modal.dates.title": "📅 【{name}】 데이트 일정 관리",
  "modal.dates.btn_add": "➕ 데이트 일정 추가",
  "modal.dates.empty": "현재 예정된 데이트 일정이 없습니다.",
  "modal.dates.th_day": "데이트 날짜",
  "modal.dates.th_slot": "시간대",
  "modal.dates.th_with": "데이트 대상",
  "modal.dates.th_met": "만남 완료",
  "modal.dates.th_act": "작업",
  "modal.dates.btn_cancel": "🗑️ 취소",
  "modal.intel.title": "🕵️ 【{name}】 보유 정보 (knowledge)",
  "modal.intel.summary": "💡 현재 총 <strong>{n}</strong>건의 정보(목격, 소문, 전달받은 사건 포함)를 보유 중이며, 개별 삭제하거나 일괄 초기화할 수 있습니다.",
  "modal.intel.btn_clear": "🗑️ 전체 초기화",
  "modal.intel.confirm_clear": "【{name}】이(가) 보유한 {n}건의 정보를 모두 초기화하시겠습니까?",
  "modal.intel.empty": "현재 보유한 정보 기록이 없습니다.",
  "modal.intel.th_day": "날짜",
  "modal.intel.th_actor": "행위자",
  "modal.intel.th_about": "대상",
  "modal.intel.th_kind": "사건 유형",
  "modal.intel.th_source": "출처",
  "modal.intel.th_room": "장소", // [ORIG]
  "modal.intel.th_act": "작업",
  "modal.ev.opt_empty": "없음 / 비어 있음",
  "modal.ev.opt_unknown": "❓ 불명",
  "modal.ev.alert_pick_actor": "먼저 「인식하는 아버지 (believes)」에서 구체적인 캐릭터를 선택하세요!",
  "modal.ev.alert_synced": "【{hero}】에게 【{actor}】와의 위험기 노콘 질내사정 증거 체인을 보완했습니다!",
  "modal.ev.dlog_header": "📋 위험기 성행위 판정 기록 (self.danger_log — 총 {n}건):",
  "modal.ev.dlog_empty": "(현재 기록 없음)",
  "modal.ev.dlog_chip": "Day {day} ｜ {actor} ｜ 방식: <code>{way}</code> ｜ 자각: {aware} ",
  "modal.ev.dlog_del_tip": "이 위험기 기록 삭제",
  "modal.adv.banner_html": "🧪 <strong>실험적 및 미검증 항목</strong>: {text}", // [UI]
  "modal.adv.banner_default": "아래 일부 항목의 메커니즘은 실측 확인이 필요하므로, 수정 전 원본 세이브를 백업해 두시기 바랍니다.", // [UI]
  "modal.adv.title": "🧪 【{name}】 고급 및 미검증 항목", // [UI]
  "modal.adv.pc_banner": "주인공의 체형, 칭호, 과거 경험 횟수 및 특수 장치 상태를 포함합니다.",
  "modal.adv.pc_card_extra": "👤 주인공 추가 상태",
  "modal.adv.pc_card_noncon": "🌀 최면 및 특수 장치 (pack.noncon)",
  "modal.adv.hero_banner": "알려진 선호 선물, 복장/만취 플래그, 최면 깊이 및 각 대상과의 고급 일수·기억 카운트를 포함합니다.",
  "modal.adv.hero_card_self": "🎀 【{name}】 자체 고급 상태",
  "modal.adv.hero_card_sides": "💞 대상 관계 고급 카운트",
  "modal.adv.hero_sides_empty": "대상 관계 데이터가 없습니다.",
  "modal.adv.hero_card_counts": "📊 후천 소질 카운트 및 흔적 일정",
  "modal.adv.btn_clear_mark": "🧹 흔적 제거",
  "modal.adv.btn_cancel_report": "✕ 일정 취소",
  "modal.adv.man_banner": "남캐 지시 남은 일수(손 떼기/노리기), 마비/최면 플래그 및 행동 카운트를 포함합니다.",
  "modal.adv.man_card_cmd": "🎯 지시 및 행동 카운트",
  "modal.adv.man_card_status": "💊 이상 및 약효 상태",
  "modal.adv.btn_sync_believes": "🔗 동기화",
  "modal.adv.sync_believes_tip": "「인식하는 아버지」만 직접 수정하면 날짜가 지날 때 게임이 불명으로 재계산할 수 있습니다. 동기화를 클릭하면 위험기 및 기억 기록이 자동 보완됩니다",
  "modal.titles.title": "🏅 주인공 칭호 및 비결 (스킬 트리) 관리", // [UI]
  "modal.titles.equipped_lbl": "현재 장착 칭호:", // [UI]
  "modal.titles.pts_total": "총 {total}포인트 (기본 1 + 칭호 {open})", // [UI]
  "modal.titles.pts_spent": "사용 {spent}포인트", // [UI]
  "modal.titles.pts_rem": "잔여 {rem}포인트", // [UI]
  "modal.titles.pts_over": "초과 {rem}포인트", // [UI]
  "modal.titles.over_warn": "⚠️ 현재 사용 포인트가 정상 상한을 초과했습니다 (초과 적용은 가능하지만, 게임 내에서 「재분배」를 클릭하면 정상 포인트로 자동 재계산됩니다).", // [UI]
  "modal.titles.btn_unlock_all": "🔓 모든 칭호 해금", // [UI]
  "modal.titles.btn_max_all": "⚡ 모든 스킬 최대 레벨", // [UI]
  "modal.titles.max_all_tip": "일반 13개 비결 계열을 모두 최대 Lv로 설정합니다 (번외 4항목 제외 · 포인트 상한 초과)", // [UI]
  "modal.titles.btn_reset_lv": "🧹 스킬 배분 초기화", // [UI]
  "modal.titles.btn_revert": "↺ 세이브로 복원", // [UI]
  "modal.titles.tag_default": "기본 개방", // [UI]
  "modal.titles.lv_zero": "0", // [UI]
  "modal.titles.cond_prefix": "조건:", // [UI]
  "modal.titles.v14_decoupled_note": "💡 칭호와 비결은 서로 독립적입니다. 칭호를 1개 해금할 때마다 포인트 +1이 추가되며, 일반 13종 및 번외 4종 비결을 자유롭게 설정할 수 있습니다(마우스 오버 시 일본어 원문 및 키 표시).", // [UI]
  "modal.titles.cat.titles_pool": "🏅 칭호 해금 및 포인트 원천 (15종)", // [UI]
  "modal.titles.sub_general_titles": "일반 칭호 (해금당 +1 pt · 기본 「집주인」 1 pt 포함 / 마우스 오버 시 조건 표시)", // [UI]
  "modal.titles.sub_estate_titles": "저택 인테리어 칭호 (해금당 +1 pt · 신용 A 인테리어 연동)", // [UI]
  "modal.titles.estate_bonus_tag": "+1 비결 포인트", // [UI]
  "modal.titles.estate_owned": "인테리어 보유", // [UI]
  "modal.titles.estate_not_owned": "인테리어 미보유", // [UI]
  "modal.titles.cat.unknown": "🔍 세이브에서 감지된 기타 칭호/스킬 ({n})", // [UI]
  "modal.titles.unknown_hint": "아래는 세이브에서 감지되었으나 아직 등록되지 않은 칭호 또는 스킬 ID이며, 해금 상태와 레벨을 직접 조정할 수 있습니다.", // [UI]
  "modal.titles.unknown_kind_title": "칭호", // [ORIG]
  "modal.titles.unknown_kind_skill": "마음가짐", // [ORIG]
  "modal.titles.unknown_lv": "레벨:", // [UI]
  "modal.titles.unknown_del": "제거", // [UI]
  "modal.adv.btn_clear_leaving": "퇴거 해제",
  "modal.adv.btn_del_ask_tip": "삭제하면 다시 확인창이 뜨거나 쿨다운이 초기화됩니다",
  "modal.adv.btn_clear_ask": "전체 삭제",
  "modal.cycle.mode_auto": "🌙 자동 계산 (기본)", // [UI]
  "modal.cycle.mode_manual": "🧭 수동 보정 (현재 세션)", // [UI]
  "modal.cycle.status_auto": "🌙 자동 계산 공식이 적용 중입니다 (수동 설정 불필요, 불러오기 즉시 반영).", // [UI]
  "modal.cycle.status_manual_ready": "🧭 수동 보정 모드 (현재 기본 오프셋 사용 중·이번 세션만 유효. 아래에서 미임신 히로인 표시에 맞춰 확정할 수 있습니다).", // [UI]
  "modal.cycle.status_manual_locked": "🧭 Day {day} 기준 수동 오프셋 적용 중 (현재 세션만 유효, 다른 세이브를 불러오면 자동으로 초기화됩니다).", // [UI]
  "modal.cycle.hint_auto_html": "<strong>현재 상태</strong>: {status}<br>아래 각 히로인의 드롭다운을 변경하면 자동으로 역산해 <code>cycle_phase</code>를 덮어씁니다. 향후 게임 업데이트로 주기 공식이 바뀌면 「🧭 수동 보정」으로 전환하세요.", // [UI]
  "modal.cycle.hint_manual_html": "<strong>현재 상태</strong>: {status}<br><strong>① 기준 맞추기 (세이브 미수정)</strong>: 게임 내 미임신 히로인의 남은 일수를 선택하고 「🧭 보정 적용」을 누르면 해당 오프셋으로 전체 화면을 다시 계산합니다 (각 히로인의 <code>cycle_phase</code>도 함께 표시).<br><strong>② 위험일 조정 (세이브 수정)</strong>: 아래 드롭다운을 수정하면 현재 오프셋 기준으로 <code>cycle_phase</code>를 역산해 기록합니다.", // [UI]
  "modal.intel.scope_recent": "최근 1일 ({n})", // [UI]
  "modal.intel.scope_all": "전체 ({n})", // [UI]
  "modal.intel.empty_recent": "최근 1일 이내에 추가된 정보가 없습니다. 위의 「전체」를 눌러 이전 기록을 확인하세요.", // [UI]
  "modal.intel.btn_go_hub": "↗ 약점·소문 보관함", // [UI]
  "modal.intel.btn_go_hub_tip": "「이력·약점·기록 ➔ 약점·소문 보관함」으로 이동하여 전체 필터링 및 관리", // [UI]
  "modal.intel.cur_day_tag": "오늘 Day {day}", // [UI]
  "modal.cycle.btn_random": "🎲 무작위", // [UI]
  "modal.cycle.btn_random_tip": "모든 히로인의 위상을 개별 무작위 재추첨 (0~3)", // [UI]
  "modal.cycle.btn_balanced": "🔀 균등 분배", // [UI]
  "modal.cycle.btn_balanced_tip": "모든 히로인을 0~3 위상에 균등 배정 후 셔플", // [UI]
  "modal.cycle.btn_wl_stagger": "🎯 화이트리스트 분산", // [UI]
  "modal.cycle.btn_wl_stagger_tip": "체험판 대상 4명({names})에게 0~3을 중복 없이 배정하고 나머지도 균등 분배", // [UI]
  "modal.cycle.ovul_on_tip": "오늘 배란유발제 적용 중 · 클릭하여 해제 (약효 상태만 변경, 사용 기록 미변경)", // [UI]
  "modal.cycle.ovul_off_tip": "클릭하여 오늘 배란유발제 켜기 (약효 상태만 변경, 사용 기록 미기록)", // [UI]
  "modal.cycle.ovul_preg_locked_tip": "임신 중에는 오류 방지를 위해 배란유발제 스위치가 잠겨 있습니다", // [UI]
  "modal.assets.cat_other": "📦 기타 / 미분류",
  "modal.cycle.ovul_preg_clear_tip": "⚠️ 임신 중이나 배란유발제 효과가 남아 있습니다 (클릭 시 단방향 해제 후 임신 잠금 상태로 전환)",
  "tab2.add_man.btn_go_depart": "↗ 퇴거 이동",
  "tab2.add_man.btn_go_depart_tip": "「🚪 하숙인 퇴거」 시나리오로 이동합니다 (차이 미리보기 및 1단계 되돌리기 지원)",
  "tab2.add_man.err_remap_failed": "하숙인 ID 변경 적용에 실패했습니다 (사유: {reason}).",
  "modal.events.title": "📅 특수 날짜 이벤트 일정 개요",
  "modal.events.hint": "당일 및 예약된 특수 날짜 이벤트를 확인합니다. 생성이나 일정 조정은 시나리오 매크로를 이용해 주세요.",
  "modal.events.btn_go_macro": "🎉 이벤트 시나리오로 이동 ↗",
  "modal.events.sec_today": "☀️ 당일 진행 중 이벤트 (flags.today_event)",
  "modal.events.today_locked": "🔒 진행 중 · 제거 불가",
  "modal.events.today_locked_tip": "당일 이벤트는 이른 아침에 이미 시작되어 대사 및 상태 오류를 방지하기 위해 도중 제거할 수 없습니다.",
  "modal.events.today_empty": "오늘 진행 중인 특수 날짜 이벤트가 없습니다.",
  "modal.events.sec_next": "📅 예약된 미래 이벤트 (flags.next_event)",
  "modal.events.btn_cancel_next": "🗑️ 예약 취소",
  "modal.events.confirm_cancel_next": "예약된 【Day {day} {name}】 일정을 취소하시겠습니까?",
  "modal.events.confirm_cancel_next_guests": "같은 날(Day {day}) 미리 지정된 연회 손님 명단이 감지되었습니다. 함께 제거하시겠습니까?",
  "modal.events.next_in_days": "Day {day} (+{offset}일)",
  "modal.events.next_date_conflict": "⚠️ 해당 날짜에 {n}건의 데이트 일정이 겹칩니다: {list}",
  "modal.events.next_empty": "현재 예약된 미래 이벤트가 없습니다.",
  "modal.events.sec_history": "📜 이전 연회 기록 잔류 (오늘 이벤트 아님)",
  "modal.events.btn_clear_history": "🧹 잔류 기록 정리",
  "modal.events.confirm_clear_history": "이전 연회 잔류 기록을 삭제하시겠습니까? 오늘 이벤트에는 영향을 주지 않습니다.",
  "modal.events.history_desc": "게임 사양상 연회 종료 후에도 손님 및 대사 기록 키가 자동으로 지워지지 않습니다. 아래는 이전 연회 기록입니다.",
  "modal.dates.title_all": "📅 전체 세이브 데이트 일정 개요",
  "modal.dates.scope_target": "{name} ({n})",
  "modal.dates.summary_plain": "날짜, 시간대, 대상 및 만남 상태를 직접 조정할 수 있으며 같은 날 같은 시간대 중복을 자동 확인합니다.",
  "modal.dates.btn_history": "📍 데이트 장소 이력",
  "modal.dates.history_title": "📍 {name} 데이트 장소 이력 (누적 {total}회 · 방문 {spots}곳)",
  "modal.dates.history_visited": "방문한 장소:",
  "modal.dates.history_none": "아직 데이트 장소 기록이 없습니다 (heroines.{hero}.dates 비어 있음).",
  "modal.dates.history_unvisited": "미방문 알려진 데이트 장소:",
  "modal.dates.history_all_visited": "모든 장소를 방문했습니다!",
  "modal.dates.conflict_banner": "⚠️ 같은 날 같은 시간대 데이트 중복이 {n}건 감지되었습니다 (만남 상태 무관). 이벤트 충돌에 유의하세요.",
  "modal.dates.btn_view_all_conflicts": "전체 보기로 충돌 확인",
  "modal.dates.th_owner": "신청자",
  "modal.dates.tag_hero_conflict": "⚠️ 히로인 중복",
  "modal.dates.tag_hero_conflict_tip": "같은 시간대에 다른 신청자와도 데이트 예정 있음: {names}",
  "modal.dates.tag_owner_conflict": "⚠️ 중복 예약",
  "modal.dates.tag_owner_conflict_tip": "동일 신청자가 같은 시간대에 다른 히로인과도 약속됨: {names}",
  "modal.dates.extra_keys_tip": "원본 추가 키 유지됨: {keys}",
  "modal.changes.title": "📋 이번 변경 사항 확인",
  "modal.changes.title_export": "📋 내보내기 전 변경 사항 확인",
  "modal.changes.total_badge": "총 {n}건 변경",
  "modal.changes.cat_all": "전체 ({n})",
  "modal.changes.cat_pc": "👤 주인공",
  "modal.changes.cat_hero": "🎀 히로인",
  "modal.changes.cat_man": "🧑 하숙인",
  "modal.changes.cat_world": "🗺️ 지도 및 규칙",
  "modal.changes.cat_collection": "🔮 보주 및 사진",
  "modal.changes.cat_other": "📦 기타",
  "modal.changes.search_ph": "항목명, 키 이름 또는 값 검색...",
  "modal.changes.content_men_note": "💡 내보내기 시 $.content.men에 누락된 하숙인 유형 표시명({patterns})을 자동 보완합니다 (시간대 전환 오류 방지, 변경 건수 미포함).",
  "modal.changes.empty_all": "복원되지 않은 변경 항목이 없습니다. 처음 불러온 상태와 완전히 동일합니다.",
  "modal.changes.empty_filter": "현재 분류 또는 검색 조건에 일치하는 변경 항목이 없습니다.",
  "modal.changes.btn_revert": "↺ 복원",
  "modal.changes.btn_jump": "↗ 이동하여 보기",
  "modal.changes.high_coupling_tag": "⚠️ 복합 연동 · 원래 탭에서 조정",
  "modal.changes.arr_summary": "기존 {oldN}건 ➔ 현재 {newN}건",
  "modal.changes.added_man_summary": "하숙인 {name} 추가 (연관 구조 {n}건 함께 생성)",
  "modal.changes.val_missing": "(없음)",
  "modal.changes.val_deleted": "(삭제됨)",
  "modal.changes.val_empty_str": "\"\" (빈 문자열)",
  "modal.changes.obj_created": "복합 기록 생성됨",
  "modal.changes.obj_cleared": "복합 기록 삭제됨",
  "modal.changes.obj_changed": "복합 기록 변경됨",
  "modal.changes.btn_export_confirm": "💾 확인 완료, 지금 내보내기",
  "modal.changes.btn_snap_before": "📸 변경 전 원본 스냅샷",
  "modal.changes.btn_snap_before_tip": "이번 변경 전의 원본 수치를 기록합니다 (기본 1회성 활성화). 플레이 후 선택 복원에 유용합니다",
  "modal.changes.btn_snap_after": "📸 변경 후 목표 스냅샷",
  "modal.changes.btn_snap_after_tip": "이번 변경 후의 목표 수치를 기록해 추후 원클릭 적용이나 불러오기 자동 적용에 활용합니다",
  "modal.snapshots.title": "📸 수치 스냅샷 및 자동 적용 관리",
  "modal.snapshots.auto_master": "⚡ 불러오기 시 자동 적용 마스터 스위치",
  "modal.snapshots.order_hint": "💡 여러 항목을 선택하거나 자동 적용 시 목록의 「위에서 아래로」 순차 적용됩니다 (아래 항목이 위를 덮어씀).",
  "modal.snapshots.btn_preset": "➕ 프리셋 추출",
  "modal.snapshots.btn_new": "➕ 빈 스냅샷 추가",
  "modal.snapshots.btn_import": "📥 JSON 가져오기",
  "modal.snapshots.btn_export": "📤 JSON 내보내기",
  "modal.snapshots.empty": "저장된 수치 스냅샷이 없습니다. 상단의 「➕ 프리셋 추출」이나 「📋 이번 변경」에서 바로 저장할 수 있습니다.",
  "modal.snapshots.tag_oneshot": "1× 1회성",
  "modal.snapshots.tag_items": "{n}개 항목",
  "modal.snapshots.tag_auto": "⚡ 자동",
  "modal.snapshots.btn_pick_apply": "🔎 미리보기 / 선택 적용",
  "modal.snapshots.btn_apply_checked": "▶ 선택한 스냅샷 순차 적용 ({n})",
  "modal.snapshots.pick_title": "🔎 미리보기 및 선택 적용: {name}",
  "modal.snapshots.edit_title_new": "➕ 새 수치 스냅샷 추가",
  "modal.snapshots.edit_title": "✏️ 수치 스냅샷 편집: {name}",
  "modal.snapshots.confirm_title": "⚡ 불러오기 자동 적용 확인",
  "modal.snapshots.confirm_apply_btn": "▶ 지금 적용",
  "modal.snapshots.confirm_skip_btn": "건너뛰기 (원본 유지)",
  "modal.snapshots.day_gap_warn": "⚠️ 스냅샷 출처는 Day {srcDay}이며 현재 세이브 Day {curDay}와 {gap}일 차이가 납니다. 적용 여부를 확인해 주세요.",
  "modal.settings.title": "⚙️ 에디터 설정 및 브라우저 저장 데이터 관리",
  "modal.settings.sec_behavior": "🎛️ 분석, 변경 확인 및 스냅샷 설정",
  "modal.settings.opt_whitelist": "전황 2.0에서 기본으로 체험판 친밀 가능 화이트리스트만 표시 (새로고침 후 유지)",
  "modal.settings.opt_export_confirm": "세이브 내보내기 전 「📋 이번 변경 사항 확인」 창 자동 열기 (기본 꺼짐)",
  "modal.settings.opt_snap_auto": "메인 세이브를 불러올 때 활성화된 수치 스냅샷 자동 적용",
  "modal.settings.opt_snap_mode": "불러오기 자동 적용 알림 방식",
  "modal.settings.mode_banner": "배너 알림 + 원클릭 되돌리기 (기본)",
  "modal.settings.mode_confirm": "적용 전 확인 창 표시",
  "modal.settings.mode_silent": "조용히 적용 (변경 건수만 갱신)",
  "modal.settings.sec_storage": "💾 브라우저 저장 데이터(localStorage) 백업 및 분할 초기화",
  "modal.settings.btn_export_all": "📤 전체 데이터 백업 내보내기 (.json)",
  "modal.settings.btn_import_all": "📥 백업 가져오기 (.json)",
  "modal.settings.btn_reset_prefs": "↺ UI 및 필터 설정만 초기화",
  "modal.settings.btn_reset_snaps": "🗑️ 수치 스냅샷만 삭제",
  "modal.settings.btn_reset_bps": "🗑️ 프리셋 및 모집 조합만 삭제",
  "modal.settings.btn_reset_all": "⚠️ 모든 저장 데이터 공장 초기화",
  "modal.settings.stat_bp_title": "📋 프리셋 및 모집 조합",
  "modal.settings.stat_bp_val": "하숙인 {man} · 히로인 {hero} · 조합 {roster}",
  "modal.settings.stat_snap_title": "📸 수치 스냅샷",
  "modal.settings.stat_snap_val": "총 {total}개 (⚡ 자동 {auto}개)",
  "modal.settings.stat_pref_title": "🎛️ UI 및 필터 설정",
  "modal.settings.stat_pref_val": "{used} / {total}개 키 저장됨",
  "modal.settings.msg_import_full": "✓ 전체 백업을 복원했습니다 (프리셋 {bps} · 조합 {rosters} · 스냅샷 {snaps} · 설정 {prefs}키). 언어·필터 변경 시 새로고침을 권장합니다.",
  "modal.settings.msg_import_snaps": "✓ 단독 스냅샷 백업을 가져왔습니다 ({n}개).",
  "modal.settings.msg_import_bps": "✓ 프리셋 백업을 가져왔습니다 (하숙인 {man} · 히로인 {hero} · 조합 {roster}).",
  "modal.settings.confirm_reset_prefs": "전체 {n}개의 UI 및 필터 설정을 초기화하시겠습니까? (프리셋과 스냅샷은 유지됩니다.)",
  "modal.settings.msg_reset_prefs": "✓ UI 및 필터 설정을 초기화했습니다. 모든 탭의 메모리 필터를 완전히 초기화하려면 페이지를 새로고침하세요.",
  "modal.settings.confirm_reset_snaps": "저장된 수치 스냅샷 {n}개를 모두 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
  "modal.settings.msg_reset_snaps": "✓ 모든 수치 스냅샷을 삭제했습니다.",
  "modal.settings.confirm_reset_bps": "모든 사용자 프리셋과 직업소개소 모집 조합을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
  "modal.settings.msg_reset_bps": "✓ 모든 프리셋과 모집 조합을 삭제했습니다.",
  "modal.settings.confirm_reset_all": "모든 브라우저 저장 데이터(프리셋, 모집 조합, 스냅샷, 전체 설정)를 삭제하고 페이지를 새로고침하시겠습니까?",
  "modal.snapshots.msg_imported": "✓ 수치 스냅샷 {n}개를 가져왔습니다.",
  "modal.snapshots.msg_preset_empty": "⚠️ 현재 세이브에 이 프리셋으로 추출할 수 있는 항목이 없습니다.",
  "modal.snapshots.msg_created": "✓ 스냅샷 「{name}」을(를) 생성했습니다 (총 {n}개 항목).",
  "modal.snapshots.preset_pc_res": "💰 주인공 자원 (행동력 / 체력 / 돈 / 콘돔)",
  "modal.snapshots.preset_pc_items": "🎒 주인공 보유 아이템 (1개 이상)",
  "modal.snapshots.preset_all_fert": "🤰 전체 히로인 임신하기 쉬운 정도",
  "modal.snapshots.preset_hero_pre": "🎀 선택한 히로인의 상호작용 전 상태 추출",
  "modal.snapshots.msg_applied_multi": "✓ 스냅샷 {snaps}개를 적용했습니다 ({applied}개 항목 업데이트{skippedNote}).",
  "modal.snapshots.msg_applied_one": "✓ 「{name}」을(를) 적용했습니다 ({applied}개 항목 업데이트{skippedNote}).",
  "modal.snapshots.pick_summary": "업데이트 예정 {apply}개 · 동일 {same}개 · 대상 없음 건너뜀 {skip}개",
  "modal.snapshots.btn_sel_updates": "☑ 업데이트 항목 전체 선택",
  "modal.snapshots.th_field": "항목명",
  "modal.snapshots.th_diff": "현재 값 ➔ 스냅샷 값",
  "modal.snapshots.th_status": "상태",
  "modal.snapshots.st_apply": "업데이트",
  "modal.snapshots.st_same": "동일함",
  "modal.snapshots.st_skip": "⚠️ 대상 없음 건너뜀",
  "modal.snapshots.btn_apply_items": "▶ 선택한 항목 적용 ({n})",
  "modal.snapshots.lbl_name": "스냅샷 이름",
  "modal.snapshots.ph_name": "예: 테스트용 초반 체력 및 행동력",
  "modal.snapshots.lbl_note": "메모",
  "modal.snapshots.ph_note": "선택 메모...",
  "modal.snapshots.flag_auto": "⚡ 불러오기 시 자동 적용",
  "modal.snapshots.flag_oneshot": "1× 1회성 (적용 성공 후 자동 해제)",
  "modal.snapshots.items_head": "스냅샷 항목 목록 (총 {n}개)",
  "modal.snapshots.op_set": "설정 (set)",
  "modal.snapshots.op_delete": "삭제 (delete)",
  "modal.snapshots.quick_pick_ph": "— 자주 쓰는 안전한 항목 빠르게 선택 —",
  "modal.snapshots.ph_path": "키 경로 (예: heroines.reimu.self.drunk)",
  "modal.snapshots.ph_val": "목표 값 (예: 0 / high)",
  "modal.snapshots.btn_add_item": "➕ 항목 추가",
  "modal.snapshots.err_high_coupling": "⚠️ 해당 경로는 고결합 복합 구조(임신/성교 기록 등)이므로 수치 스냅샷에 추가할 수 없습니다.",
  "modal.snapshots.err_invalid_path": "⚠️ 키 경로 형식이 잘못되었거나 금지된 키 이름이 포함되어 있습니다.",
  "modal.snapshots.btn_save": "💾 스냅샷 저장",
  "modal.snapshots.err_name_required": "⚠️ 스냅샷 이름을 먼저 입력해 주세요.",
  "modal.snapshots.msg_saved": "✓ 스냅샷 「{name}」을(를) 저장했습니다.",
  "modal.snapshots.confirm_summary": "자동 스냅샷 {snaps}개를 순차 적용합니다: 업데이트 예정 {apply}개, 동일 {same}개, 대상 없음 건너뜀 {skip}개.",
  "modal.snapshots.def_name_before": "변경 전 원본 스냅샷",
  "modal.snapshots.def_name_after": "변경 후 목표 스냅샷",
  "modal.snapshots.def_name_pc_res": "주인공 자원 스냅샷",
  "modal.snapshots.def_name_pc_items": "주인공 보유 아이템 스냅샷",
  "modal.snapshots.def_name_hero_pre": "{name} 상호작용 전 상태",
  "modal.snapshots.def_name_all_fert": "전체 히로인 임신하기 쉬운 정도",
  "modal.titles.extra_note": "「반드시 성공」과 「반드시 실패」는 상호배타적으로 자동 전환됩니다.",
  "modal.titles.extra_mutex_tag": "⇄ 상호배타",

  // ui_help
  "help.btn_copy_path": "📋 바로가기 경로 복사 (%APPDATA%)",
  "help.btn_copied": "✅ 경로가 복사되었습니다!",
  "help.copy_fallback": "다음 세이브 파일 경로를 직접 복사해 주세요:",
  "help.modal.title": "📖 세이브 편집기 사용 설명, 업데이트 내역 및 관련 링크",
  "help.tab.guide": "📖 기능 상세 안내",
  "help.tab.changelog": "📝 업데이트 로그",
  "help.tab.about": "ℹ️ 도구 정보·관련 링크", // [UI]
  "help.welcome.start_title": "📂 빠른 시작 및 세이브 경로",
  "help.welcome.start_desc": "상단의 「<strong>세이브 불러오기</strong>」 버튼을 클릭하거나 <code>save_*.json</code>, <code>progress.json</code>, <code>orbs/*.json</code> 파일을 창 아무 곳에나 드래그하여 바로 편집할 수 있습니다.",
  "help.welcome.path_label": "기본 세이브 바로가기 경로 (아래 버튼으로 복사해 파일 탐색기 주소창에 붙여넣고 Enter를 누르면 자동으로 열립니다):",
  "help.welcome.safety_hint": "🔒 <strong>개인정보 및 안전</strong>: 이 도구는 브라우저 로컬 환경에서만 실행되며 세이브 데이터를 업로드하지 않습니다. 수정 전 원본 세이브를 백업해 두시기 바랍니다.",
  "help.welcome.path_display": "실제 경로 참고: C:\\Users\\<사용자 이름>\\AppData\\Roaming\\Godot\\app_userdata\\GodotEra2",
  "help.welcome.feat_title": "✨ 핵심 기능 안내",
  "help.welcome.feat_list_html": "<ul style=\"margin:0; padding-left:18px;\"><li><strong>📊 상태 및 관계 개요</strong>: 12히로인 동적 상태표(특수 날짜 이벤트 버튼 포함), SVG 관계도, 히트맵 및 전황 2.0(잠재 위험 예보·암면 내역·다중 세이브 추이).</li><li><strong>👤 캐릭터 개별 편집</strong>: 주인공·히로인·하숙인 편집(칭호·비결·소지품·중복 감지 데이트·고급 항목) 및 11종 「<strong>🧪 시나리오 [실험]</strong>」.</li><li><strong>🎛️ 캐릭터 설정 및 모집 관리</strong>: 히로인 성격표·하숙인 6축표, <strong>프리셋·리롤</strong>, 하숙인 관리 및 직업소개소.</li><li><strong>📜 경력·약점·기록 조회</strong>: 친밀·위험일 기록, 약점·소문, 약물 이력, 연표, 대사 도감 및 두 세이브 비교.</li><li><strong>🗺️ 지도 배치 및 시스템 규칙</strong>: 환상향 8구역 49실 이동, 3종 동거·거주 관리, 위험일 조정 및 부채·잔류 정리.</li><li><strong>🔮 기억의 보주 및 사진첩</strong>: 3계층 기억의 보주 편집, 몰래카메라 및 통합 사진첩 관리. 상단에 「<strong>📋 이번 변경</strong>」, 「<strong>📸 스냅샷</strong>」, 「<strong>⚙️ 설정</strong>」 제공.</li></ul>", // [UI]
  "help.welcome.btn_open_guide": "📖 전체 기능 상세 안내 및 업데이트 로그 보기",
  "help.welcome.game_title": "🎮 게임 본편 소개: 《문란한 환상향 생활》", // [UI]
  "help.about.creator_line": "게임 원작자: {creator} (체험판 다운로드 및 전작 구매는 아래 공식 페이지를 이용해 주세요)",
  "help.about.game_intro_html": `<p style="margin:0 0 8px 0;">전작 『ふしだら幻想郷ルームシェア』의 후속작으로 개발 중인 『문란한 환상향 생활』(체험판)입니다.</p>
<p style="margin:0;">저택을 거점으로 환상향 곳곳을 돌아다니며 만난 캐릭터들과 함께 일하고 데이트하며 친밀도를 쌓고, 가까워지면 저택에 초대해 한 지붕 아래에서 동거 생활을 즐길 수 있는 생활 시뮬레이션 게임입니다.</p>`, // [UI]
  "help.welcome.notice_banner_html": "<div style=\"font-weight:bold; color:#fab387; margin-bottom:4px;\">⚠️ 비공식 도구 안내 (필독)</div><ul style=\"margin:0; padding-left:18px;\"><li><strong>비공식 개인 제작 도구</strong>: 본 세이브 에디터는 개인(<a href=\"https://github.com/kinor038591/shameless-gensokyo-life-save-editor\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline;\">GitHub: kinor038591</a>)이 제작·관리하며 게임 원작자 「<strong>大アザラシ帝国</strong>」와 일절 관련이 없습니다. 에디터의 오류나 세이브 수정으로 발생한 문제는 게임 원작자에게 문의하지 마시고 본 프로젝트의 GitHub로 제보해 주세요.</li><li><strong>역컴파일·소재 수록 없음</strong>: 일반 플레이에서 생성되는 세이브 파일(JSON) 관찰만을 바탕으로 제작되었으며 게임 본체의 역컴파일이나 이미지·음성·시나리오 등 게임 소재 수록·재배포는 일절 하지 않았습니다.</li><li><strong>지원 버전 및 유지보수</strong>: 현 버전(<code>v4.9.4</code>)은 체험판 <strong>ver 0.5 / 0.51</strong>(<code>Save v52</code>) 전용입니다. 아직 체험해 보지 못한 게임 메커니즘이 많아 일부 기능이 미완성이거나 표기가 실기와 다소 다를 수 있으며, 개인 취미로 <strong>비정기적으로 업데이트</strong>됩니다. <button type=\"button\" class=\"notice-inline-link\" data-open-help=\"about\">ℹ️ 도구 정보 및 구버전 ↗</button></li></ul>", // [UI]
  "help.link.demo": "⬇️ 본작 체험판 다운로드 (Ci-en)",
  "help.link.prev_work": "🛒 전작 《ルームシェア》 구매 (DLsite)",
  "help.link.cien": "📰 게임 원작자 Ci-en 페이지 (업데이트 소식)",
  "help.link.twitter": "𝕏 게임 원작자 X 페이지 (@AzarashiEmpire)",
  "help.guide.content_html": "<div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">💡 주요 조작 팁 및 단축키</h3><ul style=\"margin:0; padding-left:18px;\"><li><strong>내부 키 이름 확인</strong>: 항목 이름, 소질, 선물 또는 칭호에 마우스를 올리면 해당 세이브 영문 키 이름과 효과 설명을 확인할 수 있습니다.</li><li><strong>개별 및 전체 복원</strong>: 수정된 수치 왼쪽에 <code>↺</code> 복원 버튼(연속 클릭 오작동 방지 배치)이 표시되며, 상단 툴바에서 전체 복원도 가능합니다.</li><li><strong>빠른 이동 및 포커스</strong>: 개요 표와 전황 대시보드에서 캐릭터 이름을 클릭하면 편집 화면으로 바로 이동합니다. SVG 관계도에서는 <strong>노드 클릭</strong>으로 포커스(<code>Esc</code> 해제)하고 하단 포커스 카드에서 편집 화면으로 이동할 수 있습니다.</li><li><strong>키보드 단축키</strong>: 숫자 키 <code>1</code>~<code>6</code>으로 메인 탭 전환, <code>Q</code> / <code>E</code>로 서브 탭 순환, <code>Esc</code>로 창 닫기.</li></ul></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🏅 칭호 및 비결(스킬 트리) &amp; 🧪 시나리오 [실험]</h3><p style=\"margin:0;\">주인공 화면 상단 버튼에서 「<strong>🏅 칭호 및 비결</strong>」을 열어 15종 칭호 해금과 일반 13종 및 번외 4종 비결(행동력/체력 미소모, 반드시 성공/실패)을 독립 배분할 수 있습니다(포인트 잔액 표시 및 초과 배분 허용, 방 5개 달성 또는 신용 A 개조 3종 구매 시에도 자동 해금). 「👤 캐릭터 개별 편집」 우측에는 「🏠 입주 및 동거 배치」·「🚪 하숙인 퇴거」·「🎉 특수 날짜 이벤트」를 포함한 11종의 「<strong>🧪 시나리오 [실험]</strong>」이 제공되며 차이 미리보기와 1단계 실행 취소(<code>↺ 이전 시나리오 되돌리기</code>)를 지원합니다.</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🔍 두 세이브 차이 비교 &amp; 🏆 전황 순위 및 추이 2.0</h3><p style=\"margin:0;\">「📜 경력 조회 ➔ <strong>🔍 세이브 차이 비교</strong>」는 현재 세이브를 슬롯 B에 자동 배치하며, 이전 세이브를 슬롯 A에 드래그하면 분류/캐릭터/실시간 검색/노이즈 필터, 요약 복사 및 안전 잠금 해제 부분 되돌리기를 사용할 수 있습니다. 「🏆 전황 순위 및 추이」는 <strong>경쟁 및 페이스</strong>, <strong>혈통·리스크·암면</strong>, <strong>타임라인 및 추이</strong>의 3가지 뷰를 제공하며 여러 날짜의 세이브를 드래그하면 추이 그래프(범례의 <code>🎯</code> 버튼으로 단독 보기)와 「⚡ 세이브 간 주요 변동 및 관련 기록」 요약이 자동 생성됩니다.</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">⚙️ 캐릭터 프리셋(Blueprint), 하숙인 리롤 및 직업소개소</h3><p style=\"margin:0;\">설계표 또는 개별 창의 「📋 프리셋 / 리롤」이나 「📋 프리셋」을 눌러 4구역 고정 차이 미리보기 및 일괄 JSON 백업으로 프리셋을 저장/적용할 수 있습니다. 하숙인 창에는 <strong>🎲 원형별 리롤</strong>(개별 유지 잠금, 원형별 4대 능력치 편차, 오작동 닫기 보호 포함)이 통합되어 있으며 「⚙️ 하숙인 관리」 및 직업소개소와 5종 균형 원형 생성기를 공유합니다.</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🩸 위험일 자동 계산 &amp; 🔮 기억의 보주 3계층 저장</h3><p style=\"margin:0;\">위험일은 기본 「<code>🌙 자동 계산</code>」 공식으로 별도 보정 없이 동작하며, 조정 창에서 3종 위상 리롤(무작위/균등/화이트리스트 분산)과 배란유발제 토글을 지원합니다(향후 게임 패치로 공식 변경 시 「<code>🧭 수동 보정</code>」 전환 가능). 기억의 보주는 현장(<code>save_*.json</code>), 회수 완료(<code>progress.json</code>), 장기 보관(<code>orbs/1_orb*.json</code>) 파일을 모두 직접 드래그해 편집할 수 있습니다.</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">📋 이번 변경 확인, 📸 수치 스냅샷 및 ⚙️ 설정 센터</h3><p style=\"margin:0;\">편집 후 상단 「<strong>📋 이번 변경</strong>」에서 모든 변경 사항을 모아 보고 개별 <code>↺ 복원</code>·<code>↗ 이동하여 보기</code>를 실행하거나 바로 「<strong>📸 수치 스냅샷</strong>」(변경 전 1회성 원본 스냅샷·프리셋 추출·불러오기 시 자동 적용 및 배너 원클릭 되돌리기)으로 저장할 수 있습니다. 상단 툴바 「<strong>⚙️ 설정</strong>」에서 전황 화이트리스트 유지, 내보내기 전 확인, 전체 브라우저 저장 데이터 백업/분할 초기화를 관리하며, 11번째 시나리오 「<strong>🎉 특수 날짜 이벤트</strong>」와 통합 사진첩 필터·추가/편집도 지원합니다.</p></div>", // [UI]
  "help.about.sec_game": "🎮 게임 소개",
  "help.about.sec_links": "🔗 게임 원작자 「{creator}」 공식 페이지·후원 링크",
  "help.about.save_path_inline": "기본 세이브 경로:",
  "help.about.disclaimer": "⚠️ 면책 및 권리 안내: 본 비공식 세이브 에디터는 게임 원작자(大アザラシ帝国)와 무관한 제3자가 개인적으로 제작·관리하며 개인 검증 및 백업 목적으로만 이용해 주세요(편집 전 반드시 원본 세이브를 백업하세요). 일반 플레이에서 생성되는 세이브 파일(JSON) 관찰만을 바탕으로 제작되었으며 게임 본체의 분석·역컴파일이나 이미지·음성·시나리오 등 게임 소재의 수록·재배포는 일절 하지 않았습니다. 에디터의 오류나 세이브 수정으로 발생한 문제는 게임 원작자에게 문의하지 마시고 본 프로젝트의 GitHub Issues로 제보해 주세요. 또한 게임 원작자로부터 공개 중단이나 삭제 요청이 있을 경우 즉시 조치하겠습니다.", // [UI]
  "help.changelog.current_badge": "현재 버전",
  "help.changelog.older_toggle": "📜 이전 버전 기록 펼치기 (총 {n}건)",
  "help.changelog.v4_5.title": "🌐 v4.5 — 5개 언어 지원, 칭호 원문 안내 및 업데이트 기록 모듈화",
  "help.changelog.v4_5_html": `<li><strong>간체 중국어 및 한국어 UI</strong> 추가: 에디터를 5개 언어(번체 중국어／간체 중국어／일본어／영어／한국어)로 확장했으며, 최초 실행 시 브라우저 언어 자동 감지와 모집 후보 이름 풀도 5개 언어를 지원합니다.</li>
<li><strong>🏅 칭호 및 비결 모달</strong> 개선: 비일본어 UI에서 체험판 ver 0.13의 미번역 사양에 맞춰 실제 게임 화면과 대조하기 쉽도록 일본어 원문을 유지했다는 안내 문구를 추가했습니다(마우스 오버 시 번역 표시).</li>
<li><strong>업데이트 기록 모듈화</strong>: 각 버전을 개별 항목으로 분리하고 현재 버전 배지 자동 표시 및 이전 버전 접기 기능을 적용했습니다.</li>`,
  "help.changelog.v4_4.title": "🚀 v4.4 — 칭호·비결, 두 세이브 비교 및 총람 전면 업그레이드",
  "help.changelog.v4_4_html": `<li><strong>🏅 칭호 및 비결(스킬 트리) 에디터</strong> 추가: 장착 칭호(<code>pc.title</code>), 검증된 칭호 14종 및 비결 스킬 라인 11종 배분(잔여 포인트 실시간 계산 및 초과 배분 허용), 5개 방 만실/신용 A 인테리어 칭호 자동 해금 및 미등록 칭호 동적 감지 지원.</li>
<li><strong>🔍 두 세이브 차이 비교기 (Tab 3)</strong> 추가: 플레이어 중심 동적 요약 뷰로 분류 및 노이즈 제거 다중 선택(설정 저장), 단일 캐릭터 필터, <code>📋 요약 복사</code> 및 안전 잠금 해제 부분 반영 지원. <code>quarrel</code>(싸우는 중), <code>sells_body</code>, 연인이 된 경로(<code>how</code>) 및 동성 친밀도 20점 등간격 구간 보완.</li>
<li><strong>Tab 0 현황 총람</strong> 업그레이드: 히트맵을 「2택 1 배경색 기준 + 4종 오버레이 캡슐(개발도 포함)」로 개편, SVG 관계망을 7개 독립 레이어로 분리(골드 최애선, 하부 계층화 및 신규 선 스타일 추가), 전황 탭에 히로인별 최고 만족도 기록, 3가지 관점 관계 심층 분석, 스윔레인 임신 진행 및 고급 다중 세이브 추이 그래프 추가.</li>
<li><strong>🧪 상황 시나리오</strong>를 9종(초반 강화/전원 입주/수라장)으로 확장하고 폼 입력 기억 및 임신 일수 오류 방지 기능 추가. <strong>Tab 5 몰래카메라 앨범</strong>(<code>spy_cameras</code> 설치/회수, <code>village_inn</code> 수정), <strong>위험일 SL 되돌리기 방지 캐시</strong>, <code>1</code>~<code>6</code>/<code>Q</code>/<code>E</code>/<code>Esc</code> 단축키 및 상위 버전 세이브 알림 강화.</li>`,
  "help.changelog.v4_3.title": "🚀 v4.3 — 시각화 관계망 및 전황 추이",
  "help.changelog.v4_3_html": `<li><strong>🕸️ SVG 시각화 관계망</strong> 추가: 상하 2열/원형/히로인·남캐 전용 다각형 동적 레이아웃, 다중 레이어 필터, 상단 동적 범례 및 클릭 포커스 모드 지원.</li>
<li><strong>🏆 전황 랭킹 및 추이</strong> 추가: 임신 혈통 대시보드, 히로인 쟁탈전(<code>surpass_count</code>), 남성 아레나, 단일 세이브 일자별 스윔레인 및 다중 세이브 추이 그래프 통합.</li>
<li>세이브 로드 시 기본 화면을 「📋 캐릭터 동적 상태 총람」으로 변경, 이별 사유(<code>ex_reason</code>) 3개 국어 번역 및 민감 부위/재정 미납 접기 버튼 부분 강조 보완.</li>`,
  "help.changelog.v4_2.title": "✨ v4.2 — 6대 메인 탭 개편 및 상황 시나리오 매크로",
  "help.changelog.v4_2_html": `<li>정식으로 <strong>6대 메인 탭</strong>으로 분리: 읽기 전용 「📊 상태 및 관계 총람」과 「👤 캐릭터 동적 편집」 독립 구성.</li>
<li><strong>🧪 상황 시나리오 [실험]</strong>(실시간 2열 차이 미리보기 및 단일 단계 복원) 추가, 임신 작업 3단계 통합 완료 및 구버전 <code>modal_evidence.js</code> 제거.</li>
<li>시각화 지도 및 입주자 관리에서 동거(<code>lodge_with</code>) 동시 지원, 히로인 고급 팝업을 3열 카드로 확장.</li>`,
  "help.changelog.v4_1.title": "🎛️ v4.1 — 모집 원형, 순수 프리셋 및 UI 일관화",
  "help.changelog.v4_1_html": `<li><strong>중개소 8종 원형 가중치 랜덤 생성</strong>, 3개 국어 이름 풀, 조합 기록 및 이름 중복 감지 추가.</li>
<li><strong>캐릭터 순수 프리셋 시스템 (Blueprint)</strong>(히로인 전용/공용 이중 분류, 동적 다국어 예시 프리셋, 2열 차이 미리보기 및 전체 JSON 백업) 추가.</li>
<li>전체 화면에서 떠난 남캐(<code>gone: true</code>)를 별도 팝업으로 분리 필터링, 남녀 캐릭터 6열 양방향 관계 카드 및 3자 정보 팝업 통일.</li>`,
  "help.changelog.v4_0.title": "🧱 v4.0 및 v1 ~ v3 발전 기록",
  "help.changelog.v4_0_html": `<li><strong>v4.0</strong>: 전면 5계층 모듈화 리팩토링(<code>data / core / logic / modals / tabs</code>), 사진 앨범 개편, 번체중문/일본어/영어 3개 국어 구조 및 시작 안내 도입.</li>
<li><strong>v3</strong>: 인터랙티브 환상향 7개 구역 전체 지도, <code>2/3/4열</code> 전환, 입주자 관리 팝업, 위험일 기준점 고정 및 개별 관계 상세 편집.</li>
<li><strong>v2</strong>: 5대 메인 탭 구조 확립, 구역 빈방 카드, 임신 인지 증거 체인 보정 및 관계 총괄 단방향 정리.</li>
<li><strong>v1</strong>: 초대 순수 프론트엔드 세이브 에디터로 남녀 관계 매트릭스, 시스템 규칙 및 3단계 기억 보주 편집 구현.</li>`,
  "help.link.dlsite_region_note": "※ 일부 지역에서는 DLsite의 지역 제한으로 인해 메인 페이지로 리디렉션될 수 있습니다 (전작 작품 번호: RJ01730150).",
  "help.changelog.v4_6.title": "v4.6 — 테스트 체험판 ver 0.14 (Save v49) 빠른 대응 버전 (세부 변경 지속 확인 중)",
  "help.changelog.v4_6_html": "<li><strong>빠른 대응 버전 안내</strong>: ver 0.14의 주요 구조 변경에 우선 대응하며 ver 0.13 하위 호환을 유지했습니다. 아직 관측되지 않은 축 값과 세부 사양은 앞으로도 지속 확인할 예정이며, 현 단계에서는 데이터 유실 방지 보존을 우선합니다.</li><li><strong>칭호와 비결 분리 대응</strong>: <code>kokoroe_levels</code> 지원（구버전 ver 0.13 <code>title_levels</code> 자동 호환）. 신규 <code>date_hint</code>（눈치 빠름/이심전심） 및 <code>hypno_odd</code>（암시 고수/최면술사） 포함 확인된 13종 비결 자유 배분과 5개국어 표기를 지원합니다.</li><li><strong>하숙인 6축 취향 및 소질 1차 재구성</strong>: 폐지된 <code>favorite</code>, <code>futanari</code> 및 구 행동 소질 5종을 정리하고 성격·상황 취향, 공략 방식, 관계 유지 방식, 주인공에 대한 태도, 플레이 성향 6축으로 개편（미등록 축 값 자동 보존）했으며 Blueprint 버전 간 변환을 지원합니다.</li><li><strong>개요·관계도·직업소개소 우선 적응</strong>: 동적 상태 개요를 「취향 / 목표」 및 <code>leaving / won / tossed</code> 알림으로 개편하고, 관계도의 무효 최애 레이어를 ver 0.14에서 자동 숨김 처리했으며, 직업소개소에 체험판 도중 모집 중단 안내와 신버전 가중치를 반영했습니다.</li><li><strong>기분 임계값·상세 파라미터·경력 항목 보강</strong>: ver 0.14 기분 <code>40 미만</code> 호감도 하락 경고를 반영하고, 상세 모달에 <code>leaving / leave_grace_until / won / tossed</code> 및 거절 기록 초기화를 추가했으며, 친밀 경력에 무자각 횟수와 첫 키스/첫 경험 장소 요약을 추가했습니다.</li>",
  "help.changelog.v4_5_1.title": "v4.5.1 — ver 0.13 최종 안정판: 화면 및 가독성 설정 (Aa) 및 레이아웃 탄력화", // [UI]
  "help.changelog.v4_5_1_html": "<li><strong>화면 및 가독성 설정 (Aa)</strong>: 툴바에 글자 크기 4단계（소/중 110% 기본/대/특대）, 화면 밀도 3단계（좁게/표준/넓게）, 흐린 글자 밝기 보정 팝오버를 추가했습니다（자동 저장 및 화면 경계 자동 회피）.</li><li><strong>다국어 깨짐 방지 및 지도 비율 개선</strong>: 상단 바 글자 크기 상한 분리, 시작 화면 3열 고정 그리드화, 비교표 입력란 축소 버그 수정, 지도 글자 비율 및 단일 구역 모달 폭을 최적화했습니다.</li>",
  "help.changelog.v4_7.title": "v4.7 — 순수 ver 0.14+ 아키텍처 리팩터링, 하숙인 랜덤 엔진 개편 및 5개 국어 용어 통일", // [UI]
  "help.changelog.v4_7_html": "<li><strong>순수 ver 0.14+ 집중 및 구버전 안내</strong>: <code>ver 0.13</code> 이중 호환 코드(<code>title_levels</code>, 구 4축, 최애, 폐지 소질)를 전면 제거했습니다. <code>Save &lt; v49</code> 로드 시 상단에 경고 배너와 <code>v4.5.1 Release</code> 오프라인 보관판 링크를 표시합니다(구 Blueprint JSON 단방향 변환 가져오기는 유지).</li><li><strong>하숙인 랜덤 엔진 개편 및 모달 통합</strong>: 순수 ver 0.14 5종 원형(기본 4종 + 특수 「잠재 성장주형」), 계층별 소질 추첨 및 원형별 4대 능력치 편차 변동을 도입했습니다. 하숙인 추가를 <code>modal_man_manage.js</code>로 분리하고, 프리셋 창에 <strong>🎲 원형별 리롤</strong>(2열 차이 미리보기, 0차이 자동 프리뷰, 오작동 닫기 방지 결과 기억)을 통합했습니다.</li><li><strong>히로인 정렬 및 시나리오 조정</strong>: 히로인 선천 소질 순서를 게임 화면에 맞추어 정리하고, 6명 고정 「전원 입주」 매크로를 제거(총 8종, 추후 12히로인 버전은 지도 탭에서 동적 처리)했으며 <code>leaving / ask_off / unaware_sex_count / won / tossed</code> 정리를 보완했습니다.</li><li><strong>5개 국어 핵심 명칭 통일</strong>: 전체 탭의 표기를 「<strong>하숙인 (房客 / 下宿人 / Resident)</strong>」과 「<strong>직업소개소 (職業介紹所 / 口入れ屋 / Job Broker)</strong>」로 통일하고 77개의 폐기 키를 정리했습니다.</li>", // [UI]
  "help.changelog.v4_8.title": "🚀 v4.8 — 세이브 통계 집계 모듈, 전황 2.0, 12히로인 대응 UI 및 다국어 전면 개편", // [UI]
  "help.changelog.v4_8_html": "<li><strong>세이브 통계 집계 모듈 및 전황 2.0</strong>: 100% 읽기 전용 세이브 집계 모듈을 분리하고 전황 탭을 「<strong>⚔️ 경쟁 및 페이스</strong>(표/이 시점, 첫 경험, 상승세, 페이스·한계, 남성 성향)」, 「<strong>🤰 혈통·리스크·암면</strong>(<code>pregnancy × danger_log</code> 생부 대조, 위험일 피임 집계, 정렬 가능한 부위 개발 매트릭스, 암면 상세 내역)」, 「<strong>📈 타임라인 및 추이</strong>(통합 캡슐 타임라인 2.0 및 다중 세이브 변동·관련 기록 요약)」의 3가지 뷰로 개편했습니다.</li><li><strong>12히로인 대응 레이아웃 및 조작감 개선</strong>: 동적 상태 개요의 인원 자동 대응 및 임신 배지 스마트 축약, 남녀 관계 매트릭스의 단일 스크롤 고정 헤더, SVG 관계도의 4개 남녀 레이어 단순화(포커스 시 극단적 동성 관계 자동 표시), 개별 편집의 상시 리스트 모드 및 좌측 상태란 접기, 히로인 성격표 행 전치 및 다중 키 기억 정렬을 적용했습니다.</li><li><strong>초안식 하숙인 관리·프리셋 이중 잠금·9번째 시나리오 추가</strong>: 초안식 「⚙️ 하숙인 관리」(순서 변경, 빈 번호 채우기, 미저장 닫기 방지), 4구역 고정 미리보기 및 모드별 독립 잠금, 9번째 시나리오 「<strong>🏠 입주 및 동거 배치</strong>」 및 거주 관리 창 개편, 전체 입력칸 <code>↺</code> 복원 버튼 좌측 배치 및 7종 수치 실시간 색상 변화를 구현했습니다.</li><li><strong>다국어 이중 영역 직교 리팩토링</strong>: 세이브 데이터 대응 키(<code>titles.*</code>, <code>kokoroe.*</code>, <code>man.*</code>, <code>hero.*</code>, <code>side.*</code>, <code>item.*</code>, <code>map.*</code> 등)를 내부 구조에 맞춰 통일하고 지도 아이콘을 코드로 분리해 33개 섹션·고아 키 0개를 달성했습니다.</li>", // [UI]
  "help.changelog.v4_8_1.title": "✨ v4.8.1 — ver 0.14 최종 안정판: 잠재 위험 예보·임신/연인 시나리오 강화 및 UI 안정화", // [UI]
  "help.changelog.v4_8_1_html": "<li><strong>전황 2.0 스포일러 방지 및 고정 컨트롤 바</strong>: 상단 중복 KPI 카드를 제거하고 뷰 2 탭의 이상 알림 배지로 통합했습니다. 뷰 1 「자각·임의」에서 이면 기록과 기억 차이를 완전히 숨기고, 효율 비교·위험일 분석의 전환 바를 제목 하단 고정 배치로 개편했으며 빈 목록 시 버튼이 멈추던 버그를 수정했습니다.</li><li><strong>배란유발제 대응·전체 잠재 고위험 예보 및 체험판 화이트리스트</strong>: 임신 생부 대조에 배란유발제(<code>ovul</code>) <code>believed: normal</code> 기록과 약효 표시를 지원하고, 위험일 통계에 「🔮 전체 잠재 고위험 예보」 및 체험판 친밀 해금 화이트리스트(레이무·마리사·사나에·사쿠야, 실제 기록 시 자동 포함)를 추가했습니다.</li><li><strong>임신 상태 머신 및 연인 성립 시나리오 강화</strong>: 임신 시나리오에 배란유발제 수태, 실제 생부 무자각 1회 이면 기록(수면/만취), 7일 이상 모유 자동 부여 및 <code>reveal</code>/<code>told</code> 전환(불명 시 자동 숨김)을 적용하고, 연인 성립에 미경험 히로인 전용 첫 키스·콘돔 첫 경험(부드러움/격렬함)을 추가했으며 세이브 전환 시 잔류 배너 버그를 수정했습니다.</li><li><strong>임신 플래그 및 상태 알림 보완</strong>: Tab 1 임신 태그에 <code>reveal</code>을 추가(<code>told</code>를 「임신 고지 완료」로 개칭)하고, 히로인 고급 창에 <code>conceived_how</code> / <code>thought</code> / <code>denied</code> / <code>puzzled</code>를, Tab 0 상태 현황판에 임신 보고 대기 알림을 추가했습니다.</li>", // [UI]
  "help.changelog.v4_9.title": "✨ v4.9 — 체험판 ver 0.5(Save v52) 정식 대응: 12히로인·마요이가 포함 8구역 49실 및 아이콘·배색 개편", // [UI]
  "help.changelog.v4_9_html": "<li><strong>12히로인 및 19종 선천 소질 전면 대응</strong>: 유카리·란·카센·케이네·모코우·메이린을 완벽 지원(관계도 기준 6색, 12×12 초기 친밀도, 일급, 선호 선물 24종, 기본 프리셋 12명). 신규 선천 소질 6종과 성격 6단계(<code>chastity: loose</code> 수정 및 <code>libido</code> 4단계)를 반영했습니다.</li><li><strong>소질 <code>arg</code> 보호 및 교차 풀 중복 방지</strong>: 란의 <code>serves (arg: yukari)</code> 등 매개변수 소질을 토글·프리셋 전역에서 유지 및 표시하며, <code>motherly</code>·부위 민감 소질의 초기 보유도 중복 없이 보존합니다.</li><li><strong>8구역 49실 지도 및 아이콘 개편</strong>: 제8구역 「<strong>🏯 마요이가</strong>(4실)」 및 인간 마을·신사·홍마관 신규 4실을 추가하고, 나가야 <code>🛖</code>·저택 <code>🏠</code>·마요이가 <code>🏯</code>·입주자 관리 <code>🛎️</code> 아이콘을 통일했습니다.</li><li><strong>Save v52 최적화 및 신규 항목 추가</strong>: 지원 기준을 <code>Save v52</code>(<code>Trial ver 0.5</code>)로 상향(구버전은 <code>v4.8.1</code>/<code>v4.5.1</code> 안내). 폐지된 <code>ap_free / stamina_free / judge</code> 규칙을 정리하고 <code>flags.unpaid_today</code> 지연 기록, 고급 창 <code>home_room</code>·<code>sides.*.met</code> 추가 및 저장 경로·체험판 링크를 갱신했습니다.</li>", // [UI]
  "help.changelog.v4_9_1.title": "✨ v4.9.1 — 위험일 자동 계산·하숙인 취향 추정·지도 잠금 관리 및 초반 부스트 개편", // [UI]
  "help.changelog.v4_9_1_html": "<li><strong>위험일 자동 계산·위상 리롤 및 미인지 임신 위험일 표시</strong>: 실측 공식 기반 「<code>🌙 자동 계산</code> ⇄ <code>🧭 수동 보정</code>」으로 개편하고 3종 전원 리롤(무작위/균등/화이트리스트 분산) 및 개별 <code>💊</code> 배란유발제 토글(임신 중 자동 잠금)을 추가했습니다. 임신 7일 미만 미인지 기간에도 위험일 당일 <code>🔥</code>를 표시합니다.</li><li><strong>캐릭터 상태판 경량화 및 공용 실시간 엔진화</strong>: 상태판과 지도에서 공용 실시간 위치·상호작용 엔진을 사용합니다. 남녀 표에 「취기 / 약물」 통합 열(맨정신 숨김, 취기 3단계 배색·약물 보라 계열 분리)과 우측 초슬림 <code>🕵️</code> 새 정보 수 열을 신설했으며, 위치 버튼에 <code>🔒</code> 잠금·시선 툴팁 및 <code>💕 관계</code>·<code>☕ 데이트</code>·2단계 단둘(<code>👥</code>/<code>🚪</code>) 태그와 「야간 산책 중 (<code>🌌</code>)」 판정을 추가했습니다.</li><li><strong>하숙인 취향 일치 추정 및 실시간 미리보기</strong>: 성격 OR 상황 규칙과 4단계 테두리·정렬(★모두 ➔ 성격 ➔ 상황)을 전역 통일해 Tab 0 상태표·관계 매트릭스(<code>💘 취향</code> 토글), Tab 1 히로인, Tab 2 설정·모집 실시간 미리보기에 통합했으며, <code>natural_ntr</code>을 하숙인 성격 설정표/창으로 이동했습니다.</li><li><strong>SVG 관계도·지도 잠금 관리·시나리오 매크로 개편</strong>: SVG 관계도에 독립 <code>💗 개발도</code> 레이어, 등호장 타원 배치, 주인공 대상 마이너스 호감 2단계 번개선을 추가했습니다. 지도 49실의 시선·잠금 상수 및 12히로인 자택을 정비해 23실 <code>🔒/🔓</code> 전환·일괄 해제·자택/이사 표시를 지원하며, 「👑 하렘 묵인」 친밀도 동기화와 「💰 초반 부스트」 펼침=적용 UI(<code>E~S</code> 등급 동기화+선택 AP 재지정+상점 상한 아이템/선물)를 구현했습니다.</li><li><strong>정보 이동·전황 행위명 및 세부 개선</strong>: 정보 창 「↗ 약점·소문 보관함」 이동 오류 수정 및 보유자 자동 선택, <code>oral</code>/<code>cunni</code> 행위명, 임신 <code>alone</code>/<code>candidates</code>, 투약 기록 <code>meal</code>(식사)/<code>feed</code>(먹이기) 및 <code>actor: \"solo\"</code> 현지화를 보완하고 부위 개발 표에 체험판 화이트리스트를 적용했습니다.</li>", // [UI]
  "help.changelog.v4_9_2.title": "🛠️ v4.9.2 — 전체 코드베이스 안정화, Save v52 실기 정밀 동기화, 무음 키 오염 제거 및 10번째 시나리오(하숙인 퇴거)",
  "help.changelog.v4_9_2_html": "<li><strong>무음 세이브 오염 제거 및 전체 안정화</strong>: 아이템, 상세 창, 캐릭터 편집(<code>man.affection</code> / <code>unpaid_today</code>), 경력 조회, 보주/사진고를 전면 <strong>지연 쓰기</strong>로 전환하여 단순 열람 시 빈 배열이나 0값 키가 추가되지 않도록 수정했습니다. 세이브 비교 및 외부 보주 빈 상태 버튼 먹통, 도움말 탭 무한 중첩, 모달 클로저 고정 버그를 해결했습니다.</li><li><strong>하숙인 2단계 퇴거 및 공용 주거 명령 계층</strong>: 실기 검증에 맞춰 「<strong>🛖 나가야 이동 ⇄ 🏠 저택 초대</strong>」(<code>left_manor</code> 유지)와 10번째 시나리오 「<strong>🚪 하숙인 퇴거</strong>」(<code>gone: true</code>, 기존 연인 <code>ex / faded</code> 전환 및 <code>reclaim = 5</code>, 적대 삭제, 동실 히로인 <code>own_rooms</code> 유지)를 구현하고, 타 탭 편집 후 되돌리기 경고 및 저택 개조 초기화 시 신규 A등급 칭호 회수를 추가했습니다.</li><li><strong>분석 엔진 및 전황 2.0 실기 기준 동기화</strong>: 주인공 <code>pc</code> 경기장 행동을 <code>pc.recent_log</code>(inserted) 기준으로 집계하고, 만취 각성 합의 세션을 표면 추이에 반영했습니다. 수면제(<code>pack.noncon.sleep_drug</code>) 및 정조 개방(<code>loose</code>) 위험 점수, 부위 표 <code>very_sensitive</code>/<code>dull</code>, 표면 기절 <code>—</code> 엄격 마스킹, 체험판 화이트리스트 3곳 공용 동기화, 퇴거 하숙인 추이 곡선 보존을 반영했습니다.</li><li><strong>조작 통일 및 모듈 분리</strong>: SVG 관계망과 추이 그래프의 더블클릭을 제거하고 클릭 포커스+카드 편집 및 범례 <code>🎯</code> 단독 보기 버튼으로 통일했습니다. 세이브 비교에 양방향 삭제 감지, 회차 간 되돌리기 보호, IME 안전 실시간 검색을 추가하고 <code>pregnancy.alone</code> 및 임신 중 잔여 배란유발제 단방향 해제를 지원하며 <code>modal_blueprint.js</code>를 분리했습니다.</li>",
  "help.changelog.v4_9_4.title": "✨ v4.9.4 — 체험판 ver 0.51 대응, 임신·퇴거 시나리오 실기 정렬, 15번째 칭호 추가 및 원문 교정", // [UI]
  "help.changelog.v4_9_4_html": "<li><strong>🆕 체험판 ver 0.51(Save v52) 대응</strong>: <code>ver 0.51</code> 세이브와의 완전한 호환을 확인하고 하숙인 관리 및 순결 복원(완전 초기화)에 신규 상태 항목을 반영했으며, 에디터 전반의 버전 표기를 <code>ver 0.5 / 0.51</code>로 갱신했습니다.</li><li><strong>🤰 임신 시나리오 및 전황 생부 예측 개선</strong>: 임신 7일 미만에서 시나리오를 적용할 때 수태 전후의 충돌 기록을 삭제하지 않고 콘돔 사용으로 인지를 재작성하도록 개선해 과거 기록을 보존하고 성교 횟수 중복 증가를 방지했습니다(7일 이상은 타인 기록 무변경). 임신 알림 완료 및 연인 승격 연동도 보완했으며, 혈통 분석에 외사정 후보 반영과 예측 기간 축소를 적용해 실기 판정에 맞췄습니다.</li><li><strong>🚪 하숙인 퇴거 시나리오 실기 정산 정렬</strong>: 퇴거 시 다툼·변심 상태의 히로인도 교제 중으로 간주해 전 연인(자연 소멸)으로 전환하고 공개 연인 표시와 잔류 상태를 정리하며, 복종 관계는 유지됩니다. 다른 재실 연인이 있는 경우에만 약탈 기록과 연적 적대 상승이 적용됩니다.</li><li><strong>🏅 15번째 칭호 추가 및 4개 언어 인게임 원문 교정</strong>: 최면 분류 칭호 「최면술사」(총 15종)를 추가하고 불필요해진 구버전 일본어 병기 툴팁을 정리했습니다. 전체 칭호, 비결(번외 4종 포함), 히로인 후천 소질의 4개 언어 인게임 원문 교정을 완료했습니다.</li>", // [UI]
  "help.changelog.v4_9_3.title": "🚀 v4.9.3 — 이번 변경 확인, 수치 스냅샷 및 자동 적용, 11번째 특수 날짜 이벤트 시나리오, 통합 사진첩 및 설정 센터",
  "help.changelog.v4_9_3_html": "<li><strong>📋 이번 변경 사항 확인 및 개별 안전 복원</strong>: 상단 툴바에 <code>📋 이번 변경 (N)</code>을 추가했습니다. 신규 하숙인·동성 친밀도 대칭 키·배열 집합을 자동 축약하며 7개 분류 필터, IME 안전 검색, 빈 상위 객체 정리 포함 <code>↺ 복원</code>, 정확한 <code>↗ 이동하여 보기</code> 라우팅 및 내보내기 시 <code>$.content.men</code> 자동 보완 미리보기를 제공합니다.</li><li><strong>📸 수치 스냅샷 및 불러오기 자동 적용</strong>: 변경 확인 창에서 변경 전 원본(기본 <code>1× 1회성</code>)이나 목표 스냅샷을 바로 저장할 수 있으며 4종의 프리셋 추출도 지원합니다. 항목별 미리보기 선택 적용, 위에서 아래로 순차 덮어쓰기, 3단계 불러오기 알림(배너+원클릭 되돌리기 / 확인 창 / 조용히 적용)을 제공하며 부재 캐릭터와 고결합 키를 안전하게 보호합니다.</li><li><strong>🎉 특수 날짜 이벤트, 통합 사진첩 및 실측 데이터 보완</strong>: 당일 잠금·예약 취소·이전 연회 잔류 정리를 지원하는 「📅 특수 날짜 이벤트」 창과 11번째 시나리오 「<strong>🎉 특수 날짜 이벤트</strong>」(상점 대세일 / 연회 / 후끈한 날 이른 아침 <code>lust +20</code>)를 추가했습니다. <code>pc.photos</code>와 <code>pc.spy_shots</code>를 통합해 4출처 다중 필터, 체크 일괄 삭제, 추가/편집 창을 제공하며 <code>distrust</code> 소질, <code>tea</code>(차) 경로, <code>force</code> 정보 유형 및 번외 비결 4종(<code>ap_free</code>·<code>stamina_free</code>·상호배타 <code>judge_success</code>⇄<code>judge_fail</code>)을 보완했습니다.</li><li><strong>📅 데이트 양방향 충돌, 임신 시나리오 개선 및 독립 ⚙️ 설정 센터</strong>: 데이트 관리에 전체 세이브 보기, 같은 날 같은 시간대 양방향 충돌 경고 및 <code>📍 데이트 장소 이력</code> 패널을 추가했습니다. 임신 시나리오는 0–13일과 수태일의 양방향 연동(시작 전 음수일·비위험일 주기 알림·단계 단축 버튼)을 지원합니다. 독립된 <strong>⚙️ 설정 센터</strong>(전황 화이트리스트 유지, 내보내기 전 확인, <code>localStorage</code> 전체 백업/복원 및 4단계 초기화)를 신설하고 취향/상태 태그의 의도치 않은 페이지 이동을 제거했습니다.</li>",
  "help.about.dev_status_html": "<strong>개발 및 업데이트 상태</strong>: 본 세이브 에디터는 현재도 지속적으로 개발·조정 중입니다. 아직 직접 체험하지 못한 게임 메커니즘이 많아 일부 기능이 미완성이거나 표기가 실기와 다소 다를 수 있습니다(항목 이름에 마우스를 올리면 영문 세이브 키 이름을 확인할 수 있습니다). 개인 취미로 관리되어 <strong>비정기적으로 업데이트</strong>되며, 에디터 오류나 실제 게임 표기와의 차이를 발견하시면 스크린샷이나 인게임 원문을 첨부해 아래 GitHub Issues로 제보해 주시면 감사하겠습니다.", // [UI]
  "help.about.legacy_label": "구버전 세이브 파일을 편집하려면 GitHub에서 해당 오프라인 보관판을 내려받아 이용해 주세요:", // [UI]
  "help.about.maintainer_line_html": "현재 버전: <code>{ver}</code> ｜ 도구 제작·관리: <strong>{author}</strong> (제3자 개인 프로젝트, 게임 원작자 아님)", // [UI]
  "help.about.sec_tool": "🛠️ 본 세이브 에디터 정보", // [UI]
  "help.about.sec_versions": "📦 지원 버전 및 구버전 보관함", // [UI]
  "help.about.ver_current_html": "현행 버전(<code>{ver}</code>)은 체험판 <strong>ver 0.5 / 0.51</strong>(<code>Save v52</code>) 전용입니다. 구버전 또는 상위 버전 세이브를 불러오면 상단에 호환성 안내 배너가 자동으로 표시됩니다.", // [UI]
  "help.link.github_issues": "🐛 오류 제보 / 건의 (Issues)", // [UI]
  "help.link.github_releases": "📦 전체 GitHub Releases 보기", // [UI]
  "help.link.github_repo": "💻 GitHub 저장소" // [UI]
};
