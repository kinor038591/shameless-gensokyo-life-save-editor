// === 第五主分頁：🔮 記憶寶珠與照片庫（v4 多語抽離版） ===

let externalOrbMode = null;
let externalOrbData = null;
let externalOrbFileName = "orb_edited.json";

// B7B-BUG-05：換檔與全部復原時自動重置外部寶珠檢視與相簿篩選狀態
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    externalOrbMode = null;
    externalOrbData = null;
    externalOrbFileName = "orb_edited.json";
    if (typeof photoSourceFilter !== 'undefined') photoSourceFilter = 'all';
  });
}

function extractOrbResultLine(orb) {
  if (!orb || !Array.isArray(orb.steps) || orb.steps.length === 0) return "";
  const lastStep = orb.steps[orb.steps.length - 1];
  if (!Array.isArray(lastStep.lines)) return "";
  for (let i = lastStep.lines.length - 1; i >= 0; i--) {
    if (/[%％｜|]/.test(lastStep.lines[i])) return lastStep.lines[i];
  }
  return "";
}

function getOrbMaxPleasureSum(orb) {
  if (!orb || !Array.isArray(orb.steps)) return 0;
  for (let i = orb.steps.length - 1; i >= 0; i--) {
    if (typeof orb.steps[i]?.diff?.pleasure_sum === "number") return orb.steps[i].diff.pleasure_sum;
  }
  return 0;
}

function setOrbMaxPleasureSum(orb, val) {
  if (!orb || !Array.isArray(orb.steps) || orb.steps.length === 0) return;
  for (let i = orb.steps.length - 1; i >= 0; i--) {
    if (orb.steps[i]?.diff && typeof orb.steps[i].diff.pleasure_sum === "number") {
      orb.steps[i].diff.pleasure_sum = val;
      return;
    }
  }
  const last = orb.steps[orb.steps.length - 1];
  if (!last.diff) last.diff = {};
  last.diff.pleasure_sum = val;
}

function getOrbSurpassNote(orb) {
  if (!orb || !Array.isArray(orb.steps) || orb.steps.length === 0) return "";
  return orb.steps[orb.steps.length - 1]?.diff?.surpass_note || "";
}

function setOrbSurpassNote(orb, text) {
  if (!orb || !Array.isArray(orb.steps) || orb.steps.length === 0) return;
  const last = orb.steps[orb.steps.length - 1];
  if (!last.diff) last.diff = {};
  if (text) last.diff.surpass_note = text;
  else delete last.diff.surpass_note;
}

function getOrbWatched(orb) {
  return Boolean(orb?.steps?.[0]?.diff?.watched);
}

function setOrbWatched(orb, boolVal) {
  if (!orb || !Array.isArray(orb.steps) || orb.steps.length === 0) return;
  if (!orb.steps[0].diff) orb.steps[0].diff = {};
  orb.steps[0].diff.watched = boolVal;
}

function replaceTextInOrbLines(orb, oldStr, newStr) {
  if (!orb || !Array.isArray(orb.steps) || !oldStr || oldStr === newStr) return 0;
  let count = 0;
  orb.steps.forEach(st => {
    if (Array.isArray(st.lines)) {
      st.lines = st.lines.map(line => {
        if (line.includes(oldStr)) {
          count++;
          return line.split(oldStr).join(newStr);
        }
        return line;
      });
    }
  });
  return count;
}

function loadExternalOrbJson(parsed, fileName) {
  if (parsed && Array.isArray(parsed.orbs) && (parsed.records || parsed.version !== undefined)) {
    externalOrbMode = 'progress';
    externalOrbData = parsed;
    externalOrbFileName = fileName;
    return true;
  }
  if (parsed && parsed.heroine && Array.isArray(parsed.steps)) {
    externalOrbMode = 'single';
    externalOrbData = parsed;
    externalOrbFileName = fileName;
    return true;
  }
  return false;
}

function openOrbEditorModal(orb, isExternal) {
  const hName = getHeroineName(orb.heroine, true);
  const mName = orb.man === 'pc'
    ? (orb.cast?.pc?.name || saveData?.pc?.name || L('common.pc_default'))
    : (orb.names?.[orb.man] || saveData?.men?.[orb.man]?.name || orb.man || L('tab5.orb.unknown_man'));
  openModal(L('tab5.orb.modal_title', { day: orb.day ?? '?', hero: hName, man: mName }), (modalBody) => {
    modalBody.appendChild(buildSingleOrbEditorBody(orb, isExternal, true));
  });
}

function renderCollectionTab(area) {
  if (currentSubTab === "orbs_mgr") {
    renderOrbsManager(area);
  } else if (currentSubTab === "photos_mgr") {
    renderPhotosManager(area);
  }
}

