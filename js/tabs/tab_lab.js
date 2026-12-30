// === 主分頁「🧪 實驗與情境」（tab_lab.js）：🎬 情境設定 ＋ 🔬 實機測試沙盒（工具 A JSON 探針 / 工具 B 未知新鍵偵察器） ===

let _labProbePath = 'flags';
let _labProbeDraft = '';
let _labProbeDraftPath = '';
let _labProbeStatus = null; // { kind: 'ok'|'err', msg: string }
let _labUnknownScope = 'ALL';
let _labUnknownQuery = '';
let _labCopyBusy = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _labProbePath = 'flags';
    _labProbeDraft = '';
    _labProbeDraftPath = '';
    _labProbeStatus = null;
    _labUnknownScope = 'ALL';
    _labUnknownQuery = '';
  });
}

function _labL(key, fallback, vars = null) {
  if (typeof L === 'function') {
    const val = L(key, vars);
    if (val && val !== key) return val;
  }
  let out = String(fallback || '');
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replaceAll(`{${k}}`, String(v));
    });
  }
  return out;
}

// 供 main.js 與 Batch 4 設定中心連動：決定是否顯示「🔬 實機測試沙盒」子頁（開發期預設開啟）
function isLabSandboxEnabled() {
  if (typeof loadEditorGlobalPrefs === 'function') {
    const prefs = loadEditorGlobalPrefs();
    if (prefs && typeof prefs.showLabSandbox === 'boolean') {
      return prefs.showLabSandbox;
    }
  }
  return true;
}

