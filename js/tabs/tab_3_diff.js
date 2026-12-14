// === 第三主分頁（子分頁 6）：🔍 雙存檔差異比對器（v4.9.2：零死鎖 DOM ＋ IME 即時搜尋 ＋ 安全回寫防護） ===

const DIFF_PREFS_STORAGE_KEY = 'sgl_editor_diff_prefs_v1';

let diffSlotA = { isCurrent: false, fileName: '', data: null };
let diffSlotB = { isCurrent: true, fileName: '', data: null };
let diffEditUnlocked = false;
let diffCharFilter = 'ALL';
let diffSearchText = '';

// B7B-BUG-05：換檔與全部復原時自動清空雙槽位與解鎖狀態，避免殘留舊周目誤寫
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    diffSlotA = { isCurrent: false, fileName: '', data: null };
    diffSlotB = { isCurrent: true, fileName: '', data: null };
    diffEditUnlocked = false;
    diffCharFilter = 'ALL';
    diffSearchText = '';
  });
}

const diffPrefs = (() => {
  const def = {
    cats: { general: true, relations: true, body: true, behind: true },
    hideSmallDelta: false,
    hideDaily: false,
    majorOnly: false
  };
  try {
    const saved = JSON.parse(localStorage.getItem(DIFF_PREFS_STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      return {
        cats: { ...def.cats, ...(saved.cats || {}) },
        hideSmallDelta: Boolean(saved.hideSmallDelta),
        hideDaily: Boolean(saved.hideDaily),
        majorOnly: Boolean(saved.majorOnly)
      };
    }
  } catch (_) {}
  return def;
})();

function saveDiffPrefs() {
  try {
    localStorage.setItem(DIFF_PREFS_STORAGE_KEY, JSON.stringify(diffPrefs));
  } catch (_) {}
}

function resolveDiffSlot(slot) {
  if (slot.isCurrent && saveData) {
    return { isCurrent: true, fileName: originalFileName || 'current.json', data: saveData };
  }
  return { isCurrent: false, fileName: slot.fileName || '', data: slot.data || null };
}

const DIFF_SLOT_ORDER = { early: 0, morning: 1, noon: 2, evening: 3, night: 4, late: 5 };

function compareDiffSlotOrder(a, b) {
  const da = a?.data || {}, db = b?.data || {};
  const dayA = Number(da.day ?? 0), dayB = Number(db.day ?? 0);
  if (dayA !== dayB) return dayA - dayB;
  const slotA = DIFF_SLOT_ORDER[da.slot] ?? 0, slotB = DIFF_SLOT_ORDER[db.slot] ?? 0;
  if (slotA !== slotB) return slotA - slotB;
  const tickA = Number(da.tick ?? 0), tickB = Number(db.tick ?? 0);
  if (tickA !== tickB) return tickA - tickB;
  const sa = String(da.saved_at || ''), sb = String(db.saved_at || '');
  if (sa && sb && sa !== sb) return sa.localeCompare(sb);
  return String(a?.fileName || '').localeCompare(String(b?.fileName || ''), undefined, { numeric: true, sensitivity: 'base' });
}

// B7B-BUG-05：改採 Promise + onerror，確保雙檔拖曳遇單檔失敗不中斷或靜默卡死
function readExternalDiffFileAsync(file) {
  return new Promise((resolve) => {
    if (!file) { resolve(null); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        resolve({ isCurrent: false, fileName: file.name, data: parsed });
      } catch (err) {
        alert(L('msg.json_parse_err', { err: err.message }));
        resolve(null);
      }
    };
    reader.onerror = () => {
      alert(L('msg.json_parse_err', { err: file.name || 'File read error' }));
      resolve(null);
    };
    reader.readAsText(file);
  });
}

function isDiffJumpable(jumpKey) {
  if (!jumpKey || !saveData) return false;
  if (jumpKey === 'pc') return Boolean(saveData.pc);
  if (jumpKey.startsWith('hero:')) {
    const hKey = jumpKey.slice(5);
    return Boolean(saveData.heroines?.[hKey]);
  }
  if (jumpKey.startsWith('man:')) {
    const mKey = jumpKey.slice(4);
    return Boolean(saveData.men?.[mKey]) && !saveData.men[mKey].gone;
  }
  return false;
}