// ==========================================
// 子分頁 1：🔮 記憶寶珠庫
// ==========================================
function renderOrbsManager(area) {
  const extCard = document.createElement('div');
  extCard.className = 'card';
  extCard.style.marginBottom = '16px';
  extCard.style.borderColor = '#cba6f7';

  const extHeader = document.createElement('h3');
  const modeLabel = externalOrbMode === 'progress'
    ? L('tab5.orb.ext_progress', { file: externalOrbFileName, n: externalOrbData.orbs.length })
    : externalOrbMode === 'single'
      ? L('tab5.orb.ext_single', { file: externalOrbFileName })
      : L('tab5.orb.ext_default');
  const extTitleSpan = document.createElement('span');
  extTitleSpan.style.color = '#cba6f7';
  extTitleSpan.textContent = modeLabel;
  extHeader.appendChild(extTitleSpan);

  const extBtnBar = document.createElement('div');
  extBtnBar.style.cssText = 'display:flex; gap:8px;';

  const extInput = document.createElement('input');
  extInput.type = 'file';
  extInput.accept = '.json';
  extInput.style.display = 'none';
  extInput.onchange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const obj = JSON.parse(ev.target.result);
        if (loadExternalOrbJson(obj, file.name)) renderEditor();
        else alert(L('tab5.orb.err_ext_fmt'));
      } catch (err) {
        alert(L('tab5.orb.err_json', { err: err.message }));
      }
    };
    reader.onerror = () => alert(L('tab5.orb.err_json', { err: file.name || 'File read error' }));
    reader.readAsText(file);
  };

  const openExtBtn = document.createElement('button');
  openExtBtn.type = 'button';
  openExtBtn.className = 'small-btn purple-btn';
  openExtBtn.textContent = L('tab5.orb.btn_load_ext');
  openExtBtn.onclick = () => extInput.click();

  extBtnBar.appendChild(extInput);
  extBtnBar.appendChild(openExtBtn);

  if (externalOrbData) {
    const exportExtBtn = document.createElement('button');
    exportExtBtn.type = 'button';
    exportExtBtn.className = 'small-btn';
    exportExtBtn.textContent = externalOrbMode === 'progress' ? L('tab5.orb.btn_export_prog') : L('tab5.orb.btn_export_single_ext');
    exportExtBtn.onclick = () => {
      const blob = new Blob([JSON.stringify(externalOrbData, null, "\t")], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = externalOrbFileName; a.click();
      URL.revokeObjectURL(url);
    };

    const closeExtBtn = document.createElement('button');
    closeExtBtn.type = 'button';
    closeExtBtn.className = 'small-btn secondary';
    closeExtBtn.textContent = L('tab5.orb.btn_close_ext');
    closeExtBtn.onclick = () => { externalOrbMode = null; externalOrbData = null; renderEditor(); };

    extBtnBar.appendChild(exportExtBtn);
    extBtnBar.appendChild(closeExtBtn);
  }

  extHeader.appendChild(extBtnBar);
  extCard.appendChild(extHeader);

  if (!externalOrbData) {
    const sHint = document.createElement('div');
    sHint.className = 'hint';
    sHint.innerHTML = L('tab5.orb.ext_hint');
    extCard.appendChild(sHint);
  } else if (externalOrbMode === 'single') {
    const resultStr = extractOrbResultLine(externalOrbData);
    if (resultStr) {
      const resBanner = document.createElement('div');
      resBanner.style.cssText = 'background:#181825; border-left:3px solid #f9e2af; padding:6px 10px; margin-bottom:10px; font-size:0.86em; color:#f9e2af;';
      resBanner.textContent = L('tab5.orb.result_banner', { text: resultStr });
      extCard.appendChild(resBanner);
    }
    extCard.appendChild(buildSingleOrbEditorBody(externalOrbData, true, false));
  } else if (externalOrbMode === 'progress') {
    const pOrbs = externalOrbData.orbs || [];
    if (pOrbs.length === 0) {
      // B7B-BUG-01：改用 createElement + appendChild，保住頂部外部操作按鈕事件
      const emptyProg = document.createElement('div');
      emptyProg.style.color = '#7f849c';
      emptyProg.textContent = L('tab5.orb.prog_empty');
      extCard.appendChild(emptyProg);
    } else {
      pOrbs.forEach((pOrb, pIdx) => {
        const subBox = document.createElement('div');
        subBox.style.cssText = 'border:1px solid #45475a; border-radius:6px; padding:10px; margin-top:10px; background:#181825;';
        subBox.appendChild(buildOrbSummaryHeader(pOrb, pIdx, false, () => {
          openOrbEditorModal(pOrb, true);
        }, () => {
          const blob = new Blob([JSON.stringify(pOrb, null, "\t")], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = `${pOrb.pid || `${pOrb.loop || 1}_${pOrb.id || 'orb'}`}.json`; a.click();
          URL.revokeObjectURL(url);
        }, () => {
          if (confirm(L('tab5.orb.confirm_del_prog'))) {
            pOrbs.splice(pIdx, 1);
            renderEditor();
          }
        }));
        extCard.appendChild(subBox);
      });
    }
  }
  area.appendChild(extCard);

  if (!saveData || !saveData.heroines || Object.keys(saveData.heroines).length === 0) return;
  // B7B-BUG-08：純瀏覽唯讀回退空陣列，不預建 saveData.orbs
  const orbs = Array.isArray(saveData.orbs) ? saveData.orbs : [];

  const topCard = document.createElement('div');
  topCard.className = 'card';
  topCard.style.marginBottom = '16px';

  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${escapeHtml(L('tab5.orb.map_title', { n: orbs.length }))}</span>`;

  const btnBar = document.createElement('div');
  btnBar.style.cssText = 'display:flex; gap:8px;';

  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.accept = '.json';
  importInput.style.display = 'none';
  importInput.onchange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        const listToAdd = Array.isArray(imported) ? imported : (Array.isArray(imported.orbs) ? imported.orbs : [imported]);
        let addedCount = 0;
        listToAdd.forEach(orbObj => {
          if (orbObj && orbObj.heroine && Array.isArray(orbObj.steps)) {
            if (!Array.isArray(saveData.orbs)) saveData.orbs = [];
            if (!saveData.flags) saveData.flags = {};
            saveData.flags.orb_seq = (saveData.flags.orb_seq || 10) + 1;
            orbObj.id = `orb${saveData.flags.orb_seq}`;
            saveData.orbs.push(orbObj);
            addedCount++;
          }
        });
        if (addedCount > 0) {
          alert(L('tab5.orb.alert_import_ok', { n: addedCount }));
          notifyDataChanged();
        } else {
          alert(L('tab5.orb.alert_import_fail'));
        }
      } catch (err) {
        alert(L('tab5.orb.err_import_json', { err: err.message }));
      }
    };
    reader.onerror = () => alert(L('tab5.orb.err_import_json', { err: file.name || 'File read error' }));
    reader.readAsText(file);
  };

  const importBtn = document.createElement('button');
  importBtn.type = 'button';
  importBtn.className = 'small-btn';
  importBtn.textContent = L('tab5.orb.btn_import');
  importBtn.onclick = () => importInput.click();

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'danger-btn';
  clearBtn.textContent = L('tab5.orb.btn_clear_map');
  clearBtn.onclick = () => {
    if (orbs.length === 0) return;
    if (confirm(L('tab5.orb.confirm_clear_map', { n: orbs.length }))) {
      saveData.orbs = [];
      notifyDataChanged();
    }
  };

  btnBar.appendChild(importInput);
  btnBar.appendChild(importBtn);
  btnBar.appendChild(clearBtn);
  h3.appendChild(btnBar);
  topCard.appendChild(h3);
  area.appendChild(topCard);

  if (orbs.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.style.color = '#7f849c';
    empty.textContent = L('tab5.orb.map_empty');
    area.appendChild(empty);
    return;
  }

  orbs.forEach((orb, idx) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.marginBottom = '14px';

    card.appendChild(buildOrbSummaryHeader(orb, idx, false, () => {
      openOrbEditorModal(orb, false);
    }, () => {
      const blob = new Blob([JSON.stringify(orb, null, "\t")], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `${orb.loop || 1}_${orb.id || 'orb'}_day${orb.day || 0}.json`; a.click();
      URL.revokeObjectURL(url);
    }, () => {
      orbs.splice(idx, 1);
      notifyDataChanged();
    }));
    area.appendChild(card);
  });
}

function buildOrbSummaryHeader(orb, idx, isExpanded, onToggleEdit, onExportSingle, onDelete) {
  const hName = getHeroineName(orb.heroine, true);
  const mName = orb.man === 'pc'
    ? `${orb.names?.pc || L('tab5.orb.you_default')}${orb.cast?.pc?.name ? ` (${orb.cast.pc.name})` : (saveData?.pc?.name ? ` (${saveData.pc.name})` : '')}`
    : (orb.names?.[orb.man] || saveData?.men?.[orb.man]?.name || orb.man || L('tab5.orb.unknown_man'));
  const stepCount = Array.isArray(orb.steps) ? orb.steps.length : 0;
  const maxPleasure = getOrbMaxPleasureSum(orb);
  const resultLine = extractOrbResultLine(orb);

  const header = document.createElement('h3');
  header.style.flexWrap = 'wrap';
  header.style.gap = '8px';

  const leftInfo = document.createElement('div');
  leftInfo.style.cssText = 'display:flex; flex-direction:column; gap:4px; flex:1;';

  const metaStr = L('tab5.orb.summary_meta', {
    place: orb.place || orb.room || L('tab5.orb.unknown_place'),
    orgasms: orb.orgasms ?? 0,
    faints: orb.faints ?? 0,
    pleasure: maxPleasure,
    steps: stepCount
  });

  const topLine = document.createElement('div');
  topLine.innerHTML = `
    <span class="badge-day">Day ${escapeHtml(orb.day ?? '?')} ${escapeHtml(orb.from || '')}</span>
    🎀 <strong>${escapeHtml(hName)}</strong> × 🧑 <strong>${escapeHtml(mName)}</strong>
    <span style="font-size:0.8em; color:#a6adc8; margin-left:6px;">
      ${escapeHtml(metaStr)}
      ${orb.noncon ? escapeHtml(L('tab5.orb.tag_noncon')) : ''}
      ${getOrbWatched(orb) ? escapeHtml(L('tab5.orb.tag_watched')) : ''}
    </span>
  `;
  leftInfo.appendChild(topLine);

  if (resultLine) {
    const resTag = document.createElement('div');
    resTag.style.cssText = 'font-size:0.82em; color:#f9e2af; font-weight:normal;';
    resTag.textContent = `💬 ${resultLine}`;
    leftInfo.appendChild(resTag);
  }

  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex; gap:6px; align-items:center;';

  const editLinesBtn = document.createElement('button');
  editLinesBtn.type = 'button';
  editLinesBtn.className = 'small-btn';
  editLinesBtn.textContent = L('tab5.orb.btn_edit');
  editLinesBtn.onclick = onToggleEdit;

  const exportBtn = document.createElement('button');
  exportBtn.type = 'button';
  exportBtn.className = 'small-btn secondary';
  exportBtn.textContent = L('tab5.orb.btn_export_one');
  exportBtn.onclick = onExportSingle;

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'danger-btn';
  delBtn.textContent = L('tab3.btn_delete');
  delBtn.onclick = onDelete;

  actions.appendChild(editLinesBtn);
  actions.appendChild(exportBtn);
  actions.appendChild(delBtn);

  header.appendChild(leftInfo);
  header.appendChild(actions);
  return header;
}

function buildSingleOrbEditorBody(orb, isExternal, isModal = false) {
  const wrap = document.createElement('div');
  wrap.style.cssText = isModal ? '' : 'margin-top:12px; border-top:1px solid #313244; padding-top:12px;';

  // B7B-BUG-06：編輯外部 progress.json 或單顆寶珠時同步重繪主畫面與彈窗
  const onChange = () => {
    if (!isExternal) {
      notifyDataChanged();
    } else {
      if (typeof renderEditor === 'function') renderEditor();
      if (isModal && typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
    }
  };

  const metaGrid = document.createElement('div');
  metaGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; margin-bottom:12px;';

  const makeBox = (lbl, val, type, onUpdate, width = '105px', paramKey = null) => {
    const b = document.createElement('div');
    b.className = 'mini-stat-box';
    if (paramKey) b.title = L('common.param_prefix', { param: paramKey });
    b.innerHTML = `<span style="font-size:0.78em; color:#a6adc8;">${lbl}</span>`;
    if (type === 'boolean') {
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(val);
      chk.onchange = (e) => { onUpdate(e.target.checked); onChange(); };
      b.appendChild(chk);
    } else {
      const inp = document.createElement('input');
      inp.type = type;
      inp.value = val ?? (type === 'number' ? 0 : '');
      inp.style.width = width;
      inp.onchange = (e) => {
        onUpdate(type === 'number' ? Number(e.target.value) : e.target.value);
        onChange();
      };
      b.appendChild(inp);
    }
    return b;
  };

  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_day'), orb.day, "number", (v) => { orb.day = v; }, "105px", "day"));
  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_place'), orb.place, "text", (v) => { orb.place = v; }, "125px", "place"));
  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_orgasms'), orb.orgasms, "number", (v) => { orb.orgasms = v; }, "105px", "orgasms"));
  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_faints'), orb.faints, "number", (v) => { orb.faints = v; }, "105px", "faints"));
  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_pleasure'), getOrbMaxPleasureSum(orb), "number", (v) => setOrbMaxPleasureSum(orb, v), "105px", "pleasure_sum"));
  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_surpass'), getOrbSurpassNote(orb), "text", (v) => setOrbSurpassNote(orb, v), "145px", "surpass_note"));
  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_noncon'), orb.noncon, "boolean", (v) => { orb.noncon = v; }, "105px", "noncon"));
  metaGrid.appendChild(makeBox(L('tab5.orb.lbl_watched'), getOrbWatched(orb), "boolean", (v) => setOrbWatched(orb, v), "105px", "watched"));

  if (orb.names && orb.heroine) {
    metaGrid.appendChild(makeBox(L('tab5.orb.lbl_hero_name'), orb.names[orb.heroine], "text", (v) => { orb.names[orb.heroine] = v; }, "110px", `names.${orb.heroine}`));
  }
  if (orb.names && orb.man) {
    const manTitleLbl = orb.man === 'pc' ? L('tab5.orb.lbl_pc_title_name') : L('tab5.orb.lbl_man_name');
    metaGrid.appendChild(makeBox(manTitleLbl, orb.names[orb.man], "text", (v) => { orb.names[orb.man] = v; }, "110px", `names.${orb.man}`));
  }
  wrap.appendChild(metaGrid);

  if (Array.isArray(orb.steps) && orb.steps.length > 0) {
    const lastStep = orb.steps[orb.steps.length - 1];
    if (Array.isArray(lastStep.lines)) {
      let resIdx = -1;
      for (let i = lastStep.lines.length - 1; i >= 0; i--) {
        if (/[%％｜|]/.test(lastStep.lines[i])) { resIdx = i; break; }
      }
      if (resIdx !== -1) {
        const resEditBox = document.createElement('div');
        resEditBox.style.cssText = 'display:flex; gap:8px; align-items:center; background:#11111b; padding:8px 12px; border-radius:6px; border:1px solid #f9e2af55; margin-bottom:12px;';
        resEditBox.innerHTML = `<span style="font-size:0.8em; color:#f9e2af; white-space:nowrap;">${L('tab5.orb.lbl_result_edit')}</span>`;
        const resInp = document.createElement('input');
        resInp.type = 'text';
        resInp.value = lastStep.lines[resIdx];
        resInp.style.cssText = 'flex:1; background:#181825; border:1px solid #45475a; color:#f9e2af; padding:5px 8px; border-radius:4px;';
        resInp.onchange = (e) => { lastStep.lines[resIdx] = e.target.value; onChange(); };
        resEditBox.appendChild(resInp);
        wrap.appendChild(resEditBox);
      }
    }
  }

  const detectedPcName = orb.cast?.pc?.name || saveData?.pc?.name || "";
  const detectedActorName = orb.man === 'pc' ? detectedPcName : (orb.cast?.men?.[orb.man]?.name || orb.names?.[orb.man] || "");

  const nameReplaceBar = document.createElement('div');
  nameReplaceBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap; background:#11111b; padding:8px 12px; border-radius:6px; border:1px solid #89b4fa55; margin-bottom:12px;';
  nameReplaceBar.innerHTML = `<span style="font-size:0.8em; color:#89b4fa;">${L('tab5.orb.lbl_replace_name')}</span>`;

  const oldNameInp = document.createElement('input');
  oldNameInp.type = 'text'; oldNameInp.placeholder = L('tab5.orb.ph_old_name'); oldNameInp.value = detectedActorName; oldNameInp.style.width = '120px';
  const arrowSpan = document.createElement('span'); arrowSpan.textContent = '➔'; arrowSpan.style.color = '#a6adc8';
  const newNameInp = document.createElement('input');
  newNameInp.type = 'text'; newNameInp.placeholder = L('tab5.orb.ph_new_name'); newNameInp.style.width = '130px';

  const applyNameBtn = document.createElement('button');
  applyNameBtn.type = 'button';
  applyNameBtn.className = 'small-btn';
  applyNameBtn.textContent = L('tab5.orb.btn_replace');
  applyNameBtn.onclick = () => {
    const oldVal = oldNameInp.value.trim();
    const newVal = newNameInp.value.trim();
    if (!oldVal || !newVal) { alert(L('tab5.orb.alert_replace_empty')); return; }
    const replacedLines = replaceTextInOrbLines(orb, oldVal, newVal);
    // B7B-ENH-03：取代主角名時同步檢查 orb.names.pc 並透過 onChange() 立即重繪
    if (orb.man === 'pc') {
      if (orb.cast?.pc && orb.cast.pc.name === oldVal) orb.cast.pc.name = newVal;
      if (orb.names?.pc === oldVal) orb.names.pc = newVal;
    } else if (orb.man !== 'pc') {
      if (orb.cast?.men?.[orb.man]?.name === oldVal) orb.cast.men[orb.man].name = newVal;
      if (orb.names?.[orb.man] === oldVal) orb.names[orb.man] = newVal;
    }
    oldNameInp.value = newVal; newNameInp.value = '';
    alert(L('tab5.orb.alert_replace_ok', { n: replacedLines, oldVal, newVal }));
    onChange();
  };

  nameReplaceBar.appendChild(oldNameInp);
  nameReplaceBar.appendChild(arrowSpan);
  nameReplaceBar.appendChild(newNameInp);
  nameReplaceBar.appendChild(applyNameBtn);
  wrap.appendChild(nameReplaceBar);

  if (Array.isArray(orb.steps)) {
    const list = document.createElement('div');
    list.style.cssText = isModal
      ? 'display:flex; flex-direction:column; gap:8px;'
      : 'max-height:60vh; overflow-y:auto; display:flex; flex-direction:column; gap:6px;';

    orb.steps.forEach((st, sIdx) => {
      const sRow = document.createElement('div');
      sRow.style.cssText = 'background:#181825; padding:8px 12px; border-radius:6px; border:1px solid #313244;';

      const cuesText = Array.isArray(st.cues) && st.cues.length > 0
        ? L('tab5.orb.step_cues', { cues: st.cues.map(c => c.kind + (c.arg ? `(${c.arg})` : '')).join(', ') }) : '';
      const meterVal = st.diff?.meter !== undefined ? L('tab5.orb.step_meter', { val: st.diff.meter }) : '';

      const sTitle = document.createElement('div');
      sTitle.style.cssText = 'font-size:0.78em; color:#89b4fa; margin-bottom:6px;';
      sTitle.textContent = `Step #${sIdx + 1} ${meterVal}${cuesText}`;
      sRow.appendChild(sTitle);

      if (Array.isArray(st.lines)) {
        st.lines.forEach((lineStr, lIdx) => {
          const ta = document.createElement('input');
          ta.type = 'text';
          ta.value = lineStr;
          ta.style.cssText = 'width:100%; box-sizing:border-box; margin-bottom:4px; background:#11111b; border:1px solid #45475a; color:#cdd6f4; padding:5px 8px; border-radius:4px;';
          ta.onchange = (e) => { st.lines[lIdx] = e.target.value; onChange(); };
          sRow.appendChild(ta);
        });
      }
      list.appendChild(sRow);
    });
    wrap.appendChild(list);
  }

  return wrap;
}