// Save v54 已知鍵白名單（源自 Save Schema DB 實檔驗證基準，向下相容 v52 舊檔供未知新鍵偵察器使用）
const LAB_V52_KNOWN_KEYS = {
  root: new Set(["achievements", "ap", "content", "day", "demo", "ends", "ends_track", "escort", "estate", "flags", "heroines", "intimacy", "kokoroe_levels", "locks", "log", "log_refused", "men", "men_log", "men_seq", "mod_vars", "ongoing_sex", "orb_seq", "orbs", "own_rooms", "pack", "pc", "peaks", "pending", "rng_seed", "rng_state", "rules", "run_records", "saved_at", "scene", "sightings", "slot", "status_unread", "summary", "tick", "title_unread", "titles_open", "version"]),
  pc: new Set(["alone_until_tick", "art", "ate_slot", "bathed_day", "build", "charm", "companion", "companion_by", "companion_mode", "condoms", "cum_speed", "date_plans", "drink_all_day", "drug_log", "exp_past", "items", "knowledge", "money", "name", "numb_feed", "photos", "recent_log", "reputation", "room", "searched_rooms", "size", "skill", "skip_days", "spy_cameras", "spy_shots", "stamina", "stamina_day", "stamina_max", "stay_room", "steal_trail", "stealth", "talents", "title", "train_carry", "walked", "work_helped"]),
  flags: new Set(["banquet_guests", "banquet_line_day", "bath_turns", "brag_day", "donated_day", "girls_talk_day", "guide", "incense", "late_visit_wait", "loop", "meal_join_slot", "morning_stayers", "next_event", "orb_seq", "routine_seen", "rumors_today", "scheme_seen", "seduce", "start_relations", "stayed_with_pc", "text_days", "today_event", "town_rumors", "unpaid", "unpaid_today", "used_condoms"]),
  rules: new Set(["difficulty", "orb_days"]),
  heroine: new Set(["advance_ok_slot", "advance_refused_slot", "approach_days", "approach_slot", "ask_invite", "ask_off", "belly_day", "called_arrived", "called_man", "called_to_man", "came_line_day", "came_to_pc", "caught_slot", "chat_shown_slot", "chat_with_slot", "cuddle_visit", "date_walked_day", "dates", "dismissed_slot", "exp_past", "favorites_known", "first_breakfast_day", "forced", "forced_by", "friend_moment_day", "friend_moments", "gift_day", "hold_back_day", "home_room", "id", "invite_eased", "invite_refused_day", "invited_slot", "jealous_clung_day", "knocked_slot", "knowledge", "lean_day", "leave_grace_until", "leaving", "left_behind_slot", "left_stay_slot", "lend_no_show_man", "loan_accepted", "loan_broken", "lodge_with", "makeup_refused_slot", "man_follow", "mods_shown", "money", "night_doorstep", "night_invite", "night_welcomed", "offer_slot", "owed", "pack", "picked_in_slot", "rebuffed_slot", "refused", "repeat", "resident_reason", "resident_since", "rivalry_slot", "room", "self", "send_to_man", "sent_to_man", "she_kisses_today", "sides", "slept_together_day", "stay_home_day", "stay_room", "taken_swayed", "talent_ask", "talent_counts", "talents", "tick_line_slot", "traits", "visit_slots_today", "visited_pc_slot", "want_visit", "woken_annoyed_slot"]),
  heroineSelf: new Set(["aroused_day", "arrive_greet_slot", "asleep", "assaulted_by", "assaulted_days", "bathed_day", "bathing_home", "birth_days", "body_lean", "child_talk_day", "children", "clothing", "company_today", "cum_left", "cum_left_seen", "cycle_phase", "danger_log", "date_wait", "drugs", "drunk", "drunk_asleep", "fertility", "first_partner", "heartbroken_days", "home_bath", "last_sex", "loneliness", "lust", "mark", "mark_seen", "met_today", "mumbled_slot", "parts", "parts_carry", "pregnancy", "pushed_day", "report_due", "report_visit", "routine_woke", "sexlog", "sleep_trace_day", "sleep_trace_drunk", "sleepless", "sleepless_met", "solo", "solo_checked", "spite_days", "stat_locks", "stay_drunk_day", "stay_unaware_day", "undressed_from", "undressed_room", "undressed_seen_by"]),
  heroineSide: new Set(["accept_how", "accepted", "acts", "advance_refused", "affection", "affection_carry", "apologized_day", "approach_days", "atone_days", "avoid_until", "best_sex", "broke_promise", "broken_promise", "carried", "cheat_confronted", "cheat_count", "cheat_days", "cheat_ok", "cheat_open", "coerced_from", "confess_failed_day", "confront", "confront_also", "confront_cause", "confront_lied", "confront_no_dodge", "confront_other", "confront_source", "confronted", "consensual_count", "consulted", "cooled", "creampie_count", "date_asked_day", "date_at_lover", "date_count", "debt", "denied", "dev", "disdain", "dodged", "ex_reason", "explain_days", "explain_other", "faint_count", "farewell", "farewell_pleaded", "femboy_met", "foul", "friend_moment_day", "friend_moments", "friend_sex", "good_morning_day", "great_day", "hate_apology_day", "hate_sex", "hate_tier", "how", "how_day", "hypno_quarrel_day", "invites", "is_public", "jealous_days", "keep_man", "kissed", "last_cheat_day", "last_dumped", "last_met_day", "last_pct", "last_satisfaction", "lend_day", "lend_level", "low_mood_days", "man_ok", "man_sex_at_lover", "max_satisfaction", "met", "met_slots_today", "mood", "mood_block_days", "promise_broken_day", "push_down_refused_day", "pushed_day", "recent_sex", "rel_sex_base", "relation", "remark", "remark_force", "remark_kind", "remark_man", "remark_other", "remark_shared", "remembered_assaults", "remembered_coercions", "repelled_day", "scene_carry", "self_confessed", "sex_count", "she_kisses", "since_day", "stolen_by", "stolen_day", "stood_up_day", "sulk", "surpass_count", "suspect", "talked", "tiff_day", "together_count", "told_seen", "trio_with", "two_confronted", "unaware_sex_count", "visited_slot", "visits", "vow", "vow_broken", "was_lover", "waver_to"]),
  man: new Set(["affection", "apology_tried", "art", "axes", "charm", "court_slot", "cum_speed", "date_asked_day", "date_now", "date_plans", "drunk", "exp_past", "gave_up", "gift_day", "gift_today", "gift_today_day", "gone", "hands_off", "hostility", "idle_day", "idle_n", "idle_noted", "idle_slots", "initiative", "knowledge", "left_manor", "letter", "line_shown", "lust", "money", "mood", "name", "natural_ntr", "night_visitor", "numbed_day", "owed", "own_room", "pack", "pattern", "peeped_slot", "plied", "plying", "plying_seen", "plying_visit", "power", "propose_day", "propose_stamp", "recent_log", "reclaim", "refused_steps", "reputation", "room", "searched", "sedated", "sexlog", "short", "since_day", "size", "skill", "stamina_day", "stat_locks", "stay_room", "stealth", "steer", "steps", "stolen", "talents", "talk_day", "talk_n", "target", "tell", "today", "today_day", "tossed", "train_at", "train_carry", "trained", "turns", "vitality", "voice_heard", "won", "work_at", "work_helped", "worked"])
};

const LAB_FORBIDDEN_SEGMENTS = new Set(['__proto__', 'prototype', 'constructor']);

