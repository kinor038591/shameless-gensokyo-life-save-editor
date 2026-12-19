// === English (en) ===

const LANG_EN = {
  // game_stats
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
  "drunk.0": "Sober",
  "drunk.1": "Lightly drunk", // [ORIG]
  "drunk.2": "Very drunk", // [ORIG]
  "drunk.3": "Wasted", // [ORIG]
  "drunk.other": "Wasted/Other ({val}) [Raw]",
  "stat.hypno": "Hypnotized", // [TEMP]
  "stat.sleep_drug": "Sleeping Pill Active", // [TEMP]

  // game_pc_fields
  "pc.field.build": "Build",
  "pc.field.build.tip": "Common value: medium",
  "pc.field.title": "Current Title",
  "pc.field.title.tip": "Default: landlord",
  "pc.field.skip_days": "Skip Days Setting",
  "pc.field.companion": "Companion",
  "pc.field.companion.tip": "Character ID currently accompanying you",
  "pc.field.companion_mode": "Companion Mode",
  "pc.field.exp_count": "Past Exp Count",
  "pc.field.exp_partners": "Past Partners",
  "pc.field.hypno_cast": "Hypnosis Cast",
  "pc.field.dev_owned": "Device Owned",
  "pc.field.dev_stage": "Device Stage",
  "pc.field.dev_full": "Device Full",

  // game_titles
  "titles.hard_worker": "Tireless", // [ORIG]
  "titles.hard_worker.cond": "Unlocked by achievement \"The Landlord Breaks a Sweat\" (Work 10 times)", // [ORIG]
  "titles.village_face": "Village Bigwig", // [ORIG]
  "titles.village_face.cond": "Unlocked by achievement \"The Landlord Everyone Knows\" (Trust reaches A)", // [ORIG]
  "titles.workshop_regular": "Valued Customer", // [ORIG]
  "titles.workshop_regular.cond": "Unlocked by achievement \"Regular Customer\" (Buy at Nitori's shop 10 times (mansion improvement orders count))", // [ORIG]
  "titles.nouveau_landlord": "Nouveau-Riche Landlord", // [ORIG]
  "titles.nouveau_landlord.cond": "Unlocked by achievement \"The Gilded Living Room\" (Place the golden Nitori statue in the living room)", // [ORIG]
  "titles.elegant_landlord": "Refined Landlord", // [ORIG]
  "titles.elegant_landlord.cond": "Unlocked by achievement \"A Garden of Koi\" (Dig a large pond in the garden and release koi)", // [ORIG]
  "titles.famous_house": "Master of a Famous Mansion", // [ORIG]
  "titles.famous_house.cond": "Unlocked by achievement \"Hanging the Signboard\" (Hang the mansion's signboard on the gate)", // [ORIG]
  "titles.landlord": "Landlord", // [ORIG]
  "titles.landlord.cond": "From the start", // [ORIG]
  "titles.good_landlord": "Dependable Landlord", // [ORIG]
  "titles.good_landlord.cond": "Unlocked by achievement \"No Vacancy\" (Every private room in the mansion is filled)", // [ORIG]
  "titles.traveler": "Gensokyo Traveler", // [ORIG]
  "titles.traveler.cond": "Unlocked by achievement \"A Tour of Gensokyo\" (Visit every area)", // [ORIG]
  "titles.sweets_regular": "Sweet Shop Regular", // [ORIG]
  "titles.sweets_regular.cond": "Unlocked by achievement \"Touring the Sights Together\" (Go to 5 places on dates (with anyone))", // [ORIG]
  "titles.doting": "Doting Father", // [ORIG]
  "titles.doting.cond": "Unlocked by achievement \"First Cry\" (Your child is born)", // [ORIG]
  "titles.sneak": "Master of the Silent Step", // [ORIG]
  "titles.sneak.cond": "Unlocked by achievement \"A Moment of Weakness\" (Steal for the first time, Stealth A)", // [ORIG]
  "titles.photographer": "Photographer", // [ORIG]
  "titles.photographer.cond": "Unlocked by achievement \"Pages of the Album\" (10 photos in the photo album)", // [ORIG]
  "titles.ladies_man": "Ladies' Man", // [ORIG]
  "titles.ladies_man.cond": "Unlocked by achievement \"A Boarding House of Many Lovers\" (Have 3 lovers at the same time)", // [ORIG]
  "titles.hypnotist": "Hypnotist", // [ORIG]
  "titles.hypnotist.cond": "Unlocked by achievement \"Everything Starts Turning\" (The hypnosis device reaches stage 6)", // [ORIG]

  // game_kokoroe
  "kokoroe.cat.life": "Daily Life", // [ORIG]
  "kokoroe.wage.eff": "Earnings from work", // [ORIG]
  "kokoroe.wage.lv.1": "Diligence", // [ORIG]
  "kokoroe.wage.lv.2": "Hard Worker", // [ORIG]
  "kokoroe.wage.lv.3": "Super Worker", // [ORIG]
  "kokoroe.trust.eff": "How Trust rises", // [ORIG]
  "kokoroe.trust.lv.1": "Affable", // [ORIG]
  "kokoroe.trust.lv.2": "Bigwig", // [ORIG]
  "kokoroe.nitori_price.eff": "Prices at Nitori's Shop", // [ORIG]
  "kokoroe.nitori_price.lv.1": "Regular Customer", // [ORIG]
  "kokoroe.nitori_price.lv.2": "Skilled Haggler", // [ORIG]
  "kokoroe.cat.social": "Socializing", // [ORIG]
  "kokoroe.affection.eff": "How Affection rises", // [ORIG]
  "kokoroe.affection.lv.1": "Amiable", // [ORIG]
  "kokoroe.affection.lv.2": "People Person", // [ORIG]
  "kokoroe.affection.lv.3": "Charmer", // [ORIG]
  "kokoroe.invite.eff": "Chance mansion invitations are accepted", // [ORIG]
  "kokoroe.invite.lv.1": "Smooth Talker", // [ORIG]
  "kokoroe.invite.lv.2": "Dependable", // [ORIG]
  "kokoroe.away_talk.eff": "Affection from talks outside the mansion", // [ORIG]
  "kokoroe.away_talk.lv.1": "Seasoned Traveler", // [ORIG]
  "kokoroe.away_talk.lv.2": "Wanderer", // [ORIG]
  "kokoroe.date_affection.eff": "Affection gained on dates", // [ORIG]
  "kokoroe.date_affection.lv.1": "Out and About", // [ORIG]
  "kokoroe.date_affection.lv.2": "Sightseeing Buff", // [ORIG]
  "kokoroe.date_affection.lv.3": "Master of Trysts", // [ORIG]
  "kokoroe.date_hint.eff": "Lv1 Marks answers she'd like ○ / Lv2 Also marks answers she wouldn't like ×", // [ORIG]
  "kokoroe.date_hint.lv.1": "Perceptive", // [ORIG]
  "kokoroe.date_hint.lv.2": "Unspoken Bond", // [ORIG]
  "kokoroe.mother_talk.eff": "Affection from talks with mothers", // [ORIG]
  "kokoroe.mother_talk.lv.1": "Loves Kids", // [ORIG]
  "kokoroe.mother_talk.lv.2": "Good with Kids", // [ORIG]
  "kokoroe.cat.stealth": "Sneaking", // [ORIG]
  "kokoroe.stealth.eff": "Chance of being caught when a peek fails, peeking or stealing", // [ORIG]
  "kokoroe.stealth.lv.1": "Tiptoe", // [ORIG]
  "kokoroe.stealth.lv.2": "Soft Step", // [ORIG]
  "kokoroe.stealth.lv.3": "Silent Step", // [ORIG]
  "kokoroe.photo.eff": "Chance of being noticed taking photos", // [ORIG]
  "kokoroe.photo.lv.1": "Sneak Shots", // [ORIG]
  "kokoroe.photo.lv.2": "Quick Shutter", // [ORIG]
  "kokoroe.excuse.eff": "Chance other lovers suspect you over cheating rumors", // [ORIG]
  "kokoroe.excuse.lv.1": "Smooth Excuses", // [ORIG]
  "kokoroe.excuse.lv.2": "Forked Tongue", // [ORIG]
  "kokoroe.cat.hypno": "Hypnosis", // [ORIG]
  "kokoroe.hypno_odd.eff": "Chance of \"something's off\" when hypnotizing one at a time", // [ORIG]
  "kokoroe.hypno_odd.lv.1": "Suggestion Adept", // [ORIG]
  "kokoroe.hypno_odd.lv.2": "Master of the Art", // [ORIG]
  "kokoroe.cat.extra": "Extras", // [ORIG]
  "kokoroe.judge_success.eff": "Your checks always succeed", // [ORIG]
  "kokoroe.judge_success.lv.1": "Always Succeed", // [ORIG]
  "kokoroe.judge_fail.eff": "Your checks always fail", // [ORIG]
  "kokoroe.judge_fail.lv.1": "Always Fail", // [ORIG]
  "kokoroe.stamina_free.eff": "Training, working and sex don't use up Stamina", // [ORIG]
  "kokoroe.stamina_free.lv.1": "Stamina never drops", // [ORIG]
  "kokoroe.ap_free.eff": "Actions don't use up Action points (the time of day only advances with \"Next\")", // [ORIG]
  "kokoroe.ap_free.lv.1": "AP never drops", // [ORIG]

  // game_hero_names
  "hero.name.full.reimu": "Reimu Hakurei", // [ORIG]
  "hero.name.full.marisa": "Marisa Kirisame", // [ORIG]
  "hero.name.full.sanae": "Sanae Kochiya", // [ORIG]
  "hero.name.full.sakuya": "Sakuya Izayoi", // [ORIG]
  "hero.name.full.yukari": "Yukari Yakumo", // [ORIG]
  "hero.name.full.ran": "Ran Yakumo", // [ORIG]
  "hero.name.full.alice": "Alice Margatroid", // [ORIG]
  "hero.name.full.kasen": "Kasen Ibaraki", // [ORIG]
  "hero.name.full.keine": "Keine Kamishirasawa", // [ORIG]
  "hero.name.full.mokou": "Fujiwara no Mokou", // [ORIG]
  "hero.name.full.nitori": "Nitori Kawashiro", // [ORIG]
  "hero.name.full.meiling": "Hong Meiling", // [ORIG]
  "hero.name.short.reimu": "Reimu", // [ORIG]
  "hero.name.short.marisa": "Marisa", // [ORIG]
  "hero.name.short.sanae": "Sanae", // [ORIG]
  "hero.name.short.sakuya": "Sakuya", // [ORIG]
  "hero.name.short.yukari": "Yukari", // [ORIG]
  "hero.name.short.ran": "Ran", // [ORIG]
  "hero.name.short.alice": "Alice", // [ORIG]
  "hero.name.short.kasen": "Kasen", // [ORIG]
  "hero.name.short.keine": "Keine", // [ORIG]
  "hero.name.short.mokou": "Mokou", // [ORIG]
  "hero.name.short.nitori": "Nitori", // [ORIG]
  "hero.name.short.meiling": "Meiling", // [ORIG]

  // game_hero_traits
  "hero.traits.sociability": "Sociability", // [ORIG]
  "hero.traits.sociability.aloof": "Not much...", // [ORIG]
  "hero.traits.sociability.aloof.desc": "Rarely socializes proactively", // [TEMP]
  "hero.traits.sociability.reserved": "Reserved", // [TEMP]
  "hero.traits.sociability.reserved.desc": "Reserved and cautious", // [TEMP]
  "hero.traits.sociability.sociable": "Sociable", // [ORIG]
  "hero.traits.sociability.sociable.desc": "Enjoys chatting and interacting", // [TEMP]
  "hero.traits.chastity": "Chastity", // [ORIG]
  "hero.traits.chastity.lover_only": "Lover only", // [ORIG]
  "hero.traits.chastity.lover_only.desc": "Only intimate with an official lover", // [TEMP]
  "hero.traits.chastity.cautious": "Careful", // [ORIG]
  "hero.traits.chastity.cautious.desc": "Cautious about physical intimacy", // [TEMP]
  "hero.traits.chastity.moody": "Depends on mood", // [ORIG]
  "hero.traits.chastity.moody.desc": "Decides based on current mood and atmosphere", // [TEMP]
  "hero.traits.chastity.loose": "Sleeps with anyone", // [ORIG]
  "hero.traits.chastity.loose.desc": "Open chastity, readily accepts invitations from anyone", // [TEMP]
  "hero.traits.sociability.outgoing": "Social butterfly", // [ORIG]
  "hero.traits.sociability.outgoing.desc": "Very high sociability, warms up quickly", // [TEMP]
  "hero.traits.fickleness": "Fickleness", // [ORIG]
  "hero.traits.fickleness.devoted": "Devoted", // [ORIG]
  "hero.traits.fickleness.devoted.desc": "Devoted; refuses other confessions while having a lover", // [TEMP]
  "hero.traits.fickleness.careful": "Careful", // [ORIG]
  "hero.traits.fickleness.careful.desc": "Careful when choosing a romantic partner", // [TEMP]
  "hero.traits.fickleness.easy": "Falls easily", // [ORIG]
  "hero.traits.fickleness.easy.desc": "Fairly easy to sway toward someone new", // [TEMP]
  "hero.traits.fickleness.fickle": "Fickle", // [ORIG]
  "hero.traits.fickleness.fickle.desc": "Easily swayed by others (prone to drifting)", // [TEMP]
  "hero.traits.jealousy": "Jealousy", // [ORIG]
  "hero.traits.jealousy.indifferent": "Indifferent", // [ORIG]
  "hero.traits.jealousy.indifferent.desc": "Rarely jealous and mostly unfazed by partners seeing others", // [TEMP]
  "hero.traits.jealousy.easygoing": "Easygoing", // [ORIG]
  "hero.traits.jealousy.easygoing.desc": "Easygoing, rarely gets jealous", // [TEMP]
  "hero.traits.jealousy.jealous": "Jealous", // [ORIG]
  "hero.traits.jealousy.jealous.desc": "Strong jealousy; mood drops sharply if cheating is discovered", // [TEMP]
  "hero.traits.jealousy.possessive": "Possessive", // [ORIG]
  "hero.traits.jealousy.possessive.desc": "Extremely possessive", // [TEMP]
  "hero.traits.initiative": "Assertiveness", // [ORIG]
  "hero.traits.initiative.passive": "Passive", // [ORIG]
  "hero.traits.initiative.passive.desc": "Waits passively for invitations", // [TEMP]
  "hero.traits.initiative.modest": "Modest", // [TEMP]
  "hero.traits.initiative.modest.desc": "Occasionally approaches first", // [TEMP]
  "hero.traits.initiative.active": "Active", // [ORIG]
  "hero.traits.initiative.active.desc": "Actively invites or initiates late-night visits", // [TEMP]
  "hero.traits.sensitivity": "Sensitivity", // [ORIG]
  "hero.traits.sensitivity.dull": "Dull", // [ORIG]
  "hero.traits.sensitivity.dull.desc": "Pleasure and Trained grow slowly", // [ORIG]
  "hero.traits.sensitivity.slightly_dull": "Somewhat dull", // [ORIG]
  "hero.traits.sensitivity.slightly_dull.desc": "Pleasure builds up slower", // [TEMP]
  "hero.traits.sensitivity.sensitive": "Sensitive", // [ORIG]
  "hero.traits.sensitivity.sensitive.desc": "Sensitive body, builds pleasure and climaxes easily", // [TEMP]
  "hero.traits.sensitivity.very_sensitive": "Very sensitive", // [ORIG]
  "hero.traits.sensitivity.very_sensitive.desc": "Pleasure and Trained grow very quickly", // [ORIG]
  "hero.traits.loneliness": "Gets lonely", // [ORIG]
  "hero.traits.loneliness.fine": "Fine", // [ORIG]
  "hero.traits.loneliness.fine.desc": "Does not accumulate loneliness when alone", // [TEMP]
  "hero.traits.loneliness.sometimes": "Sometimes", // [ORIG]
  "hero.traits.loneliness.sometimes.desc": "Occasionally feels lonely", // [TEMP]
  "hero.traits.loneliness.lonely": "Gets lonely", // [ORIG]
  "hero.traits.loneliness.lonely.desc": "Gets lonely easily and craves company", // [TEMP]
  "hero.traits.loneliness.needy": "Needy", // [ORIG]
  "hero.traits.loneliness.needy.desc": "Very needy; seeks comfort from others if neglected", // [TEMP]
  "hero.traits.libido": "Libido", // [ORIG]
  "hero.traits.libido.low": "Low", // [TEMP]
  "hero.traits.libido.low.desc": "Lust rises slowly", // [TEMP]
  "hero.traits.libido.modest": "Modest", // [TEMP]
  "hero.traits.libido.modest.desc": "Standard lust growth rate", // [TEMP]
  "hero.traits.libido.high": "High", // [ORIG]
  "hero.traits.libido.high.desc": "High libido, gets aroused easily", // [TEMP]
  "hero.traits.libido.insatiable": "Insatiable", // [ORIG]
  "hero.traits.libido.insatiable.desc": "Insatiable libido, becomes aroused extremely quickly", // [TEMP]
  "hero.traits.shyness": "Shyness", // [ORIG]
  "hero.traits.shyness.shy": "Shy", // [ORIG]
  "hero.traits.shyness.shy.desc": "Shy and dislikes being watched", // [TEMP]
  "hero.traits.shyness.normal": "Normal", // [ORIG]
  "hero.traits.shyness.normal.desc": "Average shyness", // [TEMP]
  "hero.traits.shyness.bold": "Bold", // [ORIG]
  "hero.traits.shyness.bold.desc": "Bold; little resistance to being watched or exposed", // [TEMP]

  // game_hero_fields
  "hero.field.clothing.normal": "Normal", // [TEMP]
  "hero.field.clothing.underwear": "Underwear", // [TEMP]
  "hero.field.clothing.nude": "Nude", // [TEMP]
  "hero.field.fav_known": "Known Favorite Gifts",
  "hero.field.fav_known.tip": "Favorite gifts learned through conversation",
  "hero.field.clothing": "Clothing",
  "hero.field.drunk_asleep": "Passed Out Drunk",
  "hero.field.solo_checked": "Solo Checked",
  "hero.field.solo_checked.tip": "solo_checked: Turns true after actions; likely tracks whether solo check already ran this slot",
  "hero.field.met_today": "Met Today",
  "hero.field.company_today": "Had Company Today",
  "hero.field.resident_since": "Resident Since Day",
  "hero.field.resident_since.tip": "-1 means not a resident",
  "hero.field.home_room": "Home Room Override", // [UI]
  "hero.field.home_room.tip": "Added in Save v52: overrides her default return room at night (leave blank for default home/lodging).", // [UI]
  "hero.field.hypno_depth": "Hypnosis Depth",
  "hero.field.lodge_with": "Lodging With (Man)",
  "hero.field.lodge_with.tip": "Male resident ID she moved in with (tracked separately from own_rooms)",
  "hero.field.body_lean": "Body Leaning Toward",
  "hero.field.body_lean.tip": "Partner her body leans/falls for (linked to NTR / route endings)",
  "hero.tc.orgasms": "Total Orgasms",
  "hero.tc.creampies": "Total Creampies",
  "hero.tc.creampies.tip": "Verified: reaching 5 unlocks the 'Creampie lover' acquired talent",
  "hero.tc.cheats": "Total Cheats",
  "hero.tc.paid_sex": "Paid Sex Count",
  "hero.tc.reports_man": "Reports to Partner",
  "hero.tc.tip": "Cumulative counter used to unlock acquired talents",
  "hero.field.mark": "Kiss / Aftermath Mark",
  "hero.field.mark.tip": "Partner and day of lingering mark; clearing also resets mark_seen",
  "hero.field.mark_seen": "Mark Seen",
  "hero.field.report_due": "Pending Report Event",
  "hero.field.report_due.tip": "Scheduled event where she reports last night's intimacy",
  "hero.field.fertility": "Pregnancy chance", // [ORIG]
  "hero.field.fertility.tip": "Affects pregnancy chance",
  "hero.field.fertility.off": "Off", // [ORIG]
  "hero.field.fertility.off.desc": "Cannot get pregnant",
  "hero.field.fertility.low": "Low", // [ORIG]
  "hero.field.fertility.low.desc": "Lower pregnancy chance",
  "hero.field.fertility.normal": "Normal", // [ORIG]
  "hero.field.fertility.normal.desc": "Standard pregnancy chance",
  "hero.field.fertility.high": "High", // [ORIG]
  "hero.field.fertility.high.desc": "Higher pregnancy chance",
  "hero.field.fertility.certain": "Certain", // [ORIG]
  "hero.field.fertility.certain.desc": "Guaranteed pregnancy on Danger Day unprotected creampie",
  "hero.tc.body_paid": "Body-Paid Rent Count",
  "hero.tc.public_orgasms": "Public Orgasms",
  "hero.tc.forced": "Forced Count",
  "hero.field.talent_ask": "Talent Re-Check Cooldown",
  "hero.field.talent_ask.tip": "Count threshold before a removed acquired talent is prompted again (e.g. +20 orgasms after removing Lewd); delete to reset cooldown",
  "hero.field.leave_grace": "Leave Grace Until Day",
  "hero.field.leave_grace.tip": "Day deadline before a heroine leaves the mansion (-1 = inactive)",
  "hero.field.leaving": "Leaving State",
  "hero.field.leaving.tip": "Pending departure countdown and reason (click Clear to cancel)",
  "hero.field.ask_off": "Declined Prompts (ask_off)",
  "hero.field.ask_off.tip": "List of Lewd/Submit transitions declined by the player (\"don't ask again\"); delete to re-enable prompts",

  // game_hero_talents
  "hero.talent.innate.money_weak": "Weak to money", // [ORIG]
  "hero.talent.innate.money_weak.desc": "Hard for her to refuse when shown money", // [ORIG]
  "hero.talent.innate.drinker": "Drinker", // [ORIG]
  "hero.talent.innate.drinker.desc": "Often drinks in the living room at night", // [ORIG]
  "hero.talent.innate.strong_drinker": "Holds their liquor", // [ORIG]
  "hero.talent.innate.strong_drinker.desc": "Hardly ever gets drunk", // [ORIG]
  "hero.talent.innate.flirty": "Breezy", // [ORIG]
  "hero.talent.innate.flirty.desc": "Easily goes along with casual invitations", // [ORIG]
  "hero.talent.innate.night_owl": "Night owl", // [ORIG]
  "hero.talent.innate.night_owl.desc": "Often wanders around late at night", // [ORIG]
  "hero.talent.innate.danger_heat": "Risky-day heat", // [ORIG]
  "hero.talent.innate.danger_heat.desc": "Her Lust builds up easily on risky days", // [ORIG]
  "hero.talent.innate.guiltless": "Little guilt", // [ORIG]
  "hero.talent.innate.guiltless.desc": "Doesn't mind when cheating comes out.\nFeels no guilt about her own cheating either.\nThe day after sleeping with a lodger, she sometimes comes to tell you herself", // [ORIG]
  "hero.talent.innate.temperamental": "Moody", // [ORIG]
  "hero.talent.innate.temperamental.desc": "Her Mood swings widely and is slow to recover", // [ORIG]
  "hero.talent.innate.dependent": "Dependent", // [ORIG]
  "hero.talent.innate.dependent.desc": "Once lovers, her heart rarely strays, but left alone, her Loneliness builds up a lot", // [ORIG]
  "hero.talent.innate.crybaby": "Crybaby", // [ORIG]
  "hero.talent.innate.crybaby.desc": "When two-timing comes out, she confronts you in tears, and her Mood stays low for days", // [ORIG]
  "hero.talent.innate.shy_stranger": "Shy with strangers", // [ORIG]
  "hero.talent.innate.shy_stranger.desc": "Affection rises slowly with people she doesn't know", // [ORIG]
  "hero.talent.innate.cool": "Calm", // [ORIG]
  "hero.talent.innate.cool.desc": "Her Mood barely moves and recovers quickly", // [ORIG]
  "hero.talent.innate.serious": "Diligent", // [ORIG]
  "hero.talent.innate.serious.desc": "Won't leave her post during the day, and turns down daytime invitations", // [ORIG]
  "hero.talent.innate.pushover": "Pushover", // [ORIG]
  "hero.talent.innate.pushover.desc": "Can't say no when pushed hard", // [ORIG]
  "hero.talent.innate.wants_led": "Likes to be led", // [ORIG]
  "hero.talent.innate.wants_led.desc": "Feels more in acts where the partner takes the lead (forced acts not included)", // [ORIG]
  "hero.talent.innate.drifter": "Drifter", // [ORIG]
  "hero.talent.innate.drifter.desc": "Readily accepts invitations to move in, but soon shows signs of leaving, too", // [ORIG]
  "hero.talent.innate.leads": "Likes to lead", // [ORIG]
  "hero.talent.innate.leads.desc": "In acts where they take the lead (for girls: cowgirl, blowjobs, paizuri; for men: missionary, caressing, edging), both they and their partner feel more", // [ORIG]
  "hero.talent.innate.serves": "Serves a master", // [ORIG]
  "hero.talent.innate.serves.desc": "Won't accept an invitation to live in the mansion until her master lives there", // [ORIG]
  "hero.talent.innate.solo_prone": "Masturbates easily", // [ORIG]
  "hero.talent.innate.solo_prone.desc": "Tends to pleasure herself when alone", // [ORIG]
  "hero.talent.acq.sensitive_mouth": "Sensitive mouth", // [ORIG]
  "hero.talent.acq.sensitive_mouth.desc": "Great pleasure from kissing and oral", // [ORIG]
  "hero.talent.acq.sensitive_breast": "Sensitive breasts", // [ORIG]
  "hero.talent.acq.sensitive_breast.desc": "Great pleasure when her breasts are played with", // [ORIG]
  "hero.talent.acq.sensitive_pussy": "Sensitive pussy", // [ORIG]
  "hero.talent.acq.sensitive_pussy.desc": "Great pleasure from fingering, licking and penetration", // [ORIG]
  "hero.talent.acq.lewd": "Lewd", // [ORIG]
  "hero.talent.acq.lewd.desc": "Her Lust is one level stronger and her Chastity one level looser.\nMore likely to invite non-lovers herself, and goes along with it even when pushed down by force.\nThe day after sleeping with a lodger, she sometimes comes to tell you herself", // [ORIG]
  "hero.talent.acq.creampie_lover": "Loves creampies", // [ORIG]
  "hero.talent.acq.creampie_lover.desc": "Has learned to love being cum inside.\nHer lines change", // [ORIG]
  "hero.talent.acq.cheater": "Serial cheater", // [ORIG]
  "hero.talent.acq.cheater.desc": "Slept with others many times despite having a lover.\nEasily goes along with invitations even with a lover", // [ORIG]
  "hero.talent.acq.motherly": "Motherly", // [ORIG]
  "hero.talent.acq.motherly.desc": "A strong urge to care for and embrace others.\nAlso gained by giving birth.\nHer lines change", // [ORIG]
  "hero.talent.acq.tells_all": "Tells all", // [ORIG]
  "hero.talent.acq.tells_all.desc": "After telling about her times with lodgers again and again, she came to want to tell.\nThe day after sleeping with a lodger, she comes to tell you herself", // [ORIG]
  "hero.talent.acq.exhibitionist": "Exhibitionist", // [ORIG]
  "hero.talent.acq.exhibitionist.desc": "Coming where others could see made her want to be seen.\nHer Shyness becomes \"Wants to be seen\".\nThe day after sleeping with a lodger, she sometimes comes to tell you herself", // [ORIG]
  "hero.talent.acq.milk": "Lactating", // [ORIG]
  "hero.talent.acq.milk.desc": "Once her belly has grown big, and for a short while after giving birth, she produces breast milk.\nHer lines change", // [ORIG]
  "hero.talent.acq.seducer": "Seductress", // [ORIG]
  "hero.talent.acq.seducer.desc": "After paying her living costs with her body again and again, it became a habit.\nEven when she has money, she asks in the morning whether she can pay with her body", // [ORIG]
  "hero.talent.acq.sells_body": "Sleeps for money", // [ORIG]
  "hero.talent.acq.sells_body.desc": "Has slept for money many times.\nWhen shown money, she can no longer say no", // [ORIG]
  "hero.talent.acq.distrust": "Distrusts men", // [ORIG]
  "hero.talent.acq.distrust.desc": "Forced so many times that she can no longer trust men.\nAffection rises slowly", // [ORIG]

  // game_man_axes
  "man.axes.roughness": "Style", // [ORIG]
  "man.axes.roughness.tip": "Foreplay length and intensity", // [UI]
  "man.axes.roughness.gentle": "Gentle", // [ORIG]
  "man.axes.roughness.gentle.desc": "Long foreplay, moves slowly", // [ORIG]
  "man.axes.roughness.normal": "Normal", // [ORIG]
  "man.axes.roughness.normal.desc": "Teases a fair amount, rough a fair amount", // [ORIG]
  "man.axes.roughness.rough": "Intense", // [ORIG]
  "man.axes.roughness.rough.desc": "Short foreplay and fast thrusts. Keeps going even after she passes out", // [ORIG]
  "man.axes.taste_trait.quiet": "Quiet girls", // [ORIG]
  "man.axes.taste_trait.quiet.desc": "Likes girls who are reserved around people", // [ORIG]
  "man.axes.taste_trait.shy": "Shy girls", // [ORIG]
  "man.axes.taste_trait.shy.desc": "Likes girls who are easily embarrassed", // [ORIG]
  "man.axes.taste_trait.bold": "Strong-willed girls", // [ORIG]
  "man.axes.taste_trait.bold.desc": "Likes assertive girls", // [ORIG]
  "man.axes.taste_scene.lonely": "Lonely girls", // [ORIG]
  "man.axes.taste_scene.lonely.desc": "Likes girls whose Loneliness has built up", // [ORIG]
  "man.axes.taste_scene.taken": "Taken girls", // [ORIG]
  "man.axes.taste_scene.taken.desc": "Likes girls who have a lover. If she's your lover, he may demand you lend her to him", // [ORIG]
  "man.axes.approach.court": "Court her properly", // [ORIG]
  "man.axes.approach.court.desc": "Raises her Affection and makes her his lover. Asks her on dates and gives her gifts", // [ORIG]
  "man.axes.approach.body": "Body first", // [ORIG]
  "man.axes.approach.body.desc": "Asks her for sex before they're close and makes her his fuck buddy. Plies her with drink and buys her with money. Approaches prudish girls slowly", // [ORIG]
  "man.axes.keep.devoted": "Devoted", // [ORIG]
  "man.axes.keep.devoted.desc": "Gives attention only to the one girl he's won and courts no one else. Goes as far as pregnancy and eloping", // [ORIG]
  "man.axes.keep.harem": "Harem", // [ORIG]
  "man.axes.keep.harem.desc": "Holds on to the girls he's won and goes after the next. Even when caught cheating: \"You both matter to me\"", // [ORIG]
  "man.axes.stance.normal": "Normal", // [ORIG]
  "man.axes.stance.normal.desc": "Makes his moves as usual, in front of you or behind your back", // [ORIG]
  "man.axes.taste_trait": "Taste in personality", // [ORIG]
  "man.axes.taste_trait.tip": "Heroine personality type this resident prefers to target", // [UI]
  "man.axes.taste_scene": "Taste in situation", // [ORIG]
  "man.axes.taste_scene.tip": "Heroine situation this resident prefers to target", // [UI]
  "man.axes.approach": "Approach", // [ORIG]
  "man.axes.approach.tip": "How the resident pursues heroines (Earnest Courtship / Physical First)", // [UI]
  "man.axes.keep": "Keeping", // [ORIG]
  "man.axes.keep.tip": "Whether he stays devoted or builds a harem after winning a heroine", // [UI]
  "man.axes.stance": "Attitude toward you", // [ORIG]
  "man.axes.stance.tip": "Behavioral stance axis (only \"normal\" verified so far; extra save values display automatically)", // [UI]
  "man.axes.taste_scene.single": "Single girls", // [ORIG]
  "man.axes.taste_scene.single.desc": "Likes girls without a lover, and holds back once he learns she has one", // [ORIG]

  // game_man_fields
  "man.field.hands_off_id": "Hands-Off Target",
  "man.field.hands_off_days": "Hands-Off Days Left",
  "man.field.steer_id": "Steer Target",
  "man.field.steer_days": "Steer Days Left",
  "man.field.today": "Today's Focus Heroine",
  "man.field.idle_slots": "Idle Slots",
  "man.field.since_day": "Resident Since Day",
  "man.field.numbed_day": "Numbed Day",
  "man.field.numbed_day.tip": "-1 means none",
  "man.field.gone": "Left Mansion",
  "man.field.gone.tip": "Read-only: Controlled by in-game departure logic to preserve the 5-resident cap and room integrity",
  "man.field.pattern": "Pattern",
  "man.field.pattern.tip": "Determines initial personality template and behavior",
  "man.field.power": "Power",
  "man.field.size": "Size",
  "man.field.size.tip": "Affects size evaluation and development strain",
  "man.field.cum_speed": "Cum Speed",
  "man.field.cum_speed.tip": "Determines how long intimacy lasts",
  "man.field.initiative": "Initiative",
  "man.field.pattern.naive": "Earnest guy", // [ORIG]
  "man.field.pattern.naive.desc": "Honest attitude, lower initial assertiveness",
  "man.field.pattern.chara": "Playboy", // [ORIG]
  "man.field.pattern.chara.desc": "Outgoing and flirty, good at chatting up girls",
  "man.field.pattern.pushy": "Pushy guy", // [ORIG]
  "man.field.pattern.pushy.desc": "Aggressive style, tends to push forward forcefully",
  "man.field.pattern.femboy": "Femboy", // [ORIG]
  "man.field.pattern.femboy.desc": "Androgynous appearance",
  "man.field.power.weak": "Weak", // [ORIG]
  "man.field.power.weak.desc": "Weak persuasion and strength compared to protagonist",
  "man.field.power.mid": "Medium", // [ORIG]
  "man.field.power.mid.desc": "Persuasion and strength on par with protagonist",
  "man.field.power.strong": "Strong", // [ORIG]
  "man.field.power.strong.desc": "Good at persuasion, goes after protagonist's lovers early",
  "man.field.power.strongest": "Strongest", // [ORIG]
  "man.field.power.strongest.desc": "Flirts right in front of protagonist and targets lovers from Day 1",
  "man.field.size.tiny": "Tiny", // [ORIG]
  "man.field.size.tiny.desc": "Tiny size: easy entry, rarely causes pain",
  "man.field.size.small": "Smallish", // [ORIG]
  "man.field.size.small.desc": "Smallish size: lower strain",
  "man.field.size.large": "Big", // [ORIG]
  "man.field.size.large.desc": "Big size: higher pleasure and strain",
  "man.field.size.huge": "Extra large", // [ORIG]
  "man.field.size.huge.desc": "Extra large: painful at first, very high pleasure once developed",
  "man.field.cum_speed.early": "Early",
  "man.field.cum_speed.early.desc": "Finishes quickly",
  "man.field.cum_speed.normal": "Normal", // [ORIG]
  "man.field.cum_speed.normal.desc": "Standard stamina",
  "man.field.cum_speed.late": "Late",
  "man.field.cum_speed.late.desc": "Lasts long, easier to make partner climax repeatedly",
  "man.field.target.empty": "No Target",
  "man.field.won": "Conquered (won)",
  "man.field.won.tip": "Record of heroines won over by this resident",
  "man.field.tossed": "Dropped (tossed)",
  "man.field.tossed.tip": "List of heroines dropped/skipped by this resident",
  "man.field.power.tip": "Resident power tier (switching manually will not overwrite 4 stats; serves as the stat baseline when rerolling)", // [UI]
  "man.field.left_manor": "Moved to Nagaya",
  "man.field.target": "Target Heroine",

  // game_man_talents
  "man.talent.night_raid": "Night raid", // [TEMP]
  "man.talent.night_raid.desc": "Sneaks into sleeping heroines' rooms late at night",
  "man.talent.ply_drink": "Ply with drink", // [TEMP]
  "man.talent.ply_drink.desc": "Gets target drunk in the living room at night and takes her to his room",
  "man.talent.blackmail": "Blackmail", // [TEMP]
  "man.talent.blackmail.desc": "Uses witnessed/heard leverage to blackmail heroines",
  "man.talent.ntr_hobby": "Partner-stealing kink", // [ORIG]
  "man.talent.ntr_hobby.desc": "Asks protagonist to lend him his lover",
  "man.talent.leads": "Likes to lead", // [ORIG]
  "man.talent.leads.desc": "Higher pleasure for both when he takes the lead",
  "man.talent.wants_led": "Likes to be led", // [ORIG]
  "man.talent.wants_led.desc": "Higher pleasure when led by the woman",
  "man.talent.grow_charm": "Charmer", // [ORIG]
  "man.talent.grow_charm.desc": "Greatly boosts Charm growth speed",
  "man.talent.grow_stealth": "Light-footed", // [ORIG]
  "man.talent.grow_stealth.desc": "Greatly boosts Stealth growth speed",
  "man.talent.grow_vitality": "Full of energy", // [ORIG]
  "man.talent.grow_vitality.desc": "Easier to raise max Stamina when training",
  "man.talent.grow_skill": "Dexterous", // [ORIG]
  "man.talent.grow_skill.desc": "Greatly boosts Technique growth speed",
  "man.talent.potent": "Potent", // [ORIG]
  "man.talent.potent.desc": "High ejaculation volume, very likely to impregnate",

  // game_relations
  "rel.relation": "Relation",
  "rel.flags": "Relation Flags",
  "rel.flags_tip": "Click to expand/collapse relation flags",
  "rel.f2pc_aff": "{name} ➔ PC Aff",
  "rel.f2pc_mood": "{name} ➔ PC Mood",
  "rel.f2m_aff": "{name} ➔ Him Aff",
  "rel.f2m_mood": "{name} ➔ Him Mood",
  "rel.m2f_aff": "Him ➔ {name} Aff",
  "rel.loneliness": "Loneliness", // [ORIG]
  "rel.dev": "Development",
  "rel.avoid_until": "Avoid Until",
  "rel.lend_level": "Lending Limit",
  "side.field.date_count": "Date Count",
  "side.field.together_count": "Time Together Count",
  "side.field.jealous_days": "Jealous Days",
  "side.field.atone_days": "Atone Days",
  "side.field.low_mood_days": "Low Mood Days",
  "side.field.mood_block_days": "Mood Lock Days",
  "side.field.assaults": "Remembered Assaults",
  "side.field.coercions": "Remembered Coercions",
  "side.field.negative_clear.tip": "Setting to 0 helps clear negative memories",
  "side.field.was_lover": "Lover Exp.", // [UI]
  "side.field.was_lover.tip": "Permanently set once they become lovers (stays true both during and after dating); not auto-set by male NPC dating", // [UI]
  "side.field.met": "Has Met (met)", // [UI]
  "side.field.met.tip": "Added in Save v52: whether she has formally met this person (affects first-meeting checks).", // [UI]
  "side.field.surpass_count": "Surpass Best Count",
  "side.field.surpass_count.tip": "Total times intimacy beat her lover's best record",
  "side.field.faint_count": "Total Faints",
  "side.field.waver_to": "Wavering Toward",
  "side.field.waver_to.tip": "Target she is drifting toward while relation is 'wavering'",
  "side.field.how": "How Became Lovers",
  "side.field.how.tip": "Common values: straight (confession), stole (NTR)",
  "side.field.ex_reason": "Breakup Reason",
  "side.field.ex_reason.tip": "Common values: cheated, dumped; clear to wipe breakup reason",
  "side.field.accepted": "Accepted Other Heroines",
  "side.field.accepted.tip": "Other heroines she tolerates her partner dating (syncs accept_how: smooth)",
  "side.field.lend_level.all": "Allow All", // [TEMP]
  "side.field.lend_level.condom": "Condom Required", // [TEMP]
  "side.field.lend_level.mouth": "Oral Only", // [TEMP]
  "side.field.lend_level.none": "Not Allowed", // [TEMP]
  "side.rel.stranger": "Acquaintance", // [ORIG]
  "side.rel.friend": "Friend", // [ORIG]
  "side.rel.crush": "Crush", // [ORIG]
  "side.rel.lover": "Lover", // [ORIG]
  "side.rel.wavering": "Drifting", // [ORIG]
  "side.rel.quarrel": "Fighting", // [ORIG]
  "side.rel.ex": "Ex-Lover", // [ORIG]
  "side.rel.hate": "Wary / Dislike", // [ORIG]
  "side.rel.coerced": "Blackmailed", // [ORIG]
  "side.rel.submit": "Submission", // [ORIG]
  "side.how.straight": "Confession",
  "side.how.stole": "NTR / Stole",
  "side.how.back": "Got Back Together",
  "side.ex_reason.cheated": "Cheated",
  "side.ex_reason.dumped": "Dumped", // [ORIG]
  "side.ex_reason.mutual": "Mutual breakup",
  "side.ex_reason.persuaded": "Persuaded",
  "side.ex_reason.swayed": "Swayed",
  "side.ex_reason.neglect": "Neglected",
  "side.ex_reason.forced": "Forced incident",
  "side.ex_reason.hypno": "Hypnosis",
  "side.field.tiff_day": "Last Minor Tiff Day",
  "side.field.tiff_day.tip": "tiff_day: Day of minor daily argument (separate from Fighting / quarrel)",
  "side.field.hate_tier": "Hate Tier",
  "side.field.hate_tier.tip": "hate_tier: Severity tier of intense dislike (e.g. severe)",
  "side.field.unaware_sex": "Unaware Intimacy Count",
  "side.field.unaware_sex.tip": "Times not remembered by her (sleep/forgetting drug; retained after Forgetting Drug)",
  "side.field.low_mood_days.tip": "Mood below 40 reduces affection overnight and increments low-mood days",
  "side.ex_reason.faded": "Faded Out", // [ORIG]
  "side.field.lend_level": "Lending Limit",

  // game_flags
  "side.flag.is_public": "Public", // [ORIG]
  "side.flag.is_public.tip": "is_public: Public lover relationship (known to everyone)",
  "side.flag.was_lover": "Lover Exp.", // [UI]
  "side.flag.was_lover.tip": "was_lover: Whether they have been lovers (remains true while dating and after breakup)", // [UI]
  "side.flag.disdain": "Disdain",
  "side.flag.disdain.tip": "disdain: Holds disdain/contempt",
  "side.flag.foul": "Foul",
  "side.flag.foul.tip": "foul: Broke a promise (e.g. non-consensual creampie or deception)",
  "side.flag.cheat_open": "Exposed",
  "side.flag.cheat_open.tip": "cheat_open: Cheating has been exposed between them",
  "side.flag.self_confessed": "Confessed",
  "side.flag.self_confessed.tip": "self_confessed: Heroine voluntarily confessed cheating to her lover",
  "side.flag.last_dumped": "Dumped",
  "side.flag.last_dumped.tip": "last_dumped: Was dumped in the most recent breakup",
  "hero.flag.asleep": "Asleep",
  "hero.flag.asleep.tip": "asleep: Currently fast asleep (eligible for night raid)",
  "hero.flag.solo": "Solo",
  "hero.flag.solo.tip": "solo: Currently masturbating in her room",
  "hero.flag.bathing_home": "Bathing",
  "hero.flag.bathing_home.tip": "bathing_home: Currently bathing in the mansion bath",
  "hero.flag.sleepless": "Sleepless",
  "hero.flag.sleepless.tip": "sleepless: Unable to sleep tonight",
  "hero.preg.known": "Noticed",
  "hero.preg.known.tip": "known: Aware of her pregnancy (auto-enabled on Day 7)",
  "hero.preg.told": "Pregnancy Told",
  "hero.preg.told.tip": "told: Whether the pregnancy disclosure/talk event has occurred (covers revealing to the believed father or the \"no memory\" talk when unknown)",
  "hero.preg.forced": "Forced",
  "hero.preg.forced.tip": "forced: Impregnated through force",
  "hero.preg.man_accepts_child": "Accepted",
  "hero.preg.man_accepts_child.tip": "man_accepts_child: The father has accepted responsibility",
  "man.flag.natural_ntr": "Natural NTR",
  "man.flag.natural_ntr.tip": "natural_ntr: Proactively goes after protagonist's lovers",
  "man.flag.gave_up": "Gave Up",
  "man.flag.gave_up.tip": "gave_up: Backed off after losing competition",
  "man.flag.sedated": "Sedated",
  "man.flag.sedated.tip": "sedated: Sedated/asleep via numbing potion",
  "man.flag.trained": "Trained Today",
  "man.flag.trained.tip": "trained: Already trained today",
  "man.flag.worked": "Worked Today",
  "man.flag.worked.tip": "worked: Already went out to work today",
  "man.flag.apology_tried": "Apologized",
  "man.flag.apology_tried.tip": "apology_tried: Already attempted to apologize",
  "hero.preg.reveal": "Pending Reveal Event",
  "hero.preg.reveal.tip": "reveal: Set on Day 7 when a specific father is believed; triggers the pregnancy disclosure event on next meeting (always false if father is unknown)",
  "hero.preg.conceived_how": "Conception Method",
  "hero.preg.conceived_how.tip": "conceived_how: Records unaware conception cause (e.g. drunk, sleep); empty for normal conception",
  "hero.preg.thought": "Stalled / Considered",
  "hero.preg.thought.tip": "thought: Turns true after choosing \"Let me think\" during disclosure (next meeting leaves only Admit/Play dumb, and remains true)",
  "hero.preg.denied": "Father Denied",
  "hero.preg.denied.tip": "denied: Turns true after choosing \"Play dumb\" during disclosure, unlocking dedicated dialogue",
  "hero.preg.puzzled": "Puzzled (Unknown Father)",
  "hero.preg.puzzled.tip": "puzzled: Added as true after triggering the \"no memory of it\" conversation (Comfort / Play dumb) for an unknown-father pregnancy on Day 7+",
  "hero.preg.alone": "Raising Alone", // [UI]
  "hero.preg.alone.tip": "alone: Set when PC denies paternity upon pregnancy discovery and she decides to raise the child alone", // [UI]

  // game_items
  "item.vigor": "Recovery potion", // [ORIG]
  "item.sedative": "Numbing potion", // [ORIG]
  "item.aphro": "Aphrodisiac", // [ORIG]
  "item.ovul": "Ovulation inducer", // [ORIG]
  "item.forget": "Amnesia potion", // [ORIG]
  "item.stamina": "Virility tonic", // [ORIG]
  "item.sleep": "Sleeping pill", // [ORIG]
  "item.camera": "Camera", // [ORIG]
  "item.spy_camera": "Hidden camera", // [ORIG]
  "item.master_key": "Master key", // [ORIG]
  "item.letter_paper": "Letter paper", // [ORIG]
  "item.sake": "Sake", // [ORIG]
  "item.ring": "Ring", // [ORIG]
  "item.holed_condom": "Pricked condom", // [ORIG]
  "item.aphro_incense": "Aphrodisiac incense", // [ORIG]
  "item.sleep_incense": "Sleep incense", // [ORIG]
  "item.yokan": "Yokan", // [ORIG]
  "item.tea": "Fine green tea", // [ORIG]
  "item.mushroom": "Rare mushroom", // [ORIG]
  "item.book": "Old book", // [ORIG]
  "item.manju": "Manju", // [ORIG]
  "item.ribbon": "Silk ribbon", // [ORIG]
  "item.black_tea": "Imported black tea", // [ORIG]
  "item.flowers": "Bouquet", // [ORIG]
  "item.fine_sake": "Fine sake", // [ORIG]
  "item.aburaage": "Fried tofu", // [ORIG]
  "item.cloth": "Doll cloth", // [ORIG]
  "item.peach": "Peach", // [ORIG]
  "item.bamboo_shoot": "Bamboo shoot", // [ORIG]
  "item.cucumber": "Cucumber", // [ORIG]
  "item.gear": "Machine parts", // [ORIG]
  "item.fish_small": "Small fish", // [ORIG]
  "item.fish": "Fish", // [ORIG]
  "item.fish_big": "Big fish", // [ORIG]

  // game_upgrades
  "upgrade.peephole": "Peephole", // [ORIG]
  "upgrade.secret_passage": "Secret passage", // [ORIG]
  "upgrade.big_bed": "Big bed", // [ORIG]
  "upgrade.liquor_shelf": "Living room liquor shelf", // [ORIG]
  "upgrade.kitchen": "Kitchen and dining room remodel", // [ORIG]
  "upgrade.futon": "New futon", // [ORIG]
  "upgrade.kotatsu": "Living room kotatsu", // [ORIG]
  "upgrade.tatami": "New tatami and shoji", // [ORIG]
  "upgrade.garden": "Garden and entrance upkeep", // [ORIG]
  "upgrade.roof": "Roof and shutter repairs", // [ORIG]
  "upgrade.lamp": "Kappa lamp", // [ORIG]
  "upgrade.pump": "Well hand pump", // [ORIG]
  "upgrade.bath": "Bath renovation", // [ORIG]
  "upgrade.grand_bath": "Cypress grand bath", // [ORIG]
  "upgrade.gold_statue": "Golden Nitori statue", // [ORIG]
  "upgrade.koi_pond": "Big garden pond with koi", // [ORIG]
  "upgrade.signboard": "Mansion signboard", // [ORIG]

  // game_map
  "map.zone.forest": "Forest of Magic", // [ORIG]
  "map.zone.mountain": "Youkai Mountain", // [ORIG]
  "map.zone.house": "Mansion", // [ORIG]
  "map.zone.scarlet": "Scarlet Devil Mansion", // [ORIG]
  "map.zone.nagaya": "Row House", // [ORIG]
  "map.zone.shrine": "Hakurei Shrine", // [ORIG]
  "map.zone.village": "Human Village", // [ORIG]
  "map.zone.mayohiga": "Mayohiga", // [ORIG]
  "map.room.forest_path": "Forest path", // [ORIG]
  "map.room.forest_mushroom": "Mushroom patch", // [ORIG]
  "map.room.forest_marisa": "Kirisame Magic Shop", // [ORIG]
  "map.room.forest_alice": "Alice's House", // [ORIG]
  "map.room.mayohiga_garden": "Garden", // [ORIG]
  "map.room.mayohiga_engawa": "Veranda", // [ORIG]
  "map.room.mayohiga_yukari": "Yukari's Room", // [ORIG]
  "map.room.mayohiga_ran": "Ran's Room", // [ORIG]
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
  "map.room.scarlet_meiling": "Meiling's Room", // [ORIG]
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
  "map.room.shrine_kasen": "Kasen's Room", // [ORIG]
  "map.room.village_school": "Terakoya School", // [ORIG]
  "map.room.village_market": "Nitori's Shop", // [ORIG]
  "map.room.village_backshop": "Back-alley shop", // [ORIG]
  "map.room.village_street": "Main Street", // [ORIG]
  "map.room.village_agency": "Job Broker", // [ORIG]
  "map.room.village_bamboo": "Bamboo Forest", // [ORIG]
  "map.room.village_inn": "Love Inn", // [ORIG]
  "map.room.village_keine": "Keine's House", // [ORIG]
  "map.room.village_mokou": "Mokou's Hut", // [ORIG]
  "map.note.room_4": "Displayed as Room 5 (right side) on the in-game floor plan, but stored as room_4 in save data (known game room-ID swap bug)",
  "map.note.room_5": "Displayed as Room 4 (left side) on the in-game floor plan, but stored as room_5 in save data (known game room-ID swap bug)",
  "map.permanent_room.empty": "No Permanent Room (Lives outside)",
  "map.permanent_room.room_1": "Mansion: Vacant room 1", // [ORIG]
  "map.permanent_room.room_2": "Mansion: Vacant room 2", // [ORIG]
  "map.permanent_room.room_3": "Mansion: Vacant room 3", // [ORIG]
  "map.permanent_room.room_4": "Mansion: Vacant room 4", // [ORIG]
  "map.permanent_room.room_5": "Mansion: Vacant room 5", // [ORIG]
  "map.permanent_room.room_pc": "Mansion: Your room", // [ORIG]
  "map.permanent_room.nagaya_room_1": "Row House: Room 1", // [ORIG]
  "map.permanent_room.nagaya_room_2": "Row House: Room 2", // [ORIG]
  "map.permanent_room.nagaya_room_3": "Row House: Room 3", // [ORIG]
  "map.permanent_room.nagaya_room_4": "Row House: Room 4", // [ORIG]
  "map.permanent_room.nagaya_room_5": "Row House: Room 5", // [ORIG]
  "map.sight.prefix": "Sight: ", // [HOLD]
  "map.sight.sealed": "Completely Private", // [HOLD]
  "map.sight.private": "Private", // [HOLD]
  "map.sight.private_sound": "Private (Audible)", // [HOLD]
  "map.sight.passers": "Passersby", // [HOLD]
  "map.sight.public": "Public View", // [HOLD]

  // game_events_rules
  "slot.early": "Early morning", // [ORIG]
  "slot.morning": "Morning", // [ORIG]
  "slot.noon": "Daytime", // [ORIG]
  "slot.evening": "Evening", // [ORIG]
  "slot.night": "Night", // [ORIG]
  "slot.late": "Late Night", // [ORIG]
  "rule.difficulty.easy": "Easy", // [TEMP]
  "rule.difficulty.normal": "Normal", // [ORIG]
  "rule.difficulty.hard": "Hard", // [TEMP]
  "event.date": "Date", // [ORIG]
  "event.date_plan": "Date Plan", // [TEMP]
  "event.sex": "Intimacy", // [TEMP]
  "event.paid": "Paid Sex", // [TEMP]
  "event.entered": "Entered Room", // [TEMP]
  "event.lover": "Became Lovers", // [TEMP]
  "event.exhibit": "Exhibitionism", // [TEMP]
  "event.leverage": "Leverage", // [TEMP]
  "event.report": "Report / Confide", // [TEMP]
  "event.trace": "Aftermath Trace", // [TEMP]
  "event.broke_up": "Breakup", // [TEMP]
  "event.sneak": "Sneak / Night Raid", // [TEMP]
  "event.pregnancy": "Pregnancy News", // [TEMP]
  "event.pregnant_look": "Noticed Bump", // [TEMP]
  "event.kissed": "Kiss Witnessed", // [TEMP]
  "event.solo": "Solo Witnessed", // [TEMP]
  "event.seen": "Witnessed", // [TEMP]
  "event.unknown": "Unknown Partner", // [TEMP]
  "event.cheat": "Cheating Scene", // [TEMP]
  "event.weird": "Suspicious Act", // [TEMP]
  "source.seen": "Witnessed", // [TEMP]
  "source.told": "Told Directly", // [TEMP]
  "source.heard": "Heard Rumor", // [TEMP]
  "source.public": "Public Knowledge", // [TEMP]
  "source.suspect": "Suspected from Traces", // [TEMP]
  "event.force": "Forced Act", // [HOLD]
  "event.daily.sale": "Shop Sale", // [HOLD]
  "event.daily.sale.desc": "Discount day at Nitori's Shop.", // [HOLD]
  "event.daily.banquet": "Banquet", // [HOLD]
  "event.daily.banquet.desc": "A group banquet held in the evening.", // [HOLD]
  "event.daily.heat": "Restless Heat Day", // [HOLD]
  "event.daily.heat.desc": "Everyone's body feels strangely flushed since morning, leaving everyone restless today.", // [HOLD]

  // ui_common
  "common.unknown": "Unknown",
  "common.unclear": "Unclear",
  "common.none": "None",
  "common.revert_to": "Revert to initial: {val}",
  "common.revert_group": "Revert this group to initial state",
  "common.param_prefix": "JSON key: {param}",
  "btn.assets": "🎒 Items & Mansion",
  "btn.map": "🗺️ Map",
  "btn.dates": "📅 Dates ({n})",
  "btn.intel": "🕵️ Intel ({n})",
  "btn.advanced": "🧪 Advanced", // [UI]
  "btn.hero_design": "🎛️ Personality",
  "btn.man_design": "🎛️ Personality", // [HOLD]
  "badge.preg": "🤰 Pregnant {days}d ({father})",
  "badge.danger_today": "🔥 Danger Day",
  "badge.danger_rem": "{days}d left",
  "common.none_unknown": "None / Unknown",
  "common.pc_default": "Protagonist",
  "common.raw_val": "{val} [Raw]",
  "common.close": "✕ Close",
  "common.modal_title_default": "Window",
  "common.yes": "Yes",
  "common.no": "No",
  "btn.titles": "🏅 Titles & Skills ({spent}/{total})", // [UI]
  "btn.titles_tip": "Spent {spent} / Total {total} pts (Remaining: {rem})", // [UI]

  // ui_shell
  "app.page_title": "Shameless Gensokyo Life — Save Editor", // [UI]
  "app.brand_title": "Shameless Gensokyo Life (Trial) — Save Editor", // [UI]
  "app.brand_sub": "Unofficial · Trial ver 0.5 / 0.51", // [UI]
  "app.brand_sub_tip": "Hover over field labels to inspect raw JSON key names",
  "app.load_save": "📂 Load Save (save_*.json)",
  "app.export_save": "💾 Export Save",
  "app.export_filename_tip": "You can edit the export filename directly",
  "app.revert_all": "↺ Revert All",
  "app.meta_empty": "No file loaded (click to load or drag & drop JSON onto this window)",
  "nav.overview": "📊 Status & Relations",
  "nav.dynamic": "👤 Character Editor",
  "nav.compare": "🎛️ Character & Recruits",
  "nav.audit": "📜 History, Intel & Logs",
  "nav.world": "🗺️ Map & System Rules",
  "nav.collection": "🔮 Orbs & Photos",
  "sub.rel_matrix": "💞 Relation Matrix",
  "sub.status_board": "📋 Live Status Board",
  "sub.same_sex_overview": "👭 Same-Sex & Hostility",
  "sub.rel_graph": "🕸️ Relation Graph",
  "sub.stats_charts": "🏆 Rivalry & Trends",
  "sub.men_matrix": "🧑 Residents Personality Table", // [HOLD]
  "sub.hero_matrix": "🎀 Heroines Personality Table",
  "sub.recruits": "🏢 Job Broker", // [UI]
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
  "msg.json_parse_err": "Failed to parse JSON. Please check the file format:\n{err}",
  "msg.confirm_revert_all": "Discard all changes and revert everything to the initial loaded state?",
  "msg.confirm_lang_reload": "Switching language requires reloading the page.\nUnsaved edits will be lost. Continue?",
  "nav.help": "📖 Guide",
  "sub.save_diff": "🔍 Save Diff",
  "ver.high_warn_html": "⚠️ <strong>Newer Save Version</strong>: Loaded save is <code>Save v{ver}</code>, newer than the verified build (Trial ver 0.5 / 0.51 / Save v{maxVer}). Editing still works, but please back up your original save first.", // [UI]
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
  "ver.legacy_warn_html": "⚠️ <strong>Legacy Save Detected</strong>: Loaded <code>Save v{ver}</code> (below supported <code>Save v{minVer}</code> / Trial ver 0.5 / 0.51). Legacy Alpha support has been retired from the main branch—use <a href=\"{url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.8.1 Release</a> for Alpha ver 0.14 or <a href=\"{v013Url}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline; font-weight:bold;\">v4.5.1 Release</a> for ver 0.13.", // [UI]
  "msg.invalid_save_json": "\"{name}\" is not a valid main game save (missing pc or heroines structure). Your current edits have been preserved.",
  "nav.settings_tip": "Settings & browser storage manager",
  "app.btn_changes": "📋 Changes ({n})",
  "app.changes_btn_tip": "Review all changes in this session, revert individual fields, or jump to their editors",
  "app.btn_snapshots": "📸 Snapshots",
  "app.btn_snapshots_auto": "📸 Snapshots ({n}⚡)",
  "app.snapshots_btn_tip": "Manage value snapshots and auto-apply on save load",
  "app.snap_banner.applied": "⚡ Auto-applied {snaps} snapshot(s) ({applied} updated{skippedNote}): {names}",
  "app.snap_banner.skipped_note": ", {n} skipped",
  "app.snap_banner.btn_undo": "↺ Undo Auto-Apply",
  "app.snap_banner.btn_manage": "📸 Manage Snapshots",

  // ui_tab0_overview
  "ov.rel.title": "💞 Relation Heatmap Overview (click character name to edit)",
  "ov.rel.base_f2m": "🎀 Heroine Rel Colors",
  "ov.rel.base_m2f": "🧑 Man Aff Colors",
  "ov.rel.layer_both": "⇄ Both Numbers",
  "ov.rel.layer_dev": "💗 Dev",
  "ov.rel.layer_full_flags": "🏷️ Full Flags",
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
  "ov.status.hero_title": "🎀 Heroines Live Status Board ({n})",
  "ov.status.man_title": "🧑 Active Male Residents Status Board",
  "ov.status.th_char": "Character",
  "ov.status.th_cycle": "Cycle / Preg",
  "ov.status.th_room": "Location",
  "ov.status.th_lone": "Loneliness", // [ORIG]
  "ov.status.th_lust": "Lust", // [ORIG]
  "ov.status.th_mood": "Mood", // [ORIG]
  "ov.status.th_drunk": "Drunk / Drugs", // [UI]
  "ov.status.th_finance": "Finances",
  "ov.status.th_flags": "Live Flags",
  "ov.status.th_alerts": "Alerts & Events",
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
  "ov.rel.layer_tgt_only": "🎯 Target",
  "ov.status.th_taste_target": "Target / Taste", // [UI]
  "ov.rel.tip_low_mood": "Low mood alert: {val} (<{th} drops affection)",
  "ov.status.alert_leaving": "Leaving Soon",
  "ov.status.alert_leaving_days": "Leaves in {d}d",
  "ov.status.alert_won": "Won {n}",
  "ov.status.alert_tossed": "Dropped {n}",
  "ov.status.alert_preg_reveal": "💬 Tell {who} (Pregnant)",
  "ov.status.alert_preg_unknown_talk": "💬 Unclear Preg. Talk",
  "ov.status.taste_match_tip": "Heroines matching this resident's tastes (★ = both trait & situation match; hover for details)", // [UI]
  "ov.status.alert_intel_new_tip": "{recent} new intel in the last day ({total} total; click to view)", // [UI]
  "ov.rel.layer_taste": "💘 Taste", // [UI]
  "ov.rel.tag_taste_both": "★Both", // [UI]
  "ov.rel.tag_taste_trait": "Trait", // [UI]
  "ov.rel.tag_taste_scene": "Scene", // [UI]
  "ov.status.night_stroll": "Night Stroll", // [HOLD]
  "ov.status.night_stroll_tip": "Estimated: exhibitionist outing today (exhibit_day), nude, during night/late slot", // [UI]
  "ov.m2pc.distant": "Distant", // [HOLD]
  "ov.m2pc.normal": "Neutral", // [HOLD]
  "ov.m2pc.friendly": "Friendly", // [HOLD]
  "ov.m2pc.trust": "Trusted", // [HOLD]
  "ov.status.ovul_short": "💊 Ovul", // [UI]
  "ov.status.alert_drug_tip": "Active drug effect: {drug}", // [UI]
  "ov.status.loc_sex": "💕 Sex({who})", // [UI]
  "ov.status.loc_sex_tip": "Currently intimate with {who}", // [UI]
  "ov.status.loc_date": "☕ Date({who})", // [UI]
  "ov.status.loc_date_tip": "On a date with {who} this slot", // [UI]
  "ov.status.loc_alone": "👥 Alone({who})", // [UI]
  "ov.status.loc_alone_tip": "Alone in room with {who}", // [UI]
  "ov.status.loc_crowd_note": "Crowded room ({n} people present)", // [UI]
  "ov.status.loc_locked_note": "Room is locked", // [UI]
  "ov.status.loc_alone_priv": "🚪 Alone({who})", // [UI]
  "ov.status.loc_alone_priv_tip": "Alone together in a private room with {who}", // [UI]
  "ov.status.th_intel_tip": "New intel count in the last day (click to view; — if none)", // [UI]
  "ov.status.preg_danger_today_tip": "🔥 Danger Day (still active before pregnancy is noticed)", // [UI]
  "ov.status.preg_danger_rem_tip": "{days}d until Danger Day (active before pregnancy is noticed)", // [UI]
  "ov.event.btn_today": "{icon} Today: {name}",
  "ov.event.btn_tomorrow": "{icon} Tomorrow: {name}",
  "ov.event.btn_next_day": "{icon} Day {day}: {name}",
  "ov.event.btn_none": "📅 Event: None",
  "ov.event.btn_tip_open": "Click to view special date event schedule",
  "ov.event.tip_also_next": "Also scheduled: Day {day} {name}",

  // ui_tab0_graph
  "ov.graph.title": "🕸️ Relationship Graph (Click node to focus · Edit via card)",
  "ov.graph.layout_rows": "⇕ Two Rows",
  "ov.graph.layout_circle": "⭕ Circle",
  "ov.graph.layout_hero_poly": "🎀 Heroine Poly",
  "ov.graph.layout_man_poly": "🧑 Men Poly",
  "ov.graph.layer_romance": "💕 Romance",
  "ov.graph.layer_social": "🤝 Social",
  "ov.graph.layer_past": "🕰️ Past",
  "ov.graph.layer_lean": "🔥 Body Lean",
  "ov.graph.include_pc": "👤 Include PC",
  "ov.graph.btn_clear_focus": "✕ Clear Focus",
  "ov.graph.interact_hint": "Hover edge for details · Click node to focus (edit via card)",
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
  "ov.graph.leg_friend": "Friend", // [UI]
  "ov.graph.leg_ex": "Ex-Lover (Long Dash)",
  "ov.graph.leg_lean": "Body Lean (Pink Wave➔)",
  "ov.graph.focus_title": "🎯 [{name}] Visible Connections ({n})",
  "ov.graph.btn_edit_char": "👤 Edit Character ↗",
  "ov.graph.focus_empty": "No connections for this character under the currently active layers.",
  "ov.graph.focus_switch_tip": "Click to switch focus to this partner",
  "ov.graph.mode_badge_hero": "🎀 Dedicated View: Heroine Intimacy (does not alter main layer toggles)",
  "ov.graph.mode_badge_man": "🧑 Dedicated View: Resident Hostility Details (low faded; independent of main toggles)", // [UI]
  "ov.graph.leg_hos_mid": "Hostility Mid (50–79)",
  "ov.graph.leg_hos_high": "Hostility High (≥80)",
  "ov.graph.leg_m2pc": "Affection to PC",
  "ov.graph.leg_hos_low": "Low Hostility (1–49, faded)", // [UI]
  "ov.graph.layer_dev": "💗 Dev", // [UI]
  "ov.graph.leg_dev_20": "Dev 20–59", // [UI]
  "ov.graph.leg_dev_60": "Dev 60–99", // [UI]
  "ov.graph.leg_dev_100": "Dev 100", // [UI]
  "ov.graph.leg_m2pc_wary": "Wary of PC (-1 to -39)", // [UI]
  "ov.graph.leg_m2pc_hate": "Dislikes PC (≤-40)", // [UI]

  // ui_tab0_charts
  "ov.chart.kpi_children_sub": "{n} children born",
  "ov.chart.no_record": "No records yet",
  "ov.chart.preg_title": "🤰 Bloodline & Pregnancy Overview (Early Candidates & Risk)", // [UI]
  "ov.chart.preg_days_prog": "Pregnant {d} / 14d",
  "ov.chart.preg_mismatch": "⚠️ Mismatched / Hidden Father",
  "ov.chart.preg_children_n": "Children {n}",
  "ov.chart.preg_bloodline": "👶 Children by Father",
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
  "ov.chart.arena_power_pc": "Ch{c} Sk{s} St{st}",
  "ov.chart.arena_power_man": "Ch{c} Sk{s} Vi{v} St{st}",
  "ov.chart.arena_counts_fmt": "{sex} / {cr} / {org} / {d}",
  "ov.chart.arena_ntr_fmt": "{ch} / {fn}",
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
  "ov.chart.trend_leg_hint": "Click to toggle · Click 🎯 to solo",
  "ov.chart.trend_show_all": "↺ Show All",
  "ov.chart.trend_all_hidden": "All lines hidden. Click legend items above to restore.",
  "ov.chart.trend_gran_need_more": "Only 1 point remains at this granularity. Switch to \"All Points\" / \"Per Slot\" or load saves from additional days.",
  "ov.chart.swim_only_active": "Active heroines only", // [UI]
  "ov.chart.view_rivalry": "⚔️ Rivalry & Pace", // [UI]
  "ov.chart.view_body": "🤰 Bloodline, Risk & Dark", // [UI]
  "ov.chart.view_timeline": "📈 Timeline & Trends", // [UI]
  "ov.chart.rec_mode_lbl": "Record View:", // [UI]
  "ov.chart.rec_mode_vol": "Perceived", // [UI]
  "ov.chart.rec_mode_vol_tip": "Shows only what heroines consciously and willingly remember (hides unaware/forced acts)", // [UI]
  "ov.chart.rec_mode_all": "All Actual", // [UI]
  "ov.chart.rec_mode_all_tip": "Includes all actual records (sleeping, drunk unaware, and forced)", // [UI]
  "ov.chart.rec_badge_vol": "Perceived", // [UI]
  "ov.chart.rec_badge_all": "All Actual (incl. Unaware/Forced)", // [UI]
  "ov.chart.first_mismatch_badge": "Memory Mismatch", // [UI]
  "ov.chart.first_tip_aware": "Perceived", // [UI]
  "ov.chart.first_tip_all": "Actual", // [UI]
  "ov.chart.mom_surging": "🔥 Frequent", // [UI]
  "ov.chart.mom_warming": "⚡ Active", // [UI]
  "ov.chart.mom_cooling": "❄️ Inactive 4d+", // [UI]
  "ov.chart.pair_avg_fmt": "{n}x · {avg}/x", // [UI]
  "ov.chart.tt_vol_line": "Perceived: {s}x · {o} org (avg {avg}) · Best {sat}", // [UI]
  "ov.chart.tt_all_line": "All Actual: {s}x · {o} org (avg {avg}) · Best {sat}", // [UI]
  "ov.chart.tt_mom_line": "Span: D{fd}-D{ld} (Latest: D{ld})", // [UI]
  "ov.chart.tt_noncon_line": "Unaware/Forced: Sleep {s} · Drunk {d} · Forced {f}", // [UI]
  "ov.chart.tt_first_gap": "Actual first intimacy was Day {ad} (unaware); perceived first is Day {wd}", // [UI]
  "ov.chart.eff_title": "⚡ Pairwise Efficiency & Distribution", // [UI]
  "ov.chart.eff_sub_table": "⚡ Efficiency", // [UI]
  "ov.chart.eff_sub_bars": "📊 Stacked Totals", // [UI]
  "ov.chart.eff_filter_all": "All ({n})", // [UI]
  "ov.chart.eff_sort_hero": "By Heroine", // [UI]
  "ov.chart.eff_sort_avg": "Avg Orgasms", // [UI]
  "ov.chart.eff_sort_sex": "Count", // [UI]
  "ov.chart.eff_sort_sat": "Best Sat", // [UI]
  "ov.chart.eff_sort_wanted": "Wanted %", // [UI]
  "ov.chart.eff_sort_cheat": "Cheat %", // [UI]
  "ov.chart.eff_th_sex": "Count", // [UI]
  "ov.chart.eff_th_avg_org": "Avg Org/x", // [UI]
  "ov.chart.eff_th_best": "Best Sat", // [UI]
  "ov.chart.eff_th_wanted_cheat": "Wanted / Cheat", // [UI]
  "ov.chart.eff_th_insight": "Momentum & Gap", // [UI]
  "ov.chart.eff_org_total": "{o} total", // [UI]
  "ov.chart.eff_cw_short": "Wanted", // [UI]
  "ov.chart.eff_ch_short": "Cheat", // [UI]
  "ov.chart.tag_low_vol_high_eff": "⚡ High Avg/x", // [UI]
  "ov.chart.tag_high_vol_low_eff": "📉 High Vol / Low Avg", // [UI]
  "ov.chart.arena_sort_avg": "Avg Orgasms", // [UI]
  "ov.chart.arena_th_eff": "Per-Session Power", // [UI]
  "ov.chart.arena_org_unit": "org/x", // [UI]
  "ov.chart.arena_best_partner": "Best with:", // [UI]
  "ov.chart.arena_noncon_fmt": "Noncon: Unaware {u} / Forced {f}", // [UI]
  "ov.chart.arch_quality": "🔥 Quality Powerhouse", // [UI]
  "ov.chart.arch_volume": "🌊 High-Volume Player", // [UI]
  "ov.chart.arch_devoted": "💎 Focused Devotee", // [UI]
  "ov.chart.arch_stealth": "🕶️ Stealth / Noncon", // [UI]
  "ov.chart.arch_balanced": "⚖️ Balanced", // [UI]
  "ov.chart.badge_mem_diff": "Differs", // [UI]
  "ov.chart.badge_first_unaware": "Unaware 1st", // [UI]
  "ov.chart.tt_first_gap_none": "Actual first intimacy was Day {ad} (unaware); she has no aware memory with this partner", // [UI]
  "ov.chart.tip_first_sex_mark": "This partner is her first-time partner (Day {d})", // [UI]
  "ov.chart.nc_sleep": "Sleep {n}", // [UI]
  "ov.chart.nc_drunk": "Drunk {n}", // [UI]
  "ov.chart.nc_unaware": "Unaware {n}", // [UI]
  "ov.chart.nc_forced": "Forced {n}", // [UI]
  "ov.chart.tip_noncon_badge": "Unaware / Forced", // [UI]
  "ov.chart.tip_noncon_note": "Sleeping/drunk are unaware acts and forced is non-consensual; excluded from efficiency stats in Consensual mode.", // [UI]
  "ov.chart.tip_mom_surging": "Latest {n} logged sessions cluster in the last 3 days ({list}; span D{fd}-D{ld}).", // [UI]
  "ov.chart.tip_mom_warming": "Intimate within the last 3 days (latest: {list}; span D{fd}-D{ld}).", // [UI]
  "ov.chart.tip_mom_cooling": "Had prior notable intimacy, but it has been {days} days since their last session (Day {ld}).", // [UI]
  "ov.chart.tip_low_vol_high_eff": "Fewer sessions than her most frequent partner, but significantly higher average orgasms per session.", // [UI]
  "ov.chart.tip_high_vol_low_eff": "Most frequent partner for this heroine, yet trails notably in average orgasms per session.", // [UI]
  "ov.chart.arch_quality_tip": "Leads the field in average orgasms per session (≥2.5) or peak satisfaction.", // [UI]
  "ov.chart.arch_volume_tip": "Intimate with 3+ heroines and high total session count.", // [UI]
  "ov.chart.arch_devoted_tip": "Concentrated on 1-2 heroines with lover or body-lean status.", // [UI]
  "ov.chart.arch_stealth_tip": "40%+ of total sessions are unaware (sleeping/drunk) or forced.", // [UI]
  "ov.chart.arch_balanced_tip": "Balanced across volume, partners, and per-session efficiency.", // [UI]
  "ov.chart.rec_item_fmt": "D{d} ({o}o·{sat})", // [UI]
  "ov.chart.tt_recent_line": "Last {n} logged: {list}", // [UI]
  "ov.chart.preg_active_count": "{n} Pregnant", // [UI]
  "ov.chart.preg_alert_count": "⚠️ Mismatch Alert {n}", // [UI]
  "ov.chart.preg_none_active": "No heroines are currently pregnant.", // [UI]
  "ov.chart.preg_cday_fmt": "Conceived D{d}", // [UI]
  "ov.chart.preg_st_known_ok": "✅ Match", // [UI]
  "ov.chart.preg_st_known_ok_tip": "She knows she is pregnant and believes the actual biological father.", // [UI]
  "ov.chart.preg_st_known_mis_tip": "She knows she is pregnant, but believes a different father (or unknown).", // [UI]
  "ov.chart.preg_st_likely_ok": "🔮 Likely Match", // [UI]
  "ov.chart.preg_st_likely_ok_tip": "Not yet noticed (<7d). Based on aware danger-day raw logs (inside/pull-out) on conception day, she will likely identify the actual father.", // [UI]
  "ov.chart.preg_st_likely_mis": "⚠️ Alert: Likely Misattribution", // [UI]
  "ov.chart.preg_st_likely_mis_tip": "Not yet noticed. Her aware raw candidates (inside/pull-out) in the conception window do not include the biological father—high risk of misattribution.", // [UI]
  "ov.chart.preg_st_likely_amb": "🔮 Multiple Candidates", // [UI]
  "ov.chart.preg_st_likely_amb_tip": "Not yet noticed. Multiple aware raw partners (inside/pull-out) exist in the conception window (multiple candidates typically resolve as Unknown).", // [UI]
  "ov.chart.preg_st_likely_unk": "❓ Likely Unknown", // [UI]
  "ov.chart.preg_st_likely_unk_tip": "Not yet noticed. No aware raw logs (inside/pull-out) found in window (unaware conception or condom-only); father will likely be Unknown.", // [UI]
  "ov.chart.preg_pred_lbl": "Predicted Believed", // [UI]
  "ov.chart.preg_pred_sec_lbl": "Prior Danger-Day Alt", // [UI]
  "ov.chart.preg_pred_none": "Unknown (no aware log)", // [UI]
  "ov.chart.preg_ev_primary": "Conception-day aware raw (inside/pull-out)", // [UI]
  "ov.chart.preg_ev_secondary": "Within ±1–3d aware raw (secondary)", // [UI]
  "ov.chart.preg_ev_unaware": "Unaware creampies in window", // [UI]
  "ov.chart.preg_unaw_note": "{n} unaware creampie(s) in window: {list}", // [UI]
  "ov.chart.preg_log_unaware": "unaware", // [UI]
  "ov.chart.preg_at_risk_lbl": "⚡ Not Pregnant — Danger-Day Creampies (Last 7d):", // [UI]
  "ov.chart.preg_calm_summary": "{n} other heroine(s) not pregnant with no danger-day creampies in last 7d", // [UI]
  "ov.chart.danger_scope_7d": "Last 7d / Window", // [UI]
  "ov.chart.danger_scope_all": "All-Time", // [UI]
  "ov.chart.danger_unaw_badge": "Unaware {u}", // [UI]
  "ov.chart.blood_no_children": "No children born yet.", // [UI]
  "ov.chart.blood_raised_by": "Raised: {who}", // [UI]
  "ov.chart.parts_matrix_title": "💗 Body Part Development Matrix (★ Sensitive · Click headers to sort)", // [UI]
  "ov.chart.parts_sort_hint": "Click Mouth / Breasts / Pussy / Total / Sensitive headers to sort", // [UI]
  "ov.chart.parts_sort_reset": "Reset Sort", // [UI]
  "ov.chart.parts_th_total": "Total Lv", // [UI]
  "ov.chart.parts_th_sens": "Sensitive", // [UI]
  "ov.chart.parts_th_acts": "Lifetime Acts Breakdown", // [UI]
  "ov.chart.parts_sens_star_tip": "Has the sensitivity talent for this body part (higher pleasure gain).", // [UI]
  "ov.chart.parts_trait_sens": "Sensitive", // [UI]
  "ov.chart.parts_trait_dull": "Dull", // [UI]
  "ov.chart.act_missionary": "Missionary", // [UI]
  "ov.chart.act_cowgirl": "Cowgirl", // [UI]
  "ov.chart.act_doggy": "Doggy", // [UI]
  "ov.chart.act_breast": "Breast Play", // [HOLD]
  "ov.chart.act_finger": "Fingering", // [HOLD]
  "ov.chart.act_cunni": "Cunnilingus", // [HOLD]
  "ov.chart.act_blowjob": "Oral", // [UI]
  "ov.chart.act_paizuri": "Paizuri", // [HOLD]
  "ov.chart.act_handjob": "Handjob", // [UI]
  "ov.chart.act_kiss": "Kiss", // [UI]
  "ov.chart.eff_sub_rhythm": "💓 Pace & Limits", // [UI]
  "ov.chart.rhy_sort_tog": "Avg Sync", // [UI]
  "ov.chart.rhy_sort_faint": "Avg Faints", // [UI]
  "ov.chart.rhy_sort_cr": "Avg Creampie", // [UI]
  "ov.chart.rhy_sort_fast": "Fast Climax", // [UI]
  "ov.chart.rhy_th_together": "Synced Orgasms", // [UI]
  "ov.chart.rhy_th_faints": "Faints", // [UI]
  "ov.chart.rhy_th_creampie": "Creampie / Wanted", // [UI]
  "ov.chart.rhy_th_climax": "Fast / Slow Climax", // [UI]
  "ov.chart.rhy_avg_fmt": "avg {v}/x", // [UI]
  "ov.chart.rhy_avg_short": "avg {v}", // [UI]
  "ov.chart.rhy_cr_short": "Creampie", // [UI]
  "ov.chart.rhy_pace_fast": "Fast {pct}%", // [UI]
  "ov.chart.rhy_pace_slow": "Slow {pct}%", // [UI]
  "ov.chart.tip_cw_note": "Times she requested a creampie before climax (the partner may still pull out or keep a condom on).", // [UI]
  "ov.chart.tip_climax_pace": "Fast/slow refers to the piston pace triggering her climax (faster pushes the guy toward climax sooner). Kissing/caressing can also trigger climaxes, so fast+slow may be less than total orgasms.", // [UI]
  "ov.chart.arena_acts_badge": "Lifetime Acts", // [UI]
  "ov.chart.danger_title": "🩸 Danger-Day Contraception & Risk Summary", // [UI]
  "ov.chart.danger_v_actors": "By Male Partner", // [UI]
  "ov.chart.danger_th_total": "Danger Total", // [UI]
  "ov.chart.danger_th_inside": "Raw Creampie (Breakdown)", // [UI]
  "ov.chart.danger_th_outside": "Pull-Out", // [UI]
  "ov.chart.danger_th_condom": "Condom", // [UI]
  "ov.chart.danger_th_profile": "Risk Profile", // [UI]
  "ov.chart.danger_nonlover_short": "Non-Lover", // [UI]
  "ov.chart.danger_already_preg": "Pregnant by Him", // [UI]
  "ov.chart.danger_pair_th_cond": "Conditions", // [UI]
  "ov.chart.danger_pair_th_ways": "Danger-Day Acts", // [UI]
  "ov.chart.danger_pair_th_tier": "Risk Tier", // [UI]
  "ov.chart.danger_w_in": "Raw In {n}", // [UI]
  "ov.chart.danger_w_out": "Pull-Out {n}", // [UI]
  "ov.chart.danger_w_con": "Condom {n}", // [UI]
  "ov.chart.danger_tier_high": "🔴 High Risk", // [UI]
  "ov.chart.danger_tier_mid": "🟠 Med Risk", // [UI]
  "ov.chart.danger_tier_low": "🟢 Low Risk", // [UI]
  "ov.chart.danger_tier_off": "⚪ Fertility Off", // [UI]
  "ov.chart.danger_tag_unaware_risk": "Unaware Creampie", // [UI]
  "ov.chart.danger_tag_unaware_risk_tip": "Performed raw creampies on a danger day while she was unaware—major cause of misattribution/unknown father.", // [UI]
  "ov.chart.danger_tag_nonlover_risk": "Non-Lover Raw Risk", // [UI]
  "ov.chart.danger_tag_nonlover_risk_tip": "Raw creampies on danger days with non-lover heroines.", // [UI]
  "ov.chart.danger_tag_raw_inside": "Raw Creampie Pref", // [UI]
  "ov.chart.danger_tag_raw_inside_tip": "70%+ of danger-day acts are unprotected creampies.", // [UI]
  "ov.chart.danger_tag_condom_pref": "Condom Preferred", // [UI]
  "ov.chart.danger_tag_condom_pref_tip": "No danger-day raw creampies; prefers using condoms.", // [UI]
  "ov.chart.danger_tag_pullout_pref": "Pull-Out Preferred", // [UI]
  "ov.chart.danger_tag_pullout_pref_tip": "Skips condoms on danger days but pulls out to avoid conception.", // [UI]
  "ov.chart.danger_tag_cautious": "Partially Cautious", // [UI]
  "ov.chart.danger_tag_cautious_tip": "Uses pull-out or condoms over half the time, with occasional raw creampies.", // [UI]
  "ov.chart.danger_tag_mixed": "Mixed Habits", // [UI]
  "ov.chart.danger_tag_mixed_tip": "Mix of raw creampies and pull-out/condoms on danger days.", // [UI]
  "ov.chart.dark_title": "🕵️ Dark-Side & Memory-Gap Breakdown (By Partner)", // [UI]
  "ov.chart.dark_empty": "No unaware acts, forced acts, cheating, paid intimacy, or memory gaps recorded.", // [UI]
  "ov.chart.dark_sum_unaware": "Unaware {n}", // [UI]
  "ov.chart.dark_sum_forced": "Forced {n}", // [UI]
  "ov.chart.dark_sum_cheat": "Cheat {n}", // [UI]
  "ov.chart.dark_sum_paid": "Paid {n}", // [UI]
  "ov.chart.dark_th_unaware": "Unaware & Memory Gaps", // [UI]
  "ov.chart.dark_th_forced": "Forced & Coerced", // [UI]
  "ov.chart.dark_th_cheat": "Cheating Breakdown", // [UI]
  "ov.chart.dark_th_paid": "Paid & Deception", // [UI]
  "ov.chart.dark_single_actor": "Single Partner", // [UI]
  "ov.chart.dark_multi_actor": "{n} Partners", // [UI]
  "ov.chart.dark_cheat_single": "{t}x · 1 Partner", // [UI]
  "ov.chart.dark_cheat_multi": "{t}x · {n} Partners", // [UI]
  "ov.chart.dark_gap_prefix": "Unaware gap", // [UI]
  "ov.chart.dark_gap_sex": "{n}x", // [UI]
  "ov.chart.dark_gap_cr": "{n} creampie", // [UI]
  "ov.chart.dark_gap_org": "{n} org", // [UI]
  "ov.chart.dark_gap_tog": "{n} sync", // [UI]
  "ov.chart.dark_paid_fmt": "Paid {n}", // [UI]
  "ov.chart.dark_holed_fmt": "Holed Condom {n}", // [UI]
  "ov.chart.dark_outside_prom": "Pull-Out Promise", // [UI]
  "ov.chart.dark_outside_prom_n": "Pull-Out Promised {n}", // [UI]
  "ov.chart.dark_outside_prom_tip": "Recorded count of pull-out agreements (pairs.*.n.outside_promised).", // [UI]
  "ov.chart.causal_title": "⚡ Cross-Save Changes & Related Logs", // [UI]
  "ov.chart.causal_hint": "💡 Automatically highlights relation shifts, major stat jumps, and milestones between consecutive saves, cross-referenced with drugs/incense and intimacy deltas.", // [UI]
  "ov.chart.causal_f_all": "All Changes", // [UI]
  "ov.chart.causal_f_major": "Major & Relations", // [UI]
  "ov.chart.causal_f_drugs": "With Drugs", // [UI]
  "ov.chart.causal_ord_asc": "↑ Oldest First", // [UI]
  "ov.chart.causal_ord_desc": "↓ Newest First", // [UI]
  "ov.chart.causal_empty": "No significant changes detected between consecutive saves under current filters.", // [UI]
  "ov.chart.causal_drug_badge": "💊 {n} Drug(s)", // [UI]
  "ov.chart.causal_ev_count": "{n} change(s)", // [UI]
  "ov.chart.causal_likely": "Related logs", // [UI]
  "ov.chart.causal_ev_preg_start": "conceived (actual father: {who})", // [UI]
  "ov.chart.causal_ev_preg_known": "noticed pregnancy (actual: {by}, believes: {bel})", // [UI]
  "ov.chart.causal_ev_body_lean": "body leaned toward {who}", // [UI]
  "ov.chart.causal_ev_lodge": "moved in to lodge with {who}", // [UI]
  "ov.chart.causal_ev_own_room": "room changed to \"{room}\"", // [UI]
  "ov.chart.causal_ev_talent": "acquired talent(s):", // [UI]
  "ov.chart.causal_ev_sex_burst": "intimacy surged +{n}x", // [UI]
  "ov.chart.causal_ev_hos": "Avg Hostility", // [UI]
  "ov.chart.causal_c_unaware": "Unaware +{n}", // [UI]
  "ov.chart.causal_c_forced": "Forced +{n}", // [UI]
  "ov.chart.causal_c_cheat": "Cheat +{n}", // [UI]
  "ov.chart.causal_c_sex": "Intimacy +{n}", // [UI]
  "ov.chart.causal_c_cr": "Creampie +{n}", // [UI]
  "ov.chart.causal_c_date": "Date +{n}", // [UI]
  "ov.chart.tt_exp_line": "Experience: {s}x · {o} org (avg {avg}) · Best {sat}",
  "ov.chart.tt_mem_fallback": "Memorable session: {item}",
  "ov.chart.tab_body_alert_tip": "{p} currently pregnant · {a} misattribution alert(s) (click to inspect)",
  "ov.chart.preg_ovul_tag": "💊 Ovulation Drug",
  "ov.chart.preg_ovul_tip": "Conceived under ovulation drug or aware normal-day creampie; she will still trace aware creampie partners when noticing at Day 7.",
  "ov.chart.preg_drugged_lbl": "💊 Not Pregnant — Active Drug Effects:",
  "ov.chart.danger_pm_logged": "🩸 Logged Danger Days",
  "ov.chart.danger_pm_potential": "🔮 Live Risk Forecast",
  "ov.chart.danger_potential_hint": "💡 Live qualitative overview for non-pregnant heroines combining fertility, active drugs (ovulation/aphrodisiac), development level, and resident playstyle (hover risk tier for factor breakdown).",
  "ov.chart.danger_potential_empty": "No non-pregnant pairs currently meet the potential risk threshold.",
  "ov.chart.danger_pair_th_state": "Live State & Logs",
  "ov.chart.danger_no_log_prewarn": "No Danger Log (Forecast)",
  "ov.chart.danger_tier_extreme": "🔥 Extreme Risk",
  "ov.chart.danger_tip_pos": "Risk Elevators",
  "ov.chart.danger_tip_neg": "Mitigating Buffers",
  "ov.chart.danger_tip_basis": "※ Qualitative summary based on current save stats, active drugs, traits, and logs.",
  "ov.chart.rf_fert_certain": "Guaranteed Fertility",
  "ov.chart.rf_fert_high": "High Fertility",
  "ov.chart.rf_potent": "Potent",
  "ov.chart.rf_ovul": "💊 Ovulation Drug",
  "ov.chart.rf_aphro": "💖 Aphrodisiac",
  "ov.chart.rf_sleep_drug": "💤 Sleeping Pill",
  "ov.chart.rf_dev_full": "High Dev (Open)",
  "ov.chart.rf_dev_mid": "Mid-High Dev",
  "ov.chart.rf_aff_high": "High Affection (≥60)",
  "ov.chart.rf_lust_high": "High Lust (≥70)",
  "ov.chart.rf_drunk": "Heavily Drunk",
  "ov.chart.rf_creampie_lover": "Creampie Lover",
  "ov.chart.rf_danger_heat": "Risky-Day Heat",
  "ov.chart.rf_chastity_easy": "Open Chastity",
  "ov.chart.rf_chastity_guard": "Chastity Guard (Lover Only)",
  "ov.chart.rf_rough": "Intense Style (Pushy)",
  "ov.chart.rf_gentle": "Gentle Buffer (Cautious)",
  "ov.chart.rf_body_approach": "Physical-First Approach",
  "ov.chart.rf_night_raid": "Night Raid",
  "ov.chart.rf_ply_drink": "Ply with Drink",
  "ov.chart.rf_holed": "Recent Holed Condom",
  "ov.chart.rf_nonlover": "Non-Lover Risk",
  "ov.chart.rf_raw_in": "{n} Danger-Day Raw Creampie(s)",
  "ov.chart.rf_unaware_in": "{u} Unaware Creampie(s)",
  "ov.chart.rf_outside_only": "Pull-Out Only So Far",
  "ov.chart.rf_condom_only": "Condom Only So Far",
  "ov.chart.danger_scope_live": "⏱️ Live Save State",
  "ov.chart.danger_wl_toggle": "Intimacy-Enabled Only (Whitelist)",
  "ov.chart.danger_wl_tip": "Trial whitelist limits forecasts to heroines with intimacy unlocked ({names}) to prevent false alerts for locked Trial heroines. Any heroine with actual intimacy logs in the save is auto-included. Uncheck to view all.",
  "ov.chart.danger_wl_excluded": "🔒 {n} locked Trial heroine(s) hidden by whitelist: {names} (uncheck top-right to view all)",
  "ov.chart.danger_wl_non_badge": "🔒 Non-Whitelist",
  "ov.chart.danger_wl_non_tip": "This heroine is outside the current Trial intimacy whitelist (with no logged intimacy yet) and may not have intimacy unlocked in the Trial build.",
  "ov.chart.act_oral": "Oral", // [HOLD]
  "ov.chart.preg_candidates_lbl": "Possible Fathers", // [UI]
  "ov.chart.trend_solo_tip": "Solo this line (click again to show all)",

  // ui_tab1_dynamic
  "tab1.rel_matrix.btn_anchor": "🧭 Danger Days (Manual)", // [UI]
  "tab1.rel_matrix.btn_cal": "🌙 Danger Days", // [UI]
  "tab1.rel_matrix.th_hero": "Heroine \\ Partner",
  "tab1.rel_matrix.owed_tag": "Owed {val}",
  "tab1.rel.public_suffix": " (Public)",
  "tab1.rel.secret_suffix": " (Secret)",
  "tab1.rel.hate_deep": "Dislike", // [ORIG]
  "tab1.rel.hate_mild": "Wary", // [ORIG]
  "tab1.rel.tag_avoid": "😨 Avoid({days}d)",
  "tab1.rel.tag_public": "Public", // [ORIG]
  "tab1.rel.tag_was_lover": "Lover Exp.", // [UI]
  "tab1.rel.tag_disdain": "Disdain",
  "tab1.rel.tag_foul": "Foul",
  "tab1.rel.tag_cheat_open": "Exposed",
  "tab1.rel.tag_confessed": "Confessed",
  "tab1.rel.tag_dumped": "Dumped", // [ORIG]
  "tab1.samesex.hero_title": "👭 Heroine Friendship Matrix (auto-synced both ways)",
  "tab1.samesex.th_man": "Resident \\ Item",
  "tab1.samesex.th_mood": "Self Mood",
  "tab1.samesex.th_aff_pc": "Affection to [{name}]",
  "tab1.samesex.th_hos": "Hostility to [{name}]",
  "tab1.samesex.flag_gave_up": "Gave Up",
  "tab1.pc.card_title": "👤 {name} — Stats & Assets",
  "tab1.pc.condoms_tip": "Carried condoms (unusable at 0; auto-refills to 2 in your room)",
  "tab1.pc.rel_card_title": "🎀 [{name}]'s Relation to Protagonist",
  "tab1.hero.card_title": "🎀 {name} — Dynamic Status & Talents",
  "tab1.hero.design_modal_title": "🎛️ [{name}] Innate Personality & Talents",
  "tab1.hero.ro_empty": "None / Unset",
  "tab1.hero.ro_tip": "Read-only: edit directly in '🧪 Advanced' or use '🧪 Scenarios' on the right for auto-synced pregnancy setup", // [UI]
  "tab1.hero.detected_talent": "{id} [Detected]",
  "tab1.hero.money_daily": "Money (Daily +{inc})",
  "tab1.hero.finance_tip": "Click to expand/collapse money, borrowed amount, and unpaid living expenses",
  "tab1.hero.owed_lbl": "Total Borrowed",
  "tab1.hero.owed_tip": "Accumulated debt from borrowing and unpaid living expenses",
  "tab1.hero.unpaid_lbl": "Unpaid Today",
  "tab1.hero.unpaid_tip": "Shortfall in today's morning living expenses",
  "tab1.hero.btn_cal_danger": "Open Danger-Day Adjustment & Manual Calibration", // [UI]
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
  "tab1.hero.parts_tip": "Click to expand/collapse part dev levels & sensitivity talents (★ = sensitive)",
  "tab1.hero.parts_sens_lbl": "Sensitivity Talents",
  "tab1.hero.parts_lbl": "Part Dev Lv",
  "tab1.hero.parts_mouth": "Mouth Dev Lv",
  "tab1.hero.parts_breast": "Breasts Dev Lv",
  "tab1.hero.parts_pussy": "Pussy Dev Lv",
  "tab1.hero.lbl_finance": "Finances",
  "tab1.hero.lbl_fertility": "Pregnancy chance", // [ORIG]
  "tab1.hero.lbl_danger_cal": "Danger Day", // [UI]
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
  "tab1.hero.intel_unknown": "Unknown Event",
  "tab1.hero.btn_del_intel": "Clear",
  "tab1.man.card_title": "🧑 {name} — Dynamic Status & Target",
  "tab1.man.design_modal_title": "🎛️ [{name}] Personality, Stats & Talents", // [HOLD]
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
  "tab1.gone_modal.title": "🚪 Departed Male Residents ({n})",
  "tab1.gone_modal.hint": "💡 These men have left Gensokyo (gone: true). History is preserved here but hidden from active matrices, design tables, and maps.",
  "tab1.hero.btn_gone_rels": "🚪 Departed ({n})",
  "tab1.hero.gone_rels_title": "🚪 [{name}]'s History with Departed Men ({n})",
  "tab1.pc.ap_tip": "Starts at 5; +1 per Stamina Max rank (E:5 / D:6 / C:7 / B:8 / A:9 / S:10)",
  "tab1.pc.stamina_max_tip": "+1 rank every 200, raising AP max (E:1000 / D:1200 / C:1400 / B:1600 / A:1800 / S:2000)",
  "tab1.pc.charm_tip": "Affects affection gain, confession & move-in rate (every 20: E×0.6 / D×0.8 / C×1.0 / B×1.2 / A×1.4 / S×1.6)",
  "tab1.pc.stealth_tip": "Affects peeking, night raid & cheating stealth (Lockpick: E:25% / D:50% / C:75% / B~S:100%)",
  "tab1.pc.skill_tip": "Affects partner pleasure multiplier (every 20: E×0.8 / D×1.0 / C×1.2 / B×1.4 / A×1.6 / S×1.8) and massage body-part acceptance rates",
  "tab1.pc.trust_tip": "Affects move-in invite & reputation effects (every 20: E×1.0 / D×1.1 / C×1.2 / B×1.3 / A×1.4 / S×1.5)",
  "tab1.man.lbl_taste": "Preferences",
  "tab1.man.taste_tip": "Personality & preferences (click to edit in Personality modal)", // [HOLD]
  "tab1.mood_drop_tip_v14": "Rule: mood below 40 causes affection to drop overnight",
  "tab1.rel_bar.title": "💞 Relations ({n})", // [UI]
  "tab1.rel_bar.view_list": "📋 List", // [UI]
  "tab1.rel_bar.view_card": "🃏 Cards", // [UI]
  "tab1.rel_bar.collapse_left": "◀ Hide Status", // [UI]
  "tab1.rel_bar.expand_left": "▶ Show [{name}]", // [UI]
  "tab1.rel_tbl.th_target": "Partner", // [UI]
  "tab1.rel_tbl.th_f2pc_aff": "Her ➔ PC Aff", // [UI]
  "tab1.rel_tbl.th_f2pc_mood": "Her ➔ PC Mood", // [UI]
  "tab1.rel_tbl.th_f2m_aff": "Her ➔ Him Aff", // [UI]
  "tab1.rel_tbl.th_f2m_mood": "Her ➔ Him Mood", // [UI]
  "tab1.rel_tbl.th_m2f_aff": "Him ➔ Her Aff", // [UI]
  "tab1.hero.lbl_taste_match": "Matching Residents", // [UI]
  "tab1.hero.tip_taste_match": "Active residents whose personality or situation tastes match this heroine (★ = both match; hover for details)", // [UI]
  "tab1.hero.taste_both_tag": "★ Double Match", // [UI]

  // ui_tab1_macros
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
  "macro.eff.preg_sync": "Add 1 aware raw creampie record on Day {day} for [{hero} × {actor}] (syncs danger-day record & all/aware history)",
  "macro.eff.ntr_talents": "Grant 'Cheater' & 'Creampie lover' talents to [{hero}]",
  "macro.eff.harem_accept": "Cross-populate accepted lists for {n} heroines ({names}) toward [{actor}]",
  "macro.eff.harem_public": "Sync public lover intel for all {n} pairs",
  "macro.eff.pure_history": "Wipe [{hero}]'s intimacy history, firsts, part dev, marks & talent counters",
  "macro.eff.pure_factory": "Also reset [{hero}]'s pregnancy, acquired talents, lodging & all relations to initial",
  "macro.eff.peace_men": "Zero hostility and clear blackmail/hands-off/steer commands for all active men",
  "macro.eff.peace_hero": "Clear spite, heartbreak, marks, avoid, jealousy, disdain & foul for all heroines",
  "macro.eff.peace_debts": "Zero all borrowed debt and today's unpaid expenses",
  "macro.eff.peace_residuals": "Clear residual incense and used condom traces",
  "macro.btn_reset_def": "↺ Reset Defaults",
  "macro.item.starter_boost": "💰 Starter Resources & Stats",
  "macro.item.caught_drama": "⚡ Caught Cheating Drama",
  "macro.desc.starter_boost": "Batch-configure PC money, stat rank (stamina & AP synced), mansion upgrades, and item/gift stock. Expanded = enabled; collapsed = skipped.", // [UI]
  "macro.desc.caught_drama": "Stage a cheating confrontation: inject witnessed cheat intel, toggle Exposed, switch relation to Fighting/Drifting, drop mood, and max rivalry hostility.",
  "macro.boost.money_on": "Set Money",
  "macro.boost.stats_on": "Set Stats, Stamina & AP", // [UI]
  "macro.boost.upgrades": "Unlock All Mansion Upgrades",
  "macro.eff.boost_upgrades": "Unlock {n} remaining mansion upgrade(s) ({total} total)",
  "macro.eff.boost_tools": "Restock fixed tools (Camera 1 / Spy Cam 3 / Master Key 1 / Ring 1) to native caps", // [UI]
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
  "macro.eff.unlock_estate_titles": "Auto-unlocks {n} Rank-A mansion upgrade title(s) (+1 pt each)", // [UI]
  "macro.item.housing": "🏠 Housing & Cohabitation", // [UI]
  "macro.desc.housing": "Quickly arrange mansion/PC-room cohabitation (room_pc), heroine-heroine room sharing, lodging with a male resident (lodge_with), or checkout — syncing resident day, location, and relation/intimacy.", // [UI]
  "macro.housing.mode_lbl": "Arrangement Mode", // [UI]
  "macro.housing.mode_pc_room": "💕 Live with PC (room_pc)", // [UI]
  "macro.housing.mode_mansion": "🏠 Assign Own Room", // [UI]
  "macro.housing.mode_hero_cohab": "👭 Share Room with Heroine", // [UI]
  "macro.housing.mode_man_lodge": "🧑 Lodge with Resident", // [UI]
  "macro.housing.mode_checkout": "🚪 Checkout / End Cohab", // [UI]
  "macro.housing.target_room": "Target Room", // [UI]
  "macro.housing.partner_hero": "Roommate Heroine", // [UI]
  "macro.housing.partner_man": "Cohabiting Resident", // [UI]
  "macro.housing.partner_room_note": "💡 She already lives in [{room}]; the heroine will move into the same room.", // [UI]
  "macro.housing.shared_room": "Shared Room (Moves Both In)", // [UI]
  "macro.housing.boost_int": "Raise mutual intimacy to at least 80 (Best Friends)", // [UI]
  "macro.housing.intimacy_lbl": "Mutual Intimacy", // [UI]
  "macro.housing.clear_own": "Clear her previous own room (frees vacant room)", // [UI]
  "macro.housing.sync_rel_pc": "Set as PC's Lover if not already (Aff ≥ 80)", // [UI]
  "macro.housing.sync_rel_man": "Set as his Lover if not already (Aff ≥ 80)", // [UI]
  "macro.housing.move_now": "Move current location to that room now", // [UI]
  "macro.housing.move_home": "Move current location back to her home", // [UI]
  "macro.eff.housing_hero_cohab": "Assign [{h1}] and [{h2}] to share [{room}] and sync resident days", // [UI]
  "macro.preg.conceive_mode": "Conception Context",
  "macro.preg.conceive_mode_tip": "Ovulation Drug mode logs believed: normal on conception day and records an ovulation drug log entry",
  "macro.preg.mode_danger": "🩸 Standard Danger Day",
  "macro.preg.mode_ovul": "💊 Ovulation Drug",
  "macro.eff.preg_ovul_log": "Add ovulation drug usage log for [{hero}] on Day {day}",
  "macro.eff.preg_sync_ovul": "Add 1 aware creampie record under ovulation drug on Day {day} for [{hero} × {actor}] (marked non-danger day; syncs danger-day record & history)",
  "macro.preg.unaware_method": "Actual Father Unaware Method",
  "macro.preg.unaware_method_tip": "When actual father differs from believed father (or unknown), logs 1 unaware creampie on conception day in hidden history (all) only without altering aware memory or affection",
  "macro.preg.unaw_sleep": "💤 While Asleep (×1)",
  "macro.preg.unaw_drunk": "🍶 While Passed Out Drunk (×1)",
  "macro.eff.preg_ovul_today": "Since conceived today, also apply active ovulation drug effect to [{hero}]",
  "macro.eff.preg_rewrite_condom": "🌀 Cognitive Rewrite: Rewrites {n} conflicting aware inside/outside log(s) for [{hero}] within Day {minDay}–{maxDay} ({list}) to \"condom\", preserving history while keeping them out of Day-7 father candidates",
  "macro.eff.preg_unaware_by": "Add 1 unaware creampie record on Day {day} for actual father [{hero} × {actor}] ({method}; unaware danger-day record & hidden history only)",
  "macro.preg.notify_state": "Day 7+ Disclosure State",
  "macro.preg.notify_state_tip": "Day 7+ automatically grants the Lactating (milk) talent. \"Pending Reveal\" enables reveal so meeting triggers the disclosure choice (admit public/secret, play dumb, or stall; if a resident is believed, triggered when they meet). \"Already Told\" skips the reveal event.",
  "macro.preg.state_reveal": "💬 Pending Reveal",
  "macro.preg.state_told": "✅ Already Told",
  "macro.eff.preg_reveal_ready": "Pending Reveal enabled: next meeting triggers [{hero}]'s pregnancy talk event (if believed father is a resident, triggers when they meet)",
  "macro.eff.preg_unknown_talk": "With an unclear father, Pending Reveal stays off; next meeting directly triggers [{hero}]'s \"no memory\" talk event",
  "macro.lover.add_first_kiss": "💋 Record First Kiss",
  "macro.lover.add_first_kiss_tip": "Shown only if the heroine has no prior kiss logs; writes first kiss at the current save day & slot without spawning public rumors",
  "macro.lover.add_first_sex": "❤️ Record First Time (Condom)",
  "macro.lover.add_first_sex_tip": "Shown only if the heroine has no prior intimacy logs; always uses a condom (no creampie/danger_log) at the current save day & slot",
  "macro.lover.sex_style": "First-Time Intensity Preset",
  "macro.lover.sex_style_tip": "Choose baseline orgasms, satisfaction, and development for the first time (kept modest to leave room for natural progression)",
  "macro.lover.sex_gentle": "🌸 Gentle First Time",
  "macro.lover.sex_gentle_tip": "Orgasms 1 · Together 1 · Satisfaction 80 · Dev 10 · Pussy Lv 1 · Missionary (Condom)",
  "macro.lover.sex_passionate": "🔥 Passionate First Night",
  "macro.lover.sex_passionate_tip": "Orgasms 3 · Together 2 · Satisfaction 160 · Dev 20 · Pussy Lv 3 · Missionary (Condom)",
  "macro.eff.lover_first_kiss": "Write first kiss record on Day {day} ({slot}) for [{hero} × {actor}] (all/aware sexlog & kissed flag)",
  "macro.eff.lover_first_sex": "Write condom first-time record on Day {day} ({slot}) for [{hero} × {actor}] ({style}: Orgasms {org}, Together {tog}, Sat {sat}; syncs all/aware & parts)",
  "macro.harem.sync_intimacy": "Set pairwise intimacy among selected heroines", // [UI]
  "macro.harem.sync_intimacy_tip": "Sets mutual friendship between every pair of selected heroines (default 80: Best Friends) to reduce breakup risks during confrontations", // [UI]
  "macro.harem.intimacy_val": "Pairwise Intimacy (Default 80)", // [UI]
  "macro.eff.harem_intimacy": "Sync pairwise intimacy to {val} across {n} heroines ({pairs} pairs)", // [UI]
  "macro.boost.stats_tip": "Sync Charm, Technique, Stealth, Trust, Stamina (current & max), and AP via game ranks E–S (default A satisfies Rank A upgrade/title requirements).", // [UI]
  "macro.boost.off_lbl": "Skip", // [UI]
  "macro.boost.on_lbl": "✓ Enabled", // [UI]
  "macro.boost.rank_lbl": "Stat Rank (E–S)", // [UI]
  "macro.boost.rank_summary": "Rank {rank}", // [UI]
  "macro.boost.rank_summary_ap": "Rank {rank} · AP {ap}", // [UI]
  "macro.boost.rank_preview": "Stats/Trust {stat} · Stamina {stamina}/{stamina} · AP {ap}", // [UI]
  "macro.boost.ap_override": "AP Override (Optional)", // [UI]
  "macro.boost.ap_override_ph": "Follow rank ({ap})", // [UI]
  "macro.boost.ap_override_tip": "Leave blank to follow rank AP (5–10); enter a number to override current AP directly (e.g. 99 for testing)", // [UI]
  "macro.boost.items_on": "Stock Items & Gifts", // [UI]
  "macro.boost.items_tip": "Defaults to native shop caps for enabled categories; quantity override applies to Drugs, Consumables, and Gifts only (Fixed Tools keep native caps)", // [UI]
  "macro.boost.items_summary_cap": "{n} cats · Caps", // [UI]
  "macro.boost.items_summary_qty": "{n} cats · Set {qty}", // [UI]
  "macro.boost.items_summary_tools": "Fixed Tools · Caps", // [UI]
  "macro.boost.tools_lbl": "Fixed-Cap Tools", // [UI]
  "macro.boost.tools_pill": "🔧 Cam 1 / Spy 3 / Key 1 / Ring 1", // [UI]
  "macro.boost.tools_pill_tip": "Always restocks to native caps; unaffected by the quantity override below", // [UI]
  "macro.boost.adj_cats_lbl": "Consumables & Gifts", // [UI]
  "macro.boost.adj_cats_tip": "Enabled categories restock to shop caps by default, or to the override quantity below", // [UI]
  "macro.boost.cat_drugs": "💊 Drugs (7)", // [UI]
  "macro.boost.cat_drugs_tip": "Recovery 9; Numbing / Aphro / Ovul / Amnesia / Virility / Sleep: 3 each", // [UI]
  "macro.boost.cat_consumables": "🧪 Consumables & Incense (5)", // [UI]
  "macro.boost.cat_consumables_tip": "Letter paper 9, Sake 5, Holed condom 9, Aphrodisiac incense 3, Sleep incense 3", // [UI]
  "macro.boost.cat_gifts": "🎁 Gifts (15)", // [UI]
  "macro.boost.cat_gifts_tip": "All 15 gifts (Yokan to Gears); native shop cap is 9 each", // [UI]
  "macro.boost.cat_drugs_short": "Drugs", // [UI]
  "macro.boost.cat_consumables_short": "Consumables & Incense", // [UI]
  "macro.boost.cat_gifts_short": "Gifts", // [UI]
  "macro.boost.qty_override": "Override Qty (Optional)", // [UI]
  "macro.boost.qty_override_ph": "Native shop caps", // [UI]
  "macro.boost.qty_override_tip": "Leave blank to restock each item to its native shop cap (never lowers existing stock); enter a number to set all enabled adjustable categories to that exact quantity", // [UI]
  "macro.eff.boost_items_cap": "Restock {n} item(s) across {cats} to native shop caps", // [UI]
  "macro.eff.boost_items_override": "Set {n} item(s) across {cats} to {qty}", // [UI]
  "macro.item.depart_man": "🚪 Depart Resident",
  "macro.desc.depart_man": "Depart a selected active resident from Gensokyo (sets gone: true, clears room/target, removes hostility from other men, transitions lover/wavering/quarrel to ex / faded and clears public flag; records stolen_by & reclaim if she has another active lover). Supports preview and single-step undo.",
  "macro.depart.no_active_men": "No active residents available to depart in this save.",
  "macro.depart.target_man": "Active Resident to Depart",
  "macro.depart.lbl_gone": "Departed (gone)",
  "macro.depart.status_summary": "📌 {name}'s room: {room} | Lovers: {lovers} | Shared-room heroines kept: {kept}. After departure they move to '🚪 Departed Men' while preserving past intimacy and rumor records.",
  "macro.eff.depart_lovers": "💔 In-relationship heroine(s) [{names}] ({n}) transition to Ex (ex_reason: faded, clear public flag & keep_man, record rel_sex_base)",
  "macro.eff.depart_reclaim": "🔥 Since she also has another active lover ({list}), record stolen_by / stolen_day, {man}'s reclaim = 5, and rival hostility +3",
  "macro.eff.depart_clear_keep_man": "🧹 Clear keep_man references pointing to {man} on other partners ({list})",
  "macro.eff.depart_hostility": "🧹 Remove {man} from hostility tables of {n} other resident(s) ({names})",
  "macro.eff.depart_kept_rooms": "🏠 Shared-room heroine(s) [{names}] keep their current room ({room})",
  "macro.eff.depart_companion": "Also clear Protagonist's companion status with {man}",
  "macro.eff.unsync_public": "Also clear public-lover intel about \"{hero} × {actor}\" from everyone",
  "macro.eff.harem_unpublic": "Also unset public-lover status for {n} heroine(s) and clear matching intel",
  "macro.eff.housing_shared_man": "💡 {room} is currently occupied by resident(s) [{men}]; {hero} will share the room naturally (shared own_rooms)",
  "macro.eff.housing_cohab_pc_room_warn": "⚠️ Notice: {h2} currently lives in Protagonist's room (room_pc), so {h1} will also move into room_pc (3-way cohabitation)",
  "macro.housing.shared_man_note": "💡 {room} is currently occupied by resident(s) [{men}]. Picking this room will let them share it naturally (shared own_rooms).",
  "macro.housing.cohab_pc_room_warn": "⚠️ Notice: {h2} currently lives in Protagonist's room (room_pc), so {h1} will also move into room_pc (3-way cohabitation). Change {h2}'s room first if you prefer a guest room.",
  "macro.pure.lbl_drugs": "Active Drugs",
  "macro.pure.lbl_man_follow": "Resident Follow State",
  "macro.undo_dirty_tip": "⚠️ Manual edits were made in other tabs after applying this scenario; undoing will overwrite those edits too",
  "macro.confirm_undo_dirty": "⚠️ Manual edits were detected in other tabs after applying \"{name}\".\n\nUndoing will restore the entire save to before this scenario and overwrite all subsequent edits. Continue?",
  "macro.item.daily_event": "🎉 Special Date Event",
  "macro.desc.daily_event": "Create or schedule special date events (Shop Sale / Banquet / Restless Heat Day) with active-event lock checks, single-slot overwrite alerts, date conflict checks, and single-step undo.",
  "macro.event.status_summary": "📌 Current Status | Today: {today} | Scheduled: {next}",
  "macro.event.mode_lbl": "Trigger Timing",
  "macro.event.mode_next": "📅 Schedule Future Day (Day {day}, Recommended)",
  "macro.event.mode_today": "☀️ Apply Today Immediately (Day {day})",
  "macro.event.mode_today_locked": "🔒 Active event today ({name}) cannot be overwritten or removed",
  "macro.event.type_lbl": "Event Type",
  "macro.event.day_offset_lbl": "Trigger Offset (+Days)",
  "macro.event.day_offset_tip": "Currently Day {curDay}. Sets the scheduled event day (usually +1 day in normal play).",
  "macro.event.set_guests_lbl": "Customize Banquet Guests",
  "macro.event.set_guests_tip": "Leave unchecked to let the game pick guests; check to manually set the banquet guest list",
  "macro.event.guests_lbl": "Banquet Guests ({n})",
  "macro.event.heat_lust_lbl": "Also apply Restless Heat dawn effect (All Lust +20)",
  "macro.event.heat_lust_tip": "Verified: Restless Heat Day adds +20 Lust (capped at 100) to all heroines and active residents at dawn",
  "macro.event.clear_dates_lbl": "Auto-remove conflicting dates on target day",
  "macro.event.clear_dates_tip": "Removes conflicting date plans on the target day (for Banquet, evening/later or invited heroines) while keeping single-step undo",
  "macro.eff.event_blocked_today": "⛔ An event [{name}] is already active today and cannot be overwritten. Choose 'Schedule Future Day' instead.",
  "macro.eff.event_blocked_dup": "ℹ️ Target Day {day} already has the same event [{name}] scheduled.",
  "macro.eff.event_overwrite_next": "⚠️ Single-slot overwrite: Save v52 only supports one scheduled event slot; this will overwrite [Day {day} {name}].",
  "macro.eff.event_multi_day_note": "💡 In-game events normally schedule 1 day ahead (+1d); scheduling +{offset} days ahead should be verified in-game.",
  "macro.eff.event_guests_note": "💡 Custom guests set for a future banquet may still be re-rolled by the game engine when that day arrives.",
  "macro.eff.event_heat_lust": "🔥 Apply Restless Heat dawn effect: +20 Lust (max 100) for all {heroes} heroines and {men} active resident(s).",
  "macro.eff.event_dates_remove": "🧹 Auto-remove {n} conflicting date(s) on target day (single-step undoable): {list}",
  "macro.eff.event_dates_warn": "⚠️ Target Day {day} has {n} scheduled date(s) (kept): {list}",
  "macro.eff.event_live_warn": "⚠️ Ongoing interactions today: {list} (not interrupted; watch event order)",
  "macro.eff.event_guest_warn": "⚠️ Banquet guest status notice: {list}",
  "macro.preg.qday_0": "Day 0 Conceived",
  "macro.preg.qday_6": "Day 6 Notice Tomorrow",
  "macro.preg.qday_7": "Day 7 Noticed",
  "macro.preg.qday_13": "Day 13 Birth Tomorrow",
  "macro.preg.days_tip_v2": "Valid range 0–13 days (0 = conceived today, 7 = noticed & lactating, 13 = birth tomorrow on day 14)",
  "macro.preg.conceived_tip_v2": "Synced bidirectionally with Pregnancy Days (allowed range Day {min} to Day {max}, i.e. 0–13 days; <= 0 simulates pre-start conception).",
  "macro.preg.neg_day_warn": "⚠️ Conceived Day is Day {cDay} (before Day 1, pre-start conception). Click below to set Day 1 instead (Pregnancy Days will sync to {d1Days}).",
  "macro.preg.btn_set_day1": "↺ Set to Day 1",
  "macro.preg.non_danger_warn": "⚠️ Day {cDay} is not [{hero}]'s Danger Day ({rem}d away). Non-danger conception normally requires an Ovulation Drug. Keeping this setting forces a danger-day record and adds [{actor}] to pregnancy candidates at Day 7.",
  "macro.preg.non_danger_warn_unk": "⚠️ Day {cDay} is not [{hero}]'s Danger Day ({rem}d away). Non-danger conception normally requires an Ovulation Drug. Keeping this setting forces a danger-day record; since Believed Father is Unclear, pregnancy candidates will stay empty at Day 7.",
  "macro.preg.btn_switch_ovul": "💊 Use Ovulation Drug",
  "macro.preg.btn_align_danger": "📅 Align Danger Day (Day {day})",
  "macro.preg.lbl_candidates": "Pregnancy Candidates",
  "macro.preg.lbl_conceived_how": "Unaware Conception Method",
  "macro.eff.preg_non_danger_force": "⚠️ Day {day} is outside [{hero}]'s Danger Day cycle ({rem}d away); keeping standard creampie forces a danger-day log and updates pregnancy candidates ({actor}) at Day 7.",

  // ui_tab2_design
  "tab2.talent.on": "✓ Owned",
  "tab2.talent.off": "— None",
  "tab2.jump_char_tip": "Click to jump to individual editor",
  "tab2.hero_modal.hint": "💡 Edit [{name}]'s innate personality and talents directly. Close to return to the status view.",
  "tab2.hero_modal.btn_all": "📊 Switch to All-Heroines Comparison Table ↗",
  "tab2.hero_modal.card_traits": "🧠 [{name}] 9 Personality Dimensions & Fertility",
  "tab2.hero_modal.card_talents": "✨ [{name}] Innate Talents",
  "tab2.hero_modal.lbl_talents": "Innate Talents (multi-select, hover for info)",
  "tab2.man_modal.hint": "💡 Edit [{name}]'s pattern, 4 stats, 6 axes, and talents directly. Close to return to the character view.", // [UI]
  "tab2.man_modal.btn_all": "📊 Switch to All-Residents Comparison Table ↗",
  "tab2.man_modal.card_base": "📌 [{name}] Base Settings & 4 Stats",
  "tab2.man_modal.lbl_talents": "Talents (multi-select, hover for info)",
  "tab2.men_matrix.empty": "No male residents in this save.",
  "tab2.men_matrix.hint": "💡 Hover over pills or talent names for descriptions. Click header IDs (e.g. <code>man1</code>) to jump to individual edit.",
  "tab2.men_matrix.th_item": "Item \\ Character",
  "tab2.men_matrix.sec_base": "📌 Base Settings & 4 Stats",
  "tab2.men_matrix.row_stats": "4 Core Stats", // [UI]
  "tab2.men_matrix.sec_talents": "✨ Resident Talents (click to toggle, hover for details)",
  "tab2.hero_matrix.sec_talents": "✨ Heroine Innate Talents (click to toggle)",
  "tab2.man.unknown_axis_tip": "Detected uncataloged axis value: {prop} = {val}",
  "tab2.men_matrix.sec_axes_v14": "🎭 Preferences & 6 Behavior Axes", // [UI]
  "tab2.man_modal.card_axes_v14": "🎭 Preferences, 6 Axes & Talents",
  "tab2.add_man.badge_count": "👥 Residents {cur} / {max}",
  "tab2.add_man.badge_house": "🏠 Mansion Free: {n}",
  "tab2.add_man.badge_nagaya": "🛖 Nagaya Free: {n}",
  "tab2.add_man.house_tip": "Mansion assigns rooms in reverse (room_5 → room_1) to avoid colliding with heroines invited from room_1 → room_5",
  "tab2.add_man.nagaya_tip": "Nagaya Rooms 1–5 (nagaya_room_1 → 5); players cannot directly invite heroines here, making it ideal for extra residents",
  "tab2.add_man.btn_add": "➕ Add Resident [Exp]",
  "tab2.add_man.btn_tip": "Add 1 resident with standard starter stats and a random name using the smallest free ID and room (room_5→1, then Nagaya 1→5)", // [UI]
  "tab2.add_man.err_max_men": "Active residents reached the cap ({max}).",
  "tab2.add_man.err_no_room": "No free rooms left in either Mansion or Nagaya. Free up a room on the Map tab first.",
  "tab2.add_man.housing_note": "💡 [Exp] New residents start with the standard starter preset, a random name, the smallest free ID, and auto-assigned room (Mansion room_5→1 → Nagaya 1→5). Use \"📋 Preset / Roll\" on the table to customize archetypes or names.", // [UI]
  "tab2.add_man.added_msg": "✓ Added resident \"{name}\" ({key}) to {room} (men_seq = {seq}). Change room below or use \"📋 Preset / Roll\" on the table.", // [UI]
  "tab2.add_man.modal_title": "⚙️ Resident Manager (Add, Reorder, Rooms & Delete) [Exp]", // [UI]
  "tab2.add_man.btn_open_modal_tip": "Open Resident Manager (add, reorder IDs, fill gaps, change rooms & safely delete)", // [UI]
  "tab2.add_man.grp_house_rooms": "Specific Mansion Room (room_5 → room_1)",
  "tab2.add_man.grp_nagaya_rooms": "Specific Nagaya Room (Rooms 1 → 5)",
  "tab2.add_man.session_title": "🆕 Added in This Session ({n})",
  "tab2.add_man.session_hint": "Only session-added residents can be reordered, moved between rooms, or safely deleted. ID reorder changes are staged as a draft until you confirm, syncing all relations & logs in one batch. Existing/departed IDs are locked.", // [UI]
  "tab2.add_man.session_empty": "No residents have been added in this session yet.",
  "tab2.add_man.btn_del_short": "🗑️ Delete",
  "tab2.add_man.btn_del_tip": "Safely delete this session-added resident (original save residents cannot be deleted)",
  "tab2.add_man.confirm_del": "Delete session-added resident \"{name}\" ({key} | {room})?\nThis will also clean up all relations, hostility entries, and roll back men_seq.",
  "tab2.add_man.removed_msg": "🗑️ Removed session-added resident \"{name}\" ({key}); men_seq synced to {seq}.",
  "tab2.add_man.btn_fill_gaps": "🔢 Fill ID Gaps", // [UI]
  "tab2.add_man.btn_fill_gaps_tip": "Compact session-added residents into the smallest free IDs in their current order (skipping locked existing/departed IDs)", // [UI]
  "tab2.add_man.no_gaps_tip": "No ID gaps left to fill", // [UI]
  "tab2.add_man.show_locked": "Show Locked IDs ({n})", // [UI]
  "tab2.add_man.show_locked_tip": "Interleave pre-existing and departed residents in numeric order so locked IDs are visible", // [UI]
  "tab2.add_man.tag_existing": "🔒 Existing", // [UI]
  "tab2.add_man.tag_gone": "🔒 Departed", // [UI]
  "tab2.add_man.locked_row_tip": "Pre-existing and departed resident IDs are locked and cannot be reordered, moved here, or deleted", // [UI]
  "tab2.add_man.room_sel_tip": "Change this new resident's room (occupied rooms are disabled with occupant names)", // [UI]
  "tab2.add_man.room_changed_msg": "✓ Moved resident \"{name}\" ({key}) to {room}.", // [UI]
  "tab2.add_man.move_up_tip": "Swap ID with the previous new resident", // [UI]
  "tab2.add_man.move_down_tip": "Swap ID with the next new resident", // [UI]
  "tab2.add_man.pending_lock_tip": "Apply or reset pending ID reorder changes first", // [UI]
  "tab2.add_man.pending_bar": "⚠️ {n} unapplied ID reorder change(s)", // [UI]
  "tab2.add_man.btn_apply_order": "✓ Apply Reorder", // [UI]
  "tab2.add_man.btn_reset_order": "↺ Reset Order", // [UI]
  "tab2.add_man.confirm_apply_order": `Apply the following {n} resident ID change(s)?

{list}

All heroine relations, hostility, housing, intel, and advanced records will be synced automatically.`, // [UI]
  "tab2.add_man.confirm_discard_order": "You have {n} unapplied ID reorder change(s). Discard changes and close?", // [UI]
  "tab2.add_man.order_applied_msg": "✓ Applied {n} resident ID change(s) and synced all references (men_seq = {seq}).", // [UI]
  "tab2.add_man.btn_manage_bar": "⚙️ Residents ({cur}/{max})", // [UI]
  "tab2.hero_matrix.title_traits": "🧠 9 Personality Dimensions & Fertility", // [UI]
  "tab2.hero_matrix.th_hero_traits": "Heroine \\ Trait", // [UI]
  "tab2.hero_matrix.th_hero_talents": "Heroine \\ Innate Talent", // [UI]
  "tab2.hero_matrix.hint_scale": "💡 Bars run low ➔ high from left to right. Click any segment to switch, hover for details, or click a column header to sort.", // [UI]
  "tab2.hero_matrix.btn_reset_sort": "↺ Reset Order", // [UI]
  "tab2.hero_matrix.sort_tip": "Click to temporarily sort by this column (desc ➔ asc ➔ reset)", // [UI]
  "tab2.hero_matrix.btn_full_modal_tip": "Open full expanded design modal for this heroine", // [UI]
  "tab2.hero_matrix.talent_changed_tip": "(Modified from save)", // [UI]
  "tab2.man_modal.lbl_taste_preview": "Matching Heroines Preview", // [UI]
  "tab2.man_modal.tip_taste_preview": "Live estimate of matching heroines (★ Gold = Double match | Solid = Trait | Blue dashed = Situation | Faded dashed = Loneliness-prone potential)", // [UI]
  "tab2.man_modal.taste_potential_lonely": "Potential match: Loneliness-prone trait (currently < 50)", // [UI]

  // ui_tab2_recruits
  "tab2.recruits.title": "🏢 Job Broker Recruits ({n} candidates)", // [UI]
  "tab2.recruits.hint": "💡 Hover over labels or pills to view effect descriptions.",
  "tab2.recruits.btn_add": "➕ Add Default Candidate",
  "tab2.recruits.default_name": "New Recruit",
  "tab2.recruits.btn_remove": "🗑️ Remove",
  "tab2.recruits.card_title": "Candidate #{idx}: {name}",
  "tab2.recruits.lbl_talents": "Talents (multi-select, hover for info)",
  "tab2.recruits.name_pool": "Haru,Mako,Ren,Sora,Riku,Yuu,Kai,Souta,Haruto,Kanata,Shouta,Daisuke,Kenta,Takumi,Ryousuke,Kento,Yuuto,Itsuki,Tsubasa,Hayato,Ritsu,Eita,Minato,Asahi,Nagi,Saku,Rei,Tsukasa,Aoi,Kaede",
  "tab2.recruits.mode_tip": "Choose the weighted archetype rule used when adding or rerolling candidates",
  "tab2.recruits.mode_random_arch": "🎲 Random Archetype (5 Balanced)", // [UI]
  "tab2.recruits.mode_chaos": "🌀 Full Random (Chaos)",
  "tab2.recruits.arch.naive": "🌱 Pure & Devoted", // [UI]
  "tab2.recruits.arch.chara": "🥂 Flirty Harem", // [UI]
  "tab2.recruits.arch.pushy": "🔥 Physical & Pushy", // [UI]
  "tab2.recruits.arch.femboy": "🎀 Gentle Femboy", // [UI]
  "tab2.recruits.arch.grower": "📈 High-Growth Potential", // [UI]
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
  "tab2.recruits.v14_disabled_banner": "⚠️ <strong>Trial ver 0.5 / 0.51 Note</strong>: Mid-game hiring at the Job Broker is currently disabled (new games start with 0–1 resident). This tab is retained for saved rosters and the full release.", // [UI]

  // ui_blueprint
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
  "bp.man_modal_title": "📋 [{name}] Resident Presets & Reroll", // [UI]
  "bp.man_modal_hint": "💡 Save or apply presets for [{name}] (stats, 6 axes & talents), or reroll by archetype with live diff preview before applying.", // [UI]
  "bp.recruit_modal_title": "📋 Candidate [{name}] Presets & Reroll", // [UI]
  "bp.recruit_modal_hint": "💡 Save/apply resident presets or preview archetype rerolls for this candidate (4 stats convert automatically for recruits).", // [UI]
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
  "bp.preview.talents": "Talents",
  "bp.preview.no_talents": "(None)",
  "bp.preview.empty": "No blueprint to preview",
  "bp.btn_open_man_modal": "📋 Preset / Roll", // [UI]
  "bp.reroll.title": "🎲 Archetype Reroll:", // [UI]
  "bp.reroll.btn_roll": "🎲 Roll Preview", // [UI]
  "bp.reroll.chk_stats": "Include 4 Stats", // [UI]
  "bp.reroll.btn_apply": "✓ Apply Reroll", // [UI]
  "bp.reroll.btn_cancel": "↺ Back to Preset", // [UI]
  "bp.reroll.preview_badge": "🎲 Reroll Preview", // [UI]
  "bp.reroll.btn_roll_name": "🎲 Roll Name", // [UI]
  "bp.reroll.btn_roll_name_tip": "Preview a fresh non-duplicate random name without changing other fields (apply after preview)", // [UI]
  "bp.reroll.chk_name": "Include Random Name", // [UI]
  "bp.reroll.name_preview_title": "🎲 Random Name Preview", // [UI]
  "bp.preview.revert_item_tip": "Revert this item (keep current value)", // [UI]
  "bp.preview.revert_talent_tip": "Click to revert this talent change (keep current state)", // [UI]
  "bp.preview.no_changes_tip": "Preview matches current character; nothing to apply", // [UI]
  "bp.reroll.chk_talents": "Include Talents", // [UI]
  "bp.preview.sec_base": "📌 Base Settings", // [UI]
  "bp.preview.sec_stats": "📊 4 Core Stats", // [UI]
  "bp.preview.sec_axes": "🎭 Preferences & 6 Behavior Axes", // [UI]
  "bp.preview.sec_hero_traits": "🧠 Personality & Fertility", // [UI]
  "bp.preview.sec_skipped_note": "(Unchecked — kept as-is)", // [UI]
  "bp.preview.unlock_all": "🔓 Unlock All ({n})", // [UI]
  "bp.preview.lock_reroll_tip": "Lock current preview value (kept on next reroll)", // [UI]
  "bp.preview.unlock_reroll_tip": "Locked: kept on next reroll (click to unlock)", // [UI]
  "bp.preview.lock_tpl_tip": "Lock current value (skip when applying blueprint)", // [UI]
  "bp.preview.unlock_tpl_tip": "Kept as-is (click to unlock and apply blueprint value)", // [UI]
  "bp.preview.inactive_lock_tip": "Group unchecked — current value is already preserved", // [UI]
  "bp.preview.lock_talent_tip": "Lock Must-Keep: always preserve this talent on next reroll", // [UI]
  "bp.preview.unlock_talent_tip": "Locked Must-Keep (click to unlock)", // [UI]
  "bp.preview.lock_talent_rem_tip": "Restore this talent and lock Must-Keep for future rerolls", // [UI]
  "bp.reroll.apply_tpl_disabled_tip": "Currently in Reroll preview mode. Click '✓ Apply Reroll' below or switch back via '↺ Back to Blueprint'",

  // ui_tab3_history
  "tab3.need_save": "Please load a main save (save_*.json) first.",
  "tab3.btn_expand": "▸ Expand",
  "tab3.btn_collapse": "▾ Collapse",
  "tab3.btn_delete": "🗑️ Delete",
  "tab3.day_slot": "Day {day} ({slot})",
  "tab3.sex.pick_hero": "🎀 Select Heroine to Audit / Edit Intimacy History",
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
  "tab3.drug.title": "💊 Drug & Incense History (pc.drug_log — {n} entries)",
  "tab3.drug.btn_clear": "🗑️ Clear All Drug Logs",
  "tab3.drug.confirm_clear": "Clear all {n} drug & incense history records?",
  "tab3.drug.empty": "No drug or incense usage records.",
  "tab3.drug.unknown": "Unknown Drug",
  "tab3.drug.via_incense": "Incense",
  "tab3.drug.via_direct": "Direct",
  "tab3.drug.row_html": "<span class=\"badge-day\">{daySlot}</span> Target: <strong>{actor}</strong> | Drug: <code>{drug}</code> | Via: {via}",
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
  "tab3.dlg.title": "📖 Seen Dialogue & Event Text Index ({n} lines)",
  "tab3.dlg.btn_add_rule": "➕ Add Keyword Rule",
  "tab3.dlg.btn_clear": "🗑️ Clear Dialogue Index",
  "tab3.dlg.clear_tip": "Clears flags.text_days to shrink save size or reset seen lines",
  "tab3.dlg.confirm_clear": "Clear all {n} seen dialogue records (flags.text_days)?",
  "tab3.dlg.logic_and": "AND (Must include)",
  "tab3.dlg.logic_or": "OR (Any match)",
  "tab3.dlg.logic_not": "NOT (Exclude)",
  "tab3.dlg.kw_placeholder": "Enter keyword #{idx} (e.g., キス, 危ない日, {man})...",
  "tab3.sex.th_unaware": "Unaware",
  "tab3.sex.th_unaware_tip": "Unremembered count (unaware_sex_count; retained after Forgetting Drug)",
  "tab3.sex.first_kiss_lbl": "💋 First Kiss",
  "tab3.sex.first_sex_lbl": "❤️ First Time",
  "tab3.drug.via_meal": "Meal", // [UI]
  "tab3.drug.via_feed": "Feed", // [UI]
  "tab3.sex.del_rec_tip": "Removes only this recent snapshot; cumulative intimacy totals are not modified",
  "tab3.dlg.empty": "No triggered dialogue lines match the current search filter.",
  "tab3.dlg.truncated": "Showing latest {shown} of {total} matching lines. Add more keywords to narrow results.",
  "tab3.drug.via_tea": "Tea", // [UI]

  // ui_tab3_diff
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
  "diff.sum.danger_rem": "Removed Danger-Day Log",
  "diff.sum.man_removed": "Resident Removed",
  "diff.sum.intel_rem": "Removed Intel Entry",
  "diff.sum.rumor_rem": "Removed Town Rumor",
  "diff.err_cross_run_missing": "⚠️ Target \"{target}\" does not exist in the current save; write-back was blocked to prevent cross-run corruption.",
  "diff.sum.spy_shots_chg": "Spy Shot Records",
  "diff.sum.event_today_chg": "Today's Special Date Event",
  "diff.sum.event_next_chg": "Scheduled Special Date Event",

  // ui_tab4_map_rules
  "tab4.rules.card_save_info": "🕒 Save Info, Version & RNG Seed",
  "tab4.rules.save_info_hint": "⚠️ Warning: version must match the game build (52 for ver 0.5 / 0.51). Do not change arbitrarily.",
  "tab4.rules.saved_at": "Saved At",
  "tab4.rules.version": "⚠️ Save Version",
  "tab4.rules.version_tip": "Warning: 52 for ver 0.5 / 0.51",
  "tab4.rules.day": "Current Day",
  "tab4.rules.slot": "Current Time Slot",
  "tab4.rules.tick": "Slot Action Steps",
  "tab4.rules.tick_tip": "Number of actions taken in the current time slot; more steps advance NPC interactions",
  "tab4.rules.rng_seed": "RNG Seed",
  "tab4.rules.rng_seed_tip": "Changes with progression (reference only)",
  "tab4.rules.rng_state": "RNG State",
  "tab4.rules.rng_state_tip": "Internal RNG state value",
  "tab4.rules.card_rules": "⚖️ Game Rules",
  "tab4.rules.v52_removed_hint": "💡 In Trial ver 0.5 / 0.51 (Save v52), legacy No AP / No Stamina / Judge overrides moved to \"🏅 Titles & Know-How ➔ 🎲 Extra\" (kokoroe_levels); only difficulty and orb retention days remain here.", // [UI]
  "tab4.rules.orb_days": "Orb Retention Days",
  "tab4.rules.difficulty": "Difficulty",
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
  "tab4.map.no_chars_zone": "No one in this area",
  "tab4.map.btn_to_world": "🗺️ Switch to World Map",
  "tab4.map.page_title": "🗺️ Gensokyo Visual Map & Housing Assignment",
  "tab4.map.cols_btn": "{n} Cols",
  "tab4.map.btn_residents": "🛎️ Manage Residents",
  "tab4.map.modal_residents_title": "🛎️ Mansion & Row House Residents Manager",
  "tab4.map.legend_html": "💡 <strong>Live Icons</strong>: <code>💕</code>Sex | <code>☕</code>Date | <code>💤</code>Asleep/Sedated | <code>🛁</code>Bathing | <code>💓</code>Solo | <code>🌌</code>Night Stroll | <code>👙</code>Nude | <code>🍺1~3</code>Drunk | <code>🔮</code>Orb | <code>📷</code>Spy Cam | <code>🔒</code>Locked (Click a zone on the world map above to jump to its card).",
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
  "tab4.map.room_modal_hint": "Assign permanent residents to [{title} ({id})] or check out existing residents.", // [UI]
  "tab4.map.hero_res_since": "<strong>{name}</strong> (Moved in Day {day})",
  "tab4.map.btn_checkout": "🚪 Check Out",
  "tab4.map.man_res_lbl": "<strong>{name}</strong> (Male Resident)",
  "tab4.map.btn_unset_room": "🚪 Unset Room",
  "tab4.map.lodge_suffix": "{name} (Lodging)",
  "tab4.map.hero_lodge_lbl": "<strong>{name}</strong> (Lodging with {man})",
  "tab4.map.btn_unlodge": "💔 End Lodging",
  "tab4.map.room_empty": "No permanent residents assigned to this room.", // [UI]
  "tab4.map.btn_assign": "➕ Assign to Room",
  "tab4.map.th_char": "Character",
  "tab4.map.th_own_room": "Current Permanent Room",
  "tab4.map.mgr_stat_house": "🏠 Mansion {used}/{total} ({free} free)", // [UI]
  "tab4.map.mgr_stat_nagaya": "🛖 Row House {used}/{total} ({free} free)", // [UI]
  "tab4.map.mgr_stat_cohab": "💞 Cohabiting: {n}", // [UI]
  "tab4.map.mgr_summary_tip": "Brackets show current room occupants. Assigning two heroines to the same room sets up heroine cohabitation.", // [UI]
  "tab4.map.mgr_sec_hero": "🎀 Heroine Rooms & Cohabitation ({n})", // [UI]
  "tab4.map.mgr_sec_man": "🧑 Active Residents Rooms ({n})", // [UI]
  "tab4.map.th_status": "Status", // [UI]
  "tab4.map.th_action": "Action", // [UI]
  "tab4.map.th_lodgers": "Cohabiting Heroines", // [UI]
  "tab4.map.status_pc_cohab": "💕 Living with PC", // [UI]
  "tab4.map.status_hero_cohab": "👭 Sharing with [{names}]", // [UI]
  "tab4.map.status_resident": "🏠 Resident", // [UI]
  "tab4.map.status_man_lodge": "🧑 Lodging with [{man}]", // [UI]
  "tab4.map.status_outside": "— Lives outside", // [UI]
  "tab4.map.btn_unlock_all": "🔓 Unlock All ({n})", // [UI]
  "tab4.map.btn_unlock_all_tip": "Unlock all currently locked rooms", // [UI]
  "tab4.map.lock_btn_locked_tip": "Locked; click to unlock", // [UI]
  "tab4.map.lock_btn_unlocked_tip": "Unlocked (lockable room); click to lock", // [UI]
  "tab4.map.home_owner_stay": "🎀 {name} (Home)", // [UI]
  "tab4.map.home_owner_moved": "🎀 {name} (Moved out)", // [UI]
  "tab4.map.status_home_room": "Home ({room})", // [UI]
  "tab4.map.btn_move_nagaya": "🛖 Move to Nagaya",
  "tab4.map.btn_move_nagaya_tip": "Move resident to a vacant Nagaya room (sets left_manor and today's since_day; shared-room heroines stay in the mansion)",
  "tab4.map.btn_invite_mansion": "🏠 Invite to Mansion",
  "tab4.map.btn_invite_mansion_tip": "Invite Nagaya resident back to a mansion room (keeps left_manor and since_day; syncs full-house title at 5 rooms)",
  "tab4.map.confirm_unset_unlodge": "Resident [{man}] currently cohabits with {names}. Unsetting their room will also clear their cohabitation. Continue?",
  "tab4.map.status_man_cohab": "🧑 Shares room with {names}",
  "tab4.rules.special_events": "Special Date Events",
  "tab4.rules.btn_view_events": "📅 View Events",
  "tab4.rules.event_today_tag": "{icon} Today: {name}",
  "tab4.rules.event_next_tag": "{icon} Day {day}: {name}",
  "tab4.rules.event_none": "None",

  // ui_tab5_collection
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
  "tab5.orb.btn_edit": "✏️ Edit Items & Lines", // [UI]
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
  "tab5.cam.install_tip": "Installs a spy camera directly in the chosen room without consuming bag inventory",
  "tab5.photo.title_unified": "📷 Unified Photo & Spy Album (Photos {p} + Spy Shots {s})",
  "tab5.photo.filter_spy_shots": "🕵️ Spy Shots ({n})",
  "tab5.photo.btn_add": "➕ Add Photo",
  "tab5.photo.opt_all": "All",
  "tab5.photo.lbl_hero": "Heroine",
  "tab5.photo.lbl_kind": "Kind",
  "tab5.photo.lbl_spent": "Spent",
  "tab5.photo.spent_unspent": "Unspent",
  "tab5.photo.spent_done": "Spent",
  "tab5.photo.btn_sel_filtered": "☑ Select Filtered ({n})",
  "tab5.photo.btn_unsel_filtered": "☐ Deselect All",
  "tab5.photo.btn_del_selected": "🗑️ Delete Selected ({n})",
  "tab5.photo.confirm_del_selected": "Delete {total} selected photo(s)? (Album: {p}, Spy Shots: {s})",
  "tab5.photo.src_spy_shots": "🕵️ Spy Shot",
  "tab5.photo.btn_edit": "✏️ Edit",
  "tab5.photo.modal_add_title": "➕ Add Album Photo",
  "tab5.photo.modal_edit_title": "✏️ Edit Album Photo",
  "tab5.photo.field_store": "Storage",
  "tab5.photo.store_photos": "Main Album (pc.photos)",
  "tab5.photo.store_spy_shots": "Spy Shots (pc.spy_shots)",
  "tab5.photo.field_with": "Partner",
  "tab5.photo.field_costume": "Costume",
  "tab5.photo.field_face": "Expression",
  "tab5.photo.spy_no_secret_note": "Spy shots do not use the secret key",
  "tab5.photo.cg_keep_note": "💡 Preserves the original cg sub-object and all unknown keys upon saving.",
  "tab5.photo.btn_save": "💾 Save Photo",

  // ui_modals
  "modal.assets.title": "🎒 Items & Gifts & 🏠 Mansion Upgrades",
  "modal.assets.note": "💡 <strong>Tip</strong>: Some tools (e.g. Camera, Master Key) only require <strong>1</strong> to use permanently. Hover over gift names to see which heroines like them.",
  "modal.assets.cat_drug": "💊 Potions / Drugs",
  "modal.assets.cat_tool": "🔧 Tools",
  "modal.assets.cat_gift": "🎁 Gifts (hover to see favorites)",
  "modal.assets.fav_tip": "🎀 Liked by: {names} | JSON key: pc.items.{id}",
  "modal.assets.estate_title": "🏠 Mansion Upgrades (estate.upgrades)",
  "modal.assets.btn_all": "✨ Unlock All",
  "modal.assets.btn_clear": "Clear",
  "modal.assets.estate_hint": "🏅 <strong>Titles & Skill Points</strong>: \"Golden Nitori statue\", \"Big garden pond with koi\", and \"Mansion signboard\" normally require <strong>Trust Rank A (80+)</strong> and grant titles/skill points.",
  "modal.assets.rank_a_tag": "{label} ★Rank A Title",
  "modal.cycle.modal_title": "🩸 Danger-Day Adjustment & Cycle Calibration", // [UI]
  "modal.cycle.card_title": "🩸 Danger-Day Adjustment & Calibration", // [UI]
  "modal.cycle.in_game_prefix": "In-game: ",
  "modal.cycle.opt_0": "0 days (Danger Day today)",
  "modal.cycle.opt_0_fire": "🔥 0 days (Danger Day)",
  "modal.cycle.opt_rem": "{n} days until Danger Day",
  "modal.cycle.btn_lock": "🧭 Apply Calibration", // [UI]
  "modal.cycle.btn_clear": "Reset to Auto", // [UI]
  "modal.cycle.phase_badge": "Phase: {val}",
  "modal.cycle.phase_tip_ok": "Read-only: use the left dropdown to adjust remaining days", // [UI]
  "modal.dates.title": "📅 [{name}] Date Plans",
  "modal.dates.btn_add": "➕ Add Date Plan",
  "modal.dates.empty": "No scheduled date plans.",
  "modal.dates.th_day": "Day",
  "modal.dates.th_slot": "Time Slot",
  "modal.dates.th_with": "Partner",
  "modal.dates.th_met": "Met",
  "modal.dates.th_act": "Action",
  "modal.dates.btn_cancel": "🗑️ Cancel",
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
  "modal.ev.opt_empty": "None / Empty",
  "modal.ev.opt_unknown": "❓ Unknown",
  "modal.ev.alert_pick_actor": "Please select a specific character in \"Believed Father (believes)\" first!",
  "modal.ev.alert_synced": "Synced danger-day unprotected creampie evidence for [{hero}] with [{actor}]!",
  "modal.ev.dlog_header": "📋 Danger-Day Sex Log (self.danger_log — {n} entries):",
  "modal.ev.dlog_empty": "(No records)",
  "modal.ev.dlog_chip": "Day {day} | {actor} | Way: <code>{way}</code> | Aware: {aware} ",
  "modal.ev.dlog_del_tip": "Delete this danger-day entry",
  "modal.adv.banner_html": "🧪 <strong>Experimental & Unverified Items</strong>: {text}", // [UI]
  "modal.adv.banner_default": "Some items below are still under testing. Back up your save before editing.", // [UI]
  "modal.adv.title": "🧪 [{name}] Advanced & Unverified Items", // [UI]
  "modal.adv.pc_banner": "Includes protagonist build, title, past experience counts, and special device status.",
  "modal.adv.pc_card_extra": "👤 Protagonist Extra Status",
  "modal.adv.pc_card_noncon": "🌀 Hypnosis & Special Device (pack.noncon)",
  "modal.adv.hero_banner": "Includes known favorite gifts, clothing/drunk-asleep flags, hypnosis depth, and per-partner counters.",
  "modal.adv.hero_card_self": "🎀 [{name}] Self Advanced Status",
  "modal.adv.hero_card_sides": "💞 Per-Partner Advanced Counters",
  "modal.adv.hero_sides_empty": "No partner relation data.",
  "modal.adv.hero_card_counts": "📊 Talent Counters, Marks & Reports",
  "modal.adv.btn_clear_mark": "🧹 Clear Mark",
  "modal.adv.btn_cancel_report": "✕ Cancel",
  "modal.adv.man_banner": "Includes command remaining days (hands-off / steer), numbed/hypno flags, and action counters.",
  "modal.adv.man_card_cmd": "🎯 Commands & Action Counters",
  "modal.adv.man_card_status": "💊 Status & Drug Effects",
  "modal.adv.btn_sync_believes": "🔗 Sync",
  "modal.adv.sync_believes_tip": "Editing 'believes' alone may reset to unknown on the next day; click Sync to write matching danger/memory records",
  "modal.titles.title": "🏅 Protagonist Titles & Know-How (Skill Tree)", // [UI]
  "modal.titles.equipped_lbl": "Equipped Title:", // [UI]
  "modal.titles.pts_total": "Total {total} pts (Base 1 + Titles {open})", // [UI]
  "modal.titles.pts_spent": "Spent {spent}", // [UI]
  "modal.titles.pts_rem": "{rem} left", // [UI]
  "modal.titles.pts_over": "Over by {rem}", // [UI]
  "modal.titles.over_warn": "⚠️ Spent points exceed the normal cap (effects still apply, but clicking Reallocate in-game will reset to the legal cap).", // [UI]
  "modal.titles.btn_unlock_all": "🔓 Unlock All Titles", // [UI]
  "modal.titles.btn_max_all": "⚡ Max All Skills", // [UI]
  "modal.titles.max_all_tip": "Set all 13 standard Know-How lines to max Lv (excludes the 4 Extra overrides; exceeds point cap)", // [UI]
  "modal.titles.btn_reset_lv": "🧹 Reset Allocations", // [UI]
  "modal.titles.btn_revert": "↺ Revert to Save", // [UI]
  "modal.titles.tag_default": "Default", // [UI]
  "modal.titles.lv_zero": "0", // [UI]
  "modal.titles.cond_prefix": "Unlock: ", // [UI]
  "modal.titles.v14_decoupled_note": "💡 Titles and Know-How are independent: each unlocked title grants +1 point, and all 13 standard + 4 Extra Know-How lines can be configured freely (hover for Japanese names & JSON keys).", // [UI]
  "modal.titles.cat.titles_pool": "🏅 Unlocked Titles & Point Sources (15)", // [UI]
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
  "modal.adv.btn_clear_leaving": "Clear Leaving",
  "modal.adv.btn_del_ask_tip": "Delete to allow re-prompting or reset cooldown",
  "modal.adv.btn_clear_ask": "Clear All",
  "modal.cycle.mode_auto": "🌙 Auto Formula (Default)", // [UI]
  "modal.cycle.mode_manual": "🧭 Manual Override (Session)", // [UI]
  "modal.cycle.status_auto": "🌙 Auto formula active (no manual calibration needed; works immediately on load).", // [UI]
  "modal.cycle.status_manual_ready": "🧭 Manual mode active (using default offset for this session; align with any non-pregnant heroine below if needed).", // [UI]
  "modal.cycle.status_manual_locked": "🧭 Manual offset applied on Day {day} (session only; resets to Auto when loading another save).", // [UI]
  "modal.cycle.hint_auto_html": "<strong>Status</strong>: {status}<br>Change any heroine's dropdown below to reverse-calculate and update her <code>cycle_phase</code>. If a future game update changes the cycle formula, switch to \"🧭 Manual Override\".", // [UI]
  "modal.cycle.hint_manual_html": "<strong>Status</strong>: {status}<br><strong>① Align Offset (No save edit)</strong>: Match any non-pregnant heroine's in-game remaining days and click \"🧭 Apply Calibration\" (also reveals <code>cycle_phase</code> values across pages).<br><strong>② Adjust Danger Day (Edits save)</strong>: Use the dropdowns below to reverse-calculate and update <code>cycle_phase</code>.", // [UI]
  "modal.intel.scope_recent": "Last 1 Day ({n})", // [UI]
  "modal.intel.scope_all": "All ({n})", // [UI]
  "modal.intel.empty_recent": "No new intel in the last day. Switch to \"All\" above to view older records.", // [UI]
  "modal.intel.btn_go_hub": "↗ Intel & Rumor Hub", // [UI]
  "modal.intel.btn_go_hub_tip": "Jump to History & Intel ➔ Intel & Rumor Hub for cross-character filtering", // [UI]
  "modal.intel.cur_day_tag": "Today: Day {day}", // [UI]
  "modal.cycle.btn_random": "🎲 Randomize", // [UI]
  "modal.cycle.btn_random_tip": "Independently randomize phase (0–3) for all heroines", // [UI]
  "modal.cycle.btn_balanced": "🔀 Even Shuffle", // [UI]
  "modal.cycle.btn_balanced_tip": "Evenly distribute all heroines across phases 0–3 and shuffle", // [UI]
  "modal.cycle.btn_wl_stagger": "🎯 Stagger 4", // [UI]
  "modal.cycle.btn_wl_stagger_tip": "Assign unique phases 0–3 to the 4 trial heroines ({names}) and evenly shuffle the rest", // [UI]
  "modal.cycle.ovul_on_tip": "Ovulation drug active today; click to remove (edits drug state only, not drug log)", // [UI]
  "modal.cycle.ovul_off_tip": "Click to enable ovulation drug today (edits drug state only, not drug log)", // [UI]
  "modal.cycle.ovul_preg_locked_tip": "Ovulation drug toggle is locked during pregnancy to prevent invalid states", // [UI]
  "modal.assets.cat_other": "📦 Other / Uncategorized",
  "modal.cycle.ovul_preg_clear_tip": "⚠️ Pregnant heroine still has residual ovulation drug effect (click to clear one-way; locks afterwards)",
  "tab2.add_man.btn_go_depart": "↗ Depart",
  "tab2.add_man.btn_go_depart_tip": "Jump to the '🚪 Depart Resident' scenario (with diff preview and one-step undo)",
  "tab2.add_man.err_remap_failed": "Failed to apply resident ID remap (reason: {reason}).",
  "modal.events.title": "📅 Special Date Event Schedule",
  "modal.events.hint": "View active and scheduled special date events. Use the Scenario Macro to create or adjust schedules.",
  "modal.events.btn_go_macro": "🎉 Open Event Scenario ↗",
  "modal.events.sec_today": "☀️ Active Event Today (flags.today_event)",
  "modal.events.today_locked": "🔒 Active · Locked",
  "modal.events.today_locked_tip": "Today's event already started at dawn and cannot be removed mid-day to avoid dialogue or state glitches.",
  "modal.events.today_empty": "No active special date event today.",
  "modal.events.sec_next": "📅 Scheduled Future Event (flags.next_event)",
  "modal.events.btn_cancel_next": "🗑️ Cancel Schedule",
  "modal.events.confirm_cancel_next": "Cancel scheduled event [Day {day} {name}]?",
  "modal.events.confirm_cancel_next_guests": "Found a pre-configured banquet guest list for Day {day}. Remove it as well?",
  "modal.events.next_in_days": "Day {day} (+{offset}d)",
  "modal.events.next_date_conflict": "⚠️ {n} scheduled date(s) exist on this day: {list}",
  "modal.events.next_empty": "No future event is currently scheduled.",
  "modal.events.sec_history": "📜 Previous Banquet History Residue (Not Active Today)",
  "modal.events.btn_clear_history": "🧹 Clear Residue",
  "modal.events.confirm_clear_history": "Clear old banquet history residue? This will not affect today's event.",
  "modal.events.history_desc": "The game retains banquet guest and line history keys after a banquet ends. Shown below for reference.",
  "modal.dates.title_all": "📅 All Scheduled Dates Overview",
  "modal.dates.scope_target": "{name} ({n})",
  "modal.dates.summary_plain": "Edit day, slot, partner, and met status directly; same-day same-slot conflicts are highlighted automatically.",
  "modal.dates.btn_history": "📍 Date Spots History",
  "modal.dates.history_title": "📍 {name} Date Spots History ({total} visit(s) · {spots} spot(s))",
  "modal.dates.history_visited": "Visited Spots:",
  "modal.dates.history_none": "No date spot records yet (heroines.{hero}.dates is empty).",
  "modal.dates.history_unvisited": "Unvisited Known Spots:",
  "modal.dates.history_all_visited": "All spots visited!",
  "modal.dates.conflict_banner": "⚠️ Detected {n} same-day, same-slot date conflict(s) (regardless of met status).",
  "modal.dates.btn_view_all_conflicts": "View All Conflicts",
  "modal.dates.th_owner": "Inviter",
  "modal.dates.tag_hero_conflict": "⚠️ Heroine Conflict",
  "modal.dates.tag_hero_conflict_tip": "This heroine also has a date in the same slot with: {names}",
  "modal.dates.tag_owner_conflict": "⚠️ Double-Booked",
  "modal.dates.tag_owner_conflict_tip": "Same inviter already booked another heroine in this slot: {names}",
  "modal.dates.extra_keys_tip": "Preserved original extra keys: {keys}",
  "modal.changes.title": "📋 Session Changes Review",
  "modal.changes.title_export": "📋 Review Changes Before Export",
  "modal.changes.total_badge": "{n} change(s)",
  "modal.changes.cat_all": "All ({n})",
  "modal.changes.cat_pc": "👤 PC",
  "modal.changes.cat_hero": "🎀 Heroines",
  "modal.changes.cat_man": "🧑 Residents",
  "modal.changes.cat_world": "🗺️ Map & Rules",
  "modal.changes.cat_collection": "🔮 Orbs & Photos",
  "modal.changes.cat_other": "📦 Other",
  "modal.changes.search_ph": "Search field label, JSON key, or value...",
  "modal.changes.content_men_note": "💡 Missing resident pattern labels ({patterns}) will be auto-filled in $.content.men on export (prevents slot-transition issues; not counted in changes).",
  "modal.changes.empty_all": "No pending changes. Save data matches the initial loaded file.",
  "modal.changes.empty_filter": "No changes match the current category or search filter.",
  "modal.changes.btn_revert": "↺ Revert",
  "modal.changes.btn_jump": "↗ Inspect",
  "modal.changes.high_coupling_tag": "⚠️ Linked Data · Edit in Tab",
  "modal.changes.arr_summary": "{oldN} item(s) ➔ {newN} item(s)",
  "modal.changes.added_man_summary": "Added resident {name} (with {n} linked entries)",
  "modal.changes.val_missing": "(Unset)",
  "modal.changes.val_deleted": "(Deleted)",
  "modal.changes.val_empty_str": "\"\" (Empty)",
  "modal.changes.obj_created": "Composite record added",
  "modal.changes.obj_cleared": "Composite record cleared",
  "modal.changes.obj_changed": "Composite record modified",
  "modal.changes.btn_export_confirm": "💾 Confirm & Export",
  "modal.changes.btn_snap_before": "📸 Save Before Snapshot",
  "modal.changes.btn_snap_before_tip": "Capture original pre-edit values (defaults to one-shot) for selective restoration later",
  "modal.changes.btn_snap_after": "📸 Save After Snapshot",
  "modal.changes.btn_snap_after_tip": "Capture edited target values for one-click reuse or auto-apply on save load",
  "modal.snapshots.title": "📸 Value Snapshots & Auto-Apply",
  "modal.snapshots.auto_master": "⚡ Auto-Apply on Load",
  "modal.snapshots.order_hint": "💡 Multiple selected or auto-enabled snapshots apply top-to-bottom (lower entries override higher ones).",
  "modal.snapshots.btn_preset": "➕ Capture Preset",
  "modal.snapshots.btn_new": "➕ New Blank",
  "modal.snapshots.btn_import": "📥 Import JSON",
  "modal.snapshots.btn_export": "📤 Export JSON",
  "modal.snapshots.empty": "No snapshots saved yet. Use '➕ Capture Preset' above or save directly from '📋 Changes'.",
  "modal.snapshots.tag_oneshot": "1× One-shot",
  "modal.snapshots.tag_items": "{n} item(s)",
  "modal.snapshots.tag_auto": "⚡ Auto",
  "modal.snapshots.btn_pick_apply": "🔎 Preview & Pick",
  "modal.snapshots.btn_apply_checked": "▶ Apply Checked in Order ({n})",
  "modal.snapshots.pick_title": "🔎 Preview & Pick Items: {name}",
  "modal.snapshots.edit_title_new": "➕ New Value Snapshot",
  "modal.snapshots.edit_title": "✏️ Edit Value Snapshot: {name}",
  "modal.snapshots.confirm_title": "⚡ Confirm Auto-Apply Snapshots",
  "modal.snapshots.confirm_apply_btn": "▶ Apply Now",
  "modal.snapshots.confirm_skip_btn": "Skip (Keep Original)",
  "modal.snapshots.day_gap_warn": "⚠️ Snapshot originated from Day {srcDay}, which is {gap} day(s) apart from current Day {curDay}. Please confirm before applying.",
  "modal.settings.title": "⚙️ Editor Settings & Browser Storage",
  "modal.settings.sec_behavior": "🎛️ Analytics, Changes & Snapshot Preferences",
  "modal.settings.opt_whitelist": "Filter Rivalry & Trends 2.0 to Trial intimacy whitelist by default (persists across reloads)",
  "modal.settings.opt_export_confirm": "Automatically open '📋 Changes Review' before exporting save (off by default)",
  "modal.settings.opt_snap_auto": "Auto-apply enabled value snapshots when loading a main save",
  "modal.settings.opt_snap_mode": "Auto-Apply Notification Mode",
  "modal.settings.mode_banner": "Banner + One-Click Undo (Default)",
  "modal.settings.mode_confirm": "Prompt Before Applying",
  "modal.settings.mode_silent": "Silent Apply (Badge Count Only)",
  "modal.settings.sec_storage": "💾 Browser Storage (localStorage) Backup & Reset",
  "modal.settings.btn_export_all": "📤 Export Full Backup (.json)",
  "modal.settings.btn_import_all": "📥 Import Backup (.json)",
  "modal.settings.btn_reset_prefs": "↺ Reset UI & Filter Prefs Only",
  "modal.settings.btn_reset_snaps": "🗑️ Clear Snapshots Only",
  "modal.settings.btn_reset_bps": "🗑️ Clear Blueprints & Rosters Only",
  "modal.settings.btn_reset_all": "⚠️ Factory Reset All Storage",
  "modal.settings.stat_bp_title": "📋 Blueprints & Rosters",
  "modal.settings.stat_bp_val": "Residents {man} · Heroines {hero} · Rosters {roster}",
  "modal.settings.stat_snap_title": "📸 Value Snapshots",
  "modal.settings.stat_snap_val": "{total} total (⚡ {auto} auto)",
  "modal.settings.stat_pref_title": "🎛️ UI & Filter Prefs",
  "modal.settings.stat_pref_val": "{used} / {total} keys stored",
  "modal.settings.msg_import_full": "✓ Full backup restored (Blueprints: {bps}, Rosters: {rosters}, Snapshots: {snaps}, Prefs: {prefs} key(s)). Reload the page if language or filters changed.",
  "modal.settings.msg_import_snaps": "✓ Imported standalone snapshots backup ({n} snapshot(s)).",
  "modal.settings.msg_import_bps": "✓ Imported blueprints backup (Residents: {man}, Heroines: {hero}, Rosters: {roster}).",
  "modal.settings.confirm_reset_prefs": "Clear all {n} UI & filter preference keys? (Blueprints and snapshots will be kept.)",
  "modal.settings.msg_reset_prefs": "✓ UI & filter preferences cleared. Reload the page to reset all in-memory tab filters.",
  "modal.settings.confirm_reset_snaps": "Clear all {n} saved value snapshot(s)? This cannot be undone.",
  "modal.settings.msg_reset_snaps": "✓ All value snapshots cleared.",
  "modal.settings.confirm_reset_bps": "Clear all custom blueprints and Job Broker rosters? This cannot be undone.",
  "modal.settings.msg_reset_bps": "✓ All custom blueprints and rosters cleared.",
  "modal.settings.confirm_reset_all": "Factory reset ALL browser storage (blueprints, rosters, snapshots, and preferences) and reload the page?",
  "modal.snapshots.msg_imported": "✓ Imported {n} value snapshot(s).",
  "modal.snapshots.msg_preset_empty": "⚠️ No capturable fields found in the current save for this preset.",
  "modal.snapshots.msg_created": "✓ Created snapshot \"{name}\" ({n} item(s)).",
  "modal.snapshots.preset_pc_res": "💰 PC Resources (AP / Stamina / Money / Condoms)",
  "modal.snapshots.preset_pc_items": "🎒 PC Owned Items (Non-zero)",
  "modal.snapshots.preset_all_fert": "🤰 All Heroines Pregnancy Chance",
  "modal.snapshots.preset_hero_pre": "🎀 Capture Selected Heroine Pre-Intimacy State",
  "modal.snapshots.msg_applied_multi": "✓ Applied {snaps} snapshot(s) ({applied} updated{skippedNote}).",
  "modal.snapshots.msg_applied_one": "✓ Applied \"{name}\" ({applied} updated{skippedNote}).",
  "modal.snapshots.pick_summary": "{apply} to update · {same} unchanged · {skip} skipped (missing target)",
  "modal.snapshots.btn_sel_updates": "☑ Select All Updates",
  "modal.snapshots.th_field": "Field",
  "modal.snapshots.th_diff": "Current ➔ Snapshot",
  "modal.snapshots.th_status": "Status",
  "modal.snapshots.st_apply": "Update",
  "modal.snapshots.st_same": "Unchanged",
  "modal.snapshots.st_skip": "⚠️ Missing Target",
  "modal.snapshots.btn_apply_items": "▶ Apply Selected Items ({n})",
  "modal.snapshots.lbl_name": "Snapshot Name",
  "modal.snapshots.ph_name": "e.g., Starter Stamina & AP",
  "modal.snapshots.lbl_note": "Notes",
  "modal.snapshots.ph_note": "Optional notes...",
  "modal.snapshots.flag_auto": "⚡ Auto-Apply on Load",
  "modal.snapshots.flag_oneshot": "1× One-shot (auto-disables after applying)",
  "modal.snapshots.items_head": "Snapshot Fields ({n} item(s))",
  "modal.snapshots.op_set": "Set (set)",
  "modal.snapshots.op_delete": "Delete (delete)",
  "modal.snapshots.quick_pick_ph": "— Quick-pick a common safe field —",
  "modal.snapshots.ph_path": "JSON key path (e.g., heroines.reimu.self.drunk)",
  "modal.snapshots.ph_val": "Target value (e.g., 0 / high)",
  "modal.snapshots.btn_add_item": "➕ Add Field",
  "modal.snapshots.err_high_coupling": "⚠️ High-coupling composite paths (such as pregnancy or intimacy logs) are blocked from snapshots.",
  "modal.snapshots.err_invalid_path": "⚠️ Invalid key path format or forbidden key segment.",
  "modal.snapshots.btn_save": "💾 Save Snapshot",
  "modal.snapshots.err_name_required": "⚠️ Please enter a snapshot name.",
  "modal.snapshots.msg_saved": "✓ Saved snapshot \"{name}\".",
  "modal.snapshots.confirm_summary": "Ready to apply {snaps} auto-snapshot(s): {apply} to update, {same} unchanged, {skip} skipped.",
  "modal.snapshots.def_name_before": "Before Snapshot",
  "modal.snapshots.def_name_after": "After Snapshot",
  "modal.snapshots.def_name_pc_res": "PC Resources Snapshot",
  "modal.snapshots.def_name_pc_items": "PC Owned Items Snapshot",
  "modal.snapshots.def_name_hero_pre": "{name} Pre-Intimacy State",
  "modal.snapshots.def_name_all_fert": "All Heroines Pregnancy Chance",
  "modal.titles.extra_note": "Always Succeed and Always Fail are mutually exclusive and toggle each other off.",
  "modal.titles.extra_mutex_tag": "⇄ Exclusive",

  // ui_help
  "help.btn_copy_path": "📋 Copy Shortcut Path (%APPDATA%)",
  "help.btn_copied": "✅ Path Copied!",
  "help.copy_fallback": "Please copy the save path manually:",
  "help.modal.title": "📖 Save Editor Guide, Changelog & Links",
  "help.tab.guide": "📖 Feature Guide",
  "help.tab.changelog": "📝 Changelog",
  "help.tab.about": "ℹ️ About & Links", // [UI]
  "help.welcome.start_title": "📂 Quick Start & Save Location",
  "help.welcome.start_desc": "Click \"<strong>Load Save</strong>\" above, or drag and drop <code>save_*.json</code>, <code>progress.json</code>, or <code>orbs/*.json</code> anywhere onto this window to start editing.",
  "help.welcome.path_label": "Default save shortcut path (click below to copy, paste into the File Explorer address bar, and press Enter to open):",
  "help.welcome.safety_hint": "🔒 <strong>Privacy & Safety</strong>: This tool runs 100% locally in your browser and never uploads your files. Always back up your original save before editing.",
  "help.welcome.path_display": "Expanded path (reference): C:\\Users\\<Username>\\AppData\\Roaming\\Godot\\app_userdata\\GodotEra2",
  "help.welcome.feat_title": "✨ Core Features",
  "help.welcome.feat_list_html": "<ul style=\"margin:0; padding-left:18px;\"><li><strong>📊 Status &amp; Relations</strong>: 12-Heroine Status Board (with Special Date Event shortcut), SVG Graph, Heatmaps &amp; Rivalry/Trends 2.0.</li><li><strong>👤 Character Editor</strong>: Edit PC, Heroines &amp; Residents (titles, items, conflict-aware dates, advanced items) plus 11 <strong>🧪 Scenarios [Exp]</strong>.</li><li><strong>🎛️ Character &amp; Recruits</strong>: Heroine scale table, Resident 6-axis matrix, <strong>Blueprints &amp; Reroll</strong>, Resident Manager &amp; Job Broker.</li><li><strong>📜 History, Intel &amp; Logs</strong>: Intimacy &amp; danger logs, intel/rumors, drug log, timeline, dialogue index &amp; Save Diff.</li><li><strong>🗺️ Map &amp; System Rules</strong>: 8-zone 49-room visual map, cohabitation/housing manager, danger-day adjustment &amp; cleanup.</li><li><strong>🔮 Orbs &amp; Photos</strong>: 3-tier Memory Orbs, spy cameras &amp; unified photo album; top toolbar adds <strong>📋 Changes</strong>, <strong>📸 Snapshots</strong> &amp; <strong>⚙️ Settings</strong>.</li></ul>", // [UI]
  "help.welcome.btn_open_guide": "📖 View Full Guide & Changelog",
  "help.welcome.game_title": "🎮 About the Game: Shameless Gensokyo Life", // [UI]
  "help.about.creator_line": "Game Creator: {creator} (Please support the game creator via the official links below)",
  "help.about.game_intro_html": `<p style="margin:0 0 8px 0;"><em>Shameless Gensokyo Life</em> (<em>ふしだら幻想郷生活</em>, Trial) is the sequel in development to <em>Shameless Gensokyo Roomshare</em>.</p>
<p style="margin:0;">Using your mansion as a home base, explore Gensokyo to work, go on dates, and bond with heroines—then invite them to move in and experience life under one roof in this life-simulation game.</p>`, // [UI]
  "help.welcome.notice_banner_html": "<div style=\"font-weight:bold; color:#fab387; margin-bottom:4px;\">⚠️ Unofficial Tool Notice (Please Read)</div><ul style=\"margin:0; padding-left:18px;\"><li><strong>Unofficial Fan-Made Tool</strong>: This save editor is independently maintained by <a href=\"https://github.com/kinor038591/shameless-gensokyo-life-save-editor\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#89b4fa; text-decoration:underline;\">kinor038591 (GitHub)</a> and is unaffiliated with the game creator (<strong>大アザラシ帝国</strong>). Please report editor bugs or issues caused by edited saves on this project's GitHub rather than asking the game creator for support.</li><li><strong>Observation Only, No Game Assets</strong>: Built strictly by observing normal-play save files (JSON), with no decompiling, reverse-engineering, or game assets (images, audio, or scripts) included.</li><li><strong>Version &amp; Development Status</strong>: This build (<code>v4.9.4</code>) targets Trial <strong>ver 0.5 / 0.51</strong> (<code>Save v52</code>). Because many in-game mechanics have not yet been experienced firsthand, some features may be incomplete and labels may differ slightly from in-game text. Maintained as a hobby project with <strong>irregular updates</strong>. <button type=\"button\" class=\"notice-inline-link\" data-open-help=\"about\">ℹ️ About &amp; Legacy Releases ↗</button></li></ul>", // [UI]
  "help.link.demo": "⬇️ Download Trial (Ci-en)",
  "help.link.prev_work": "🛒 Buy Previous Game (DLsite)",
  "help.link.cien": "📰 Game Creator's Ci-en (Updates)",
  "help.link.twitter": "𝕏 Game Creator's X (@AzarashiEmpire)",
  "help.guide.content_html": "<div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">💡 Tips &amp; Keyboard Shortcuts</h3><ul style=\"margin:0; padding-left:18px;\"><li><strong>Inspect Raw Keys</strong>: Hover over any field label, talent, gift, or title to view its underlying save JSON key and effect notes.</li><li><strong>Single &amp; Global Revert</strong>: Modified inputs show a left-aligned <code>↺</code> revert button (preventing misclicks); the top bar also offers <strong>Revert All</strong>.</li><li><strong>Quick Jump &amp; Focus</strong>: Click character names in tables/charts to jump straight to editing. In the SVG graph, <strong>single-click</strong> a node to focus (<code>Esc</code> to clear) and use the bottom focus card to jump to editing.</li><li><strong>Keyboard Shortcuts</strong>: Press <code>1</code>–<code>6</code> to switch main tabs, <code>Q</code> / <code>E</code> to cycle sub-tabs, and <code>Esc</code> to close modals.</li></ul></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🏅 Titles &amp; Know-How &amp; 🧪 Scenarios [Exp]</h3><p style=\"margin:0;\">Open <strong>🏅 Titles &amp; Know-How</strong> from the Protagonist's action bar to toggle 15 titles and allocate 13 standard + 4 Extra Know-How lines (No AP/Stamina Cost, Always Succeed/Fail) independently (shows point balance while allowing over-allocation; reaching 5 rooms or buying 3 Rank-A upgrades also unlocks titles automatically). On the right of <strong>👤 Character Editor</strong>, 11 one-click <strong>🧪 Scenarios [Exp]</strong> (including <strong>🏠 Housing &amp; Cohabitation</strong>, <strong>🚪 Depart Resident</strong>, and <strong>🎉 Special Date Event</strong>) provide live diff previews and single-step undo (<code>↺ Undo Last Scenario</code>).</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🔍 Two-Save Diff &amp; 🏆 Rivalry &amp; Trends 2.0</h3><p style=\"margin:0;\">Under <strong>📜 History ➔ 🔍 Save Diff</strong>, your current save loads into Slot B automatically—drag an older save into Slot A to inspect filtered changes with live search, copy summaries, or unlock write-back. <strong>🏆 Rivalry &amp; Trends</strong> offers three focused views (<strong>Rivalry &amp; Pace</strong>, <strong>Bloodline, Risk &amp; Dark</strong>, and <strong>Swimlane &amp; Trends</strong>), generating multi-save trend lines (click <code>🎯</code> on any legend item to solo) and automatic <strong>⚡ Cross-Save Changes &amp; Related Logs</strong> summaries.</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">⚙️ Blueprints, Archetype Reroll &amp; Job Broker</h3><p style=\"margin:0;\">Click <strong>📋 Blueprint / Reroll</strong> or <strong>📋 Blueprint</strong> in comparison tables or character modals to save/apply presets with 4-section fixed diff previews and full JSON backups. Resident modals integrate <strong>🎲 Archetype Reroll</strong> (with single-stat keep locks, archetype-offset 4-stat rolls, and close-safe preview memory), sharing the 5-archetype randomizer with <strong>⚙️ Resident Manager</strong> and Job Broker.</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">🩸 Auto Danger-Day Formula &amp; 🔮 3-Tier Memory Orbs</h3><p style=\"margin:0;\">Danger days use a verified <strong>🌙 Auto</strong> formula out of the box—open the adjuster to randomize phases (Random / Even Shuffle / Stagger 4) or toggle ovulation drugs (switch to <strong>🧭 Manual</strong> if a future patch changes the cycle). Memory Orbs support on-site (<code>save_*.json</code>), collected (<code>progress.json</code>), and long-term archive (<code>orbs/1_orb*.json</code>) files directly.</p></div><div class=\"card\" style=\"background:#11111b;\"><h3 style=\"margin-bottom:6px;\">📋 Session Changes, 📸 Value Snapshots &amp; ⚙️ Settings Center</h3><p style=\"margin:0;\">Click <strong>📋 Changes</strong> in the top bar to inspect all edits, safely <code>↺ Revert</code> individual fields, <code>↗ Inspect</code> their tabs, or save them as <strong>📸 Value Snapshots</strong> (supports one-shot Before snapshots, built-in presets, and auto-apply on load with banner undo). Open <strong>⚙️ Settings</strong> for persistent chart whitelist filtering, pre-export change review, and full browser storage backup/reset. The 11th scenario <strong>🎉 Special Date Event</strong> and unified photo album filters/CRUD are also ready.</p></div>", // [UI]
  "help.about.sec_game": "🎮 Game Overview",
  "help.about.sec_links": "🔗 Official Links — Game Creator ({creator})",
  "help.about.save_path_inline": "Default save path:",
  "help.about.disclaimer": "⚠️ Disclaimer & Rights Notice: This unofficial save editor is independently maintained for personal testing and backup use only, and is unaffiliated with the game creator (大アザラシ帝国). Always back up your original save before editing. It is built strictly by observing save files (JSON) generated during normal gameplay; no decompiling, reverse-engineering, or extraction of game files was performed, and no game assets (images, audio, scripts, etc.) are included or redistributed. For bugs in this editor or issues caused by edited saves, please open an issue on this project's GitHub rather than asking the game creator for support. Any request from the game creator to cease distribution or remove this tool will be complied with promptly.", // [UI]
  "help.changelog.current_badge": "Current",
  "help.changelog.older_toggle": "📜 Show Earlier Releases ({n})",
  "help.changelog.v4_5.title": "🌐 v4.5 — 5-Language Support, Titles Reference Note & Modular Changelog",
  "help.changelog.v4_5_html": `<li>Added <strong>Simplified Chinese &amp; Korean UI</strong>: expanded the editor to 5 languages (Traditional Chinese, Simplified Chinese, Japanese, English, Korean) with automatic browser language detection and localized recruit name pools.</li>
<li>Improved <strong>🏅 Titles &amp; Know-How Modal</strong>: added a reference notice for non-Japanese UIs explaining why original Japanese titles and skill names are retained to match Alpha ver 0.13 in-game screens (hover to view translations).</li>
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
  "help.link.dlsite_region_note": "※ In some regions, DLsite's regional restrictions may redirect this link to the homepage (Previous work ID: RJ01730150).",
  "help.changelog.v4_6.title": "v4.6 — Alpha ver 0.14 (Save v49) Rapid Compatibility Update (Details Ongoing)",
  "help.changelog.v4_6_html": "<li><strong>Rapid Compatibility Release</strong>: Prioritizes major ver 0.14 structural changes while keeping ver 0.13 backward compatibility. Unobserved axis values and finer mechanics remain under ongoing verification, with safe fallback preservation enabled to prevent data loss.</li><li><strong>Decoupled Titles &amp; Know-How</strong>: Supports <code>kokoroe_levels</code> (with automatic ver 0.13 <code>title_levels</code> fallback), covering 13 verified Know-How lines including new <code>date_hint</code> (Perceptive / Unspoken Bond) and <code>hypno_odd</code> (Suggestion Pro / Hypnotist), decoupled from title unlocks.</li><li><strong>Initial Resident 6-Axis &amp; Talent Refactor</strong>: Retired <code>favorite</code>, <code>futanari</code>, and 5 legacy behavior talents; introduced Trait/Situation Preferences, Pursuit Style, Relationship Style, Attitude Toward You, and Bed Style (uncataloged values auto-preserved), plus cross-version Blueprint conversion.</li><li><strong>Overview, Graph &amp; Job Broker Adaptation</strong>: Updated Live Status Board to Preferences / Target with <code>leaving / won / tossed</code> badges, auto-hid obsolete Favorite graph layer on ver 0.14 saves, and added Alpha ver 0.14 hiring-disabled notice &amp; updated archetype weights to Job Broker.</li><li><strong>Mood Threshold, Advanced &amp; History Fields</strong>: Synced low-mood affection-drop warnings to ver 0.14 <code>&lt; 40</code>, added <code>leaving / leave_grace_until / won / tossed</code> &amp; declined-prompt clearing to Advanced modals, and added unaware intimacy counts plus First Kiss/First Time location summaries to History.</li>",
  "help.changelog.v4_5_1.title": "v4.5.1 — Final ver 0.13 Stable: Display & Readability Settings (Aa) & Fluid Layout Polish", // [UI]
  "help.changelog.v4_5_1_html": "<li><strong>Display &amp; Readability (Aa)</strong>: Added a live toolbar popover for S/M (new 110% default)/L/XL font scaling, 3 UI densities (Compact/Normal/Cozy), and muted-text contrast boost with auto-save and viewport edge clamping.</li><li><strong>Multi-Language Layout &amp; Map Polish</strong>: Capped header chrome scaling to prevent wrapping in EN/JA/KO, locked Welcome Screen to a fluid 3-column grid, fixed nested-<code>em</code> input shrinking in comparison tables, and improved map typography proportions.</li>",
  "help.changelog.v4_7.title": "v4.7 — Pure ver 0.14+ Refactor, Upgraded Resident Randomizer & 5-Language Terminology Unification", // [UI]
  "help.changelog.v4_7_html": "<li><strong>Pure ver 0.14+ Focus &amp; Legacy Notice</strong>: Removed all dual-track <code>ver 0.13</code> code (<code>title_levels</code>, old 4 axes, Favorite, retired talents). Loading saves below <code>Save v49</code> shows a top banner linking to the <code>v4.5.1 Release</code> offline archive (one-way legacy Blueprint JSON import conversion is preserved).</li><li><strong>Upgraded Resident Randomizer &amp; Modal Refactor</strong>: Streamlined to 5 pure ver 0.14 archetypes (4 core + special High-Growth Potential) with tiered talent rolling and archetype-offset 4-stat variance. Extracted Add Resident into <code>modal_man_manage.js</code> and integrated <strong>🎲 Archetype Reroll</strong> into the preset modal (2-column diff preview, auto-roll on zero-diff open, close-safe preview cache).</li><li><strong>Heroine Sorting &amp; Scenario Polish</strong>: Aligned heroine innate talent ordering with in-game screens; retired the hardcoded 6-heroine \"Move All In\" macro (now 8 scenarios, deferring multi-heroine housing to the Map tab) and added cleanup for <code>leaving / ask_off / unaware_sex_count / won / tossed</code>.</li><li><strong>5-Language Terminology Unification</strong>: Unified labels across all 5 languages to <strong>Resident (房客 / 下宿人 / 하숙인)</strong> and <strong>Job Broker (職業介紹所 / 口入れ屋 / 직업소개소)</strong>, purging 77 retired keys.</li>", // [UI]
  "help.changelog.v4_8.title": "🚀 v4.8 — Save Stats Module, Rivalry & Trends 2.0, 12-Heroine UI & i18n Overhaul", // [UI]
  "help.changelog.v4_8_html": "<li><strong>Save Stats Module &amp; Rivalry/Trends 2.0</strong>: Extracted a 100% read-only save summary module and split Tab 0-5 into three focused views: <strong>⚔️ Rivalry &amp; Pace</strong> (Voluntary/All toggle, firsts, momentum, pace &amp; limits, male styles), <strong>🤰 Bloodline, Risk &amp; Dark</strong> (<code>pregnancy × danger_log</code> father cross-check, danger-day contraception summary, sortable body-part matrix, dark-side breakdown), and <strong>📈 Swimlane &amp; Trends</strong> (unified capsule swimlanes &amp; cross-save change logs).</li><li><strong>12-Heroine Ready Layouts &amp; UX Polish</strong>: Dynamic status board with smart pregnancy truncation; single-scroll sticky relation matrix; streamlined 4-layer SVG graph that reveals extreme same-sex ties on focus; Tab 1 inline compact relation list &amp; collapsible left sidebar; transposed heroine personality scale table with multi-key memory sorting.</li><li><strong>Draft Resident Manager, Dual-Mode Locks &amp; 9th Scenario</strong>: Added draft-based <strong>⚙️ Resident Manager</strong> (reorder, compact IDs, unsaved guard), 4-section fixed blueprint/reroll diff with conflict-free dual locks, 9th scenario <strong>🏠 Housing &amp; Cohabitation</strong>, redesigned Housing Manager modal, left-aligned <code>↺</code> revert buttons, and 7-type live numeric color tones.</li><li><strong>Orthogonal i18n Key Overhaul</strong>: Aligned all game-data keys with save structures (<code>titles.*</code>, <code>kokoroe.*</code>, <code>man.*</code>, <code>hero.*</code>, <code>side.*</code>, <code>item.*</code>, <code>map.*</code>), moved map icons to code, and consolidated into 33 clean sections with zero orphan keys.</li>", // [UI]
  "help.changelog.v4_8_1.title": "✨ v4.8.1 — Final ver 0.14 Stable: Live Risk Forecast, Pregnancy/Lover Macro Upgrades & Polish", // [UI]
  "help.changelog.v4_8_1_html": "<li><strong>Spoiler-Free Rivalry View &amp; Stationary Controls</strong>: Replaced top KPI cards with a compact alert badge on View 2; made Voluntary mode completely spoiler-free; moved efficiency and danger-day view switchers to fixed left-anchored control bars under headings and fixed an empty-list bug that disabled buttons.</li><li><strong>Ovulation Drug Support, Live Risk Forecast &amp; Alpha Whitelist</strong>: Added ovulation drug (<code>ovul</code> / <code>believed: normal</code>) support to pregnancy cross-checks; introduced <strong>🔮 Live Risk Forecast</strong> (combining fertility, drugs, defense/dev, and resident style) with a default Alpha Intimacy Whitelist (Reimu, Marisa, Sanae, Sakuya; auto-includes any heroine with real logs).</li><li><strong>Pregnancy State Machine &amp; Lover First-Time Macros</strong>: Upgraded Pregnancy macro with ovulation mode, 1x hidden unaware log (asleep/drunk), auto Day 7+ lactation, and <code>reveal</code>/<code>told</code> toggle (hidden when unknown); added optional First Kiss &amp; Condom First-Time presets (Gentle / Passionate) for untouched heroines in Establish Lovers; fixed stale applied-banner persistence across saves.</li><li><strong>Pregnancy Flags &amp; Status Alerts</strong>: Added <code>reveal</code> to Tab 1 pregnancy flags (renamed <code>told</code> to Pregnancy Told), exposed <code>conceived_how</code> / <code>thought</code> / <code>denied</code> / <code>puzzled</code> in Heroine Advanced modal, and added pending pregnancy disclosure alerts to the Tab 0 Live Status Board.</li>", // [UI]
  "help.changelog.v4_9.title": "✨ v4.9 — Trial ver 0.5 (Save v52) Full Support: 12 Heroines, 8-Zone 49-Room Map & Icon/Color Overhaul", // [UI]
  "help.changelog.v4_9_html": "<li><strong>Full 12-Heroine &amp; 19 Innate Talent Support</strong>: Added Yukari, Ran, Kasen, Keine, Mokou, and Meiling with calibrated palette colors, 12×12 default intimacy, daily incomes, 24 bi-directional favorite gifts, and 12 starter blueprints; added 6 new innate talents and 6 new personality tiers (<code>chastity: loose</code> fix &amp; 4-tier <code>libido</code>).</li><li><strong>Talent <code>arg</code> Preservation &amp; Cross-Pool Dedup</strong>: Preserves parameterized talents like Ran's <code>serves (arg: yukari)</code> across toggles, pills, and blueprints; deduplicates cross-pool starter talents (<code>motherly</code> / body sensitivities) without data loss.</li><li><strong>8-Zone 49-Room Map &amp; Icon Overhaul</strong>: Added Zone 8 <strong>🏯 Mayohiga</strong> (4 rooms) plus 4 new rooms across Human Village, Hakurei Shrine, and Scarlet Devil Mansion; unified icons to Row House <code>🛖</code>, Mansion <code>🏠</code>, Mayohiga <code>🏯</code>, and Resident Manager <code>🛎️</code>.</li><li><strong>Save v52 Alignment &amp; Clean Rules</strong>: Promoted support baseline to <code>Save v52</code> (<code>Trial ver 0.5</code>) with archive links for legacy Alpha saves (<code>v4.8.1</code> / <code>v4.5.1</code>); removed deprecated <code>ap_free / stamina_free / judge</code> rules, made <code>flags.unpaid_today</code> lazy-write, added <code>home_room</code> &amp; <code>sides.*.met</code> in Advanced modal, and updated save path &amp; Ci-en Trial link.</li>", // [UI]
  "help.changelog.v4_9_1.title": "✨ v4.9.1 — Auto Danger-Day Formula, Taste Match Preview, Map Locks & Starter Boost Overhaul", // [UI]
  "help.changelog.v4_9_1_html": "<li><strong>Auto Danger-Day Formula, Phase Randomizer &amp; Early-Pregnancy Hints</strong>: Replaced manual calibration with a verified auto formula (<code>🌙 Auto</code> ⇄ <code>🧭 Manual</code>), added 3 phase randomizers (Random / Even Shuffle / Stagger 4) plus per-heroine <code>💊</code> ovulation drug toggles (auto-locked during pregnancy), and shows <code>🔥</code> on danger days during the unnoticed first 7 days of pregnancy.</li><li><strong>Streamlined Live Status Board &amp; Shared Live-World Engine</strong>: Extracted a shared live-status engine reused by Overview &amp; Map; merged the Drunk/Drugs column (hiding sober, separating 3-tier drunk warm tones from cool purple drug badges) and split recent intel into a compact rightmost <code>🕵️</code> unread-count column; location buttons now show <code>🔒</code> lock state &amp; sight tooltips with clickable <code>💕 Sex</code> (<code>!</code> if crowded), <code>☕ Date</code> (accurate live state), and 2-tier <code>👥</code>/<code>🚪</code> Alone badges, plus Night Stroll (<code>🌌</code>) detection.</li><li><strong>Resident Taste Match Estimation &amp; Live Previews</strong>: Unified trait-OR-situation matching with 4-tier borders and sorting across Tab 0 Status &amp; Relation Matrix (new <code>💘 Taste</code> toggle), Tab 1 Heroines, and Tab 2 Design/Recruits live previews; moved <code>natural_ntr</code> into the Resident Design table &amp; modal.</li><li><strong>SVG Graph, Map Lock Manager &amp; Scenario Macro Overhaul</strong>: Added an independent <code>💗 Development</code> graph layer, arc-length ellipse circle layout, and 2-tier negative Resident-to-PC lightning edges; added 49-room sight/lockable/default-home constants with 23-room <code>🔒/🔓</code> lock toggles, Unlock All, and home/moved-out labels; upgraded Accepted Harem with mutual intimacy sync and rebuilt Starter Boost with expand-to-enable panels (native <code>E–S</code> rank sync + optional AP override + shop-cap tools/drugs/consumables/gifts).</li><li><strong>Intel Jump, Action Labels &amp; Polish</strong>: Fixed the Intel modal jump to Intel &amp; Rumors with holder pre-selection; added <code>oral</code>/<code>cunni</code> act labels, pregnancy <code>alone</code>/<code>candidates</code> badges, <code>meal</code>/<code>feed</code> drug log channels, and <code>actor: \"solo\"</code> localization; applied the Trial whitelist to body-part matrices and unified labels to \"Advanced Items\".</li>", // [UI]
  "help.changelog.v4_9_2.title": "🛠️ v4.9.2 — Full-Codebase Stabilization, Exact Save v52 Alignment, Zero Silent Pollution & 10th Scenario (Depart Resident)",
  "help.changelog.v4_9_2_html": "<li><strong>Zero Silent Save Pollution &amp; Full-Codebase Bugfixes</strong>: Converted assets, advanced modals, character editor (<code>man.affection</code> / <code>unpaid_today</code>), history audit, and orbs/photos to <strong>lazy writes</strong> so browsing clean saves never injects empty arrays or zero keys. Fixed button deadlocks in Save Diff / external orbs empty states, infinite help-tab DOM nesting, and stale modal closures.</li><li><strong>Two-Stage Resident Departure &amp; Unified Housing Layer</strong>: Implemented verified <strong>🛖 Move to Nagaya ⇄ 🏠 Invite to Mansion</strong> (preserving <code>left_manor</code>) and the 10th scenario <strong>🚪 Depart Resident</strong> (sets <code>gone: true</code>, transitions lovers to <code>ex / faded</code> with <code>reclaim = 5</code>, clears hostility, preserves shared-room heroines' <code>own_rooms</code>). Added dirty-undo warnings for macros and Rank-A title reconciliation when clearing estate upgrades.</li><li><strong>Analytics Engine &amp; Rivalry 2.0 Alignment</strong>: Aggregated protagonist <code>pc</code> arena acts from <code>pc.recent_log</code> (inserted), preserved awake-consensual drunk sessions in Voluntary momentum, fixed sleep-drug (<code>pack.noncon.sleep_drug</code>) and <code>chastity: loose</code> risk scoring, added <code>very_sensitive</code> / <code>dull</code> to body-parts matrix, masked Voluntary faints as <code>—</code>, unified all 3 Trial whitelist toggles, and kept departed residents in trend graphs.</li><li><strong>Consistent Controls &amp; Modular Split</strong>: Replaced unreliable double-clicks with single-click focus + card edit (SVG graph) and legend <code>🎯</code> Solo buttons (trend chart). Upgraded Save Diff with two-way removal detection, cross-run write-back guard, and IME-safe live search; added <code>pregnancy.alone</code> and one-way residual ovul clearing; split UI into <code>modal_blueprint.js</code> with unified <code>escapeHtml()</code> and session-reset hooks.</li>",
  "help.changelog.v4_9_4.title": "✨ v4.9.4 — Trial ver 0.51 Support, Accurate Pregnancy & Departure Scenarios, 15th Title & Official Text Proofing", // [UI]
  "help.changelog.v4_9_4_html": "<li><strong>🆕 Trial ver 0.51 (Save v52) Support</strong>: Confirmed full backward compatibility with <code>ver 0.51</code> saves, synced new status fields during resident management and full Pure Reset, and updated version badges across the editor to <code>ver 0.5 / 0.51</code>.</li><li><strong>🤰 Improved Pregnancy Scenario &amp; Father Forecast</strong>: For pregnancies under 7 days, conflicting unprotected records around conception are now rewritten as protected (condom used) instead of deleted, preserving past history without inflating intimacy counts; pregnancies at 7+ days leave other partners' records untouched. Also synced disclosure and lover-promotion states, and updated Bloodline Analytics to include pull-out records with a tighter forecast window matching in-game checks.</li><li><strong>🚪 Accurate Resident Departure Scenario</strong>: Heroines in Quarrel or Wavering relationships now transition alongside Lovers to Ex (Faded) upon departure while clearing public-lover flags and leftover states; Submissive relationships remain unchanged, and rivalry/reclaim updates apply only when she has another active lover.</li><li><strong>🏅 15th Title &amp; 4-Language In-Game Text Proofing</strong>: Added the 15th title \"Hypnotist\", cleaned up redundant legacy Japanese hover tooltips in the Titles &amp; Know-How modal, and finished 4-language official text proofing for all titles, Know-How entries (including Extra), and acquired heroine talents.</li>", // [UI]
  "help.changelog.v4_9_3.title": "🚀 v4.9.3 — Session Changes Review, Value Snapshots & Auto-Apply, Special Date Event Scenario, Unified Photo Album & Settings Center",
  "help.changelog.v4_9_3_html": "<li><strong>📋 Session Changes Review &amp; Safe Single-Item Revert</strong>: Added <code>📋 Changes (N)</code> to the top toolbar with a two-tier diff engine that collapses added residents, symmetric intimacy pairs, and set arrays. Includes 7 category filters, IME-safe search, pruning-aware <code>↺ Revert</code>, precision <code>↗ Inspect</code> routing, and an export preview note for <code>$.content.men</code>.</li><li><strong>📸 Value Snapshots &amp; Auto-Apply on Load</strong>: Save Before (defaults to <code>1× One-shot</code>) or After snapshots directly from Changes Review, or capture 4 built-in presets. Supports item-level preview &amp; pick, top-to-bottom multi-snapshot ordering, and 3 auto-apply modes (Banner + Undo / Confirm Modal / Silent), safely skipping missing characters and blocking high-coupling keys.</li><li><strong>🎉 Special Date Events, Unified Photo Album &amp; Save Data Parity</strong>: Added the Special Date Events modal (today's active event locked, future schedule cancellation, banquet residue cleanup) and the 11th scenario <strong>🎉 Special Date Event</strong> (Shop Sale / Banquet / Restless Heat Day dawn <code>lust +20</code>). Unified <code>pc.photos</code> and <code>pc.spy_shots</code> with 4-source multi-filters, batch checkbox deletion, and an Add/Edit modal. Added <code>distrust</code> talent, <code>tea</code> drug route, <code>force</code> intel kind, and 4 Extra Know-How overrides (<code>ap_free</code>, <code>stamina_free</code>, mutually exclusive <code>judge_success</code>⇄<code>judge_fail</code>).</li><li><strong>📅 Bidirectional Date Conflicts, Pregnancy Macro Polish &amp; ⚙️ Settings Center</strong>: Upgraded Date Plans with All-Save scope, bidirectional slot-conflict warnings, and a <code>📍 Date Spots History</code> panel. Upgraded Pregnancy Macro to 0–13 days with strict bidirectional sync to Conceived Day, pre-start negative day support, and non-danger cycle alerts. Added a dedicated <strong>⚙️ Settings Center</strong> (persistent chart whitelist, pre-export review toggle, full <code>localStorage</code> backup/restore, and 4-tier reset) and removed accidental jumps on taste/live status tags.</li>",
  "help.about.dev_status_html": "<strong>Development &amp; Update Status</strong>: This save editor is still under active development. Since many in-game mechanics have not yet been experienced firsthand, some features may be incomplete and UI labels may differ slightly from in-game text (hover over field labels to inspect raw JSON key names). Maintained as a hobby project with <strong>irregular updates</strong>—if you encounter editor bugs or notice wording that differs from the game, feel free to share screenshots or in-game text via GitHub Issues below.", // [UI]
  "help.about.legacy_label": "To edit legacy saves from earlier game versions, download the matching offline archive on GitHub:", // [UI]
  "help.about.maintainer_line_html": "Current Build: <code>{ver}</code> | Tool Maintainer: <strong>{author}</strong> (Independent third-party project, not the game creator)", // [UI]
  "help.about.sec_tool": "🛠️ About This Save Editor", // [UI]
  "help.about.sec_versions": "📦 Version Compatibility & Legacy Archives", // [UI]
  "help.about.ver_current_html": "This build (<code>{ver}</code>) is dedicated to Trial <strong>ver 0.5 / 0.51</strong> (<code>Save v52</code>). Loading older or newer save versions automatically displays a compatibility banner at the top.", // [UI]
  "help.link.github_issues": "🐛 Report Bug / Feedback (Issues)", // [UI]
  "help.link.github_releases": "📦 View All GitHub Releases", // [UI]
  "help.link.github_repo": "💻 GitHub Repository" // [UI]
};
