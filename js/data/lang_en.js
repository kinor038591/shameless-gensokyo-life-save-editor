// === English (en) 語系字典（由 i18n Studio 決定性編譯） ===

const LANG_EN = {
  // 一般詞條
  "app.brand_sub": "Unofficial · Demo v0.14 Rapid Support · Do not report to game creator", // [UI]
  "tab2.man.roughness": "Bed Style",
  "const.pill.roughness.gentle.desc": "Long foreplay with slow, gentle pacing",
  "const.pill.roughness.normal.desc": "Moderate teasing and balanced intensity",
  "const.pill.roughness.rough.desc": "Short foreplay, fast and rough thrusting; keeps going even if she faints",
  "help.welcome.notice_banner_html": "<div style=\"font-weight:bold; color:#fab387; margin-bottom:4px;\">⚠️ Unofficial Tool Notice (Please Read)</div><ul style=\"margin:0; padding-left:18px;\"><li>This is an unofficial third-party save editor unaffiliated with the game creator (<strong>大アザラシ帝国</strong>). Please do NOT report issues caused by this tool or edited saves to the game creator.</li><li>Built strictly by observing normal-play save files (JSON), with no decompiling, unpacking, or redistribution of any game images, audio, or script assets.</li><li>This is a <strong>rapid compatibility release</strong> for Test Demo <strong>v0.14</strong> (Save v49, backward compatible with v0.13); finer details and unverified mechanics remain under ongoing investigation. Always back up your saves before editing.</li></ul>", // [UI]
  "modal.adv.hero_talent_ask_tip": "Count threshold before a removed acquired talent is prompted again (e.g. +20 orgasms after removing Lewd); delete to reset cooldown",
  "const.pill.m_taste_trait.quiet": "Quiet Girls", // [TEMP]
  "const.pill.m_taste_trait.quiet.desc": "Prefers heroines who are reserved socially",
  "const.pill.m_taste_trait.shy": "Shy Girls", // [TEMP]
  "const.pill.m_taste_trait.shy.desc": "Prefers shy, bashful heroines",
  "const.pill.m_taste_trait.bold": "Bold Girls", // [TEMP]
  "const.pill.m_taste_trait.bold.desc": "Prefers proactive, bold heroines",
  "const.pill.m_taste_scene.lonely": "Lonely Girls", // [TEMP]
  "const.pill.m_taste_scene.lonely.desc": "Targets heroines who have built up loneliness",
  "const.pill.m_taste_scene.taken": "Taken Girls", // [TEMP]
  "const.pill.m_taste_scene.taken.desc": "Targets heroines who already have a lover (may pressure you to lend yours)",
  "const.pill.m_approach.court": "Earnest Courtship", // [TEMP]
  "const.pill.m_approach.court.desc": "Raises affection to make her a lover via dates and gifts",
  "const.pill.m_approach.body": "Physical First", // [TEMP]
  "const.pill.m_approach.body.desc": "Invites her to bed early to make her a FWB; plies drinks or pays; approaches strict girls slowly",
  "const.pill.m_keep.devoted": "Devoted", // [TEMP]
  "const.pill.m_keep.devoted.desc": "Focuses solely on the 1 heroine he wins over; can progress to pregnancy and elopement",
  "const.pill.m_keep.harem": "Harem", // [TEMP]
  "const.pill.m_keep.harem.desc": "Never lets go of conquered heroines while pursuing the next; claims both matter if caught cheating",
  "const.pill.m_stance.normal": "Normal", // [TEMP]
  "const.pill.m_stance.normal.desc": "Makes moves normally whether in front of you or behind your back",
  "tab2.man.taste_trait": "Trait Preference", // [TEMP]
  "tab2.man.taste_trait_tip": "Heroine personality type this resident prefers to target (replaces Favorite in v0.14)",
  "tab2.man.taste_scene": "Situation Preference", // [TEMP]
  "tab2.man.taste_scene_tip": "Heroine situation this resident prefers to target (added in v0.14)",
  "tab2.man.approach": "Pursuit Style", // [TEMP]
  "tab2.man.approach_tip": "How the resident pursues heroines (Earnest Courtship / Physical First)",
  "tab2.man.keep": "Relationship Style", // [TEMP]
  "tab2.man.keep_tip": "Whether he stays devoted or builds a harem after winning a heroine",
  "tab2.man.stance": "Attitude Toward You", // [TEMP]
  "tab2.man.stance_tip": "Behavioral stance axis (only \"normal\" verified so far; extra save values display automatically)",
  "tab2.man.unknown_axis_tip": "Detected uncataloged axis value: {prop} = {val}",
  "tab2.men_matrix.sec_axes_v14": "🎭 Preferences & 6 Behavior Axes (ver 0.14)",
  "tab2.man_modal.card_axes_v14": "🎭 Preferences, 6 Axes & Talents",
  "tab1.man.lbl_taste": "Preferences",
  "tab1.man.taste_tip": "Trait & situation preferences replacing Favorite in v0.14 (click to edit in Design modal)",
  "ov.rel.layer_tgt_only": "🎯 Target",
  "ov.status.th_taste_target": "Preferences / Target",
  "tab2.recruits.v14_disabled_banner": "⚠️ <strong>Test Demo ver 0.14 Note</strong>: Mid-game hiring at the Job Broker is disabled in this demo (new games start with 0–1 resident). This tab remains available for older saves, saved rosters, and future full-version support.",
  "modal.adv.hero_leave_grace": "Leave Grace Until Day",
  "modal.adv.hero_leave_grace_tip": "Day deadline before a heroine leaves the mansion (-1 = inactive)",
  "modal.adv.hero_leaving": "Leaving State",
  "modal.adv.hero_leaving_tip": "ver 0.14 pending departure countdown/reason (click Clear to cancel)",
  "modal.adv.btn_clear_leaving": "Clear Leaving",
  "modal.adv.btn_del_ask_tip": "Delete to allow re-prompting or reset cooldown",
  "modal.adv.btn_clear_ask": "Clear All",
  "modal.adv.side_unaware_sex": "Unaware Intimacy Count",
  "modal.adv.side_unaware_sex_tip": "Times not remembered by her (sleep/forgetting drug; retained in v0.14 after Forgetting Drug)",
  "modal.adv.low_mood_tip_v14": "In v0.14+, mood below 40 reduces affection overnight and increments low-mood days",
  "modal.adv.low_mood_tip_v13": "In v0.13, mood below 30 reduces affection overnight and increments low-mood days",
  "modal.adv.man_won": "Conquered (won)",
  "modal.adv.man_won_tip": "v0.14 record of heroines won over by this resident",
  "modal.adv.man_tossed": "Dropped (tossed)",
  "modal.adv.man_tossed_tip": "v0.14 list of heroines dropped/skipped by this resident",
  "ov.rel.tip_low_mood": "Low mood alert: {val} (<{th} drops affection)",
  "ov.status.alert_leaving": "Leaving Soon",
  "ov.status.alert_leaving_days": "Leaves in {d}d",
  "ov.status.alert_won": "Won {n}",
  "ov.status.alert_tossed": "Dropped {n}",
  "tab1.mood_drop_tip_v14": "v0.14 rule: mood below 40 causes affection to drop overnight",
  "tab1.mood_drop_tip_v13": "v0.13 rule: mood below 30 causes affection to drop overnight",
  "tab3.sex.th_unaware": "Unaware",
  "tab3.sex.th_unaware_tip": "Unremembered count (unaware_sex_count; retained after Forgetting Drug in v0.14)",
  "tab3.sex.first_kiss_lbl": "💋 First Kiss",
  "tab3.sex.first_sex_lbl": "❤️ First Time",
  "help.changelog.v4_6.title": "v4.6 — Test Demo ver 0.14 (Save v49) Rapid Compatibility Update (Details Ongoing)",
  "help.changelog.v4_6_html": "<li><strong>Rapid Compatibility Release</strong>: Prioritizes major ver 0.14 structural changes while keeping v0.13 backward compatibility. Unobserved axis values and finer mechanics remain under ongoing verification, with safe fallback preservation enabled to prevent data loss.</li><li><strong>Decoupled Titles &amp; Know-How</strong>: Supports <code>kokoroe_levels</code> (with automatic v0.13 <code>title_levels</code> fallback), covering 13 verified Know-How lines including new <code>date_hint</code> (Perceptive / Unspoken Bond) and <code>hypno_odd</code> (Suggestion Pro / Hypnotist), decoupled from title unlocks.</li><li><strong>Initial Resident 6-Axis &amp; Talent Refactor</strong>: Retired <code>favorite</code>, <code>futanari</code>, and 5 legacy behavior talents; introduced Trait/Situation Preferences, Pursuit Style, Relationship Style, Attitude Toward You, and Bed Style (uncataloged values auto-preserved), plus cross-version Blueprint conversion.</li><li><strong>Overview, Graph &amp; Job Broker Adaptation</strong>: Updated Live Status Board to Preferences / Target with <code>leaving / won / tossed</code> badges, auto-hid obsolete Favorite graph layer on v0.14 saves, and added Demo v0.14 hiring-disabled notice &amp; updated archetype weights to Job Broker.</li><li><strong>Mood Threshold, Advanced &amp; History Fields</strong>: Synced low-mood affection-drop warnings to v0.14 <code>&lt; 40</code>, added <code>leaving / leave_grace_until / won / tossed</code> &amp; declined-prompt clearing to Advanced modals, and added unaware intimacy counts plus First Kiss/First Time location summaries to History.</li>",
  "help.changelog.v4_5_1.title": "v4.5.1 — Display & Readability Settings (Aa) & Fluid Layout Polish",
  "help.changelog.v4_5_1_html": "<li><strong>Display &amp; Readability (Aa)</strong>: Added a live toolbar popover for S/M (new 110% default)/L/XL font scaling, 3 UI densities (Compact/Normal/Cozy), and muted-text contrast boost with auto-save and viewport edge clamping.</li><li><strong>Multi-Language Layout &amp; Map Polish</strong>: Capped header chrome scaling to prevent wrapping in EN/JA/KO, locked Welcome Screen to a fluid 3-column grid, fixed nested-<code>em</code> input shrinking in comparison tables, and improved map typography proportions.</li>",
  "const.pill.m_taste_scene.single": "Single Girls", // [TEMP]
  "const.pill.m_taste_scene.single.desc": "Prefers heroines without a lover; backs off upon learning she is taken",
  "tab2.man.power_tip_v14": "Resident power tier (in ver 0.14 initial 4 stats are fixed at 50; changing power no longer overwrites them)", // [TEMP]
  "tab2.add_man.badge_count": "👥 Residents {cur} / {max}",
  "tab2.add_man.badge_house": "🏠 Mansion Free: {n}",
  "tab2.add_man.badge_nagaya": "🏘️ Nagaya Free: {n}",
  "tab2.add_man.house_tip": "Mansion assigns rooms in reverse (room_5 → room_1) to avoid colliding with heroines invited from room_1 → room_5",
  "tab2.add_man.nagaya_tip": "Nagaya Rooms 1–5 (nagaya_room_1 → 5); players cannot directly invite heroines here, making it ideal for extra residents",
  "tab2.add_man.zone_tip": "Choose where to assign the new resident",
  "tab2.add_man.zone_auto": "🏠 Mansion First (Fallback Nagaya)",
  "tab2.add_man.zone_house": "🏠 Mansion room5→1 ({n} free)",
  "tab2.add_man.zone_nagaya": "🏘️ Nagaya Rooms 1→5 ({n} free)",
  "tab2.add_man.mode_tip": "Choose initial stats/axes preset (standard demo template or weighted random archetype)",
  "tab2.add_man.mode_default": "📌 Standard Starter Preset",
  "tab2.add_man.btn_add": "➕ Add Resident [Exp]",
  "tab2.add_man.btn_tip": "Adds 1 resident to a free room and syncs men_seq, all heroine stranger relations, and hostility matrix",
  "tab2.add_man.err_max_men": "Active residents reached the cap ({max}).",
  "tab2.add_man.err_no_room": "No free rooms left in either Mansion or Nagaya. Free up a room on the Map tab first.",
  "tab2.add_man.err_no_house": "Mansion rooms 1–5 are full. Switch to Nagaya or free up a Mansion room.",
  "tab2.add_man.err_no_nagaya": "Nagaya rooms 1–5 are full. Switch to Mansion or free up a Nagaya room.",
  "tab2.add_man.housing_note": "💡 [Exp] Mansion assigns rooms from room_5 → room_1 (avoiding heroines invited from room_1 → room_5); Nagaya Rooms 1–5 are also supported. Automatically increments men_seq and initializes all heroine sides.",
  "tab2.add_man.added_msg": "✓ Added resident \"{name}\" ({key}) to {room}, synced men_seq = {seq} and initial heroine relations.",
  "tab2.add_man.modal_title": "➕ Add Resident & Session List [Exp]",
  "tab2.add_man.btn_open_modal_tip": "Open Add Resident modal (choose room, custom name, and manage session-added residents)",
  "tab2.add_man.lbl_name": "Custom Name (Optional)",
  "tab2.add_man.name_tip": "Leave blank to auto-pick a unique random name in the active language",
  "tab2.add_man.name_ph": "Leave blank for random name",
  "tab2.add_man.lbl_room": "Assigned Room / Area",
  "tab2.add_man.grp_auto": "Auto-Assign Free Room",
  "tab2.add_man.grp_house_rooms": "Specific Mansion Room (room_5 → room_1)",
  "tab2.add_man.grp_nagaya_rooms": "Specific Nagaya Room (Rooms 1 → 5)",
  "tab2.add_man.lbl_mode": "Starter Preset / Archetype",
  "tab2.add_man.btn_confirm_add": "➕ Add Resident",
  "tab2.add_man.session_title": "🆕 Added in This Session ({n})",
  "tab2.add_man.session_hint": "Only residents added in this editor session can be safely deleted (cleans all relations & rolls back men_seq). Pre-existing save residents are locked.",
  "tab2.add_man.session_empty": "No residents have been added in this session yet.",
  "tab2.add_man.btn_del_short": "🗑️ Delete",
  "tab2.add_man.btn_del_tip": "Safely delete this session-added resident (original save residents cannot be deleted)",
  "tab2.add_man.confirm_del": "Delete session-added resident \"{name}\" ({key} | {room})?\nThis will also clean up all relations, hostility entries, and roll back men_seq.",
  "tab2.add_man.removed_msg": "🗑️ Removed session-added resident \"{name}\" ({key}); men_seq synced to {seq}.",
  "modal.adv.hero_ask_off": "Declined Prompts (ask_off)",
  "modal.adv.hero_ask_off_tip": "v0.14 list of Lewd/Submit transitions declined by the player (\"don't ask again\"); delete to re-enable prompts",

  // 通用
  "common.unknown": "Unknown",
  "common.unclear": "Unclear",
  "common.none": "None",
  "common.revert_to": "Revert to initial: {val}",
  "common.revert_group": "Revert this group to initial state",
  "common.param_prefix": "Save param: {param}",

  // 角色通用狀態
  "stat.name": "Name",
  "stat.money": "Money", // [ORIG]
  "stat.owed": "Borrowed",
  "stat.lust": "Lust", // [ORIG]
  "stat.drunk": "Drunk Level",
  "stat.trust": "Trust", // [ORIG]
  "stat.self_trust": "Self Trust",
  "stat.charm": "Charm", // [ORIG]
  "stat.skill": "Technique", // [ORIG]
  "stat.vitality": "Stamina", // [ORIG]
  "stat.stealth": "Stealth", // [ORIG]
  "stat.ap": "Action Points", // [ORIG]
  "stat.stamina": "Stamina", // [ORIG]
  "stat.stamina_max": "Max Stamina", // [TEMP]
  "stat.condoms": "Condoms",
  "stat.size": "Size",
  "stat.cum_speed": "Cum Speed",

  // 關係卡片常用標籤
  "rel.relation": "Relation",
  "rel.flags": "Relation Flags",
  "rel.flags_tip": "Click to expand/collapse relation flags",
  "rel.f2pc_aff": "{name} ➔ PC Aff",
  "rel.f2pc_mood": "{name} ➔ PC Mood",
  "rel.f2m_aff": "{name} ➔ Him Aff",
  "rel.f2m_mood": "{name} ➔ Him Mood",
  "rel.m2f_aff": "Him ➔ {name} Aff",
  "rel.her_aff_to_pc": "Her Affection to PC",
  "rel.her_mood_to_pc": "Her Mood to PC",
  "rel.her_aff_to_him": "Her Affection to Him",
  "rel.her_mood_to_him": "Her Mood to Him",
  "rel.him_aff_to_her": "His Affection to Her",
  "rel.man_to_her_aff": "His Affection to [{name}]",
  "rel.her_to_man_aff": "[{name}]'s Affection to Him",
  "rel.her_to_man_mood": "[{name}]'s Mood to Him",
  "rel.her_attitude_to_him": "[{name}] → Him",
  "rel.loneliness": "Loneliness", // [ORIG]
  "rel.dev": "Development",
  "rel.avoid_until": "Avoid Until",
  "rel.lend_level": "Lending Limit",

  // 按鈕列共用文字
  "btn.assets": "🎒 Items & Mansion",
  "btn.map": "🗺️ Map",
  "btn.dates": "📅 Dates ({n})",
  "btn.intel": "🕵️ Intel ({n})",
  "btn.advanced": "🧪 Advanced",
  "btn.hero_design": "🎛️ Personality",
  "btn.man_design": "🎛️ Traits",

  // 醉意與狀態徽章
  "drunk.0": "Sober",
  "drunk.1": "Lightly drunk", // [ORIG]
  "drunk.2": "Very drunk", // [ORIG]
  "drunk.3": "Wasted", // [ORIG]
  "drunk.other": "Wasted/Other ({val}) [Raw]",
  "badge.preg": "🤰 Pregnant {days}d ({father})",
  "badge.danger_today": "🔥 Danger Day",
  "badge.danger_rem": "{days}d left",
  "badge.uncalibrated": "Phase:{phase} · ",
  "badge.uncalibrated_tag": "Uncalibrated",
  "badge.uncalibrated_tip": "Danger-day anchor not set; click to calibrate",

  // 通用補充
  "common.none_unknown": "None / Unknown",
  "common.pc_default": "Protagonist",
  "common.raw_val": "{val} [Raw]",
  "common.close": "✕ Close",
  "common.modal_title_default": "Window",
  "common.yes": "Yes",
  "common.no": "No",

  // 首頁工具列與標題 (index.html)
  "app.page_title": "Shameless Gensokyo Life — Save Editor v4",
  "app.brand_title": "Shameless Gensokyo Life (Test Demo) — Save Editor v4",
  "app.brand_sub_tip": "Hover over field labels to inspect raw save JSON parameters",
  "app.load_save": "📂 Load Save (save_*.json)",
  "app.export_save": "💾 Export Save",
  "app.export_filename_tip": "You can edit the export filename directly",
  "app.revert_all": "↺ Revert All",
  "app.meta_empty": "No file loaded (click to load or drag & drop JSON onto this window)",

  // 五大主分頁 (index.html)
  "nav.overview": "📊 Status & Relations",
  "nav.dynamic": "👤 Character Editor",
  "nav.compare": "🎛️ Character & Recruits",
  "nav.audit": "📜 History, Intel & Logs",
  "nav.world": "🗺️ Map & System Rules",
  "nav.collection": "🔮 Orbs & Photos",

  // 子分頁導覽 (main.js)
  "sub.rel_matrix": "💞 Relation Matrix",
  "sub.same_sex_matrix": "👭 Same-Sex & Hostility",
  "sub.status_board": "📋 Live Status Board",
  "sub.same_sex_overview": "👭 Same-Sex & Hostility",
  "sub.rel_graph": "🕸️ Relation Graph",
  "sub.stats_charts": "🏆 Rivalry & Trends",
  "sub.men_matrix": "🧑 Residents Trait Table",
  "sub.hero_matrix": "🎀 Heroines Personality Table",
  "sub.recruits": "📋 Job Broker Recruits",
  "sub.macros": "🧪 Scenarios [Exp]",
  "sub.sex_detail": "📊 Intimacy Details",
  "sub.intel_lib": "🕵️ Intel & Rumors",
  "sub.drug_log": "💊 Drug & Incense Log ({n})",
  "sub.timeline": "📜 Relationship Timeline",
  "sub.dialogue": "📖 Seen Dialogue Index",
  "sub.visual_map": "🗺️ Visual Map & Room Assignment",
  "sub.sys_rules": "⚙️ System Rules, Cycle & Debt",
  "sub.orbs_mgr": "🔮 Memory Orbs ({n})",
  "sub.photos_mgr": "📷 Photos & Spy Shots ({n})",
  "sub.gone_men": "🚪 Departed Men ({n})",

  // 系統提示與確認視窗 (main.js)
  "msg.json_parse_err": "Failed to parse JSON. Please check the file format:\n{err}",
  "msg.confirm_revert_all": "Discard all changes and revert everything to the initial loaded state?",
  "msg.confirm_lang_reload": "Switching language requires reloading the page.\nUnsaved edits will be lost. Continue?",

  // modal_assets.js（道具與屋敷裝修）
  "modal.assets.title": "🎒 Items & Gifts & 🏠 Mansion Upgrades",
  "modal.assets.note": "💡 <strong>Tip</strong>: Some tools (e.g. Camera, Master Key) only require <strong>1</strong> to use permanently. Hover over gift names to see which heroines like them.",
  "modal.assets.cat_drug": "💊 Potions / Drugs",
  "modal.assets.cat_tool": "🔧 Tools",
  "modal.assets.cat_gift": "🎁 Gifts (hover to see favorites)",
  "modal.assets.fav_tip": "🎀 Liked by: {names} | Save param: pc.items.{id}",
  "modal.assets.estate_title": "🏠 Mansion Upgrades (estate.upgrades)",
  "modal.assets.btn_all": "✨ Unlock All",
  "modal.assets.btn_clear": "Clear",
  "modal.assets.estate_hint": "🏅 <strong>Titles & Skill Points</strong>: \"Golden Nitori statue\", \"Big garden pond with koi\", and \"Mansion signboard\" normally require <strong>Trust Rank A (80+)</strong> and grant titles/skill points.",
  "modal.assets.rank_a_tag": "{label} ★Rank A Title",

  // modal_cycle.js（危險日定位）
  "modal.cycle.modal_title": "🩸 Danger-Day Estimation & Calibration (Cached per Filename)",
  "modal.cycle.card_title": "🩸 Danger-Day Calibration (Cached per Filename)",
  "modal.cycle.status_ok": "✅ Calibrated on Day {day} (cached in browser per filename; not written to save).",
  "modal.cycle.status_none": "⚠️ Not calibrated (match any non-pregnant heroine's remaining days in-game and click \"📍 Lock Anchor\")",
  "modal.cycle.hint_html": "<strong>Status</strong>: {status}<br><strong>① Lock Anchor (No save edit)</strong>: Match any non-pregnant heroine's danger-day display in-game and click \"📍 Lock Anchor\" to sync estimates.<br><strong>② Adjust Danger Day (Edits save)</strong>: Once calibrated, change any heroine's dropdown below to reverse-calculate and update her <code>cycle_phase</code>.",
  "modal.cycle.in_game_prefix": "In-game: ",
  "modal.cycle.opt_0": "0 days (Danger Day today)",
  "modal.cycle.opt_0_fire": "🔥 0 days (Danger Day)",
  "modal.cycle.opt_rem": "{n} days until Danger Day",
  "modal.cycle.btn_lock": "📍 Lock Anchor",
  "modal.cycle.btn_clear": "Clear Anchor",
  "modal.cycle.phase_badge": "Phase: {val}",
  "modal.cycle.phase_tip_ok": "Read-only (Calibrated): use the left dropdown to adjust remaining days",
  "modal.cycle.phase_tip_none": "Read-only (Uncalibrated): lock an anchor first to adjust danger days",

  // modal_dates.js（約會計畫）
  "modal.dates.title": "📅 [{name}] Date Plans",
  "modal.dates.summary": "💡 Currently <strong>{n}</strong> scheduled date(s) (Today is Day {day}). Edit day, time slot, partner, or add/cancel dates.",
  "modal.dates.btn_add": "➕ Add Date Plan",
  "modal.dates.empty": "No scheduled date plans.",
  "modal.dates.th_day": "Day",
  "modal.dates.th_slot": "Time Slot",
  "modal.dates.th_with": "Partner",
  "modal.dates.th_met": "Met",
  "modal.dates.th_act": "Action",
  "modal.dates.btn_cancel": "🗑️ Cancel",

  // 情報彈窗 (openKnowledgeModal)
  "modal.intel.title": "🕵️ [{name}] Known Intel (knowledge)",
  "modal.intel.summary": "💡 Currently holds <strong>{n}</strong> intel record(s) (witnessed, heard, or told). Remove entries individually or clear all.",
  "modal.intel.btn_clear": "🗑️ Clear All",
  "modal.intel.confirm_clear": "Clear all {n} intel records held by [{name}]?",
  "modal.intel.empty": "No intel records currently held.",
  "modal.intel.th_day": "Day",
  "modal.intel.th_actor": "Actor",
  "modal.intel.th_about": "Target",
  "modal.intel.th_kind": "Event Kind",
  "modal.intel.th_source": "Source",
  "modal.intel.th_room": "Location", // [ORIG]
  "modal.intel.th_act": "Action",

  // modal_evidence.js（懷孕認知與證據鏈校準）
  "modal.ev.title": "🧪 [Experimental] [{name}] Pregnancy Belief (believes) & Evidence Sync",
  "modal.ev.inferred_html": "<br>📅 <strong>Estimated Conception</strong>: Currently Day {curDay}, pregnant {pregDays} day(s) → conceived around <strong>Day {conceivedDay}</strong>.",
  "modal.ev.hint_html": "💡 <strong>Prevent <code>believes</code> from resetting to <code>unknown</code></strong>: Clicking \"Sync Evidence Chain\" writes unprotected creampie evidence to <code>danger_log</code> & <code>sexlog.aware</code> and removes competing danger-day entries.{inferred}",
  "modal.ev.opt_empty": "None / Empty",
  "modal.ev.opt_unknown": "❓ unknown",
  "modal.ev.lbl_by": "Actual Father (by):",
  "modal.ev.lbl_believes": "Believed Father (believes):",
  "modal.ev.btn_sync": "🔗 Sync Evidence Chain to Believed Father",
  "modal.ev.alert_pick_actor": "Please select a specific character in \"Believed Father (believes)\" first!",
  "modal.ev.alert_synced": "Synced danger-day unprotected creampie evidence for [{hero}] with [{actor}]!",
  "modal.ev.dlog_header": "📋 Danger-Day Sex Log (self.danger_log — {n} entries):",
  "modal.ev.dlog_empty": "(No records)",
  "modal.ev.dlog_chip": "Day {day} | {actor} | Way: <code>{way}</code> | Aware: {aware} ",
  "modal.ev.dlog_del_tip": "Delete this danger-day entry",

  // modal_advanced.js（進階與待驗證參數）
  "modal.adv.banner_html": "🧪 <strong>Experimental & Unverified Parameters</strong>: {text}",
  "modal.adv.banner_default": "Some fields below are still under testing. Back up your save before editing.",
  "modal.adv.title": "🧪 [{name}] Advanced & Unverified Parameters",

  // 主角進階
  "modal.adv.pc_banner": "Includes protagonist build, title, past experience counts, and special device status.",
  "modal.adv.pc_card_extra": "👤 Protagonist Extra Status",
  "modal.adv.pc_build": "Build",
  "modal.adv.pc_build_tip": "Common value: medium",
  "modal.adv.pc_title": "Current Title",
  "modal.adv.pc_title_tip": "Default: landlord",
  "modal.adv.pc_skip_days": "Skip Days Setting",
  "modal.adv.pc_companion": "Companion",
  "modal.adv.pc_companion_tip": "Character ID currently accompanying you",
  "modal.adv.pc_companion_mode": "Companion Mode",
  "modal.adv.pc_exp_count": "Past Exp Count",
  "modal.adv.pc_exp_partners": "Past Partners",
  "modal.adv.pc_card_noncon": "🌀 Hypnosis & Special Device (pack.noncon)",
  "modal.adv.pc_hypno_cast": "Hypnosis Cast",
  "modal.adv.pc_dev_owned": "Device Owned",
  "modal.adv.pc_dev_stage": "Device Stage",
  "modal.adv.pc_dev_full": "Device Full",

  // 女角進階
  "modal.adv.hero_banner": "Includes known favorite gifts, clothing/drunk-asleep flags, hypnosis depth, and per-partner counters.",
  "modal.adv.hero_card_self": "🎀 [{name}] Self Advanced Status",
  "modal.adv.cloth_normal": "Normal", // [TEMP]
  "modal.adv.cloth_underwear": "Underwear", // [TEMP]
  "modal.adv.cloth_nude": "Nude", // [TEMP]
  "modal.adv.hero_fav_known": "Known Favorite Gifts",
  "modal.adv.hero_fav_known_tip": "Favorite gifts learned through conversation",
  "modal.adv.hero_clothing": "Clothing",
  "modal.adv.hero_drunk_asleep": "Passed Out Drunk",
  "modal.adv.hero_solo_checked": "Solo Checked",
  "modal.adv.hero_solo_checked_tip": "solo_checked: Turns true after actions; likely tracks whether solo check already ran this slot",
  "modal.adv.hero_met_today": "Met Today",
  "modal.adv.hero_company_today": "Had Company Today",
  "modal.adv.hero_resident_since": "Resident Since Day",
  "modal.adv.hero_resident_since_tip": "-1 means not a resident",
  "modal.adv.hypno": "Hypnotized", // [TEMP]
  "modal.adv.hypno_depth": "Hypnosis Depth",
  "modal.adv.sleep_drug": "Sleeping Pill Active", // [TEMP]
  "modal.adv.hero_card_sides": "💞 Per-Partner Advanced Counters",
  "modal.adv.hero_sides_empty": "No partner relation data.",
  "modal.adv.side_date_count": "Date Count",
  "modal.adv.side_together_count": "Time Together Count",
  "modal.adv.side_jealous_days": "Jealous Days",
  "modal.adv.side_atone_days": "Atone Days",
  "modal.adv.side_low_mood_days": "Low Mood Days",
  "modal.adv.side_mood_block_days": "Mood Lock Days",
  "modal.adv.side_assaults": "Remembered Assaults",
  "modal.adv.side_coercions": "Remembered Coercions",
  "modal.adv.side_clear_tip": "Setting to 0 helps clear negative memories",
  "modal.adv.hero_lodge_with": "Lodging With (Man)",
  "modal.adv.hero_lodge_with_tip": "Male resident ID she moved in with (tracked separately from own_rooms)",
  "modal.adv.hero_body_lean": "Body Leaning Toward",
  "modal.adv.hero_body_lean_tip": "Partner her body leans/falls for (linked to NTR / route endings)",
  "modal.adv.hero_card_counts": "📊 Talent Counters, Marks & Reports",
  "modal.adv.tc_orgasms": "Total Orgasms",
  "modal.adv.tc_creampies": "Total Creampies",
  "modal.adv.tc_creampies_tip": "Verified: reaching 5 unlocks the 'Creampie lover' acquired talent",
  "modal.adv.tc_cheats": "Total Cheats",
  "modal.adv.tc_paid_sex": "Paid Sex Count",
  "modal.adv.tc_reports_man": "Reports to Partner",
  "modal.adv.tc_tip": "Cumulative counter used to unlock acquired talents",
  "modal.adv.hero_mark": "Kiss / Aftermath Mark",
  "modal.adv.hero_mark_tip": "Partner and day of lingering mark; clearing also resets mark_seen",
  "modal.adv.btn_clear_mark": "🧹 Clear Mark",
  "modal.adv.hero_mark_seen": "Mark Seen",
  "modal.adv.hero_report_due": "Pending Report Event",
  "modal.adv.hero_report_due_tip": "Scheduled event where she reports last night's intimacy",
  "modal.adv.btn_cancel_report": "✕ Cancel",
  "modal.adv.side_was_lover": "Ex-Lover",
  "modal.adv.side_was_lover_tip": "Verified: not auto-set by male NPC dating/breakups (likely PC-only or event-specific)",
  "modal.adv.side_surpass_count": "Surpass Best Count",
  "modal.adv.side_surpass_tip": "Total times intimacy beat her lover's best record",
  "modal.adv.side_faint_count": "Total Faints",
  "modal.adv.side_waver_to": "Wavering Toward",
  "modal.adv.side_waver_to_tip": "Target she is drifting toward while relation is 'wavering'",
  "modal.adv.side_how": "How Became Lovers",
  "modal.adv.side_how_tip": "Common values: straight (confession), stole (NTR)",
  "modal.adv.side_ex_reason": "Breakup Reason",
  "modal.adv.side_ex_reason_tip": "Common values: cheated, dumped; clear to wipe breakup reason",
  "modal.adv.side_accepted": "Accepted Other Heroines",
  "modal.adv.side_accepted_tip": "Other heroines she tolerates her partner dating (syncs accept_how: smooth)",

  // 男角進階
  "modal.adv.man_banner": "Includes command remaining days (hands-off / steer), numbed/hypno flags, and action counters.",
  "modal.adv.man_card_cmd": "🎯 Commands & Action Counters",
  "modal.adv.man_hands_off_id": "Hands-Off Target",
  "modal.adv.man_hands_off_days": "Hands-Off Days Left",
  "modal.adv.man_steer_id": "Steer Target",
  "modal.adv.man_steer_days": "Steer Days Left",
  "modal.adv.man_today": "Today's Focus Heroine",
  "modal.adv.man_idle_slots": "Idle Slots",
  "modal.adv.man_since_day": "Resident Since Day",
  "modal.adv.man_card_status": "💊 Status & Drug Effects",
  "modal.adv.man_numbed_day": "Numbed Day",
  "modal.adv.man_numbed_day_tip": "-1 means none",
  "modal.adv.man_gone": "Left Mansion",
  "modal.adv.man_gone_ro_tip": "Read-only: Controlled by in-game departure logic to preserve the 5-resident cap and room integrity",

  // tab_1_dynamic.js — 關係矩陣與同性矩陣
  "tab1.rel_matrix.title": "💞 Relation Matrix (click a character name to edit)",
  "tab1.rel_matrix.btn_anchor": "📍 Day {day} Anchor",
  "tab1.rel_matrix.btn_cal": "🩸 Calibrate Danger Day",
  "tab1.rel_matrix.uncal_banner": "⚠️ <strong>Notice</strong>: Danger-day anchor is not set for this save. Showing raw <code>cycle_phase</code> values (click \"🩸 Calibrate Danger Day\" to sync).",
  "tab1.rel_matrix.th_hero": "Heroine \\ Partner",
  "tab1.rel_matrix.owed_tag": "Owed {val}",
  "tab1.rel.public_suffix": " (Public)",
  "tab1.rel.secret_suffix": " (Secret)",
  "tab1.rel.hate_deep": "Dislike", // [ORIG]
  "tab1.rel.hate_mild": "Wary", // [ORIG]
  "tab1.rel.dir_m2f": "M→F:",
  "tab1.rel.dir_f2m": "F→M:",
  "tab1.rel.tag_avoid": "😨 Avoid({days}d)",
  "tab1.rel.tag_public": "Public", // [ORIG]
  "tab1.rel.tag_was_lover": "Ex-Lover",
  "tab1.rel.tag_disdain": "Disdain",
  "tab1.rel.tag_foul": "Foul",
  "tab1.rel.tag_cheat_open": "Exposed",
  "tab1.rel.tag_confessed": "Confessed",
  "tab1.rel.tag_dumped": "Dumped", // [ORIG]
  "tab1.samesex.hero_title": "👭 Heroine Friendship Matrix (auto-synced both ways)",
  "tab1.samesex.men_title": "⚔️ Residents ↔ Protagonist Affection, Mood & Hostility",
  "tab1.samesex.th_man": "Resident \\ Item",
  "tab1.samesex.th_flags": "Status Flags",
  "tab1.samesex.th_mood": "Self Mood",
  "tab1.samesex.th_aff_pc": "Affection to [{name}]",
  "tab1.samesex.th_hos": "Hostility to [{name}]",
  "tab1.samesex.flag_ntr": "Natural NTR",
  "tab1.samesex.flag_gave_up": "Gave Up",
  "tab1.samesex.flag_sedated": "Sedated",

  // tab_1_dynamic.js — 主角頁
  "tab1.pc.card_title": "👤 {name} — Stats & Assets",
  "tab1.pc.condoms_tip": "Carried condoms (unusable at 0; auto-refills to 2 in your room)",
  "tab1.pc.rel_card_title": "🎀 [{name}]'s Relation to Protagonist",
  "tab1.pc.loneliness_tip": "Affects lover drifting; lowers when visiting, spending time, or sleeping together",

  // tab_1_dynamic.js — 女角頁
  "tab1.hero.card_title": "🎀 {name} — Dynamic Status & Talents",
  "tab1.hero.design_modal_title": "🎛️ [{name}] Innate Personality & Talents",
  "tab1.hero.ro_empty": "None / Unset",
  "tab1.hero.ro_unknown": "❓ unknown",
  "tab1.hero.ro_tip": "Read-only: edit directly in '🧪 Advanced' or use '🧪 Scenarios' on the right for auto-synced pregnancy setup",
  "tab1.hero.detected_talent": "{id} [Detected]",
  "tab1.hero.money_daily": "Money (Daily +{inc})",
  "tab1.hero.finance_btn_owed": "Money {money} / Borrowed {owed} ▸",
  "tab1.hero.finance_btn": "Money {money} ▸",
  "tab1.hero.finance_tip": "Click to expand/collapse money, borrowed amount, and unpaid living expenses",
  "tab1.hero.owed_lbl": "Total Borrowed",
  "tab1.hero.owed_tip": "Accumulated debt from borrowing and unpaid living expenses",
  "tab1.hero.unpaid_lbl": "Unpaid Today",
  "tab1.hero.unpaid_tip": "Shortfall in today's morning living expenses",
  "tab1.hero.btn_cal_danger": "📍 Calibrate Danger Day",
  "tab1.hero.father_unset": "Unset / Unknown",
  "tab1.hero.preg_btn_on": "🤰 Pregnant {days}d · Father: {father} ▸",
  "tab1.hero.btn_none_fold": "None ▸",
  "tab1.hero.preg_days": "Pregnancy Days",
  "tab1.hero.preg_stage_tip": "Day 7 bump (noticed) · Day 14 birth",
  "tab1.hero.preg_stage_hint": "⏱️ Reference: Day 7 bump (noticed) · Day 14 birth",
  "tab1.hero.preg_flags": "Pregnancy Flags",
  "tab1.hero.preg_by": "Actual Father",
  "tab1.hero.preg_believes": "Believed Father",
  "tab1.hero.preg_raised_by": "Raised By",
  "tab1.hero.btn_open_ev": "🧪 Open [{name}] Pregnancy Evidence Sync",
  "tab1.hero.self_flags_toggle": "Toggle Live Flags",
  "tab1.hero.parts_btn": "Mouth{ms} {m} / Breasts{bs} {b} / Pussy{ps} {p}",
  "tab1.hero.parts_tip": "Click to expand/collapse part dev levels & sensitivity talents (★ = sensitive)",
  "tab1.hero.parts_sens_lbl": "Sensitivity Talents",
  "tab1.hero.parts_lbl": "Part Dev Lv",
  "tab1.hero.parts_mouth": "Mouth Dev Lv",
  "tab1.hero.parts_breast": "Breasts Dev Lv",
  "tab1.hero.parts_pussy": "Pussy Dev Lv",
  "tab1.hero.lbl_finance": "Finances",
  "tab1.hero.lbl_fertility": "Pregnancy chance", // [ORIG]
  "tab1.hero.lbl_danger_cal": "Danger Day (Calibrated)",
  "tab1.hero.lbl_cycle_phase": "Cycle Phase",
  "tab1.hero.lbl_preg": "Pregnancy",
  "tab1.hero.tip_preg": "Click to expand/collapse pregnancy days, flags, and father info",
  "tab1.hero.tip_loneliness": "Affects lover drifting; lowers when spending time or sleeping together",
  "tab1.hero.lbl_spite": "Spite Days",
  "tab1.hero.lbl_heartbroken": "Heartbroken Days",
  "tab1.hero.tip_heartbroken": "Remaining days of heartbreak after a breakup",
  "tab1.hero.lbl_self_flags": "Live Status Flags",
  "tab1.hero.tip_self_flags": "Click to expand/collapse live status flags",
  "tab1.hero.lbl_acq_talents": "Acquired Talents",
  "tab1.hero.tip_acq_talents": "Click to expand/collapse event-acquired talents",
  "tab1.hero.rel_card_title": "💞 Relation with {actor}",
  "tab1.hero.tip_hate": "In hate state: >-40 is Wary, ≤-40 is Dislike",
  "tab1.hero.tip_avoid": "Shows 'Avoiding/Afraid' when ≥ current day",
  "tab1.hero.btn_intel": "👁️ Intel: {n}",
  "tab1.hero.intel_unknown": "Unknown Event",
  "tab1.hero.intel_tip": "Source: {src} | Raw: {actor} → {about} [{kind}]",
  "tab1.hero.btn_del_intel": "Clear",

  // tab_1_dynamic.js — 男角頁
  "tab1.man.card_title": "🧑 {name} — Dynamic Status & Target",
  "tab1.man.design_modal_title": "🎛️ [{name}] Traits, Stats & Talents",
  "tab1.man.lbl_fav": "Favorite", // [ORIG]
  "tab1.man.lbl_target": "Current Target",
  "tab1.man.tip_owed": "Accumulated unpaid rent when lacking funds",
  "tab1.man.finance_tip": "Click to expand/collapse money and borrowed debt",
  "tab1.man.tip_drunk": "More likely to leak secret relations when drunk around others",
  "tab1.man.lbl_flags": "Status Flags",
  "tab1.man.flags_tip": "Click to expand/collapse resident status flags",
  "tab1.man.stats4_btn": "Charm {c} / Tech {s} / Stam {v} / Stealth {st} ▸",
  "tab1.man.stats4_lbl": "4 Core Stats",
  "tab1.man.held_on": "⚠️ Blackmailed ({about})",
  "tab1.man.held_default": "Leverage",
  "tab1.man.btn_release": "Release",
  "tab1.man.held_off": "Not Blackmailed",
  "tab1.man.btn_force_hold": "⚡ Set as Blackmailed",
  "tab1.man.coerce_title": "⚠️ Blackmail & Forced Commands",
  "tab1.man.lbl_held": "Blackmail Status",
  "tab1.man.tip_held": "While blackmailed, always obeys breakup, lending, steer, and hands-off orders",
  "tab1.man.lbl_steer": "Force Steer Target",
  "tab1.man.lbl_hands_off": "Force Hands-Off Target",
  "tab1.man.rel_card_title": "💞 Mutual Relation with 🎀 {name}",
  "tab1.man.her_attitude_btn": "Aff {aff} / Mood {mood} ▸",
  "tab1.man.her_attitude_tip": "Click to expand/collapse her affection & mood toward him",
  "tab1.gone_modal.title": "🚪 Departed Male Residents ({n})",
  "tab1.gone_modal.hint": "💡 These men have left Gensokyo (gone: true). History is preserved here but hidden from active matrices, design tables, and maps.",
  "tab1.hero.btn_gone_rels": "🚪 Departed ({n})",
  "tab1.hero.gone_rels_title": "🚪 [{name}]'s History with Departed Men ({n})",

  // tab_4_rules.js — 系統規則、債務與殘留清理
  "tab4.rules.card_save_info": "🕒 Save Info, Version & RNG Seed",
  "tab4.rules.save_info_hint": "⚠️ Warning: version must match the game build (45 for ver 0.13, 41 for ver 0.12). Do not change arbitrarily.",
  "tab4.rules.saved_at": "Saved At",
  "tab4.rules.version": "⚠️ Save Version",
  "tab4.rules.version_tip": "Warning: 45 for ver 0.13; 41 for ver 0.12",
  "tab4.rules.day": "Current Day",
  "tab4.rules.slot": "Current Time Slot",
  "tab4.rules.tick": "Slot Action Steps",
  "tab4.rules.tick_tip": "Number of actions taken in the current time slot; more steps advance NPC interactions",
  "tab1.pc.ap_tip": "Starts at 5; +1 per Stamina Max rank (E:5 / D:6 / C:7 / B:8 / A:9 / S:10)",
  "tab1.pc.stamina_max_tip": "+1 rank every 200, raising AP max (E:1000 / D:1200 / C:1400 / B:1600 / A:1800 / S:2000)",
  "tab1.pc.charm_tip": "Affects affection gain, confession & move-in rate (every 20: E×0.6 / D×0.8 / C×1.0 / B×1.2 / A×1.4 / S×1.6)",
  "tab1.pc.stealth_tip": "Affects peeking, night raid & cheating stealth (Lockpick: E:25% / D:50% / C:75% / B~S:100%)",
  "tab1.pc.skill_tip": "Affects partner pleasure multiplier (every 20: E×0.8 / D×1.0 / C×1.2 / B×1.4 / A×1.6 / S×1.8) and massage body-part acceptance rates",
  "tab1.pc.trust_tip": "Affects move-in invite & reputation effects (every 20: E×1.0 / D×1.1 / C×1.2 / B×1.3 / A×1.4 / S×1.5)",
  "tab4.rules.rng_seed": "RNG Seed",
  "tab4.rules.rng_seed_tip": "Changes with progression (reference only)",
  "tab4.rules.rng_state": "RNG State",
  "tab4.rules.rng_state_tip": "Internal RNG state value",
  "tab4.rules.card_rules": "⚖️ Game Rules",
  "tab4.rules.rule_flags": "Rule Toggles (multi-select)",
  "tab4.rules.ap_free": "No AP Cost",
  "tab4.rules.stamina_free": "No Stamina Cost",
  "tab4.rules.orb_days": "Orb Retention Days",
  "tab4.rules.difficulty": "Difficulty",
  "tab4.rules.judge": "Judgment Mode",
  "tab4.rules.card_debt": "💰 Residents Living Expenses & Debt",
  "tab4.rules.debt_row_lbl": "{name} (Total / Today)",
  "tab4.rules.debt_row_tip": "Left: Total Borrowed (owed) / Right: Unpaid Today (unpaid_today)",
  "tab4.rules.owed_tip": "Total Borrowed",
  "tab4.rules.unpaid_tip": "Unpaid Today",
  "tab4.rules.card_cleanup": "🧪 Residual Flags & Logs Cleanup",
  "tab4.rules.btn_clear": "Clear",
  "tab4.rules.count_places": "{n} room(s)",
  "tab4.rules.count_items": "{n} entry(s)",
  "tab4.rules.incense": "Room Residual Incense",
  "tab4.rules.incense_tip": "Clear remaining sleep/aphrodisiac incense in rooms",
  "tab4.rules.used_condoms": "Used Condom Traces",
  "tab4.rules.used_condoms_tip": "Clear used condom evidence left in rooms",
  "tab4.rules.log": "Main Message Log",
  "tab4.rules.log_tip": "Clear main screen scrolling message history",
  "tab4.rules.men_log": "NPC Action Log",
  "tab4.rules.men_log_tip": "Clear male residents action history",

  // tab_2_design.js — 角色人設、對比總表與招募設計
  "tab2.talent.on": "✓ Owned",
  "tab2.talent.off": "— None",
  "tab2.jump_char_tip": "Click to jump to individual editor",

  // 單角設計彈窗
  "tab2.hero_modal.hint": "💡 Edit [{name}]'s innate personality and talents directly. Close to return to the status view.",
  "tab2.hero_modal.btn_all": "📊 Switch to All-Heroines Comparison Table ↗",
  "tab2.hero_modal.card_traits": "🧠 [{name}] 9 Personality Dimensions & Fertility",
  "tab2.hero_modal.card_talents": "✨ [{name}] Innate Talents",
  "tab2.hero_modal.lbl_talents": "Innate Talents (multi-select, hover for info)",
  "tab2.man_modal.hint": "💡 Edit [{name}]'s pattern, 4 stats, 4 axes, and talents directly. Close to return to the status view.",
  "tab2.man_modal.btn_all": "📊 Switch to All-Residents Comparison Table ↗",
  "tab2.man_modal.card_base": "📌 [{name}] Base Settings & 4 Stats",
  "tab2.man_modal.card_axes": "🎭 4 Axes & Talents",
  "tab2.man_modal.lbl_talents": "Talents (multi-select, hover for info)",

  // 女角個性維度標籤
  "tab2.trait.fertility": "Pregnancy chance", // [ORIG]
  "tab2.trait.fertility_tip": "Affects pregnancy chance",
  "tab2.trait.sociability": "Sociability", // [ORIG]
  "tab2.trait.chastity": "Chastity", // [ORIG]
  "tab2.trait.fickleness": "Fickleness", // [ORIG]
  "tab2.trait.jealousy": "Jealousy", // [ORIG]
  "tab2.trait.initiative": "Assertiveness", // [ORIG]
  "tab2.trait.sensitivity": "Sensitivity", // [ORIG]
  "tab2.trait.loneliness": "Gets lonely", // [ORIG]
  "tab2.trait.libido": "Libido", // [ORIG]
  "tab2.trait.shyness": "Shyness", // [ORIG]

  // 男角基礎與四軸標籤
  "tab2.man.pattern": "Pattern",
  "tab2.man.pattern_tip": "Determines initial personality template and behavior",
  "tab2.man.power": "Power",
  "tab2.man.power_tip": "Determines persuasion, strength & assertiveness (changing here also auto-sets 4 stats to 10/50/90/100)",
  "tab2.man.power_tip_short": "Determines persuasion, strength & assertiveness",
  "tab2.man.size": "Size",
  "tab2.man.size_tip": "Affects size evaluation and development strain",
  "tab2.man.cum_speed": "Cum Speed",
  "tab2.man.cum_speed_tip": "Determines how long intimacy lasts",
  "tab2.man.favorite": "Favorite", // [ORIG]
  "tab2.man.favorite_tip": "Heroine prioritized for pursuit",
  "tab2.man.initiative": "Initiative",
  "tab2.man.initiative_short": "Init.",
  "tab2.man.money_short": "Money", // [ORIG]
  "tab2.man.eagerness": "Assertiveness", // [ORIG]
  "tab2.man.eagerness_tip": "How actively he approaches and invites heroines",
  "tab2.man.pushiness": "Pushiness",
  "tab2.man.pushiness_tip": "Whether he forces himself on rejection or ignores condom promises",
  "tab2.man.roughness_tip": "Foreplay length and intensity",
  "tab2.man.levity": "Openness",
  "tab2.man.levity_tip": "Openness to instigation, 3P, and lending lovers",

  // 全角色橫向對比總表
  "tab2.men_matrix.empty": "No male residents in this save.",
  "tab2.men_matrix.hint": "💡 Hover over pills or talent names for descriptions. Click header IDs (e.g. <code>man1</code>) to jump to individual edit.",
  "tab2.men_matrix.th_item": "Item \\ Character",
  "tab2.men_matrix.sec_base": "📌 Base Settings & 4 Stats",
  "tab2.men_matrix.row_stats": "Stats & Money",
  "tab2.men_matrix.sec_axes": "🎭 Personality 4 Axes",
  "tab2.men_matrix.sec_talents": "✨ Resident Talents (click to toggle, hover for details)",
  "tab2.hero_matrix.th_item": "Personality & Traits \\ Heroine",
  "tab2.hero_matrix.sec_traits": "🧠 9 Personality Dimensions & Fertility (click to switch)",
  "tab2.hero_matrix.sec_talents": "✨ Heroine Innate Talents (click to toggle)",

  // 仲介所候選人
  "tab2.recruits.title": "📋 Job Broker Recruits ({n} candidates)",
  "tab2.recruits.hint": "💡 Hover over labels or pills to view effect descriptions.",
  "tab2.recruits.btn_add": "➕ Add Default Candidate",
  "tab2.recruits.default_name": "New Recruit",
  "tab2.recruits.btn_remove": "🗑️ Remove",
  "tab2.recruits.card_title": "Candidate #{idx}: {name}",
  "tab2.recruits.lbl_talents": "Talents (multi-select, hover for info)",
  "tab2.recruits.name_pool": "Haru,Mako,Ren,Sora,Riku,Yuu,Kai,Souta,Haruto,Kanata,Shouta,Daisuke,Kenta,Takumi,Ryousuke,Kento,Yuuto,Itsuki,Tsubasa,Hayato,Ritsu,Eita,Minato,Asahi,Nagi,Saku,Rei,Tsukasa,Aoi,Kaede",
  "tab2.recruits.mode_tip": "Choose the weighted archetype rule used when adding or rerolling candidates",
  "tab2.recruits.mode_random_arch": "🎲 Random Archetype (8 Balanced)",
  "tab2.recruits.mode_chaos": "🌀 Full Random (Chaos)",
  "tab2.recruits.arch.naive": "🌱 Earnest & Devoted",
  "tab2.recruits.arch.chara": "🥂 Flirty Playboy",
  "tab2.recruits.arch.pushy": "🔥 Pushy & Dominant",
  "tab2.recruits.arch.femboy": "🎀 Gentle Femboy",
  "tab2.recruits.arch.futanari": "⚡ Assertive Futanari",
  "tab2.recruits.arch.ntr_specialist": "😈 NTR / Cuckold Enthusiast",
  "tab2.recruits.arch.grower": "📈 High-Growth Potential",
  "tab2.recruits.arch.sugar_daddy": "💰 Gentle Sugar Daddy",
  "tab2.recruits.allow_high_risk": "Allow High-Risk Talents (Night Raid/Drink/Blackmail)",
  "tab2.recruits.allow_high_risk_tip": "Includes night_raid, ply_drink, and blackmail in random pools. These may sharply drop affection and cause irreversible Dislike (≤-40)",
  "tab2.recruits.btn_reroll": "🎲 Reroll",
  "tab2.recruits.btn_reroll_tip": "Keep current name and reroll stats & talents using the selected mode above",
  "tab2.recruits.btn_reroll_name_tip": "Keep all stats & talents and pick a new name (cycles without repeats)",
  "tab2.recruits.tag_customized": "✏️ Custom",
  "tab2.recruits.dup_badge": "⚠️ Duplicate",
  "tab2.recruits.dup_tip": "Name collision: {who}",
  "tab2.recruits.dup_pc": "Protagonist",
  "tab2.recruits.dup_man": "Resident \"{name}\"",
  "tab2.recruits.dup_cand": "Candidate #{idx}",
  "tab2.recruits.roster_name_ph": "Enter roster name...",
  "tab2.recruits.roster_default_name": "Roster #{idx} ({n})",
  "tab2.recruits.roster_save": "💾 Save Roster",
  "tab2.recruits.roster_empty_save": "No candidates to save!",
  "tab2.recruits.roster_overwrite_confirm": "A roster named \"{name}\" already exists. Overwrite it?",
  "tab2.recruits.roster_select_empty": "(No saved rosters)",
  "tab2.recruits.roster_opt_fmt": "📦 {name} ({n})",
  "tab2.recruits.roster_load": "📂 Load (Replace)",
  "tab2.recruits.roster_append": "➕ Append",
  "tab2.recruits.roster_del": "🗑️ Delete",
  "tab2.recruits.roster_del_confirm": "Delete saved roster \"{name}\"?",
  "tab2.recruits.roster_dup_confirm": "Detected {n} duplicate name(s): {names}.\nAuto-rename colliding candidates?\n(Click Cancel to keep original names with a warning badge)",

  // blueprint_manager.js（角色純淨範本與整包備份）
  "bp.starter.tech_master": "🔧 High Skill / Low Stamina (Technician)",
  "bp.starter.stamina_tank": "💪 Zero Charm / Max Stamina (Slow-Burn)",
  "bp.starter.stealth_pro": "🕶️ Max Stealth (Peeking / Night Raid)",
  "bp.starter.hero_pure": "🕊️ Pure & Devoted (High Guard / Hard)",
  "bp.starter.hero_active": "🔥 Bold & High-Libido (Active / Open)",
  "bp.starter.hero_needy": "🥺 Clingy & Possessive (Needy / Jealous)",
  "bp.name_ph": "Blueprint name...",
  "bp.default_man_name": "Male Blueprint #{idx}",
  "bp.default_hero_name": "Heroine Blueprint #{idx}",
  "bp.btn_save": "💾 Save Blueprint",
  "bp.overwrite_confirm": "A blueprint named \"{name}\" already exists. Overwrite it?",
  "bp.select_empty": "(No saved blueprints)",
  "bp.btn_apply": "📥 Apply",
  "bp.apply_name": "Apply name too",
  "bp.btn_del": "🗑️ Delete",
  "bp.del_confirm": "Delete blueprint \"{name}\"?",
  "bp.btn_export_all": "📤 Export Backup",
  "bp.btn_export_all_tip": "Export all male/heroine blueprints and recruit rosters to a JSON file",
  "bp.btn_import_all": "📥 Import Backup",
  "bp.btn_import_all_tip": "Import and merge blueprints & rosters from a JSON backup (same names overwrite)",
  "bp.import_invalid": "Invalid file format! Please select a blueprint backup JSON exported by this tool.",
  "bp.import_ok": "Imported {man} male blueprint(s), {hero} heroine blueprint(s), and {roster} recruit roster(s).",
  "bp.btn_open_modal": "📋 Blueprint",
  "bp.hero_modal_title": "📋 [{name}] Heroine Blueprints",
  "bp.hero_modal_hint": "💡 Save [{name}]'s personality & innate talents as an exclusive or universal blueprint, or apply saved/default/save blueprints (acquired talents are preserved).",
  "bp.man_modal_title": "📋 [{name}] Male Blueprints",
  "bp.man_modal_hint": "💡 Save [{name}]'s base settings, 4 stats & talents as a blueprint, or apply any saved/save blueprint.",
  "bp.recruit_modal_title": "📋 Candidate [{name}] Male Blueprints",
  "bp.recruit_modal_hint": "💡 Save this candidate as a male blueprint, or apply any saved/save male blueprint (4 core stats are auto-adapted for recruits).",
  "bp.scope_universal": "Universal (All Heroines)",
  "bp.scope_universal_tip": "Unchecked: visible only for this heroine; Checked: available to all heroines",
  "bp.group_custom": "📌 Custom Blueprints",
  "bp.group_starters": "✨ Starter Blueprints (Read-Only)",
  "bp.group_hero_exclusive": "🎀 {name} Exclusive",
  "bp.group_hero_universal": "🌐 Universal Heroine Blueprints",
  "bp.group_hero_readonly": "🔒 {name} Default & Save (Read-Only)",
  "bp.group_save_orig": "💾 Current Save (Read-Only)",
  "bp.opt_default_fmt": "🔒 [Default] {name}",
  "bp.opt_orig_fmt": "💾 [Save] {name}",
  "bp.readonly_del_tip": "Starter, default, and save blueprints cannot be deleted (apply and save under a new name instead)",
  "bp.preview.title": "🔍 Blueprint Preview & Diff",
  "bp.preview.same": "✅ Identical to current",
  "bp.preview.diff_count": "⚡ {n} difference(s)",
  "bp.preview.th_item": "Field",
  "bp.preview.th_cur": "Current",
  "bp.preview.th_bp": "Blueprint",
  "bp.preview.talents": "Talents",
  "bp.preview.no_talents": "(None)",
  "bp.preview.empty": "No blueprint to preview",

  // tab_4_map.js — 視覺地圖與住房調度
  "tab4.map.no_chars_zone": "No one in this area",
  "tab4.map.btn_to_world": "🗺️ Switch to World Map",
  "tab4.map.page_title": "🗺️ Gensokyo Visual Map & Housing Assignment",
  "tab4.map.cols_btn": "{n} Cols",
  "tab4.map.btn_residents": "🏠 Manage Residents",
  "tab4.map.modal_residents_title": "🏠 Mansion & Row House Residents Manager",
  "tab4.map.legend_html": "💡 <strong>Live Icons</strong>: <code>💕</code>Sex | <code>❤️</code>Date | <code>💤</code>Asleep/Sedated | <code>🛁</code>Bathing | <code>💓</code>Solo | <code>👙</code>Nude | <code>🍺1~3</code>Drunk | <code>🔮</code>Orb | <code>📷</code>Spy Cam (Click a zone on the world map above to jump to its card).",
  "tab4.map.modal_map_title": "🗺️ Gensokyo Map & Floor Plans (Live Position & Permanent Room)",
  "tab4.map.modal_hint_zone": "💡 Viewing zone floor plan. Click bottom-right to switch to the world map.",
  "tab4.map.modal_hint_world": "💡 Click any zone on the world map to view its detailed floor plan.",
  "tab4.map.sleep_btn_tip": "Assign permanent residents or check out from this room",
  "tab4.map.modal_room_title": "🏠 [{title}] Room Residents",
  "tab4.map.residents_bar": "Residents: {names}",
  "tab4.map.move_placeholder": "🚶 Move...",
  "tab4.map.grp_pc": "👤 Protagonist",
  "tab4.map.grp_hero": "🎀 Heroines",
  "tab4.map.grp_man": "🧑 Male Residents",
  "tab4.map.room_modal_hint": "Assign permanent residents to [{title} ({id})] or check out existing residents.",
  "tab4.map.hero_res_since": "<strong>{name}</strong> (Moved in Day {day})",
  "tab4.map.btn_checkout": "🚪 Check Out",
  "tab4.map.man_res_lbl": "<strong>{name}</strong> (Male Resident)",
  "tab4.map.btn_unset_room": "🚪 Unset Room",
  "tab4.map.lodge_suffix": "{name} (Lodging)",
  "tab4.map.hero_lodge_lbl": "<strong>{name}</strong> (Lodging with {man})",
  "tab4.map.btn_unlodge": "💔 End Lodging",
  "tab4.map.mgr_lodge_room": "💕 Lodging with {man} ({room})",
  "tab4.map.mgr_lodge_noroom": "💕 Lodging with {man} (No room)",
  "tab4.map.room_empty": "No permanent residents assigned to this room.",
  "tab4.map.btn_assign": "➕ Assign to Room",
  "tab4.map.th_char": "Character",
  "tab4.map.th_own_room": "Current Permanent Room",
  "tab4.map.th_checkout": "Quick Check Out",

  // tab_3_history.js — 通用
  "tab3.need_save": "Please load a main save (save_*.json) first.",
  "tab3.btn_expand": "▸ Expand",
  "tab3.btn_collapse": "▾ Collapse",
  "tab3.btn_delete": "🗑️ Delete",
  "tab3.day_slot": "Day {day} ({slot})",

  // tab_3_history.js — 親密明細與懷孕證據鏈
  "tab3.sex.pick_hero": "🎀 Select Heroine to Audit / Edit Intimacy History",
  "tab3.sex.ev_title": "🧪 [Experimental] [{name}] Pregnancy Belief (believes) & Evidence Sync",
  "tab3.sex.ledger_title": "📊 [{name}] Intimacy Summary & Targeted Wipe",
  "tab3.sex.btn_wipe_all": "🧹 Wipe All History for This Heroine (Pure Reset)",
  "tab3.sex.confirm_wipe_all": "Completely wipe all intimacy, kiss, and creampie records for [{name}]?",
  "tab3.sex.th_actor": "Partner",
  "tab3.sex.th_kissed": "Kissed",
  "tab3.sex.th_sex": "Sex Count",
  "tab3.sex.th_consensual": "Consensual",
  "tab3.sex.th_creampie": "Creampie",
  "tab3.sex.th_cheat": "Cheating",
  "tab3.sex.th_max_sat": "Max Sat.",
  "tab3.sex.th_clean": "Targeted Cleanup",
  "tab3.sex.btn_wipe_both": "Wipe Both",
  "tab3.sex.btn_wipe_aware": "Wipe Memory Only",
  "tab3.sex.detail_title": "🔞 Individual Intimacy Snapshots",
  "tab3.sex.mode_all": "📖 Objective Ledger (sexlog.all)",
  "tab3.sex.mode_aware": "🧠 Heroine's Memory Ledger (sexlog.aware)",
  "tab3.sex.detail_empty": "No snapshot records in this ledger ({mode}).",
  "tab3.sex.actor_sub": "Partner: {actor} ({n} recent records)",
  "tab3.sex.rec_meta": "📍 <strong>{room}</strong> | Rel: <code>{rel}</code> | Initiator: <code>{inv}</code>",
  "tab3.sex.inv_her": "Her",
  "tab3.sex.inv_him": "Him",
  "tab3.sex.btn_del_rec": "🗑️ Delete Snapshot",
  "tab3.sex.flag_cheat": "Cheating",
  "tab3.sex.flag_condom": "Actual Condom",
  "tab3.sex.flag_bel_condom": "Believed Condom",
  "tab3.sex.flag_drunk": "Drunk",
  "tab3.sex.flag_forced": "Forced", // [ORIG]
  "tab3.sex.flag_coerced": "Coerced",
  "tab3.sex.flag_sleeping": "Sleeping",
  "tab3.sex.flag_hypno": "Hypno",
  "tab3.sex.flag_paid": "Paid",
  "tab3.sex.num_inside": "Inside",
  "tab3.sex.num_holed": "Pricked",
  "tab3.sex.num_orgasms": "Orgasms",
  "tab3.sex.num_faints": "Faints",
  "tab3.sex.num_pct": "Pleasure%",
  "tab3.sex.num_sat": "Satisfaction",

  // tab_3_history.js — 把柄與流言庫
  "tab3.intel.title": "🕵️ Character Intel & Secrets (Multi-Filter + Sort)",
  "tab3.intel.all_holder": "All Holders",
  "tab3.intel.all_actor": "All Actors (A)",
  "tab3.intel.all_about": "All Targets (B)",
  "tab3.intel.all_kind": "All Event Kinds (C)",
  "tab3.intel.all_source": "All Sources (D)",
  "tab3.intel.lbl_holder": "Holder",
  "tab3.intel.lbl_actor": "Actor (A)",
  "tab3.intel.lbl_about": "Target (B)",
  "tab3.intel.lbl_kind": "Kind (C)",
  "tab3.intel.lbl_source": "Source (D)",
  "tab3.intel.lbl_sort": "Sort By",
  "tab3.intel.sort_desc": "Day: New → Old",
  "tab3.intel.sort_asc": "Day: Old → New",
  "tab3.intel.sort_holder": "Group by Holder",
  "tab3.intel.row_html": "<span class=\"badge-day\">Day {day}</span> <strong>[{holder}]</strong> knows: <strong>{actor}</strong> → <strong>{about}</strong> <code>[{kind}]</code> (Source: {src})",
  "tab3.intel.empty": "No matching intel records.",
  "tab3.rumor.title": "🗣️ Village Rumors (flags.town_rumors)",
  "tab3.rumor.row_html": "<span class=\"badge-day\">Day {day}</span> Rumor: <strong>{actor}</strong> & <strong>{about}</strong> <code>[{kind}]</code> (Spread: {power})",
  "tab3.rumor.empty": "No village rumors currently.",

  // tab_3_history.js — 用藥與薰香歷史
  "tab3.drug.title": "💊 Drug & Incense History (pc.drug_log — {n} entries)",
  "tab3.drug.btn_clear": "🗑️ Clear All Drug Logs",
  "tab3.drug.confirm_clear": "Clear all {n} drug & incense history records?",
  "tab3.drug.empty": "No drug or incense usage records.",
  "tab3.drug.unknown": "Unknown Drug",
  "tab3.drug.via_incense": "Incense",
  "tab3.drug.via_direct": "Direct",
  "tab3.drug.row_html": "<span class=\"badge-day\">{daySlot}</span> Target: <strong>{actor}</strong> | Drug: <code>{drug}</code> | Via: {via}",

  // tab_3_history.js — 關係演變年表
  "tab3.tl.title": "📜 Major Relationship Timeline",
  "tab3.tl.all_char": "All Characters",
  "tab3.tl.ev_end": "🏆 Route / Ending Reached: <code>{key}</code>",
  "tab3.tl.ev_kiss": "💋 <strong>{name}</strong>'s First Kiss: {actor}",
  "tab3.tl.ev_sex": "❤️ <strong>{name}</strong>'s First Time: {actor}",
  "tab3.tl.ev_child": "👶 <strong>{name}</strong> Gave Birth (Father: {actor})",
  "tab3.tl.lbl_char": "Character",
  "tab3.tl.lbl_type": "Event Type",
  "tab3.tl.lbl_sort": "Sort",
  "tab3.tl.type_all": "All",
  "tab3.tl.type_end": "🏆 Ending",
  "tab3.tl.type_kiss": "💋 First Kiss",
  "tab3.tl.type_sex": "❤️ First Time",
  "tab3.tl.type_child": "👶 Birth",
  "tab3.tl.sort_asc": "Old → New",
  "tab3.tl.sort_desc": "New → Old",
  "tab3.tl.empty": "No matching timeline events.",

  // tab_3_history.js — 已觸發台詞圖鑑
  "tab3.dlg.title": "📖 Seen Dialogue & Event Text Index ({n} lines)",
  "tab3.dlg.btn_add_rule": "➕ Add Keyword Rule",
  "tab3.dlg.btn_clear": "🗑️ Clear Dialogue Index",
  "tab3.dlg.clear_tip": "Clears flags.text_days to shrink save size or reset seen lines",
  "tab3.dlg.confirm_clear": "Clear all {n} seen dialogue records (flags.text_days)?",
  "tab3.dlg.logic_and": "AND (Must include)",
  "tab3.dlg.logic_or": "OR (Any match)",
  "tab3.dlg.logic_not": "NOT (Exclude)",
  "tab3.dlg.kw_placeholder": "Enter keyword #{idx} (e.g., キス, 危ない日, {man})...",

  // tab_5_collection.js — 記憶寶珠庫
  "tab5.orb.unknown_man": "Unknown Male",
  "tab5.orb.modal_title": "🔮 Edit Memory Orb — Day {day} | {hero} × {man}",
  "tab5.orb.ext_progress": "📦 Collected Orbs ({file} | {n}/10)",
  "tab5.orb.ext_single": "💎 Saved Standalone Orb ({file})",
  "tab5.orb.ext_default": "💎 External Orb Editor (Load / Edit orbs/*.json or progress.json)",
  "tab5.orb.err_ext_fmt": "Invalid format! Please select 1_orb*.json from orbs/ or progress.json from your save folder.",
  "tab5.orb.err_json": "JSON parse failed: {err}",
  "tab5.orb.btn_load_ext": "📂 Load orbs/*.json or progress.json",
  "tab5.orb.btn_export_prog": "💾 Export progress.json",
  "tab5.orb.btn_export_single_ext": "💾 Export Standalone Orb",
  "tab5.orb.btn_close_ext": "✕ Close External File",
  "tab5.orb.ext_hint": "💡 <strong>3-Tier Orb Storage</strong>: Uncollected map orbs are in <code>save_*.json</code> (below); collected orbs are in <code>progress.json</code> (max 10); saved long-term orbs are in <code>orbs/1_orb*.json</code> (max 50). Drag & drop any of them to edit!",
  "tab5.orb.result_banner": "💬 Result Summary: {text}",
  "tab5.orb.prog_empty": "No collected orbs in this progress.json.",
  "tab5.orb.confirm_del_prog": "Remove this orb from progress.json?",
  "tab5.orb.map_title": "🔮 Current Save · Map Floating Orbs ({n})",
  "tab5.orb.alert_import_ok": "Imported {n} Memory Orb(s) onto the map!",
  "tab5.orb.alert_import_fail": "Invalid format: no valid orb structure found.",
  "tab5.orb.err_import_json": "Failed to parse orb JSON: {err}",
  "tab5.orb.btn_import": "📥 Import Orb to Map",
  "tab5.orb.btn_clear_map": "🗑️ Clear Map Orbs",
  "tab5.orb.confirm_clear_map": "Delete all {n} Memory Orbs on the map?",
  "tab5.orb.map_empty": "No uncollected Memory Orbs on the map.",
  "tab5.orb.you_default": "You",
  "tab5.orb.unknown_place": "Unknown Place",
  "tab5.orb.summary_meta": "📍 {place} | Orgasms {orgasms} | Faints {faints} | Pleasure {pleasure} | {steps} steps",
  "tab5.orb.tag_noncon": " | <span style=\"color:#f38ba8;\">[Non-con]</span>",
  "tab5.orb.tag_watched": " | <span style=\"color:#fab387;\">[Watched]</span>",
  "tab5.orb.btn_edit": "✏️ Edit Params & Lines",
  "tab5.orb.btn_export_one": "📤 Export Orb",
  "tab5.orb.lbl_day": "Recorded Day",
  "tab5.orb.lbl_place": "Display Place",
  "tab5.orb.lbl_orgasms": "Orgasms",
  "tab5.orb.lbl_faints": "Faints",
  "tab5.orb.lbl_pleasure": "Max Pleasure Sum",
  "tab5.orb.lbl_surpass": "Surpass Note",
  "tab5.orb.lbl_noncon": "Non-con Flag",
  "tab5.orb.lbl_watched": "Watched Flag",
  "tab5.orb.lbl_hero_name": "Heroine List Name",
  "tab5.orb.lbl_pc_title_name": "Title Name (default 'You')",
  "tab5.orb.lbl_man_name": "Male List Name",
  "tab5.orb.lbl_result_edit": "💬 Result Summary / Satisfaction:",
  "tab5.orb.lbl_replace_name": "🔄 Batch Replace Name in Dialogue:",
  "tab5.orb.ph_old_name": "Old name",
  "tab5.orb.ph_new_name": "New name...",
  "tab5.orb.btn_replace": "✨ Replace All Steps",
  "tab5.orb.alert_replace_empty": "Please enter both the old name and the new name!",
  "tab5.orb.alert_replace_ok": "Done! Updated \"{oldVal}\" ➔ \"{newVal}\" across {n} dialogue line(s).",
  "tab5.orb.step_cues": " | Cues: {cues}",
  "tab5.orb.step_meter": "Pleasure:{val}%",

  // tab_5_collection.js — 照片與偷拍相簿
  "tab5.cam.title": "📹 Installed Hidden Cameras (pc.spy_cameras — {n})",
  "tab5.cam.bag_count": "In Bag: {n}",
  "tab5.cam.hint": "💡 Active hidden cameras save captures directly to the photo album below (tagged <code>via: camera</code>). Install or pick up cameras directly here.",
  "tab5.cam.empty": "No hidden cameras are currently installed.",
  "tab5.cam.btn_pickup": "🎒 Pick Up (+1)",
  "tab5.cam.btn_remove": "🗑️ Remove Only",
  "tab5.cam.btn_clear_pickup": "🎒 Pick Up All",
  "tab5.cam.confirm_clear_pickup": "Pick up all {n} installed hidden camera(s) and return them to your inventory?",
  "tab5.cam.add_ph": "Select a room to install a hidden camera...",
  "tab5.cam.btn_install": "➕ Install",
  "tab5.cam.all_installed": "Installed in all rooms",
  "tab5.photo.title": "📷 Photos & Spy Cam Album (pc.photos — {n})",
  "tab5.photo.btn_clear": "🗑️ Clear All Photos",
  "tab5.photo.confirm_clear": "Clear all {n} photos?",
  "tab5.photo.hint": "💡 Both manual photos and hidden camera captures (<code>via: camera</code>) are stored here. Uncheck \"Spent\" to restore sold/used photos.",
  "tab5.photo.empty": "No photos taken.",
  "tab5.photo.filter_empty": "No photos match this source filter.",
  "tab5.photo.filter_all": "All ({n})",
  "tab5.photo.filter_manual": "📷 Manual ({n})",
  "tab5.photo.filter_cam": "📹 Spy Cam ({n})",
  "tab5.photo.th_time": "Time",
  "tab5.photo.th_source": "Source",
  "tab5.photo.th_about": "Subject",
  "tab5.photo.th_kind": "Kind",
  "tab5.photo.th_look": "Outfit / Face",
  "tab5.photo.th_room": "Location", // [ORIG]
  "tab5.photo.th_preg": "Preg",
  "tab5.photo.th_spent": "Spent",
  "tab5.photo.th_act": "Action",
  "tab5.photo.src_manual": "📷 Manual",
  "tab5.photo.src_cam": "📹 Spy Cam",
  "tab5.photo.tag_secret": "Secret",
  "tab5.photo.kind.hame": "Intimate", // [TEMP]
  "tab5.photo.kind.bath": "Bathing", // [TEMP]
  "tab5.photo.kind.solo": "Solo", // [TEMP]
  "tab5.photo.kind.sleep_sex": "Sleep Sex", // [TEMP]
  "tab5.photo.kind.drunk_sex": "Drunk Sex", // [TEMP]
  "tab5.photo.kind.sex": "Sex Capture", // [TEMP]
  "tab5.photo.preg_yes": "🤰 Yes",
  "tab5.photo.spy_title": "📹 Legacy Spy Shot Buffer (pc.spy_shots — {n})",
  "tab5.photo.btn_clear_spy": "🗑️ Clear Buffer",
  "tab5.photo.confirm_clear_spy": "Clear all {n} legacy spy shot entries?",
  "tab5.photo.spy_empty": "No legacy spy shots.",

  // map_data.js — 7 大區域
  "map.zone.forest": "🌲 Forest of Magic", // [ORIG]
  "map.zone.mountain": "⛰️ Youkai Mountain", // [ORIG]
  "map.zone.house": "🏯 Mansion", // [ORIG]
  "map.zone.scarlet": "🏰 Scarlet Devil Mansion", // [ORIG]
  "map.zone.nagaya": "🏘️ Row House", // [ORIG]
  "map.zone.shrine": "⛩️ Hakurei Shrine", // [ORIG]
  "map.zone.village": "🏮 Human Village", // [ORIG]

  // map_data.js — 房間名稱
  "map.room.forest_path": "Forest path", // [ORIG]
  "map.room.forest_mushroom": "Mushroom patch", // [ORIG]
  "map.room.forest_marisa": "Kirisame Magic Shop", // [ORIG]
  "map.room.forest_alice": "Alice's House", // [ORIG]
  "map.room.mountain_trail": "Mountain trail", // [ORIG]
  "map.room.mountain_river": "Riverbank", // [ORIG]
  "map.room.mountain_moriya": "Moriya Shrine grounds", // [ORIG]
  "map.room.mountain_sanae": "Sanae's Room", // [ORIG]
  "map.room.mountain_nitori": "Nitori's House", // [ORIG]
  "map.room.living": "Living room", // [ORIG]
  "map.room.shower": "Bath", // [ORIG]
  "map.room.corridor": "Hall", // [ORIG]
  "map.room.room_pc": "Your room", // [ORIG]
  "map.room.room_1": "Vacant room 1", // [ORIG]
  "map.room.room_2": "Vacant room 2", // [ORIG]
  "map.room.room_3": "Vacant room 3", // [ORIG]
  "map.room.room_4": "Vacant room 4", // [ORIG]
  "map.room.room_5": "Vacant room 5", // [ORIG]
  "map.room.scarlet_library": "Library", // [ORIG]
  "map.room.scarlet_hall": "Great Hall", // [ORIG]
  "map.room.scarlet_sakuya": "Sakuya's Room", // [ORIG]
  "map.room.scarlet_gate": "Gate", // [ORIG]
  "map.room.scarlet_lake": "Lakeshore", // [ORIG]
  "map.room.nagaya_gate": "Entrance", // [ORIG]
  "map.room.nagaya_living": "Living room", // [ORIG]
  "map.room.nagaya_room_1": "Room 1", // [ORIG]
  "map.room.nagaya_room_2": "Room 2", // [ORIG]
  "map.room.nagaya_room_3": "Room 3", // [ORIG]
  "map.room.nagaya_room_4": "Room 4", // [ORIG]
  "map.room.nagaya_room_5": "Room 5", // [ORIG]
  "map.room.shrine_grounds": "Shrine Grounds", // [ORIG]
  "map.room.shrine_hall": "Worship Hall", // [ORIG]
  "map.room.shrine_woods": "Back Woods", // [ORIG]
  "map.room.shrine_reimu": "Reimu's Room", // [ORIG]
  "map.room.village_school": "Terakoya School", // [ORIG]
  "map.room.village_market": "Nitori's Shop", // [ORIG]
  "map.room.village_backshop": "Back-alley shop", // [ORIG]
  "map.room.village_street": "Main Street", // [ORIG]
  "map.room.village_agency": "Job Broker", // [ORIG]
  "map.room.village_bamboo": "Bamboo Forest", // [ORIG]
  "map.room.village_inn": "Love Inn", // [ORIG]

  // map_data.js — 房間特殊備註
  "map.note.room_4": "Game v0.13 floor plan may label this as Room 5 (internal ID: room_4)",
  "map.note.room_5": "Game v0.13 floor plan may label this as Room 4 (internal ID: room_5)",

  // PILL_OPTIONS — 男角模板與能力
  "const.pill.pattern.naive": "Earnest guy", // [ORIG]
  "const.pill.pattern.naive.desc": "Honest attitude, lower initial assertiveness",
  "const.pill.pattern.chara": "Playboy", // [ORIG]
  "const.pill.pattern.chara.desc": "Outgoing and flirty, good at chatting up girls",
  "const.pill.pattern.pushy": "Pushy guy", // [ORIG]
  "const.pill.pattern.pushy.desc": "Aggressive style, tends to push forward forcefully",
  "const.pill.pattern.femboy": "Femboy", // [ORIG]
  "const.pill.pattern.femboy.desc": "Androgynous appearance",
  "const.pill.pattern.futanari": "Futanari", // [ORIG]
  "const.pill.pattern.futanari.desc": "Futanari constitution",
  "const.pill.power.weak": "Weak", // [ORIG]
  "const.pill.power.weak.desc": "Weak persuasion and strength compared to protagonist",
  "const.pill.power.mid": "Medium", // [ORIG]
  "const.pill.power.mid.desc": "Persuasion and strength on par with protagonist",
  "const.pill.power.strong": "Strong", // [ORIG]
  "const.pill.power.strong.desc": "Good at persuasion, goes after protagonist's lovers early",
  "const.pill.power.strongest": "Strongest", // [ORIG]
  "const.pill.power.strongest.desc": "Flirts right in front of protagonist and targets lovers from Day 1",
  "const.pill.size.tiny": "Tiny", // [ORIG]
  "const.pill.size.tiny.desc": "Tiny size: easy entry, rarely causes pain",
  "const.pill.size.small": "Smallish", // [ORIG]
  "const.pill.size.small.desc": "Smallish size: lower strain",
  "const.pill.size.large": "Big", // [ORIG]
  "const.pill.size.large.desc": "Big size: higher pleasure and strain",
  "const.pill.size.huge": "Extra large", // [ORIG]
  "const.pill.size.huge.desc": "Extra large: painful at first, very high pleasure once developed",
  "const.pill.cum_speed.early": "Early",
  "const.pill.cum_speed.early.desc": "Finishes quickly",
  "const.pill.cum_speed.normal": "Normal", // [ORIG]
  "const.pill.cum_speed.normal.desc": "Standard stamina",
  "const.pill.cum_speed.late": "Late",
  "const.pill.cum_speed.late.desc": "Lasts long, easier to make partner climax repeatedly",
  "const.pill.favorite.reimu": "Reimu", // [ORIG]
  "const.pill.favorite.reimu.desc": "Prioritizes pursuing Reimu Hakurei",
  "const.pill.favorite.marisa": "Marisa", // [ORIG]
  "const.pill.favorite.marisa.desc": "Prioritizes pursuing Marisa Kirisame",
  "const.pill.favorite.sanae": "Sanae", // [ORIG]
  "const.pill.favorite.sanae.desc": "Prioritizes pursuing Sanae Kochiya",
  "const.pill.favorite.sakuya": "Sakuya", // [ORIG]
  "const.pill.favorite.sakuya.desc": "Prioritizes pursuing Sakuya Izayoi",
  "const.pill.favorite.alice": "Alice", // [ORIG]
  "const.pill.favorite.alice.desc": "Prioritizes pursuing Alice Margatroid",
  "const.pill.favorite.nitori": "Nitori", // [ORIG]
  "const.pill.favorite.nitori.desc": "Prioritizes pursuing Nitori Kawashiro",
  "const.pill.fertility.off": "Off", // [ORIG]
  "const.pill.fertility.off.desc": "Cannot get pregnant",
  "const.pill.fertility.low": "Low", // [ORIG]
  "const.pill.fertility.low.desc": "Lower pregnancy chance",
  "const.pill.fertility.normal": "Normal", // [ORIG]
  "const.pill.fertility.normal.desc": "Standard pregnancy chance",
  "const.pill.fertility.high": "High", // [ORIG]
  "const.pill.fertility.high.desc": "Higher pregnancy chance",
  "const.pill.fertility.certain": "Certain", // [ORIG]
  "const.pill.fertility.certain.desc": "Guaranteed pregnancy on Danger Day unprotected creampie",
  "const.pill.eagerness.shy": "Reduced", // [ORIG]
  "const.pill.eagerness.shy.desc": "Rarely invites first, takes things slowly",
  "const.pill.eagerness.normal": "Normal", // [ORIG]
  "const.pill.eagerness.normal.desc": "Meets moderately and invites reasonably early",
  "const.pill.eagerness.eager": "Eager", // [TEMP]
  "const.pill.eagerness.eager.desc": "Meets frequently and invites immediately",
  "const.pill.pushiness.yields": "Backs off", // [TEMP]
  "const.pill.pushiness.yields.desc": "Backs off if refused; respects condom requests",
  "const.pill.pushiness.persists": "Persists", // [TEMP]
  "const.pill.pushiness.persists.desc": "May force if stamina is high; may slip off condom",
  "const.pill.pushiness.forceful": "By force", // [TEMP]
  "const.pill.pushiness.forceful.desc": "Forces on rejection and never wears a condom",
  "const.pill.roughness.gentle": "Gentle", // [TEMP]
  "const.pill.roughness.normal": "Normal", // [ORIG]
  "const.pill.roughness.rough": "Intense", // [TEMP]
  "const.pill.levity.stiff": "Stiff (30%)", // [TEMP]
  "const.pill.levity.stiff.desc": "Unlikely to accept instigation/3P; lending limited to oral",
  "const.pill.levity.normal": "Normal (50%)", // [TEMP]
  "const.pill.levity.normal.desc": "Sometimes accepts instigation/3P; lending requires condom",
  "const.pill.levity.light": "Easy (80%)", // [TEMP]
  "const.pill.levity.light.desc": "Easily accepts instigation/3P; no restrictions on lending",

  // PILL_OPTIONS — 女角九大個性維度
  "const.pill.h_sociability.aloof": "Not much...", // [ORIG]
  "const.pill.h_sociability.aloof.desc": "Rarely socializes proactively",
  "const.pill.h_sociability.reserved": "Reduced", // [ORIG]
  "const.pill.h_sociability.reserved.desc": "Reserved and cautious",
  "const.pill.h_sociability.sociable": "Sociable", // [ORIG]
  "const.pill.h_sociability.sociable.desc": "Enjoys chatting and interacting",
  "const.pill.h_sociability.outgoing": "Social butterfly", // [ORIG]
  "const.pill.h_sociability.outgoing.desc": "Very high sociability, warms up quickly",
  "const.pill.h_chastity.lover_only": "Lover only", // [ORIG]
  "const.pill.h_chastity.lover_only.desc": "Only intimate with an official lover",
  "const.pill.h_chastity.cautious": "Careful", // [ORIG]
  "const.pill.h_chastity.cautious.desc": "Cautious about physical intimacy",
  "const.pill.h_chastity.moody": "Depends on mood",
  "const.pill.h_chastity.moody.desc": "Decides based on current mood and atmosphere",
  "const.pill.h_chastity.easy": "Sleeps with anyone", // [ORIG]
  "const.pill.h_chastity.easy.desc": "Open chastity (may not display in-game)",
  "const.pill.h_fickleness.devoted": "Devoted", // [ORIG]
  "const.pill.h_fickleness.devoted.desc": "Devoted; refuses other confessions while having a lover",
  "const.pill.h_fickleness.careful": "Careful", // [ORIG]
  "const.pill.h_fickleness.careful.desc": "Careful when choosing a romantic partner",
  "const.pill.h_fickleness.fickle": "Fickle", // [ORIG]
  "const.pill.h_fickleness.fickle.desc": "Easily swayed by others (prone to drifting)",
  "const.pill.h_jealousy.easygoing": "Easygoing", // [ORIG]
  "const.pill.h_jealousy.easygoing.desc": "Easygoing, rarely gets jealous",
  "const.pill.h_jealousy.jealous": "Jealous", // [ORIG]
  "const.pill.h_jealousy.jealous.desc": "Strong jealousy; mood drops sharply if cheating is discovered",
  "const.pill.h_jealousy.possessive": "Possessive", // [ORIG]
  "const.pill.h_jealousy.possessive.desc": "Extremely possessive",
  "const.pill.h_initiative.passive": "Passive", // [ORIG]
  "const.pill.h_initiative.passive.desc": "Waits passively for invitations",
  "const.pill.h_initiative.modest": "Reduced", // [ORIG]
  "const.pill.h_initiative.modest.desc": "Occasionally approaches first",
  "const.pill.h_initiative.active": "Active", // [ORIG]
  "const.pill.h_initiative.active.desc": "Actively invites or initiates late-night visits",
  "const.pill.h_sensitivity.slightly_dull": "Somewhat dull", // [ORIG]
  "const.pill.h_sensitivity.slightly_dull.desc": "Pleasure builds up slower",
  "const.pill.h_sensitivity.sensitive": "Sensitive", // [ORIG]
  "const.pill.h_sensitivity.sensitive.desc": "Sensitive body, builds pleasure and climaxes easily",
  "const.pill.h_loneliness.fine": "Fine", // [ORIG]
  "const.pill.h_loneliness.fine.desc": "Does not accumulate loneliness when alone",
  "const.pill.h_loneliness.sometimes": "Sometimes", // [ORIG]
  "const.pill.h_loneliness.sometimes.desc": "Occasionally feels lonely",
  "const.pill.h_loneliness.lonely": "Gets lonely", // [ORIG]
  "const.pill.h_loneliness.lonely.desc": "Gets lonely easily and craves company",
  "const.pill.h_loneliness.needy": "Needy", // [ORIG]
  "const.pill.h_loneliness.needy.desc": "Very needy; seeks comfort from others if neglected",
  "const.pill.h_libido.low": "Reduced", // [ORIG]
  "const.pill.h_libido.low.desc": "Lust rises slowly",
  "const.pill.h_libido.modest": "Reduced", // [ORIG]
  "const.pill.h_libido.modest.desc": "Standard lust growth rate",
  "const.pill.h_libido.high": "Insatiable", // [ORIG]
  "const.pill.h_libido.high.desc": "Very high libido, gets aroused quickly",
  "const.pill.h_shyness.shy": "Shy", // [ORIG]
  "const.pill.h_shyness.shy.desc": "Shy and dislikes being watched",
  "const.pill.h_shyness.normal": "Normal", // [ORIG]
  "const.pill.h_shyness.normal.desc": "Average shyness",
  "const.pill.h_shyness.bold": "Bold", // [ORIG]
  "const.pill.h_shyness.bold.desc": "Bold; little resistance to being watched or exposed",

  // VERIFIED_OPTIONS — 下拉選單選項
  "const.opt.slot.early": "Early morning", // [ORIG]
  "const.opt.slot.morning": "Morning", // [ORIG]
  "const.opt.slot.noon": "Daytime", // [ORIG]
  "const.opt.slot.evening": "Evening", // [ORIG]
  "const.opt.slot.night": "Night", // [ORIG]
  "const.opt.slot.late": "Late Night", // [ORIG]
  "const.opt.judge.difficulty": "By Difficulty", // [TEMP]
  "const.opt.judge.auto_success": "Auto Success", // [TEMP]
  "const.opt.judge.auto_fail": "Auto Fail", // [TEMP]
  "const.opt.difficulty.easy": "Easy", // [TEMP]
  "const.opt.difficulty.normal": "Normal", // [ORIG]
  "const.opt.difficulty.hard": "Hard", // [TEMP]
  "const.opt.lend_level.all": "Allow All", // [TEMP]
  "const.opt.lend_level.condom": "Condom Required", // [TEMP]
  "const.opt.lend_level.mouth": "Oral Only", // [TEMP]
  "const.opt.lend_level.none": "Not Allowed", // [TEMP]
  "const.opt.relation.stranger": "Acquaintance", // [ORIG]
  "const.opt.relation.friend": "Friend", // [ORIG]
  "const.opt.relation.crush": "Crush", // [ORIG]
  "const.opt.relation.lover": "Lover", // [ORIG]
  "const.opt.relation.wavering": "Drifting", // [ORIG]
  "const.opt.relation.quarrel": "Fighting", // [ORIG]
  "const.opt.relation.ex": "Ex-Lover", // [ORIG]
  "const.opt.relation.hate": "Wary / Dislike", // [ORIG]
  "const.opt.relation.coerced": "Blackmailed", // [ORIG]
  "const.opt.relation.submit": "Submission", // [ORIG]
  "const.opt.target_heroine.empty": "No Target (Empty)", // [TEMP]
  "const.opt.target_heroine.reimu": "Reimu", // [ORIG]
  "const.opt.target_heroine.marisa": "Marisa", // [ORIG]
  "const.opt.target_heroine.sanae": "Sanae", // [ORIG]
  "const.opt.target_heroine.sakuya": "Sakuya", // [ORIG]
  "const.opt.target_heroine.alice": "Alice", // [ORIG]
  "const.opt.target_heroine.nitori": "Nitori", // [ORIG]
  "const.opt.permanent_room.empty": "No Permanent Room (Lives outside)",
  "const.opt.permanent_room.room_1": "Mansion: Vacant room 1", // [ORIG]
  "const.opt.permanent_room.room_2": "Mansion: Vacant room 2", // [ORIG]
  "const.opt.permanent_room.room_3": "Mansion: Vacant room 3", // [ORIG]
  "const.opt.permanent_room.room_4": "Mansion: Vacant room 4", // [ORIG]
  "const.opt.permanent_room.room_5": "Mansion: Vacant room 5", // [ORIG]
  "const.opt.permanent_room.room_pc": "Mansion: Your room", // [ORIG]
  "const.opt.permanent_room.nagaya_room_1": "Row House: Room 1", // [ORIG]
  "const.opt.permanent_room.nagaya_room_2": "Row House: Room 2", // [ORIG]
  "const.opt.permanent_room.nagaya_room_3": "Row House: Room 3", // [ORIG]
  "const.opt.permanent_room.nagaya_room_4": "Row House: Room 4", // [ORIG]
  "const.opt.permanent_room.nagaya_room_5": "Row House: Room 5", // [ORIG]

  // REL_LABELS
  "const.rel.stranger": "Acquaintance", // [ORIG]
  "const.rel.friend": "Friend", // [ORIG]
  "const.rel.crush": "Crush", // [ORIG]
  "const.rel.lover": "Lover", // [ORIG]
  "const.rel.wavering": "Drifting", // [ORIG]
  "const.rel.quarrel": "Fighting", // [ORIG]
  "const.rel.ex": "Ex-Lover", // [ORIG]
  "const.rel.hate": "Wary / Dislike", // [ORIG]
  "const.rel.coerced": "Blackmailed", // [ORIG]
  "const.rel.submit": "Submission", // [ORIG]

  // VERIFIED_MEN_TALENTS
  "const.talent.men.night_raid": "Night raid", // [TEMP]
  "const.talent.men.night_raid.desc": "Sneaks into sleeping heroines' rooms late at night",
  "const.talent.men.ply_drink": "Ply with drink", // [TEMP]
  "const.talent.men.ply_drink.desc": "Gets target drunk in the living room at night and takes her to his room",
  "const.talent.men.blackmail": "Blackmail", // [TEMP]
  "const.talent.men.blackmail.desc": "Uses witnessed/heard leverage to blackmail heroines",
  "const.talent.men.womanizer": "Womanizer", // [ORIG]
  "const.talent.men.womanizer.desc": "Moves on to another unconquered heroine after succeeding",
  "const.talent.men.buys_sex": "Buys with money", // [ORIG]
  "const.talent.men.buys_sex.desc": "Offers money when about to be refused",
  "const.talent.men.ntr_hobby": "Partner-stealing kink", // [ORIG]
  "const.talent.men.ntr_hobby.desc": "Asks protagonist to lend him his lover",
  "const.talent.men.lend_demand": "Cuckold kink", // [ORIG]
  "const.talent.men.lend_demand.desc": "Likes letting protagonist sleep with his lover and hearing about it afterward",
  "const.talent.men.leads": "Likes to lead", // [ORIG]
  "const.talent.men.leads.desc": "Higher pleasure for both when he takes the lead",
  "const.talent.men.wants_led": "Likes to be led", // [ORIG]
  "const.talent.men.wants_led.desc": "Higher pleasure when led by the woman",
  "const.talent.men.backs_off": "Backs off", // [ORIG]
  "const.talent.men.backs_off.desc": "Backs off upon learning the target already has a lover",
  "const.talent.men.elope": "Elopes", // [ORIG]
  "const.talent.men.elope.desc": "Elopes from the mansion with a heroine who becomes his lover",
  "const.talent.men.grow_charm": "Charmer", // [ORIG]
  "const.talent.men.grow_charm.desc": "Greatly boosts Charm growth speed",
  "const.talent.men.grow_stealth": "Light-footed", // [ORIG]
  "const.talent.men.grow_stealth.desc": "Greatly boosts Stealth growth speed",
  "const.talent.men.grow_vitality": "Full of energy", // [ORIG]
  "const.talent.men.grow_vitality.desc": "Easier to raise max Stamina when training",
  "const.talent.men.grow_skill": "Dexterous", // [ORIG]
  "const.talent.men.grow_skill.desc": "Greatly boosts Technique growth speed",
  "const.talent.men.potent": "Potent", // [ORIG]
  "const.talent.men.potent.desc": "High ejaculation volume, very likely to impregnate",

  // INNATE_HEROINE_TALENTS
  "const.talent.hero.money_weak": "Weak to money", // [ORIG]
  "const.talent.hero.money_weak.desc": "Hard to refuse monetary offers",
  "const.talent.hero.drinker": "Drinker", // [ORIG]
  "const.talent.hero.drinker.desc": "Often drinks in the living room at night",
  "const.talent.hero.strong_drinker": "Holds their liquor", // [ORIG]
  "const.talent.hero.strong_drinker.desc": "High alcohol tolerance, hard to get drunk",
  "const.talent.hero.flirty": "Fickle", // [ORIG]
  "const.talent.hero.flirty.desc": "Easily accepts flirty invitations",
  "const.talent.hero.night_owl": "Night owl", // [ORIG]
  "const.talent.hero.night_owl.desc": "Often walks around late at night",
  "const.talent.hero.danger_heat": "Risky-day heat", // [ORIG]
  "const.talent.hero.danger_heat.desc": "Lust builds up much faster on Danger Days",
  "const.talent.hero.guiltless": "Little guilt", // [ORIG]
  "const.talent.hero.guiltless.desc": "Feels little guilt when cheating",
  "const.talent.hero.temperamental": "Moody", // [ORIG]
  "const.talent.hero.temperamental.desc": "Large mood swings",
  "const.talent.hero.dependent": "Dependent", // [ORIG]
  "const.talent.hero.dependent.desc": "Clingy and emotionally dependent",
  "const.talent.hero.crybaby": "Crybaby", // [ORIG]
  "const.talent.hero.crybaby.desc": "Prone to crying",
  "const.talent.hero.shy_stranger": "Shy with strangers", // [ORIG]
  "const.talent.hero.shy_stranger.desc": "Higher initial guard against strangers",
  "const.talent.hero.cool": "Calm", // [ORIG]
  "const.talent.hero.cool.desc": "Calm and composed attitude",
  "const.talent.hero.serious": "Diligent", // [ORIG]
  "const.talent.hero.serious.desc": "Serious and diligent; stays at her post during daytime and refuses daytime invitations",

  // ACQUIRED_HEROINE_TALENTS
  "const.talent.acq.sensitive_mouth": "Sensitive mouth", // [ORIG]
  "const.talent.acq.sensitive_mouth.desc": "Greatly boosts pleasure from kissing and oral",
  "const.talent.acq.sensitive_breast": "Sensitive breasts", // [ORIG]
  "const.talent.acq.sensitive_breast.desc": "Greatly boosts pleasure from breast stimulation",
  "const.talent.acq.sensitive_pussy": "Sensitive pussy", // [ORIG]
  "const.talent.acq.sensitive_pussy.desc": "Greatly boosts pleasure from fingering, oral, and insertion",
  "const.talent.acq.lewd": "Lewd", // [ORIG]
  "const.talent.acq.lewd.desc": "Her Lust is one level stronger and her Chastity one level looser.\nMore likely to invite non-lovers herself, and goes along with it even when pushed down by force.\nThe day after sleeping with a lodger, she sometimes comes to tell you herself", // [ORIG]
  "const.talent.acq.creampie_lover": "Loves creampies", // [ORIG]
  "const.talent.acq.creampie_lover.desc": "Has learned to love being cum inside.\nHer lines change", // [ORIG]
  "const.talent.acq.cheater": "Cheater", // [TEMP]
  "const.talent.acq.cheater.desc": "Readily accepts others' invitations even with a lover",
  "const.talent.acq.motherly": "Motherly", // [TEMP]
  "const.talent.acq.motherly.desc": "Awakened after giving birth with unique dialogue",
  "const.talent.acq.tells_all": "Tells all", // [TEMP]
  "const.talent.acq.tells_all.desc": "Likes telling others about last night's events the next day",
  "const.talent.acq.exhibitionist": "Exhibitionist", // [TEMP]
  "const.talent.acq.exhibitionist.desc": "Enjoys exposure or outdoor acts",
  "const.talent.acq.milk": "Lactating", // [TEMP]
  "const.talent.acq.milk.desc": "Gained when noticing pregnancy; fades some time after birth",
  "const.talent.acq.seducer": "Seducer", // [TEMP]
  "const.talent.acq.seducer.desc": "Gained after paying living expenses with her body 3 times",
  "const.talent.acq.sells_body": "Sells body", // [TEMP]
  "const.talent.acq.sells_body.desc": "Gained after repeated paid sex (paid_sex); in-game name unverified",

  // VERIFIED_UPGRADES
  "const.upgrade.peephole": "Peephole", // [ORIG]
  "const.upgrade.secret_passage": "Secret passage", // [ORIG]
  "const.upgrade.big_bed": "Big bed", // [ORIG]
  "const.upgrade.liquor_shelf": "Living room liquor shelf", // [ORIG]
  "const.upgrade.kitchen": "Kitchen and dining room remodel", // [ORIG]
  "const.upgrade.futon": "New futon", // [ORIG]
  "const.upgrade.kotatsu": "Living room kotatsu", // [ORIG]
  "const.upgrade.tatami": "New tatami and shoji", // [ORIG]
  "const.upgrade.garden": "Garden and entrance upkeep", // [ORIG]
  "const.upgrade.roof": "Roof and shutter repairs", // [ORIG]
  "const.upgrade.lamp": "Kappa lamp", // [ORIG]
  "const.upgrade.pump": "Well hand pump", // [ORIG]
  "const.upgrade.bath": "Bath renovation", // [ORIG]
  "const.upgrade.grand_bath": "Cypress grand bath", // [ORIG]
  "const.upgrade.gold_statue": "Golden Nitori statue", // [ORIG]
  "const.upgrade.koi_pond": "Big garden pond with koi", // [ORIG]
  "const.upgrade.signboard": "Mansion signboard", // [ORIG]

  // VERIFIED_ITEMS
  "const.item.vigor": "Recovery potion", // [ORIG]
  "const.item.sedative": "Numbing potion", // [ORIG]
  "const.item.aphro": "Aphrodisiac", // [ORIG]
  "const.item.ovul": "Ovulation inducer", // [ORIG]
  "const.item.forget": "Amnesia potion", // [ORIG]
  "const.item.stamina": "Virility tonic", // [ORIG]
  "const.item.sleep": "Sleeping pill", // [ORIG]
  "const.item.camera": "Camera", // [ORIG]
  "const.item.spy_camera": "Hidden camera", // [ORIG]
  "const.item.master_key": "Master key", // [ORIG]
  "const.item.letter_paper": "Letter paper", // [ORIG]
  "const.item.sake": "Sake", // [ORIG]
  "const.item.ring": "Ring", // [ORIG]
  "const.item.holed_condom": "Pricked condom", // [ORIG]
  "const.item.aphro_incense": "Aphrodisiac incense", // [ORIG]
  "const.item.sleep_incense": "Sleep incense", // [ORIG]
  "const.item.yokan": "Yokan", // [ORIG]
  "const.item.tea": "Fine green tea", // [ORIG]
  "const.item.mushroom": "Rare mushroom", // [ORIG]
  "const.item.book": "Old book", // [ORIG]
  "const.item.manju": "Manju", // [ORIG]
  "const.item.ribbon": "Silk ribbon", // [ORIG]
  "const.item.black_tea": "Imported black tea", // [ORIG]
  "const.item.flowers": "Bouquet", // [ORIG]
  "const.item.fine_sake": "Fine sake", // [ORIG]
  "const.item.aburaage": "Fried tofu", // [ORIG]
  "const.item.cloth": "Doll cloth", // [ORIG]
  "const.item.peach": "Peach", // [ORIG]
  "const.item.bamboo_shoot": "Bamboo shoot", // [ORIG]
  "const.item.cucumber": "Cucumber", // [ORIG]
  "const.item.gear": "Machine parts", // [ORIG]
  "const.item.fish_small": "Small fish", // [ORIG]
  "const.item.fish": "Fish", // [ORIG]
  "const.item.fish_big": "Big fish", // [ORIG]

  // HEROINE_NAMES / HEROINE_SHORT_NAMES
  "const.hero.full.reimu": "Reimu Hakurei", // [ORIG]
  "const.hero.full.marisa": "Marisa Kirisame", // [ORIG]
  "const.hero.full.sanae": "Sanae Kochiya", // [ORIG]
  "const.hero.full.sakuya": "Sakuya Izayoi", // [ORIG]
  "const.hero.full.alice": "Alice Margatroid", // [ORIG]
  "const.hero.full.nitori": "Nitori Kawashiro", // [ORIG]
  "const.hero.short.reimu": "Reimu", // [ORIG]
  "const.hero.short.marisa": "Marisa", // [ORIG]
  "const.hero.short.sanae": "Sanae", // [ORIG]
  "const.hero.short.sakuya": "Sakuya", // [ORIG]
  "const.hero.short.alice": "Alice", // [ORIG]
  "const.hero.short.nitori": "Nitori", // [ORIG]

  // FLAG_SPECS
  "const.flag.side.is_public": "Public", // [ORIG]
  "const.flag.side.is_public.tip": "is_public: Public lover relationship (known to everyone)",
  "const.flag.side.was_lover": "Ex-Lover", // [TEMP]
  "const.flag.side.was_lover.tip": "was_lover: Previously dated",
  "const.flag.side.disdain": "Disdain", // [TEMP]
  "const.flag.side.disdain.tip": "disdain: Holds disdain/contempt",
  "const.flag.side.foul": "Foul", // [TEMP]
  "const.flag.side.foul.tip": "foul: Broke a promise (e.g. non-consensual creampie or deception)",
  "const.flag.side.cheat_open": "Exposed", // [TEMP]
  "const.flag.side.cheat_open.tip": "cheat_open: Cheating has been exposed between them",
  "const.flag.side.self_confessed": "Confessed", // [TEMP]
  "const.flag.side.self_confessed.tip": "self_confessed: Heroine voluntarily confessed cheating to her lover",
  "const.flag.side.last_dumped": "Dumped", // [TEMP]
  "const.flag.side.last_dumped.tip": "last_dumped: Was dumped in the most recent breakup",
  "const.flag.hself.asleep": "Asleep", // [TEMP]
  "const.flag.hself.asleep.tip": "asleep: Currently fast asleep (eligible for night raid)",
  "const.flag.hself.solo": "Solo", // [TEMP]
  "const.flag.hself.solo.tip": "solo: Currently masturbating in her room",
  "const.flag.hself.bathing_home": "Bathing", // [TEMP]
  "const.flag.hself.bathing_home.tip": "bathing_home: Currently bathing in the mansion bath",
  "const.flag.hself.sleepless": "Sleepless", // [TEMP]
  "const.flag.hself.sleepless.tip": "sleepless: Unable to sleep tonight",
  "const.flag.hpreg.known": "Noticed", // [TEMP]
  "const.flag.hpreg.known.tip": "known: Aware of her pregnancy (auto-enabled on Day 7)",
  "const.flag.hpreg.told": "Told Father", // [TEMP]
  "const.flag.hpreg.told.tip": "told: Has informed the father about the pregnancy",
  "const.flag.hpreg.forced": "Forced", // [TEMP]
  "const.flag.hpreg.forced.tip": "forced: Impregnated through force",
  "const.flag.hpreg.man_accepts_child": "Accepted", // [TEMP]
  "const.flag.hpreg.man_accepts_child.tip": "man_accepts_child: The father has accepted responsibility",
  "const.flag.man.natural_ntr": "Natural NTR", // [TEMP]
  "const.flag.man.natural_ntr.tip": "natural_ntr: Proactively goes after protagonist's lovers",
  "const.flag.man.gave_up": "Gave Up", // [TEMP]
  "const.flag.man.gave_up.tip": "gave_up: Backed off after losing competition",
  "const.flag.man.sedated": "Sedated", // [TEMP]
  "const.flag.man.sedated.tip": "sedated: Sedated/asleep via numbing potion",
  "const.flag.man.trained": "Trained Today", // [TEMP]
  "const.flag.man.trained.tip": "trained: Already trained today",
  "const.flag.man.worked": "Worked Today", // [TEMP]
  "const.flag.man.worked.tip": "worked: Already went out to work today",
  "const.flag.man.apology_tried": "Apologized", // [TEMP]
  "const.flag.man.apology_tried.tip": "apology_tried: Already attempted to apologize",

  // SPECIAL_EVENT_LABELS & SOURCE_LABELS
  "const.event.date": "Date", // [ORIG]
  "const.event.date_plan": "Date Plan", // [TEMP]
  "const.event.sex": "Intimacy", // [TEMP]
  "const.event.paid": "Paid Sex", // [TEMP]
  "const.event.entered": "Entered Room", // [TEMP]
  "const.event.lover": "Became Lovers", // [TEMP]
  "const.event.exhibit": "Exhibitionism", // [TEMP]
  "const.event.leverage": "Leverage", // [TEMP]
  "const.event.report": "Report / Confide", // [TEMP]
  "const.event.trace": "Aftermath Trace", // [TEMP]
  "const.event.broke_up": "Breakup", // [TEMP]
  "const.event.sneak": "Sneak / Night Raid", // [TEMP]
  "const.event.pregnancy": "Pregnancy News", // [TEMP]
  "const.event.pregnant_look": "Noticed Bump", // [TEMP]
  "const.event.kissed": "Kiss Witnessed", // [TEMP]
  "const.event.solo": "Solo Witnessed", // [TEMP]
  "const.event.seen": "Witnessed", // [TEMP]
  "const.event.unknown": "Unknown Partner", // [TEMP]
  "const.event.cheat": "Cheating Scene", // [TEMP]
  "const.event.weird": "Suspicious Act", // [TEMP]
  "const.source.seen": "Witnessed", // [TEMP]
  "const.source.told": "Told Directly", // [TEMP]
  "const.source.heard": "Heard Rumor", // [TEMP]
  "const.source.public": "Public Knowledge", // [TEMP]
  "const.source.suspect": "Suspected from Traces", // [TEMP]

  // 主分頁右側說明按鈕
  "nav.help": "📖 Guide / About",

  // modal_help.js — 首頁引導與說明彈窗
  "help.btn_copied": "✅ Path Copied!",
  "help.copy_fallback": "Please copy the save path manually:",
  "help.modal.title": "📖 Save Editor Guide, Changelog & Links",
  "help.tab.guide": "📖 Feature Guide",
  "help.tab.changelog": "📝 Changelog",
  "help.welcome.start_title": "📂 Quick Start & Save Location",
  "help.welcome.start_desc": "Click \"<strong>Load Save</strong>\" above, or drag and drop <code>save_*.json</code>, <code>progress.json</code>, or <code>orbs/*.json</code> anywhere onto this window to start editing.",
  "help.welcome.safety_hint": "🔒 <strong>Privacy & Safety</strong>: This tool runs 100% locally in your browser and never uploads your files. Always back up your original save before editing.",
  "help.welcome.feat_title": "✨ Core Features",
  "help.welcome.feat_list_html": `
    <ul style="margin:0; padding-left:18px;">
      <li><strong>📊 Status & Relations</strong>: Read-only dashboard with Live Status Board, SVG Relation Graph, Relation & Same-Sex Heatmaps, and Rivalry & Multi-Save Trend Charts.</li>
      <li><strong>👤 Character Editor</strong>: Individual editors for PC, Heroines & Active Residents (items, upgrades, dates, intel, advanced params) plus <strong>🧪 Scenarios [Exp]</strong> on the right.</li>
      <li><strong>🎛️ Character & Recruits</strong>: Personality & trait comparison tables, Character Blueprints with JSON backup, and Job Broker 8-archetype randomizer & rosters.</li>
      <li><strong>📜 History, Intel & Logs</strong>: Intimacy snapshots & danger-day log, intel/rumors library, drug log, timeline, and seen dialogue index.</li>
      <li><strong>🗺️ Map & System Rules</strong>: Visual 7-zone Gensokyo map & room/lodging manager, danger-day calibration, debt, and cleanup.</li>
      <li><strong>🔮 Orbs & Photos</strong>: 3-tier Memory Orb editor (with batch dialogue name replace), camera photos, and spy shots.</li>
    </ul>
  `,
  "help.welcome.btn_open_guide": "📖 View Full Guide & Changelog",
  "help.link.demo": "⬇️ Download Demo (Ci-en)",
  "help.link.prev_work": "🛒 Buy Previous Game (DLsite)",
  "help.guide.content_html": `
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">💡 Useful Tips &amp; Shortcuts</h3>
      <ul style="margin:0; padding-left:18px;">
        <li><strong>Inspect Raw Params</strong>: Hover over any field label, talent, gift, or title to inspect its JSON key or effect details.</li>
        <li><strong>Revert Changes</strong>: Modified fields display a <code>↺</code> button for per-field revert, or use "Revert All" in the toolbar.</li>
        <li><strong>Quick Jump &amp; Focus</strong>: Click any character name in overview tables to jump to their editor. In the SVG Relation Graph, <strong>click a node to focus</strong> (<code>Esc</code> to clear) and <strong>double-click to edit</strong>.</li>
        <li><strong>Keyboard Shortcuts</strong>: Press <code>1</code>–<code>6</code> to switch main tabs, <code>Q</code> / <code>E</code> to cycle sub-tabs, and <code>Esc</code> to close modals.</li>
      </ul>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🏅 Titles &amp; Know-How &amp; 🧪 Scenarios [Exp]</h3>
      <p style="margin:0;">Open "<strong>🏅 Titles &amp; Skills</strong>" from the PC editor action bar to set your equipped title, unlock titles, and allocate know-how skill levels (tracks point balance while allowing over-allocation; filling all 5 rooms or unlocking Rank-A mansion upgrades auto-unlocks matching titles). On the right of "👤 Character Editor", 9 <strong>🧪 Scenarios [Exp]</strong> provide live diff previews and single-step undo.</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🔍 Two-Save Diff &amp; 📈 Multi-Save Trend Charts</h3>
      <p style="margin:0;">Under "📜 History, Intel &amp; Logs ➔ <strong>🔍 Save Diff</strong>", your active save loads into Slot B automatically—drop an older save into Slot A to filter changes by category/character/noise, copy a clean summary, or unlock individual write-backs. At the bottom of "🏆 Rivalry &amp; Trends", drop multiple saves from different days to plot multi-day trend lines.</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">📋 Character Blueprints &amp; Recruits</h3>
      <p style="margin:0;">Click "📋 Blueprint" in comparison tables or design modals to save/apply pure character builds with diff previews and full JSON backup export/import. The Job Broker supports 8 weighted archetypes, localized name pools, duplicate checks, and saved rosters.</p>
    </div>
    <div class="card" style="background:#11111b;">
      <h3 style="margin-bottom:6px;">🩸 Danger-Day Anchor &amp; 🔮 3-Tier Memory Orbs</h3>
      <p style="margin:0;">Lock a Danger-Day anchor by matching any non-pregnant heroine's remaining days in-game (cached per filename; automatically resets when loading a different file or rolling back to an earlier time). Memory Orbs across <code>save_*.json</code>, <code>progress.json</code>, and <code>orbs/1_orb*.json</code> can all be dragged directly into this window.</p>
    </div>
  `,
  "help.about.sec_game": "🎮 Game Overview",
  "help.about.save_path_inline": "Default save path:",

  // tab_0_overview.js（唯讀總覽與批次編輯）
  "ov.rel.title": "💞 Relation Heatmap Overview (click character name to edit)",
  "ov.rel.base_f2m": "🎀 Heroine Rel Colors",
  "ov.rel.base_m2f": "🧑 Man Aff Colors",
  "ov.rel.layer_both": "⇄ Both Numbers",
  "ov.rel.layer_fav_tgt": "★ Fav & Target",
  "ov.rel.layer_dev": "💗 Dev",
  "ov.rel.layer_full_flags": "🏷️ Full Flags",
  "ov.rel.tag_fav": "★ Fav",
  "ov.rel.tag_target": "🎯 Target",
  "ov.rel.both_f": "F",
  "ov.rel.both_m": "M",
  "ov.rel.tip_how": "Became lovers via: {how}",
  "ov.rel.tip_waver": "Drifting toward: {who}",
  "ov.rel.tip_ex": "Breakup reason: {reason}",
  "ov.rel.tip_accepted": "Accepted: {names}",
  "ov.rel.badge_res": "Res",
  "ov.rel.badge_res_tip": "Living in a dedicated room",
  "ov.rel.badge_lodge": "Lodge",
  "ov.rel.badge_lodge_tip": "Lodging in {man}'s room",
  "ov.status.hero_title": "🎀 Heroines Live Status Board (6)",
  "ov.status.man_title": "🧑 Active Male Residents Status Board",
  "ov.status.th_char": "Character",
  "ov.status.th_cycle": "Cycle / Preg",
  "ov.status.th_room": "Location",
  "ov.status.th_lone": "Loneliness", // [ORIG]
  "ov.status.th_lust": "Lust", // [ORIG]
  "ov.status.th_mood": "Mood", // [ORIG]
  "ov.status.th_drunk": "Drunk",
  "ov.status.th_finance": "Finances",
  "ov.status.th_flags": "Live Flags",
  "ov.status.th_alerts": "Alerts & Events",
  "ov.status.th_fav_target": "Fav / Target",
  "ov.status.owed_tag": "Owed {val}",
  "ov.status.unpaid_tag": "Unpaid {val}",
  "ov.status.alert_spite": "Spite {n}d",
  "ov.status.alert_hb": "Heartbroken {n}d",
  "ov.status.alert_mark": "💋 Mark ({who})",
  "ov.status.alert_lodge": "🏠 Lodge ({who})",
  "ov.status.alert_lean": "💕 Lean ({who})",
  "ov.status.alert_report": "💬 Report ({who})",
  "ov.status.alert_hypno": "🌀 Hypno",
  "ov.status.alert_sleep": "💊 Sleep Pill",
  "ov.status.alert_intel": "🕵️ Intel {n}",
  "ov.status.alert_dates": "📅 Dates {n}",
  "ov.status.alert_held": "⚠️ Blackmailed",
  "ov.status.alert_hoff": "✋ Hands-off ({who} {d}d)",
  "ov.status.alert_steer": "🎯 Steer ({who} {d}d)",
  "ov.status.open_map_tip": "Click to open map for this zone",
  "ov.samesex.title": "👭 Heroine Intimacy & Resident Hostility Heatmap",
  "ov.samesex.btn_batch": "✏️ Batch Edit",
  "ov.samesex.hero_card": "🎀 Heroine Intimacy",
  "ov.samesex.men_card": "⚔️ Resident Mood, PC Affection & Hostility",
  "ov.samesex.modal_title": "✏️ Batch Edit Intimacy & Hostility",
  "ov.samesex.modal_hint": "💡 Changes sync live to the save and overview heatmaps (heroine intimacy syncs both ways).",
  "ov.samesex.btn_hero_default": "↺ Game Defaults",
  "ov.samesex.btn_revert_save": "↺ Revert to Save", // [UI]
  "ov.samesex.btn_hos_zero": "🧹 Clear Hostility",
  "ov.samesex.btn_pc_max": "💚 PC Affection 100",
  "ov.samesex.men_empty": "No active male residents in this save.",
  "ov.int.hostile": "Hostile",
  "ov.int.distant": "Distant",
  "ov.int.friends": "Friend", // [ORIG]
  "ov.int.friendly": "Friendly",
  "ov.int.best": "Best friends",

  // 女角進階彈窗：父親同步鈕
  "modal.adv.btn_sync_believes": "🔗 Sync",
  "modal.adv.sync_believes_tip": "Editing 'believes' alone may reset to unknown on the next day; click Sync to write matching danger/memory records",

  // tab_2_macros.js & scenario_macros.js（情境劇本巨集）
  "macro.exp_banner_html": "⚠️ <strong>[Experimental]</strong> Scenario macros batch-edit multiple relations, counters, and logs at once, which may cause irreversible side effects. <strong>Always back up your save first</strong>; you can also revert the last applied macro using the button on the right.",
  "macro.btn_undo_empty": "↺ No Macro to Undo",
  "macro.btn_undo_named": "↺ Undo Last Macro ({name})",
  "macro.confirm_undo": "Undo the last applied macro \"{name}\" and restore the previous state?",
  "macro.btn_go_overview": "📊 View in Overview ↗",
  "macro.pick_title": "🎬 Choose a Scenario Macro",
  "macro.item.lover": "💍 Establish Lovers",
  "macro.item.pregnancy": "🤰 Pregnancy",
  "macro.item.ntr_fall": "💔 NTR Fall",
  "macro.item.harem": "👑 Accepted Harem",
  "macro.item.pure_reset": "🕊️ Pure Heroine Reset",
  "macro.item.peace_reset": "🌿 Mansion Peace Reset",
  "macro.desc.lover": "Set a heroine and partner as lovers, optionally syncing public intel, clearing negative states, and arranging housing/lodging.",
  "macro.desc.pregnancy": "Set pregnancy days, conception day, actual father, and believed father at once while syncing logs to prevent resetting to unknown.",
  "macro.desc.ntr_fall": "Configure a heroine on the brink of drifting or fully fallen for an intruder with custom Dev & Surpass counts (without faking sex logs).",
  "macro.desc.harem": "Make multiple heroines lovers with one partner and cross-populate their accepted lists to prevent jealousy.",
  "macro.desc.pure_reset": "Wipe a heroine's intimacy history only, or perform a full factory reset including pregnancy, acquired talents, and all relations.",
  "macro.desc.peace_reset": "Batch-clear resident hostility & commands, heroine negative states & marks, debts, and room residuals.",
  "macro.lbl.heroine": "Target Heroine",
  "macro.lbl.target_actor": "Partner",
  "macro.lbl.aff": "Affection",
  "macro.lbl.mood": "Mood", // [ORIG]
  "macro.lover.is_public": "Public Lover",
  "macro.lover.is_public_tip": "Syncs public lover intel to all characters' knowledge",
  "macro.lover.clear_neg": "Clear negative states & memories",
  "macro.lover.sync_housing": "Also move in / lodge together",
  "macro.lover.pc_room": "Mansion Vacant Room",
  "macro.preg.conceived_day": "Conceived Day",
  "macro.preg.conceived_tip": "Defaults to clamped Day 1 when current day ≤ pregnancy days; editable for testing",
  "macro.preg.day1_warn": "⚠️ Current day is Day {curDay} (≤ {days} pregnant days). Conceived day and synced logs default to Day 1 to avoid negative-day issues (manually editable if testing).",
  "macro.preg.add_milk": "Also grant 'Lactating (milk)' talent",
  "macro.preg.add_milk_tip": "Auto-checked when pregnancy ≥ 7 days (currently verified to affect dialogue; removal condition unverified)",
  "macro.preg.also_lover": "Also set as Public Lovers with Believed Father",
  "macro.ntr.intruder": "Intruder",
  "macro.ntr.stage": "Fall Stage",
  "macro.ntr.stage_wavering": "⚡ Stage A: Brink of Drifting",
  "macro.ntr.stage_fallen": "🔥 Stage B: Body Fallen",
  "macro.ntr.dev_tip": "Quick presets 0 / 20 / 60 / 100 (some actions require dev ≥ 60)",
  "macro.ntr.lodge_with": "Move in to lodge with intruder",
  "macro.ntr.boost_counts": "Also bump cheat/creampie counts & talents",
  "macro.ntr.boost_counts_tip": "Sets cheats ≥ 3, creampies ≥ 5, and grants 'Cheater' & 'Creampie lover'",
  "macro.no_men_hint": "💡 No active male residents in this save; only Protagonist is available.",
  "macro.harem.center": "Center Partner",
  "macro.harem.pick_heroines": "Heroines to Include (pick 2+)",
  "macro.harem.pick_tip": "Selected heroines automatically accept each other in accepted lists",
  "macro.harem.btn_all": "Select All",
  "macro.pure.mode_lbl": "Reset Scope",
  "macro.pure.mode_history": "History & Body Only (keep current relations)",
  "macro.pure.mode_factory": "Full Factory Reset (also wipe pregnancy, acquired talents & relations)",
  "macro.peace.men_hos": "Clear all resident hostility and blackmail/steer/hands-off commands",
  "macro.peace.hero_neg": "Clear all heroines' spite, heartbreak, avoid, jealousy, mood lock & marks",
  "macro.peace.debts": "Zero all borrowed debt and unpaid living expenses",
  "macro.peace.residuals": "Clear room incense and used condom traces",
  "macro.preview.title": "🔍 Pre-Apply Change Preview",
  "macro.preview.count": "⚡ {n} planned change(s)",
  "macro.preview.none": "No changes",
  "macro.preview.invalid": "Please complete required options on the left (e.g. pick at least 2 heroines for Harem).",
  "macro.preview.already_match": "✅ Current save already matches this scenario.",
  "macro.preview.effects_title": "⚡ Linked Side-Effects & Batch Cleanups:",
  "macro.btn_apply": "✨ Apply Scenario",
  "macro.confirm_apply": "Apply experimental scenario \"{name}\"? (A single-step undo snapshot will be saved automatically)",
  "macro.applied_msg": "✅ Applied scenario \"{name}\"! Check Overview or use the undo button above to revert.",
  "macro.eff.sync_public": "Sync public lover intel for [{hero} × {actor}] to all characters",
  "macro.eff.clear_neg": "Clear [{hero}]'s negative flags, memories, and spite/heartbroken days",
  "macro.eff.preg_sync": "Write Day {day} unprotected danger_log & memory entry for [{hero} × {actor}]",
  "macro.eff.ntr_talents": "Grant 'Cheater' & 'Creampie lover' talents to [{hero}]",
  "macro.eff.harem_accept": "Cross-populate accepted lists for {n} heroines ({names}) toward [{actor}]",
  "macro.eff.harem_public": "Sync public lover intel for all {n} pairs",
  "macro.eff.pure_history": "Wipe [{hero}]'s intimacy history, firsts, part dev, marks & talent counters",
  "macro.eff.pure_factory": "Also reset [{hero}]'s pregnancy, acquired talents, lodging & all relations to initial",
  "macro.eff.peace_men": "Zero hostility and clear blackmail/hands-off/steer commands for all active men",
  "macro.eff.peace_hero": "Clear spite, heartbreak, marks, avoid, jealousy, disdain & foul for all heroines",
  "macro.eff.peace_debts": "Zero all borrowed debt and today's unpaid expenses",
  "macro.eff.peace_residuals": "Clear residual incense and used condom traces",

  // tab_0_graph.js（SVG 視覺化關係網）
  "ov.graph.title": "🕸️ Relationship Graph (Click node to focus · Double-click to edit)",
  "ov.graph.layout_rows": "⇕ Two Rows",
  "ov.graph.layout_circle": "⭕ Circle",
  "ov.graph.layout_hero_poly": "🎀 Heroine Poly",
  "ov.graph.layout_man_poly": "🧑 Men Poly",
  "ov.graph.layer_romance": "💕 Romance",
  "ov.graph.layer_social": "🤝 Social",
  "ov.graph.layer_past": "🕰️ Past",
  "ov.graph.layer_hostility": "⚔️ Hostility (≥50)",
  "ov.graph.layer_lean": "🔥 Body Lean",
  "ov.graph.layer_target": "🎯 Man Target",
  "ov.graph.layer_fav": "★ Man Favorite",
  "ov.graph.include_pc": "👤 Include PC",
  "ov.graph.btn_clear_focus": "✕ Clear Focus",
  "ov.graph.interact_hint": "Hover edge for details · Click node to focus · Double-click to edit",
  "ov.graph.no_edges": "No edges match the active layers (toggle more layers above)",
  "ov.graph.hos_badge": "Hostility {val}",
  "ov.graph.leg_lover_pub": "Public Lover (Bold❤️)",
  "ov.graph.leg_lover_sec": "Secret Lover (Dash)",
  "ov.graph.leg_crush": "Crush (Dot➔)",
  "ov.graph.leg_wavering": "Drifting (Dash Wave)",
  "ov.graph.leg_quarrel": "Fighting (Orange Zigzag)",
  "ov.graph.leg_hate": "Hate (Red Zigzag)",
  "ov.graph.leg_coerced": "Blackmailed (Dot➔)",
  "ov.graph.leg_submit": "Submit (Green➔)",
  "ov.graph.leg_friend": "Friend / Close",
  "ov.graph.leg_ex": "Ex-Lover (Long Dash)",
  "ov.graph.leg_hos": "Hostility≥50 (Zigzag➔)",
  "ov.graph.leg_lean": "Body Lean (Pink Wave➔)",
  "ov.graph.leg_target": "Man Target (Cyan➔)",
  "ov.graph.leg_fav": "Man Favorite (Gold Dot➔)",
  "ov.graph.focus_title": "🎯 [{name}] Visible Connections ({n})",
  "ov.graph.btn_edit_char": "👤 Edit Character ↗",
  "ov.graph.focus_empty": "No connections for this character under the currently active layers.",
  "ov.graph.focus_switch_tip": "Click to switch focus to this partner",

  // 成為戀人途徑 (sides.*.how) 與分手原因字典 (sides.*.ex_reason)
  "const.how.straight": "Confession", // [TEMP]
  "const.how.stole": "NTR / Stole", // [TEMP]
  "const.how.back": "Got Back Together", // [TEMP]
  "const.ex_reason.cheated": "Cheated", // [TEMP]
  "const.ex_reason.dumped": "Dumped", // [ORIG]
  "const.ex_reason.mutual": "Mutual breakup", // [TEMP]
  "const.ex_reason.persuaded": "Persuaded", // [TEMP]
  "const.ex_reason.swayed": "Swayed", // [TEMP]
  "const.ex_reason.neglect": "Neglected", // [TEMP]
  "const.ex_reason.forced": "Forced incident", // [TEMP]
  "const.ex_reason.hypno": "Hypnosis", // [TEMP]

  // tab_0_graph.js 補充
  "ov.graph.mode_badge_hero": "🎀 Dedicated View: Heroine Intimacy (does not alter main layer toggles)",
  "ov.graph.mode_badge_man": "🧑 Dedicated View: Resident Hostility ≥50 (does not alter main layer toggles)",
  "ov.graph.leg_hos_mid": "Hostility Mid (50–79)",
  "ov.graph.leg_hos_high": "Hostility High (≥80)",
  "ov.graph.leg_m2pc": "Affection to PC",

  // tab_0_charts.js（戰況排行與趨勢）
  "ov.chart.kpi_sex": "Total Intimacy",
  "ov.chart.kpi_dates_sub": "{n} total dates",
  "ov.chart.kpi_preg": "Currently Pregnant",
  "ov.chart.kpi_children_sub": "{n} children born",
  "ov.chart.kpi_ntr": "NTR / Drifting Alerts",
  "ov.chart.kpi_ntr_sub": "Wavering, surpass & body lean",
  "ov.chart.kpi_best": "Top Satisfaction",
  "ov.chart.no_record": "No records yet",
  "ov.chart.empty_metric": "No data recorded for this metric yet.",
  "ov.chart.preg_title": "🤰 Pregnancy, Bloodline & Danger-Day Risk Board",
  "ov.chart.preg_days_prog": "Pregnant {d} / 14d",
  "ov.chart.preg_mismatch": "⚠️ Mismatched / Hidden Father",
  "ov.chart.preg_not_preg": "Not pregnant",
  "ov.chart.preg_children_n": "Children {n}",
  "ov.chart.preg_danger_n": "Risky inside {n}",
  "ov.chart.preg_bloodline": "👶 Children by Father",
  "ov.chart.preg_risk_rank": "💧 Danger-Day Creampie Ranking",
  "ov.chart.preg_unaware": "Not Noticed",
  "ov.chart.rivalry_title": "⚔️ Heroine Rivalry Arena (Leader vs. Challengers & NTR Progress)",
  "ov.chart.rivalry_empty": "No active contenders yet",
  "ov.chart.rivalry_surpass": "⚡ Surpassed Lover Best {n}x",
  "ov.chart.rivalry_max_sat": "Best",
  "ov.chart.arena_title": "💪 Male Arena (Protagonist vs. Residents Stats & Results)",
  "ov.chart.arena_sort_sex": "By Sex",
  "ov.chart.arena_sort_org": "By Orgasms",
  "ov.chart.arena_sort_sat": "By Top Sat.",
  "ov.chart.arena_sort_cheat": "By Cheats",
  "ov.chart.arena_th_char": "Character",
  "ov.chart.arena_th_spec": "Size / Speed",
  "ov.chart.arena_th_power": "Core Stats",
  "ov.chart.arena_th_conq": "Lovers / Intimate With",
  "ov.chart.arena_th_counts": "Sex / Inside / Org / Dates",
  "ov.chart.arena_th_ntr": "Cheats / Faints",
  "ov.chart.arena_th_best": "Personal Best Sat.",
  "ov.chart.arena_power_pc": "Ch{c} Sk{s} St{st}",
  "ov.chart.arena_power_man": "Ch{c} Sk{s} Vi{v} St{st}",
  "ov.chart.arena_counts_fmt": "{sex} / {cr} / {org} / {d}",
  "ov.chart.arena_ntr_fmt": "{ch} / {fn}",
  "ov.chart.hero_bar_title": "🎀 Heroine Breakdown (by Partner)",
  "ov.chart.parts_title": "💗 Part Dev Lv (★ = Sensitive)",
  "ov.chart.m_sex": "Sex",
  "ov.chart.m_creampie": "Creampie",
  "ov.chart.m_orgasms": "Orgasms",
  "ov.chart.m_faints": "Faints",
  "ov.chart.m_dates": "Date", // [ORIG]
  "ov.chart.tip_share": "{val} / {total} total ({pct}%)",
  "ov.chart.part_m": "Mouth", // [ORIG]
  "ov.chart.part_b": "Breasts", // [ORIG]
  "ov.chart.part_p": "Pussy", // [ORIG]
  "ov.chart.include_gone": "Include departed",
  "ov.chart.swim_title": "📅 Daily Competition Milestone Swimlanes (Single-Save Timeline)",
  "ov.chart.swim_f_first": "💋 First Kiss/Sex",
  "ov.chart.swim_f_rel": "💍 Lovers/Rejected",
  "ov.chart.swim_f_risk": "💧 Danger Inside",
  "ov.chart.swim_f_talent": "✨ Talents Gained",
  "ov.chart.swim_f_end": "🏆 Birth/Endings",
  "ov.chart.swim_empty": "No dated events match the active filters",
  "ov.chart.swim_ev_kiss": "First Kiss",
  "ov.chart.swim_ev_sex": "First Time",
  "ov.chart.swim_ev_lover": "Became Lovers",
  "ov.chart.swim_ev_reject": "Confession Rejected",
  "ov.chart.swim_ev_danger": "Danger-Day Creampie",
  "ov.chart.swim_ev_talent": "Acquired Talent",
  "ov.chart.swim_ev_child": "Gave Birth",
  "ov.chart.swim_ev_end": "Route / Ending Reached",
  "ov.chart.best_strip_lbl": "Top Sat.",
  "ov.chart.best_not_lead": "⚡ Not Leader",
  "ov.chart.best_detail_meta": "📍 {room} · Rel:{rel} · Org {org} · Faint {fn} · Inside {cr} · Together {tog}",
  "ov.chart.deep_title": "📊 Heroine Intimacy Deep Analysis (Lifetime)",
  "ov.chart.deep_m_nature": "Act Nature",
  "ov.chart.deep_m_gap": "Awareness Gap",
  "ov.chart.deep_m_quality": "Intensity & Quality",
  "ov.chart.nat_normal": "Consensual",
  "ov.chart.nat_cheat": "Cheating",
  "ov.chart.nat_unaware": "Unaware (Sleep/Drunk)",
  "ov.chart.nat_forced": "Forced", // [ORIG]
  "ov.chart.nat_paid": "Paid Sex",
  "ov.chart.gap_th_sex": "Sex (All / Aware)",
  "ov.chart.gap_th_creampie": "Creampie (All / Aware)",
  "ov.chart.gap_th_orgasms": "Orgasms (All / Aware)",
  "ov.chart.gap_th_unaware": "Unaware Breakdown",
  "ov.chart.gap_sleep_drunk": "Sleep {s} / Drunk {d}",
  "ov.chart.gap_none": "No gap",
  "ov.chart.qual_th_wanted": "Wanted Inside (%)",
  "ov.chart.qual_th_together": "Together",
  "ov.chart.qual_th_faints": "Faints",
  "ov.chart.qual_th_climax": "Fast / Slow Climax",
  "ov.chart.qual_th_confessed": "Self-Confessed To",
  "ov.chart.qual_fast_slow": "Fast {f} / Slow {s}",
  "ov.chart.swim_f_preg": "🤰 Pregnancy",
  "ov.chart.swim_ev_conceived": "Conceived",
  "ov.chart.swim_ev_preg_known": "Noticed Pregnancy",
  "ov.chart.swim_ev_preg_ended": "Pregnancy Ended",
  "ov.chart.swim_preg_ended_n": "Total ended count: {n}",
  "ov.chart.swim_multi_title": "{name} · Day {day} ({n} events)",
  "ov.chart.trend_title": "📈 Multi-Save Trend Chart (Read-Only Comparison)",
  "ov.chart.trend_btn_load": "📂 Load Multiple Saves",
  "ov.chart.trend_btn_clear": "🗑️ Clear History",
  "ov.chart.trend_hint": "💡 Automatically includes the current save as the latest point. Select or drag multiple save_*.json files from different days onto this card to plot trends without overwriting your active save.",
  "ov.chart.trend_cur_tag": "[Current]",
  "ov.chart.trend_need_more": "📂 Select or drop 1+ save_*.json files from other days here to draw multi-day trend lines",
  "ov.chart.trend_m_h_aff": "🎀 Heroine Affection",
  "ov.chart.trend_m_h_dev": "💗 Heroine Dev",
  "ov.chart.trend_m_all_lust": "🔥 All Heroines Lust",
  "ov.chart.trend_m_all_parts": "📊 Total Part Dev",
  "ov.chart.trend_m_men_hos": "⚔️ Avg Men Hostility",
  "ov.chart.trend_parse_err": "Skipped invalid save JSON file(s): {files}",
  "ov.chart.trend_gran_all": "All Points",
  "ov.chart.trend_gran_slot": "Per Slot",
  "ov.chart.trend_gran_day": "Daily Final",
  "ov.chart.trend_drawer_sum": "📦 {n} saves loaded ({range})",
  "ov.chart.trend_drawer_shown": "{n} pts",
  "ov.chart.trend_drawer_open": "▾ Show List",
  "ov.chart.trend_drawer_close": "▴ Hide List",
  "ov.chart.trend_leg_hint": "Click to toggle · Double-click to solo",
  "ov.chart.trend_show_all": "↺ Show All",
  "ov.chart.trend_all_hidden": "All lines hidden. Click legend items above to restore.",
  "ov.chart.trend_gran_need_more": "Only 1 point remains at this granularity. Switch to \"All Points\" / \"Per Slot\" or load saves from additional days.",

  // tab_3_diff.js & save_diff.js（雙存檔差異比對 — 純玩家摘要）
  "sub.save_diff": "🔍 Save Diff",
  "diff.title": "🔍 Two-Save Diff Inspector",
  "diff.hint": "💡 Automatically places your active save in Slot B. Drop an older save into Slot A to inspect what changed (read-only by default unless Write-Back is unlocked).",
  "diff.btn_unlock_edit": "🔓 Unlock Write-Back [Exp]",
  "diff.btn_lock_edit": "🔒 Lock Read-Only",
  "diff.unlock_tip": "Allows reverting individual changes in your active save (protected by Revert All)",
  "diff.unlock_need_cur": "One slot must hold your active save to enable write-back",
  "diff.slot_a_title": "🅰️ Baseline Save (Before)",
  "diff.slot_b_title": "🅱️ Target Save (After)",
  "diff.btn_pick_file": "📂 Pick",
  "diff.btn_use_cur": "📌 Active Save",
  "diff.btn_swap": "⇄ Swap",
  "diff.slot_empty": "Drop save_*.json here or click Pick above",
  "diff.warn_order": "⚠️ Slot A (Day {dayA}) is newer than Slot B (Day {dayB}). Consider swapping them.",
  "diff.edit_banner": "⚠️ <strong>Write-Back Unlocked</strong>: Clicking \"↶\" overwrites that field in Slot {cur} (active save) with Slot {other}'s value. Linked fields marked ⚠️ (pregnancy/sexlog/rooms) are safer to edit in their dedicated tabs or Scenarios.",
  "diff.need_two_files": "📂 Drop 1–2 save_*.json files here or onto the slots above to load both Baseline Save A and Target Save B",
  "diff.err_too_many_files": "Save Diff only supports dropping 1–2 save files at a time.\nTo plot trends across multiple saves, use the Multi-Save Trend Chart at the bottom of '🏆 Rivalry & Trends'.",
  "diff.sum_title": "📰 Gameplay Change Summary ({n} items)",
  "diff.sum_shown_of": "📰 Gameplay Change Summary ({shown} / {total})",
  "diff.char_all": "All Characters",
  "diff.search_ph": "Filter character, item, or value...",
  "diff.btn_copy_sum": "📋 Copy Summary",
  "diff.btn_copied": "✅ Copied",
  "diff.cat_all_btn": "Select All",
  "diff.noise_small": "Hide Small Delta (|Δ|<5)",
  "diff.noise_daily": "Hide Daily Resources (Money/Items/Lust/Mood)",
  "diff.noise_major_only": "Major Events Only",
  "diff.sum_empty": "No major gameplay differences detected.",
  "diff.filter_empty": "No differences match the current filter.",
  "diff.sec_general": "🕒 Time, PC Stats & Assets",
  "diff.sec_relations": "💞 Relations, Affection & Hostility",
  "diff.sec_body": "🎀 Intimacy, Parts, Pregnancy & Talents",
  "diff.sec_behind": "🕵️ Behind the Scenes (Intel, Rumors, Lodging & Debt)",
  "diff.btn_revert_a": "↶ Revert to A",
  "diff.btn_apply_b": "↶ Apply B",
  "diff.risk_linked_tip": "Linked data: reverting this field alone may cause state mismatch; prefer dedicated editors or Scenarios",
  "diff.confirm_risky_write": "This field is tightly linked to other data (pregnancy, sexlog, rooms, or talents). Write directly anyway?",
  "diff.sum.time_shift": "Time Progression",
  "diff.sum.item": "Item Change",
  "diff.sum.upgrade_add": "Mansion Upgrade Added",
  "diff.sum.upgrade_rem": "Mansion Upgrade Removed",
  "diff.sum.tiff": "Minor Tiff (tiff_day)",
  "diff.sum.hostility": "Hostility",
  "diff.sum.intimacy_delta": "Intimacy Records Changed",
  "diff.sum.danger_add": "New Danger-Day Entry",
  "diff.sum.talent_add": "Talent Gained",
  "diff.sum.talent_rem": "Talent Lost",
  "diff.sum.man_joined": "New Male Resident Joined",
  "diff.sum.intel_add": "New Intel Learned",
  "diff.sum.rumor_add": "New Village Rumor",
  "diff.copy_header": "Save Diff Summary: {fileA} ➔ {fileB}",
  "diff.copy_time_fmt": "Time: {timeA} ➔ {timeB} | Showing {n} changes",

  // v4.4 新增劇本與表單重置
  "macro.btn_reset_def": "↺ Reset Defaults",
  "macro.item.starter_boost": "💰 Starter Resources & Stats",
  "macro.item.all_residents": "🏠 Move All Heroines In",
  "macro.item.caught_drama": "⚡ Caught Cheating Drama",
  "macro.desc.starter_boost": "Boost PC money, stats, max stamina, unlock all mansion upgrades, and stock tools/consumables in one click.",
  "macro.desc.all_residents": "Assign selected heroines to mansion rooms automatically, with options to move them immediately and clear lodging.",
  "macro.desc.caught_drama": "Stage a cheating confrontation: inject witnessed cheat intel, toggle Exposed, switch relation to Fighting/Drifting, drop mood, and max rivalry hostility.",
  "macro.boost.money_on": "Set Money",
  "macro.boost.stats_on": "Set Stats, Trust & Max Stamina",
  "macro.boost.stat_val": "Charm / Tech / Stealth / Trust",
  "macro.boost.stamina_max": "Max Stamina (stamina_max)",
  "macro.boost.upgrades": "Unlock All Mansion Upgrades",
  "macro.boost.tools": "Stock Key Tools (Camera/Spy Cam/Key/Paper/Ring)",
  "macro.boost.consumables": "Stock All Drugs, Sake & Incense",
  "macro.boost.qty": "Minimum Consumable Qty",
  "macro.eff.boost_upgrades": "Unlock {n} remaining mansion upgrade(s) ({total} total)",
  "macro.eff.boost_tools": "Ensure standard starting stock for essential tools",
  "macro.eff.boost_consumables": "Restock {n} drug/sake/incense item(s) to at least {qty}",
  "macro.res.pick_heroines": "Heroines to Move In",
  "macro.res.use_pc_room": "Assign 6th heroine to PC room (room_pc)",
  "macro.res.use_pc_room_tip": "Only 5 vacant rooms exist; check to put the 6th heroine in your room, or uncheck to share Room 1",
  "macro.res.move_now": "Move heroines to assigned rooms immediately",
  "macro.res.clear_lodge": "Clear existing male lodging",
  "macro.eff.res_assign": "Assign mansion rooms and resident days for {n} heroine(s)",
  "macro.drama.victim": "Witness / Victim Partner",
  "macro.drama.intruder": "Affair Partner",
  "macro.drama.next_rel": "Victim Relation Change",
  "macro.drama.rel_quarrel": "💢 Set to Fighting (quarrel)",
  "macro.drama.rel_wavering": "💜 Set to Drifting (wavering)",
  "macro.drama.rel_keep": "Keep Current Relation",
  "macro.drama.add_intel": "Inject 'Witnessed Cheating' intel to victim",
  "macro.drama.cheat_open": "Enable Exposed flag (cheat_open)",
  "macro.drama.drop_mood": "Drop mood to 15 & set Jealous/Spite to 3d",
  "macro.drama.max_hos": "Max mutual hostility between both men to 100",
  "macro.drama.same_actor_warn": "⚠️ Witness and Affair Partner must be different characters.",
  "macro.eff.drama_intel": "Add witnessed cheating intel [{intruder} × {hero}] to [{victim}]",
  "macro.eff.drama_mood": "Lower [{hero}]'s mood toward [{victim}] and add jealous/spite days",
  "macro.eff.drama_hos": "Set mutual hostility between [{victim}] and [{intruder}] to 100",
  "macro.eff.unlock_good_landlord": "All 5 mansion rooms occupied; auto-unlocks title \"頼れる大家 (good_landlord)\"",

  // v4.4 跨版本提醒、懸停選單與進階新參數
  "ver.high_warn_html": "⚠️ <strong>Newer Save Version</strong>: Loaded save is <code>Save v{ver}</code>, newer than the verified build (v0.13 / Save v{maxVer}). Editing still works, but please back up your original file first.",
  "modal.adv.tc_body_paid": "Body-Paid Rent Count",
  "modal.adv.tc_public_orgasms": "Public Orgasms",
  "modal.adv.tc_forced": "Forced Count",
  "modal.adv.hero_talent_ask": "Talent Re-Check Cooldown",
  "modal.adv.side_tiff_day": "Last Minor Tiff Day",
  "modal.adv.side_tiff_day_tip": "tiff_day: Day of minor daily argument (separate from Fighting / quarrel)",
  "modal.adv.side_hate_tier": "Hate Tier",
  "modal.adv.side_hate_tier_tip": "hate_tier: Severity tier of intense dislike (e.g. severe)",

  // modal_help.js（更新日誌模組化）
  "help.changelog.current_badge": "Current",
  "help.changelog.older_toggle": "📜 Show Earlier Releases ({n})",
  "help.changelog.v4_5.title": "🌐 v4.5 — 5-Language Support, Titles Reference Note & Modular Changelog",
  "help.changelog.v4_5_html": `<li>Added <strong>Simplified Chinese &amp; Korean UI</strong>: expanded the editor to 5 languages (Traditional Chinese, Simplified Chinese, Japanese, English, Korean) with automatic browser language detection and localized recruit name pools.</li>
<li>Improved <strong>🏅 Titles &amp; Know-How Modal</strong>: added a reference notice for non-Japanese UIs explaining why original Japanese titles and skill names are retained to match Demo v0.13 in-game screens (hover to view translations).</li>
<li>Modularized the <strong>Changelog</strong>: split releases into per-version entries with an automatic Current badge and collapsible older release history.</li>`,
  "help.changelog.v4_4.title": "🚀 v4.4 — Titles & Skills, Save Diff & Dashboard Overhaul",
  "help.changelog.v4_4_html": `<li>Added <strong>🏅 Titles &amp; Know-How Editor</strong>: equipped title (<code>pc.title</code>), 14 verified titles &amp; 11 skill lines with live point balance (over-allocation allowed), auto-unlock for full-house &amp; Rank-A mansion upgrades, and dynamic detection for unknown IDs.</li>
<li>Added <strong>🔍 Two-Save Diff Inspector (Tab 3)</strong>: focused player summary with multi-select category/noise filters, character filter, summary copy, and opt-in write-back; added <code>quarrel</code>, <code>sells_body</code>, lover-origin (<code>how</code>), and 20-point same-sex tiers.</li>
<li>Upgraded <strong>Tab 0 Overview</strong>: 2-base heatmap + 4 overlay toggles (including Dev), 7-layer SVG graph with soft gold favorite lines &amp; layered Z-order, heroine top-satisfaction strips, 3-view lifetime intimacy deep analysis, pregnancy milestone swimlanes, and enhanced multi-save trends.</li>
<li>Expanded <strong>🧪 Scenarios [Exp]</strong> to 9 macros with saved form prefs &amp; pregnancy-day sync; upgraded <strong>Tab 5 Spy Cam Album</strong>, <strong>SL-rollback-safe danger-day cache</strong>, <code>1</code>–<code>6</code> / <code>Q</code> / <code>E</code> / <code>Esc</code> shortcuts, and high-version banner.</li>`,
  "help.changelog.v4_3.title": "🚀 v4.3 — SVG Relation Graph & Rivalry Trends",
  "help.changelog.v4_3_html": `<li>Added <strong>🕸️ SVG Relationship Graph</strong>: dynamic geometric layouts, toggleable layers, dynamic top legend, and click-to-focus mode.</li>
<li>Added <strong>🏆 Rivalry &amp; Trends</strong>: pregnancy &amp; bloodline risk board, heroine rivalry arena, male arena, single-save milestone swimlanes, and multi-save trend line charts.</li>
<li>Set "📋 Live Status Board" as the default landing view and added localized breakup reasons (<code>ex_reason</code>).</li>`,
  "help.changelog.v4_2.title": "✨ v4.2 — 6-Tab Restructure & Scenario Macros",
  "help.changelog.v4_2_html": `<li>Split into <strong>6 main tabs</strong>, separating the read-only "📊 Status &amp; Relations" dashboard from "👤 Character Editor".</li>
<li>Added <strong>🧪 Scenarios [Exp]</strong> (2-column diff preview &amp; single-step undo) and converged pregnancy controls.</li>
<li>Added <code>lodge_with</code> lodging support on maps/residents manager and 3-column heroine Advanced modal.</li>`,
  "help.changelog.v4_1.title": "🎛️ v4.1 — Recruit Archetypes, Blueprints & UI Polish",
  "help.changelog.v4_1_html": `<li>Added <strong>Job Broker 8-archetype weighted randomizer</strong>, localized name pools, saved rosters, and duplicate name warnings.</li>
<li>Added <strong>Character Blueprints</strong> (exclusive/universal scopes, starters, 2-column diff preview &amp; JSON backup).</li>
<li>Filtered departed men (<code>gone: true</code>) into a dedicated modal and unified mutual relation cards &amp; intel modals.</li>`,
  "help.changelog.v4_0.title": "🧱 v4.0 & v1 – v3 History",
  "help.changelog.v4_0_html": `<li><strong>v4.0</strong>: Full 5-layer modular refactor, Photo Album, trilingual localization (ZH-TW / JA / EN), and Welcome Screen.</li>
<li><strong>v3</strong>: Interactive 7-zone Gensokyo World Map, <code>2/3/4-col</code> toggles, Residents Manager, danger-day calibration, and intimacy snapshot editing.</li>
<li><strong>v2</strong>: 5-tab layout, visual zone room cards, pregnancy belief evidence sync, and targeted intimacy cleanup.</li>
<li><strong>v1</strong>: Initial client-side editor with relation matrix, rules, and 3-tier Memory Orb editor.</li>`,

  // modal_help.js（首頁非官方聲明與關於分頁）
  "help.tab.about": "🔗 Game Creator & Links",
  "help.about.game_intro_html": `<p style="margin:0 0 8px 0;"><em>Shameless Gensokyo Life</em> (<em>ふしだら幻想郷生活</em>, Test Demo) is the sequel in development to <em>Shameless Gensokyo Roomshare</em>.</p>
<p style="margin:0;">Using your mansion as a home base, explore Gensokyo to work, go on dates, and bond with heroines—then invite them to move in and experience life under one roof in this life-simulation game.</p>`,
  "help.about.sec_links": "🔗 Official Links — Game Creator ({creator})",
  "help.about.disclaimer": "⚠️ Disclaimer & Rights Notice: This is an unofficial save editor created by an independent third party unaffiliated with the game creator (大アザラシ帝国), intended for personal testing and backup use only. It was developed solely by observing save files (JSON) generated during normal gameplay; no decompiling, reverse-engineering, or extraction of game files was performed, and no game assets (images, audio, scripts, etc.) are included or redistributed. Please do NOT contact or report issues regarding this tool or edited saves to the game creator. Upon any request from the game creator to cease distribution or take this tool down, it will be complied with promptly.",

  // modal_help.js ＋ index.html（首頁細節與遊戲原作者稱呼統一）
  "help.btn_copy_path": "📋 Copy Shortcut Path (%APPDATA%)",
  "help.welcome.path_label": "Default save shortcut path (click below to copy, paste into the File Explorer address bar, and press Enter to open):",
  "help.welcome.path_display": "Expanded path (reference): C:\\Users\\<Username>\\AppData\\Roaming\\Godot\\app_userdata\\GodotEra2\\alpha",
  "help.welcome.game_title": "🎮 About the Game: Shameless Gensokyo Life",
  "help.about.creator_line": "Game Creator: {creator} (Please support the game creator via the official links below)",
  "help.link.cien": "📰 Game Creator's Ci-en (Updates)",
  "help.link.twitter": "𝕏 Game Creator's X (@AzarashiEmpire)",
  "help.link.dlsite_region_note": "※ In some regions, DLsite's regional restrictions may redirect this link to the homepage (Previous work ID: RJ01730150).",

  // index.html ＋ main.js（顯示與閱讀設定浮層）
  "ui.prefs.btn_tip": "Adjust font size, UI density, and muted text contrast (auto-saved)",
  "ui.prefs.title": "⚙️ Display & Readability",
  "ui.prefs.reset": "↺ Reset",
  "ui.prefs.scale_lbl": "Font Size",
  "ui.prefs.scale.sm": "S",
  "ui.prefs.scale.md": "M",
  "ui.prefs.scale.lg": "L",
  "ui.prefs.scale.xl": "XL",
  "ui.prefs.density_lbl": "UI Density",
  "ui.prefs.density.compact": "Compact",
  "ui.prefs.density.normal": "Normal",
  "ui.prefs.density.cozy": "Cozy",
  "ui.prefs.contrast_lbl": "Brighten muted text (distant viewing)",
  "ui.prefs.hint": "Scales text and spacing independently without collapsing columns. Try \"L / XL + Compact\" when leaning back.",

  // 稱號與心得介面 (modal.titles.ui)
  "btn.titles": "🏅 Titles & Skills ({spent}/{total})", // [UI]
  "btn.titles_tip": "Spent {spent} / Total {total} pts (Remaining: {rem})", // [UI]
  "modal.titles.title": "🏅 Protagonist Titles & Know-How (Skill Tree)", // [UI]
  "modal.titles.equipped_lbl": "Equipped Title:", // [UI]
  "modal.titles.pts_total": "Total {total} pts (Base 1 + Titles {open})", // [UI]
  "modal.titles.pts_spent": "Spent {spent}", // [UI]
  "modal.titles.pts_rem": "{rem} left", // [UI]
  "modal.titles.pts_over": "Over by {rem}", // [UI]
  "modal.titles.over_warn": "⚠️ Spent points exceed the normal cap (effects still apply, but clicking Reallocate in-game will reset to the legal cap).", // [UI]
  "modal.titles.btn_unlock_all": "🔓 Unlock All Titles", // [UI]
  "modal.titles.btn_max_all": "⚡ Max All Skills", // [UI]
  "modal.titles.max_all_tip": "Set all 13 verified skill lines to max Lv (also unlocks linked titles on legacy v0.13 saves; exceeds point cap)",
  "modal.titles.btn_reset_lv": "🧹 Reset Allocations", // [UI]
  "modal.titles.btn_revert": "↺ Revert to Save", // [UI]
  "modal.titles.tag_default": "Default", // [UI]
  "modal.titles.lv_zero": "0", // [UI]
  "modal.titles.cond_prefix": "Unlock: ", // [UI]
  "modal.titles.mode_v14": "v0.14 Decoupled Mode", // [UI]
  "modal.titles.mode_legacy": "v0.13 Legacy Mode", // [UI]
  "modal.titles.v14_decoupled_note": "💡 Starting in ver 0.14, Titles and Know-How are decoupled: each unlocked title grants +1 point, and all 13 Know-How lines can be leveled freely (hover for Japanese names & JSON keys).", // [UI]
  "modal.titles.jp_orig_note": "💡 Demo v0.13 has not fully translated Titles & Skills yet, so the original Japanese names are kept here for in-game reference. Hover over any title or skill to view its translation.", // [UI]
  "modal.titles.legacy_only_v14_tag": "v0.14+ Only", // [UI]
  "modal.titles.legacy_bind_tip": "Linked v0.13 Title: {title}", // [UI]
  "modal.titles.cat.titles_pool": "🏅 Unlocked Titles & Point Sources (14)", // [UI]
  "modal.titles.sub_general_titles": "General Titles (+1 pt each; default \"Landlord\" includes 1 pt; hover for unlock conditions)", // [UI]
  "modal.titles.sub_estate_titles": "Mansion Upgrade Titles (+1 pt each; linked to Rank-A upgrades)", // [UI]
  "modal.titles.estate_bonus_tag": "+1 pt", // [UI]
  "modal.titles.estate_owned": "Owned", // [UI]
  "modal.titles.estate_not_owned": "Not owned", // [UI]
  "modal.titles.cat.unknown": "🔍 Other Detected Titles / Skills ({n})", // [UI]
  "modal.titles.unknown_hint": "Unlisted title or skill IDs detected in this save. You can toggle unlock status and edit levels directly.", // [UI]
  "modal.titles.unknown_kind_title": "Title", // [ORIG]
  "modal.titles.unknown_kind_skill": "Know-how", // [ORIG]
  "modal.titles.unknown_lv": "Lv:", // [UI]
  "modal.titles.unknown_del": "Remove", // [UI]
  "macro.eff.unlock_estate_titles": "Auto-unlocks {n} Rank-A mansion upgrade title(s) (+1 pt each)", // [UI]

  // 稱號 (modal.titles)
  "modal.titles.name.landlord": "Landlord", // [ORIG]
  "modal.titles.cond.landlord": "Unlocked by default", // [TEMP]
  "modal.titles.name.hard_worker": "Hard Worker", // [ORIG]
  "modal.titles.cond.hard_worker": "Work 10 times", // [TEMP]
  "modal.titles.name.village_face": "Village Bigwig", // [ORIG]
  "modal.titles.cond.village_face": "Trust reaches A", // [TEMP]
  "modal.titles.name.workshop_regular": "Valued Customer", // [ORIG]
  "modal.titles.cond.workshop_regular": "Buy 10 times at Nitori's Shop (incl. upgrades)", // [TEMP]
  "modal.titles.name.good_landlord": "Dependable Landlord", // [ORIG]
  "modal.titles.cond.good_landlord": "All 5 mansion rooms occupied", // [TEMP]
  "modal.titles.name.traveler": "Gensokyo Traveler", // [ORIG]
  "modal.titles.cond.traveler": "Visit all 7 zones", // [TEMP]
  "modal.titles.name.sweets_regular": "Sweet Shop Regular", // [ORIG]
  "modal.titles.cond.sweets_regular": "Date at 5 different places (any partner)", // [TEMP]
  "modal.titles.name.doting": "Doting Father", // [ORIG]
  "modal.titles.cond.doting": "Protagonist's child is born", // [TEMP]
  "modal.titles.name.sneak": "Master of the Silent Step", // [ORIG]
  "modal.titles.cond.sneak": "First theft & Stealth A", // [TEMP]
  "modal.titles.name.photographer": "Photographer", // [ORIG]
  "modal.titles.cond.photographer": "10 photos in album", // [TEMP]
  "modal.titles.name.ladies_man": "Ladies' Man", // [ORIG]
  "modal.titles.cond.ladies_man": "Have 3 lovers at the same time", // [TEMP]
  "modal.titles.name.nouveau_landlord": "Nouveau-Riche Landlord", // [ORIG]
  "modal.titles.name.famous_house": "Master of a Famous Mansion", // [ORIG]
  "modal.titles.name.elegant_landlord": "Refined Landlord", // [ORIG]
  "modal.titles.cond.hypno": "Hypnosis device reaches Stage 6", // [TEMP]

  // 心得 (modal.kokoroe)
  "modal.kokoroe.cat.life": "💼 Daily Life", // [ORIG]
  "modal.kokoroe.cat.social": "💬 Socializing", // [ORIG]
  "modal.kokoroe.cat.stealth": "👁️ Sneaking", // [ORIG]
  "modal.kokoroe.cat.hypno": "🌀 Hypnosis", // [ORIG]
  "modal.kokoroe.wage.eff": "Earnings from work", // [ORIG]
  "modal.kokoroe.wage.lv.1": "Dilidence", // [ORIG]
  "modal.kokoroe.wage.lv.2": "Hard Worker", // [ORIG]
  "modal.kokoroe.wage.lv.3": "Super Worker", // [ORIG]
  "modal.kokoroe.trust.eff": "How Trust rises", // [ORIG]
  "modal.kokoroe.trust.lv.1": "A Familiar Face", // [ORIG]
  "modal.kokoroe.trust.lv.2": "Bigwig", // [ORIG]
  "modal.kokoroe.nitori_price.eff": "Prices at Nitori's Shop", // [ORIG]
  "modal.kokoroe.nitori_price.lv.1": "Regular Customer", // [ORIG]
  "modal.kokoroe.nitori_price.lv.2": "Skilled Haggler", // [ORIG]
  "modal.kokoroe.affection.eff": "How Affection rises", // [ORIG]
  "modal.kokoroe.affection.lv.1": "Amiable", // [ORIG]
  "modal.kokoroe.affection.lv.2": "People Person", // [ORIG]
  "modal.kokoroe.affection.lv.3": "Charmer", // [ORIG]
  "modal.kokoroe.invite.eff": "Chance masion invitations are accepted", // [ORIG]
  "modal.kokoroe.invite.lv.1": "Smooth Talker", // [ORIG]
  "modal.kokoroe.invite.lv.2": "Dependable", // [ORIG]
  "modal.kokoroe.away_talk.eff": "Affection from talks outside the masion", // [ORIG]
  "modal.kokoroe.away_talk.lv.1": "Seasoned Traveler", // [ORIG]
  "modal.kokoroe.away_talk.lv.2": "Wanderer", // [ORIG]
  "modal.kokoroe.date_affection.eff": "Affection gained on dates", // [ORIG]
  "modal.kokoroe.date_affection.lv.1": "Out and About", // [ORIG]
  "modal.kokoroe.date_affection.lv.2": "Sightseeing Buff", // [ORIG]
  "modal.kokoroe.date_affection.lv.3": "Master of Trysts", // [ORIG]
  "modal.kokoroe.date_hint.eff": "Date choice indicators (Lv1 ○ for preferred / Lv2 × for disliked)", // [UI]
  "modal.kokoroe.date_hint.lv.1": "Perceptive", // [ORIG]
  "modal.kokoroe.date_hint.lv.2": "Unspoken Bond", // [ORIG]
  "modal.kokoroe.mother_talk.eff": "Affection from talks mothers", // [ORIG]
  "modal.kokoroe.mother_talk.lv.1": "Loves Kids", // [ORIG]
  "modal.kokoroe.mother_talk.lv.2": "Doting Father", // [ORIG]
  "modal.kokoroe.stealth.eff": "Chance of being caught peeking or staling", // [ORIG]
  "modal.kokoroe.stealth.lv.1": "Tiptoe", // [ORIG]
  "modal.kokoroe.stealth.lv.2": "Soft Step", // [ORIG]
  "modal.kokoroe.stealth.lv.3": "Silent Step", // [ORIG]
  "modal.kokoroe.photo.eff": "Chance of beging noticed taking photos", // [ORIG]
  "modal.kokoroe.photo.lv.1": "Sneak Shots", // [ORIG]
  "modal.kokoroe.photo.lv.2": "Quick Shutter", // [ORIG]
  "modal.kokoroe.excuse.eff": "Chance other lovers suspect you over cheating rumors", // [ORIG]
  "modal.kokoroe.excuse.lv.1": "Smooth Excuses", // [ORIG]
  "modal.kokoroe.excuse.lv.2": "Ladies' Man", // [ORIG]
  "modal.kokoroe.hypno_odd.eff": "Chance of \"something's off\" when hypnotizing one at a time", // [ORIG]
  "modal.kokoroe.hypno_odd.lv.1": "Suggestion Adept", // [ORIG]
  "modal.kokoroe.hypno_odd.lv.2": "Hypnotist" // [ORIG]
};