function _parseLabPath(rawPath) {
  const clean = String(rawPath || '').trim().replace(/^\$\.?/, '').replace(/^\.+|\.+$/g, '');
  if (!clean) return { ok: true, segments: [] };
  const segs = clean.split('.').map(s => s.trim()).filter(Boolean);
  if (segs.some(s => LAB_FORBIDDEN_SEGMENTS.has(s))) {
    return { ok: false, error: '路徑包含禁止存取之原型鍵名。', segments: [] };
  }
  return { ok: true, segments: segs };
}

function _readLabPath(root, segments) {
  if (!root || typeof root !== 'object') return { exists: false, value: undefined };
  let cur = root;
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (cur === null || cur === undefined || typeof cur !== 'object') {
      return { exists: false, value: undefined };
    }
    if (Array.isArray(cur)) {
      const idx = Number(seg);
      if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length) {
        return { exists: false, value: undefined };
      }
      cur = cur[idx];
    } else {
      if (!Object.prototype.hasOwnProperty.call(cur, seg)) {
        return { exists: false, value: undefined };
      }
      cur = cur[seg];
    }
  }
  return { exists: true, value: cur };
}

function _writeLabPath(root, segments, nextVal) {
  if (!root || typeof root !== 'object' || segments.length === 0) {
    return { ok: false, error: '不可直接覆寫整個存檔根物件，請指定至少一層路徑鍵名。' };
  }
  let cur = root;
  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i];
    if (Array.isArray(cur)) {
      const idx = Number(seg);
      if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length || typeof cur[idx] !== 'object' || cur[idx] === null) {
        return { ok: false, error: `陣列索引「${seg}」無效或對應元素不是物件。` };
      }
      cur = cur[idx];
    } else {
      if (cur[seg] === undefined || cur[seg] === null) {
        cur[seg] = {};
      } else if (typeof cur[seg] !== 'object') {
        return { ok: false, error: `中繼路徑「${seg}」目前為純值（${typeof cur[seg]}），無法向下寫入子鍵。` };
      }
      cur = cur[seg];
    }
  }
  const leaf = segments[segments.length - 1];
  if (Array.isArray(cur)) {
    const idx = Number(leaf);
    if (!Number.isInteger(idx) || idx < 0 || idx > cur.length) {
      return { ok: false, error: `陣列目標索引「${leaf}」超出範圍（0～${cur.length}）。` };
    }
    cur[idx] = nextVal;
  } else {
    cur[leaf] = nextVal;
  }
  return { ok: true };
}

function _deleteLabPath(root, segments) {
  if (!root || typeof root !== 'object' || segments.length === 0) {
    return { ok: false, error: '請指定要刪除的具體鍵名路徑。' };
  }
  let cur = root;
  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i];
    if (cur === null || cur === undefined || typeof cur !== 'object') {
      return { ok: false, error: '目標路徑不存在。' };
    }
    cur = Array.isArray(cur) ? cur[Number(seg)] : cur[seg];
  }
  if (cur === null || cur === undefined || typeof cur !== 'object') {
    return { ok: false, error: '目標路徑不存在。' };
  }
  const leaf = segments[segments.length - 1];
  if (Array.isArray(cur)) {
    const idx = Number(leaf);
    if (!Number.isInteger(idx) || idx < 0 || idx >= cur.length) {
      return { ok: false, error: '陣列索引不存在。' };
    }
    cur.splice(idx, 1);
    return { ok: true };
  }
  if (!Object.prototype.hasOwnProperty.call(cur, leaf)) {
    return { ok: false, error: '目標鍵名目前不存在於存檔中。' };
  }
  delete cur[leaf];
  return { ok: true };
}

function _describeJsValType(val) {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (Array.isArray(val)) return `array(${val.length})`;
  if (typeof val === 'object') return `object(${Object.keys(val).length})`;
  return typeof val;
}

function _briefJsonPreview(val, maxLen = 110) {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (typeof val === 'string') {
    const s = JSON.stringify(val);
    return s.length > maxLen ? s.slice(0, maxLen) + '…' : s;
  }
  if (typeof val !== 'object') return String(val);
  try {
    const s = JSON.stringify(val);
    return s.length > maxLen ? s.slice(0, maxLen) + '…' : s;
  } catch (_) {
    return '[Object]';
  }
}

function _copyLabTextSafe(text, btnEl) {
  if (_labCopyBusy) return;
  _labCopyBusy = true;
  const origTxt = btnEl ? btnEl.textContent : '';
  const done = (ok) => {
    if (btnEl) {
      btnEl.textContent = ok ? '✅ 已複製' : '❌ 複製失敗';
      setTimeout(() => {
        btnEl.textContent = origTxt;
        _labCopyBusy = false;
      }, 1100);
    } else {
      _labCopyBusy = false;
    }
  };
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(() => done(true)).catch(() => done(false));
  } else {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed; left:-9999px; top:0;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      done(Boolean(ok));
    } catch (_) {
      done(false);
    }
  }
}