// ==========================================
// 子分頁 2：📷 照片與偷拍相簿 (pc.photos / pc.spy_cameras / pc.spy_shots)
// ==========================================
const PHOTO_SLOT_KEYS = ['early', 'morning', 'noon', 'evening', 'night', 'late'];
let photoSourceFilter = 'all'; // 'all' | 'manual' | 'camera'

function formatPhotoSlot(slot) {
  const idx = Number(slot);
  if (Number.isInteger(idx) && idx >= 0 && idx < PHOTO_SLOT_KEYS.length) {
    return L(`slot.${PHOTO_SLOT_KEYS[idx]}`);
  }
  return slot ?? '?';
}

function formatPhotoRoom(roomId) {
  if (!roomId) return '-';
  const txt = L(`map.room.${roomId}`);
  return (txt && txt !== `map.room.${roomId}`) ? txt : roomId;
}

function formatPhotoRoomFull(roomId) {
  if (!roomId) return '-';
  const opt = VERIFIED_OPTIONS.map_location.find(o => o.val === roomId);
  return opt ? opt.label : formatPhotoRoom(roomId);
}

function formatPhotoKind(kind) {
  if (!kind) return '-';
  const txt = L(`tab5.photo.kind.${kind}`);
  return (txt && txt !== `tab5.photo.kind.${kind}`) ? txt : kind;
}