function renderSaveDiffTab(area) {
  const host = document.createElement('div');
  host.className = 'diff-host';
  area.appendChild(host);

  const rerender = () => {
    host.innerHTML = '';

    const resA = resolveDiffSlot(diffSlotA);
    const resB = resolveDiffSlot(diffSlotB);
    const currentSide = resB.isCurrent ? 'B' : (resA.isCurrent ? 'A' : null);
    if (!currentSide) diffEditUnlocked = false;

    const handleDroppedFiles = (fileList, preferredSlot = null) => {
      const files = Array.from(fileList || []);
      if (files.length === 0) return;
      if (files.length > 2) {
        alert(L('diff.err_too_many_files'));
        return;
      }
      if (files.length === 2) {
        Promise.all([readExternalDiffFileAsync(files[0]), readExternalDiffFileAsync(files[1])]).then(([s1, s2]) => {
          const valid = [s1, s2].filter(Boolean);
          if (valid.length === 2) {
            const ordered = valid.sort(compareDiffSlotOrder);
            diffSlotA = ordered[0];
            diffSlotB = ordered[1];
            rerender();
          } else if (valid.length === 1) {
            const target = preferredSlot || (!resA.data ? 'A' : 'B');
            if (target === 'A') diffSlotA = valid[0];
            else diffSlotB = valid[0];
            rerender();
          }
        });
      } else {
        const target = preferredSlot || (!resA.data ? 'A' : (!resB.data ? 'B' : 'A'));
        readExternalDiffFileAsync(files[0]).then((slotObj) => {
          if (!slotObj) return;
          if (target === 'A') diffSlotA = slotObj;
          else diffSlotB = slotObj;
          rerender();
        });
      }
    };

    // ------------------------------------------
    // 1. 頂部雙槽位控制卡
    // ------------------------------------------
    const topCard = document.createElement('div');
    topCard.className = 'card';
    topCard.style.marginBottom = '14px';

    const head = document.createElement('h3');
    const headSpan = document.createElement('span');
    headSpan.textContent = L('diff.title');
    head.appendChild(headSpan);

    const unlockBtn = document.createElement('button');
    unlockBtn.type = 'button';
    unlockBtn.className = diffEditUnlocked ? 'small-btn danger-btn' : 'small-btn secondary';
    unlockBtn.disabled = !currentSide;
    unlockBtn.textContent = diffEditUnlocked ? L('diff.btn_lock_edit') : L('diff.btn_unlock_edit');
    unlockBtn.title = currentSide ? L('diff.unlock_tip') : L('diff.unlock_need_cur');
    unlockBtn.onclick = () => { diffEditUnlocked = !diffEditUnlocked; rerender(); };
    head.appendChild(unlockBtn);
    topCard.appendChild(head);

    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = L('diff.hint');
    topCard.appendChild(hint);

    const buildSlotBox = (slotKey, title, resolved) => {
      const box = document.createElement('div');
      box.className = `diff-slot-box ${resolved.isCurrent ? 'is-cur' : ''}`;

      box.addEventListener('dragover', (e) => {
        e.preventDefault(); e.stopPropagation();
        host.classList.remove('chart-drop-active');
        box.classList.add('drag-over');
      });
      box.addEventListener('dragleave', (e) => {
        if (!box.contains(e.relatedTarget)) box.classList.remove('drag-over');
      });
      box.addEventListener('drop', (e) => {
        e.preventDefault(); e.stopPropagation();
        box.classList.remove('drag-over');
        host.classList.remove('chart-drop-active');
        handleDroppedFiles(e.dataTransfer?.files, slotKey);
      });

      const sHead = document.createElement('div');
      sHead.className = 'diff-slot-head';
      const sStrong = document.createElement('strong');
      sStrong.textContent = title;
      sHead.appendChild(sStrong);

      const btns = document.createElement('div');
      btns.style.cssText = 'display:flex; gap:5px; flex-wrap:wrap; align-items:center;';

      const pickLbl = document.createElement('label');
      pickLbl.className = 'btn small-btn';
      pickLbl.textContent = L('diff.btn_pick_file');
      const fInp = document.createElement('input');
      fInp.type = 'file';
      fInp.accept = '.json,.save,.txt';
      fInp.onchange = (e) => {
        const f = e.target.files?.[0];
        e.target.value = '';
        if (!f) return;
        readExternalDiffFileAsync(f).then((slotObj) => {
          if (!slotObj) return;
          if (slotKey === 'A') diffSlotA = slotObj;
          else diffSlotB = slotObj;
          rerender();
        });
      };
      pickLbl.appendChild(fInp);
      btns.appendChild(pickLbl);

      if (saveData && !resolved.isCurrent) {
        const curBtn = document.createElement('button');
        curBtn.type = 'button';
        curBtn.className = 'small-btn info-btn';
        curBtn.textContent = L('diff.btn_use_cur');
        curBtn.onclick = () => {
          if (slotKey === 'A') {
            diffSlotA = { isCurrent: true, fileName: '', data: null };
            if (diffSlotB.isCurrent) diffSlotB = { isCurrent: false, fileName: '', data: null };
          } else {
            diffSlotB = { isCurrent: true, fileName: '', data: null };
            if (diffSlotA.isCurrent) diffSlotA = { isCurrent: false, fileName: '', data: null };
          }
          rerender();
        };
        btns.appendChild(curBtn);
      }

      if (resolved.data) {
        const clrBtn = document.createElement('button');
        clrBtn.type = 'button';
        clrBtn.className = 'small-btn secondary';
        clrBtn.textContent = '✕';
        clrBtn.title = L('modal.assets.btn_clear');
        clrBtn.onclick = () => {
          if (slotKey === 'A') diffSlotA = { isCurrent: false, fileName: '', data: null };
          else diffSlotB = { isCurrent: false, fileName: '', data: null };
          rerender();
        };
        btns.appendChild(clrBtn);
      }

      sHead.appendChild(btns);
      box.appendChild(sHead);

      const metaDiv = document.createElement('div');
      metaDiv.className = 'diff-slot-meta';
      if (resolved.data) {
        const d = resolved.data;
        const dayBadge = (d.day !== undefined)
          ? `<span class="badge-day">D${escapeHtml(d.day)} ${escapeHtml(getDiffSlotLabel(d.slot))}${d.tick !== undefined ? ` · tick ${escapeHtml(d.tick)}` : ''}</span>`
          : '';
        const curBadge = resolved.isCurrent ? `<span class="mini-tag info">${escapeHtml(L('ov.chart.trend_cur_tag'))}</span>` : '';
        metaDiv.innerHTML = `${curBadge} <strong>${escapeHtml(resolved.fileName)}</strong> ${dayBadge}`;
      } else {
        metaDiv.innerHTML = `<span class="ov-val-muted">${escapeHtml(L('diff.slot_empty'))}</span>`;
      }
      box.appendChild(metaDiv);
      return box;
    };

    const slotsRow = document.createElement('div');
    slotsRow.className = 'diff-slots-grid';
    const swapBtn = document.createElement('button');
    swapBtn.type = 'button';
    swapBtn.className = 'small-btn secondary';
    swapBtn.textContent = L('diff.btn_swap');
    swapBtn.onclick = () => {
      const tmp = diffSlotA; diffSlotA = diffSlotB; diffSlotB = tmp;
      rerender();
    };
    slotsRow.append(
      buildSlotBox('A', L('diff.slot_a_title'), resA),
      swapBtn,
      buildSlotBox('B', L('diff.slot_b_title'), resB)
    );
    topCard.appendChild(slotsRow);

    if (resA.data && resB.data) {
      const dA = Number(resA.data.day || 0), dB = Number(resB.data.day || 0);
      if (dA > dB && dB > 0) {
        const warn = document.createElement('div');
        warn.className = 'macro-warn-banner';
        warn.style.cssText = 'margin-top:10px; margin-bottom:0;';
        const wSpan = document.createElement('span');
        wSpan.textContent = L('diff.warn_order', { dayA: dA, dayB: dB });
        warn.appendChild(wSpan);
        const sw = document.createElement('button');
        sw.type = 'button';
        sw.className = 'small-btn info-btn';
        sw.textContent = L('diff.btn_swap');
        sw.onclick = swapBtn.onclick;
        warn.appendChild(sw);
        topCard.appendChild(warn);
      }
    }

    if (diffEditUnlocked && currentSide) {
      const editBar = document.createElement('div');
      editBar.className = 'macro-warn-banner';
      editBar.style.cssText = 'margin-top:10px; margin-bottom:0;';
      editBar.innerHTML = `<span>${L('diff.edit_banner', { cur: currentSide, other: currentSide === 'B' ? 'A' : 'B' })}</span>`;
      topCard.appendChild(editBar);
    }

    host.appendChild(topCard);

    // 整頁（含下方虛線空態框）皆攔截拖曳，避免誤覆蓋主存檔
    host.ondragover = (e) => {
      if (e.target.closest && e.target.closest('.diff-slot-box')) return;
      e.preventDefault(); e.stopPropagation();
      host.classList.add('chart-drop-active');
    };
    host.ondragleave = (e) => {
      if (!host.contains(e.relatedTarget)) host.classList.remove('chart-drop-active');
    };
    host.ondrop = (e) => {
      if (e.target.closest && e.target.closest('.diff-slot-box')) return;
      e.preventDefault(); e.stopPropagation();
      host.classList.remove('chart-drop-active');
      handleDroppedFiles(e.dataTransfer?.files, null);
    };

    if (!resA.data || !resB.data) {
      const emp = document.createElement('div');
      emp.className = 'chart-drop-empty';
      emp.textContent = L('diff.need_two_files');
      host.appendChild(emp);
      return;
    }

    // ------------------------------------------
    // 2. 玩家動態摘要（多選分類 ＋ 角色篩選 ＋ IME 即時搜尋 ＋ 安全回寫）
    // ------------------------------------------
    const applyRevertToCurrent = (spec, isRisky = false) => {
      if (!diffEditUnlocked || !currentSide || !saveData) return;

      // B7B-BUG-03：跨周目安全防護 — 驗證目標男角／女角存在於當前 saveData，避免寫入畸形幽靈鍵
      const warnCrossRun = (targetId) => {
        const msgLoc = L('diff.err_cross_run_missing', { target: targetId });
        const msg = (msgLoc && msgLoc !== 'diff.err_cross_run_missing')
          ? msgLoc
          : `⚠️ 目前主存檔中不存在對象「${targetId}」，為避免跨周目結構汙染已拒絕回寫。`;
        alert(msg);
      };

      if (spec.kind === 'path' && Array.isArray(spec.tokens)) {
        const [t0, t1, t2, t3] = spec.tokens;
        if (t0 === 'men' && t1 && !saveData.men?.[t1]) {
          warnCrossRun(t1);
          return;
        }
        if (t0 === 'heroines' && t1) {
          if (!saveData.heroines?.[t1]) {
            warnCrossRun(t1);
            return;
          }
          if (t2 === 'sides' && t3) {
            const actorExists = t3 === 'pc' ? Boolean(saveData.pc) : Boolean(saveData.men?.[t3]);
            if (!actorExists || !saveData.heroines[t1].sides?.[t3]) {
              warnCrossRun(`${t1}.sides.${t3}`);
              return;
            }
          }
        }
      }

      if (isRisky && !confirm(L('diff.confirm_risky_write'))) return;
      const targetVal = currentSide === 'B' ? spec.valA : spec.valB;
      if (spec.kind === 'intimacy') {
        if (targetVal === undefined) {
          if (saveData.intimacy?.[spec.h1]) delete saveData.intimacy[spec.h1][spec.h2];
          if (saveData.intimacy?.[spec.h2]) delete saveData.intimacy[spec.h2][spec.h1];
        } else {
          if (!saveData.intimacy) saveData.intimacy = {};
          if (!saveData.intimacy[spec.h1]) saveData.intimacy[spec.h1] = {};
          if (!saveData.intimacy[spec.h2]) saveData.intimacy[spec.h2] = {};
          saveData.intimacy[spec.h1][spec.h2] = Number(targetVal);
          saveData.intimacy[spec.h2][spec.h1] = Number(targetVal);
        }
      } else if (spec.kind === 'path') {
        applySaveDiffWriteBack(saveData, spec.tokens, targetVal, true);
        // B7B-BUG-03：若回寫 is_public，自動同步全員公開戀人情報
        if (
          spec.tokens.length === 5 &&
          spec.tokens[0] === 'heroines' &&
          spec.tokens[2] === 'sides' &&
          spec.tokens[4] === 'is_public' &&
          typeof syncPublicLoverKnowledge === 'function'
        ) {
          syncPublicLoverKnowledge(spec.tokens[1], spec.tokens[3], Boolean(targetVal));
        }
      }
      notifyDataChanged();
    };

    const groups = buildPlayerDiffSummary(resA.data, resB.data);
    const totalRaw = groups.general.length + groups.relations.length + groups.body.length + groups.behind.length;

    const sectionDefs = [
      { id: 'general',   short: '🕒', title: L('diff.sec_general'),   raw: groups.general },
      { id: 'relations', short: '💞', title: L('diff.sec_relations'), raw: groups.relations },
      { id: 'body',      short: '🎀', title: L('diff.sec_body'),      raw: groups.body },
      { id: 'behind',    short: '🕵️', title: L('diff.sec_behind'),    raw: groups.behind }
    ];

    const sumCard = document.createElement('div');
    sumCard.className = 'card';

    const sHead = document.createElement('h3');
    const titleSpan = document.createElement('span');
    sHead.appendChild(titleSpan);

    const headActs = document.createElement('div');
    headActs.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap;';

    // 角色下拉篩選
    const charSel = document.createElement('select');
    charSel.style.width = 'auto';
    const allOpt = document.createElement('option');
    allOpt.value = 'ALL'; allOpt.textContent = L('diff.char_all');
    charSel.appendChild(allOpt);
    const charIds = ['pc', ...getDiffAllHeroKeys(resA.data, resB.data), ...getDiffAllManKeys(resA.data, resB.data)];
    if (diffCharFilter !== 'ALL' && !charIds.includes(diffCharFilter)) diffCharFilter = 'ALL';
    charIds.forEach(cid => {
      const o = document.createElement('option');
      o.value = cid;
      const prefix = cid === 'pc' ? '👤 ' : ((HEROINE_NAMES?.[cid] || resB.data?.heroines?.[cid]) ? '🎀 ' : '🧑 ');
      o.textContent = `${prefix}${getDiffActorName(cid, resA.data, resB.data)}`;
      if (diffCharFilter === cid) o.selected = true;
      charSel.appendChild(o);
    });
    headActs.appendChild(charSel);

    // B7B-BUG-10：關鍵字搜尋（獨立結果容器局部重繪，不失焦、不中斷 IME）
    const kwInp = document.createElement('input');
    kwInp.type = 'text';
    kwInp.value = diffSearchText;
    kwInp.placeholder = L('diff.search_ph');
    kwInp.style.width = '165px';
    headActs.appendChild(kwInp);

    // 📋 複製摘要（B7B-ENH-02：dataset.origLabel + clearTimeout 防連點覆寫 ＋ prompt fallback）
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'small-btn info-btn';
    copyBtn.textContent = L('diff.btn_copy_sum');
    headActs.appendChild(copyBtn);

    sHead.appendChild(headActs);
    sumCard.appendChild(sHead);

    // 多選分類膠囊 ＋ 玩家降噪多選列（全部持久化至 localStorage）
    const filterRow = document.createElement('div');
    filterRow.className = 'diff-filter-row';

    const catPills = document.createElement('div');
    catPills.className = 'pill-group';
    const allBtn = document.createElement('span');
    allBtn.className = 'pill';
    allBtn.textContent = `${L('diff.cat_all_btn')} (${totalRaw})`;
    catPills.appendChild(allBtn);

    const catPillEls = new Map();
    sectionDefs.forEach(sec => {
      const p = document.createElement('span');
      p.className = 'pill';
      p.textContent = `${sec.short} ${sec.raw.length}`;
      p.title = sec.title;
      catPillEls.set(sec.id, p);
      catPills.appendChild(p);
    });
    filterRow.appendChild(catPills);

    const noisePills = document.createElement('div');
    noisePills.className = 'pill-group';
    const noiseDefs = [
      { key: 'hideSmallDelta', label: L('diff.noise_small') },
      { key: 'hideDaily',      label: L('diff.noise_daily') },
      { key: 'majorOnly',      label: L('diff.noise_major_only') }
    ];
    const noisePillEls = new Map();
    noiseDefs.forEach(np => {
      const p = document.createElement('span');
      p.className = 'pill';
      p.textContent = np.label;
      noisePillEls.set(np.key, p);
      noisePills.appendChild(p);
    });
    filterRow.appendChild(noisePills);
    sumCard.appendChild(filterRow);

    // 獨立結果容器（局部重繪不影響上方搜尋框與篩選按鈕；徹底杜絕容器重序列化死鎖）
    const resultsWrap = document.createElement('div');
    sumCard.appendChild(resultsWrap);

    let lastRenderedSections = [];
    let lastShownTotal = 0;

    const syncPillVisuals = () => {
      const allCatsOn = sectionDefs.every(s => diffPrefs.cats[s.id]);
      allBtn.className = `pill ${allCatsOn ? 'selected' : ''}`;
      sectionDefs.forEach(sec => {
        const p = catPillEls.get(sec.id);
        if (p) p.className = `pill ${diffPrefs.cats[sec.id] ? 'selected' : ''}`;
      });
      noiseDefs.forEach(np => {
        const p = noisePillEls.get(np.key);
        if (p) p.className = `pill ${diffPrefs[np.key] ? 'selected' : ''}`;
      });
    };

    const renderResults = () => {
      syncPillVisuals();
      resultsWrap.innerHTML = '';

      const kw = diffSearchText.trim().toLowerCase();
      const matchItem = (it) => {
        if (diffPrefs.majorOnly && !it.isMajor) return false;
        if (diffPrefs.hideDaily && it.isDailyResource) return false;
        if (diffPrefs.hideSmallDelta && typeof it.delta === 'number' && it.delta < 5) return false;
        if (diffCharFilter !== 'ALL' && !(Array.isArray(it.chars) && it.chars.includes(diffCharFilter))) return false;
        if (kw && !`${it.title} ${it.detail}`.toLowerCase().includes(kw)) return false;
        return true;
      };

      const renderedSections = [];
      let shownTotal = 0;
      sectionDefs.forEach(sec => {
        if (!diffPrefs.cats[sec.id]) return;
        const items = sec.raw.filter(matchItem);
        if (items.length > 0) {
          renderedSections.push({ id: sec.id, title: sec.title, items });
          shownTotal += items.length;
        }
      });

      lastRenderedSections = renderedSections;
      lastShownTotal = shownTotal;

      titleSpan.textContent = shownTotal !== totalRaw
        ? L('diff.sum_shown_of', { shown: shownTotal, total: totalRaw })
        : L('diff.sum_title', { n: totalRaw });
      copyBtn.disabled = shownTotal === 0;

      // B7B-BUG-01：以 createElement + textContent + appendChild 掛載空狀態提示，絕不污染上方控制列
      if (totalRaw === 0) {
        const emptyHint = document.createElement('div');
        emptyHint.className = 'hint';
        emptyHint.textContent = L('diff.sum_empty');
        resultsWrap.appendChild(emptyHint);
        return;
      }

      if (renderedSections.length === 0) {
        const filtHint = document.createElement('div');
        filtHint.className = 'hint';
        filtHint.textContent = L('diff.filter_empty');
        resultsWrap.appendChild(filtHint);
        return;
      }

      const secGrid = document.createElement('div');
      secGrid.className = 'diff-summary-grid';

      renderedSections.forEach(sec => {
        const secBox = document.createElement('div');
        secBox.className = 'diff-sum-card';
        const secHead = document.createElement('div');
        secHead.className = 'diff-sum-card-head';
        secHead.innerHTML = `<strong>${escapeHtml(sec.title)}</strong><span class="mini-tag">${sec.items.length}</span>`;
        secBox.appendChild(secHead);

        const listEl = document.createElement('div');
        listEl.className = 'diff-sum-list';

        sec.items.forEach(item => {
          const row = document.createElement('div');
          row.className = `diff-sum-item tone-${item.tone || 'neutral'}`;

          const left = document.createElement('div');
          left.className = 'diff-sum-main';
          left.innerHTML = `<div class="diff-sum-title">${item.badge || '·'} <strong>${escapeHtml(item.title)}</strong></div><div class="diff-sum-detail">${escapeHtml(item.detail)}</div>`;
          row.appendChild(left);

          const acts = document.createElement('div');
          acts.className = 'diff-sum-acts';

          if (diffEditUnlocked && currentSide && item.revertSpec) {
            const revBtn = document.createElement('button');
            revBtn.type = 'button';
            revBtn.className = 'small-btn secondary';
            revBtn.style.cssText = 'padding:2px 7px; font-size:0.75em; border:1px solid #f9e2af; color:#f9e2af;';
            revBtn.textContent = currentSide === 'B' ? L('diff.btn_revert_a') : L('diff.btn_apply_b');
            revBtn.onclick = () => applyRevertToCurrent(item.revertSpec, Boolean(item.risk));
            acts.appendChild(revBtn);
          } else if (diffEditUnlocked && item.risk) {
            const riskTag = document.createElement('span');
            riskTag.className = 'mini-tag warn';
            riskTag.title = L('diff.risk_linked_tip');
            riskTag.textContent = '⚠️';
            acts.appendChild(riskTag);
          }

          if (item.jumpKey && isDiffJumpable(item.jumpKey)) {
            const jBtn = document.createElement('button');
            jBtn.type = 'button';
            jBtn.className = 'small-btn secondary';
            jBtn.style.cssText = 'padding:2px 6px; font-size:0.74em;';
            jBtn.textContent = '↗';
            jBtn.title = L('tab2.jump_char_tip');
            jBtn.onclick = () => jumpToCharacter(item.jumpKey);
            acts.appendChild(jBtn);
          }

          if (acts.children.length > 0) row.appendChild(acts);
          listEl.appendChild(row);
        });

        secBox.appendChild(listEl);
        secGrid.appendChild(secBox);
      });

      resultsWrap.appendChild(secGrid);
    };

    charSel.onchange = (e) => { diffCharFilter = e.target.value; renderResults(); };
    kwInp.oninput = (e) => { diffSearchText = e.target.value; renderResults(); };

    allBtn.onclick = () => {
      sectionDefs.forEach(s => { diffPrefs.cats[s.id] = true; });
      saveDiffPrefs();
      renderResults();
    };
    sectionDefs.forEach(sec => {
      catPillEls.get(sec.id).onclick = () => {
        diffPrefs.cats[sec.id] = !diffPrefs.cats[sec.id];
        saveDiffPrefs();
        renderResults();
      };
    });
    noiseDefs.forEach(np => {
      noisePillEls.get(np.key).onclick = () => {
        diffPrefs[np.key] = !diffPrefs[np.key];
        saveDiffPrefs();
        renderResults();
      };
    });

    copyBtn.onclick = () => {
      const txt = formatPlayerDiffSummaryText(lastRenderedSections, resA, resB, lastShownTotal);
      const onCopied = () => {
        if (!copyBtn.dataset.origLabel) copyBtn.dataset.origLabel = copyBtn.textContent;
        if (copyBtn._copyTimer) {
          clearTimeout(copyBtn._copyTimer);
          copyBtn._copyTimer = null;
        }
        copyBtn.textContent = L('diff.btn_copied');
        copyBtn._copyTimer = setTimeout(() => {
          copyBtn.textContent = copyBtn.dataset.origLabel || L('diff.btn_copy_sum');
          copyBtn._copyTimer = null;
        }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(onCopied).catch(() => {
          prompt(L('help.copy_fallback'), txt);
        });
      } else {
        prompt(L('help.copy_fallback'), txt);
      }
    };

    renderResults();
    host.appendChild(sumCard);
  };

  rerender();
}