// ==========================================
// 未知新鍵偵察器核心掃描（100% 純唯讀、零存檔汙染）
// ==========================================
function scanSaveUnknownNewKeys(root = saveData) {
  const findings = [];
  if (!root || typeof root !== 'object') return findings;

  const pushFinding = (scope, path, keyName, val) => {
    findings.push({
      scope,
      path,
      keyName,
      valType: _describeJsValType(val),
      preview: _briefJsonPreview(val, 130)
    });
  };

  // 1) 頂層未知鍵
  Object.keys(root).forEach(k => {
    if (!LAB_V52_KNOWN_KEYS.root.has(k)) {
      pushFinding('root', k, k, root[k]);
    }
  });

  // 2) 非空 mod_vars（正式版 MOD 變數特別回報）
  if (root.mod_vars && typeof root.mod_vars === 'object' && !Array.isArray(root.mod_vars)) {
    Object.keys(root.mod_vars).forEach(mk => {
      pushFinding('mod_vars', `mod_vars.${mk}`, mk, root.mod_vars[mk]);
    });
  }

  // 3) pc 未知鍵
  if (root.pc && typeof root.pc === 'object') {
    Object.keys(root.pc).forEach(k => {
      if (!LAB_V52_KNOWN_KEYS.pc.has(k)) {
        pushFinding('pc', `pc.${k}`, k, root.pc[k]);
      }
    });
  }

  // 4) flags 未知鍵
  if (root.flags && typeof root.flags === 'object') {
    Object.keys(root.flags).forEach(k => {
      if (!LAB_V52_KNOWN_KEYS.flags.has(k)) {
        pushFinding('flags', `flags.${k}`, k, root.flags[k]);
      }
    });
  }

  // 5) rules 未知鍵
  if (root.rules && typeof root.rules === 'object') {
    Object.keys(root.rules).forEach(k => {
      if (!LAB_V52_KNOWN_KEYS.rules.has(k)) {
        pushFinding('rules', `rules.${k}`, k, root.rules[k]);
      }
    });
  }

  // 6) heroines（含未知新女角 ID、heroine / self / sides.* 未知鍵）
  if (root.heroines && typeof root.heroines === 'object') {
    Object.entries(root.heroines).forEach(([hKey, hObj]) => {
      if (typeof isKnownHeroineId === 'function' && !isKnownHeroineId(hKey)) {
        pushFinding('new_heroine', `heroines.${hKey}`, hKey, { id: hObj?.id || hKey, room: hObj?.room || '' });
      }
      if (!hObj || typeof hObj !== 'object') return;
      Object.keys(hObj).forEach(k => {
        if (!LAB_V52_KNOWN_KEYS.heroine.has(k)) {
          pushFinding('heroine', `heroines.${hKey}.${k}`, k, hObj[k]);
        }
      });
      if (hObj.self && typeof hObj.self === 'object') {
        Object.keys(hObj.self).forEach(k => {
          if (!LAB_V52_KNOWN_KEYS.heroineSelf.has(k)) {
            pushFinding('heroine_self', `heroines.${hKey}.self.${k}`, k, hObj.self[k]);
          }
        });
      }
      if (hObj.sides && typeof hObj.sides === 'object') {
        Object.entries(hObj.sides).forEach(([actorId, sideObj]) => {
          if (!sideObj || typeof sideObj !== 'object') return;
          Object.keys(sideObj).forEach(k => {
            if (!LAB_V52_KNOWN_KEYS.heroineSide.has(k)) {
              pushFinding('heroine_side', `heroines.${hKey}.sides.${actorId}.${k}`, k, sideObj[k]);
            }
          });
        });
      }
    });
  }

  // 7) men.* 未知鍵
  if (root.men && typeof root.men === 'object') {
    Object.entries(root.men).forEach(([mKey, mObj]) => {
      if (!mObj || typeof mObj !== 'object') return;
      Object.keys(mObj).forEach(k => {
        if (!LAB_V52_KNOWN_KEYS.man.has(k)) {
          pushFinding('man', `men.${mKey}.${k}`, k, mObj[k]);
        }
      });
    });
  }

  return findings;
}

// ==========================================
// 主分頁「🧪 實驗與情境」總路由入口
// ==========================================
function renderLabTab(area) {
  if (!saveData) return;
  const allowSandbox = isLabSandboxEnabled();
  if (currentSubTab === 'lab_sandbox' && allowSandbox) {
    renderLabSandboxTab(area);
    return;
  }
  if (typeof renderScenariosTab === 'function') {
    renderScenariosTab(area);
  } else if (typeof renderScenarioMacrosTab === 'function') {
    renderScenarioMacrosTab(area);
  }
}

