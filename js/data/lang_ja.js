// === 日本語 (ja) 語系字典（由 i18n Studio 決定性編譯） ===

const LANG_JA = {
  // 一般詞條
  "app.brand_sub": "非公式ツール・体験版 v0.14 クイック対応・不具合はゲーム原作者様へご遠慮ください", // [UI]
  "tab2.man.roughness": "プレイ傾向",
  "const.pill.roughness.gentle.desc": "前戯が長く、動きもゆっくり",
  "const.pill.roughness.normal.desc": "ほどよく焦らし、ほどよく激しい",
  "const.pill.roughness.rough.desc": "前戯が短く、激しく突き、相手が気を失っても続ける",
  "help.welcome.notice_banner_html": "<div style=\"font-weight:bold; color:#fab387; margin-bottom:4px;\">⚠️ 非公式ツールについて（必ずお読みください）</div><ul style=\"margin:0; padding-left:18px;\"><li>本ツールは第三者が個人で制作した非公式セーブエディタであり、ゲーム原作者「<strong>大アザラシ帝国</strong>」様とは一切関係ありません。本ツールや改変セーブに関する不具合・ご質問はゲーム原作者様へ送らないでください。</li><li>通常プレイで生成されるセーブデータ（JSON）の観察のみに基づいて制作しており、ゲーム本体の逆コンパイル・解析や画像・音声・シナリオ等の素材収録は一切行っていません。</li><li>本版はテスト体験版 <strong>v0.14</strong>（セーブ版 49・v0.13 後方互換）向けの<strong>クイック対応版</strong>です。詳細な仕様変更や未確認項目は今後も継続確認予定のため、実機と一部表記が異なる場合があります。編集前に必ず元セーブをバックアップしてください。</li></ul>", // [UI]
  "modal.adv.hero_talent_ask_tip": "後天素質を外した後に再度判定されるまでの累計回数しきい値（例：淫乱を外すと絶頂回数 +20 で再判定）。削除でクールダウン解除",
  "const.pill.m_taste_trait.quiet": "大人しい子", // [TEMP]
  "const.pill.m_taste_trait.quiet.desc": "人づきあいが控えめな女の子を好みやすい",
  "const.pill.m_taste_trait.shy": "恥ずかしがり屋", // [TEMP]
  "const.pill.m_taste_trait.shy.desc": "照れ屋・羞恥心の強い女の子を好みやすい",
  "const.pill.m_taste_trait.bold": "気が強い子", // [TEMP]
  "const.pill.m_taste_trait.bold.desc": "積極的な女の子を好みやすい",
  "const.pill.m_taste_scene.lonely": "寂しがりな子", // [TEMP]
  "const.pill.m_taste_scene.lonely.desc": "寂しさが溜まっている女の子を狙いやすい",
  "const.pill.m_taste_scene.taken": "恋人持ちの子", // [TEMP]
  "const.pill.m_taste_scene.taken.desc": "恋人がいる女の子を狙いやすい（あなたの恋人なら貸すよう迫ることも）",
  "const.pill.m_approach.court": "まじめに口説く", // [TEMP]
  "const.pill.m_approach.court.desc": "好感度を上げて恋人にする。デートに誘い、贈り物を渡す",
  "const.pill.m_approach.body": "体から入る", // [TEMP]
  "const.pill.m_approach.body.desc": "仲良くなる前から誘ってセフレにする。酒を勧め、金で買う。堅い子にはゆっくり近づく",
  "const.pill.m_keep.devoted": "一途", // [TEMP]
  "const.pill.m_keep.devoted.desc": "落とした 1 人だけを大事にし、他の子を狙わない。妊娠や駆け落ちへ発展する",
  "const.pill.m_keep.harem": "ハーレム", // [TEMP]
  "const.pill.m_keep.harem.desc": "落とした子を手放さず、次の子も狙う。浮気がばれても「どっちも大事」と言う",
  "const.pill.m_stance.normal": "ふつう", // [TEMP]
  "const.pill.m_stance.normal.desc": "あなたの前でも背後でも変わらず手を出してくる",
  "tab2.man.taste_trait": "性格の好み", // [TEMP]
  "tab2.man.taste_trait_tip": "下宿人が狙いやすい女の子の性格傾向（ver 0.14 で旧本命から置換）",
  "tab2.man.taste_scene": "状況の好み", // [TEMP]
  "tab2.man.taste_scene_tip": "下宿人が狙いやすい女の子の状況（ver 0.14 追加）",
  "tab2.man.approach": "口説き方", // [TEMP]
  "tab2.man.approach_tip": "下宿人のアプローチ方針（まじめに口説く／体から入る）",
  "tab2.man.keep": "付き合い方", // [TEMP]
  "tab2.man.keep_tip": "落とした後の関係維持方針（一途／ハーレム）",
  "tab2.man.stance": "あなたへの態度", // [TEMP]
  "tab2.man.stance_tip": "下宿人の行動スタンス軸（現時点で normal のみ確認。新値は自動補完）",
  "tab2.man.unknown_axis_tip": "未登録の軸値を検出：{prop} = {val}",
  "tab2.men_matrix.sec_axes_v14": "🎭 好み・行動 6 軸 (ver 0.14)",
  "tab2.man_modal.card_axes_v14": "🎭 好み・行動 6 軸と素質",
  "tab1.man.lbl_taste": "好み",
  "tab1.man.taste_tip": "ver 0.14 で導入された性格・状況の好み（クリックで特性デザイン画面を開く）",
  "ov.rel.layer_tgt_only": "🎯 狙い",
  "ov.status.th_taste_target": "好み / 狙い",
  "tab2.recruits.v14_disabled_banner": "⚠️ <strong>テスト体験版 ver 0.14 注意</strong>：人里の口入れ屋では途中からの下宿人募集が停止されました（新規開始時の 0～1 人のみ）。このタブは旧セーブの確認・セット保存や製品版向けに残しています。",
  "modal.adv.hero_leave_grace": "退去猶予の期限日",
  "modal.adv.hero_leave_grace_tip": "屋敷を出ていく猶予期間の終了日（-1 は未発生）",
  "modal.adv.hero_leaving": "退去予定状態",
  "modal.adv.hero_leaving_tip": "ver 0.14 で出ていきそうな子の残り日数や理由を保持する項目（消去で解除）",
  "modal.adv.btn_clear_leaving": "退去を解除",
  "modal.adv.btn_del_ask_tip": "削除すると再度確認が出るようになります",
  "modal.adv.btn_clear_ask": "すべて消去",
  "modal.adv.side_unaware_sex": "本人が覚えていない回数",
  "modal.adv.side_unaware_sex_tip": "睡眠・泥酔・忘れ薬などで本人が覚えていない回数（ver 0.14 では忘れ薬後も残ります）",
  "modal.adv.low_mood_tip_v14": "ver 0.14 より機嫌が 40 未満の日に好感度が下がります",
  "modal.adv.low_mood_tip_v13": "ver 0.13 では機嫌が 30 未満の日に好感度が下がります",
  "modal.adv.man_won": "攻略済み (won)",
  "modal.adv.man_won_tip": "ver 0.14 で下宿人が攻略・落とした女の子の記録",
  "modal.adv.man_tossed": "諦め・対象外 (tossed)",
  "modal.adv.man_tossed_tip": "ver 0.14 で下宿人が見切りをつけた女の子のリスト",
  "ov.rel.tip_low_mood": "機嫌低下注意：{val}（{th} 未満で好感度低下）",
  "ov.status.alert_leaving": "退去間近",
  "ov.status.alert_leaving_days": "あと {d} 日で退去",
  "ov.status.alert_won": "攻略済 {n}",
  "ov.status.alert_tossed": "対象外 {n}",
  "tab1.mood_drop_tip_v14": "ver 0.14 仕様：機嫌が 40 未満（「素っ気ない」より下）の日に好感度が下がります",
  "tab1.mood_drop_tip_v13": "ver 0.13 仕様：機嫌が 30 未満の日に好感度が下がります",
  "tab3.sex.th_unaware": "無自覚",
  "tab3.sex.th_unaware_tip": "本人が覚えていない回数（unaware_sex_count／ver 0.14 忘れ薬後も残存）",
  "tab3.sex.first_kiss_lbl": "💋 初キス",
  "tab3.sex.first_sex_lbl": "❤️ 初えっち",
  "help.changelog.v4_6.title": "v4.6 — テスト体験版 ver 0.14（Save v49）クイック対応版（詳細は継続確認中）",
  "help.changelog.v4_6_html": "<li><strong>クイック対応版について</strong>：ver 0.14 の主な構造変更へ優先対応しつつ旧版 v0.13 互換を維持しました。未観測の軸値や細かい挙動は今後も継続検証予定であり、現段階ではデータ欠落を防ぐ保護表示を優先しています。</li><li><strong>称号と心得の切り離し対応</strong>：<code>kokoroe_levels</code> に対応（旧版 v0.13 の <code>title_levels</code> も自動互換）。新心得 <code>date_hint</code>（察し上手／以心伝心）および <code>hypno_odd</code>（暗示上手／催眠術師）を含む確認済み 13 系統を自由配分できるよう刷新しました。</li><li><strong>下宿人の好み・行動 6 軸と素質整理（初版）</strong>：廃止された <code>favorite</code>・<code>futanari</code> および旧 5 素質を除外し、性格の好み・状況の好み・口説き方・付き合い方・あなたへの態度・プレイ傾向の 6 軸へ再構成（未登録の軸値は破線ピルで自動保護）。Blueprint のバージョン間変換にも対応しました。</li><li><strong>一覧・関係図・口入れ屋の先行追従</strong>：動的状態一覧を「好み / 狙い」表示および <code>leaving / won / tossed</code> 通知へ更新し、関係図では v0.14 で無効な本命レイヤーを自動非表示化。口入れ屋タブへ体験版での途中募集停止案内を追加しました。</li><li><strong>機嫌しきい値と詳細・履歴項目の対応</strong>：機嫌低下による好感度減少ラインを ver 0.14 仕様の <code>40 未満</code> へ連動警告化。詳細モーダルへ <code>leaving / leave_grace_until / won / tossed</code> と再確認拒否の解除機能を追加し、性交履歴へ無自覚回数・初キス／初えっち場所要約を追加しました。</li>",
  "help.changelog.v4_5_1.title": "v4.5.1 — 表示・読みやすさ設定 (Aa) とレイアウト弾力化",
  "help.changelog.v4_5_1_html": "<li><strong>表示・読みやすさ設定 (Aa)</strong>：ツールバーに文字サイズ 4 段階（小／中 110% 既定／大／特大）・レイアウト密度 3 段階・補助文字の明度補正ポップオーバーを追加しました（自動保存・画面端自動調整対応）。</li><li><strong>多言語の崩れ防止とマップ視認性調整</strong>：上部バーの文字サイズ上限分離、トップ画面の 3 列固定グリッド化、比較表入力欄の縮小不具合修正、およびマップの文字比率と単一エリアモーダル幅を最適化しました。</li>",
  "const.pill.m_taste_scene.single": "恋人のいない子", // [TEMP]
  "const.pill.m_taste_scene.single.desc": "恋人のいない女の子を好み、相手が恋人持ちと知ると手を引く",
  "tab2.man.power_tip_v14": "下宿人の強さ区分（ver 0.14 実測では初期能力が 50 固定のため、変更しても 4 能力を自動上書きしません）", // [TEMP]
  "tab2.add_man.badge_count": "👥 現下宿人 {cur} / {max}",
  "tab2.add_man.badge_house": "🏠 屋敷空き {n}",
  "tab2.add_man.badge_nagaya": "🏘️ 長屋空き {n}",
  "tab2.add_man.house_tip": "屋敷は room_1 から入居するヒロインを避けるため room_5 → room_1 の逆順で割り当てます",
  "tab2.add_man.nagaya_tip": "長屋 1～5 号室（nagaya_room_1 → 5）。プレイヤーはヒロインを直接長屋へ入居させられないため下宿人用に活用できます",
  "tab2.add_man.zone_tip": "追加する下宿人の割り当て先エリアを選択",
  "tab2.add_man.zone_auto": "🏠 屋敷優先（満室時は長屋）",
  "tab2.add_man.zone_house": "🏠 屋敷 room5→1（空 {n}）",
  "tab2.add_man.zone_nagaya": "🏘️ 長屋 1→5 号室（空 {n}）",
  "tab2.add_man.mode_tip": "新規下宿人の初期プリセット（標準初期値またはタイプ別ランダム生成）",
  "tab2.add_man.mode_default": "📌 標準初期パネル",
  "tab2.add_man.btn_add": "➕ 下宿人を追加 [実験]",
  "tab2.add_man.btn_tip": "空き部屋へ下宿人を 1 人追加し、men_seq・全ヒロイン初期関係・敵対テーブルを自動同期します",
  "tab2.add_man.err_max_men": "現下宿人が上限（{max} 人）に達しています。",
  "tab2.add_man.err_no_room": "屋敷・長屋ともに空き部屋がありません。先にマップで部屋を空けてください。",
  "tab2.add_man.err_no_house": "屋敷の 1～5 号室が満室です。「長屋」を選ぶか屋敷の部屋を空けてください。",
  "tab2.add_man.err_no_nagaya": "長屋の 1～5 号室が満室です。「屋敷」を選ぶか長屋の部屋を空けてください。",
  "tab2.add_man.housing_note": "💡 [実験] 屋敷は room_5 → room_1 の逆順で配室（room_1 から入るヒロインと競合回避）。長屋 1～5 号室への配室も可能です（長屋住みの下宿人がヒロインを招いた場合のみ入居可）。追加時に men_seq と全関係データを自動同期します。",
  "tab2.add_man.added_msg": "✓ 下宿人「{name}」({key}) を {room} へ追加し、men_seq = {seq} と全ヒロイン初期関係を同期しました。",
  "tab2.add_man.modal_title": "➕ 下宿人の追加・今回追加分の管理 [実験]",
  "tab2.add_man.btn_open_modal_tip": "下宿人追加ウィンドウを開く（空き室指定・名前指定・今回追加分の削除が可能）",
  "tab2.add_man.lbl_name": "名前（任意）",
  "tab2.add_man.name_tip": "空欄の場合は現在言語の名前プールから重複なしで自動命名します",
  "tab2.add_man.name_ph": "空欄でランダム命名",
  "tab2.add_man.lbl_room": "入居部屋 / エリア",
  "tab2.add_man.grp_auto": "空き部屋へ自動配室",
  "tab2.add_man.grp_house_rooms": "屋敷の空き室を指定（room_5 → room_1）",
  "tab2.add_man.grp_nagaya_rooms": "長屋の空き室を指定（1 → 5 号室）",
  "tab2.add_man.lbl_mode": "初期パネル / タイプ",
  "tab2.add_man.btn_confirm_add": "➕ 下宿人を追加する",
  "tab2.add_man.session_title": "🆕 今回エディタで追加した下宿人（{n}）",
  "tab2.add_man.session_hint": "今回の編集セッションで追加した下宿人のみ安全に削除できます（全関係・敵対・men_seq を同期戻し）。元セーブ既存の下宿人は破損防止のため削除不可です。",
  "tab2.add_man.session_empty": "今回追加した下宿人はまだいません。",
  "tab2.add_man.btn_del_short": "🗑️ 削除",
  "tab2.add_man.btn_del_tip": "今回追加した下宿人を安全に削除（既存下宿人は削除不可）",
  "tab2.add_man.confirm_del": "今回追加した下宿人「{name}」({key}｜{room}) を削除しますか？\n関連する全ヒロインとの関係・敵対データと men_seq も同時に元へ戻します。",
  "tab2.add_man.removed_msg": "🗑️ 今回追加した下宿人「{name}」({key}) を削除し、men_seq を {seq} へ同期しました。",
  "modal.adv.hero_ask_off": "再確認オフ (ask_off)",
  "modal.adv.hero_ask_off_tip": "ver 0.14 で「淫乱／服従」への変化を断り、以後確認しなくなった項目一覧（削除すると再度確認が出ます）",

  // 通用
  "common.unknown": "不明",
  "common.unclear": "不明",
  "common.none": "なし",
  "common.revert_to": "初期値に戻す：{val}",
  "common.revert_group": "このグループを初期状態に戻す",
  "common.param_prefix": "内部パラメータ：{param}",

  // 角色通用狀態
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
  "stat.size": "サイズ",
  "stat.cum_speed": "射精の早さ",

  // 關係卡片常用標籤
  "rel.relation": "関係",
  "rel.flags": "関係フラグ",
  "rel.flags_tip": "クリックで関係フラグを展開／折りたたむ",
  "rel.f2pc_aff": "{name} ➔ 主人公 好感",
  "rel.f2pc_mood": "{name} ➔ 主人公 機嫌",
  "rel.f2m_aff": "{name} ➔ 彼 好感",
  "rel.f2m_mood": "{name} ➔ 彼 機嫌",
  "rel.m2f_aff": "彼 ➔ {name} 好感",
  "rel.her_aff_to_pc": "主人公への好感度",
  "rel.her_mood_to_pc": "主人公への機嫌",
  "rel.her_aff_to_him": "彼への好感度",
  "rel.her_mood_to_him": "彼への機嫌",
  "rel.him_aff_to_her": "彼から彼女への好感度",
  "rel.man_to_her_aff": "【{name}】への好感度",
  "rel.her_to_man_aff": "【{name}】から彼への好感度",
  "rel.her_to_man_mood": "【{name}】から彼への機嫌",
  "rel.her_attitude_to_him": "【{name}】から彼への態度",
  "rel.loneliness": "寂しさ", // [ORIG]
  "rel.dev": "開発度",
  "rel.avoid_until": "怯え/回避期限",
  "rel.lend_level": "貸し出し許可",

  // 按鈕列共用文字
  "btn.assets": "🎒 所持品・屋敷",
  "btn.map": "🗺️ マップ",
  "btn.dates": "📅 デート ({n})",
  "btn.intel": "🕵️ 把握情報 ({n})",
  "btn.advanced": "🧪 詳細パラメータ",
  "btn.hero_design": "🎛️ 性格設定",
  "btn.man_design": "🎛️ 特性設定",

  // 醉意與狀態徽章
  "drunk.0": "しらふ",
  "drunk.1": "軽酔い", // [ORIG]
  "drunk.2": "深酔い", // [ORIG]
  "drunk.3": "泥酔", // [ORIG]
  "drunk.other": "泥酔/その他 ({val}) [元の値]",
  "badge.preg": "🤰 妊娠 {days} 日 ({father})",
  "badge.danger_today": "🔥 危険日",
  "badge.danger_rem": "あと {days} 日",
  "badge.uncalibrated": "位相:{phase} · ",
  "badge.uncalibrated_tag": "未設定",
  "badge.uncalibrated_tip": "危険日の基準が未設定です。クリックして設定",

  // 通用補充
  "common.none_unknown": "なし / 不明",
  "common.pc_default": "主人公",
  "common.raw_val": "{val} [元の値]",
  "common.close": "✕ 閉じる",
  "common.modal_title_default": "ウィンドウ",
  "common.yes": "はい",
  "common.no": "いいえ",

  // 首頁工具列與標題 (index.html)
  "app.page_title": "ふしだら幻想郷生活 — セーブエディタ v4",
  "app.brand_title": "ふしだら幻想郷生活 テスト体験版 — セーブエディタ v4",
  "app.brand_sub_tip": "項目名にカーソルを合わせるとセーブデータの英語パラメータを確認できます",
  "app.load_save": "📂 セーブ読込 (save_*.json)",
  "app.export_save": "💾 セーブ出力",
  "app.export_filename_tip": "出力ファイル名を直接変更できます",
  "app.revert_all": "↺ すべて元に戻す",
  "app.meta_empty": "ファイル未読込（クリックまたは JSON をドラッグ＆ドロップ）",

  // 五大主分頁 (index.html)
  "nav.overview": "📊 状態・関係一覧",
  "nav.dynamic": "👤 キャラ個別編集",
  "nav.compare": "🎛️ キャラ設定・募集管理",
  "nav.audit": "📜 経歴・弱み・ログ監査",
  "nav.world": "🗺️ マップ配置・システム設定",
  "nav.collection": "🔮 記憶の宝珠・写真庫",

  // 子分頁導覽 (main.js)
  "sub.rel_matrix": "💞 男女関係一覧マトリクス",
  "sub.same_sex_matrix": "👭 同性・敵対マトリクス",
  "sub.status_board": "📋 キャラ動的状態一覧",
  "sub.same_sex_overview": "👭 同性・敵対一覧",
  "sub.rel_graph": "🕸️ 関係図 (SVG)",
  "sub.stats_charts": "🏆 戦況ランク・推移",
  "sub.men_matrix": "🧑 同居人特性デザイン表",
  "sub.hero_matrix": "🎀 ヒロイン性格デザイン表",
  "sub.recruits": "📋 紹介所の募集候補",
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

  // 系統提示與確認視窗 (main.js)
  "msg.json_parse_err": "JSON の解析に失敗しました。ファイル形式を確認してください：\n{err}",
  "msg.confirm_revert_all": "すべての変更を破棄し、読み込み時の初期状態に戻しますか？",
  "msg.confirm_lang_reload": "言語を切り替えるためページを再読み込みします。\n未出力の編集内容は失われますがよろしいですか？",

  // modal_assets.js（道具與屋敷裝修）
  "modal.assets.title": "🎒 所持品・プレゼント庫 & 🏠 屋敷の改装",
  "modal.assets.note": "💡 <strong>ヒント</strong>：一部アイテム（カメラ、マスターキー等）は <strong>1</strong> 個あれば永続使用できます。プレゼント名にカーソルを合わせると好みのヒロインが表示されます。",
  "modal.assets.cat_drug": "💊 薬",
  "modal.assets.cat_tool": "🔧 道具",
  "modal.assets.cat_gift": "🎁 プレゼント（ホバーで好みの対象を表示）",
  "modal.assets.fav_tip": "🎀 好みの対象：{names}｜内部パラメータ：pc.items.{id}",
  "modal.assets.estate_title": "🏠 屋敷の改装アップグレード (estate.upgrades)",
  "modal.assets.btn_all": "✨ すべて解放",
  "modal.assets.btn_clear": "クリア",
  "modal.assets.estate_hint": "🏅 <strong>称号・スキルポイント</strong>：「金の荷取像」「庭の大池と錦鯉」「屋敷の看板」は本来<strong>信用 A (80) 以上</strong>で購入可能となり、購入すると称号とスキルポイントを獲得できます。",
  "modal.assets.rank_a_tag": "{label} ★信用A称号",

  // modal_cycle.js（危險日定位）
  "modal.cycle.modal_title": "🩸 危険日の推定と基準合わせ（ファイル名別に一時保存）",
  "modal.cycle.card_title": "🩸 危険日の推定と基準合わせ（ファイル名別に一時保存）",
  "modal.cycle.status_ok": "✅ Day {day} を基準に設定済み（ブラウザに一時保存・セーブには書き込みません）。",
  "modal.cycle.status_none": "⚠️ 未設定（ゲーム内で妊娠していないヒロインの残り日数を合わせて「📍 基準を確定」を押してください）",
  "modal.cycle.hint_html": "<strong>現在の状態</strong>：{status}<br><strong>① 基準合わせ（セーブ変更なし）</strong>：ゲーム内の未妊娠ヒロインの危険日表示に合わせて「📍 基準を確定」を押すと、全画面の推定日数が同期されます。<br><strong>② 危険日の変更（セーブ書換）</strong>：基準確定後、下のプルダウンを変更すると <code>cycle_phase</code> が自動逆算されます。",
  "modal.cycle.in_game_prefix": "ゲーム内表示：",
  "modal.cycle.opt_0": "0日 (今日が危険日)",
  "modal.cycle.opt_0_fire": "🔥 0日 (危険日)",
  "modal.cycle.opt_rem": "危険日まであと {n} 日",
  "modal.cycle.btn_lock": "📍 基準を確定",
  "modal.cycle.btn_clear": "基準をクリア",
  "modal.cycle.phase_badge": "位相: {val}",
  "modal.cycle.phase_tip_ok": "読み取り専用（基準設定済）：左のプルダウンから残り日数を調整してください",
  "modal.cycle.phase_tip_none": "読み取り専用（基準未設定）：先に基準を確定してから調整してください",

  // modal_dates.js（約會計畫）
  "modal.dates.title": "📅 【{name}】デート予定管理",
  "modal.dates.summary": "💡 現在 <strong>{n}</strong> 件のデート予定があります（今日は Day {day}）。日時・相手の変更や追加・キャンセルが可能です。",
  "modal.dates.btn_add": "➕ デート予定を追加",
  "modal.dates.empty": "現在予定されているデートはありません。",
  "modal.dates.th_day": "予定日",
  "modal.dates.th_slot": "時間帯",
  "modal.dates.th_with": "相手",
  "modal.dates.th_met": "合流済",
  "modal.dates.th_act": "操作",
  "modal.dates.btn_cancel": "🗑️ キャンセル",

  // 情報彈窗 (openKnowledgeModal)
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

  // modal_evidence.js（懷孕認知與證據鏈校準）
  "modal.ev.title": "🧪 [実験的] 【{name}】妊娠の認識 (believes) と危険日証拠チェーン調整",
  "modal.ev.inferred_html": "<br>📅 <strong>推定受精日</strong>：現在 Day {curDay}・妊娠 {pregDays} 日目 → <strong>Day {conceivedDay}</strong> 前後に受精したと推定されます（その前後の危険日・性交ログを優先的に確認してください）。",
  "modal.ev.hint_html": "💡 <strong><code>believes</code> が <code>unknown</code> に戻るのを防ぐ</strong>：「🔗 証拠チェーンを補完」を押すと、<code>danger_log</code> と <code>sexlog.aware</code> に指定相手の生中出し証拠を書き込み、他候補の危険日記録を除外します。{inferred}",
  "modal.ev.opt_empty": "なし / 空",
  "modal.ev.opt_unknown": "❓ unknown (不明)",
  "modal.ev.lbl_by": "実の父親 (by)：",
  "modal.ev.lbl_believes": "認識している父親 (believes)：",
  "modal.ev.btn_sync": "🔗 「認識している父親」に合わせて証拠を補完",
  "modal.ev.alert_pick_actor": "先に「認識している父親 (believes)」から具体的なキャラクターを選択してください。",
  "modal.ev.alert_synced": "【{hero}】に対し、【{actor}】の危険日生中出し証拠チェーンを補完しました。",
  "modal.ev.dlog_header": "📋 危険日性交の判定ログ (self.danger_log — 計 {n} 件)：",
  "modal.ev.dlog_empty": "(記録なし)",
  "modal.ev.dlog_chip": "Day {day} ｜ {actor} ｜ 手段: <code>{way}</code> ｜ 自覚: {aware} ",
  "modal.ev.dlog_del_tip": "この危険日ログを削除",

  // modal_advanced.js（進階與待驗證參數）
  "modal.adv.banner_html": "🧪 <strong>実験的・未検証パラメータ</strong>：{text}",
  "modal.adv.banner_default": "以下の項目には挙動未検証のものが含まれます。変更前に元のセーブをバックアップしてください。",
  "modal.adv.title": "🧪 【{name}】詳細・未検証パラメータ",

  // 主角進階
  "modal.adv.pc_banner": "主人公の体格、称号、過去経験数、特殊装置の状態などを含みます。",
  "modal.adv.pc_card_extra": "👤 主人公の追加ステータス",
  "modal.adv.pc_build": "体格",
  "modal.adv.pc_build_tip": "一般的な値：medium など",
  "modal.adv.pc_title": "現在の称号",
  "modal.adv.pc_title_tip": "デフォルト：landlord",
  "modal.adv.pc_skip_days": "スキップ日数設定",
  "modal.adv.pc_companion": "同行中キャラ",
  "modal.adv.pc_companion_tip": "現在同行しているキャラクターID",
  "modal.adv.pc_companion_mode": "同行モード",
  "modal.adv.pc_exp_count": "過去の経験回数",
  "modal.adv.pc_exp_partners": "過去の経験人数",
  "modal.adv.pc_card_noncon": "🌀 催眠・特殊装置 (pack.noncon)",
  "modal.adv.pc_hypno_cast": "催眠使用済み",
  "modal.adv.pc_dev_owned": "装置所持",
  "modal.adv.pc_dev_stage": "装置段階",
  "modal.adv.pc_dev_full": "装置最大",

  // 女角進階
  "modal.adv.hero_banner": "把握済みの好みプレゼント、服装・泥酔フラグ、催眠深度、各相手ごとの詳細カウントを含みます。",
  "modal.adv.hero_card_self": "🎀 【{name}】自身の詳細ステータス",
  "modal.adv.cloth_normal": "通常服", // [TEMP]
  "modal.adv.cloth_underwear": "下着", // [TEMP]
  "modal.adv.cloth_nude": "全裸", // [TEMP]
  "modal.adv.hero_fav_known": "把握済みの好みプレゼント",
  "modal.adv.hero_fav_known_tip": "会話で聞き出した好みのプレゼント記録",
  "modal.adv.hero_clothing": "服装状態",
  "modal.adv.hero_drunk_asleep": "泥酔して就寝",
  "modal.adv.hero_solo_checked": "単独判定",
  "modal.adv.hero_solo_checked_tip": "solo_checked：行動後に true へ変化。現時間帯の単独イベント判定済みフラグと推測",
  "modal.adv.hero_met_today": "本日面会済み",
  "modal.adv.hero_company_today": "本日同伴あり",
  "modal.adv.hero_resident_since": "入居開始日",
  "modal.adv.hero_resident_since_tip": "-1 は未入居",
  "modal.adv.hypno": "催眠状態", // [TEMP]
  "modal.adv.hypno_depth": "催眠深度",
  "modal.adv.sleep_drug": "睡眠薬効果中", // [TEMP]
  "modal.adv.hero_card_sides": "💞 相手別関係の詳細カウント",
  "modal.adv.hero_sides_empty": "関係データがありません。",
  "modal.adv.side_date_count": "デート回数",
  "modal.adv.side_together_count": "一緒に過ごした回数",
  "modal.adv.side_jealous_days": "嫉妬日数",
  "modal.adv.side_atone_days": "謝罪・償い日数",
  "modal.adv.side_low_mood_days": "機嫌低下日数",
  "modal.adv.side_mood_block_days": "機嫌固定日数",
  "modal.adv.side_assaults": "記憶している強要回数",
  "modal.adv.side_coercions": "記憶している脅迫回数",
  "modal.adv.side_clear_tip": "0 にするとネガティブな記憶を消去しやすくなります",
  "modal.adv.hero_lodge_with": "同棲中の男キャラ",
  "modal.adv.hero_lodge_with_tip": "男キャラの部屋へ移り住んだ際に紐づくID（own_roomsとは別管理）",
  "modal.adv.hero_body_lean": "体の傾倒先",
  "modal.adv.hero_body_lean_tip": "体が馴染み傾倒している相手（NTR／専用エンド判定に関連）",
  "modal.adv.hero_card_counts": "📊 後天素質カウント・痕跡・報告予定",
  "modal.adv.tc_orgasms": "累計絶頂回数",
  "modal.adv.tc_creampies": "累計中出し回数",
  "modal.adv.tc_creampies_tip": "実測で5回達成すると後天素質「中出し好き」が解放されます",
  "modal.adv.tc_cheats": "累計浮気回数",
  "modal.adv.tc_paid_sex": "金銭取引回数",
  "modal.adv.tc_reports_man": "事後報告回数",
  "modal.adv.tc_tip": "後天素質の解放条件に使われる累計カウンター",
  "modal.adv.hero_mark": "キスマーク／痕跡",
  "modal.adv.hero_mark_tip": "行為の痕跡を残した相手と日付。消去すると目撃状態もリセットされます",
  "modal.adv.btn_clear_mark": "🧹 痕跡を消去",
  "modal.adv.hero_mark_seen": "痕跡を目撃済み",
  "modal.adv.hero_report_due": "事後報告の予約",
  "modal.adv.hero_report_due_tip": "翌日以降に昨夜の出来事を報告しに来る予約イベント",
  "modal.adv.btn_cancel_report": "✕ 予約を取消",
  "modal.adv.side_was_lover": "元恋人",
  "modal.adv.side_was_lover_tip": "実測では男キャラとの交際・破局で自動ONになりません（主人公ルート専用または特定イベント用と推測）",
  "modal.adv.side_surpass_count": "恋人超え回数",
  "modal.adv.side_surpass_tip": "恋人の最高満足度を上回った累計回数",
  "modal.adv.side_faint_count": "累計気絶回数",
  "modal.adv.side_waver_to": "心変わり先の相手",
  "modal.adv.side_waver_to_tip": "関係が「心変わり (wavering)」の際に惹かれている対象",
  "modal.adv.side_how": "恋人成立の経緯",
  "modal.adv.side_how_tip": "主な値：straight（通常告白）、stole（略奪）",
  "modal.adv.side_ex_reason": "破局理由",
  "modal.adv.side_ex_reason_tip": "主な値：cheated（浮気による破局）、dumped（振られた）。空にすると記録を消去可能",
  "modal.adv.side_accepted": "公認／黙認済みヒロイン",
  "modal.adv.side_accepted_tip": "相手との同時交際を黙認した他ヒロイン一覧（ON時に accept_how: smooth を同期）",

  // 男角進階
  "modal.adv.man_banner": "同居人の指示残り日数（手を引かせる／狙わせる）、麻痺・催眠フラグ、行動カウントを含みます。",
  "modal.adv.man_card_cmd": "🎯 指示・行動カウント",
  "modal.adv.man_hands_off_id": "手を引かせる対象",
  "modal.adv.man_hands_off_days": "手を引かせる残り日数",
  "modal.adv.man_steer_id": "狙わせる対象",
  "modal.adv.man_steer_days": "狙わせる残り日数",
  "modal.adv.man_today": "本日の注目ヒロイン",
  "modal.adv.man_idle_slots": "待機スロット数",
  "modal.adv.man_since_day": "入居開始日",
  "modal.adv.man_card_status": "💊 異常・薬効ステータス",
  "modal.adv.man_numbed_day": "麻痺日数",
  "modal.adv.man_numbed_day_tip": "-1 はなし",
  "modal.adv.man_gone": "屋敷から退去済み",
  "modal.adv.man_gone_ro_tip": "読み取り専用：ゲーム内の退去処理で管理されるため、上限や部屋整合性維持のため手動変更は無効です",

  // tab_1_dynamic.js — 關係矩陣與同性矩陣
  "tab1.rel_matrix.title": "💞 男女関係一覧マトリクス（キャラ名クリックで個別編集へ）",
  "tab1.rel_matrix.btn_anchor": "📍 Day {day} 基準設定済",
  "tab1.rel_matrix.btn_cal": "🩸 危険日を設定",
  "tab1.rel_matrix.uncal_banner": "⚠️ <strong>注意</strong>：このセーブは危険日の基準が未設定のため、現在は生の <code>cycle_phase</code> 値のみ表示しています（右上の「🩸 危険日を設定」または各ヒロイン画面から設定可能）。",
  "tab1.rel_matrix.th_hero": "ヒロイン ＼ 相手",
  "tab1.rel_matrix.owed_tag": "借金{val}",
  "tab1.rel.public_suffix": " (公認)",
  "tab1.rel.secret_suffix": " (秘密)",
  "tab1.rel.hate_deep": "嫌悪", // [ORIG]
  "tab1.rel.hate_mild": "反感", // [ORIG]
  "tab1.rel.dir_m2f": "男→女:",
  "tab1.rel.dir_f2m": "女→男:",
  "tab1.rel.tag_avoid": "😨 怯え({days}日)",
  "tab1.rel.tag_public": "公認", // [ORIG]
  "tab1.rel.tag_was_lover": "元恋人",
  "tab1.rel.tag_disdain": "軽蔑",
  "tab1.rel.tag_foul": "約束違反",
  "tab1.rel.tag_cheat_open": "浮気露見",
  "tab1.rel.tag_confessed": "告白済",
  "tab1.rel.tag_dumped": "振られた", // [ORIG]
  "tab1.samesex.hero_title": "👭 ヒロイン同士の親密度マトリクス（変更は双方向に自動同期）",
  "tab1.samesex.men_title": "⚔️ 同居人 ↔ 主人公の好感度・自身の機嫌・同居人間の敵対値",
  "tab1.samesex.th_man": "同居人 ＼ 関係項目",
  "tab1.samesex.th_flags": "状態タグ",
  "tab1.samesex.th_mood": "自身の機嫌",
  "tab1.samesex.th_aff_pc": "【{name}】への好感",
  "tab1.samesex.th_hos": "【{name}】への敵対値",
  "tab1.samesex.flag_ntr": "自然NTR",
  "tab1.samesex.flag_gave_up": "諦め済",
  "tab1.samesex.flag_sedated": "鎮静中",

  // tab_1_dynamic.js — 主角頁
  "tab1.pc.card_title": "👤 {name} — 能力・資産管理",
  "tab1.pc.condoms_tip": "携帯数（0になると使用不可。自室に戻ると自動で2に補充）",
  "tab1.pc.rel_card_title": "🎀 【{name}】から主人公への関係",
  "tab1.pc.loneliness_tip": "恋人の心変わり（揺らぎ）に影響。会う・一緒に過ごす・添い寝で減少（ヒロイン画面と同期）",

  // tab_1_dynamic.js — 女角頁
  "tab1.hero.card_title": "🎀 {name} — 動的ステータス・素質",
  "tab1.hero.design_modal_title": "🎛️ 【{name}】先天性格・先天素質設定",
  "tab1.hero.ro_empty": "なし / 未設定 (空)",
  "tab1.hero.ro_unknown": "❓ unknown (不明)",
  "tab1.hero.ro_tip": "読み取り専用：個別変更は「🧪 詳細パラメータ」、自動同期付き設定は右上の「🧪 シナリオ」をご利用ください",
  "tab1.hero.detected_talent": "{id} [セーブ検出]",
  "tab1.hero.money_daily": "所持金 (毎日固定 +{inc})",
  "tab1.hero.finance_btn_owed": "所持金 {money} / 借金 {owed} ▸",
  "tab1.hero.finance_btn": "所持金 {money} ▸",
  "tab1.hero.finance_tip": "クリックで所持金・借金・本日の未払い設定を展開／折りたたむ",
  "tab1.hero.owed_lbl": "累積借金",
  "tab1.hero.owed_tip": "借金や生活費の未払いで累積した合計額",
  "tab1.hero.unpaid_lbl": "本日の未払い生活費",
  "tab1.hero.unpaid_tip": "当日の朝に支払えなかった生活費の不足分",
  "tab1.hero.btn_cal_danger": "📍 危険日基準を設定",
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
  "tab1.hero.btn_open_ev": "🧪 【{name}】妊娠認識・証拠チェーン調整を開く",
  "tab1.hero.self_flags_toggle": "現在状態を切替",
  "tab1.hero.parts_btn": "口{ms} {m} / 胸{bs} {b} / 秘所{ps} {p}",
  "tab1.hero.parts_tip": "クリックで口・胸・秘所の開発度と敏感素質を展開／折りたたむ（★は敏感所持）",
  "tab1.hero.parts_sens_lbl": "開発敏感素質",
  "tab1.hero.parts_lbl": "部位開発度 Lv",
  "tab1.hero.parts_mouth": "口の開発度 Lv",
  "tab1.hero.parts_breast": "胸の開発度 Lv",
  "tab1.hero.parts_pussy": "秘所の開発度 Lv",
  "tab1.hero.lbl_finance": "収支・借金",
  "tab1.hero.lbl_fertility": "妊娠のしやすさ", // [ORIG]
  "tab1.hero.lbl_danger_cal": "危険日調整 (基準設定済)",
  "tab1.hero.lbl_cycle_phase": "周期位相",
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
  "tab1.hero.btn_intel": "👁️ 弱み/目撃: {n}",
  "tab1.hero.intel_unknown": "不明なイベント",
  "tab1.hero.intel_tip": "情報源：{src}｜内部パラメータ：{actor} → {about} [{kind}]",
  "tab1.hero.btn_del_intel": "消去",

  // tab_1_dynamic.js — 男角頁
  "tab1.man.card_title": "🧑 {name} — 動的ステータス・目標",
  "tab1.man.design_modal_title": "🎛️ 【{name}】特性・能力・素質設定",
  "tab1.man.lbl_fav": "本命", // [ORIG]
  "tab1.man.lbl_target": "現在の目標",
  "tab1.man.tip_owed": "部屋を借りていて家賃が不足した際に累積する帳簿上の借金",
  "tab1.man.finance_tip": "クリックで所持金・借金設定を展開／折りたたむ",
  "tab1.man.tip_drunk": "酔っている時に他人が近くにいると秘密の関係を漏らしやすくなります",
  "tab1.man.lbl_flags": "状態タグ",
  "tab1.man.flags_tip": "クリックで同居人の状態タグを展開／折りたたむ",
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
  "tab1.man.her_attitude_btn": "好感 {aff} / 機嫌 {mood} ▸",
  "tab1.man.her_attitude_tip": "クリックで彼女から彼への好感度・機嫌を展開／折りたたむ",
  "tab1.gone_modal.title": "🚪 退去済み男キャラの履歴データ ({n} 名)",
  "tab1.gone_modal.hint": "💡 以下の男キャラは幻想郷を去っています (gone: true)。履歴のみ保持され、関係表・デザイン表・マップには表示されません。",
  "tab1.hero.btn_gone_rels": "🚪 退去済み関係 ({n})",
  "tab1.hero.gone_rels_title": "🚪 【{name}】と退去済み男キャラの関係履歴 ({n} 名)",

  // tab_4_rules.js — 系統規則、債務與殘留清理
  "tab4.rules.card_save_info": "🕒 セーブ情報・バージョン・乱数シード",
  "tab4.rules.save_info_hint": "⚠️ 警告：version はゲーム本体と一致させる必要があります（ver 0.13 は 45、ver 0.12 は 41）。不用意に変更しないでください。",
  "tab4.rules.saved_at": "保存日時",
  "tab4.rules.version": "⚠️ セーブバージョン",
  "tab4.rules.version_tip": "警告：ver 0.13 は 45、ver 0.12 は 41",
  "tab4.rules.day": "現在の日数",
  "tab4.rules.slot": "現在の時間帯",
  "tab4.rules.tick": "時間帯内の行動数",
  "tab4.rules.tick_tip": "同じ時間帯に実行した行動回数。増えるほど他NPCの交流・関係が進みやすい",
  "tab1.pc.ap_tip": "初期上限 5。体力上限のランクが1上がるごとに+1（E:5 / D:6 / C:7 / B:8 / A:9 / S:10）",
  "tab1.pc.stamina_max_tip": "200ごとにランク上昇し行動力上限が増加（E:1000 / D:1200 / C:1400 / B:1600 / A:1800 / S:2000）",
  "tab1.pc.charm_tip": "好感度上昇・告白・入居勧誘に影響（20ごと：E×0.6 / D×0.8 / C×1.0 / B×1.2 / A×1.4 / S×1.6）",
  "tab1.pc.stealth_tip": "覗き・夜這い・浮気の隠蔽に影響（開錠率：E:25% / D:50% / C:75% / B~S:100%）",
  "tab1.pc.skill_tip": "相手の快感倍率（20ごと：E×0.8 / D×1.0 / C×1.2 / B×1.4 / A×1.6 / S×1.8）と、マッサージ時の各部位許可率に影響",
  "tab1.pc.trust_tip": "入居勧誘・評判操作の効果に影響（20ごと：E×1.0 / D×1.1 / C×1.2 / B×1.3 / A×1.4 / S×1.5）",
  "tab4.rules.rng_seed": "乱数シード",
  "tab4.rules.rng_seed_tip": "進行に応じて変化します（参考値）",
  "tab4.rules.rng_state": "乱数ステート",
  "tab4.rules.rng_state_tip": "乱数生成器の内部状態",
  "tab4.rules.card_rules": "⚖️ ゲーム規則設定",
  "tab4.rules.rule_flags": "ルール切替 (複数選択)",
  "tab4.rules.ap_free": "行動力消費なし",
  "tab4.rules.stamina_free": "体力消費なし",
  "tab4.rules.orb_days": "宝珠の保持日数",
  "tab4.rules.difficulty": "難易度",
  "tab4.rules.judge": "成否判定モード",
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
  "tab4.rules.men_log_tip": "同居人の行動ログを消去",

  // tab_2_design.js — 角色人設、對比總表與招募設計
  "tab2.talent.on": "✓ 所持",
  "tab2.talent.off": "— 未所持",
  "tab2.jump_char_tip": "クリックで個別編集へ移動",

  // 單角設計彈窗
  "tab2.hero_modal.hint": "💡 【{name}】の先天性格と先天素質を直接調整できます。閉じると元の関係画面に戻ります。",
  "tab2.hero_modal.btn_all": "📊 全ヒロイン横断比較表へ切替 ↗",
  "tab2.hero_modal.card_traits": "🧠 【{name}】9大性格パラメータ・体質",
  "tab2.hero_modal.card_talents": "✨ 【{name}】先天素質スイッチ",
  "tab2.hero_modal.lbl_talents": "先天素質 (複数選択・ホバーで効果表示)",
  "tab2.man_modal.hint": "💡 【{name}】のタイプ・4大能力・性格4軸・素質を直接調整できます。閉じると元の関係画面に戻ります。",
  "tab2.man_modal.btn_all": "📊 全同居人横断比較表へ切替 ↗",
  "tab2.man_modal.card_base": "📌 【{name}】基本設定・4大能力",
  "tab2.man_modal.card_axes": "🎭 性格4軸・素質",
  "tab2.man_modal.lbl_talents": "所持素質 (複数選択・ホバーで効果表示)",

  // 女角個性維度標籤
  "tab2.trait.fertility": "妊娠のしやすさ", // [ORIG]
  "tab2.trait.fertility_tip": "妊娠確率に影響します",
  "tab2.trait.sociability": "人付き合い", // [ORIG]
  "tab2.trait.chastity": "貞操観念", // [ORIG]
  "tab2.trait.fickleness": "惚れっぽさ", // [ORIG]
  "tab2.trait.jealousy": "嫉妬深さ", // [ORIG]
  "tab2.trait.initiative": "積極性", // [ORIG]
  "tab2.trait.sensitivity": "感じやすさ", // [ORIG]
  "tab2.trait.loneliness": "寂しがり", // [ORIG]
  "tab2.trait.libido": "性欲の強さ", // [ORIG]
  "tab2.trait.shyness": "羞恥心", // [ORIG]

  // 男角基礎與四軸標籤
  "tab2.man.pattern": "タイプ",
  "tab2.man.pattern_tip": "初期の性格テンプレートと行動傾向を決定します",
  "tab2.man.power": "強さ",
  "tab2.man.power_tip": "説得力・腕力・アプローチ傾向を決定（この表で変更すると4大能力も 10/50/90/100 に連動）",
  "tab2.man.power_tip_short": "説得力・腕力・アプローチ傾向を決定",
  "tab2.man.size": "サイズ",
  "tab2.man.size_tip": "サイズ評価と開発時の負担に影響します",
  "tab2.man.cum_speed": "射精の早さ",
  "tab2.man.cum_speed_tip": "行為の持続時間の長さを決定します",
  "tab2.man.favorite": "本命", // [ORIG]
  "tab2.man.favorite_tip": "優先的に狙うヒロイン",
  "tab2.man.initiative": "積極性",
  "tab2.man.initiative_short": "積極",
  "tab2.man.money_short": "お金", // [ORIG]
  "tab2.man.eagerness": "積極性", // [ORIG]
  "tab2.man.eagerness_tip": "自分から話しかけたり誘ったりする積極度",
  "tab2.man.pushiness": "強引さ",
  "tab2.man.pushiness_tip": "断られた際の押し強さ・ゴム着用約束の遵守度",
  "tab2.man.roughness_tip": "前戯の長さやピストンの激しさ",
  "tab2.man.levity": "ノリ",
  "tab2.man.levity_tip": "けしかけ・3P・恋人貸し出しへの応じやすさ",

  // 全角色橫向對比總表
  "tab2.men_matrix.empty": "現在のセーブには同居人がいません。",
  "tab2.men_matrix.hint": "💡 各ボタンや素質名にカーソルを合わせると説明が表示されます。見出しのID（例：<code>man1</code>）をクリックすると個別編集へ移動します。",
  "tab2.men_matrix.th_item": "項目 ＼ キャラ",
  "tab2.men_matrix.sec_base": "📌 基本設定・4大ステータス",
  "tab2.men_matrix.row_stats": "ステータス微調整 & 所持金",
  "tab2.men_matrix.sec_axes": "🎭 性格4軸",
  "tab2.men_matrix.sec_talents": "✨ 同居人素質 (クリックで切替・ホバーで効果表示)",
  "tab2.hero_matrix.th_item": "性格・体質 ＼ ヒロイン",
  "tab2.hero_matrix.sec_traits": "🧠 9大性格パラメータ・妊娠しやすさ (クリックで切替)",
  "tab2.hero_matrix.sec_talents": "✨ ヒロイン先天素質スイッチ (クリックで切替)",

  // 仲介所候選人
  "tab2.recruits.title": "📋 職業紹介所の募集候補デザイン (現在 {n} 名)",
  "tab2.recruits.hint": "💡 項目名やボタンにカーソルを合わせると効果説明が表示されます。",
  "tab2.recruits.btn_add": "➕ デフォルト候補を追加",
  "tab2.recruits.default_name": "新人候補",
  "tab2.recruits.btn_remove": "🗑️ 削除",
  "tab2.recruits.card_title": "候補 #{idx}：{name}",
  "tab2.recruits.lbl_talents": "候補素質 (複数選択・ホバーで説明表示)",
  "tab2.recruits.name_pool": "ハル,マコ,レン,ソラ,リク,ユウ,カイ,ソウタ,ハルト,カナタ,ショウタ,ダイスケ,ケンタ,タクミ,リョウスケ,ケント,ユウト,イツキ,ツバサ,ハヤト,リツ,エイタ,ミナト,アサヒ,ナギ,サク,レイ,ツカサ,アオイ,カエデ",
  "tab2.recruits.mode_tip": "追加・再抽選時に使用するタイプ別の確率ルールを選択",
  "tab2.recruits.mode_random_arch": "🎲 ランダムタイプ（8種バランス）",
  "tab2.recruits.mode_chaos": "🌀 完全ランダム（カオス）",
  "tab2.recruits.arch.naive": "🌱 純朴・誠実タイプ",
  "tab2.recruits.arch.chara": "🥂 チャラ男・女たらしタイプ",
  "tab2.recruits.arch.pushy": "🔥 強引・オラオラタイプ",
  "tab2.recruits.arch.femboy": "🎀 穏やか男の娘タイプ",
  "tab2.recruits.arch.futanari": "⚡ ふたなり積極タイプ",
  "tab2.recruits.arch.ntr_specialist": "😈 寝取り・寝取らせ特化",
  "tab2.recruits.arch.grower": "📈 成長ポテンシャル型",
  "tab2.recruits.arch.sugar_daddy": "💰 穏健パトロン型（金で買う）",
  "tab2.recruits.allow_high_risk": "高リスク素質を含む (夜這い/酒/脅迫)",
  "tab2.recruits.allow_high_risk_tip": "有効にすると night_raid / ply_drink / blackmail が抽選対象になります。好感度が大きく低下し嫌い状態 (≤-40) になりやすいため注意",
  "tab2.recruits.btn_reroll": "🎲 再抽選",
  "tab2.recruits.btn_reroll_tip": "名前を維持したまま、選択中のモードでパラメータと素質を再抽選します",
  "tab2.recruits.btn_reroll_name_tip": "パラメータと素質を維持したまま名前のみ再抽選（重複なし循環）",
  "tab2.recruits.tag_customized": "✏️ カスタム",
  "tab2.recruits.dup_badge": "⚠️ 名前重複",
  "tab2.recruits.dup_tip": "重複対象：{who}",
  "tab2.recruits.dup_pc": "主人公と重複",
  "tab2.recruits.dup_man": "同居人「{name}」と重複",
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

  // blueprint_manager.js（角色純淨範本與整包備份）
  "bp.starter.tech_master": "🔧 高技巧・低体力（テクニシャン）",
  "bp.starter.stamina_tank": "💪 魅力ゼロ・高体力（スロースターター）",
  "bp.starter.stealth_pro": "🕶️ 高隠密ステルス（覗き・夜這い特化）",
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
  "bp.man_modal_title": "📋 【{name}】男キャラテンプレート",
  "bp.man_modal_hint": "💡 【{name}】の基本設定・4大能力・素質をテンプレートとして保存・適用できます。",
  "bp.recruit_modal_title": "📋 候補【{name}】男キャラテンプレート",
  "bp.recruit_modal_hint": "💡 この候補を男キャラテンプレートとして保存、または保存済み／セーブのテンプレートを適用できます（募集候補には4大能力がないため自動変換されます）。",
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
  "bp.preview.th_item": "項目",
  "bp.preview.th_cur": "現在",
  "bp.preview.th_bp": "テンプレート",
  "bp.preview.talents": "素質の変化",
  "bp.preview.no_talents": "（なし）",
  "bp.preview.empty": "プレビューできるテンプレートがありません",

  // tab_4_map.js — 視覺地圖與住房調度
  "tab4.map.no_chars_zone": "このエリアにキャラなし",
  "tab4.map.btn_to_world": "🗺️ 幻想郷全体マップへ切替",
  "tab4.map.page_title": "🗺️ 幻想郷全体マップ・居住割り当て",
  "tab4.map.cols_btn": "{n} 列",
  "tab4.map.btn_residents": "🏠 住人の入居 / 退去管理",
  "tab4.map.modal_residents_title": "🏠 屋敷・長屋の住人 入居 / 退去管理",
  "tab4.map.legend_html": "💡 <strong>状態アイコン</strong>：<code>💕</code>性交中 ｜ <code>❤️</code>デート中 ｜ <code>💤</code>就寝/鎮静 ｜ <code>🛁</code>入浴中 ｜ <code>💓</code>自慰中 ｜ <code>👙</code>全裸 ｜ <code>🍺1~3</code>酔い段階 ｜ <code>🔮</code>宝珠 ｜ <code>📷</code>盗撮カメラ（上部の全体マップをクリックすると該当エリアへスクロールします）。",
  "tab4.map.modal_map_title": "🗺️ 幻想郷マップ＆屋敷・長屋見取り図（現在地・自室割り当て）",
  "tab4.map.modal_hint_zone": "💡 現在エリアの詳細見取り図を表示中。右下のボタンから全体マップへ切り替えられます。",
  "tab4.map.modal_hint_world": "💡 全体マップ上のエリアをクリックすると、そのエリアの詳細見取り図を表示します。",
  "tab4.map.sleep_btn_tip": "この部屋の永住者設定または退去処理",
  "tab4.map.modal_room_title": "🏠 【{title}】住人・自室設定",
  "tab4.map.residents_bar": "住人：{names}",
  "tab4.map.move_placeholder": "🚶 移動...",
  "tab4.map.grp_pc": "👤 主人公",
  "tab4.map.grp_hero": "🎀 ヒロイン",
  "tab4.map.grp_man": "🧑 同居人",
  "tab4.map.room_modal_hint": "【{title} ({id})】の住人割り当てや「退去」を行います。",
  "tab4.map.hero_res_since": "<strong>{name}</strong>（Day {day} から入居）",
  "tab4.map.btn_checkout": "🚪 退去させる",
  "tab4.map.man_res_lbl": "<strong>{name}</strong>（同居人）",
  "tab4.map.btn_unset_room": "🚪 自室を解除",
  "tab4.map.lodge_suffix": "{name}(同棲)",
  "tab4.map.hero_lodge_lbl": "<strong>{name}</strong>（【{man}】と同棲中）",
  "tab4.map.btn_unlodge": "💔 同棲解除",
  "tab4.map.mgr_lodge_room": "💕 【{man}】の部屋で同棲中（{room}）",
  "tab4.map.mgr_lodge_noroom": "💕 同棲相手：【{man}】（自室なし）",
  "tab4.map.room_empty": "現在この部屋を自室にしているキャラはいません。",
  "tab4.map.btn_assign": "➕ この部屋へ入居させる",
  "tab4.map.th_char": "キャラ",
  "tab4.map.th_own_room": "現在の自室",
  "tab4.map.th_checkout": "退去操作",

  // tab_3_history.js — 通用
  "tab3.need_save": "先にメインセーブ (save_*.json) を読み込んでください。",
  "tab3.btn_expand": "▸ 展開",
  "tab3.btn_collapse": "▾ 折りたたむ",
  "tab3.btn_delete": "🗑️ 削除",
  "tab3.day_slot": "Day {day} ({slot})",

  // tab_3_history.js — 親密明細與懷孕證據鏈
  "tab3.sex.pick_hero": "🎀 性交履歴を監査・編集するヒロインを選択",
  "tab3.sex.ev_title": "🧪 [実験的] 【{name}】妊娠認識 (believes) と危険日証拠チェーン調整",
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

  // tab_3_history.js — 把柄與流言庫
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

  // tab_3_history.js — 用藥與薰香歷史
  "tab3.drug.title": "💊 薬・お香の使用履歴 (pc.drug_log — 計 {n} 件)",
  "tab3.drug.btn_clear": "🗑️ 使用履歴をすべて消去",
  "tab3.drug.confirm_clear": "計 {n} 件の薬・お香の使用履歴をすべて消去しますか？",
  "tab3.drug.empty": "薬やお香の使用履歴はありません。",
  "tab3.drug.unknown": "不明な薬",
  "tab3.drug.via_incense": "お香",
  "tab3.drug.via_direct": "直接投与",
  "tab3.drug.row_html": "<span class=\"badge-day\">{daySlot}</span> 対象：<strong>{actor}</strong> ｜ 薬：<code>{drug}</code> ｜ 経路：{via}",

  // tab_3_history.js — 關係演變年表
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

  // tab_3_history.js — 已觸發台詞圖鑑
  "tab3.dlg.title": "📖 既読セリフ・イベントテキスト図鑑 (計 {n} 件)",
  "tab3.dlg.btn_add_rule": "➕ キーワード条件を追加",
  "tab3.dlg.btn_clear": "🗑️ セリフ図鑑を消去",
  "tab3.dlg.clear_tip": "flags.text_days を空にします（ファイル軽量化・既読リセット）",
  "tab3.dlg.confirm_clear": "計 {n} 件の既読セリフ記録 (flags.text_days) をすべて消去しますか？",
  "tab3.dlg.logic_and": "AND (すべて含む)",
  "tab3.dlg.logic_or": "OR (いずれか含む)",
  "tab3.dlg.logic_not": "NOT (含まない)",
  "tab3.dlg.kw_placeholder": "キーワード #{idx} を入力（例：キス、危ない日、{man}）...",

  // tab_5_collection.js — 記憶寶珠庫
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
  "tab5.orb.btn_edit": "✏️ パラメータ・セリフを編集",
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

  // tab_5_collection.js — 照片與偷拍相簿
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
  "tab5.photo.title": "📷 写真・盗撮アルバム (pc.photos — 計 {n} 枚)",
  "tab5.photo.btn_clear": "🗑️ 写真をすべて消去",
  "tab5.photo.confirm_clear": "計 {n} 枚の写真をすべて消去しますか？",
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
  "tab5.photo.spy_title": "📹 その他盗撮一時記録 (pc.spy_shots — 計 {n} 枚)",
  "tab5.photo.btn_clear_spy": "🗑️ 一時記録を消去",
  "tab5.photo.confirm_clear_spy": "計 {n} 枚の盗撮一時記録をすべて消去しますか？",
  "tab5.photo.spy_empty": "盗撮一時記録はありません。",

  // map_data.js — 7 大區域
  "map.zone.forest": "🌲 魔法の森", // [ORIG]
  "map.zone.mountain": "⛰️ 妖怪の山", // [ORIG]
  "map.zone.house": "🏯 屋敷", // [ORIG]
  "map.zone.scarlet": "🏰 紅魔館", // [ORIG]
  "map.zone.nagaya": "🏘️ 長屋", // [ORIG]
  "map.zone.shrine": "⛩️ 博麗神社", // [ORIG]
  "map.zone.village": "🏮 人里", // [ORIG]

  // map_data.js — 房間名稱
  "map.room.forest_path": "森の小道", // [ORIG]
  "map.room.forest_mushroom": "茸の群生地", // [ORIG]
  "map.room.forest_marisa": "霧雨魔法店", // [ORIG]
  "map.room.forest_alice": "アリスの家", // [ORIG]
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
  "map.room.village_school": "寺子屋", // [ORIG]
  "map.room.village_market": "にとりの商店", // [ORIG]
  "map.room.village_backshop": "路地裏の店", // [ORIG]
  "map.room.village_street": "表通り", // [ORIG]
  "map.room.village_agency": "口入れ屋", // [ORIG]
  "map.room.village_bamboo": "竹林", // [ORIG]
  "map.room.village_inn": "連れ込み宿", // [ORIG]

  // map_data.js — 房間特殊備註
  "map.note.room_4": "ゲーム v0.13 の見取り図では「空き部屋5」と表示される場合があります（内部IDは room_4）",
  "map.note.room_5": "ゲーム v0.13 の見取り図では「空き部屋4」と表示される場合があります（内部IDは room_5）",

  // PILL_OPTIONS — 男角模板與能力
  "const.pill.pattern.naive": "純朴な男", // [ORIG]
  "const.pill.pattern.naive.desc": "実直な性格で、序盤の積極性は低め",
  "const.pill.pattern.chara": "チャラ男", // [ORIG]
  "const.pill.pattern.chara.desc": "軽くて外向的、ナンパや会話が得意",
  "const.pill.pattern.pushy": "強引な男", // [ORIG]
  "const.pill.pattern.pushy.desc": "強引な性格で、押し強く迫りやすい",
  "const.pill.pattern.femboy": "男の娘", // [ORIG]
  "const.pill.pattern.femboy.desc": "中性的な外見の男の娘",
  "const.pill.pattern.futanari": "ふたなり", // [ORIG]
  "const.pill.pattern.futanari.desc": "ふたなり体質",
  "const.pill.power.weak": "弱", // [ORIG]
  "const.pill.power.weak.desc": "説得も強要も苦手で、腕力は主人公より弱い",
  "const.pill.power.mid": "中", // [ORIG]
  "const.pill.power.mid.desc": "説得力・腕力ともに主人公と同等",
  "const.pill.power.strong": "強", // [ORIG]
  "const.pill.power.strong.desc": "説得が得意で主人公の恋人にも早く手を出す",
  "const.pill.power.strongest": "最強", // [ORIG]
  "const.pill.power.strongest.desc": "主人公の目の前でも平気で口説き、初日から恋人を狙う",
  "const.pill.size.tiny": "極小", // [ORIG]
  "const.pill.size.tiny.desc": "極小サイズ：挿入しやすく痛みが出にくい",
  "const.pill.size.small": "小さめ", // [ORIG]
  "const.pill.size.small.desc": "小さめサイズ：負担が少なめ",
  "const.pill.size.large": "大きい", // [ORIG]
  "const.pill.size.large.desc": "大きめサイズ：快感と負担がともに高い",
  "const.pill.size.huge": "特大", // [ORIG]
  "const.pill.size.huge.desc": "特大サイズ：初体験は痛みやすいが、開発後の快感が非常に高い",
  "const.pill.cum_speed.early": "早漏", // [ORIG]
  "const.pill.cum_speed.early.desc": "行為がすぐ終わる",
  "const.pill.cum_speed.normal": "普通", // [ORIG]
  "const.pill.cum_speed.normal.desc": "標準的な持続力",
  "const.pill.cum_speed.late": "遅漏", // [ORIG]
  "const.pill.cum_speed.late.desc": "長く続き、相手が何度も絶頂しやすい",
  "const.pill.favorite.reimu": "霊夢", // [ORIG]
  "const.pill.favorite.reimu.desc": "博麗霊夢を優先的に狙う",
  "const.pill.favorite.marisa": "魔理沙", // [ORIG]
  "const.pill.favorite.marisa.desc": "霧雨魔理沙を優先的に狙う",
  "const.pill.favorite.sanae": "早苗", // [ORIG]
  "const.pill.favorite.sanae.desc": "東風谷早苗を優先的に狙う",
  "const.pill.favorite.sakuya": "咲夜", // [ORIG]
  "const.pill.favorite.sakuya.desc": "十六夜咲夜を優先的に狙う",
  "const.pill.favorite.alice": "アリス", // [ORIG]
  "const.pill.favorite.alice.desc": "アリスを優先的に狙う",
  "const.pill.favorite.nitori": "にとり", // [ORIG]
  "const.pill.favorite.nitori.desc": "河城にとりを優先的に狙う",
  "const.pill.fertility.off": "オフ", // [ORIG]
  "const.pill.fertility.off.desc": "妊娠しない",
  "const.pill.fertility.low": "しにくい", // [ORIG]
  "const.pill.fertility.low.desc": "妊娠確率が低め",
  "const.pill.fertility.normal": "普通", // [ORIG]
  "const.pill.fertility.normal.desc": "標準的な妊娠確率",
  "const.pill.fertility.high": "しやすい", // [ORIG]
  "const.pill.fertility.high.desc": "妊娠確率が高め",
  "const.pill.fertility.certain": "確実", // [ORIG]
  "const.pill.fertility.certain.desc": "危険日の生中出しで確実に妊娠する",
  "const.pill.eagerness.shy": "控えめ", // [ORIG]
  "const.pill.eagerness.shy.desc": "自分からはあまり誘わず、少しずつ距離を縮める",
  "const.pill.eagerness.normal": "普通", // [ORIG]
  "const.pill.eagerness.normal.desc": "適度に会い、早めに誘いをかける",
  "const.pill.eagerness.eager": "がっつく", // [TEMP]
  "const.pill.eagerness.eager.desc": "頻繁に会いに行き、すぐに誘う",
  "const.pill.pushiness.yields": "引き下がる", // [TEMP]
  "const.pill.pushiness.yields.desc": "断られると引く。ゴムの約束も守る",
  "const.pill.pushiness.persists": "粘る", // [TEMP]
  "const.pill.pushiness.persists.desc": "体力があれば押し倒すことがあり、ゴムをこっそり外すことも",
  "const.pill.pushiness.forceful": "力ずく", // [TEMP]
  "const.pill.pushiness.forceful.desc": "断られても無理やり押し倒し、ゴムも付けない",
  "const.pill.roughness.gentle": "優しい", // [TEMP]
  "const.pill.roughness.normal": "普通", // [ORIG]
  "const.pill.roughness.rough": "激しい", // [TEMP]
  "const.pill.levity.stiff": "堅い (30%)", // [TEMP]
  "const.pill.levity.stiff.desc": "けしかけや3Pに乗りにくく、貸し出しは口まで",
  "const.pill.levity.normal": "普通 (50%)", // [TEMP]
  "const.pill.levity.normal.desc": "時々けしかけや3Pに乗り、貸し出しはゴム必須",
  "const.pill.levity.light": "軽い (80%)", // [TEMP]
  "const.pill.levity.light.desc": "けしかけや3Pに乗りやすく、貸し出しも制限なし",

  // PILL_OPTIONS — 女角九大個性維度
  "const.pill.h_sociability.aloof": "あんまり…", // [ORIG]
  "const.pill.h_sociability.aloof.desc": "自分からはあまり交流しない",
  "const.pill.h_sociability.reserved": "控えめ", // [ORIG]
  "const.pill.h_sociability.reserved.desc": "控えめで慎重な性格",
  "const.pill.h_sociability.sociable": "社交的", // [ORIG]
  "const.pill.h_sociability.sociable.desc": "みんなとの会話や交流が好き",
  "const.pill.h_sociability.outgoing": "コミュ強", // [ORIG]
  "const.pill.h_sociability.outgoing.desc": "社交性が非常に高く、すぐに打ち解ける",
  "const.pill.h_chastity.lover_only": "恋人だけ", // [ORIG]
  "const.pill.h_chastity.lover_only.desc": "正式な恋人としか関係を持たない",
  "const.pill.h_chastity.cautious": "慎重", // [ORIG]
  "const.pill.h_chastity.cautious.desc": "性行為に対して慎重",
  "const.pill.h_chastity.moody": "気分次第",
  "const.pill.h_chastity.moody.desc": "その場の機嫌や雰囲気次第で応じる",
  "const.pill.h_chastity.easy": "誰とでも", // [ORIG]
  "const.pill.h_chastity.easy.desc": "貞操観念が緩い（ゲーム内未表示の可能性あり）",
  "const.pill.h_fickleness.devoted": "一途", // [ORIG]
  "const.pill.h_fickleness.devoted.desc": "一途で、恋人がいると他人の告白を受けない",
  "const.pill.h_fickleness.careful": "慎重", // [ORIG]
  "const.pill.h_fickleness.careful.desc": "恋愛相手を慎重に選ぶ",
  "const.pill.h_fickleness.fickle": "移り気", // [ORIG]
  "const.pill.h_fickleness.fickle.desc": "他人に惹かれて心変わりしやすい",
  "const.pill.h_jealousy.easygoing": "おおらか", // [ORIG]
  "const.pill.h_jealousy.easygoing.desc": "おおらかで嫉妬しにくい",
  "const.pill.h_jealousy.jealous": "嫉妬深い", // [ORIG]
  "const.pill.h_jealousy.jealous.desc": "浮気を知ると大きく機嫌を損ねる",
  "const.pill.h_jealousy.possessive": "束縛", // [ORIG]
  "const.pill.h_jealousy.possessive.desc": "独占欲が非常に強い",
  "const.pill.h_initiative.passive": "受け身", // [ORIG]
  "const.pill.h_initiative.passive.desc": "相手からの誘いを待つ",
  "const.pill.h_initiative.modest": "控えめ", // [ORIG]
  "const.pill.h_initiative.modest.desc": "たまに自分から近づく",
  "const.pill.h_initiative.active": "積極的", // [ORIG]
  "const.pill.h_initiative.active.desc": "自分から誘ったり夜這いをかけたりする",
  "const.pill.h_sensitivity.slightly_dull": "やや鈍い", // [ORIG]
  "const.pill.h_sensitivity.slightly_dull.desc": "快感が溜まりにくい",
  "const.pill.h_sensitivity.sensitive": "敏感", // [ORIG]
  "const.pill.h_sensitivity.sensitive.desc": "体が敏感で快感・絶頂しやすい",
  "const.pill.h_loneliness.fine": "平気", // [ORIG]
  "const.pill.h_loneliness.fine.desc": "一人でも寂しさが溜まらない",
  "const.pill.h_loneliness.sometimes": "たまに", // [ORIG]
  "const.pill.h_loneliness.sometimes.desc": "たまに寂しさを感じる",
  "const.pill.h_loneliness.lonely": "寂しがり", // [ORIG]
  "const.pill.h_loneliness.lonely.desc": "寂しさを感じやすく、構ってほしがる",
  "const.pill.h_loneliness.needy": "構ってちゃん", // [ORIG]
  "const.pill.h_loneliness.needy.desc": "非常に寂しがりで、放置すると他人へ慰めを求める",
  "const.pill.h_libido.low": "控えめ", // [ORIG]
  "const.pill.h_libido.low.desc": "性欲の上昇が遅い",
  "const.pill.h_libido.modest": "控えめ", // [ORIG]
  "const.pill.h_libido.modest.desc": "標準的な性欲の上昇速度",
  "const.pill.h_libido.high": "絶倫", // [ORIG]
  "const.pill.h_libido.high.desc": "性欲が非常に強く、すぐに欲求不満になる",
  "const.pill.h_shyness.shy": "恥ずかしがり", // [ORIG]
  "const.pill.h_shyness.shy.desc": "恥ずかしがり屋で見られるのを嫌う",
  "const.pill.h_shyness.normal": "普通", // [ORIG]
  "const.pill.h_shyness.normal.desc": "標準的な羞恥心",
  "const.pill.h_shyness.bold": "大胆", // [ORIG]
  "const.pill.h_shyness.bold.desc": "大胆で見られたり露出したりするのに抵抗が少ない",

  // VERIFIED_OPTIONS — 下拉選單選項
  "const.opt.slot.early": "早朝", // [ORIG]
  "const.opt.slot.morning": "朝", // [ORIG]
  "const.opt.slot.noon": "昼", // [ORIG]
  "const.opt.slot.evening": "夕方", // [ORIG]
  "const.opt.slot.night": "夜", // [ORIG]
  "const.opt.slot.late": "深夜", // [ORIG]
  "const.opt.judge.difficulty": "難易度準拠", // [TEMP]
  "const.opt.judge.auto_success": "強制成功", // [TEMP]
  "const.opt.judge.auto_fail": "強制失敗", // [TEMP]
  "const.opt.difficulty.easy": "簡単", // [TEMP]
  "const.opt.difficulty.normal": "普通", // [ORIG]
  "const.opt.difficulty.hard": "難しい", // [TEMP]
  "const.opt.lend_level.all": "すべて許可", // [TEMP]
  "const.opt.lend_level.condom": "ゴム必須", // [TEMP]
  "const.opt.lend_level.mouth": "口のみ", // [TEMP]
  "const.opt.lend_level.none": "不許可", // [TEMP]
  "const.opt.relation.stranger": "知り合い", // [ORIG]
  "const.opt.relation.friend": "友人", // [ORIG]
  "const.opt.relation.crush": "片思い", // [ORIG]
  "const.opt.relation.lover": "恋人", // [ORIG]
  "const.opt.relation.wavering": "心変わり", // [ORIG]
  "const.opt.relation.quarrel": "喧嘩中", // [ORIG]
  "const.opt.relation.ex": "元恋人", // [ORIG]
  "const.opt.relation.hate": "苦手 / 嫌い", // [ORIG]
  "const.opt.relation.coerced": "脅迫中", // [ORIG]
  "const.opt.relation.submit": "服従", // [ORIG]
  "const.opt.target_heroine.empty": "目標なし (空)", // [TEMP]
  "const.opt.target_heroine.reimu": "霊夢", // [ORIG]
  "const.opt.target_heroine.marisa": "魔理沙", // [ORIG]
  "const.opt.target_heroine.sanae": "早苗", // [ORIG]
  "const.opt.target_heroine.sakuya": "咲夜", // [ORIG]
  "const.opt.target_heroine.alice": "アリス", // [ORIG]
  "const.opt.target_heroine.nitori": "にとり", // [ORIG]
  "const.opt.permanent_room.empty": "自室なし（外の自宅に住む）",
  "const.opt.permanent_room.room_1": "屋敷：空き部屋 1", // [ORIG]
  "const.opt.permanent_room.room_2": "屋敷：空き部屋 2", // [ORIG]
  "const.opt.permanent_room.room_3": "屋敷：空き部屋 3", // [ORIG]
  "const.opt.permanent_room.room_4": "屋敷：空き部屋 4", // [ORIG]
  "const.opt.permanent_room.room_5": "屋敷：空き部屋 5", // [ORIG]
  "const.opt.permanent_room.room_pc": "屋敷：自室", // [ORIG]
  "const.opt.permanent_room.nagaya_room_1": "長屋：一の間", // [ORIG]
  "const.opt.permanent_room.nagaya_room_2": "長屋：二の間", // [ORIG]
  "const.opt.permanent_room.nagaya_room_3": "長屋：三の間", // [ORIG]
  "const.opt.permanent_room.nagaya_room_4": "長屋：四の間", // [ORIG]
  "const.opt.permanent_room.nagaya_room_5": "長屋：五の間", // [ORIG]

  // REL_LABELS
  "const.rel.stranger": "知り合い", // [ORIG]
  "const.rel.friend": "友人", // [ORIG]
  "const.rel.crush": "片思い", // [ORIG]
  "const.rel.lover": "恋人", // [ORIG]
  "const.rel.wavering": "心変わり", // [ORIG]
  "const.rel.quarrel": "喧嘩中", // [ORIG]
  "const.rel.ex": "元恋人", // [ORIG]
  "const.rel.hate": "苦手 / 嫌い", // [ORIG]
  "const.rel.coerced": "脅迫中", // [ORIG]
  "const.rel.submit": "服従", // [ORIG]

  // VERIFIED_MEN_TALENTS
  "const.talent.men.night_raid": "夜這い", // [TEMP]
  "const.talent.men.night_raid.desc": "深夜に一人で眠るヒロインの部屋へ忍び込む",
  "const.talent.men.ply_drink": "酒を飲ませる", // [TEMP]
  "const.talent.men.ply_drink.desc": "夜に居間で酒を飲ませて酔わせ、自室へ連れ込む",
  "const.talent.men.blackmail": "脅迫", // [TEMP]
  "const.talent.men.blackmail.desc": "握った弱みを使ってヒロインを脅す",
  "const.talent.men.womanizer": "女たらし", // [ORIG]
  "const.talent.men.womanizer.desc": "攻略後、別の未攻略ヒロインへ目標を移す",
  "const.talent.men.buys_sex": "金で買う", // [ORIG]
  "const.talent.men.buys_sex.desc": "断られそうな時に金銭で誘う",
  "const.talent.men.ntr_hobby": "寝取り趣味", // [ORIG]
  "const.talent.men.ntr_hobby.desc": "主人公の恋人を貸してほしいと頼んでくる",
  "const.talent.men.lend_demand": "寝取らせ趣味", // [ORIG]
  "const.talent.men.lend_demand.desc": "自分の恋人を主人公に抱かせたがり、事後に感想を聞きたがる",
  "const.talent.men.leads": "責めたがり", // [ORIG]
  "const.talent.men.leads.desc": "自分が主導すると双方の快感が高まる",
  "const.talent.men.wants_led": "責められたい", // [ORIG]
  "const.talent.men.wants_led.desc": "女性主導だと快感が高まる",
  "const.talent.men.backs_off": "身を引く", // [ORIG]
  "const.talent.men.backs_off.desc": "相手に恋人がいると知ると身を引く",
  "const.talent.men.elope": "駆け落ち", // [ORIG]
  "const.talent.men.elope.desc": "恋人になったヒロインと屋敷から駆け落ちする",
  "const.talent.men.grow_charm": "人たらし", // [ORIG]
  "const.talent.men.grow_charm.desc": "魅力の成長速度が大きく上昇する",
  "const.talent.men.grow_stealth": "忍び足", // [ORIG]
  "const.talent.men.grow_stealth.desc": "隠密の成長速度が大きく上昇する",
  "const.talent.men.grow_vitality": "元気いっぱい", // [ORIG]
  "const.talent.men.grow_vitality.desc": "鍛錬時に体力上限が上がりやすい",
  "const.talent.men.grow_skill": "器用", // [ORIG]
  "const.talent.men.grow_skill.desc": "性技の成長速度が大きく上昇する",
  "const.talent.men.potent": "精が強い", // [ORIG]
  "const.talent.men.potent.desc": "射精量が多く、妊娠させやすい",

  // INNATE_HEROINE_TALENTS
  "const.talent.hero.money_weak": "お金に弱い", // [ORIG]
  "const.talent.hero.money_weak.desc": "お金に弱く、金銭絡みの誘いを断りにくい",
  "const.talent.hero.drinker": "酒好き", // [ORIG]
  "const.talent.hero.drinker.desc": "夜によく居間でお酒を飲む",
  "const.talent.hero.strong_drinker": "酒に強い", // [ORIG]
  "const.talent.hero.strong_drinker.desc": "酒に強く、酔いにくい",
  "const.talent.hero.flirty": "移り気", // [ORIG]
  "const.talent.hero.flirty.desc": "軽い誘いに乗りやすい",
  "const.talent.hero.night_owl": "夜更かし", // [ORIG]
  "const.talent.hero.night_owl.desc": "深夜によく出歩いている",
  "const.talent.hero.danger_heat": "危険日に昂る", // [ORIG]
  "const.talent.hero.danger_heat.desc": "危険日に性欲が高まりやすい",
  "const.talent.hero.guiltless": "罪悪感が薄い", // [ORIG]
  "const.talent.hero.guiltless.desc": "浮気しても罪悪感を抱きにくい",
  "const.talent.hero.temperamental": "気分屋", // [ORIG]
  "const.talent.hero.temperamental.desc": "機嫌の波が大きい",
  "const.talent.hero.dependent": "依存", // [ORIG]
  "const.talent.hero.dependent.desc": "依存心が強く甘えやすい",
  "const.talent.hero.crybaby": "泣き虫", // [ORIG]
  "const.talent.hero.crybaby.desc": "涙もろい",
  "const.talent.hero.shy_stranger": "人見知り", // [ORIG]
  "const.talent.hero.shy_stranger.desc": "初対面の相手への警戒心が強め",
  "const.talent.hero.cool": "冷静", // [ORIG]
  "const.talent.hero.cool.desc": "落ち着いた冷静な態度",
  "const.talent.hero.serious": "真面目", // [ORIG]
  "const.talent.hero.serious.desc": "真面目で几帳面な性格。昼間は持ち場を離れず、昼の誘いも断る",

  // ACQUIRED_HEROINE_TALENTS
  "const.talent.acq.sensitive_mouth": "口が敏感", // [ORIG]
  "const.talent.acq.sensitive_mouth.desc": "キスやフェラでの快感が大きく上昇",
  "const.talent.acq.sensitive_breast": "胸が敏感", // [ORIG]
  "const.talent.acq.sensitive_breast.desc": "胸への愛撫での快感が大きく上昇",
  "const.talent.acq.sensitive_pussy": "秘部が敏感", // [ORIG]
  "const.talent.acq.sensitive_pussy.desc": "指・クンニ・挿入での快感が大きく上昇",
  "const.talent.acq.lewd": "淫乱", // [ORIG]
  "const.talent.acq.lewd.desc": "性欲が一段強く、貞操観念が一段緩い。\n恋人でない相手にも自分から誘いやすく、無理やり押し倒されてもそのまま受け入れる。\n下宿人と寝た次の日、自分から話しに来ることがある", // [ORIG]
  "const.talent.acq.creampie_lover": "中出し好き", // [ORIG]
  "const.talent.acq.creampie_lover.desc": "中に出されるのを覚えてしまった。\n台詞が変わる", // [ORIG]
  "const.talent.acq.cheater": "浮気癖", // [ORIG]
  "const.talent.acq.cheater.desc": "恋人がいるのに何度も別の相手と寝た。\n恋人がいても誘いに乗りやすい", // [ORIG]
  "const.talent.acq.motherly": "母性", // [TEMP]
  "const.talent.acq.motherly.desc": "出産後に覚醒し、専用セリフが変化する",
  "const.talent.acq.tells_all": "話し好き", // [TEMP]
  "const.talent.acq.tells_all.desc": "翌日に昨夜の出来事を誰かへ話したがる",
  "const.talent.acq.exhibitionist": "露出癖", // [TEMP]
  "const.talent.acq.exhibitionist.desc": "露出や野外行為を好む",
  "const.talent.acq.milk": "母乳", // [TEMP]
  "const.talent.acq.milk.desc": "妊娠自覚日に獲得し、産後一定期間で消失する",
  "const.talent.acq.seducer": "誘惑", // [TEMP]
  "const.talent.acq.seducer.desc": "生活費を体で3回支払うと獲得し、朝に自ら体での支払いを提案することがある",
  "const.talent.acq.sells_body": "売春体質", // [TEMP]
  "const.talent.acq.sells_body.desc": "金銭取引 (paid_sex) を繰り返すと獲得（原版表記未確認）",

  // VERIFIED_UPGRADES
  "const.upgrade.peephole": "覗き穴", // [ORIG]
  "const.upgrade.secret_passage": "隠し通路", // [ORIG]
  "const.upgrade.big_bed": "大きな寝台", // [ORIG]
  "const.upgrade.liquor_shelf": "居間の酒棚", // [ORIG]
  "const.upgrade.kitchen": "台所と食堂の改装", // [ORIG]
  "const.upgrade.futon": "布団の新調", // [ORIG]
  "const.upgrade.kotatsu": "居間の炬燵", // [ORIG]
  "const.upgrade.tatami": "畳と障子の張り替え", // [ORIG]
  "const.upgrade.garden": "庭と玄関の手入れ", // [ORIG]
  "const.upgrade.roof": "屋根と雨戸の修繕", // [ORIG]
  "const.upgrade.lamp": "河童の灯り", // [ORIG]
  "const.upgrade.pump": "井戸の手押しポンプ", // [ORIG]
  "const.upgrade.bath": "お風呂の改装", // [ORIG]
  "const.upgrade.grand_bath": "檜の大浴場", // [ORIG]
  "const.upgrade.gold_statue": "金のにとり像", // [ORIG]
  "const.upgrade.koi_pond": "庭の大池と鯉", // [ORIG]
  "const.upgrade.signboard": "屋敷の看板", // [ORIG]

  // VERIFIED_ITEMS
  "const.item.vigor": "回復薬", // [ORIG]
  "const.item.sedative": "しびれ薬", // [ORIG]
  "const.item.aphro": "媚薬", // [ORIG]
  "const.item.ovul": "排卵誘発剤", // [ORIG]
  "const.item.forget": "忘れ薬", // [ORIG]
  "const.item.stamina": "強精剤", // [ORIG]
  "const.item.sleep": "睡眠薬", // [ORIG]
  "const.item.camera": "カメラ", // [ORIG]
  "const.item.spy_camera": "盗撮カメラ", // [ORIG]
  "const.item.master_key": "万能鍵", // [ORIG]
  "const.item.letter_paper": "便箋", // [ORIG]
  "const.item.sake": "酒", // [ORIG]
  "const.item.ring": "指輪", // [ORIG]
  "const.item.holed_condom": "穴あきゴム", // [ORIG]
  "const.item.aphro_incense": "媚薬の香", // [ORIG]
  "const.item.sleep_incense": "眠りの香", // [ORIG]
  "const.item.yokan": "羊羹", // [ORIG]
  "const.item.tea": "上等な緑茶", // [ORIG]
  "const.item.mushroom": "珍しい茸", // [ORIG]
  "const.item.book": "古書", // [ORIG]
  "const.item.manju": "饅頭", // [ORIG]
  "const.item.ribbon": "絹のリボン", // [ORIG]
  "const.item.black_tea": "舶来の紅茶", // [ORIG]
  "const.item.flowers": "花束", // [ORIG]
  "const.item.fine_sake": "上等な酒", // [ORIG]
  "const.item.aburaage": "油揚げ", // [ORIG]
  "const.item.cloth": "人形用の布", // [ORIG]
  "const.item.peach": "桃", // [ORIG]
  "const.item.bamboo_shoot": "筍", // [ORIG]
  "const.item.cucumber": "胡瓜", // [ORIG]
  "const.item.gear": "機械の部品", // [ORIG]
  "const.item.fish_small": "小さな魚", // [ORIG]
  "const.item.fish": "魚", // [ORIG]
  "const.item.fish_big": "大きい魚", // [ORIG]

  // HEROINE_NAMES / HEROINE_SHORT_NAMES
  "const.hero.full.reimu": "博麗霊夢", // [ORIG]
  "const.hero.full.marisa": "霧雨魔理沙", // [ORIG]
  "const.hero.full.sanae": "東風谷早苗", // [ORIG]
  "const.hero.full.sakuya": "十六夜咲夜", // [ORIG]
  "const.hero.full.alice": "アリス・マーガトロイド", // [ORIG]
  "const.hero.full.nitori": "河城にとり", // [ORIG]
  "const.hero.short.reimu": "霊夢", // [ORIG]
  "const.hero.short.marisa": "魔理沙", // [ORIG]
  "const.hero.short.sanae": "早苗", // [ORIG]
  "const.hero.short.sakuya": "咲夜", // [ORIG]
  "const.hero.short.alice": "アリス", // [ORIG]
  "const.hero.short.nitori": "にとり", // [ORIG]

  // FLAG_SPECS
  "const.flag.side.is_public": "公認", // [ORIG]
  "const.flag.side.is_public.tip": "is_public：公認の恋人関係（全員が知っている）",
  "const.flag.side.was_lover": "元恋人", // [TEMP]
  "const.flag.side.was_lover.tip": "was_lover：過去に交際していた",
  "const.flag.side.disdain": "軽蔑", // [TEMP]
  "const.flag.side.disdain.tip": "disdain：軽蔑・嫌悪フラグ",
  "const.flag.side.foul": "約束違反", // [TEMP]
  "const.flag.side.foul.tip": "foul：約束違反（無断中出しや騙し行為など）",
  "const.flag.side.cheat_open": "浮気露見", // [TEMP]
  "const.flag.side.cheat_open.tip": "cheat_open：浮気が双方の間で露見している",
  "const.flag.side.self_confessed": "自ら告白", // [TEMP]
  "const.flag.side.self_confessed.tip": "self_confessed：ヒロインが自ら恋人へ浮気を告白した",
  "const.flag.side.last_dumped": "振られた直後", // [TEMP]
  "const.flag.side.last_dumped.tip": "last_dumped：直近の破局で相手から振られた",
  "const.flag.hself.asleep": "就寝中", // [TEMP]
  "const.flag.hself.asleep.tip": "asleep：現在熟睡中（夜這い可能）",
  "const.flag.hself.solo": "自慰中", // [TEMP]
  "const.flag.hself.solo.tip": "solo：現在部屋で自慰をしている",
  "const.flag.hself.bathing_home": "入浴中", // [TEMP]
  "const.flag.hself.bathing_home.tip": "bathing_home：現在屋敷のお風呂に入浴中",
  "const.flag.hself.sleepless": "不眠", // [TEMP]
  "const.flag.hself.sleepless.tip": "sleepless：今夜は眠れずにいる",
  "const.flag.hpreg.known": "妊娠自覚済", // [TEMP]
  "const.flag.hpreg.known.tip": "known：本人が妊娠を自覚している（7日目に自動ON）",
  "const.flag.hpreg.told": "父親へ報告済", // [TEMP]
  "const.flag.hpreg.told.tip": "told：父親へ妊娠を伝えたかどうか",
  "const.flag.hpreg.forced": "強要による妊娠", // [TEMP]
  "const.flag.hpreg.forced.tip": "forced：強要行為によって妊娠した",
  "const.flag.hpreg.man_accepts_child": "認知済", // [TEMP]
  "const.flag.hpreg.man_accepts_child.tip": "man_accepts_child：男性側が子供の責任を引き受けた",
  "const.flag.man.natural_ntr": "自然NTR", // [TEMP]
  "const.flag.man.natural_ntr.tip": "natural_ntr：主人公の恋人に自ら手を出す",
  "const.flag.man.gave_up": "諦め済", // [TEMP]
  "const.flag.man.gave_up.tip": "gave_up：競争に敗れて身を引いた状態",
  "const.flag.man.sedated": "鎮静/昏睡中", // [TEMP]
  "const.flag.man.sedated.tip": "sedated：しびれ薬等で鎮静・昏睡状態",
  "const.flag.man.trained": "本日鍛錬済", // [TEMP]
  "const.flag.man.trained.tip": "trained：本日すでに鍛錬を行った",
  "const.flag.man.worked": "本日労働済", // [TEMP]
  "const.flag.man.worked.tip": "worked：本日すでに仕事へ出かけた",
  "const.flag.man.apology_tried": "謝罪試行済", // [TEMP]
  "const.flag.man.apology_tried.tip": "apology_tried：相手を怒らせた後に謝罪を試みた",

  // SPECIAL_EVENT_LABELS & SOURCE_LABELS
  "const.event.date": "デート", // [ORIG]
  "const.event.date_plan": "デート予定", // [TEMP]
  "const.event.sex": "性交", // [TEMP]
  "const.event.paid": "金銭取引", // [TEMP]
  "const.event.entered": "入室", // [TEMP]
  "const.event.lover": "恋人成立", // [TEMP]
  "const.event.exhibit": "露出行為", // [TEMP]
  "const.event.leverage": "弱み/脅迫", // [TEMP]
  "const.event.report": "報告/相談", // [TEMP]
  "const.event.trace": "事後の痕跡", // [TEMP]
  "const.event.broke_up": "破局", // [TEMP]
  "const.event.sneak": "忍び込み/夜這い", // [TEMP]
  "const.event.pregnancy": "妊娠情報", // [TEMP]
  "const.event.pregnant_look": "妊娠腹の目撃", // [TEMP]
  "const.event.kissed": "キス目撃", // [TEMP]
  "const.event.solo": "自慰現場", // [TEMP]
  "const.event.seen": "目撃", // [TEMP]
  "const.event.unknown": "不明な相手", // [TEMP]
  "const.event.cheat": "浮気現場", // [TEMP]
  "const.event.weird": "怪しい行動", // [TEMP]
  "const.source.seen": "直接目撃", // [TEMP]
  "const.source.told": "本人から聞いた", // [TEMP]
  "const.source.heard": "噂で聞いた", // [TEMP]
  "const.source.public": "公然の事実", // [TEMP]
  "const.source.suspect": "痕跡から疑念", // [TEMP]

  // 主分頁右側說明按鈕
  "nav.help": "📖 使い方 / について",

  // modal_help.js — 首頁引導與說明彈窗
  "help.btn_copied": "✅ パスをコピーしました！",
  "help.copy_fallback": "以下のセーブパスを手動でコピーしてください：",
  "help.modal.title": "📖 セーブエディタの使い方・更新履歴・関連リンク",
  "help.tab.guide": "📖 機能ガイド",
  "help.tab.changelog": "📝 更新履歴",
  "help.welcome.start_title": "📂 クイックスタート・セーブ場所",
  "help.welcome.start_desc": "上部の「<strong>セーブ読込</strong>」ボタンをクリックするか、<code>save_*.json</code>・<code>progress.json</code>・<code>orbs/*.json</code> をウィンドウにドラッグ＆ドロップして編集を開始できます。",
  "help.welcome.safety_hint": "🔒 <strong>プライバシーと安全</strong>：本ツールはブラウザ上のローカル環境のみで動作し、セーブデータを外部へ送信することはありません。編集前に必ず元データのバックアップをお取りください。",
  "help.welcome.feat_title": "✨ 主な機能ガイド",
  "help.welcome.feat_list_html": `
    <ul style="margin:0; padding-left:18px;">
      <li><strong>📊 状態・関係一覧</strong>：読み取り専用の状況ダッシュボード。動的状態一覧、SVG関係図、男女／同性ヒートマップ、戦況ランク・複数セーブ推移グラフを搭載。</li>
      <li><strong>👤 キャラ個別編集</strong>：主人公・ヒロイン・同居人の詳細編集（所持品・屋敷改装・デート・把握情報・詳細パラメータ）と右上の「<strong>🧪 シナリオ [実験]</strong>」。</li>
      <li><strong>🎛️ キャラ設定・募集管理</strong>：全キャラ横断比較表、キャラテンプレート (Blueprint) の保存・一括バックアップ、口入れ屋8タイプ別ランダム生成。</li>
      <li><strong>📜 経歴・弱み・ログ監査</strong>：性交履歴明細・危険日ログ、弱み・噂ライブラリ、薬の使用履歴、関係年表、既読セリフ図鑑。</li>
      <li><strong>🗺️ マップ配置・システム設定</strong>：幻想郷7エリアの視覚的移動・自室／同棲管理、危険日基準合わせ、借金・残留フラグ消去。</li>
      <li><strong>🔮 記憶の宝珠・写真庫</strong>：3層構造の記憶の宝珠編集（キャラ名一括置換対応）、撮影・盗撮写真アルバム。</li>
    </ul>
  `,
  "help.welcome.btn_open_guide": "📖 詳細な機能ガイドと更新履歴を見る",
  "help.link.demo": "⬇️ 体験版ダウンロード (Ci-en)",
  "help.link.prev_work": "🛒 前作『ルームシェア』購入 (DLsite)",
  "help.guide.content_html": `
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">💡 便利な操作ヒント・ショートカット</h3>
      <ul style="margin:0; padding-left:18px;">
        <li><strong>内部パラメータ確認</strong>：項目名・素質・プレゼント・称号にカーソルを合わせると、対応する内部キーや効果を確認できます。</li>
        <li><strong>個別・一括リセット</strong>：変更項目の右側に <code>↺</code> ボタンが表示され個別復元が可能。上部には「すべて元に戻す」もあります。</li>
        <li><strong>クイック移動・注目</strong>：各種一覧のキャラ名クリックで個別編集へ移動。SVG関係図では<strong>クリックで関連線を注目</strong>（<code>Esc</code>で解除）、<strong>ダブルクリックで編集画面</strong>へ移動します。</li>
        <li><strong>キーボードショートカット</strong>：数字キー <code>1</code>～<code>6</code> でメインタブ切替、<code>Q</code> / <code>E</code> でサブタブ循環切替、<code>Esc</code> でモーダルを閉じます。</li>
      </ul>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🏅 称号・心得（スキルツリー）＆ 🧪 シナリオ [実験]</h3>
      <p style="margin:0;">主人公画面の操作バーから「<strong>🏅 称号・心得</strong>」を開き、装備称号・解放状態・心得レベルを編集できます（残ポイント表示＋超過配点対応。屋敷5室満室や信用A改装の購入時に該当称号を自動解放）。「👤 キャラ個別編集」右上の「<strong>🧪 シナリオ [実験]</strong>」は全9種に対応し、差分プレビューと1回復元を備えています。</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🔍 2つのセーブ差分比較 ＆ 📈 複数セーブ推移グラフ</h3>
      <p style="margin:0;">「📜 経歴監査 ➔ <strong>🔍 セーブ差分比較</strong>」では編集中セーブがスロット B に入り、旧セーブをスロット A へドラッグするだけでカテゴリ複数選択・キャラ絞込・ノイズ除外・要約コピー・安全解除書き戻しが可能です。「🏆 戦況ランク・推移」下部では複数セーブの折れ線グラフを描画できます。</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">📋 テンプレート (Blueprint) と募集候補生成</h3>
      <p style="margin:0;">比較表や個別設定の「📋 テンプレ」から性格・素質を保存／差分プレビュー付きで適用でき、JSON での一括バックアップにも対応。口入れ屋の募集候補は8種の傾向別ランダム生成、名前重複チェック、セット保存が可能です。</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🩸 危険日基準合わせ & 🔮 記憶の宝珠3層保存</h3>
      <p style="margin:0;">危険日は未妊娠ヒロインのゲーム内表示に合わせて「📍 基準を確定」するとブラウザに一時保存されます（別ファイルや過去セーブ読込時は自動リセット）。宝珠は <code>save_*.json</code>・<code>progress.json</code>・<code>orbs/1_orb*.json</code> すべてを直接ドラッグ編集できます。</p>
    </div>
  `,
  "help.about.sec_game": "🎮 ゲーム紹介",
  "help.about.save_path_inline": "デフォルトのセーブパス：",

  // tab_0_overview.js（唯讀總覽與批次編輯）
  "ov.rel.title": "💞 男女関係ヒートマップ一覧（キャラ名クリックで個別編集へ）",
  "ov.rel.base_f2m": "🎀 女性関係カラー",
  "ov.rel.base_m2f": "🧑 男性好感カラー",
  "ov.rel.layer_both": "⇄ 双方向数値",
  "ov.rel.layer_fav_tgt": "★ 本命・目標",
  "ov.rel.layer_dev": "💗 開発度",
  "ov.rel.layer_full_flags": "🏷️ 詳細タグ",
  "ov.rel.tag_fav": "★ 本命",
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
  "ov.status.hero_title": "🎀 ヒロイン動的ステータス一覧（6 名）",
  "ov.status.man_title": "🧑 現在の同居人ステータス一覧",
  "ov.status.th_char": "キャラ",
  "ov.status.th_cycle": "周期 / 妊娠",
  "ov.status.th_room": "現在地",
  "ov.status.th_lone": "寂しさ", // [ORIG]
  "ov.status.th_lust": "性欲", // [ORIG]
  "ov.status.th_mood": "機嫌", // [ORIG]
  "ov.status.th_drunk": "酔い",
  "ov.status.th_finance": "所持金 / 借金",
  "ov.status.th_flags": "状態タグ",
  "ov.status.th_alerts": "異常・イベント通知",
  "ov.status.th_fav_target": "本命 / 目標",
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
  "ov.status.alert_intel": "🕵️ 情報 {n}",
  "ov.status.alert_dates": "📅 デート {n}",
  "ov.status.alert_held": "⚠️ 脅迫中",
  "ov.status.alert_hoff": "✋ 手引き({who} {d}d)",
  "ov.status.alert_steer": "🎯 狙い({who} {d}d)",
  "ov.status.open_map_tip": "クリックで現在エリアのマップを開く",
  "ov.samesex.title": "👭 ヒロイン親密度・同居人敵対ヒートマップ一覧",
  "ov.samesex.btn_batch": "✏️ 一括編集",
  "ov.samesex.hero_card": "🎀 ヒロイン同士の親密度",
  "ov.samesex.men_card": "⚔️ 同居人の機嫌・主人公好感・敵対値",
  "ov.samesex.modal_title": "✏️ 同性親密度・同居人敵対の一括編集",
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

  // 女角進階彈窗：父親同步鈕
  "modal.adv.btn_sync_believes": "🔗 同期",
  "modal.adv.sync_believes_tip": "「認識している父親」を直接変更すると日経過で不明に戻る場合があります。同期を押すと危険日・記憶ログを補完します",

  // tab_2_macros.js & scenario_macros.js（情境劇本巨集）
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
  "macro.desc.peace_reset": "同居人の敵対・脅迫、ヒロインの冷戦・失恋・痕跡、借金、部屋の残留物を一括クリアします。",
  "macro.lbl.heroine": "対象ヒロイン",
  "macro.lbl.target_actor": "対象キャラ",
  "macro.lbl.aff": "好感度",
  "macro.lbl.mood": "機嫌", // [ORIG]
  "macro.lover.is_public": "公認の恋人にする",
  "macro.lover.is_public_tip": "ONで全員の把握情報に公認恋人ログを同期します",
  "macro.lover.clear_neg": "ネガティブ状態・記憶を消去",
  "macro.lover.sync_housing": "同棲／入居も同時に設定",
  "macro.lover.pc_room": "入居させる屋敷の空き部屋",
  "macro.preg.conceived_day": "受精日 (conceived_day)",
  "macro.preg.conceived_tip": "既定では現在日数から逆算し Day 1 下限に丸めます（検証用に手動変更可）",
  "macro.preg.day1_warn": "⚠️ 現在 Day {curDay}（妊娠 {days} 日以下）のため、受精日と同期ログは安全のため Day 1 に丸めています（検証時は手動変更可）。",
  "macro.preg.add_milk": "「母乳 (milk)」素質も同時に付与",
  "macro.preg.add_milk_tip": "妊娠7日以上で自動ON（実測では主にセリフに影響、解除条件は未検証）",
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
  "macro.peace.men_hos": "全同居人の敵対値を0にし脅迫・強制指示を解除",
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
  "macro.eff.preg_sync": "Day {day} に【{hero} × {actor}】の危険日生中出しログと記憶を同期",
  "macro.eff.ntr_talents": "【{hero}】に「浮気癖」「中出し好き」後天素質を付与",
  "macro.eff.harem_accept": "{n} 名（{names}）に【{actor}】の相互黙認リスト (accepted / smooth) を設定",
  "macro.eff.harem_public": "{n} 組の公認恋人情報を全員へ同期",
  "macro.eff.pure_history": "【{hero}】の全相手の性交履歴・初体験・部位開発・痕跡・カウントを消去",
  "macro.eff.pure_factory": "【{hero}】の妊娠・後天素質・同棲・全相手との好感／関係もすべて初期状態へリセット",
  "macro.eff.peace_men": "全同居人の敵対値を0にし、脅迫・手引き・狙い指示を解除",
  "macro.eff.peace_hero": "全ヒロインの冷戦・失恋・痕跡・怯え・嫉妬・軽蔑・約束違反を消去",
  "macro.eff.peace_debts": "全ヒロイン・同居人の借金および本日の未払いを0にリセット",
  "macro.eff.peace_residuals": "部屋の残留お香 (incense) と使用済みゴム (used_condoms) を消去",

  // tab_0_graph.js（SVG 視覺化關係網）
  "ov.graph.title": "🕸️ 関係図（クリックで注目・ダブルクリックで編集）",
  "ov.graph.layout_rows": "⇕ 上下2列",
  "ov.graph.layout_circle": "⭕ 円形配置",
  "ov.graph.layout_hero_poly": "🎀 ヒロイン多角形",
  "ov.graph.layout_man_poly": "🧑 男キャラ多角形",
  "ov.graph.layer_romance": "💕 恋愛",
  "ov.graph.layer_social": "🤝 交情",
  "ov.graph.layer_past": "🕰️ 過去",
  "ov.graph.layer_hostility": "⚔️ 敵対 (≥50)",
  "ov.graph.layer_lean": "🔥 体傾倒",
  "ov.graph.layer_target": "🎯 目標",
  "ov.graph.layer_fav": "★ 本命",
  "ov.graph.include_pc": "👤 主人公を含む",
  "ov.graph.btn_clear_focus": "✕ 注目解除",
  "ov.graph.interact_hint": "線にホバーで詳細 · クリックで注目 · ダブルクリックで編集",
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
  "ov.graph.leg_friend": "友人 / 仲良し",
  "ov.graph.leg_ex": "元恋人 (長破線)",
  "ov.graph.leg_hos": "敵対≥50 (稲妻➔)",
  "ov.graph.leg_lean": "体傾倒 (桃波線➔)",
  "ov.graph.leg_target": "目標 (青破線➔)",
  "ov.graph.leg_fav": "男キャラ本命 (金点➔)",
  "ov.graph.focus_title": "🎯 【{name}】表示中レイヤーの関連一覧（計 {n} 本）",
  "ov.graph.btn_edit_char": "👤 このキャラを編集 ↗",
  "ov.graph.focus_empty": "現在有効なレイヤーにこのキャラの線はありません。",
  "ov.graph.focus_switch_tip": "クリックでこの相手へ注目を切替",

  // 成為戀人途徑 (sides.*.how) 與分手原因字典 (sides.*.ex_reason)
  "const.how.straight": "通常告白", // [TEMP]
  "const.how.stole": "略奪", // [TEMP]
  "const.how.back": "復縁", // [TEMP]
  "const.ex_reason.cheated": "浮気による破局", // [TEMP]
  "const.ex_reason.dumped": "振られた", // [ORIG]
  "const.ex_reason.mutual": "合意の破局", // [TEMP]
  "const.ex_reason.persuaded": "説得による破局", // [TEMP]
  "const.ex_reason.swayed": "心変わり", // [TEMP]
  "const.ex_reason.neglect": "放置・すれ違い", // [TEMP]
  "const.ex_reason.forced": "強要による破局", // [TEMP]
  "const.ex_reason.hypno": "催眠による破局", // [TEMP]

  // tab_0_graph.js 補充
  "ov.graph.mode_badge_hero": "🎀 専用ビュー：ヒロイン同士の親密度（他モードのレイヤー設定に影響しません）",
  "ov.graph.mode_badge_man": "🧑 専用ビュー：同居人同士の敵対値 ≥50（他モードのレイヤー設定に影響しません）",
  "ov.graph.leg_hos_mid": "敵対 中 (50–79)",
  "ov.graph.leg_hos_high": "敵対 高 (≥80)",
  "ov.graph.leg_m2pc": "主人公への好感",

  // tab_0_charts.js（戰況排行與趨勢）
  "ov.chart.kpi_sex": "総性交回数",
  "ov.chart.kpi_dates_sub": "累計デート {n} 回",
  "ov.chart.kpi_preg": "現在妊娠中",
  "ov.chart.kpi_children_sub": "累計出産 {n} 名",
  "ov.chart.kpi_ntr": "NTR / 心変わり警戒",
  "ov.chart.kpi_ntr_sub": "心変わり・恋人超え・体傾倒",
  "ov.chart.kpi_best": "最高満足度記録",
  "ov.chart.no_record": "記録なし",
  "ov.chart.empty_metric": "この指標の記録はまだありません。",
  "ov.chart.preg_title": "🤰 妊娠・血統・危険日中出しリスク一覧",
  "ov.chart.preg_days_prog": "妊娠 {d} / 14 日",
  "ov.chart.preg_mismatch": "⚠️ 父親の誤認 / 隠蔽",
  "ov.chart.preg_not_preg": "未妊娠",
  "ov.chart.preg_children_n": "出産 {n}",
  "ov.chart.preg_danger_n": "危険日中出し {n}",
  "ov.chart.preg_bloodline": "👶 累計出産・実父内訳",
  "ov.chart.preg_risk_rank": "💧 危険日生中出し累計ランク",
  "ov.chart.preg_unaware": "未自覚",
  "ov.chart.rivalry_title": "⚔️ ヒロイン争奪戦（リード中 vs. 挑戦者・NTR進捗）",
  "ov.chart.rivalry_empty": "現在目立った競争相手なし",
  "ov.chart.rivalry_surpass": "⚡ 恋人ベスト超え {n} 回",
  "ov.chart.rivalry_max_sat": "最高",
  "ov.chart.arena_title": "💪 男性陣アリーナ（主人公 vs. 同居人 実力・戦績比較）",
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
  "ov.chart.arena_th_best": "個人最高満足",
  "ov.chart.arena_power_pc": "魅{c} 技{s} 隠{st}",
  "ov.chart.arena_power_man": "魅{c} 技{s} 体{v} 隠{st}",
  "ov.chart.arena_counts_fmt": "{sex} / {cr} / {org} / {d}",
  "ov.chart.arena_ntr_fmt": "{ch} 回 / {fn} 回",
  "ov.chart.hero_bar_title": "🎀 ヒロイン別実績（相手内訳）",
  "ov.chart.parts_title": "💗 部位開発度 Lv（★は敏感所持）",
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
  "ov.chart.deep_title": "📊 ヒロイン性交詳細分析（通算累計）",
  "ov.chart.deep_m_nature": "行為の内訳",
  "ov.chart.deep_m_gap": "自覚ギャップ",
  "ov.chart.deep_m_quality": "陥落・質指標",
  "ov.chart.nat_normal": "通常合意",
  "ov.chart.nat_cheat": "浮気",
  "ov.chart.nat_unaware": "無自覚 (睡眠/泥酔)",
  "ov.chart.nat_forced": "強要", // [ORIG]
  "ov.chart.nat_paid": "金銭取引",
  "ov.chart.gap_th_sex": "性交 (実際 / 自覚)",
  "ov.chart.gap_th_creampie": "中出し (実際 / 自覚)",
  "ov.chart.gap_th_orgasms": "絶頂 (実際 / 自覚)",
  "ov.chart.gap_th_unaware": "無自覚の内訳",
  "ov.chart.gap_sleep_drunk": "睡眠 {s} / 泥酔 {d}",
  "ov.chart.gap_none": "差異なし",
  "ov.chart.qual_th_wanted": "中出し懇願 (割合%)",
  "ov.chart.qual_th_together": "同時絶頂",
  "ov.chart.qual_th_faints": "累計気絶",
  "ov.chart.qual_th_climax": "早 / 遅絶頂",
  "ov.chart.qual_th_confessed": "浮気告白済",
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
  "ov.chart.trend_m_men_hos": "⚔️ 同居人の平均敵対値",
  "ov.chart.trend_parse_err": "有効なセーブ JSON ではないためスキップしました：{files}",
  "ov.chart.trend_gran_all": "全データ",
  "ov.chart.trend_gran_slot": "同時間帯まとめ",
  "ov.chart.trend_gran_day": "日別最終",
  "ov.chart.trend_drawer_sum": "📦 {n} 件読込済（{range}）",
  "ov.chart.trend_drawer_shown": "{n} 点表示",
  "ov.chart.trend_drawer_open": "▾ 一覧を展開",
  "ov.chart.trend_drawer_close": "▴ 折りたたむ",
  "ov.chart.trend_leg_hint": "クリック切替・ダブルクリック単独表示",
  "ov.chart.trend_show_all": "↺ すべて表示",
  "ov.chart.trend_all_hidden": "すべての線が非表示です。上の凡例をクリックして再表示してください",
  "ov.chart.trend_gran_need_more": "現在の粒度では1点のみになるため、「全データ」や「同時間帯まとめ」へ切り替えるか別日のセーブを追加してください",

  // tab_3_diff.js & save_diff.js（雙存檔差異比對 — 純玩家摘要）
  "sub.save_diff": "🔍 セーブ差分比較",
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
  "diff.need_two_files": "📂 1～2 件の save_*.json をここまたは上のスロットへドラッグして、「旧セーブ A」と「新セーブ B」を読み込むと差分を解析します",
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
  "diff.sum.man_joined": "新同居人が入居",
  "diff.sum.intel_add": "把握情報が増加",
  "diff.sum.rumor_add": "人里の噂が発生",
  "diff.copy_header": "セーブ差分要約：{fileA} ➔ {fileB}",
  "diff.copy_time_fmt": "日時：{timeA} ➔ {timeB}｜表示 {n} 件",

  // v4.4 新增劇本與表單重置
  "macro.btn_reset_def": "↺ 既定値へ戻す",
  "macro.item.starter_boost": "💰 序盤資源・能力ブースト",
  "macro.item.all_residents": "🏠 ヒロイン全員入居",
  "macro.item.caught_drama": "⚡ 修羅場・浮気発覚",
  "macro.desc.starter_boost": "主人公の所持金・能力・体力上限・屋敷改装全解放・道具や薬の補充を一括設定します。",
  "macro.desc.all_residents": "選択したヒロインを屋敷の空き部屋へ順番に割り当てて入居扱いにします（即時移動・同棲解除にも対応）。",
  "macro.desc.caught_drama": "浮気目撃情報・露見フラグ・関係「喧嘩中／心変わり」・機嫌低下・男キャラ敵対100を一括構築します。",
  "macro.boost.money_on": "所持金を変更",
  "macro.boost.stats_on": "4能力・信用・体力上限を変更",
  "macro.boost.stat_val": "魅力 / 性技 / 隠密 / 信用",
  "macro.boost.stamina_max": "体力上限 (stamina_max)",
  "macro.boost.upgrades": "屋敷の改装をすべて解放",
  "macro.boost.tools": "基本道具を補充 (カメラ/盗撮/万能鍵/便箋/指輪)",
  "macro.boost.consumables": "薬・酒・お香を一括補充",
  "macro.boost.qty": "消耗品の最低保証数",
  "macro.eff.boost_upgrades": "未解放の屋敷改装 {n} 件を解放（全 {total} 件コンプリート）",
  "macro.eff.boost_tools": "基本道具の所持数を標準開始構成まで補充",
  "macro.eff.boost_consumables": "{n} 種類の薬・酒・お香の在庫を最低 {qty} 個まで補充",
  "macro.res.pick_heroines": "入居させるヒロイン",
  "macro.res.use_pc_room": "6人目を自室 (room_pc) に割り当てる",
  "macro.res.use_pc_room_tip": "空き部屋は5室のみ。ONで6人目を自室へ、OFFで1号室と相部屋にします",
  "macro.res.move_now": "割り当てた部屋へ今すぐ移動させる",
  "macro.res.clear_lodge": "男キャラとの同棲を解除する",
  "macro.eff.res_assign": "{n} 名のヒロインに屋敷の自室と入居日を設定",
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
  "macro.eff.unlock_good_landlord": "屋敷の空き部屋5室が満室になるため、称号「頼れる大家 (good_landlord)」を自動解放",

  // v4.4 跨版本提醒、懸停選單與進階新參數
  "ver.high_warn_html": "⚠️ <strong>高バージョンセーブ通知</strong>：読み込んだセーブは <code>Save v{ver}</code> で、本ツールの検証済み上限（v0.13 / Save v{maxVer}）より新しい形式です。編集前に必ずバックアップをお取りください。",
  "modal.adv.tc_body_paid": "体での生活費支払回数",
  "modal.adv.tc_public_orgasms": "露出・野外絶頂回数",
  "modal.adv.tc_forced": "強要された回数",
  "modal.adv.hero_talent_ask": "素質再判定クールダウン",
  "modal.adv.side_tiff_day": "直近の小揉め事日",
  "modal.adv.side_tiff_day_tip": "tiff_day：日常の小さな揉め事が発生した日（喧嘩中 quarrel とは別管理）",
  "modal.adv.side_hate_tier": "嫌悪段階",
  "modal.adv.side_hate_tier_tip": "hate_tier：重度の嫌悪段階（severe など）",

  // modal_help.js（更新日誌模組化）
  "help.changelog.current_badge": "現在バージョン",
  "help.changelog.older_toggle": "📜 過去の更新履歴を表示（全 {n} 件）",
  "help.changelog.v4_5.title": "🌐 v4.5 — 5言語対応・称号モーダル改善・更新履歴モジュール化",
  "help.changelog.v4_5_html": `<li><strong>簡体字中国語・韓国語 UI</strong> を追加：全画面を5言語対応（繁體中文／简体中文／日本語／English／한국어）へ拡張し、初回起動時のブラウザ言語自動判定および募集候補の名前プールも5言語に対応しました。</li>
<li><strong>🏅 称号・心得モーダル</strong>を改善：非日本語 UI 向けに、体験版 v0.13 の未翻訳仕様に合わせて実機照合用の日本語原名を維持している旨の案内を追加しました。</li>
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

  // modal_help.js（首頁非官方聲明與關於分頁）
  "help.tab.about": "🔗 ゲーム原作者・関連リンク",
  "help.about.game_intro_html": `<p style="margin:0 0 8px 0;">『ふしだら幻想郷ルームシェア』の続編として開発中の作品『ふしだら幻想郷生活』（テスト体験版）です。</p>
<p style="margin:0;">屋敷を拠点に幻想郷を巡り、出会ったキャラクターと働いたりデートしたりして交流を深め、仲良くなれば屋敷に招いて一緒に暮らせる生活シミュレーションゲームです。</p>`,
  "help.about.sec_links": "🔗 ゲーム原作者「{creator}」様 公式ページ・応援リンク",
  "help.about.disclaimer": "⚠️ 免責・権利表記：本ツールはゲーム原作者「大アザラシ帝国」様とは無関係の第三者が制作した非公式セーブエディタであり、個人の検証・バックアップ目的でのみご利用ください。通常プレイで生成されるセーブデータ（JSON）の観察・検証のみに基づいて作成されており、ゲーム本体の解析・逆コンパイルや内部データの抽出、ならびに画像・音声・シナリオ等のゲーム素材の収録・再配布は一切行っていません。本ツールおよび改変セーブに関する不具合・お問い合わせを原作者様へ送ることはお控えください。また、原作者様より公開停止や削除のご要請があった場合は、速やかに対応いたします。",

  // modal_help.js ＋ index.html（首頁細節與遊戲原作者稱呼統一）
  "help.btn_copy_path": "📋 ショートカットパスをコピー (%APPDATA%)",
  "help.welcome.path_label": "デフォルトのセーブパス（下のボタンでコピーし、エクスプローラーのアドレスバーに貼り付けて Enter で自動で開きます）：",
  "help.welcome.path_display": "実際の展開先（参考）：C:\\Users\\<ユーザー名>\\AppData\\Roaming\\Godot\\app_userdata\\GodotEra2\\alpha",
  "help.welcome.game_title": "🎮 ゲーム本編について：『ふしだら幻想郷生活』",
  "help.about.creator_line": "ゲーム原作者：{creator} 様（体験版のダウンロードや前作のご購入は下記公式ページよりお願いいたします）",
  "help.link.cien": "📰 ゲーム原作者 Ci-en ページ（更新情報）",
  "help.link.twitter": "𝕏 ゲーム原作者 X (Twitter) (@AzarashiEmpire)",
  "help.link.dlsite_region_note": "※ 一部地域からは DLsite の地域制限によりトップページへリダイレクトされる場合があります（前作の作品ID：RJ01730150）。",

  // index.html ＋ main.js（顯示與閱讀設定浮層）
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

  // 稱號與心得介面 (modal.titles.ui)
  "btn.titles": "🏅 称号・心得 ({spent}/{total})", // [UI]
  "btn.titles_tip": "使用 {spent} / 合計 {total} 点（残り {rem} 点）", // [UI]
  "modal.titles.title": "🏅 主人公の称号・心得（スキルツリー）管理", // [UI]
  "modal.titles.equipped_lbl": "装備中の称号：", // [UI]
  "modal.titles.pts_total": "合計 {total} 点（初期 1 + 称号 {open}）", // [UI]
  "modal.titles.pts_spent": "使用 {spent} 点", // [UI]
  "modal.titles.pts_rem": "残り {rem} 点", // [UI]
  "modal.titles.pts_over": "超過 {rem} 点", // [UI]
  "modal.titles.over_warn": "⚠️ 使用ポイントが上限を超えています（そのまま適用可能ですが、ゲーム内で「振り直し」を押すと正規ポイントへ再計算されます）。", // [UI]
  "modal.titles.btn_unlock_all": "🔓 全称号を解放", // [UI]
  "modal.titles.btn_max_all": "⚡ 全心得を最大に", // [UI]
  "modal.titles.max_all_tip": "検証済み 13 系統の心得をすべて最大 Lv にします（v0.13 旧セーブでは対応称号も解放／ポイント上限を超過します）",
  "modal.titles.btn_reset_lv": "🧹 心得配点をリセット", // [UI]
  "modal.titles.btn_revert": "↺ セーブ初期値", // [UI]
  "modal.titles.tag_default": "初期解放", // [UI]
  "modal.titles.lv_zero": "0", // [UI]
  "modal.titles.cond_prefix": "条件：", // [UI]
  "modal.titles.mode_v14": "v0.14 心得独立モード", // [UI]
  "modal.titles.mode_legacy": "v0.13 旧版互換モード", // [UI]
  "modal.titles.v14_decoupled_note": "💡 ver 0.14 より称号と心得は切り離されました。称号を 1 つ開くごとに心得ポイントが +1 増え、全 13 系統の心得を最初から自由に取得できます。", // [UI]
  "modal.titles.jp_orig_note": "（日本語UIでは非表示）", // [UI]
  "modal.titles.legacy_only_v14_tag": "v0.14+ 専用", // [UI]
  "modal.titles.legacy_bind_tip": "旧版 v0.13 連動称号：{title}", // [UI]
  "modal.titles.cat.titles_pool": "🏅 称号解放・ポイント源（全 14 種）", // [UI]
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
  "macro.eff.unlock_estate_titles": "信用 A 屋敷改装に対応する称号 {n} 件を自動解放（+1 点/件）", // [UI]

  // 稱號 (modal.titles)
  "modal.titles.name.landlord": "大家", // [ORIG]
  "modal.titles.cond.landlord": "初めから", // [ORIG]
  "modal.titles.name.hard_worker": "働き者", // [ORIG]
  "modal.titles.cond.hard_worker": "10 回働く", // [ORIG]
  "modal.titles.name.village_face": "人里の顔役", // [ORIG]
  "modal.titles.cond.village_face": "信用がAに届く", // [ORIG]
  "modal.titles.name.workshop_regular": "商店のお得意様", // [ORIG]
  "modal.titles.cond.workshop_regular": "にとりの商店で10回買う(手直しの注文も)", // [ORIG]
  "modal.titles.name.good_landlord": "頼れる大家", // [ORIG]
  "modal.titles.cond.good_landlord": "屋敷の個室が全部埋まる", // [ORIG]
  "modal.titles.name.traveler": "幻想郷の旅人", // [ORIG]
  "modal.titles.cond.traveler": "7つのエリアを全部訪ねる", // [ORIG]
  "modal.titles.name.sweets_regular": "甘味処の常連", // [ORIG]
  "modal.titles.cond.sweets_regular": "デートで5か所に行く(誰とでもよい)", // [ORIG]
  "modal.titles.name.doting": "子煩悩", // [ORIG]
  "modal.titles.cond.doting": "主人公の子が生まれる", // [ORIG]
  "modal.titles.name.sneak": "忍び足の名人", // [ORIG]
  "modal.titles.cond.sneak": "初めて盗む·隠密がA", // [ORIG]
  "modal.titles.name.photographer": "写真家", // [ORIG]
  "modal.titles.cond.photographer": "写真帳に10枚", // [ORIG]
  "modal.titles.name.ladies_man": "色男", // [ORIG]
  "modal.titles.cond.ladies_man": "同時に3人と恋人になる", // [ORIG]
  "modal.titles.name.nouveau_landlord": "成金大家", // [ORIG]
  "modal.titles.name.famous_house": "名の通った屋敷の主", // [ORIG]
  "modal.titles.name.elegant_landlord": "風流な大家", // [ORIG]
  "modal.titles.cond.hypno": "催眠装置が段階6に届く", // [ORIG]

  // 心得 (modal.kokoroe)
  "modal.kokoroe.cat.life": "💼 暮らし", // [ORIG]
  "modal.kokoroe.cat.social": "💬 人づきあい", // [ORIG]
  "modal.kokoroe.cat.stealth": "👁️ こっそり", // [ORIG]
  "modal.kokoroe.cat.hypno": "🌀 催眠", // [ORIG]
  "modal.kokoroe.wage.eff": "働いた時の稼ぎ", // [ORIG]
  "modal.kokoroe.wage.lv.1": "勤勉", // [ORIG]
  "modal.kokoroe.wage.lv.2": "働き者", // [ORIG]
  "modal.kokoroe.wage.lv.3": "超労働者", // [ORIG]
  "modal.kokoroe.trust.eff": "信用の上がり方", // [ORIG]
  "modal.kokoroe.trust.lv.1": "顔なじみ", // [ORIG]
  "modal.kokoroe.trust.lv.2": "顔役", // [ORIG]
  "modal.kokoroe.nitori_price.eff": "にとりの商店の値段", // [ORIG]
  "modal.kokoroe.nitori_price.lv.1": "常連客", // [ORIG]
  "modal.kokoroe.nitori_price.lv.2": "値切り上手", // [ORIG]
  "modal.kokoroe.affection.eff": "好感度の上がり方", // [ORIG]
  "modal.kokoroe.affection.lv.1": "人当たり", // [ORIG]
  "modal.kokoroe.affection.lv.2": "人好き", // [ORIG]
  "modal.kokoroe.affection.lv.3": "人たらし", // [ORIG]
  "modal.kokoroe.invite.eff": "屋敷に誘った時の受けてもらいやすさ", // [ORIG]
  "modal.kokoroe.invite.lv.1": "口上手", // [ORIG]
  "modal.kokoroe.invite.lv.2": "頼れる家主", // [ORIG]
  "modal.kokoroe.away_talk.eff": "屋敷の外での会話の好感度", // [ORIG]
  "modal.kokoroe.away_talk.lv.1": "旅慣れ", // [ORIG]
  "modal.kokoroe.away_talk.lv.2": "風来坊", // [ORIG]
  "modal.kokoroe.date_affection.eff": "デートの好感度の上がり", // [ORIG]
  "modal.kokoroe.date_affection.lv.1": "連れ歩き", // [ORIG]
  "modal.kokoroe.date_affection.lv.2": "名所通", // [ORIG]
  "modal.kokoroe.date_affection.lv.3": "逢瀬の達人", // [ORIG]
  "modal.kokoroe.date_hint.eff": "デート選択肢の相性表示（Lv1 好みに ○ ／ Lv2 不一致に ×）", // [UI]
  "modal.kokoroe.date_hint.lv.1": "察し上手", // [ORIG]
  "modal.kokoroe.date_hint.lv.2": "以心伝心", // [ORIG]
  "modal.kokoroe.mother_talk.eff": "子供のいる子への会話の好感度", // [ORIG]
  "modal.kokoroe.mother_talk.lv.1": "子ども好き", // [ORIG]
  "modal.kokoroe.mother_talk.lv.2": "子煩悩", // [ORIG]
  "modal.kokoroe.stealth.eff": "覗く·盗むで見つかる率", // [ORIG]
  "modal.kokoroe.stealth.lv.1": "抜き足", // [ORIG]
  "modal.kokoroe.stealth.lv.2": "差し足", // [ORIG]
  "modal.kokoroe.stealth.lv.3": "忍び足", // [ORIG]
  "modal.kokoroe.photo.eff": "写真を撮る時に気づかれる率", // [ORIG]
  "modal.kokoroe.photo.lv.1": "盗み撮り", // [ORIG]
  "modal.kokoroe.photo.lv.2": "早撮り", // [ORIG]
  "modal.kokoroe.excuse.eff": "浮気の噂を聞いたほかの恋人に疑われる率", // [ORIG]
  "modal.kokoroe.excuse.lv.1": "言い逃れ", // [ORIG]
  "modal.kokoroe.excuse.lv.2": "色男", // [ORIG]
  "modal.kokoroe.hypno_odd.eff": "1人ずつかける時の「様子がおかしい」の率", // [ORIG]
  "modal.kokoroe.hypno_odd.lv.1": "暗示上手", // [ORIG]
  "modal.kokoroe.hypno_odd.lv.2": "催眠術師" // [ORIG]
};
