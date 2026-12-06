// === 한국어 (ko) 語系字典（由 i18n Studio 決定性編譯） ===

const LANG_KO = {
  // 一般詞條
  "app.brand_sub": "비공식 도구 · 체험판 v0.14 빠른 대응 · 오류는 게임 원작자에게 제보하지 마세요", // [UI]
  "tab2.man.roughness": "플레이 성향",
  "const.pill.roughness.gentle.desc": "전희가 길고 움직임이 느긋하다",
  "const.pill.roughness.normal.desc": "적당히 애태우고 적당히 격렬하다",
  "const.pill.roughness.rough.desc": "전희가 짧고 빠르게 몰아치며, 상대가 기절해도 계속한다",
  "help.welcome.notice_banner_html": "<div style=\"font-weight:bold; color:#fab387; margin-bottom:4px;\">⚠️ 비공식 도구 안내 (필독)</div><ul style=\"margin:0; padding-left:18px;\"><li>본 도구는 제3자가 개인적으로 제작한 비공식 세이브 에디터이며, 게임 원작자 「<strong>大アザラシ帝国</strong>」와는 일절 관련이 없습니다. 본 도구 또는 수정된 세이브로 발생한 문제와 문의는 게임 원작자에게 제보하지 마세요.</li><li>일반 플레이에서 생성되는 세이브 파일(JSON) 구조 관찰만을 바탕으로 제작되었으며, 게임 본체의 역컴파일·추출이나 이미지·음성·시나리오 소재의 수록·재배포는 일절 하지 않았습니다.</li><li>본 버전은 테스트 체험판 <strong>v0.14</strong>（세이브 버전 49, v0.13 하위 호환）의 <strong>빠른 대응 버전</strong>이며, 세부 변경 사항과 미확인 메커니즘은 앞으로도 지속 확인 예정입니다. 편집 전 반드시 원본 세이브를 백업하세요.</li></ul>", // [UI]
  "modal.adv.hero_talent_ask_tip": "획득한 후천 소질을 제거한 뒤 다시 판정되기까지의 누적 횟수 임계값 (예: 음란 제거 시 절정 +20 후 재확인). 삭제 시 쿨다운 초기화",
  "const.pill.m_taste_trait.quiet": "얌전한 아이", // [TEMP]
  "const.pill.m_taste_trait.quiet.desc": "대인 관계가 조심스러운 히로인을 선호합니다",
  "const.pill.m_taste_trait.shy": "수줍은 아이", // [TEMP]
  "const.pill.m_taste_trait.shy.desc": "부끄러움이 많은 히로인을 선호합니다",
  "const.pill.m_taste_trait.bold": "당찬 아이", // [TEMP]
  "const.pill.m_taste_trait.bold.desc": "적극적인 성격의 히로인을 선호합니다",
  "const.pill.m_taste_scene.lonely": "외로운 아이", // [TEMP]
  "const.pill.m_taste_scene.lonely.desc": "외로움이 쌓인 히로인을 노리기 쉽습니다",
  "const.pill.m_taste_scene.taken": "연인이 있는 아이", // [TEMP]
  "const.pill.m_taste_scene.taken.desc": "연인이 있는 히로인을 선호합니다 (주인공의 연인이라면 빌려달라고 요구할 수도 있음)",
  "const.pill.m_approach.court": "진지한 구애", // [TEMP]
  "const.pill.m_approach.court.desc": "호감도를 올려 연인으로 만든다. 데이트를 신청하고 선물을 준다",
  "const.pill.m_approach.body": "몸부터 시작", // [TEMP]
  "const.pill.m_approach.body.desc": "친해지기 전부터 권유해 섹프 관계로 만든다. 술을 권하거나 돈으로 산다. 엄격한 아이에게는 천천히 다가간다",
  "const.pill.m_keep.devoted": "일편단심", // [TEMP]
  "const.pill.m_keep.devoted.desc": "공략한 1명만 챙기고 다른 상대를 노리지 않는다. 임신이나 사랑의 도피로 발전한다",
  "const.pill.m_keep.harem": "하렘", // [TEMP]
  "const.pill.m_keep.harem.desc": "공략한 아이를 놓지 않고 다음 대상을 노린다. 바람이 들켜도 「둘 다 소중하다」고 말한다",
  "const.pill.m_stance.normal": "보통", // [TEMP]
  "const.pill.m_stance.normal.desc": "주인공 앞이든 뒤든 평소와 다름없이 손을 뻗는다",
  "tab2.man.taste_trait": "성격 취향", // [TEMP]
  "tab2.man.taste_trait_tip": "하숙인이 노리기 쉬운 히로인 성격 유형 (ver 0.14에서 기존 최애 대체)",
  "tab2.man.taste_scene": "상황 취향", // [TEMP]
  "tab2.man.taste_scene_tip": "하숙인이 노리기 쉬운 히로인 상황 조건 (ver 0.14 추가)",
  "tab2.man.approach": "공략 방식", // [TEMP]
  "tab2.man.approach_tip": "히로인을 공략하는 접근 방식 (진지한 구애 / 몸부터 시작)",
  "tab2.man.keep": "관계 유지 방식", // [TEMP]
  "tab2.man.keep_tip": "관계 성립 후 일편단심 유지 또는 하렘 확장 여부",
  "tab2.man.stance": "주인공에 대한 태도", // [TEMP]
  "tab2.man.stance_tip": "하숙인의 행동 스탠스 축 (현재 normal만 확인, 새 값은 자동 표시)",
  "tab2.man.unknown_axis_tip": "미등록 축 값 감지됨: {prop} = {val}",
  "tab2.men_matrix.sec_axes_v14": "🎭 취향 및 행동 6축 (ver 0.14)",
  "tab2.man_modal.card_axes_v14": "🎭 취향, 행동 6축 및 소질",
  "tab1.man.lbl_taste": "취향 (好み)",
  "tab1.man.taste_tip": "ver 0.14에서 기존 최애를 대체한 성격·상황 취향 (클릭해 특성 설계 창에서 편집)",
  "ov.rel.layer_tgt_only": "🎯 목표",
  "ov.status.th_taste_target": "취향 / 목표",
  "tab2.recruits.v14_disabled_banner": "⚠️ <strong>테스트 체험판 ver 0.14 안내</strong>: 마을 직업소개소의 도중 모집 기능이 비활성화되었습니다(새 게임 시작 시 0~1명만 설정 가능). 이 탭은 구버전 세이브 확인, 조합 저장 및 정식판 대비용으로 유지됩니다.",
  "modal.adv.hero_leave_grace": "퇴거 유예 마감일",
  "modal.adv.hero_leave_grace_tip": "히로인이 저택을 떠나기 전 유예 마감일 (-1 = 비활성)",
  "modal.adv.hero_leaving": "퇴거 예정 상태",
  "modal.adv.hero_leaving_tip": "ver 0.14 저택 퇴거 임박 카운트다운 및 사유 (삭제 시 해제)",
  "modal.adv.btn_clear_leaving": "퇴거 해제",
  "modal.adv.btn_del_ask_tip": "삭제하면 다시 확인창이 뜨거나 쿨다운이 초기화됩니다",
  "modal.adv.btn_clear_ask": "전체 삭제",
  "modal.adv.side_unaware_sex": "무자각 횟수",
  "modal.adv.side_unaware_sex_tip": "수면·기절·망각약 등으로 본인이 기억하지 못하는 횟수 (ver 0.14 망각약 사용 후에도 유지)",
  "modal.adv.low_mood_tip_v14": "ver 0.14부터 기분이 40 미만이면 날짜 경과 시 호감도가 하락합니다",
  "modal.adv.low_mood_tip_v13": "ver 0.13에서는 기분이 30 미만이면 날짜 경과 시 호감도가 하락합니다",
  "modal.adv.man_won": "공략 완료 (won)",
  "modal.adv.man_won_tip": "ver 0.14에서 하숙인이 공략에 성공한 히로인 기록",
  "modal.adv.man_tossed": "포기 대상 (tossed)",
  "modal.adv.man_tossed_tip": "ver 0.14에서 하숙인이 포기하거나 제외한 히로인 목록",
  "ov.rel.tip_low_mood": "기분 저하 주의: {val} ({th} 미만 시 호감도 하락)",
  "ov.status.alert_leaving": "퇴거 임박",
  "ov.status.alert_leaving_days": "{d}일 후 퇴거",
  "ov.status.alert_won": "공략 {n}",
  "ov.status.alert_tossed": "포기 {n}",
  "tab1.mood_drop_tip_v14": "ver 0.14 규칙: 기분이 40 미만이면 날짜가 넘어갈 때 호감도가 하락합니다",
  "tab1.mood_drop_tip_v13": "ver 0.13 규칙: 기분이 30 미만이면 날짜가 넘어갈 때 호감도가 하락합니다",
  "tab3.sex.th_unaware": "무자각",
  "tab3.sex.th_unaware_tip": "본인이 기억하지 못하는 횟수 (unaware_sex_count · ver 0.14 망각약 후에도 유지)",
  "tab3.sex.first_kiss_lbl": "💋 첫 키스",
  "tab3.sex.first_sex_lbl": "❤️ 첫 경험",
  "help.changelog.v4_6.title": "v4.6 — 테스트 체험판 ver 0.14 (Save v49) 빠른 대응 버전 (세부 변경 지속 확인 중)",
  "help.changelog.v4_6_html": "<li><strong>빠른 대응 버전 안내</strong>: ver 0.14의 주요 구조 변경에 우선 대응하며 v0.13 하위 호환을 유지했습니다. 아직 관측되지 않은 축 값과 세부 사양은 앞으로도 지속 확인할 예정이며, 현 단계에서는 데이터 유실 방지 보존을 우선합니다.</li><li><strong>칭호와 비결 분리 대응</strong>: <code>kokoroe_levels</code> 지원（구버전 v0.13 <code>title_levels</code> 자동 호환）. 신규 <code>date_hint</code>（눈치 빠름/이심전심） 및 <code>hypno_odd</code>（암시 고수/최면술사） 포함 확인된 13종 비결 자유 배분과 5개국어 표기를 지원합니다.</li><li><strong>하숙인 6축 취향 및 소질 1차 재구성</strong>: 폐지된 <code>favorite</code>, <code>futanari</code> 및 구 행동 소질 5종을 정리하고 성격·상황 취향, 공략 방식, 관계 유지 방식, 주인공에 대한 태도, 플레이 성향 6축으로 개편（미등록 축 값 자동 보존）했으며 Blueprint 버전 간 변환을 지원합니다.</li><li><strong>개요·관계도·직업소개소 우선 적응</strong>: 동적 상태 개요를 「취향 / 목표」 및 <code>leaving / won / tossed</code> 알림으로 개편하고, 관계도의 무효 최애 레이어를 v0.14에서 자동 숨김 처리했으며, 직업소개소에 체험판 도중 모집 중단 안내와 신버전 가중치를 반영했습니다.</li><li><strong>기분 임계값·상세 파라미터·경력 항목 보강</strong>: v0.14 기분 <code>40 미만</code> 호감도 하락 경고를 반영하고, 상세 모달에 <code>leaving / leave_grace_until / won / tossed</code> 및 거절 기록 초기화를 추가했으며, 친밀 경력에 무자각 횟수와 첫 키스/첫 경험 장소 요약을 추가했습니다.</li>",
  "help.changelog.v4_5_1.title": "v4.5.1 — 화면 및 가독성 설정 (Aa) 및 레이아웃 탄력화",
  "help.changelog.v4_5_1_html": "<li><strong>화면 및 가독성 설정 (Aa)</strong>: 툴바에 글자 크기 4단계（소/중 110% 기본/대/특대）, 화면 밀도 3단계（좁게/표준/넓게）, 흐린 글자 밝기 보정 팝오버를 추가했습니다（자동 저장 및 화면 경계 자동 회피）.</li><li><strong>다국어 깨짐 방지 및 지도 비율 개선</strong>: 상단 바 글자 크기 상한 분리, 시작 화면 3열 고정 그리드화, 비교표 입력란 축소 버그 수정, 지도 글자 비율 및 단일 구역 모달 폭을 최적화했습니다.</li>",
  "const.pill.m_taste_scene.single": "연인이 없는 아이", // [TEMP]
  "const.pill.m_taste_scene.single.desc": "연인이 없는 히로인을 선호하며, 상대에게 연인이 있다는 걸 알면 손을 뗍니다",
  "tab2.man.power_tip_v14": "하숙인 강도 등급 (ver 0.14 실측 기준 초기 4대 능력치는 50 고정이므로 강도를 바꿔도 자동 덮어쓰기되지 않습니다)", // [TEMP]
  "tab2.add_man.badge_count": "👥 현 하숙인 {cur} / {max}",
  "tab2.add_man.badge_house": "🏠 저택 빈방 {n}",
  "tab2.add_man.badge_nagaya": "🏘️ 나가야 빈방 {n}",
  "tab2.add_man.house_tip": "저택은 room_1부터 입주하는 히로인과 겹치지 않도록 room_5 → room_1 역순으로 배정합니다",
  "tab2.add_man.nagaya_tip": "나가야 1~5호실 (nagaya_room_1 → 5) — 플레이어가 히로인을 직접 입주시킬 수 없어 추가 하숙인 배정에 적합합니다",
  "tab2.add_man.zone_tip": "신규 하숙인을 배정할 주거 구역 선택",
  "tab2.add_man.zone_auto": "🏠 저택 우선 (만실 시 나가야)",
  "tab2.add_man.zone_house": "🏠 저택 room5→1 (빈방 {n})",
  "tab2.add_man.zone_nagaya": "🏘️ 나가야 1→5호실 (빈방 {n})",
  "tab2.add_man.mode_tip": "신규 하숙인의 초기 프리셋 선택 (표준 초기 패널 또는 원형별 랜덤 생성)",
  "tab2.add_man.mode_default": "📌 표준 초기 패널",
  "tab2.add_man.btn_add": "➕ 하숙인 추가 [실험]",
  "tab2.add_man.btn_tip": "빈방에 하숙인 1명을 추가하고 men_seq, 전 히로인 초기 관계 및 적대 표를 자동 동기화합니다",
  "tab2.add_man.err_max_men": "현 하숙인이 최대 인원({max}명)에 도달했습니다.",
  "tab2.add_man.err_no_room": "저택과 나가야 모두 빈방이 없습니다. 먼저 지도 탭에서 방을 비워 주세요.",
  "tab2.add_man.err_no_house": "저택 1~5호실이 만실입니다. 「나가야」를 선택하거나 저택 방을 비워 주세요.",
  "tab2.add_man.err_no_nagaya": "나가야 1~5호실이 만실입니다. 「저택」을 선택하거나 나가야 방을 비워 주세요.",
  "tab2.add_man.housing_note": "💡 [실험] 저택은 room_5 → room_1 역순 배정(room_1부터 입주하는 히로인과 충돌 방지)이며 나가야 1~5호실도 지원합니다. 추가 시 men_seq와 전 히로인 초기 관계가 자동 동기화됩니다.",
  "tab2.add_man.added_msg": "✓ 하숙인 「{name}」({key})을(를) {room}에 추가하고 men_seq = {seq} 및 초기 관계를 동기화했습니다.",
  "tab2.add_man.modal_title": "➕ 하숙인 추가 및 이번 세션 목록 [실험]",
  "tab2.add_man.btn_open_modal_tip": "하숙인 추가 창 열기 (빈방 지정, 이름 입력, 이번 세션 추가 인원 관리)",
  "tab2.add_man.lbl_name": "직접 이름 입력 (선택)",
  "tab2.add_man.name_tip": "비워 두면 현재 언어의 이름 풀에서 중복 없이 자동 작명됩니다",
  "tab2.add_man.name_ph": "비워 두면 랜덤 작명",
  "tab2.add_man.lbl_room": "입주 방 / 구역",
  "tab2.add_man.grp_auto": "빈방 자동 배정",
  "tab2.add_man.grp_house_rooms": "저택 빈방 지정 (room_5 → room_1)",
  "tab2.add_man.grp_nagaya_rooms": "나가야 빈방 지정 (1 → 5호실)",
  "tab2.add_man.lbl_mode": "초기 패널 / 원형",
  "tab2.add_man.btn_confirm_add": "➕ 하숙인 추가하기",
  "tab2.add_man.session_title": "🆕 이번 세션에서 추가한 하숙인 ({n})",
  "tab2.add_man.session_hint": "이번 편집 세션에서 새로 추가한 하숙인만 안전하게 삭제할 수 있습니다(전 관계·적대·men_seq 동시 복원). 원본 세이브의 기존 하숙인은 오류 방지를 위해 잠겨 있습니다.",
  "tab2.add_man.session_empty": "이번 세션에서 추가한 하숙인이 아직 없습니다.",
  "tab2.add_man.btn_del_short": "🗑️ 삭제",
  "tab2.add_man.btn_del_tip": "이번 세션에서 추가한 하숙인 안전 삭제 (기존 하숙인은 삭제 불가)",
  "tab2.add_man.confirm_del": "이번 세션에서 추가한 하숙인 「{name}」({key} | {room})을(를) 삭제하시겠습니까?\n관련 히로인 관계, 적대 수치 및 men_seq가 함께 정리됩니다.",
  "tab2.add_man.removed_msg": "🗑️ 이번 세션에 추가한 하숙인 「{name}」({key})을(를) 제거하고 men_seq를 {seq}(으)로 동기화했습니다.",
  "modal.adv.hero_ask_off": "다시 묻지 않기 (ask_off)",
  "modal.adv.hero_ask_off_tip": "ver 0.14에서 「음란/복종」 전환을 거절해 더 이상 묻지 않는 항목 목록 (삭제 시 다시 확인창 표시)",

  // 通用
  "common.unknown": "알 수 없음",
  "common.unclear": "불명",
  "common.none": "없음",
  "common.revert_to": "초기값으로 복원: {val}",
  "common.revert_group": "이 그룹을 초기 상태로 복원",
  "common.param_prefix": "세이브 파라미터: {param}",

  // 角色通用狀態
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
  "stat.size": "크기",
  "stat.cum_speed": "사정 속도",

  // 關係卡片常用標籤
  "rel.relation": "관계 상태",
  "rel.flags": "관계 플래그",
  "rel.flags_tip": "클릭하여 관계 플래그 펼치기/접기",
  "rel.f2pc_aff": "{name} ➔ 주인공 호감",
  "rel.f2pc_mood": "{name} ➔ 주인공 기분",
  "rel.f2m_aff": "{name} ➔ 남성 호감",
  "rel.f2m_mood": "{name} ➔ 남성 기분",
  "rel.m2f_aff": "남성 ➔ {name} 호감",
  "rel.her_aff_to_pc": "그녀의 주인공 호감",
  "rel.her_mood_to_pc": "그녀의 주인공 기분",
  "rel.her_aff_to_him": "그녀의 그에 대한 호감",
  "rel.her_mood_to_him": "그녀의 그에 대한 기분",
  "rel.him_aff_to_her": "남성의 그녀 호감",
  "rel.man_to_her_aff": "그의 【{name}】 호감",
  "rel.her_to_man_aff": "【{name}】의 그에 대한 호감",
  "rel.her_to_man_mood": "【{name}】의 그에 대한 기분",
  "rel.her_attitude_to_him": "【{name}】의 그에 대한 태도",
  "rel.loneliness": "외로움", // [ORIG]
  "rel.dev": "개발도",
  "rel.avoid_until": "공포/회피 기한",
  "rel.lend_level": "대여 허용 수준",

  // 按鈕列共用文字
  "btn.assets": "🎒 아이템 & 저택",
  "btn.map": "🗺️ 지도",
  "btn.dates": "📅 데이트 ({n})",
  "btn.intel": "🕵️ 보유 정보 ({n})",
  "btn.advanced": "🧪 고급 파라미터",
  "btn.hero_design": "🎛️ 성격표",
  "btn.man_design": "🎛️ 특성표",

  // 醉意與狀態徽章
  "drunk.0": "맨정신",
  "drunk.1": "가볍게 취함", // [ORIG]
  "drunk.2": "거나하게 취함", // [ORIG]
  "drunk.3": "만취", // [ORIG]
  "drunk.other": "만취/기타 ({val}) [원래 값]",
  "badge.preg": "🤰 임신 {days}일 ({father})",
  "badge.danger_today": "🔥 위험일",
  "badge.danger_rem": "{days}일 남음",
  "badge.uncalibrated": "위상:{phase} · ",
  "badge.uncalibrated_tag": "미설정",
  "badge.uncalibrated_tip": "위험일 기준이 설정되지 않았습니다. 클릭하여 바로 설정",

  // 通用補充
  "common.none_unknown": "없음 / 알 수 없음",
  "common.pc_default": "주인공",
  "common.raw_val": "{val} [원본값]",
  "common.close": "✕ 닫기",
  "common.modal_title_default": "창 제목",
  "common.yes": "예",
  "common.no": "아니오",

  // 首頁工具列與標題 (index.html)
  "app.page_title": "ふしだら幻想郷生活 — 세이브 에디터 v4",
  "app.brand_title": "ふしだら幻想郷生活 테스트 체험판 — 세이브 에디터 v4",
  "app.brand_sub_tip": "항목 이름에 마우스를 올리면 세이브 파일의 영어 파라미터를 확인할 수 있습니다",
  "app.load_save": "📂 세이브 불러오기 (save_*.json)",
  "app.export_save": "💾 세이브 내보내기",
  "app.export_filename_tip": "내보낼 파일명을 직접 수정할 수 있습니다",
  "app.revert_all": "↺ 모두 복원",
  "app.meta_empty": "불러온 파일 없음 (클릭하거나 JSON 파일을 창에 드래그 앤 드롭하세요)",

  // 五大主分頁 (index.html)
  "nav.overview": "📊 상태 및 관계 개요",
  "nav.dynamic": "👤 캐릭터 개별 편집",
  "nav.compare": "🎛️ 캐릭터 설정 및 모집 관리",
  "nav.audit": "📜 경력·약점·기록 조회",
  "nav.world": "🗺️ 지도 배치 및 시스템 규칙",
  "nav.collection": "🔮 기억의 보주 및 사진첩",

  // 子分頁導覽 (main.js)
  "sub.rel_matrix": "💞 남녀 관계 매트릭스",
  "sub.same_sex_matrix": "👭 동성/적대 매트릭스",
  "sub.status_board": "📋 캐릭터 상태 현황판",
  "sub.same_sex_overview": "👭 동성 및 적대 개요",
  "sub.rel_graph": "🕸️ 시각화 관계도",
  "sub.stats_charts": "🏆 전황 랭킹 및 추이",
  "sub.men_matrix": "🧑 동거인 특성 비교표",
  "sub.hero_matrix": "🎀 히로인 성격 비교표",
  "sub.recruits": "📋 직업소개소 모집 후보",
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

  // 系統提示與確認視窗 (main.js)
  "msg.json_parse_err": "JSON 파싱에 실패했습니다. 파일 형식이 올바른지 확인하세요:\n{err}",
  "msg.confirm_revert_all": "모든 수정 사항을 취소하고 처음 불러왔을 때의 초기 상태로 되돌리시겠습니까?",
  "msg.confirm_lang_reload": "언어를 변경하려면 페이지를 새로고침해야 하며, 내보내지 않은 수정 사항은 사라집니다. 전환하시겠습니까?",

  // modal_assets.js（道具與屋敷裝修）
  "modal.assets.title": "🎒 소지품·선물 보관함 & 🏠 저택 개조 업그레이드",
  "modal.assets.note": "💡 <strong>팁</strong>: 일부 도구(카메라, 만능열쇠 등)는 <strong>1</strong>개만 있어도 영구적으로 사용할 수 있습니다. 선물 이름에 마우스를 올리면 해당 선물을 좋아하는 히로인을 확인할 수 있습니다.",
  "modal.assets.cat_drug": "💊 약품",
  "modal.assets.cat_tool": "🔧 도구",
  "modal.assets.cat_gift": "🎁 선물 (이름에 마우스를 올려 선호 대상 확인)",
  "modal.assets.fav_tip": "🎀 선호 대상: {names}｜세이브 파라미터: pc.items.{id}",
  "modal.assets.estate_title": "🏠 저택 개조 업그레이드 (estate.upgrades)",
  "modal.assets.btn_all": "✨ 모두 해금",
  "modal.assets.btn_clear": "초기화",
  "modal.assets.estate_hint": "🏅 <strong>칭호 및 스킬 포인트 팁</strong>: 「황금 니토리 상」, 「정원의 큰 연못과 잉어」, 「저택의 간판」은 원래 <strong>신용 A (80) 이상</strong>이어야 구매 가능하며, 구매 시 칭호가 해금되고 스킬 포인트를 획득합니다.",
  "modal.assets.rank_a_tag": "{label} ★신용A 칭호",

  // modal_cycle.js（危險日定位）
  "modal.cycle.modal_title": "🩸 위험일 추정 및 기준 설정 (파일명별 임시 저장)",
  "modal.cycle.card_title": "🩸 위험일 추정 및 설정 (파일명별 임시 저장)",
  "modal.cycle.status_ok": "✅ Day {day} 기준으로 설정됨 (파일명별 브라우저에 임시 저장되며 세이브에는 기록되지 않음).",
  "modal.cycle.status_none": "⚠️ 미설정 (게임 내 임신하지 않은 히로인의 남은 일수를 맞춘 뒤 「📍 기준 고정」을 누르세요)",
  "modal.cycle.hint_html": "<strong>현재 상태</strong>: {status}<br><strong>① 기준점 고정 (세이브 미수정)</strong>: 게임 내 미임신 히로인 중 한 명의 오늘 위험일 상태를 확인해 선택한 뒤 「📍 기준점 고정」을 누르면 전체 화면의 계산 일수가 즉시 업데이트됩니다.<br><strong>② 위험일 조정 (세이브 수정)</strong>: 고정 후 아래 각 히로인의 드롭다운을 수정하면 자동으로 역산하여 <code>cycle_phase</code>를 덮어씁니다.",
  "modal.cycle.in_game_prefix": "게임 내: ",
  "modal.cycle.opt_0": "0일 (오늘 위험일)",
  "modal.cycle.opt_0_fire": "🔥 0일 (위험일)",
  "modal.cycle.opt_rem": "위험일까지 {n}일 남음",
  "modal.cycle.btn_lock": "📍 기준점 고정",
  "modal.cycle.btn_clear": "기준점 해제",
  "modal.cycle.phase_badge": "위상: {val}",
  "modal.cycle.phase_tip_ok": "읽기 전용 표시 (기준점 고정됨): 왼쪽 드롭다운에서 위험일까지 남은 일수를 조정하세요",
  "modal.cycle.phase_tip_none": "읽기 전용 표시 (기준점 미고정): 수치는 참고용이며, 먼저 기준점을 고정한 뒤 위험일을 조정하세요",

  // modal_dates.js（約會計畫）
  "modal.dates.title": "📅 【{name}】 데이트 일정 관리",
  "modal.dates.summary": "💡 현재 총 <strong>{n}</strong>건의 데이트 일정이 있습니다 (오늘은 Day {day}). 날짜, 시간대, 대상을 직접 수정하거나 데이트를 추가/취소할 수 있습니다.",
  "modal.dates.btn_add": "➕ 데이트 일정 추가",
  "modal.dates.empty": "현재 예정된 데이트 일정이 없습니다.",
  "modal.dates.th_day": "데이트 날짜",
  "modal.dates.th_slot": "시간대",
  "modal.dates.th_with": "데이트 대상",
  "modal.dates.th_met": "만남 완료",
  "modal.dates.th_act": "작업",
  "modal.dates.btn_cancel": "🗑️ 취소",

  // 情報彈窗 (openKnowledgeModal)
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

  // modal_evidence.js（懷孕認知與證據鏈校準）
  "modal.ev.title": "🧪 [실험적] 【{name}】 임신 인지 (believes) 및 위험기 증거 체인 보정",
  "modal.ev.inferred_html": "<br>📅 <strong>수태일 역산</strong>: 현재 Day {curDay}, 임신 {pregDays}일 → 약 <strong>Day {conceivedDay}</strong> 전후 수태로 추정 (무관한 기록을 실수로 삭제하지 않도록 해당 날짜 전후의 위험기 및 관계 기록을 우선 대조하세요).",
  "modal.ev.hint_html": "💡 <strong><code>believes</code>가 <code>unknown</code>으로 되돌아가는 것 방지</strong>: 「🔗 증거 체인 보완」을 클릭하면 <code>danger_log</code>와 <code>sexlog.aware</code>에 해당 대상과의 노콘 질내사정 증거를 자동 기록하고 다른 경쟁자의 위험기 기록을 제거합니다.{inferred}",
  "modal.ev.opt_empty": "없음 / 비어 있음",
  "modal.ev.opt_unknown": "❓ unknown (불명)",
  "modal.ev.lbl_by": "실제 생부 (by):",
  "modal.ev.lbl_believes": "인식하는 아버지 (believes):",
  "modal.ev.btn_sync": "🔗 「인식하는 아버지」 기준으로 증거 체인 자동 보완",
  "modal.ev.alert_pick_actor": "먼저 「인식하는 아버지 (believes)」에서 구체적인 캐릭터를 선택하세요!",
  "modal.ev.alert_synced": "【{hero}】에게 【{actor}】와의 위험기 노콘 질내사정 증거 체인을 보완했습니다!",
  "modal.ev.dlog_header": "📋 위험기 성행위 판정 기록 (self.danger_log — 총 {n}건):",
  "modal.ev.dlog_empty": "(현재 기록 없음)",
  "modal.ev.dlog_chip": "Day {day} ｜ {actor} ｜ 방식: <code>{way}</code> ｜ 자각: {aware} ",
  "modal.ev.dlog_del_tip": "이 위험기 기록 삭제",

  // modal_advanced.js（進階與待驗證參數）
  "modal.adv.banner_html": "🧪 <strong>실험적 및 미검증 파라미터</strong>: {text}",
  "modal.adv.banner_default": "아래 일부 항목의 메커니즘은 실측 확인이 필요하므로, 수정 전 원본 세이브를 백업해 두시기 바랍니다.",
  "modal.adv.title": "🧪 【{name}】 고급 및 미검증 파라미터",

  // 主角進階
  "modal.adv.pc_banner": "주인공의 체형, 칭호, 과거 경험 횟수 및 특수 장치 상태를 포함합니다.",
  "modal.adv.pc_card_extra": "👤 주인공 추가 상태",
  "modal.adv.pc_build": "체형",
  "modal.adv.pc_build_tip": "일반적인 값: medium 등",
  "modal.adv.pc_title": "현재 칭호",
  "modal.adv.pc_title_tip": "기본값은 landlord",
  "modal.adv.pc_skip_days": "건너뛸 일수 설정",
  "modal.adv.pc_companion": "동행 캐릭터",
  "modal.adv.pc_companion_tip": "현재 동행 중인 캐릭터 코드",
  "modal.adv.pc_companion_mode": "동행 모드",
  "modal.adv.pc_exp_count": "과거 경험 횟수",
  "modal.adv.pc_exp_partners": "과거 경험 인원수",
  "modal.adv.pc_card_noncon": "🌀 최면 및 특수 장치 (pack.noncon)",
  "modal.adv.pc_hypno_cast": "최면 시전 이력",
  "modal.adv.pc_dev_owned": "장치 보유",
  "modal.adv.pc_dev_stage": "장치 단계",
  "modal.adv.pc_dev_full": "장치 가득 참",

  // 女角進階
  "modal.adv.hero_banner": "알려진 선호 선물, 복장/만취 플래그, 최면 깊이 및 각 대상과의 고급 일수·기억 카운트를 포함합니다.",
  "modal.adv.hero_card_self": "🎀 【{name}】 자체 고급 상태",
  "modal.adv.cloth_normal": "일반 복장", // [TEMP]
  "modal.adv.cloth_underwear": "속옷", // [TEMP]
  "modal.adv.cloth_nude": "알몸", // [TEMP]
  "modal.adv.hero_fav_known": "알려진 선호 선물",
  "modal.adv.hero_fav_known_tip": "대화를 통해 알게 된 선호 선물 기록",
  "modal.adv.hero_clothing": "복장 상태",
  "modal.adv.hero_drunk_asleep": "만취 수면",
  "modal.adv.hero_solo_checked": "단독 판정",
  "modal.adv.hero_solo_checked_tip": "solo_checked: 행동 실행 후 true로 전환되며, 이번 시간대에 단독 이벤트를 이미 판정했는지 여부로 추정",
  "modal.adv.hero_met_today": "오늘 만남",
  "modal.adv.hero_company_today": "오늘 동석자 있음",
  "modal.adv.hero_resident_since": "입주 시작일",
  "modal.adv.hero_resident_since_tip": "-1은 미입주를 의미",
  "modal.adv.hypno": "최면 상태", // [TEMP]
  "modal.adv.hypno_depth": "최면 깊이",
  "modal.adv.sleep_drug": "수면제 약효 중", // [TEMP]
  "modal.adv.hero_card_sides": "💞 대상 관계 고급 카운트",
  "modal.adv.hero_sides_empty": "대상 관계 데이터가 없습니다.",
  "modal.adv.side_date_count": "데이트 횟수",
  "modal.adv.side_together_count": "함께 보낸 횟수",
  "modal.adv.side_jealous_days": "질투 일수",
  "modal.adv.side_atone_days": "사과 일수",
  "modal.adv.side_low_mood_days": "우울 일수",
  "modal.adv.side_mood_block_days": "기분 고정 일수",
  "modal.adv.side_assaults": "기억하는 강요 횟수",
  "modal.adv.side_coercions": "기억하는 협박 횟수",
  "modal.adv.side_clear_tip": "0으로 돌리면 부정적 기억을 지우는 데 도움이 됩니다",
  "modal.adv.hero_lodge_with": "동거 입주 남캐",
  "modal.adv.hero_lodge_with_tip": "특정 동거 남캐의 빈방에 들어가 동거할 때 연동되는 남캐 코드 (own_rooms와 별개)",
  "modal.adv.hero_body_lean": "신체 함락 대상",
  "modal.adv.hero_body_lean_tip": "신체가 기울거나 함락된 대상 (해당 NTR/전용 엔딩 달성의 핵심 필드)",
  "modal.adv.hero_card_counts": "📊 후천 소질 카운트 및 흔적 일정",
  "modal.adv.tc_orgasms": "누적 절정 횟수",
  "modal.adv.tc_creampies": "누적 질내사정 횟수",
  "modal.adv.tc_creampies_tip": "실측 결과 5회 달성 시 「질내사정 선호」 후천 소질 해금 발동",
  "modal.adv.tc_cheats": "누적 바람 횟수",
  "modal.adv.tc_paid_sex": "돈 거래 횟수",
  "modal.adv.tc_reports_man": "자진 고백 횟수",
  "modal.adv.tc_tip": "후천 소질 해금에 사용되는 내부 누적 카운터",
  "modal.adv.hero_mark": "키스마크/사후 흔적",
  "modal.adv.hero_mark_tip": "친밀한 흔적을 남긴 대상과 일수. 제거를 클릭하면 목격 상태도 함께 리셋됩니다",
  "modal.adv.btn_clear_mark": "🧹 흔적 제거",
  "modal.adv.hero_mark_seen": "흔적 목격됨",
  "modal.adv.hero_report_due": "대기 중인 고백 일정",
  "modal.adv.hero_report_due_tip": "다음 날 전날 밤의 일을 보고하러 올 예정인 예약 이벤트",
  "modal.adv.btn_cancel_report": "✕ 일정 취소",
  "modal.adv.side_was_lover": "전 연인",
  "modal.adv.side_was_lover_tip": "실측 결과 히로인과 남캐가 자연스럽게 교제/이별할 때는 자동 발동되지 않으며, 주인공 루트나 특정 이벤트 전용으로 추정",
  "modal.adv.side_surpass_count": "연인 최고 기록 경신 횟수",
  "modal.adv.side_surpass_tip": "성행위 만족도가 기존 연인의 최고 기록을 뛰어넘은 누적 횟수",
  "modal.adv.side_faint_count": "누적 실신 횟수",
  "modal.adv.side_waver_to": "변심 목표 대상",
  "modal.adv.side_waver_to_tip": "관계가 「변심 (wavering)」 상태일 때 마음이 흔들리고 있는 대상",
  "modal.adv.side_how": "연인이 된 경로",
  "modal.adv.side_how_tip": "일반적인 값: straight (정상 고백), stole (가로채기)",
  "modal.adv.side_ex_reason": "이별 사유",
  "modal.adv.side_ex_reason_tip": "일반적인 값: cheated (바람으로 이별), dumped (차임). 초기화하면 이별 기록을 지울 수 있습니다",
  "modal.adv.side_accepted": "바람/하렘 묵인 명단",
  "modal.adv.side_accepted_tip": "이 히로인이 해당 상대와 동시 교제하는 것을 묵인한 다른 히로인 목록 (활성화 시 accept_how: smooth 동시 기록)",

  // 男角進階
  "modal.adv.man_banner": "남캐 지시 남은 일수(손 떼기/노리기), 마비/최면 플래그 및 행동 카운트를 포함합니다.",
  "modal.adv.man_card_cmd": "🎯 지시 및 행동 카운트",
  "modal.adv.man_hands_off_id": "손 떼기 대상",
  "modal.adv.man_hands_off_days": "손 떼기 남은 일수",
  "modal.adv.man_steer_id": "노리기 대상",
  "modal.adv.man_steer_days": "노리기 남은 일수",
  "modal.adv.man_today": "오늘 주목한 히로인",
  "modal.adv.man_idle_slots": "대기 시간대 수",
  "modal.adv.man_since_day": "입주 시작일",
  "modal.adv.man_card_status": "💊 이상 및 약효 상태",
  "modal.adv.man_numbed_day": "마비 일수",
  "modal.adv.man_numbed_day_tip": "-1은 없음을 의미",
  "modal.adv.man_gone": "저택을 떠남",
  "modal.adv.man_gone_ro_tip": "읽기 전용 표시: 게임 내 퇴거 메커니즘으로 제어되며, 5명 상한 및 빈방 로직이 망가지는 것을 방지하기 위해 수동 전환을 지원하지 않습니다",

  // tab_1_dynamic.js — 關係矩陣與同性矩陣
  "tab1.rel_matrix.title": "💞 남녀 관계 총람 매트릭스 (캐릭터 이름 클릭 시 개별 상세 편집으로 이동)",
  "tab1.rel_matrix.btn_anchor": "📍 Day {day} 기준점 고정",
  "tab1.rel_matrix.btn_cal": "🩸 위험일 기준 고정",
  "tab1.rel_matrix.uncal_banner": "⚠️ <strong>알림</strong>: 이 세이브는 아직 위험일 기준점이 고정되지 않아 아래에는 원본 <code>cycle_phase</code> 위상 값만 표시됩니다 (우측 상단의 「🩸 위험일 기준 고정」 또는 각 히로인 탭에서 고정 가능).",
  "tab1.rel_matrix.th_hero": "히로인 ＼ 대상",
  "tab1.rel_matrix.owed_tag": "체납{val}",
  "tab1.rel.public_suffix": " (공개)",
  "tab1.rel.secret_suffix": " (비밀)",
  "tab1.rel.hate_deep": "싫어함",
  "tab1.rel.hate_mild": "반감",
  "tab1.rel.dir_m2f": "남→여:",
  "tab1.rel.dir_f2m": "여→남:",
  "tab1.rel.tag_avoid": "😨 공포({days}일)",
  "tab1.rel.tag_public": "공개", // [ORIG]
  "tab1.rel.tag_was_lover": "전 연인",
  "tab1.rel.tag_disdain": "경멸",
  "tab1.rel.tag_foul": "약속 위반",
  "tab1.rel.tag_cheat_open": "담판",
  "tab1.rel.tag_confessed": "실토",
  "tab1.rel.tag_dumped": "차였다", // [ORIG]
  "tab1.samesex.hero_title": "👭 히로인 간 친밀도 매트릭스 (수정 시 양방향 자동 동기화)",
  "tab1.samesex.men_title": "⚔️ 동거인 ↔ 주인공 호감, 자체 기분 및 동거인 간 적대치",
  "tab1.samesex.th_man": "동거인 ＼ 관계 항목",
  "tab1.samesex.th_flags": "상태 태그",
  "tab1.samesex.th_mood": "자체 기분",
  "tab1.samesex.th_aff_pc": "【{name}】 호감",
  "tab1.samesex.th_hos": "【{name}】 적대치",
  "tab1.samesex.flag_ntr": "자연 NTR",
  "tab1.samesex.flag_gave_up": "포기함",
  "tab1.samesex.flag_sedated": "진정 중",

  // tab_1_dynamic.js — 主角頁
  "tab1.pc.card_title": "👤 {name} — 능력 및 자산 관리",
  "tab1.pc.condoms_tip": "휴대 수량 (0이 되면 사용 불가, 내 방으로 돌아가면 자동으로 2개로 보충)",
  "tab1.pc.rel_card_title": "🎀 【{name}】의 주인공에 대한 관계",
  "tab1.pc.loneliness_tip": "연인의 변심 및 흔들림에 영향을 주며, 만나거나 함께 시간을 보내거나 「함께 자기」로 낮출 수 있음 (히로인 탭과 동기화)",

  // tab_1_dynamic.js — 女角頁
  "tab1.hero.card_title": "🎀 {name} — 동적 생리 상태 및 소질",
  "tab1.hero.design_modal_title": "🎛️ 【{name}】 선천 성격 및 선천 소질 설정",
  "tab1.hero.ro_empty": "없음 / 미설정 (비어 있음)",
  "tab1.hero.ro_unknown": "❓ unknown (불명)",
  "tab1.hero.ro_tip": "읽기 전용 표시: 세부 조정은 「🧪 고급 파라미터」로 이동하거나, 이 탭 우측의 「🧪 상황 시나리오」 자동 동기화 설정을 이용하세요",
  "tab1.hero.detected_talent": "{id} [세이브 감지]",
  "tab1.hero.money_daily": "소지금 (매일 고정 +{inc})",
  "tab1.hero.finance_btn_owed": "소지금 {money} / 빌린 돈 {owed} ▸",
  "tab1.hero.finance_btn": "소지금 {money} ▸",
  "tab1.hero.finance_tip": "클릭하여 소지금, 빌린 돈 및 오늘 체납 설정 펼치기/접기",
  "tab1.hero.owed_lbl": "누적 빌린 돈",
  "tab1.hero.owed_tip": "빌린 돈과 생활비 체납이 누적된 총 차입액",
  "tab1.hero.unpaid_lbl": "오늘 체납 생활비",
  "tab1.hero.unpaid_tip": "당일 아침에 마련하지 못한 생활비 부족분",
  "tab1.hero.btn_cal_danger": "📍 위험일 기준점 고정",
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
  "tab1.hero.btn_open_ev": "🧪 【{name}】 임신 인지 및 증거 체인 보정 창 열기",
  "tab1.hero.self_flags_toggle": "실시간 상태 전환",
  "tab1.hero.parts_btn": "입{ms} {m} / 가슴{bs} {b} / 음부{ps} {p}",
  "tab1.hero.parts_tip": "클릭하여 입/가슴/음부 개발 레벨 및 민감 소질 조정 (★는 민감 소질 보유 의미)",
  "tab1.hero.parts_sens_lbl": "민감 소질 개발",
  "tab1.hero.parts_lbl": "부위 개발도 Lv",
  "tab1.hero.parts_mouth": "입 개발 Lv",
  "tab1.hero.parts_breast": "가슴 개발 Lv",
  "tab1.hero.parts_pussy": "음부 개발 Lv",
  "tab1.hero.lbl_finance": "재정 상태",
  "tab1.hero.lbl_fertility": "임신하기 쉬운 정도", // [ORIG]
  "tab1.hero.lbl_danger_cal": "위험일 조정 (고정됨)",
  "tab1.hero.lbl_cycle_phase": "생리 주기 위상",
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
  "tab1.hero.btn_intel": "👁️ 약점/목격: {n}",
  "tab1.hero.intel_unknown": "알 수 없는 사건",
  "tab1.hero.intel_tip": "정보원: {src}｜원본 파라미터: {actor} → {about} [{kind}]",
  "tab1.hero.btn_del_intel": "제거",

  // tab_1_dynamic.js — 男角頁
  "tab1.man.card_title": "🧑 {name} — 동적 상태 및 목표",
  "tab1.man.design_modal_title": "🎛️ 【{name}】 특성, 능력 및 소질 설정",
  "tab1.man.lbl_fav": "진심인 상대", // [ORIG]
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
  "tab1.man.her_attitude_btn": "호감 {aff} / 기분 {mood} ▸",
  "tab1.man.her_attitude_tip": "클릭하여 여성의 그에 대한 호감도와 기분 펼치기/접기",
  "tab1.gone_modal.title": "🚪 떠난 남캐 기록 (총 {n}명)",
  "tab1.gone_modal.hint": "💡 아래 남캐는 환상향을 떠났으며 (gone: true), 기록만 보관되고 메인 화면의 관계표, 설정표 및 지도에는 표시되지 않습니다.",
  "tab1.hero.btn_gone_rels": "🚪 떠난 캐릭터 관계 ({n})",
  "tab1.hero.gone_rels_title": "🚪 【{name}】과(와) 떠난 남캐의 과거 관계 ({n}명)",

  // tab_4_rules.js — 系統規則、債務與殘留清理
  "tab4.rules.card_save_info": "🕒 세이브 정보, 버전 및 랜덤 시드",
  "tab4.rules.save_info_hint": "⚠️ 경고: version은 게임 본체 버전과 일치해야 합니다 (ver 0.13은 45, ver 0.12는 41). 임의로 수정하지 마세요.",
  "tab4.rules.saved_at": "저장 시각",
  "tab4.rules.version": "⚠️ 세이브 버전",
  "tab4.rules.version_tip": "경고: ver 0.13은 45 / ver 0.12는 41",
  "tab4.rules.day": "현재 일수",
  "tab4.rules.slot": "현재 시간대",
  "tab4.rules.tick": "시간대 행동 스텝",
  "tab4.rules.tick_tip": "같은 시간대에 실행한 행동 횟수로, 스텝이 많을수록 다른 NPC의 상호작용과 관계가 진전되기 쉬움",
  "tab1.pc.ap_tip": "초기 상한 5, 체력 상한 등급이 오를 때마다 +1 (E:5 / D:6 / C:7 / B:8 / A:9 / S:10)",
  "tab1.pc.stamina_max_tip": "200마다 등급 상승 및 행동력 상한 증가 (E:1000 / D:1200 / C:1400 / B:1600 / A:1800 / S:2000)",
  "tab1.pc.charm_tip": "호감도 상승, 고백 및 입주 권유 성공률에 영향 (20마다 1등급: E×0.6 / D×0.8 / C×1.0 / B×1.2 / A×1.4 / S×1.6)",
  "tab1.pc.stealth_tip": "엿보기, 야습 및 바람 은폐 능력에 영향 (자물쇠 따기 확률: E:25% / D:50% / C:75% / B~S:100%)",
  "tab1.pc.skill_tip": "상대가 얻는 쾌감 배율에 영향 (20마다 1등급: E×0.8 / D×1.0 / C×1.2 / B×1.4 / A×1.6 / S×1.8). 마사지 시 각 부위 허용 확률에도 영향",
  "tab1.pc.trust_tip": "입주 권유, 칭찬/험담 효과에 영향 (20마다 1등급: E×1.0 / D×1.1 / C×1.2 / B×1.3 / A×1.4 / S×1.5)",
  "tab4.rules.rng_seed": "랜덤 시드",
  "tab4.rules.rng_seed_tip": "진행에 따라 변동되며 참고용입니다",
  "tab4.rules.rng_state": "랜덤 상태",
  "tab4.rules.rng_state_tip": "랜덤 시드 상태 값",
  "tab4.rules.card_rules": "⚖️ 게임 규칙 설정",
  "tab4.rules.rule_flags": "규칙 스위치 (다중 선택)",
  "tab4.rules.ap_free": "행동력 소모 없음",
  "tab4.rules.stamina_free": "체력 소모 없음",
  "tab4.rules.orb_days": "보주 유지 일수",
  "tab4.rules.difficulty": "게임 난이도",
  "tab4.rules.judge": "성패 판정 모드",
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
  "tab4.rules.men_log_tip": "동거 남캐 행동 로그 초기화",

  // tab_2_design.js — 角色人設、對比總表與招募設計
  "tab2.talent.on": "✓ 보유함",
  "tab2.talent.off": "— 미보유",
  "tab2.jump_char_tip": "클릭하여 개별 상세 편집으로 이동",

  // 單角設計彈窗
  "tab2.hero_modal.hint": "💡 【{name}】의 선천 성격과 선천 소질을 바로 조정하며, 창을 닫으면 동적 관계 탭으로 바로 돌아갑니다.",
  "tab2.hero_modal.btn_all": "📊 전체 히로인 가로 비교표로 전환 ↗",
  "tab2.hero_modal.card_traits": "🧠 【{name}】 9대 성격 차원 및 체질",
  "tab2.hero_modal.card_talents": "✨ 【{name}】 선천 소질 스위치",
  "tab2.hero_modal.lbl_talents": "선천 소질 (다중 선택, 마우스 오버 시 효과 표시)",
  "tab2.man_modal.hint": "💡 【{name}】의 템플릿, 4대 능력치, 성격 4축 및 소질을 바로 조정하며, 창을 닫으면 동적 관계 탭으로 돌아갑니다.",
  "tab2.man_modal.btn_all": "📊 전체 남캐 가로 비교표로 전환 ↗",
  "tab2.man_modal.card_base": "📌 【{name}】 기본 설정 및 4대 능력치",
  "tab2.man_modal.card_axes": "🎭 성격 4축 및 소질",
  "tab2.man_modal.lbl_talents": "보유 소질 (다중 선택, 마우스 오버 시 효과 표시)",

  // 女角個性維度標籤
  "tab2.trait.fertility": "임신하기 쉬운 정도", // [ORIG]
  "tab2.trait.fertility_tip": "임신 확률에 영향",
  "tab2.trait.sociability": "사교성", // [ORIG]
  "tab2.trait.chastity": "정조 관념", // [ORIG]
  "tab2.trait.fickleness": "잘 반하는 정도", // [ORIG]
  "tab2.trait.jealousy": "질투심", // [ORIG]
  "tab2.trait.initiative": "적극성", // [ORIG]
  "tab2.trait.sensitivity": "민감도", // [ORIG]
  "tab2.trait.loneliness": "외로움을 탐", // [ORIG]
  "tab2.trait.libido": "성욕의 강도", // [ORIG]
  "tab2.trait.shyness": "수치심", // [ORIG]

  // 男角基礎與四軸標籤
  "tab2.man.pattern": "유형",
  "tab2.man.pattern_tip": "초기 성격 템플릿과 행동 성향을 결정",
  "tab2.man.power": "강도",
  "tab2.man.power_tip": "설득력, 완력 및 행동 타이밍을 결정 (이 표에서 전환 시 에디터가 연동하여 4대 능력치를 10/50/90/100으로 설정)",
  "tab2.man.power_tip_short": "설득력, 완력 및 행동 타이밍 결정",
  "tab2.man.size": "음경 크기",
  "tab2.man.size_tip": "크기 평가와 개발 부담에 영향",
  "tab2.man.cum_speed": "사정 속도",
  "tab2.man.cum_speed_tip": "행위 지속 시간 길이를 결정",
  "tab2.man.favorite": "진심인 상대", // [ORIG]
  "tab2.man.favorite_tip": "장기적으로 우선 공략할 히로인",
  "tab2.man.initiative": "주도성",
  "tab2.man.initiative_short": "주도",
  "tab2.man.money_short": "돈", // [ORIG]
  "tab2.man.eagerness": "적극성", // [ORIG]
  "tab2.man.eagerness_tip": "먼저 말을 걸고 권유하는 적극성 정도",
  "tab2.man.pushiness": "강압 정도",
  "tab2.man.pushiness_tip": "거절당했을 때 억지로 밀어붙일지, 콘돔 착용 약속을 지킬지 여부",
  "tab2.man.roughness_tip": "전희 길이와 피스톤 격렬함 정도",
  "tab2.man.levity": "개방도",
  "tab2.man.levity_tip": "주인공의 부추김, 3P 및 연인 대여를 수용하는 개방도",

  // 全角色橫向對比總表
  "tab2.men_matrix.empty": "현재 세이브에 동거인이 없습니다.",
  "tab2.men_matrix.hint": "💡 캡슐이나 소질 이름에 마우스를 올리면 게임 원본 설명을 볼 수 있으며, 표 헤더의 캐릭터 코드(예: <code>man1</code>)를 클릭하면 개별 상세 편집으로 이동합니다.",
  "tab2.men_matrix.th_item": "항목 ＼ 캐릭터",
  "tab2.men_matrix.sec_base": "📌 기본 설정 및 4대 능력치",
  "tab2.men_matrix.row_stats": "4대 능력치 미세 조정 & 돈",
  "tab2.men_matrix.sec_axes": "🎭 성격 4축",
  "tab2.men_matrix.sec_talents": "✨ 남캐 소질 (클릭하여 보유 상태 전환, 마우스 오버 시 상세 효과 확인)",
  "tab2.hero_matrix.th_item": "성격 및 선천 체질 ＼ 히로인",
  "tab2.hero_matrix.sec_traits": "🧠 9대 성격 차원 및 임신 체질 (캡슐 클릭 시 바로 전환)",
  "tab2.hero_matrix.sec_talents": "✨ 히로인 선천 소질 스위치 (클릭하여 보유 상태 전환)",

  // 仲介所候選人
  "tab2.recruits.title": "📋 중개소 모집 대기 후보자 설정 (현재 총 {n}명)",
  "tab2.recruits.hint": "💡 항목 이름이나 활성/비활성 캡슐에 마우스를 올리면 해당 게임 원본 효과 설명을 확인할 수 있습니다.",
  "tab2.recruits.btn_add": "➕ 기본 모집 후보자 추가",
  "tab2.recruits.default_name": "신입 후보",
  "tab2.recruits.btn_remove": "🗑️ 제거",
  "tab2.recruits.card_title": "후보자 #{idx}: {name}",
  "tab2.recruits.lbl_talents": "후보 소질 (다중 선택, 마우스 오버 시 설명 표시)",
  "tab2.recruits.name_pool": "하루토,마코토,렌,아오,리쿠,유마,카이토,소타,히나타,카나타,쇼타,다이스케,켄타,타쿠미,료스케,켄토,유토,이츠키,츠바사,하야토,리츠,에이타,미나토,아사히,나기,사쿠,레이,츠카사,아오이,카에데",
  "tab2.recruits.mode_tip": "후보자 추가 또는 리롤 시 적용할 원형 가중치 규칙 선택",
  "tab2.recruits.mode_random_arch": "🎲 랜덤 원형 (8종 균형 가중치)",
  "tab2.recruits.mode_chaos": "🌀 완전 랜덤 (혼돈 무제한)",
  "tab2.recruits.arch.naive": "🌱 순박한 남자 (성실형)",
  "tab2.recruits.arch.chara": "🥂 날라리 남자 (바람둥이형)",
  "tab2.recruits.arch.pushy": "🔥 강압 패도형",
  "tab2.recruits.arch.femboy": "🎀 다정한 여자 같은 남자형",
  "tab2.recruits.arch.futanari": "⚡ 후타나리 공세형",
  "tab2.recruits.arch.ntr_specialist": "😈 NTR/네토라세 광신형",
  "tab2.recruits.arch.grower": "📈 잠재 성장주형",
  "tab2.recruits.arch.sugar_daddy": "💰 온화한 스폰서형",
  "tab2.recruits.allow_high_risk": "고위험 소질 허용 (야습/술 권해 만취/협박)",
  "tab2.recruits.allow_high_risk_tip": "체크 시 랜덤 풀에 night_raid / ply_drink / blackmail이 포함됩니다. 이러한 행동은 호감도를 대폭 깎고 되돌릴 수 없는 싫어함 상태(≤-40)를 유발하기 쉽습니다",
  "tab2.recruits.btn_reroll": "🎲 리롤",
  "tab2.recruits.btn_reroll_tip": "현재 이름을 유지하고 위에서 선택한 모드에 따라 수치와 소질을 다시 무작위 생성",
  "tab2.recruits.btn_reroll_name_tip": "현재 모든 수치와 소질을 유지하고 새 이름만 무작위 변경 (중복 없이 셔플)",
  "tab2.recruits.tag_customized": "✏️ 사용자 지정",
  "tab2.recruits.dup_badge": "⚠️ 이름 중복",
  "tab2.recruits.dup_tip": "이름 중복: {who}",
  "tab2.recruits.dup_pc": "주인공과 이름 중복",
  "tab2.recruits.dup_man": "동거인 「{name}」과(와) 이름 중복",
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

  // blueprint_manager.js（角色純淨範本與整包備份）
  "bp.starter.tech_master": "🔧 고기교 저체력 (기술파)",
  "bp.starter.stamina_tank": "💪 매력 0 고체력 (슬로우 스타터·지구력형)",
  "bp.starter.stealth_pro": "🕶️ 고은신 잠입 (엿보기/야습 특화)",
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
  "bp.btn_export_all_tip": "모든 남캐 프리셋, 히로인 프리셋 및 중개소 조합 기록을 JSON 백업 파일로 내보냅니다",
  "bp.btn_import_all": "📥 백업 가져오기",
  "bp.btn_import_all_tip": "JSON 백업 파일에서 프리셋 및 조합 기록을 가져와 병합합니다 (동일 이름 항목은 덮어씀)",
  "bp.import_invalid": "파일 형식이 올바르지 않습니다! 이 도구에서 내보낸 프리셋 백업 JSON을 선택해 주세요.",
  "bp.import_ok": "가져오기 완료! 남캐 프리셋 {man}개, 히로인 프리셋 {hero}개, 중개소 조합 {roster}개를 가져왔습니다.",
  "bp.btn_open_modal": "📋 프리셋",
  "bp.hero_modal_title": "📋 【{name}】 히로인 프리셋 관리",
  "bp.hero_modal_hint": "💡 【{name}】의 현재 성격과 선천 소질을 전용 또는 공용 프리셋으로 저장하거나, 저장/기본/세이브 프리셋을 적용할 수 있습니다 (적용 시 후천 소질은 유지됨).",
  "bp.man_modal_title": "📋 【{name}】 남캐 프리셋 관리",
  "bp.man_modal_hint": "💡 【{name}】의 현재 기본 설정, 4대 능력치 및 소질을 남캐 프리셋으로 저장하거나, 저장/세이브 프리셋을 적용할 수 있습니다.",
  "bp.recruit_modal_title": "📋 후보자 【{name}】 남캐 프리셋 관리",
  "bp.recruit_modal_hint": "💡 이 후보자를 단일 남캐 프리셋으로 저장하거나, 저장/세이브 남캐 프리셋을 적용할 수 있습니다 (후보자는 독립 4대 능력치 필드가 없으므로 적용 시 자동 변환됨).",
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
  "bp.preview.th_item": "항목",
  "bp.preview.th_cur": "현재 설정",
  "bp.preview.th_bp": "프리셋 설정",
  "bp.preview.talents": "소질 변경",
  "bp.preview.no_talents": "(없음)",
  "bp.preview.empty": "미리볼 프리셋이 없습니다",

  // tab_4_map.js — 視覺地圖與住房調度
  "tab4.map.no_chars_zone": "이 구역에 아무도 없음",
  "tab4.map.btn_to_world": "🗺️ 환상향 전체 지도로 전환",
  "tab4.map.page_title": "🗺️ 환상향 전체 지도 및 주거 시각화 배치",
  "tab4.map.cols_btn": "{n}열",
  "tab4.map.btn_residents": "🏠 입주자 입주 / 퇴실 관리",
  "tab4.map.modal_residents_title": "🏠 저택 및 나가야 입주자 입주 / 퇴실 관리",
  "tab4.map.legend_html": "💡 <strong>실시간 상태 범례</strong>: <code>💕</code>관계 중 ｜ <code>❤️</code>데이트 중 ｜ <code>💤</code>숙면/진정 ｜ <code>🛁</code>목욕 ｜ <code>💓</code>자위 ｜ <code>👙</code>알몸 ｜ <code>🍺1~3</code>취기 단계 ｜ <code>🔮</code>현장 보주 ｜ <code>📷</code>몰래카메라 (상단 전체 지도 구역을 클릭하면 해당 구역 카드로 빠르게 스크롤됩니다).",
  "tab4.map.modal_map_title": "🗺️ 환상향 전체 지도 & 저택·나가야 평면도 (실시간 위치 및 영구 침실 배치)",
  "tab4.map.modal_hint_zone": "💡 현재 단일 구역 상세 평면도를 보고 있으며, 우측 하단을 클릭해 환상향 전체 지도로 전환하여 다른 구역을 선택할 수 있습니다.",
  "tab4.map.modal_hint_world": "💡 전체 지도에서 구역을 클릭하면 해당 구역의 상세 평면도로 전환됩니다.",
  "tab4.map.sleep_btn_tip": "이 빈방의 영구 입주자를 설정하거나 퇴실 처리합니다",
  "tab4.map.modal_room_title": "🏠 【{title}】 입주자 및 침실 설정",
  "tab4.map.residents_bar": "입주자: {names}",
  "tab4.map.move_placeholder": "🚶 이동...",
  "tab4.map.grp_pc": "👤 주인공",
  "tab4.map.grp_hero": "🎀 히로인",
  "tab4.map.grp_man": "🧑 동거 남캐",
  "tab4.map.room_modal_hint": "여기에서 【{title} ({id})】의 영구 입주자를 설정하거나, 이미 입주한 캐릭터를 「퇴실 이사」 처리할 수 있습니다.",
  "tab4.map.hero_res_since": "<strong>{name}</strong> (Day {day}부터 입주)",
  "tab4.map.btn_checkout": "🚪 퇴실 이사",
  "tab4.map.man_res_lbl": "<strong>{name}</strong> (동거 남캐)",
  "tab4.map.btn_unset_room": "🚪 침실 해제",
  "tab4.map.lodge_suffix": "{name}(동거)",
  "tab4.map.hero_lodge_lbl": "<strong>{name}</strong> (【{man}】과(와) 동거 중)",
  "tab4.map.btn_unlodge": "💔 동거 해제",
  "tab4.map.mgr_lodge_room": "💕 【{man}】의 빈방에서 동거 중 ({room})",
  "tab4.map.mgr_lodge_noroom": "💕 동거 대상: 【{man}】 (지정 빈방 없음)",
  "tab4.map.room_empty": "현재 이 빈방을 영구 침실로 설정한 캐릭터가 없습니다.",
  "tab4.map.btn_assign": "➕ 이 방에 입주 배정",
  "tab4.map.th_char": "캐릭터",
  "tab4.map.th_own_room": "현재 영구 거처",
  "tab4.map.th_checkout": "빠른 퇴실",

  // tab_3_history.js — 通用
  "tab3.need_save": "먼저 메인 세이브 파일(save_*.json)을 불러오세요.",
  "tab3.btn_expand": "▸ 펼치기",
  "tab3.btn_collapse": "▾ 접기",
  "tab3.btn_delete": "🗑️ 삭제",
  "tab3.day_slot": "Day {day} (시간대 {slot})",

  // tab_3_history.js — 親密明細與懷孕證據鏈
  "tab3.sex.pick_hero": "🎀 관계 상세 내역을 확인/수정할 히로인 선택",
  "tab3.sex.ev_title": "🧪 [실험적] 【{name}】 임신 인지 (believes) 및 위험기 증거 체인 보정",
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

  // tab_3_history.js — 把柄與流言庫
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

  // tab_3_history.js — 用藥與薰香歷史
  "tab3.drug.title": "💊 약물 및 향 사용 기록 (pc.drug_log — 총 {n}건)",
  "tab3.drug.btn_clear": "🗑️ 전체 투약 기록 초기화",
  "tab3.drug.confirm_clear": "총 {n}건의 약물 및 향 사용 기록을 모두 초기화하시겠습니까?",
  "tab3.drug.empty": "현재 약물 또는 향 사용 기록이 없습니다.",
  "tab3.drug.unknown": "알 수 없는 약물",
  "tab3.drug.via_incense": "향",
  "tab3.drug.via_direct": "직접 투약",
  "tab3.drug.row_html": "<span class=\"badge-day\">{daySlot}</span> 대상: <strong>{actor}</strong> ｜ 약물: <code>{drug}</code> ｜ 경로: {via}",

  // tab_3_history.js — 關係演變年表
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

  // tab_3_history.js — 已觸發台詞圖鑑
  "tab3.dlg.title": "📖 발동된 대화 및 이벤트 텍스트 도감 (총 {n}문장 수록)",
  "tab3.dlg.btn_add_rule": "➕ 키워드 논리 조건 추가",
  "tab3.dlg.btn_clear": "🗑️ 대사 도감 초기화",
  "tab3.dlg.clear_tip": "flags.text_days를 초기화하여 세이브 용량을 줄이거나 기독 대사를 리셋할 수 있습니다",
  "tab3.dlg.confirm_clear": "발동된 {n}개의 대사 기록(flags.text_days)을 모두 초기화하시겠습니까?",
  "tab3.dlg.logic_and": "AND (필수 포함)",
  "tab3.dlg.logic_or": "OR (하나 이상 일치)",
  "tab3.dlg.logic_not": "NOT (포함 제외)",
  "tab3.dlg.kw_placeholder": "키워드 #{idx} 입력 (예: キス, 危ない日, {man})...",

  // tab_5_collection.js — 記憶寶珠庫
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
  "tab5.orb.btn_edit": "✏️ 파라미터 및 대사 편집",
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

  // tab_5_collection.js — 照片與偷拍相簿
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
  "tab5.photo.title": "📷 사진 및 몰래카메라 앨범 (pc.photos — 총 {n}장)",
  "tab5.photo.btn_clear": "🗑️ 모든 사진 비우기",
  "tab5.photo.confirm_clear": "사진 {n}장을 모두 비울까요?",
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
  "tab5.photo.spy_title": "📹 기타 몰래촬영 임시 기록 (pc.spy_shots — 총 {n}장)",
  "tab5.photo.btn_clear_spy": "🗑️ 임시 기록 비우기",
  "tab5.photo.confirm_clear_spy": "임시 몰래촬영 기록 {n}개를 모두 비울까요?",
  "tab5.photo.spy_empty": "임시 몰래촬영 기록이 없습니다.",

  // map_data.js — 7 大區域
  "map.zone.forest": "🌲 마법의 숲", // [ORIG]
  "map.zone.mountain": "⛰️ 요괴의 산", // [ORIG]
  "map.zone.house": "🏯 저택", // [ORIG]
  "map.zone.scarlet": "🏰 홍마관", // [ORIG]
  "map.zone.nagaya": "🏘️ 연립 주택", // [ORIG]
  "map.zone.shrine": "⛩️ 하쿠레이 신사", // [ORIG]
  "map.zone.village": "🏮 인간 마을", // [ORIG]

  // map_data.js — 房間名稱
  "map.room.forest_path": "숲속 오솔길", // [ORIG]
  "map.room.forest_mushroom": "버섯 군생지", // [ORIG]
  "map.room.forest_marisa": "키리사메 마법점", // [ORIG]
  "map.room.forest_alice": "앨리스의 집", // [ORIG]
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
  "map.room.village_school": "서당", // [ORIG]
  "map.room.village_market": "니 토리의 상점", // [ORIG]
  "map.room.village_backshop": "뒷골목 가게", // [ORIG]
  "map.room.village_street": "큰길", // [ORIG]
  "map.room.village_agency": "중개소", // [ORIG]
  "map.room.village_bamboo": "대나무 숲", // [ORIG]
  "map.room.village_inn": "밀회 여관", // [ORIG]

  // map_data.js — 房間特殊備註
  "map.note.room_4": "게임 v0.13의 평면도에서는 5번 방으로 표시될 수 있습니다 (세이브 파일 내부에서는 room_4).",
  "map.note.room_5": "게임 v0.13의 평면도에서는 4번 방으로 표시될 수 있습니다 (세이브 파일 내부에서는 room_5).",

  // PILL_OPTIONS — 男角模板與能力
  "const.pill.pattern.naive": "순박한 남자", // [ORIG]
  "const.pill.pattern.naive.desc": "순박하고 성실하며, 초반에는 주도성이 낮음",
  "const.pill.pattern.chara": "날라리 남자", // [ORIG]
  "const.pill.pattern.chara.desc": "날라리 남자처럼 가볍고 외향적이며, 처음 보는 사람에게 말을 걸고 대화하는 데 능숙함",
  "const.pill.pattern.pushy": "막무가내 남자", // [ORIG]
  "const.pill.pattern.pushy.desc": "고압적인 태도로 쉽게 강압적으로 밀어붙임",
  "const.pill.pattern.femboy": "여자 같은 남자", // [ORIG]
  "const.pill.pattern.femboy.desc": "여성스러운 남성 체형으로 중성적인 외모",
  "const.pill.pattern.futanari": "후타나리", // [ORIG]
  "const.pill.pattern.futanari.desc": "후타나리 체질 (여성에 대한 친화도는 다름)",
  "const.pill.power.weak": "약", // [ORIG]
  "const.pill.power.weak.desc": "설득이나 강압에 서툴고, 완력도 주인공보다 약함",
  "const.pill.power.mid": "보통", // [ORIG]
  "const.pill.power.mid.desc": "설득력과 완력이 주인공과 비슷함",
  "const.pill.power.strong": "강", // [ORIG]
  "const.pill.power.strong.desc": "설득에 능숙하며, 주인공의 연인에게 일찍부터 접근하고 완력도 주인공보다 강함",
  "const.pill.power.strongest": "최강", // [ORIG]
  "const.pill.power.strongest.desc": "주인공이 눈앞에 있어도 대놓고 말을 걸며, 첫날부터 주인공의 연인을 노림",
  "const.pill.size.tiny": "아주 작게", // [ORIG]
  "const.pill.size.tiny.desc": "아주 작은 크기: 삽입하기 쉽고 통증을 유발하기 어려움",
  "const.pill.size.small": "작은 편", // [ORIG]
  "const.pill.size.small.desc": "작은 편인 크기: 부담이 적음",
  "const.pill.size.large": "큼", // [ORIG]
  "const.pill.size.large.desc": "큰 크기: 쾌감과 부담이 모두 높음",
  "const.pill.size.huge": "특대", // [ORIG]
  "const.pill.size.huge.desc": "특대 크기: 압박감이 매우 큼. 처음에는 통증을 느끼기 쉽지만 익숙해진 후에는 쾌감이 매우 높음",
  "const.pill.cum_speed.early": "조루",
  "const.pill.cum_speed.early.desc": "행위가 금방 끝남",
  "const.pill.cum_speed.normal": "보통", // [ORIG]
  "const.pill.cum_speed.normal.desc": "표준적인 지속력",
  "const.pill.cum_speed.late": "지루",
  "const.pill.cum_speed.late.desc": "오랫동안 지속할 수 있어 상대가 여러 번 절정에 이르기 쉬움",
  "const.pill.favorite.reimu": "레이무", // [ORIG]
  "const.pill.favorite.reimu.desc": "하쿠레이 레이무를 우선적으로 공략함",
  "const.pill.favorite.marisa": "마리사", // [ORIG]
  "const.pill.favorite.marisa.desc": "키리사메 마리사를 우선적으로 공략함",
  "const.pill.favorite.sanae": "사나에", // [ORIG]
  "const.pill.favorite.sanae.desc": "코치야 사나에를 우선적으로 공략함",
  "const.pill.favorite.sakuya": "사쿠야", // [ORIG]
  "const.pill.favorite.sakuya.desc": "이자요이 사쿠야를 우선적으로 공략함",
  "const.pill.favorite.alice": "앨리스", // [ORIG]
  "const.pill.favorite.alice.desc": "앨리스를 우선적으로 공략함",
  "const.pill.favorite.nitori": "니토리", // [ORIG]
  "const.pill.favorite.nitori.desc": "카와시로 니토리를 우선적으로 공략함",
  "const.pill.fertility.off": "끄기", // [ORIG]
  "const.pill.fertility.off.desc": "임신하지 않음",
  "const.pill.fertility.low": "되기 어려움", // [ORIG]
  "const.pill.fertility.low.desc": "임신 확률이 낮음",
  "const.pill.fertility.normal": "보통", // [ORIG]
  "const.pill.fertility.normal.desc": "표준적인 임신 확률",
  "const.pill.fertility.high": "되기 쉬움", // [ORIG]
  "const.pill.fertility.high.desc": "임신 확률이 높음",
  "const.pill.fertility.certain": "확실", // [ORIG]
  "const.pill.fertility.certain.desc": "가임기에 콘돔 없이 질내사정하면 확실히 임신함",
  "const.pill.eagerness.shy": "줄이기", // [ORIG]
  "const.pill.eagerness.shy.desc": "먼저 약속을 제안하는 일이 드물고, 천천히 관계를 발전시킴",
  "const.pill.eagerness.normal": "보통", // [ORIG]
  "const.pill.eagerness.normal.desc": "적당히 만나며 비교적 일찍 약속을 제안함",
  "const.pill.eagerness.eager": "적극적", // [TEMP]
  "const.pill.eagerness.eager.desc": "자주 먼저 만나고 곧바로 약속을 제안함",
  "const.pill.pushiness.yields": "물러남", // [TEMP]
  "const.pill.pushiness.yields.desc": "거절당하면 물러남. 요청받으면 반드시 콘돔을 착용함",
  "const.pill.pushiness.persists": "끈질김", // [TEMP]
  "const.pill.pushiness.persists.desc": "체력이 충분하면 강제로 덮칠 수도 있으며, 몰래 콘돔을 벗기기도 함",
  "const.pill.pushiness.forceful": "억지로 밀어붙임", // [TEMP]
  "const.pill.pushiness.forceful.desc": "거절당하면 곧바로 덮치며, 며칠씩 집요하게 달라붙고 콘돔도 전혀 사용하지 않음",
  "const.pill.roughness.gentle": "다정함", // [TEMP]
  "const.pill.roughness.normal": "보통", // [ORIG]
  "const.pill.roughness.rough": "격렬함", // [TEMP]
  "const.pill.levity.stiff": "보수적 (30%)", // [TEMP]
  "const.pill.levity.stiff.desc": "부추김이나 3P를 잘 받아들이지 않으며, 연인을 빌려주는 경우에도 구강성교까지만 허용함",
  "const.pill.levity.normal": "보통 (50%)", // [TEMP]
  "const.pill.levity.normal.desc": "가끔 부추김이나 3P를 받아들이며, 연인을 빌려줄 때는 반드시 콘돔을 착용해야 함",
  "const.pill.levity.light": "개방적 (80%)", // [TEMP]
  "const.pill.levity.light.desc": "부추김이나 3P를 매우 쉽게 받아들이며, 연인을 빌려줄 때도 아무런 제한을 두지 않음",

  // PILL_OPTIONS — 女角九大個性維度
  "const.pill.h_sociability.aloof": "별로…", // [ORIG]
  "const.pill.h_sociability.aloof.desc": "먼저 다른 사람과 어울리는 일이 드묾",
  "const.pill.h_sociability.reserved": "줄이기", // [ORIG]
  "const.pill.h_sociability.reserved.desc": "내성적이고 신중한 성격",
  "const.pill.h_sociability.sociable": "사교적", // [ORIG]
  "const.pill.h_sociability.sociable.desc": "다른 사람들과 대화하고 교류하는 것을 좋아함",
  "const.pill.h_sociability.outgoing": "인싸 ", // [ORIG]
  "const.pill.h_sociability.outgoing.desc": "사교성이 매우 뛰어나며, 사람들과 금방 친해짐",
  "const.pill.h_chastity.lover_only": "연인만", // [ORIG]
  "const.pill.h_chastity.lover_only.desc": "정식으로 사귀는 연인과만 친밀한 관계를 맺으려 함",
  "const.pill.h_chastity.cautious": "신중", // [ORIG]
  "const.pill.h_chastity.cautious.desc": "친밀한 관계에 신중한 태도를 보임",
  "const.pill.h_chastity.moody": "기분에 따라",
  "const.pill.h_chastity.moody.desc": "그때의 기분과 분위기에 따라 받아들일지 결정함",
  "const.pill.h_chastity.easy": "누구하고든 잔다", // [ORIG]
  "const.pill.h_chastity.easy.desc": "정조 관념이 개방적이며, 누구의 제안이든 쉽게 받아들임",
  "const.pill.h_fickleness.devoted": "일편단심", // [ORIG]
  "const.pill.h_fickleness.devoted.desc": "한결같이 한 사람만 사랑하며, 연인이 있어도 다른 사람의 고백을 절대 받아들이지 않음",
  "const.pill.h_fickleness.careful": "신중", // [ORIG]
  "const.pill.h_fickleness.careful.desc": "연애 상대를 신중하게 선택함",
  "const.pill.h_fickleness.fickle": "변덕", // [ORIG]
  "const.pill.h_fickleness.fickle.desc": "다른 사람에게 쉽게 끌려 마음이 흔들림 (감정이 멀어지거나 변심함)",
  "const.pill.h_jealousy.easygoing": "너그러움", // [ORIG]
  "const.pill.h_jealousy.easygoing.desc": "마음이 넓어 질투를 잘 하지 않음",
  "const.pill.h_jealousy.jealous": "질투가 심함", // [ORIG]
  "const.pill.h_jealousy.jealous.desc": "질투심이 강하며, 바람을 피운 사실을 알게 되면 기분이 크게 떨어짐",
  "const.pill.h_jealousy.possessive": "속박", // [ORIG]
  "const.pill.h_jealousy.possessive.desc": "소유욕이 매우 강함",
  "const.pill.h_initiative.passive": "수동적", // [ORIG]
  "const.pill.h_initiative.passive.desc": "상대가 먼저 약속을 제안하기를 기다림",
  "const.pill.h_initiative.modest": "줄이기", // [ORIG]
  "const.pill.h_initiative.modest.desc": "가끔 먼저 다가감",
  "const.pill.h_initiative.active": "적극적", // [ORIG]
  "const.pill.h_initiative.active.desc": "주인공이나 동거인을 먼저 찾아가 약속을 제안하거나 밤에 기습함",
  "const.pill.h_sensitivity.slightly_dull": "약간 둔함", // [ORIG]
  "const.pill.h_sensitivity.slightly_dull.desc": "쾌감이 천천히 쌓임",
  "const.pill.h_sensitivity.sensitive": "예민", // [ORIG]
  "const.pill.h_sensitivity.sensitive.desc": "몸이 민감하여 쾌감이 쉽게 쌓이고 절정에 이르기 쉬움",
  "const.pill.h_loneliness.fine": "아무렇지 않음", // [ORIG]
  "const.pill.h_loneliness.fine.desc": "혼자 있어도 외로움이 쌓이지 않음",
  "const.pill.h_loneliness.sometimes": "가끔", // [ORIG]
  "const.pill.h_loneliness.sometimes.desc": "가끔 외로움을 느낌",
  "const.pill.h_loneliness.lonely": "외로움을 탐", // [ORIG]
  "const.pill.h_loneliness.lonely.desc": "외로움을 쉽게 느끼며 누군가 곁에 있어 주기를 바람",
  "const.pill.h_loneliness.needy": "관심받고 싶어 함", // [ORIG]
  "const.pill.h_loneliness.needy.desc": "외로움을 매우 타며, 자신을 외면하면 다른 사람에게 위로를 구함",
  "const.pill.h_libido.low": "줄이기", // [ORIG]
  "const.pill.h_libido.low.desc": "성욕이 천천히 증가함",
  "const.pill.h_libido.modest": "줄이기", // [ORIG]
  "const.pill.h_libido.modest.desc": "표준적인 성욕 증가 속도",
  "const.pill.h_libido.high": "절륜", // [ORIG]
  "const.pill.h_libido.high.desc": "성욕이 매우 강해 금방 참기 어려운 상태가 됨",
  "const.pill.h_shyness.shy": "부끄럼쟁이", // [ORIG]
  "const.pill.h_shyness.shy.desc": "쉽게 부끄러워하며 다른 사람에게 보이는 것을 꺼림",
  "const.pill.h_shyness.normal": "보통", // [ORIG]
  "const.pill.h_shyness.normal.desc": "평범한 수치심을 지님",
  "const.pill.h_shyness.bold": "대담", // [ORIG]
  "const.pill.h_shyness.bold.desc": "대담하며, 심지어 다른 사람에게 엿보이거나 몸을 드러내는 것을 좋아함",

  // VERIFIED_OPTIONS — 下拉選單選項
  "const.opt.slot.early": "이른 아침", // [ORIG]
  "const.opt.slot.morning": "아침", // [ORIG]
  "const.opt.slot.noon": "낮", // [ORIG]
  "const.opt.slot.evening": "저녁", // [ORIG]
  "const.opt.slot.night": "밤", // [ORIG]
  "const.opt.slot.late": "심야", // [ORIG]
  "const.opt.judge.difficulty": "난이도별 판정", // [TEMP]
  "const.opt.judge.auto_success": "강제 성공", // [TEMP]
  "const.opt.judge.auto_fail": "강제 실패", // [TEMP]
  "const.opt.difficulty.easy": "쉬움", // [TEMP]
  "const.opt.difficulty.normal": "보통", // [ORIG]
  "const.opt.difficulty.hard": "어려움", // [TEMP]
  "const.opt.lend_level.all": "전부 허용", // [TEMP]
  "const.opt.lend_level.condom": "콘돔 필수", // [TEMP]
  "const.opt.lend_level.mouth": "구강만 허용", // [TEMP]
  "const.opt.lend_level.none": "허용 안 함", // [TEMP]
  "const.opt.relation.stranger": "아는 사이", // [ORIG]
  "const.opt.relation.friend": "친구", // [ORIG]
  "const.opt.relation.crush": "짝사랑", // [ORIG]
  "const.opt.relation.lover": "연인", // [ORIG]
  "const.opt.relation.wavering": "변심", // [ORIG]
  "const.opt.relation.quarrel": "싸우는 중", // [ORIG]
  "const.opt.relation.ex": "전 연인", // [ORIG]
  "const.opt.relation.hate": "껄끄러워함 / 짝사랑", // [ORIG]
  "const.opt.relation.coerced": "협박 중", // [ORIG]
  "const.opt.relation.submit": "복종", // [ORIG]
  "const.opt.target_heroine.empty": "대상 없음 (비어 있음)", // [TEMP]
  "const.opt.target_heroine.reimu": "레이무", // [ORIG]
  "const.opt.target_heroine.marisa": "마리사", // [ORIG]
  "const.opt.target_heroine.sanae": "사나에", // [ORIG]
  "const.opt.target_heroine.sakuya": "사쿠야", // [ORIG]
  "const.opt.target_heroine.alice": "앨리스", // [ORIG]
  "const.opt.target_heroine.nitori": "니토리", // [ORIG]
  "const.opt.permanent_room.empty": "전용 거처 없음 (외부의 집에서 거주)",
  "const.opt.permanent_room.room_1": "저택：빈방 1", // [ORIG]
  "const.opt.permanent_room.room_2": "저택：빈방 2", // [ORIG]
  "const.opt.permanent_room.room_3": "저택：빈방 3", // [ORIG]
  "const.opt.permanent_room.room_4": "저택：빈방 4", // [ORIG]
  "const.opt.permanent_room.room_5": "저택：빈방 5", // [ORIG]
  "const.opt.permanent_room.room_pc": "저택：내방", // [ORIG]
  "const.opt.permanent_room.nagaya_room_1": "연립주택：1호실", // [ORIG]
  "const.opt.permanent_room.nagaya_room_2": "연립주택：2호실", // [ORIG]
  "const.opt.permanent_room.nagaya_room_3": "연립주택：3호실", // [ORIG]
  "const.opt.permanent_room.nagaya_room_4": "연립주택：4호실", // [ORIG]
  "const.opt.permanent_room.nagaya_room_5": "연립주택：5호실", // [ORIG]

  // REL_LABELS
  "const.rel.stranger": "아는 사이", // [ORIG]
  "const.rel.friend": "친구", // [ORIG]
  "const.rel.crush": "짝사랑", // [ORIG]
  "const.rel.lover": "연인", // [ORIG]
  "const.rel.wavering": "변심", // [ORIG]
  "const.rel.quarrel": "싸우는 중", // [ORIG]
  "const.rel.ex": "전 연인", // [ORIG]
  "const.rel.hate": "껄끄러워함 / 짝사랑", // [ORIG]
  "const.rel.coerced": "협박 중", // [ORIG]
  "const.rel.submit": "복종", // [ORIG]

  // VERIFIED_MEN_TALENTS
  "const.talent.men.night_raid": "야습", // [TEMP]
  "const.talent.men.night_raid.desc": "심야에 혼자 잠든 여성 캐릭터의 방에 잠입함",
  "const.talent.men.ply_drink": "술 권해 만취", // [TEMP]
  "const.talent.men.ply_drink.desc": "밤에 거실에서 술을 권해 대상을 취하게 한 뒤 자기 방으로 데려감",
  "const.talent.men.blackmail": "협박", // [TEMP]
  "const.talent.men.blackmail.desc": "목격하거나 전해 들은 약점을 이용해 여성 캐릭터를 협박함",
  "const.talent.men.womanizer": "바람둥이", // [ORIG]
  "const.talent.men.womanizer.desc": "목표를 공략한 뒤 다른 미공략 여성 캐릭터로 대상을 바꿈",
  "const.talent.men.buys_sex": "돈으로 사기", // [ORIG]
  "const.talent.men.buys_sex.desc": "거절당할 것 같으면 돈을 꺼내 유혹함",
  "const.talent.men.ntr_hobby": "네토리 취향", // [ORIG]
  "const.talent.men.ntr_hobby.desc": "주인공에게 연인을 빌려 달라고 먼저 부탁함",
  "const.talent.men.lend_demand": "네토라세 취향", // [ORIG]
  "const.talent.men.lend_demand.desc": "자신의 연인이 주인공과 관계를 맺는 것을 좋아하며, 나중에 그때의 소감까지 듣고 싶어 함",
  "const.talent.men.leads": "주도하고 싶어 함", // [ORIG]
  "const.talent.men.leads.desc": "자신이 행위를 주도하면 양쪽의 쾌감이 더 높아짐",
  "const.talent.men.wants_led": "주도당하고 싶어 함", // [ORIG]
  "const.talent.men.wants_led.desc": "여성이 주도하고 지배할 때 쾌감이 더 높아짐",
  "const.talent.men.backs_off": "물러남", // [ORIG]
  "const.talent.men.backs_off.desc": "대상에게 이미 연인이 있다는 사실을 알면 먼저 물러남",
  "const.talent.men.elope": "사랑의 도피", // [ORIG]
  "const.talent.men.elope.desc": "연인이 된 여성 캐릭터와 함께 저택을 떠나 도망침",
  "const.talent.men.grow_charm": "사람 홀리기", // [ORIG]
  "const.talent.men.grow_charm.desc": "매력 성장 속도가 크게 증가함",
  "const.talent.men.grow_stealth": "발소리 죽이 기", // [ORIG]
  "const.talent.men.grow_stealth.desc": "은신 성장 속도가 크게 증가함",
  "const.talent.men.grow_vitality": "기운 넘침", // [ORIG]
  "const.talent.men.grow_vitality.desc": "훈련할 때 체력 최대치가 더 쉽게 증가함",
  "const.talent.men.grow_skill": "손재주", // [ORIG]
  "const.talent.men.grow_skill.desc": "성기술 성장 속도가 크게 증가함",
  "const.talent.men.potent": "정력이 강함", // [ORIG]
  "const.talent.men.potent.desc": "사정량이 많아 여성 캐릭터를 매우 쉽게 임신시킴",

  // INNATE_HEROINE_TALENTS
  "const.talent.hero.money_weak": "돈에 약함", // [ORIG]
  "const.talent.hero.money_weak.desc": "돈 앞에서는 거절하기 어려워 금전적인 제안을 쉽게 받아들임",
  "const.talent.hero.drinker": "술 좋아함", // [ORIG]
  "const.talent.hero.drinker.desc": "밤에는 거실에서 술을 마시는 경우가 많음",
  "const.talent.hero.strong_drinker": "술에 강함", // [ORIG]
  "const.talent.hero.strong_drinker.desc": "술이 매우 세서 쉽게 취하지 않음",
  "const.talent.hero.flirty": "변덕", // [ORIG]
  "const.talent.hero.flirty.desc": "날라리 남자의 가벼운 제안을 쉽게 받아들임",
  "const.talent.hero.night_owl": "올빼미", // [ORIG]
  "const.talent.hero.night_owl.desc": "심야에 밖을 돌아다니는 일이 잦음",
  "const.talent.hero.danger_heat": "위험일에 달아오름", // [ORIG]
  "const.talent.hero.danger_heat.desc": "가임기에 특히 쉽게 흥분하고 성욕이 쌓임",
  "const.talent.hero.guiltless": "죄책감이 옅음", // [ORIG]
  "const.talent.hero.guiltless.desc": "바람을 피우거나 양다리를 걸쳐도 죄책감을 덜 느낌",
  "const.talent.hero.temperamental": "변덕쟁이", // [ORIG]
  "const.talent.hero.temperamental.desc": "감정 기복이 큼",
  "const.talent.hero.dependent": "의존", // [ORIG]
  "const.talent.hero.dependent.desc": "의존성이 강해 다른 사람에게 쉽게 들러붙음",
  "const.talent.hero.crybaby": "울보", // [ORIG]
  "const.talent.hero.crybaby.desc": "쉽게 눈물을 흘림",
  "const.talent.hero.shy_stranger": "낯가림", // [ORIG]
  "const.talent.hero.shy_stranger.desc": "초반에는 낯선 사람을 경계하는 편임",
  "const.talent.hero.cool": "침착", // [ORIG]
  "const.talent.hero.cool.desc": "침착하고 차분한 태도를 보임",
  "const.talent.hero.serious": "성실", // [ORIG]
  "const.talent.hero.serious.desc": "성실하고 빈틈없는 성격. 낮에는 근무지를 벗어나지 않고 자리를 지키며, 낮 시간대의 약속도 거절함",

  // ACQUIRED_HEROINE_TALENTS
  "const.talent.acq.sensitive_mouth": "입이 예민", // [ORIG]
  "const.talent.acq.sensitive_mouth.desc": "키스와 구강성교 시 쾌감이 크게 증가함",
  "const.talent.acq.sensitive_breast": "가슴이 예민", // [ORIG]
  "const.talent.acq.sensitive_breast.desc": "가슴을 애무받을 때 쾌감이 크게 증가함",
  "const.talent.acq.sensitive_pussy": "음부가 예민", // [ORIG]
  "const.talent.acq.sensitive_pussy.desc": "손가락, 애무, 삽입 시 쾌감이 크게 증가함",
  "const.talent.acq.lewd": "음란", // [ORIG]
  "const.talent.acq.lewd.desc": "성욕이 한 단계 강하고, 정조 관념이 한 단계 느슨하다.\n연인이 아닌 상대에게도 스스로 권하기 쉽고, 억지로 덮쳐져도 그대로 받아들인다.\n하숙인과 잔 다음 날, 스스로 이야기하러 올 때가 있다", // [ORIG]
  "const.talent.acq.creampie_lover": "질내사정 좋아함", // [ORIG]
  "const.talent.acq.creampie_lover.desc": "질내사정의 맛을 알아 버렸다.\n대사가 바뀐다", // [ORIG]
  "const.talent.acq.cheater": "바람기", // [TEMP]
  "const.talent.acq.cheater.desc": "연인이 있어도 다른 사람의 제안을 쉽게 받아들임",
  "const.talent.acq.motherly": "모성", // [TEMP]
  "const.talent.acq.motherly.desc": "출산 후 모성이 각성하며 전용 대사가 바뀜",
  "const.talent.acq.tells_all": "수다쟁이", // [TEMP]
  "const.talent.acq.tells_all.desc": "행위 다음 날 먼저 다른 사람을 찾아가 전날 밤의 일을 털어놓음",
  "const.talent.acq.exhibitionist": "노출벽", // [TEMP]
  "const.talent.acq.exhibitionist.desc": "노출하거나 야외에서 행위하는 것을 좋아함",
  "const.talent.acq.milk": "모유", // [TEMP]
  "const.talent.acq.milk.desc": "임신을 알아차린 날 획득하며, 출산 후 일정 시간이 지나면 자동으로 사라짐. 보유 기간에만 적용되는 대사 변화가 있음",
  "const.talent.acq.seducer": "유혹", // [TEMP]
  "const.talent.acq.seducer.desc": "몸으로 생활비를 지불한 횟수가 3회에 도달하면 획득함. 아침에는 돈이 있어도 몸으로 지불하겠다고 먼저 제안할 수 있음",
  "const.talent.acq.sells_body": "매춘", // [TEMP]
  "const.talent.acq.sells_body.desc": "금전을 대가로 성관계(paid_sex)를 여러 번 받아들이면 획득함 (원판 번역명 확인 필요)",

  // VERIFIED_UPGRADES
  "const.upgrade.peephole": "엿보기 구멍", // [ORIG]
  "const.upgrade.secret_passage": "비밀 통로", // [ORIG]
  "const.upgrade.big_bed": "큰 침대", // [ORIG]
  "const.upgrade.liquor_shelf": "거실 술 선반", // [ORIG]
  "const.upgrade.kitchen": "부엌과 식당 개조", // [ORIG]
  "const.upgrade.futon": "이불 새로 장만", // [ORIG]
  "const.upgrade.kotatsu": "거실의 고타스", // [ORIG]
  "const.upgrade.tatami": "다다미와 장지 교체", // [ORIG]
  "const.upgrade.garden": "마당과 현관 손질", // [ORIG]
  "const.upgrade.roof": "지붕과 덧문 수리", // [ORIG]
  "const.upgrade.lamp": "갓파의 등불", // [ORIG]
  "const.upgrade.pump": "우물 수동 펌프", // [ORIG]
  "const.upgrade.bath": "욕실 개조", // [ORIG]
  "const.upgrade.grand_bath": "노송나무 대욕장", // [ORIG]
  "const.upgrade.gold_statue": "황금 니토리 상", // [ORIG]
  "const.upgrade.koi_pond": "정원의 큰 연못과 잉어", // [ORIG]
  "const.upgrade.signboard": "저택 간판", // [ORIG]

  // VERIFIED_ITEMS
  "const.item.vigor": "회복약", // [ORIG]
  "const.item.sedative": "마비약", // [ORIG]
  "const.item.aphro": "미약", // [ORIG]
  "const.item.ovul": "배란 유도제", // [ORIG]
  "const.item.forget": "망각약", // [ORIG]
  "const.item.stamina": "정력제", // [ORIG]
  "const.item.sleep": "수면제", // [ORIG]
  "const.item.camera": "카메라", // [ORIG]
  "const.item.spy_camera": "몰래카메라", // [ORIG]
  "const.item.master_key": "만능 열쇠", // [ORIG]
  "const.item.letter_paper": "편지지", // [ORIG]
  "const.item.sake": "술", // [ORIG]
  "const.item.ring": "반지", // [ORIG]
  "const.item.holed_condom": "구멍 난 콘돔", // [ORIG]
  "const.item.aphro_incense": "미약 향", // [ORIG]
  "const.item.sleep_incense": "수면 향", // [ORIG]
  "const.item.yokan": "양갱", // [ORIG]
  "const.item.tea": "고급 녹차", // [ORIG]
  "const.item.mushroom": "진귀한 버섯", // [ORIG]
  "const.item.book": "고서", // [ORIG]
  "const.item.manju": "만주", // [ORIG]
  "const.item.ribbon": "비단 리본", // [ORIG]
  "const.item.black_tea": "수입 홍차", // [ORIG]
  "const.item.flowers": "꽃다발", // [ORIG]
  "const.item.fine_sake": "고급 술", // [ORIG]
  "const.item.aburaage": "유부", // [ORIG]
  "const.item.cloth": "인형용 천", // [ORIG]
  "const.item.peach": "복숭아", // [ORIG]
  "const.item.bamboo_shoot": "죽순", // [ORIG]
  "const.item.cucumber": "오이", // [ORIG]
  "const.item.gear": "기계 부품", // [ORIG]
  "const.item.fish_small": "작은 물고기", // [ORIG]
  "const.item.fish": "물고기", // [ORIG]
  "const.item.fish_big": "큰 물고기", // [ORIG]

  // HEROINE_NAMES / HEROINE_SHORT_NAMES
  "const.hero.full.reimu": "하쿠레이 레이무", // [ORIG]
  "const.hero.full.marisa": "키리사메 마리사", // [ORIG]
  "const.hero.full.sanae": "코치야 사나에", // [ORIG]
  "const.hero.full.sakuya": "이자요이 사쿠야", // [ORIG]
  "const.hero.full.alice": "앨리스 마가트로이드", // [ORIG]
  "const.hero.full.nitori": "카와시로 니토리", // [ORIG]
  "const.hero.short.reimu": "레이무", // [ORIG]
  "const.hero.short.marisa": "마리사", // [ORIG]
  "const.hero.short.sanae": "사나에", // [ORIG]
  "const.hero.short.sakuya": "사쿠야", // [ORIG]
  "const.hero.short.alice": "앨리스", // [ORIG]
  "const.hero.short.nitori": "니토리", // [ORIG]

  // FLAG_SPECS
  "const.flag.side.is_public": "공개", // [ORIG]
  "const.flag.side.is_public.tip": "is_public: 공개 연인 관계 (전원 인지)",
  "const.flag.side.was_lover": "전 연인", // [TEMP]
  "const.flag.side.was_lover.tip": "was_lover: 과거에 사귄 적 있음",
  "const.flag.side.disdain": "경멸", // [TEMP]
  "const.flag.side.disdain.tip": "disdain: 경멸/혐오 감정을 품은 플래그",
  "const.flag.side.foul": "약속 위반", // [TEMP]
  "const.flag.side.foul.tip": "foul: 약속 위반 (강제 질내사정이나 속임수 등)",
  "const.flag.side.cheat_open": "외도 발각", // [TEMP]
  "const.flag.side.cheat_open.tip": "cheat_open: 외도 행위가 양측 사이에서 이미 드러남",
  "const.flag.side.self_confessed": "자진 고백", // [TEMP]
  "const.flag.side.self_confessed.tip": "self_confessed: 여성이 연인에게 외도를 자진 고백함",
  "const.flag.side.last_dumped": "방금 차임", // [TEMP]
  "const.flag.side.last_dumped.tip": "last_dumped: 가장 최근의 이별에서 상대에게 차임",
  "const.flag.hself.asleep": "숙면 중", // [TEMP]
  "const.flag.hself.asleep.tip": "asleep: 현재 숙면 중 (야습 가능)",
  "const.flag.hself.solo": "자위 중", // [TEMP]
  "const.flag.hself.solo.tip": "solo: 현재 방에서 자위 중",
  "const.flag.hself.bathing_home": "목욕 중", // [TEMP]
  "const.flag.hself.bathing_home.tip": "bathing_home: 저택 욕실에서 목욕 중",
  "const.flag.hself.sleepless": "불면 중", // [TEMP]
  "const.flag.hself.sleepless.tip": "sleepless: 그날 밤 불면으로 잠들지 못함",
  "const.flag.hpreg.known": "임신 인지", // [TEMP]
  "const.flag.hpreg.known.tip": "known: 여성이 자신의 임신을 인지함 (7일 차에 임신 징후가 나타나면 자동 활성화)",
  "const.flag.hpreg.told": "친부에게 알림", // [TEMP]
  "const.flag.hpreg.told.tip": "told: 친부에게 임신 사실을 알렸는지 여부",
  "const.flag.hpreg.forced": "강요 임신", // [TEMP]
  "const.flag.hpreg.forced.tip": "forced: 강요 행위로 인해 임신함",
  "const.flag.hpreg.man_accepts_child": "남성 측 책임 인정", // [TEMP]
  "const.flag.hpreg.man_accepts_child.tip": "man_accepts_child: 남성이 아이에 대한 책임을 지기로 동의함",
  "const.flag.man.natural_ntr": "자연 NTR", // [TEMP]
  "const.flag.man.natural_ntr.tip": "natural_ntr: 주인공의 연인 사이에 적극적으로 개입함",
  "const.flag.man.gave_up": "포기함", // [TEMP]
  "const.flag.man.gave_up.tip": "gave_up: 경쟁에서 좌절한 뒤 포기하고 물러난 상태",
  "const.flag.man.sedated": "진정/혼수 중", // [TEMP]
  "const.flag.man.sedated.tip": "sedated: 진정제에 취해 혼수/침착 상태에 있음",
  "const.flag.man.trained": "오늘 훈련 완료", // [TEMP]
  "const.flag.man.trained.tip": "trained: 오늘 자기 단련을 진행했는지 여부",
  "const.flag.man.worked": "오늘 근무 완료", // [TEMP]
  "const.flag.man.worked.tip": "worked: 오늘 외출해 아르바이트를 했는지 여부",
  "const.flag.man.apology_tried": "사과 시도함", // [TEMP]
  "const.flag.man.apology_tried.tip": "apology_tried: 상대를 화나게 한 뒤 사과를 시도함",

  // SPECIAL_EVENT_LABELS & SOURCE_LABELS
  "const.event.date": "데이트", // [ORIG]
  "const.event.date_plan": "데이트 신청", // [TEMP]
  "const.event.sex": "성관계", // [TEMP]
  "const.event.paid": "돈 거래/원조교제", // [TEMP]
  "const.event.entered": "빈방 입장", // [TEMP]
  "const.event.lover": "연인이 됨", // [TEMP]
  "const.event.exhibit": "노출 행위", // [TEMP]
  "const.event.leverage": "약점/협박", // [TEMP]
  "const.event.report": "자진 고백/보고", // [TEMP]
  "const.event.trace": "사후 흔적/키스마크", // [TEMP]
  "const.event.broke_up": "이별 사건", // [TEMP]
  "const.event.sneak": "잠입/야습", // [TEMP]
  "const.event.pregnancy": "임신 소식", // [TEMP]
  "const.event.pregnant_look": "임신 티가 나 들킴", // [TEMP]
  "const.event.kissed": "키스 목격", // [TEMP]
  "const.event.solo": "자위 현장", // [TEMP]
  "const.event.seen": "목격됨", // [TEMP]
  "const.event.unknown": "불명 대상", // [TEMP]
  "const.event.cheat": "바람 현장", // [TEMP]
  "const.event.weird": "수상한 행동", // [TEMP]
  "const.source.seen": "직접 목격", // [TEMP]
  "const.source.told": "당사자에게 들음", // [TEMP]
  "const.source.heard": "소문/전해 들음", // [TEMP]
  "const.source.public": "공개되어 알려짐", // [TEMP]
  "const.source.suspect": "흔적 발견 후 의심", // [TEMP]

  // 主分頁右側說明按鈕
  "nav.help": "📖 사용 설명 / 정보",

  // modal_help.js — 首頁引導與說明彈窗
  "help.btn_copied": "✅ 경로가 복사되었습니다!",
  "help.copy_fallback": "다음 세이브 파일 경로를 직접 복사해 주세요:",
  "help.modal.title": "📖 세이브 편집기 사용 설명, 업데이트 내역 및 관련 링크",
  "help.tab.guide": "📖 기능 상세 안내",
  "help.tab.changelog": "📝 업데이트 로그",
  "help.welcome.start_title": "📂 빠른 시작 및 세이브 경로",
  "help.welcome.start_desc": "상단의 「<strong>세이브 불러오기</strong>」 버튼을 클릭하거나 <code>save_*.json</code>, <code>progress.json</code>, <code>orbs/*.json</code> 파일을 창 아무 곳에나 드래그하여 바로 편집할 수 있습니다.",
  "help.welcome.safety_hint": "🔒 <strong>개인정보 및 안전</strong>: 이 도구는 브라우저 로컬 환경에서만 실행되며 세이브 데이터를 업로드하지 않습니다. 수정 전 원본 세이브를 백업해 두시기 바랍니다.",
  "help.welcome.feat_title": "✨ 핵심 기능 안내",
  "help.welcome.feat_list_html": `
    <ul style="margin:0; padding-left:18px;">
      <li><strong>📊 상태 및 관계 총람</strong>: 읽기 전용 현황 대시보드로 동적 상태표, SVG 시각화 관계망, 남녀/동성 히트맵 및 전황 랭킹 추이(다중 세이브 추이 그래프 지원)를 제공합니다.</li>
      <li><strong>👤 캐릭터 동적 편집</strong>: 주인공, 히로인 및 현존 남캐 상세 편집(고급 파라미터, 아이템·인테리어, 데이트·정보 포함)과 우측 「<strong>🧪 상황 시나리오 [실험]</strong>」 원클릭 빠른 조정을 지원합니다.</li>
      <li><strong>🎛️ 캐릭터 설정 및 모집 설계</strong>: 남녀 캐릭터 성격·특성 총괄표, 캐릭터 순수 프리셋(Blueprint) 및 전체 백업, 중개소 8종 원형 랜덤 모집과 조합 기록을 관리합니다.</li>
      <li><strong>📜 경력 감사, 약점 및 기록</strong>: 관계 상세 스냅샷과 위험기 기록, 약점·소문 데이터베이스, 투약 이력, 변천 연표 및 대사 도감을 제공합니다.</li>
      <li><strong>🗺️ 지도 배치 및 시스템 규칙</strong>: 환상향 7개 구역 시각화 이동과 영구 침실/동거 배치, 위험일 기준점 고정 및 채무 정리를 지원합니다.</li>
      <li><strong>🔮 기억 보주 및 사진 보관함</strong>: 3단계 기억 보주 편집(대화명 일괄 치환 포함), 촬영 및 몰래카메라 사진 앨범을 관리합니다.</li>
    </ul>
  `,
  "help.welcome.btn_open_guide": "📖 전체 기능 상세 안내 및 업데이트 로그 보기",
  "help.link.demo": "⬇️ 본작 체험판 다운로드 (Ci-en)",
  "help.link.prev_work": "🛒 전작 《ルームシェア》 구매 (DLsite)",
  "help.guide.content_html": `
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">💡 자주 쓰는 작업 팁 및 단축키</h3>
      <ul style="margin:0; padding-left:18px;">
        <li><strong>내부 파라미터 확인</strong>: 항목 이름, 소질, 선물 또는 칭호에 마우스를 올리면 해당 세이브의 영문 파라미터와 효과 설명을 확인할 수 있습니다.</li>
        <li><strong>개별 및 전체 복원</strong>: 수정한 수치 우측에 <code>↺</code> 복원 버튼이 나타나며, 상단 툴바에서도 「전체 복원」을 제공합니다.</li>
        <li><strong>빠른 이동 및 포커스</strong>: 총람 히트맵과 전황 대시보드에서 캐릭터 이름을 클릭하면 바로 편집으로 이동합니다. SVG 관계망에서는 <strong>노드 클릭</strong>으로 연결선 포커스(<code>Esc</code>로 해제), <strong>더블클릭</strong>으로 바로 편집 이동이 가능합니다.</li>
        <li><strong>키보드 단축키</strong>: 숫자 키 <code>1</code>~<code>6</code>으로 6대 메인 탭 빠른 전환, <code>Q</code> / <code>E</code>로 하위 탭 순환 전환, <code>Esc</code>로 팝업 닫기.</li>
      </ul>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🏅 칭호 및 비결 (스킬 트리) & 🧪 상황 시나리오 [실험]</h3>
      <p style="margin:0;">주인공 탭 작업 표시줄에서 「<strong>🏅 칭호 및 비결</strong>」을 열어 장착 칭호 변경, 칭호 해금 및 비결 레벨 배분을 자유롭게 할 수 있습니다(잔여 포인트가 표시되며 초과 배분도 허용됩니다. 저택 5개 방 만실 또는 신용 A 인테리어 3종 구매 시 해당 칭호도 자동 해금). 「👤 캐릭터 동적 편집」 우측에는 9종의 「<strong>🧪 상황 시나리오 [실험]</strong>」이 제공되며, 적용 전 실시간 차이 미리보기와 단일 단계 복원 스냅샷(<code>↺ 이전 시나리오 되돌리기</code>)을 지원합니다.</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🔍 두 세이브 차이 비교 & 📈 다중 세이브 추이 그래프</h3>
      <p style="margin:0;">「📜 경력 감사 ➔ <strong>🔍 세이브 차이 비교</strong>」는 현재 세이브를 슬롯 B에 자동 입력하며, 이전 세이브를 슬롯 A에 드래그하면 분류 다중 선택, 캐릭터 필터 및 노이즈 제거 스위치로 동적 변화를 확인할 수 있고 원클릭 요약 복사 및 안전 잠금 해제 반영을 지원합니다. 「🏆 전황 랭킹 및 추이」 하단에서는 여러 날짜의 세이브 파일을 드래그해 일자별 변화 추이 그래프를 그릴 수 있습니다.</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">📋 캐릭터 프리셋 (Blueprint) 및 중개소 모집</h3>
      <p style="margin:0;">캐릭터 설정 총괄표나 개별 설정 창에서 「📋 프리셋」을 클릭하면 캐릭터의 선천 설정을 사용자 지정 프리셋으로 저장할 수 있으며, 2열 차이 미리보기와 전체 JSON 백업을 지원합니다. 중개소 후보자는 8종 원형 가중치 랜덤 생성, 중복 방지 이름 풀 및 조합 기록을 지원합니다.</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🩸 위험일 기준점 고정 & 🔮 기억 보주 3단계 저장</h3>
      <p style="margin:0;">위험일은 게임 내 미임신 히로인 중 한 명의 오늘 남은 일수를 확인한 뒤 「📍 기준점 고정」을 눌러 설정하세요(파일명 기준으로 브라우저에 임시 저장되며, SL 되돌리기 시 오차를 막기 위해 자동 초기화됩니다). 기억 보주는 지도 현장(<code>save_*.json</code>), 회수 보관함(<code>progress.json</code>), 장기 보관(<code>orbs/1_orb*.json</code>)을 모두 지원하며 바로 드래그하여 편집할 수 있습니다.</p>
    </div>
  `,
  "help.about.sec_game": "🎮 게임 소개",
  "help.about.save_path_inline": "기본 세이브 경로:",

  // tab_0_overview.js（唯讀總覽與批次編輯）
  "ov.rel.title": "💞 남녀 관계 히트맵 총람 (캐릭터 이름 클릭 시 편집으로 이동)",
  "ov.rel.base_f2m": "🎀 여성 관계 색상 단계",
  "ov.rel.base_m2f": "🧑 남성 호감 색상 단계",
  "ov.rel.layer_both": "⇄ 양방향 수치",
  "ov.rel.layer_fav_tgt": "★ 최애 및 목표",
  "ov.rel.layer_dev": "💗 개발도",
  "ov.rel.layer_full_flags": "🏷️ 전체 플래그",
  "ov.rel.tag_fav": "★ 최애",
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
  "ov.status.hero_title": "🎀 히로인 동적 상태 총람 (6명)",
  "ov.status.man_title": "🧑 현존 동거 남캐 동적 상태 총람",
  "ov.status.th_char": "캐릭터",
  "ov.status.th_cycle": "주기 / 임신",
  "ov.status.th_room": "현재 위치",
  "ov.status.th_lone": "외로움", // [ORIG]
  "ov.status.th_lust": "성욕", // [ORIG]
  "ov.status.th_mood": "기분", // [ORIG]
  "ov.status.th_drunk": "취기",
  "ov.status.th_finance": "재정",
  "ov.status.th_flags": "실시간 상태",
  "ov.status.th_alerts": "이상 및 이벤트 알림",
  "ov.status.th_fav_target": "최애 / 목표",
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
  "ov.status.alert_intel": "🕵️ 정보 {n}",
  "ov.status.alert_dates": "📅 데이트 {n}",
  "ov.status.alert_held": "⚠️ 협박 중",
  "ov.status.alert_hoff": "✋ 손 떼기({who} {d}d)",
  "ov.status.alert_steer": "🎯 노리기({who} {d}d)",
  "ov.status.open_map_tip": "클릭하여 현재 구역 지도 열기",
  "ov.samesex.title": "👭 히로인 친밀도 및 동거 남캐 적대 히트맵 총람",
  "ov.samesex.btn_batch": "✏️ 일괄 편집",
  "ov.samesex.hero_card": "🎀 히로인 동성 친밀도",
  "ov.samesex.men_card": "⚔️ 동거인 기분, 주인공 호감 및 적대치",
  "ov.samesex.modal_title": "✏️ 동성 친밀도 및 남캐 적대치 일괄 편집",
  "ov.samesex.modal_hint": "💡 수정 사항은 세이브와 배경 총람 히트맵에 즉시 동기화되며, 히로인 친밀도는 양방향 자동 동기화됩니다.",
  "ov.samesex.btn_hero_default": "↺ 게임 초기 기본값",
  "ov.samesex.btn_revert_save": "↺ 세이브로 복원", // [UI]
  "ov.samesex.btn_hos_zero": "🧹 적대치 0으로 초기화",
  "ov.samesex.btn_pc_max": "💚 주인공 호감 100",
  "ov.samesex.men_empty": "현재 세이브에 남아 있는 동거 남캐가 없습니다.",
  "ov.int.hostile": "적대",
  "ov.int.distant": "소원함",
  "ov.int.friends": "친구", // [ORIG]
  "ov.int.friendly": "친함",
  "ov.int.best": "절친",

  // 女角進階彈窗：父親同步鈕
  "modal.adv.btn_sync_believes": "🔗 동기화",
  "modal.adv.sync_believes_tip": "「인식하는 아버지」만 직접 수정하면 날짜가 지날 때 게임이 불명으로 재계산할 수 있습니다. 동기화를 클릭하면 위험기 및 기억 기록이 자동 보완됩니다",

  // tab_2_macros.js & scenario_macros.js（情境劇本巨集）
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
  "macro.preg.conceived_day": "수태일 (conceived_day)",
  "macro.preg.conceived_tip": "기본적으로 현재 일수에서 역산하여 Day 1 하한으로 고정됩니다. 음수 일수 테스트가 필요하면 수동 수정하세요",
  "macro.preg.day1_warn": "⚠️ 현재 Day {curDay}(임신 {days}일 미만)이므로 음수 일수 오류를 방지하기 위해 수태일과 내부 기록이 기본 Day 1로 제한되었습니다. 테스트가 필요하면 수동으로 수정하세요.",
  "macro.preg.add_milk": "「모유 (milk)」 소질 함께 부여",
  "macro.preg.add_milk_tip": "임신 ≥ 7일이면 기본 자동 체크됨 (현재 실측상 주로 대사에 영향, 해제 조건은 확인 필요)",
  "macro.preg.also_lover": "「인식하는 아버지」와 공개 연인 동시 성립",
  "macro.ntr.intruder": "개입 대상",
  "macro.ntr.stage": "함락 단계",
  "macro.ntr.stage_wavering": "⚡ 단계 A: 흔들림 직전",
  "macro.ntr.stage_fallen": "🔥 단계 B: 신체 함락 완료",
  "macro.ntr.dev_tip": "빠른 버튼으로 0 / 20 / 60 / 100 전환 (일부 고급 상호작용은 dev ≥ 60 필요)",
  "macro.ntr.lodge_with": "개입 남캐의 빈방으로 이사해 동거 동기화",
  "macro.ntr.boost_counts": "바람/질내사정 카운트 및 해당 후천 소질 동기화 기록",
  "macro.ntr.boost_counts_tip": "cheats를 최소 3, creampies를 최소 5로 설정하고 「바람기」와 「질내사정 선호」를 부여",
  "macro.no_men_hint": "💡 현재 세이브에 남아 있는 동거 남캐가 없어 대상 목록에 주인공만 표시됩니다.",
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
  "macro.eff.preg_sync": "Day {day}에 【{hero} × {actor}】의 노콘 질내사정 위험기 및 기억 기록 작성 (날짜 경과 시 불명 전환 방지)",
  "macro.eff.ntr_talents": "【{hero}】에게 「바람기」 및 「질내사정 선호」 후천 소질 보완",
  "macro.eff.harem_accept": "{n}명의 히로인({names})에게 【{actor}】에 대한 묵인 명단 (accepted / smooth) 상호 등록",
  "macro.eff.harem_public": "이 {n}건의 공개 연인 관계를 전원 정보에 동기화 기록",
  "macro.eff.pure_history": "【{hero}】의 모든 대상 성경험, 첫 키스/첫 경험, 부위 개발, 키스마크 및 후천 카운트 초기화",
  "macro.eff.pure_factory": "【{hero}】의 임신 상태, 후천 소질, 동거 및 모든 대상과의 호감/관계를 초기 상태로 일괄 리셋",
  "macro.eff.peace_men": "전체 현존 남캐의 적대치를 0으로 돌리고 협박/손 떼기/노리기 지시 초기화",
  "macro.eff.peace_hero": "전체 히로인의 토라짐/침울/키스마크 및 각 관계의 공포/질투/경멸/약속 위반 일괄 초기화",
  "macro.eff.peace_debts": "전체 히로인 및 현존 남캐의 빌린 돈 (owed)과 오늘 체납을 0으로 초기화",
  "macro.eff.peace_residuals": "빈방 잔류 향(incense) 및 현장 콘돔(used_condoms) 초기화",

  // tab_0_graph.js（SVG 視覺化關係網）
  "ov.graph.title": "🕸️ 시각화 관계망 (노드 클릭 시 포커스·더블클릭 시 편집으로 이동)",
  "ov.graph.layout_rows": "⇕ 상하 2열",
  "ov.graph.layout_circle": "⭕ 원형 다각형",
  "ov.graph.layout_hero_poly": "🎀 히로인 다각형",
  "ov.graph.layout_man_poly": "🧑 남캐 다각형",
  "ov.graph.layer_romance": "💕 연애",
  "ov.graph.layer_social": "🤝 친분",
  "ov.graph.layer_past": "🕰️ 과거",
  "ov.graph.layer_hostility": "⚔️ 적대 (≥50)",
  "ov.graph.layer_lean": "🔥 신체 함락",
  "ov.graph.layer_target": "🎯 남캐 목표",
  "ov.graph.layer_fav": "★ 남캐 최애",
  "ov.graph.include_pc": "👤 주인공 포함",
  "ov.graph.btn_clear_focus": "✕ 포커스 해제",
  "ov.graph.interact_hint": "연결선 마우스 오버 시 상세 보기 · 노드 클릭 시 포커스 · 더블클릭 시 편집",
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
  "ov.graph.leg_friend": "친구 / 동성 친함",
  "ov.graph.leg_ex": "전 연인 (긴 점선)",
  "ov.graph.leg_hos": "남캐 적대≥50 (번개➔)",
  "ov.graph.leg_lean": "신체 함락 (분홍 물결➔)",
  "ov.graph.leg_target": "남캐 목표 (하늘 점선➔)",
  "ov.graph.leg_fav": "남캐 최애 (황금 점➔)",
  "ov.graph.focus_title": "🎯 【{name}】 현재 레이어 연결 상세 (총 {n}개 연결선)",
  "ov.graph.btn_edit_char": "👤 이 캐릭터 편집으로 이동 ↗",
  "ov.graph.focus_empty": "이 캐릭터는 현재 선택된 레이어에 연결선이 없습니다. 상단에서 더 많은 레이어를 켜서 확인하세요.",
  "ov.graph.focus_switch_tip": "클릭하여 이 대상으로 포커스 전환",

  // 成為戀人途徑 (sides.*.how) 與分手原因字典 (sides.*.ex_reason)
  "const.how.straight": "정상 고백", // [TEMP]
  "const.how.stole": "가로채기", // [TEMP]
  "const.how.back": "재결합", // [TEMP]
  "const.ex_reason.cheated": "바람으로 이별", // [TEMP]
  "const.ex_reason.dumped": "차였다", // [ORIG]
  "const.ex_reason.mutual": "합의 이별", // [TEMP]
  "const.ex_reason.persuaded": "설득당해 이별", // [TEMP]
  "const.ex_reason.swayed": "변심", // [TEMP]
  "const.ex_reason.neglect": "소홀함/소원해짐", // [TEMP]
  "const.ex_reason.forced": "강요 사건", // [TEMP]
  "const.ex_reason.hypno": "최면 영향", // [TEMP]

  // tab_0_graph.js 補充
  "ov.graph.mode_badge_hero": "🎀 전용 뷰: 히로인 동성 친밀도 (메인 뷰 레이어 스위치에 영향 없음)",
  "ov.graph.mode_badge_man": "🧑 전용 뷰: 동거 남캐 간 적대 ≥50 (메인 뷰 레이어 스위치에 영향 없음)",
  "ov.graph.leg_hos_mid": "중간 적대 (50–79)",
  "ov.graph.leg_hos_high": "높은 적대 (≥80)",
  "ov.graph.leg_m2pc": "주인공 호감",

  // tab_0_charts.js（戰況排行與趨勢）
  "ov.chart.kpi_sex": "전체 세이브 관계 총수",
  "ov.chart.kpi_dates_sub": "누적 데이트 {n}회",
  "ov.chart.kpi_preg": "현재 임신 중",
  "ov.chart.kpi_children_sub": "역대 출산 자녀 {n}명",
  "ov.chart.kpi_ntr": "NTR / 흔들림 경보",
  "ov.chart.kpi_ntr_sub": "변심, 최고 기록 경신 및 신체 함락 포함",
  "ov.chart.kpi_best": "최고 만족도 기록",
  "ov.chart.no_record": "기록 없음",
  "ov.chart.empty_metric": "이 지표에는 현재 기록이 없습니다.",
  "ov.chart.preg_title": "🤰 임신, 자녀 혈통 및 위험일 노콘 리스크 대시보드",
  "ov.chart.preg_days_prog": "임신 {d} / 14일",
  "ov.chart.preg_mismatch": "⚠️ 아버지 오인 / 은폐",
  "ov.chart.preg_not_preg": "현재 미임신",
  "ov.chart.preg_children_n": "출산 {n}",
  "ov.chart.preg_danger_n": "위험일 노콘 {n}",
  "ov.chart.preg_bloodline": "👶 역대 자녀 생부 분포",
  "ov.chart.preg_risk_rank": "💧 위험일 노콘 누적 순위",
  "ov.chart.preg_unaware": "미인지",
  "ov.chart.rivalry_title": "⚔️ 히로인 쟁탈전 (선두주자 vs. 도전자 및 NTR 진행도)",
  "ov.chart.rivalry_empty": "현재 뚜렷한 경쟁자 없음",
  "ov.chart.rivalry_surpass": "⚡ 기존 연인 최고 기록 경신 {n}회",
  "ov.chart.rivalry_max_sat": "최고",
  "ov.chart.arena_title": "💪 남성 아레나 (주인공 vs. 동거 남캐 실력 및 전적 대결)",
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
  "ov.chart.arena_th_best": "개인 최고 만족도",
  "ov.chart.arena_power_pc": "매{c} 기{s} 은{st}",
  "ov.chart.arena_power_man": "매{c} 기{s} 체{v} 은{st}",
  "ov.chart.arena_counts_fmt": "{sex} / {cr} / {org} / {d}",
  "ov.chart.arena_ntr_fmt": "{ch}회 / {fn}회",
  "ov.chart.hero_bar_title": "🎀 히로인 전적 분포 (대상별 누적)",
  "ov.chart.parts_title": "💗 부위 개발도 Lv (★는 민감 표시)",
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
  "ov.chart.deep_title": "📊 히로인 관계 심층 분석 (전체 누적)",
  "ov.chart.deep_m_nature": "행위 성격 분포",
  "ov.chart.deep_m_gap": "주관적 인지 격차",
  "ov.chart.deep_m_quality": "함락 및 품질 지표",
  "ov.chart.nat_normal": "일반 합의",
  "ov.chart.nat_cheat": "외도/바람",
  "ov.chart.nat_unaware": "무의식 (수면/만취)",
  "ov.chart.nat_forced": "강요", // [ORIG]
  "ov.chart.nat_paid": "돈 거래/매춘",
  "ov.chart.gap_th_sex": "관계 (실제 / 자각)",
  "ov.chart.gap_th_creampie": "질내사정 (실제 / 자각)",
  "ov.chart.gap_th_orgasms": "절정 (실제 / 자각)",
  "ov.chart.gap_th_unaware": "무의식 기록",
  "ov.chart.gap_sleep_drunk": "수면 중 {s} / 만취 중 {d}",
  "ov.chart.gap_none": "격차 없음",
  "ov.chart.qual_th_wanted": "질내사정 요구 (질내사정 대비%)",
  "ov.chart.qual_th_together": "동시 절정",
  "ov.chart.qual_th_faints": "누적 실신",
  "ov.chart.qual_th_climax": "빠른 / 느린 절정",
  "ov.chart.qual_th_confessed": "자진 실토 대상",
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
  "ov.chart.trend_leg_hint": "클릭하여 숨김/표시·더블클릭하여 단독 보기",
  "ov.chart.trend_show_all": "↺ 모두 표시",
  "ov.chart.trend_all_hidden": "모든 곡선이 숨겨졌습니다. 상단 범례를 클릭하면 다시 표시됩니다",
  "ov.chart.trend_gran_need_more": "현재 시간 단위로 집계한 결과 시점이 1개뿐입니다. 「전체 지점」 또는 「동일 시간대 중복 제거」로 변경하거나 다른 날짜의 세이브를 불러오세요",

  // tab_3_diff.js & save_diff.js（雙存檔差異比對 — 純玩家摘要）
  "sub.save_diff": "🔍 세이브 차이 비교",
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
  "diff.sum.man_joined": "새 동거 남캐 합류",
  "diff.sum.intel_add": "보유 정보 추가",
  "diff.sum.rumor_add": "인간 마을 소문 추가",
  "diff.copy_header": "세이브 차이 요약: {fileA} ➔ {fileB}",
  "diff.copy_time_fmt": "시간: {timeA} ➔ {timeB}｜{n}건 변화 표시",

  // v4.4 新增劇本與表單重置
  "macro.btn_reset_def": "↺ 기본값 복원",
  "macro.item.starter_boost": "💰 초반 자원 및 능력 강화",
  "macro.item.all_residents": "🏠 전원 저택 입주",
  "macro.item.caught_drama": "⚡ 수라장 / 외도 발각 트리거",
  "macro.desc.starter_boost": "주인공의 돈, 능력, 체력 상한, 저택 전체 인테리어 및 주요 아이템 재고를 한 번에 조정하여 중후반 콘텐츠를 빠르게 체험할 수 있습니다.",
  "macro.desc.all_residents": "선택한 히로인들을 저택 빈방에 자동 배정하고 입주 기록을 생성하며, 위치 즉시 이동 및 외박 동거 해제도 연동할 수 있습니다.",
  "macro.desc.caught_drama": "외도 발각 및 갈등 상황을 빠르게 배치합니다: 바람 목격 약점 기록, 담판 활성화, 「싸우는 중」 또는 「변심」 전환, 기분 하락 또는 남캐 적대치 최대화.",
  "macro.boost.money_on": "소지금 조정",
  "macro.boost.stats_on": "능력, 신용 및 체력 상한 조정",
  "macro.boost.stat_val": "매력 / 기교 / 은신 / 신용",
  "macro.boost.stamina_max": "체력 상한 (stamina_max)",
  "macro.boost.upgrades": "모든 저택 인테리어 해금",
  "macro.boost.tools": "주요 도구 보충 (카메라/몰래카메라/만능 열쇠/편지지/반지)",
  "macro.boost.consumables": "전 종류 약품, 술 및 향 보충",
  "macro.boost.qty": "소모품 최소 보충 수량",
  "macro.eff.boost_upgrades": "미보유 저택 인테리어 {n}종 해금 (총 {total}종 전체 개방)",
  "macro.eff.boost_tools": "주요 도구 재고를 표준 시작 구성으로 보충",
  "macro.eff.boost_consumables": "약품, 술 및 향 {n}종의 재고를 최소 {qty}개까지 보충",
  "macro.res.pick_heroines": "입주 배정할 히로인",
  "macro.res.use_pc_room": "6번째 인원은 주인공 방에 입주 (room_pc)",
  "macro.res.use_pc_room_tip": "저택에는 빈방이 5개뿐입니다. 체크 시 6번째 히로인이 주인공 방에 입주하며, 미체크 시 1번 빈방을 함께 사용합니다",
  "macro.res.move_now": "히로인을 배정된 빈방으로 즉시 이동 동기화",
  "macro.res.clear_lodge": "남캐와의 외박 동거 함께 해제",
  "macro.eff.res_assign": "히로인 {n}명의 저택 영구 방 배정 및 입주 일수 기록 작성",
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
  "macro.drama.same_actor_warn": "⚠️ 발견자와 외도 대상은 동일 인물일 수 없습니다. 현존 동거 남캐가 1명 이상 있거나 다른 대상으로 전환하세요.",
  "macro.eff.drama_intel": "【{victim}】의 보유 정보에 【{intruder} × {hero}】의 바람 직접 목격 기록 작성",
  "macro.eff.drama_mood": "【{hero}】의 【{victim}】에 대한 기분을 낮추고 질투/토라짐 일수 기록",
  "macro.eff.drama_hos": "【{victim}】과(와) 【{intruder}】 쌍방의 적대치를 100으로 최대화",
  "macro.eff.unlock_good_landlord": "저택 1인실 5곳이 모두 입주되어 칭호 「頼れる大家 (good_landlord)」 자동 해금",

  // v4.4 跨版本提醒、懸停選單與進階新參數
  "ver.high_warn_html": "⚠️ <strong>상위 버전 세이브 알림</strong>: 현재 불러온 세이브 버전은 <code>Save v{ver}</code>로, 이 도구의 검증 상한(v0.13 / Save v{maxVer})보다 높습니다. 계속 편집할 수 있으나 수정 전 반드시 원본 파일을 백업하세요.",
  "modal.adv.tc_body_paid": "몸으로 비용 지불 횟수",
  "modal.adv.tc_public_orgasms": "공개 절정 횟수",
  "modal.adv.tc_forced": "강요당한 횟수",
  "modal.adv.hero_talent_ask": "소질 재판정 쿨타임",
  "modal.adv.side_tiff_day": "최근 소소한 다툼일",
  "modal.adv.side_tiff_day_tip": "tiff_day: 일상적인 말다툼이 발생한 일수 (정식 싸우는 중 quarrel과 별개)",
  "modal.adv.side_hate_tier": "혐오 단계",
  "modal.adv.side_hate_tier_tip": "hate_tier: 중증 혐오 상태 등급 (예: severe)",

  // modal_help.js（更新日誌模組化）
  "help.changelog.current_badge": "현재 버전",
  "help.changelog.older_toggle": "📜 이전 버전 기록 펼치기 (총 {n}건)",
  "help.changelog.v4_5.title": "🌐 v4.5 — 5개 언어 지원, 칭호 원문 안내 및 업데이트 기록 모듈화",
  "help.changelog.v4_5_html": `<li><strong>간체 중국어 및 한국어 UI</strong> 추가: 에디터를 5개 언어(번체 중국어／간체 중국어／일본어／영어／한국어)로 확장했으며, 최초 실행 시 브라우저 언어 자동 감지와 모집 후보 이름 풀도 5개 언어를 지원합니다.</li>
<li><strong>🏅 칭호 및 비결 모달</strong> 개선: 비일본어 UI에서 체험판 v0.13의 미번역 사양에 맞춰 실제 게임 화면과 대조하기 쉽도록 일본어 원문을 유지했다는 안내 문구를 추가했습니다(마우스 오버 시 번역 표시).</li>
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

  // modal_help.js（首頁非官方聲明與關於分頁）
  "help.tab.about": "🔗 게임 원작자·관련 링크",
  "help.about.game_intro_html": `<p style="margin:0 0 8px 0;">전작 『ふしだら幻想郷ルームシェア』의 후속작으로 개발 중인 『ふしだら幻想郷生活』(테스트 체험판)입니다.</p>
<p style="margin:0;">저택을 거점으로 환상향 곳곳을 돌아다니며 만난 캐릭터들과 함께 일하고 데이트하며 친밀도를 쌓고, 가까워지면 저택에 초대해 한 지붕 아래에서 동거 생활을 즐길 수 있는 생활 시뮬레이션 게임입니다.</p>`,
  "help.about.sec_links": "🔗 게임 원작자 「{creator}」 공식 페이지·후원 링크",
  "help.about.disclaimer": "⚠️ 면책 및 권리 안내: 본 도구는 게임 원작자(大アザラシ帝国)와 무관한 제3자가 개인적으로 제작한 비공식 세이브 에디터이며, 개인 검증 및 백업 목적으로만 이용해 주세요. 일반 플레이에서 생성되는 세이브 파일(JSON)의 관찰·검증만을 바탕으로 제작되었으며, 게임 본체의 분석·역컴파일 및 내부 데이터 추출, 이미지·음성·시나리오 등 게임 소재의 수록·재배포는 일절 하지 않았습니다. 본 도구 및 수정된 세이브와 관련된 오류나 문의를 원작자에게 보내지 말아 주세요. 또한 게임 원작자로부터 공개 중단이나 삭제 요청이 있을 경우 즉시 조치하겠습니다.",

  // modal_help.js ＋ index.html（首頁細節與遊戲原作者稱呼統一）
  "help.btn_copy_path": "📋 바로가기 경로 복사 (%APPDATA%)",
  "help.welcome.path_label": "기본 세이브 바로가기 경로 (아래 버튼으로 복사해 파일 탐색기 주소창에 붙여넣고 Enter를 누르면 자동으로 열립니다):",
  "help.welcome.path_display": "실제 경로 참고: C:\\Users\\<사용자 이름>\\AppData\\Roaming\\Godot\\app_userdata\\GodotEra2\\alpha",
  "help.welcome.game_title": "🎮 게임 본편 소개: 《ふしだら幻想郷生活》",
  "help.about.creator_line": "게임 원작자: {creator} (체험판 다운로드 및 전작 구매는 아래 공식 페이지를 이용해 주세요)",
  "help.link.cien": "📰 게임 원작자 Ci-en 페이지 (업데이트 소식)",
  "help.link.twitter": "𝕏 게임 원작자 X 페이지 (@AzarashiEmpire)",
  "help.link.dlsite_region_note": "※ 일부 지역에서는 DLsite의 지역 제한으로 인해 메인 페이지로 리디렉션될 수 있습니다 (전작 작품 번호: RJ01730150).",

  // index.html ＋ main.js（顯示與閱讀設定浮層）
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

  // 稱號與心得介面 (modal.titles.ui)
  "btn.titles": "🏅 칭호 및 비결 ({spent}/{total})", // [UI]
  "btn.titles_tip": "사용 {spent} / 총 {total}포인트 (잔여 {rem}포인트)", // [UI]
  "modal.titles.title": "🏅 주인공 칭호 및 비결 (스킬 트리) 관리", // [UI]
  "modal.titles.equipped_lbl": "현재 장착 칭호:", // [UI]
  "modal.titles.pts_total": "총 {total}포인트 (기본 1 + 칭호 {open})", // [UI]
  "modal.titles.pts_spent": "사용 {spent}포인트", // [UI]
  "modal.titles.pts_rem": "잔여 {rem}포인트", // [UI]
  "modal.titles.pts_over": "초과 {rem}포인트", // [UI]
  "modal.titles.over_warn": "⚠️ 현재 사용 포인트가 정상 상한을 초과했습니다 (초과 적용은 가능하지만, 게임 내에서 「재분배」를 클릭하면 정상 포인트로 자동 재계산됩니다).", // [UI]
  "modal.titles.btn_unlock_all": "🔓 모든 칭호 해금", // [UI]
  "modal.titles.btn_max_all": "⚡ 모든 스킬 최대 레벨", // [UI]
  "modal.titles.max_all_tip": "검증된 13개 마음가짐 계열을 모두 최대 Lv로 설정합니다 (v0.13 구버전 세이브는 연동 칭호도 해금 / 포인트 상한 초과)",
  "modal.titles.btn_reset_lv": "🧹 스킬 배분 초기화", // [UI]
  "modal.titles.btn_revert": "↺ 세이브로 복원", // [UI]
  "modal.titles.tag_default": "기본 개방", // [UI]
  "modal.titles.lv_zero": "0", // [UI]
  "modal.titles.cond_prefix": "조건:", // [UI]
  "modal.titles.mode_v14": "v0.14 비결 독립 모드", // [UI]
  "modal.titles.mode_legacy": "v0.13 구버전 호환 모드", // [UI]
  "modal.titles.v14_decoupled_note": "💡 ver 0.14부터 칭호와 비결이 완전히 분리되었습니다. 칭호를 1개 해금할 때마다 포인트 +1이 추가되며, 전체 13종 비결을 자유롭게 배분할 수 있습니다(마우스 오버 시 일본어 원문 및 키 표시).", // [UI]
  "modal.titles.jp_orig_note": "💡 체험판 v0.13에서는 칭호와 비결 이름이 아직 완전히 번역되지 않아, 실제 게임 화면과 대조하기 쉽도록 일본어 원문을 유지했습니다. 각 칭호나 스킬에 마우스를 올리면 한국어 번역을 확인할 수 있습니다.", // [UI]
  "modal.titles.legacy_only_v14_tag": "v0.14+ 전용", // [UI]
  "modal.titles.legacy_bind_tip": "구버전 v0.13 연동 칭호: {title}", // [UI]
  "modal.titles.cat.titles_pool": "🏅 칭호 해금 및 포인트 원천 (14종)", // [UI]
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
  "macro.eff.unlock_estate_titles": "신용 A 저택 인테리어 대응 칭호 {n}종 동시 해금 (항목당 +1 비결 포인트)", // [UI]

  // 稱號 (modal.titles)
  "modal.titles.name.landlord": "집주인", // [ORIG]
  "modal.titles.cond.landlord": "처음부터", // [ORIG]
  "modal.titles.name.hard_worker": "부지런한 일꾼", // [ORIG]
  "modal.titles.cond.hard_worker": "10번 일하기", // [ORIG]
  "modal.titles.name.village_face": "인간 마을의 유지", // [ORIG]
  "modal.titles.cond.village_face": "신용이 A에 도달하기", // [ORIG]
  "modal.titles.name.workshop_regular": "상점의 단골손님", // [ORIG]
  "modal.titles.cond.workshop_regular": "니토리의 상점에서 10번 사기 (개조 주문도 포함)", // [ORIG]
  "modal.titles.name.good_landlord": "믿음직한 집주인", // [ORIG]
  "modal.titles.cond.good_landlord": "저택의 개인실이 전부 차기", // [ORIG]
  "modal.titles.name.traveler": "환상향의 나그네", // [ORIG]
  "modal.titles.cond.traveler": "7개 지역을 모두 방문하기", // [ORIG]
  "modal.titles.name.sweets_regular": "디저트 가게 단골", // [ORIG]
  "modal.titles.cond.sweets_regular": "데이트로 5곳에 가기 (누구와든 좋다)", // [ORIG]
  "modal.titles.name.doting": "자식 바보", // [ORIG]
  "modal.titles.cond.doting": "주인공의 아이가 태어나기", // [ORIG]
  "modal.titles.name.sneak": "발소리 죽이기의 명인", // [ORIG]
  "modal.titles.cond.sneak": "처음으로 훔치기·은밀 A", // [ORIG]
  "modal.titles.name.photographer": "사진가", // [ORIG]
  "modal.titles.cond.photographer": "사진첩에 10장", // [ORIG]
  "modal.titles.name.ladies_man": "바람둥이", // [ORIG]
  "modal.titles.cond.ladies_man": "동시에 3명과 연인이 되기", // [ORIG]
  "modal.titles.name.nouveau_landlord": "벼락부자 집주인", // [ORIG]
  "modal.titles.name.famous_house": "이름난 저택의 주인", // [ORIG]
  "modal.titles.name.elegant_landlord": "풍류를 아는 집주인", // [ORIG]
  "modal.titles.cond.hypno": "최면 장치를 6단계까지 올리기", // [ORIG]

  // 心得 (modal.kokoroe)
  "modal.kokoroe.cat.life": "💼 생활", // [ORIG]
  "modal.kokoroe.cat.social": "💬 대인 관계", // [ORIG]
  "modal.kokoroe.cat.stealth": "👁️ 몰래", // [ORIG]
  "modal.kokoroe.cat.hypno": "🌀 최면", // [ORIG]
  "modal.kokoroe.wage.eff": "일했을 때의 벌이", // [ORIG]
  "modal.kokoroe.wage.lv.1": "근면", // [ORIG]
  "modal.kokoroe.wage.lv.2": "부지런한 일꾼", // [ORIG]
  "modal.kokoroe.wage.lv.3": "철인 노동자", // [ORIG]
  "modal.kokoroe.trust.eff": "신용이 오르는 정도", // [ORIG]
  "modal.kokoroe.trust.lv.1": "낯익은 얼굴", // [ORIG]
  "modal.kokoroe.trust.lv.2": "유지", // [ORIG]
  "modal.kokoroe.nitori_price.eff": "니토리의 상점 가격", // [ORIG]
  "modal.kokoroe.nitori_price.lv.1": "단골손님", // [ORIG]
  "modal.kokoroe.nitori_price.lv.2": "흥정의 고수", // [ORIG]
  "modal.kokoroe.affection.eff": "호감도가 오르는 정도", // [ORIG]
  "modal.kokoroe.affection.lv.1": "붙임성", // [ORIG]
  "modal.kokoroe.affection.lv.2": "호감형", // [ORIG]
  "modal.kokoroe.affection.lv.3": "마성의 매력", // [ORIG]
  "modal.kokoroe.invite.eff": "저택에 살자고 권했을 때 받아들여지기 쉬운 정도", // [ORIG]
  "modal.kokoroe.invite.lv.1": "말솜씨", // [ORIG]
  "modal.kokoroe.invite.lv.2": "듬직한 집주인", // [ORIG]
  "modal.kokoroe.away_talk.eff": "저택 밖에서 나누는 대화의 호감도", // [ORIG]
  "modal.kokoroe.away_talk.lv.1": "여행에 익숙함", // [ORIG]
  "modal.kokoroe.away_talk.lv.2": "떠돌이", // [ORIG]
  "modal.kokoroe.date_affection.eff": "데이트로 오르는 호감도", // [ORIG]
  "modal.kokoroe.date_affection.lv.1": "함께 다니기", // [ORIG]
  "modal.kokoroe.date_affection.lv.2": "명소통", // [ORIG]
  "modal.kokoroe.date_affection.lv.3": "밀회의 달인", // [ORIG]
  "modal.kokoroe.date_hint.eff": "데이트 선택지 힌트 표시 (Lv1 선호 ○ / Lv2 비선호 ×)", // [UI]
  "modal.kokoroe.date_hint.lv.1": "눈치 빠름", // [ORIG]
  "modal.kokoroe.date_hint.lv.2": "이심전심", // [ORIG]
  "modal.kokoroe.mother_talk.eff": "아이가 있는 히로인과의 대화 호감도", // [ORIG]
  "modal.kokoroe.mother_talk.lv.1": "아이를 좋아함", // [ORIG]
  "modal.kokoroe.mother_talk.lv.2": "자식 바보", // [ORIG]
  "modal.kokoroe.stealth.eff": "엿보기·훔치기에서 들킬 확률", // [ORIG]
  "modal.kokoroe.stealth.lv.1": "발끝 걷기", // [ORIG]
  "modal.kokoroe.stealth.lv.2": "살금걸음", // [ORIG]
  "modal.kokoroe.stealth.lv.3": "발소리 죽이기", // [ORIG]
  "modal.kokoroe.photo.eff": "사진을 찍을 때 들킬 확률", // [ORIG]
  "modal.kokoroe.photo.lv.1": "몰래 찍기", // [ORIG]
  "modal.kokoroe.photo.lv.2": "순간 포착", // [ORIG]
  "modal.kokoroe.excuse.eff": "바람 소문을 들은 다른 연인에게 의심받을 확률", // [ORIG]
  "modal.kokoroe.excuse.lv.1": "발뺌", // [ORIG]
  "modal.kokoroe.excuse.lv.2": "바람둥이", // [ORIG]
  "modal.kokoroe.hypno_odd.eff": "한 명씩 걸 때 「모습이 이상하다」 상태가 될 확률", // [ORIG]
  "modal.kokoroe.hypno_odd.lv.1": "암시의 명수", // [ORIG]
  "modal.kokoroe.hypno_odd.lv.2": "최면술사" // [ORIG]
};