// ==========================================
// 子分頁 2：🔬 實機測試沙盒（工具 A / B；原工具 C 已升格至「💕 親密與懷孕 ➔ 懷孕與危險日管理」）
// ==========================================
function renderLabSandboxTab(area) {
  const wrap = document.createElement('div');
  wrap.className = 'lab-sandbox-wrap';

  // 頂部實驗提示條
  const banner = document.createElement('div');
  banner.className = 'changes-preview-note';
  banner.style.marginBottom = '14px';
  const bTitle = document.createElement('strong');
  bTitle.textContent = _labL('lab.sandbox.banner_title', '🔬 實機測試沙盒（開發與實驗工坊）');
  const bDesc = document.createElement('span');
  bDesc.textContent = _labL(
    'lab.sandbox.banner_desc',
    '純瀏覽零存檔汙染；本區與全站進階／實驗項目的中文名稱與說明部分係依存檔結構推估，可能與遊戲實際作用略有出入，修改未驗證數值前建議保留存檔備份。凡於此頁執行的實驗寫入皆可於「📋 本次異動確認」單項 ↺ 還原。'
  );
  banner.append(bTitle, document.createTextNode('：'), bDesc);
  wrap.appendChild(banner);

  // 工具 A：JSON 路徑即時探針與安全實驗寫入
  wrap.appendChild(_buildLabJsonProbeCard());

  // 工具 B：未知新鍵偵察器（Save v52 基準比對）
  wrap.appendChild(_buildLabUnknownKeysCard());

  area.appendChild(wrap);
}