function getCamRoomId(entry) {
  return typeof entry === 'string' ? entry : (entry?.room || '');
}

function renderPhotosManager(area) {
  if (!saveData?.pc) {
    area.innerHTML = `<div class="card">${L('tab3.need_save')}</div>`;
    return;
  }
  // B7B-BUG-08：純瀏覽唯讀回退空陣列，僅在實際新增／架設時才建立鍵
  const photos = Array.isArray(saveData.pc.photos) ? saveData.pc.photos : [];
  const spyCams = Array.isArray(saveData.pc.spy_cameras) ? saveData.pc.spy_cameras : [];
  const spyShots = Array.isArray(saveData.pc.spy_shots) ? saveData.pc.spy_shots : [];

  // ------------------------------------------
  // 1) 已架設偷拍相機管理 (pc.spy_cameras)
  // ------------------------------------------
  const camCard = document.createElement('div');
  camCard.className = 'card';
  camCard.style.marginBottom = '16px';

  const bagCount = Number(saveData.pc.items?.spy_camera) || 0;
  const camHead = document.createElement('h3');
  camHead.innerHTML = `<span>${L('tab5.cam.title', { n: spyCams.length })}</span>`;

  const camHeadRight = document.createElement('div');
  camHeadRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  const bagTag = document.createElement('span');
  bagTag.className = 'mini-tag info';
  bagTag.style.padding = '3px 8px';
  bagTag.textContent = L('tab5.cam.bag_count', { n: bagCount });
  camHeadRight.appendChild(bagTag);

  if (spyCams.length > 0) {
    const pickAllBtn = document.createElement('button');
    pickAllBtn.type = 'button';
    pickAllBtn.className = 'small-btn green-btn';
    pickAllBtn.textContent = L('tab5.cam.btn_clear_pickup');
    pickAllBtn.onclick = () => {
      if (confirm(L('tab5.cam.confirm_clear_pickup', { n: spyCams.length }))) {
        if (!saveData.pc.items) saveData.pc.items = {};
        saveData.pc.items.spy_camera = (Number(saveData.pc.items.spy_camera) || 0) + spyCams.length;
        saveData.pc.spy_cameras = [];
        notifyDataChanged();
      }
    };
    camHeadRight.appendChild(pickAllBtn);
  }
  camHead.appendChild(camHeadRight);
  camCard.appendChild(camHead);

  const camHint = document.createElement('div');
  camHint.className = 'hint';
  camHint.innerHTML = L('tab5.cam.hint');
  camCard.appendChild(camHint);

  if (spyCams.length === 0) {
    const emptyCam = document.createElement('div');
    emptyCam.style.cssText = 'color:#7f849c; font-size:0.86em; margin-bottom:10px;';
    emptyCam.textContent = L('tab5.cam.empty');
    camCard.appendChild(emptyCam);
  } else {
    const camList = document.createElement('div');
    camList.style.cssText = 'display:flex; flex-direction:column; gap:6px; margin-bottom:12px;';
    spyCams.forEach((entry, idx) => {
      const rId = getCamRoomId(entry);
      const row = document.createElement('div');
      row.className = 'item-row';

      const left = document.createElement('div');
      left.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
      const roomLink = document.createElement('span');
      roomLink.className = 'char-link';
      roomLink.textContent = `📹 ${formatPhotoRoomFull(rId)}`;
      roomLink.title = `${L('ov.status.open_map_tip')} (${rId})`;
      roomLink.onclick = () => {
        if (typeof openCharacterMapModal === 'function') openCharacterMapModal(rId);
      };
      const rawCode = document.createElement('code');
      rawCode.style.cssText = 'font-size:0.8em; color:#7f849c;';
      rawCode.textContent = rId;
      left.appendChild(roomLink);
      left.appendChild(rawCode);

      const actWrap = document.createElement('div');
      actWrap.style.cssText = 'display:flex; gap:6px;';

      const pickupBtn = document.createElement('button');
      pickupBtn.type = 'button';
      pickupBtn.className = 'small-btn green-btn';
      pickupBtn.textContent = L('tab5.cam.btn_pickup');
      pickupBtn.onclick = () => {
        if (!saveData.pc.items) saveData.pc.items = {};
        saveData.pc.items.spy_camera = (Number(saveData.pc.items.spy_camera) || 0) + 1;
        spyCams.splice(idx, 1);
        notifyDataChanged();
      };

      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'danger-btn';
      rmBtn.textContent = L('tab5.cam.btn_remove');
      rmBtn.onclick = () => {
        spyCams.splice(idx, 1);
        notifyDataChanged();
      };

      actWrap.appendChild(pickupBtn);
      actWrap.appendChild(rmBtn);
      row.appendChild(left);
      row.appendChild(actWrap);
      camList.appendChild(row);
    });
    camCard.appendChild(camList);
  }

  // 直接架設相機選單列
  const installedSet = new Set(spyCams.map(getCamRoomId));
  const availRooms = VERIFIED_OPTIONS.map_location.filter(o => !installedSet.has(o.val));
  const addBar = document.createElement('div');
  addBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap;';

  const roomSel = document.createElement('select');
  roomSel.style.minWidth = '240px';
  const defOpt = document.createElement('option');
  defOpt.value = '';
  defOpt.textContent = availRooms.length > 0 ? L('tab5.cam.add_ph') : L('tab5.cam.all_installed');
  roomSel.appendChild(defOpt);
  availRooms.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.val;
    opt.textContent = o.label;
    roomSel.appendChild(opt);
  });

  const addCamBtn = document.createElement('button');
  addCamBtn.type = 'button';
  addCamBtn.className = 'small-btn';
  addCamBtn.textContent = L('tab5.cam.btn_install');
  // B7B-BUG-12：明確提示直接架設不消耗主角背包庫存
  const installTipLoc = L('tab5.cam.install_tip');
  addCamBtn.title = (installTipLoc && installTipLoc !== 'tab5.cam.install_tip')
    ? installTipLoc
    : '直接於選定房間架設偷拍相機，不會消耗主角背包內的相機庫存';
  addCamBtn.disabled = availRooms.length === 0;
  addCamBtn.onclick = () => {
    const rId = roomSel.value;
    if (!rId || installedSet.has(rId)) return;
    if (!Array.isArray(saveData.pc.spy_cameras)) saveData.pc.spy_cameras = [];
    saveData.pc.spy_cameras.push(rId);
    notifyDataChanged();
  };

  addBar.appendChild(roomSel);
  addBar.appendChild(addCamBtn);
  camCard.appendChild(addBar);
  area.appendChild(camCard);

  // ------------------------------------------
  // 2) 相簿總表 (pc.photos，整合手拍與 via: "camera" 偷拍)
  // ------------------------------------------
  const pCard = document.createElement('div');
  pCard.className = 'card compare-wrap';
  pCard.style.marginBottom = '16px';

  const camPhotoCount = photos.filter(ph => ph?.via === 'camera').length;
  const manualPhotoCount = photos.length - camPhotoCount;

  const pHead = document.createElement('h3');
  pHead.innerHTML = `<span>${L('tab5.photo.title', { n: photos.length })}</span>`;

  const pHeadRight = document.createElement('div');
  pHeadRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

  if (photos.length > 0) {
    const seg = document.createElement('div');
    seg.className = 'ov-seg-group';
    [
      { id: 'all',    label: L('tab5.photo.filter_all', { n: photos.length }) },
      { id: 'manual', label: L('tab5.photo.filter_manual', { n: manualPhotoCount }) },
      { id: 'camera', label: L('tab5.photo.filter_cam', { n: camPhotoCount }) }
    ].forEach(f => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${photoSourceFilter === f.id ? 'active' : ''}`;
      b.textContent = f.label;
      b.onclick = () => { photoSourceFilter = f.id; renderEditor(); };
      seg.appendChild(b);
    });
    pHeadRight.appendChild(seg);

    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'danger-btn';
    clrBtn.textContent = L('tab5.photo.btn_clear');
    clrBtn.onclick = () => {
      if (confirm(L('tab5.photo.confirm_clear', { n: photos.length }))) {
        saveData.pc.photos = [];
        notifyDataChanged();
      }
    };
    pHeadRight.appendChild(clrBtn);
  }
  pHead.appendChild(pHeadRight);
  pCard.appendChild(pHead);

  const pHint = document.createElement('div');
  pHint.className = 'hint';
  pHint.innerHTML = L('tab5.photo.hint');
  pCard.appendChild(pHint);

  const indexedPhotos = photos
    .map((ph, origIdx) => ({ ph, origIdx }))
    .filter(({ ph }) => {
      if (photoSourceFilter === 'camera') return ph?.via === 'camera';
      if (photoSourceFilter === 'manual') return ph?.via !== 'camera';
      return true;
    });

  if (photos.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('tab5.photo.empty');
    pCard.appendChild(empty);
  } else if (indexedPhotos.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('tab5.photo.filter_empty');
    pCard.appendChild(empty);
  } else {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    tbl.innerHTML = `<thead><tr>
      <th>${L('tab5.photo.th_time')}</th>
      <th title="${L('common.param_prefix', { param: 'via' })}">${L('tab5.photo.th_source')}</th>
      <th title="${L('common.param_prefix', { param: 'about / with' })}">${L('tab5.photo.th_about')}</th>
      <th title="${L('common.param_prefix', { param: 'kind / cg' })}">${L('tab5.photo.th_kind')}</th>
      <th title="${L('common.param_prefix', { param: 'costume / face' })}">${L('tab5.photo.th_look')}</th>
      <th title="${L('common.param_prefix', { param: 'room' })}">${L('tab5.photo.th_room')}</th>
      <th title="${L('common.param_prefix', { param: 'preg' })}">${L('tab5.photo.th_preg')}</th>
      <th title="${L('common.param_prefix', { param: 'spent' })}">${L('tab5.photo.th_spent')}</th>
      <th>${L('tab5.photo.th_act')}</th>
    </tr></thead>`;
    const tbody = document.createElement('tbody');

    indexedPhotos.forEach(({ ph, origIdx }) => {
      const tr = document.createElement('tr');
      const isSpyCam = ph?.via === 'camera';

      // 時間
      const tdTime = document.createElement('td');
      const daySpan = document.createElement('span');
      daySpan.className = 'badge-day';
      daySpan.textContent = L('tab3.day_slot', { day: ph.day ?? '?', slot: formatPhotoSlot(ph.slot) });
      tdTime.appendChild(daySpan);
      tr.appendChild(tdTime);

      // 來源
      const tdSrc = document.createElement('td');
      const srcTag = document.createElement('span');
      srcTag.className = `mini-tag ${isSpyCam ? 'warn' : 'info'}`;
      srcTag.textContent = isSpyCam ? L('tab5.photo.src_cam') : L('tab5.photo.src_manual');
      if (isSpyCam) srcTag.title = 'via: camera';
      tdSrc.appendChild(srcTag);
      if (ph.secret) {
        const secTag = document.createElement('span');
        secTag.className = 'mini-tag';
        secTag.style.marginLeft = '4px';
        secTag.textContent = `🔒 ${L('tab5.photo.tag_secret')}`;
        secTag.title = 'secret: true';
        tdSrc.appendChild(secTag);
      }
      tr.appendChild(tdSrc);

      // 對象（含 with 同框對象）
      const tdAbout = document.createElement('td');
      const aboutStrong = document.createElement('strong');
      aboutStrong.textContent = getShortActorLabel(ph.about);
      tdAbout.appendChild(aboutStrong);
      if (ph.with) {
        const withSpan = document.createElement('span');
        withSpan.style.color = '#f5c2e7';
        withSpan.textContent = ` × ${getShortActorLabel(ph.with)}`;
        tdAbout.appendChild(withSpan);
      }
      tr.appendChild(tdAbout);

      // 種類（含 CG 細節提示）
      const tdKind = document.createElement('td');
      const kindSpan = document.createElement('span');
      kindSpan.textContent = formatPhotoKind(ph.kind);
      const cgTipParts = [`kind: ${ph.kind || '-'}`];
      if (ph.cg) {
        cgTipParts.push(`CG: pos=${ph.cg.pos || '-'}, inserted=${Boolean(ph.cg.inserted)}, creampie=${Boolean(ph.cg.creampie)}, cum=${ph.cg.cum ?? 0}`);
      }
      kindSpan.title = cgTipParts.join(' | ');
      tdKind.appendChild(kindSpan);
      if (ph.cg?.creampie) {
        const crTag = document.createElement('span');
        crTag.className = 'mini-tag warn';
        crTag.style.marginLeft = '5px';
        crTag.textContent = '💧';
        crTag.title = `creampie: true (cum: ${ph.cg.cum ?? 0})`;
        tdKind.appendChild(crTag);
      }
      tr.appendChild(tdKind);

      // 服裝 / 表情
      const tdLook = document.createElement('td');
      tdLook.innerHTML = `<code>${escapeHtml(ph.costume || '-')}</code> / <code>${escapeHtml(ph.face || '-')}</code>`;
      tr.appendChild(tdLook);

      // 地點（本地化房名，點擊開地圖）
      const tdRoom = document.createElement('td');
      if (ph.room) {
        const rmLink = document.createElement('span');
        rmLink.className = 'char-link';
        rmLink.textContent = formatPhotoRoom(ph.room);
        rmLink.title = `${formatPhotoRoomFull(ph.room)} (${ph.room})`;
        rmLink.onclick = () => {
          if (typeof openCharacterMapModal === 'function') openCharacterMapModal(ph.room);
        };
        tdRoom.appendChild(rmLink);
      } else {
        tdRoom.textContent = '-';
      }
      tr.appendChild(tdRoom);

      // 孕肚
      const tdPreg = document.createElement('td');
      tdPreg.textContent = ph.preg ? L('tab5.photo.preg_yes') : L('common.no');
      tr.appendChild(tdPreg);

      // 已消耗
      const tdSpent = document.createElement('td');
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(ph.spent);
      chk.onchange = (e) => { ph.spent = e.target.checked; notifyDataChanged(); };
      tdSpent.appendChild(chk);
      tr.appendChild(tdSpent);

      // 刪除
      const tdAct = document.createElement('td');
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('tab3.btn_delete');
      delBtn.onclick = () => { photos.splice(origIdx, 1); notifyDataChanged(); };
      tdAct.appendChild(delBtn);
      tr.appendChild(tdAct);

      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);
    pCard.appendChild(tbl);
  }
  area.appendChild(pCard);

  // ------------------------------------------
  // 3) 遺留偷拍暫存欄位 (pc.spy_shots) — 僅存檔內實際有資料時顯示
  // ------------------------------------------
  if (spyShots.length > 0) {
    const sCard = document.createElement('div');
    sCard.className = 'card';
    const sHead = document.createElement('h3');
    sHead.innerHTML = `<span>${L('tab5.photo.spy_title', { n: spyShots.length })}</span>`;
    const clrSpyBtn = document.createElement('button');
    clrSpyBtn.type = 'button';
    clrSpyBtn.className = 'danger-btn';
    clrSpyBtn.textContent = L('tab5.photo.btn_clear_spy');
    clrSpyBtn.onclick = () => {
      if (confirm(L('tab5.photo.confirm_clear_spy', { n: spyShots.length }))) {
        saveData.pc.spy_shots = [];
        notifyDataChanged();
      }
    };
    sHead.appendChild(clrSpyBtn);
    sCard.appendChild(sHead);

    const list = document.createElement('div');
    list.style.cssText = 'display:flex; flex-direction:column; gap:6px;';
    spyShots.forEach((shot, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.83em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
      const code = document.createElement('code');
      code.textContent = JSON.stringify(shot);
      row.appendChild(code);
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('tab3.btn_delete');
      delBtn.onclick = () => { spyShots.splice(idx, 1); notifyDataChanged(); };
      row.appendChild(delBtn);
      list.appendChild(row);
    });
    sCard.appendChild(list);
    area.appendChild(sCard);
  }
}