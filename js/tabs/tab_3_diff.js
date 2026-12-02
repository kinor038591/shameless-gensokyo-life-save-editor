// === 第三主分頁（子分頁 6）：🔍 雙存檔差異比對器（玩家動態摘要 ＋ 多選降噪 ＋ 安全回寫） ===

const DIFF_PREFS_STORAGE_KEY = 'sgl_editor_diff_prefs_v1';

let diffSlotA = { isCurrent: false, fileName: '', data: null };
let diffSlotB = { isCurrent: true, fileName: '', data: null };
let diffEditUnlocked = false;
let diffCharFilter = 'ALL';
let diffSearchText = '';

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

function diffEsc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

function readExternalDiffFile(file, onLoaded) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      onLoaded({ isCurrent: false, fileName: file.name, data: parsed });
    } catch (err) {
      alert(L('msg.json_parse_err', { err: err.message }));
    }
  };
  reader.readAsText(file);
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
        readExternalDiffFile(files[0], (s1) => {
          readExternalDiffFile(files[1], (s2) => {
            const ordered = [s1, s2].sort(compareDiffSlotOrder);
            diffSlotA = ordered[0];
            diffSlotB = ordered[1];
            rerender();
          });
        });
      } else {
        const target = preferredSlot || (!resA.data ? 'A' : (!resB.data ? 'B' : 'A'));
        readExternalDiffFile(files[0], (slotObj) => {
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
    head.innerHTML = `<span>${L('diff.title')}</span>`;

    const unlockBtn = document.createElement('button');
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
      sHead.innerHTML = `<strong>${title}</strong>`;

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
        readExternalDiffFile(f, (slotObj) => {
          if (slotKey === 'A') diffSlotA = slotObj;
          else diffSlotB = slotObj;
          rerender();
        });
      };
      pickLbl.appendChild(fInp);
      btns.appendChild(pickLbl);

      if (saveData && !resolved.isCurrent) {
        const curBtn = document.createElement('button');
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
          ? `<span class="badge-day">D${d.day} ${diffEsc(getDiffSlotLabel(d.slot))}${d.tick !== undefined ? ` · tick ${d.tick}` : ''}</span>`
          : '';
        const curBadge = resolved.isCurrent ? `<span class="mini-tag info">${L('ov.chart.trend_cur_tag')}</span>` : '';
        metaDiv.innerHTML = `${curBadge} <strong>${diffEsc(resolved.fileName)}</strong> ${dayBadge}`;
      } else {
        metaDiv.innerHTML = `<span class="ov-val-muted">${L('diff.slot_empty')}</span>`;
      }
      box.appendChild(metaDiv);
      return box;
    };

    const slotsRow = document.createElement('div');
    slotsRow.className = 'diff-slots-grid';
    const swapBtn = document.createElement('button');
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
        warn.innerHTML = `<span>${L('diff.warn_order', { dayA: dA, dayB: dB })}</span>`;
        const sw = document.createElement('button');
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
    // 2. 玩家動態摘要（多選分類 ＋ 角色篩選 ＋ 玩家降噪 ＋ 複製摘要）
    // ------------------------------------------
    const applyRevertToCurrent = (spec, isRisky = false) => {
      if (!diffEditUnlocked || !currentSide || !saveData) return;
      if (isRisky && !confirm(L('diff.confirm_risky_write'))) return;
      const targetVal = currentSide === 'B' ? spec.valA : spec.valB;
      if (spec.kind === 'intimacy') {
        if (!saveData.intimacy) saveData.intimacy = {};
        if (!saveData.intimacy[spec.h1]) saveData.intimacy[spec.h1] = {};
        if (!saveData.intimacy[spec.h2]) saveData.intimacy[spec.h2] = {};
        saveData.intimacy[spec.h1][spec.h2] = Number(targetVal);
        saveData.intimacy[spec.h2][spec.h1] = Number(targetVal);
      } else if (spec.kind === 'path') {
        applySaveDiffWriteBack(saveData, spec.tokens, targetVal, true);
      }
      notifyDataChanged();
    };

    const groups = buildPlayerDiffSummary(resA.data, resB.data);
    const totalRaw = groups.general.length + groups.relations.length + groups.body.length + groups.behind.length;

    const kw = diffSearchText.trim().toLowerCase();
    const matchItem = (it) => {
      if (diffPrefs.majorOnly && !it.isMajor) return false;
      if (diffPrefs.hideDaily && it.isDailyResource) return false;
      if (diffPrefs.hideSmallDelta && typeof it.delta === 'number' && it.delta < 5) return false;
      if (diffCharFilter !== 'ALL' && !(Array.isArray(it.chars) && it.chars.includes(diffCharFilter))) return false;
      if (kw && !`${it.title} ${it.detail}`.toLowerCase().includes(kw)) return false;
      return true;
    };

    const sectionDefs = [
      { id: 'general',   short: '🕒', title: L('diff.sec_general'),   raw: groups.general },
      { id: 'relations', short: '💞', title: L('diff.sec_relations'), raw: groups.relations },
      { id: 'body',      short: '🎀', title: L('diff.sec_body'),      raw: groups.body },
      { id: 'behind',    short: '🕵️', title: L('diff.sec_behind'),    raw: groups.behind }
    ];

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

    const sumCard = document.createElement('div');
    sumCard.className = 'card';

    const sHead = document.createElement('h3');
    const titleText = shownTotal !== totalRaw
      ? L('diff.sum_shown_of', { shown: shownTotal, total: totalRaw })
      : L('diff.sum_title', { n: totalRaw });
    sHead.innerHTML = `<span>${titleText}</span>`;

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
    charSel.onchange = (e) => { diffCharFilter = e.target.value; rerender(); };
    headActs.appendChild(charSel);

    // 關鍵字搜尋
    const kwInp = document.createElement('input');
    kwInp.type = 'text';
    kwInp.value = diffSearchText;
    kwInp.placeholder = L('diff.search_ph');
    kwInp.style.width = '165px';
    kwInp.onchange = (e) => { diffSearchText = e.target.value; rerender(); };
    headActs.appendChild(kwInp);

    // 📋 複製摘要
    const copyBtn = document.createElement('button');
    copyBtn.className = 'small-btn info-btn';
    copyBtn.textContent = L('diff.btn_copy_sum');
    copyBtn.disabled = shownTotal === 0;
    copyBtn.onclick = () => {
      const txt = formatPlayerDiffSummaryText(renderedSections, resA, resB, shownTotal);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => {
          const orig = copyBtn.textContent;
          copyBtn.textContent = L('diff.btn_copied');
          setTimeout(() => { copyBtn.textContent = orig; }, 1400);
        });
      }
    };
    headActs.appendChild(copyBtn);

    sHead.appendChild(headActs);
    sumCard.appendChild(sHead);

    // 多選分類膠囊 ＋ 玩家降噪多選列（全部持久化至 localStorage）
    const filterRow = document.createElement('div');
    filterRow.className = 'diff-filter-row';

    const catPills = document.createElement('div');
    catPills.className = 'pill-group';
    const allCatsOn = sectionDefs.every(s => diffPrefs.cats[s.id]);
    const allBtn = document.createElement('span');
    allBtn.className = `pill ${allCatsOn ? 'selected' : ''}`;
    allBtn.textContent = `${L('diff.cat_all_btn')} (${totalRaw})`;
    allBtn.onclick = () => {
      sectionDefs.forEach(s => { diffPrefs.cats[s.id] = true; });
      saveDiffPrefs();
      rerender();
    };
    catPills.appendChild(allBtn);

    sectionDefs.forEach(sec => {
      const p = document.createElement('span');
      p.className = `pill ${diffPrefs.cats[sec.id] ? 'selected' : ''}`;
      p.textContent = `${sec.short} ${sec.raw.length}`;
      p.title = sec.title;
      p.onclick = () => {
        diffPrefs.cats[sec.id] = !diffPrefs.cats[sec.id];
        saveDiffPrefs();
        rerender();
      };
      catPills.appendChild(p);
    });
    filterRow.appendChild(catPills);

    const noisePills = document.createElement('div');
    noisePills.className = 'pill-group';
    [
      { key: 'hideSmallDelta', label: L('diff.noise_small') },
      { key: 'hideDaily',      label: L('diff.noise_daily') },
      { key: 'majorOnly',      label: L('diff.noise_major_only') }
    ].forEach(np => {
      const p = document.createElement('span');
      p.className = `pill ${diffPrefs[np.key] ? 'selected' : ''}`;
      p.textContent = np.label;
      p.onclick = () => {
        diffPrefs[np.key] = !diffPrefs[np.key];
        saveDiffPrefs();
        rerender();
      };
      noisePills.appendChild(p);
    });
    filterRow.appendChild(noisePills);
    sumCard.appendChild(filterRow);

    if (totalRaw === 0) {
      sumCard.innerHTML += `<div class="hint">${L('diff.sum_empty')}</div>`;
      host.appendChild(sumCard);
      return;
    }

    if (renderedSections.length === 0) {
      sumCard.innerHTML += `<div class="hint">${L('diff.filter_empty')}</div>`;
      host.appendChild(sumCard);
      return;
    }

    const secGrid = document.createElement('div');
    secGrid.className = 'diff-summary-grid';

    renderedSections.forEach(sec => {
      const secBox = document.createElement('div');
      secBox.className = 'diff-sum-card';
      secBox.innerHTML = `<div class="diff-sum-card-head"><strong>${sec.title}</strong><span class="mini-tag">${sec.items.length}</span></div>`;

      const listEl = document.createElement('div');
      listEl.className = 'diff-sum-list';

      sec.items.forEach(item => {
        const row = document.createElement('div');
        row.className = `diff-sum-item tone-${item.tone || 'neutral'}`;

        const left = document.createElement('div');
        left.className = 'diff-sum-main';
        left.innerHTML = `<div class="diff-sum-title">${item.badge || '·'} <strong>${diffEsc(item.title)}</strong></div><div class="diff-sum-detail">${diffEsc(item.detail)}</div>`;
        row.appendChild(left);

        const acts = document.createElement('div');
        acts.className = 'diff-sum-acts';

        if (diffEditUnlocked && currentSide && item.revertSpec) {
          const revBtn = document.createElement('button');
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

        if (item.jumpKey) {
          const jBtn = document.createElement('button');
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

    sumCard.appendChild(secGrid);
    host.appendChild(sumCard);
  };

  rerender();
}