// ------------------------------------------
// 工具 A：🔍 JSON 路徑即時探針與安全實驗寫入
// ------------------------------------------
function _buildLabJsonProbeCard() {
  const card = document.createElement('div');
  card.className = 'card lab-tool-card';

  const h3 = document.createElement('h3');
  const h3Txt = document.createElement('span');
  h3Txt.textContent = _labL('lab.probe.title', '🔍 工具 A：JSON 路徑即時探針與安全實驗寫入');
  h3.appendChild(h3Txt);
  card.appendChild(h3);

  const firstHero = (typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys()[0] : '') || 'reimu';
  const presets = [
    { lbl: 'mod_vars', path: 'mod_vars' },
    { lbl: 'flags', path: 'flags' },
    { lbl: 'rules', path: 'rules' },
    { lbl: 'pack.noncon', path: 'pack.noncon' },
    { lbl: 'ongoing_sex', path: 'ongoing_sex' },
    { lbl: 'pc.companion', path: 'pc.companion' },
    { lbl: `${firstHero}.pack.noncon`, path: `heroines.${firstHero}.pack.noncon` },
    { lbl: `${firstHero}.leaving`, path: `heroines.${firstHero}.leaving` },
    { lbl: 'content', path: 'content' }
  ];

  // 路徑輸入列（獨立不重繪整頁，維持 IME 焦點）
  const ctrlRow = document.createElement('div');
  ctrlRow.className = 'lab-probe-bar';

  const pathInp = document.createElement('input');
  pathInp.type = 'text';
  pathInp.className = 'lab-probe-input';
  pathInp.value = _labProbePath;
  pathInp.placeholder = _labL('lab.probe.path_ph', '輸入存檔路徑（例：heroines.reimu.pack.noncon、flags.today_event、mod_vars）');

  const inspectBtn = document.createElement('button');
  inspectBtn.type = 'button';
  inspectBtn.className = 'small-btn info-btn';
  inspectBtn.textContent = _labL('lab.probe.btn_inspect', '🔍 探測');

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'small-btn secondary';
  copyBtn.textContent = _labL('lab.probe.btn_copy', '📋 複製 JSON');

  ctrlRow.append(pathInp, inspectBtn, copyBtn);
  card.appendChild(ctrlRow);

  // 快捷路徑膠囊列
  const presetRow = document.createElement('div');
  presetRow.className = 'pill-group lab-preset-pills';
  presets.forEach(pr => {
    const p = document.createElement('span');
    p.className = 'pill';
    p.textContent = pr.lbl;
    p.title = pr.path;
    p.onclick = () => {
      _labProbePath = pr.path;
      pathInp.value = pr.path;
      _labProbeStatus = null;
      renderProbeResultOnly();
    };
    presetRow.appendChild(p);
  });
  card.appendChild(presetRow);

  // 獨立結果容器
  const resultHost = document.createElement('div');
  card.appendChild(resultHost);

  const renderProbeResultOnly = () => {
    resultHost.innerHTML = '';
    const parsedPath = _parseLabPath(_labProbePath);
    if (!parsedPath.ok) {
      const err = document.createElement('div');
      err.className = 'mini-tag warn';
      err.textContent = `❌ ${parsedPath.error}`;
      resultHost.appendChild(err);
      return;
    }

    const res = _readLabPath(saveData, parsedPath.segments);
    const pretty = res.exists ? JSON.stringify(res.value, null, 2) : 'undefined（此路徑目前不存在於存檔中）';
    const pathDisplay = parsedPath.segments.length > 0 ? `$.${parsedPath.segments.join('.')}` : '$ (root)';

    const metaRow = document.createElement('div');
    metaRow.className = 'lab-probe-meta';

    const pCode = document.createElement('code');
    pCode.style.color = '#89b4fa';
    pCode.textContent = pathDisplay;

    const stTag = document.createElement('span');
    stTag.className = `mini-tag ${res.exists ? 'info' : 'warn'}`;
    stTag.textContent = res.exists
      ? `✓ 存在 · ${_describeJsValType(res.value)}`
      : '⚠️ 不存在（唯讀未寫入）';

    metaRow.append(pCode, stTag);
    if (_labProbeStatus) {
      const msgTag = document.createElement('span');
      msgTag.className = `mini-tag ${_labProbeStatus.kind === 'ok' ? 'info' : 'warn'}`;
      msgTag.textContent = _labProbeStatus.msg;
      metaRow.appendChild(msgTag);
    }
    resultHost.appendChild(metaRow);

    const pre = document.createElement('pre');
    pre.className = 'lab-probe-pre';
    pre.textContent = pretty.length > 40000
      ? pretty.slice(0, 40000) + `\n...（已截斷顯示，完整長度 ${pretty.length.toLocaleString()} 字元）`
      : pretty;
    resultHost.appendChild(pre);

    copyBtn.disabled = !res.exists;
    copyBtn.onclick = () => _copyLabTextSafe(pretty, copyBtn);

    // 可折疊實驗寫入／刪除面板（預設收合防誤觸）
    if (parsedPath.segments.length > 0) {
      const det = document.createElement('details');
      det.className = 'lab-write-details';
      const sumEl = document.createElement('summary');
      sumEl.textContent = _labL('lab.probe.write_summary', '✏️ 實驗性寫入／刪除此路徑（會計入 📋 本次異動確認並可 ↺ 還原）');
      det.appendChild(sumEl);

      const inner = document.createElement('div');
      inner.style.marginTop = '8px';

      const ta = document.createElement('textarea');
      ta.className = 'lab-probe-ta';
      ta.rows = 4;
      if (_labProbeDraftPath !== _labProbePath) {
        _labProbeDraft = res.exists ? JSON.stringify(res.value, null, 2) : 'true';
        _labProbeDraftPath = _labProbePath;
      }
      ta.value = _labProbeDraft;
      ta.placeholder = '輸入合法 JSON 值（例：true、123、"hello"、{"key": 1}、[]）';
      ta.oninput = (e) => { _labProbeDraft = e.target.value; };

      const wBtns = document.createElement('div');
      wBtns.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;';

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'small-btn green-btn';
      applyBtn.textContent = _labL('lab.probe.btn_write', '✏️ 套用實驗寫入');
      applyBtn.onclick = () => {
        let nextVal;
        try {
          nextVal = JSON.parse(ta.value);
        } catch (err) {
          _labProbeStatus = { kind: 'err', msg: `JSON 語法錯誤：${err.message}` };
          renderProbeResultOnly();
          return;
        }
        const wr = _writeLabPath(saveData, parsedPath.segments, nextVal);
        if (!wr.ok) {
          _labProbeStatus = { kind: 'err', msg: wr.error };
          renderProbeResultOnly();
          return;
        }
        _labProbeStatus = { kind: 'ok', msg: `✅ 已寫入 ${pathDisplay}` };
        _labProbeDraftPath = '';
        notifyDataChanged();
      };

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'small-btn danger-btn';
      delBtn.disabled = !res.exists;
      delBtn.textContent = _labL('lab.probe.btn_delete', '🗑️ 刪除此鍵');
      delBtn.onclick = () => {
        if (!confirm(`確定刪除存檔路徑「${pathDisplay}」嗎？（可於頂部「📋 本次異動確認」還原）`)) return;
        const dr = _deleteLabPath(saveData, parsedPath.segments);
        if (!dr.ok) {
          _labProbeStatus = { kind: 'err', msg: dr.error };
          renderProbeResultOnly();
          return;
        }
        _labProbeStatus = { kind: 'ok', msg: `🗑️ 已刪除 ${pathDisplay}` };
        _labProbeDraftPath = '';
        notifyDataChanged();
      };

      wBtns.append(applyBtn, delBtn);
      inner.append(ta, wBtns);
      det.appendChild(inner);
      resultHost.appendChild(det);
    }
  };

  pathInp.oninput = (e) => { _labProbePath = e.target.value; };
  pathInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      _labProbePath = pathInp.value;
      _labProbeStatus = null;
      renderProbeResultOnly();
    }
  });
  inspectBtn.onclick = () => {
    _labProbePath = pathInp.value;
    _labProbeStatus = null;
    renderProbeResultOnly();
  };

  // 供工具 B「帶入探針」呼叫
  card._jumpProbeTo = (nextPath) => {
    _labProbePath = nextPath;
    _labProbeDraftPath = '';
    _labProbeStatus = null;
    pathInp.value = nextPath;
    renderProbeResultOnly();
    card.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  };
  window._labJumpProbeTo = card._jumpProbeTo;

  renderProbeResultOnly();
  return card;
}

// ------------------------------------------
// 工具 B：🛰️ 未知新鍵偵察器（Save v52 基準比對）
// ------------------------------------------
function _buildLabUnknownKeysCard() {
  const card = document.createElement('div');
  card.className = 'card lab-tool-card';

  const findings = scanSaveUnknownNewKeys(saveData);
  const saveVer = saveData?.version ?? '?';

  const h3 = document.createElement('h3');
  const hLeft = document.createElement('span');
  const baseSaveVer = typeof formatSaveVerRange === 'function' ? formatSaveVerRange() : 'Save v52';
  hLeft.textContent = _labL(
    'lab.unknown.title',
    `🛰️ 工具 B：未知新鍵偵察器（對照 ${baseSaveVer} 基準 · 發現 {n} 項）`,
    { n: findings.length }
  );

  const hRight = document.createElement('div');
  hRight.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;';

  const verTag = document.createElement('span');
  verTag.className = 'ver-badge';
  verTag.textContent = `目前存檔 Save v${saveVer}`;
  hRight.appendChild(verTag);

  const copyRepBtn = document.createElement('button');
  copyRepBtn.type = 'button';
  copyRepBtn.className = 'small-btn secondary';
  copyRepBtn.disabled = findings.length === 0;
  copyRepBtn.textContent = _labL('lab.unknown.btn_copy_md', '📋 複製偵察報告 (MD)');
  copyRepBtn.onclick = () => {
    const lines = [
      `### Unknown Keys Scan (Save v${saveVer}, ${originalFileName || 'save.json'})`,
      `- Total findings: ${findings.length}`,
      '',
      '| Scope | Path | Type | Preview |',
      '| :--- | :--- | :--- | :--- |',
      ...findings.map(f => `| \`${f.scope}\` | \`${f.path}\` | \`${f.valType}\` | \`${f.preview.replace(/\|/g, '\\|')}\` |`)
    ];
    _copyLabTextSafe(lines.join('\n'), copyRepBtn);
  };
  hRight.appendChild(copyRepBtn);
  h3.append(hLeft, hRight);
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = _labL(
    'lab.unknown.hint',
    `自動比對目前存檔與 ${baseSaveVer} 已知鍵白名單（涵蓋頂層、pc、flags、rules、heroines.*、self、sides.*、men.*、未知新女角與非空 mod_vars），方便拿到正式版存檔第一時間鎖定新結構。`
  );
  card.appendChild(hint);

  if (findings.length === 0) {
    const okBox = document.createElement('div');
    okBox.style.cssText = 'padding:12px 14px; background:#11111b; border:1px solid #313244; border-left:3px solid var(--accent-green); border-radius:6px; font-size:0.86em; color:#a6e3a1;';
    okBox.textContent = _labL('lab.unknown.all_known', `✅ 目前存檔所有鍵名與角色皆已收錄於 ${baseSaveVer} 已知基準，未發現未知新鍵（mod_vars 亦為空）。`);
    card.appendChild(okBox);
    return card;
  }

  // 分類計數 ＋ 獨立搜尋輸入框（不重繪輸入框，保護 IME）
  const scopeCounts = {};
  findings.forEach(f => { scopeCounts[f.scope] = (scopeCounts[f.scope] || 0) + 1; });

  const scopeBar = document.createElement('div');
  scopeBar.className = 'pill-group';
  scopeBar.style.marginBottom = '8px';

  const scopeLabels = {
    ALL: `全部 (${findings.length})`,
    new_heroine: '🆕 新女角',
    root: '頂層',
    mod_vars: 'MOD 變數',
    pc: 'pc',
    flags: 'flags',
    rules: 'rules',
    heroine: 'heroine',
    heroine_self: 'hero.self',
    heroine_side: 'hero.side',
    man: 'man'
  };
  const scopePillEls = new Map();

  const searchRow = document.createElement('div');
  searchRow.className = 'changes-search-bar';
  searchRow.style.marginBottom = '8px';
  const searchInp = document.createElement('input');
  searchInp.type = 'text';
  searchInp.value = _labUnknownQuery;
  searchInp.placeholder = _labL('lab.unknown.search_ph', '篩選未知鍵名路徑或數值...');
  const cntTag = document.createElement('span');
  cntTag.className = 'mini-tag';
  searchRow.append(searchInp, cntTag);

  const listHost = document.createElement('div');
  listHost.className = 'lab-unknown-list';

  const renderUnknownListOnly = () => {
    listHost.innerHTML = '';
    const q = _labUnknownQuery.trim().toLowerCase();
    const list = findings.filter(f => {
      if (_labUnknownScope !== 'ALL' && f.scope !== _labUnknownScope) return false;
      if (q && !`${f.path} ${f.scope} ${f.preview}`.toLowerCase().includes(q)) return false;
      return true;
    });
    cntTag.textContent = `${list.length} / ${findings.length}`;

    if (list.length === 0) {
      const emp = document.createElement('div');
      emp.style.cssText = 'padding:12px; text-align:center; color:var(--text-muted); font-size:0.84em;';
      emp.textContent = '目前篩選條件下無符合項目。';
      listHost.appendChild(emp);
      return;
    }

    const tbl = document.createElement('table');
    tbl.className = 'rel-table lab-unknown-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    ['範圍', '完整路徑', '型態', '數值預覽', '操作'].forEach(t => {
      const th = document.createElement('th');
      th.textContent = t;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    list.slice(0, 200).forEach(f => {
      const tr = document.createElement('tr');
      const tdS = document.createElement('td');
      const sTag = document.createElement('span');
      sTag.className = `mini-tag ${f.scope === 'new_heroine' || f.scope === 'mod_vars' ? 'warn' : 'info'}`;
      sTag.textContent = f.scope;
      tdS.appendChild(sTag);

      const tdP = document.createElement('td');
      const pCode = document.createElement('code');
      pCode.style.color = '#89b4fa';
      pCode.textContent = f.path;
      tdP.appendChild(pCode);

      const tdT = document.createElement('td');
      tdT.textContent = f.valType;

      const tdV = document.createElement('td');
      tdV.style.cssText = 'max-width:340px; word-break:break-all; font-size:0.82em; color:var(--text-sub);';
      tdV.textContent = f.preview;

      const tdA = document.createElement('td');
      const jBtn = document.createElement('button');
      jBtn.type = 'button';
      jBtn.className = 'small-btn secondary';
      jBtn.textContent = '🔍 探針';
      jBtn.onclick = () => {
        if (typeof window._labJumpProbeTo === 'function') window._labJumpProbeTo(f.path);
      };
      tdA.appendChild(jBtn);

      tr.append(tdS, tdP, tdT, tdV, tdA);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    listHost.appendChild(tbl);

    if (list.length > 200) {
      const moreNote = document.createElement('div');
      moreNote.style.cssText = 'text-align:center; padding:6px; font-size:0.8em; color:var(--text-muted);';
      moreNote.textContent = `（僅顯示前 200 筆，完整 ${list.length} 筆請點右上角「複製偵察報告 (MD)」）`;
      listHost.appendChild(moreNote);
    }
  };

  const orderedScopes = ['ALL', ...Object.keys(scopeCounts)];
  if (!orderedScopes.includes(_labUnknownScope)) _labUnknownScope = 'ALL';
  orderedScopes.forEach(sc => {
    const p = document.createElement('span');
    p.className = `pill ${_labUnknownScope === sc ? 'selected' : ''}`;
    p.textContent = sc === 'ALL' ? scopeLabels.ALL : `${scopeLabels[sc] || sc} (${scopeCounts[sc]})`;
    p.onclick = () => {
      _labUnknownScope = sc;
      scopePillEls.forEach((el, id) => el.classList.toggle('selected', id === sc));
      renderUnknownListOnly();
    };
    scopePillEls.set(sc, p);
    scopeBar.appendChild(p);
  });

  searchInp.oninput = (e) => {
    _labUnknownQuery = e.target.value;
    renderUnknownListOnly();
  };

  card.append(scopeBar, searchRow, listHost);
  renderUnknownListOnly();
  return card;
}

