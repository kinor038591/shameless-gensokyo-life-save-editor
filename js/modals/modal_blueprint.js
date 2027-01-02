// === 共用彈窗：📋 角色範本與依原型重骰彈窗（v4.9.2：自 blueprint_manager.js 拆離，供 Tab 2 總表、單角彈窗與職業介紹所共用） ===

const _bpSelectedId = {};
const _bpPendingRerollByKey = {}; // { [selKey]: { bp, saveRef, objRef, lockedFields: Set, lockedTalents: Set } }
let _bpApplyName = false;
let _bpHeroUniversal = false;
let _bpRerollMode = 'random_archetype';
let _bpPcRerollMode = 'balanced';
let _bpRerollStats = true;
let _bpRerollTalents = true;
let _bpRerollName = false;
let _bpApplyResources = false;
let _bpRerollResources = false;

function _bpL(key, fallback, vars = null) {
  let out = fallback;
  if (typeof L === 'function') {
    const v = L(key, vars);
    if (v && v !== key) out = v;
  }
  if (vars && typeof out === 'string') {
    out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? String(vars[k]) : m));
  }
  return out;
}

function getBpSelKey(type, effectiveKey, isRecruit = false) {
  return (effectiveKey !== null && effectiveKey !== undefined)
    ? `${type}_${isRecruit ? 'rec_' : ''}${effectiveKey}`
    : type;
}

// 決策 5：換檔與全部復原時清空範本選取與重骰快取
function resetBlueprintModalCaches() {
  Object.keys(_bpSelectedId).forEach(k => { delete _bpSelectedId[k]; });
  Object.keys(_bpPendingRerollByKey).forEach(k => { delete _bpPendingRerollByKey[k]; });
}

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(resetBlueprintModalCaches);
}

// 當房客管理彈窗刪除本次新增房客時，同步清除該房客之範本快取鍵
function clearBlueprintManCacheKey(mKey) {
  if (!mKey) return;
  const selKey = getBpSelKey('man', mKey, false);
  delete _bpSelectedId[selKey];
  delete _bpPendingRerollByKey[selKey];
}

// 當房客管理彈窗調整編號時，同步搬移範本選取與重骰快取鍵
function remapBlueprintManCacheKeys(idMap) {
  if (!idMap || typeof idMap !== 'object') return;
  const keyMap = {};
  Object.entries(idMap).forEach(([oldK, newK]) => {
    if (oldK && newK && oldK !== newK) {
      keyMap[getBpSelKey('man', oldK, false)] = getBpSelKey('man', newK, false);
    }
  });
  const remapCacheObj = (cache) => {
    const tmp = [];
    Object.keys(keyMap).forEach((ok, idx) => {
      if (Object.prototype.hasOwnProperty.call(cache, ok)) {
        const tk = `__bp_tmp_${idx}__`;
        cache[tk] = cache[ok];
        delete cache[ok];
        tmp.push({ tk, nk: keyMap[ok] });
      }
    });
    tmp.forEach(({ tk, nk }) => {
      cache[nk] = cache[tk];
      delete cache[tk];
    });
  };
  remapCacheObj(_bpSelectedId);
  remapCacheObj(_bpPendingRerollByKey);
}

function getStoredPendingEntry(selKey, targetObj = null) {
  const entry = _bpPendingRerollByKey[selKey];
  if (!entry) return null;
  if (entry.saveRef !== saveData || (targetObj && entry.objRef && entry.objRef !== targetObj)) {
    delete _bpPendingRerollByKey[selKey];
    return null;
  }
  if (!(entry.lockedFields instanceof Set)) entry.lockedFields = new Set();
  if (!(entry.lockedTalents instanceof Set)) entry.lockedTalents = new Set();
  return entry;
}

function getStoredPendingReroll(selKey, targetObj = null) {
  return getStoredPendingEntry(selKey, targetObj)?.bp || null;
}

function setStoredPendingReroll(selKey, bp, targetObj = null, preserveLocks = false) {
  if (!bp) {
    delete _bpPendingRerollByKey[selKey];
    return;
  }
  const prev = preserveLocks ? getStoredPendingEntry(selKey, targetObj) : null;
  _bpPendingRerollByKey[selKey] = {
    bp,
    saveRef: saveData,
    objRef: targetObj,
    lockedFields: prev ? new Set(prev.lockedFields) : new Set(),
    lockedTalents: prev ? new Set(prev.lockedTalents) : new Set()
  };
}

// ==========================================
// 1. 整包 JSON 備份匯出／匯入檔案互動（呼叫 blueprint_manager.js 純資料層）
// ==========================================
function exportAllBlueprintsJSON() {
  const payload = buildAllBlueprintsExportPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `sgl_blueprints_backup_${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function triggerImportBlueprintsJSON(onImported) {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = '.json,application/json';
  inp.onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const res = importAllBlueprintsPayload(parsed);
        if (!res.ok) {
          if (res.storageError && typeof notifyStorageWriteFailure === 'function') {
            notifyStorageWriteFailure(res.reason);
          } else {
            showToast(L('bp.import_invalid'), { type: 'error' });
          }
          return;
        }
        showToast(L('bp.import_ok', { man: res.manCount, hero: res.heroCount, pc: res.pcCount || 0, roster: res.rosterCount }), { type: 'success' });
        if (typeof onImported === 'function') onImported();
      } catch (err) {
        showToast(L('msg.json_parse_err', { err: err.message }), { type: 'error' });
      }
    };
    reader.readAsText(file);
  };
  inp.click();
}

// ==========================================
// 2. 共用範本與依原型重骰彈窗
// ==========================================
function openBlueprintModal({ type, title, hint, targetObj, heroKey = null, targetKey = null, isRecruit = false }) {
  const effectiveKey = targetKey ?? heroKey;
  const selKey = getBpSelKey(type, effectiveKey, isRecruit);

  if (type === 'man' && !getStoredPendingReroll(selKey, targetObj) && typeof generateRecruitProfile === 'function') {
    const grouped = getGroupedBlueprints('man', effectiveKey, isRecruit, targetObj);
    const chosenId = (_bpSelectedId[selKey] && grouped.all.some(b => b.id === _bpSelectedId[selKey]))
      ? _bpSelectedId[selKey]
      : (grouped.all[0]?.id || '');
    const selectedBp = grouped.all.find(b => b.id === chosenId) || null;
    const diffCount = selectedBp
      ? countManBlueprintDiffs(targetObj, selectedBp, { isRecruit, applyName: _bpApplyName, applyStats: true, applyTalents: true })
      : 0;
    if (!selectedBp || diffCount === 0) {
      const autoPreview = buildRerollManBlueprint(_bpRerollMode, targetObj, isRecruit);
      if (autoPreview) setStoredPendingReroll(selKey, autoPreview, targetObj, false);
    }
  }

  openModal(title, (body) => {
    // 範本模式專用的「單項保留原值」集合（與重骰模式的留牌鎖定徹底獨立、互不衝突）
    const templateSkipped = { fields: new Set(), talents: new Set() };
    const clearTemplateSkipped = () => {
      templateSkipped.fields.clear();
      templateSkipped.talents.clear();
    };
    const renderBody = () => {
      body.innerHTML = '';
      const bpWrap = document.createElement('div');
      bpWrap.className = 'bp-modal-body';
      if (hint) {
        const hintDiv = document.createElement('div');
        hintDiv.className = 'hint';
        hintDiv.style.marginBottom = '10px';
        hintDiv.textContent = hint;
        bpWrap.appendChild(hintDiv);
      }
      bpWrap.appendChild(buildBlueprintToolbar({
        type,
        targetObj,
        heroKey,
        targetKey: effectiveKey,
        isRecruit,
        pendingEntry: getStoredPendingEntry(selKey, targetObj),
        templateSkipped,
        onClearTemplateSkipped: clearTemplateSkipped,
        onSetPendingReroll: (nextBp, preserveLocks = false) => {
          clearTemplateSkipped();
          setStoredPendingReroll(selKey, nextBp, targetObj, preserveLocks);
          renderBody();
        },
        onRefresh: (dataChanged) => {
          clearTemplateSkipped();
          setStoredPendingReroll(selKey, null);
          renderBody();
          if (dataChanged) notifyDataChanged();
        }
      }));
      body.appendChild(bpWrap);
    };
    renderBody();
  });
}

function buildBlueprintToolbar({
  type,
  targetObj,
  heroKey = null,
  targetKey = null,
  isRecruit = false,
  pendingEntry = null,
  templateSkipped = null,
  onClearTemplateSkipped = null,
  onSetPendingReroll = null,
  onRefresh
}) {
  const pendingRerollBp = pendingEntry?.bp || null;
  const rerollLockedFields = pendingEntry?.lockedFields || null;
  const rerollLockedTalents = pendingEntry?.lockedTalents || null;

  const wrap = document.createElement('div');
  const previewBox = document.createElement('div');
  previewBox.style.cssText = 'margin-top:10px; padding-top:10px; border-top:1px solid #313244;';
  wrap.className = 'card';
  wrap.style.cssText = 'margin-bottom:12px; padding:10px 12px; background:#11111b; border:1px solid #313244;';

  const row = document.createElement('div');
  row.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;';

  const effectiveKey = targetKey ?? heroKey;
  const selKey = getBpSelKey(type, effectiveKey, isRecruit);
  const grouped = getGroupedBlueprints(type, effectiveKey, isRecruit, targetObj);
  if (_bpSelectedId[selKey] && !grouped.all.some(b => b.id === _bpSelectedId[selKey])) {
    _bpSelectedId[selKey] = grouped.all[0]?.id || '';
  } else if (!_bpSelectedId[selKey] && grouped.all.length > 0) {
    _bpSelectedId[selKey] = grouped.all[0].id;
  }

  // 儲存為自訂範本
  const nameInp = document.createElement('input');
  nameInp.type = 'text';
  nameInp.placeholder = L('bp.name_ph');
  nameInp.style.cssText = 'width:155px; padding:5px 8px;';

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.className = 'small-btn secondary';
  saveBtn.textContent = L('bp.btn_save');
  saveBtn.onclick = async () => {
    const curList = loadBlueprints(type);
    const defaultName = type === 'man'
      ? (targetObj.name || L('bp.default_man_name', { idx: curList.length + 1 }))
      : (type === 'pc'
        ? (targetObj.name || _bpL('bp.default_pc_name', '主角範本 #{idx}', { idx: curList.length + 1 }))
        : L('bp.default_hero_name', { idx: curList.length + 1 }));
    const bpName = (nameInp.value || '').trim() || defaultName;
    const extracted = type === 'man'
      ? extractManBlueprint(targetObj, isRecruit)
      : (type === 'pc'
        ? extractPcBlueprint(targetObj, saveData)
        : { ...extractHeroBlueprint(targetObj), scope: (_bpHeroUniversal || !heroKey) ? 'all' : heroKey });

    // B4-BUG-05：女角範本以 (scope || 'all')::name 檢查同名，不跨女角覆寫他人專屬範本
    const nextUniqueKey = getBlueprintUniqueKey(type, { ...extracted, name: bpName });
    const existIdx = curList.findIndex(b => getBlueprintUniqueKey(type, b) === nextUniqueKey);
    if (existIdx >= 0) {
      if (!(await showConfirmDialog(L('bp.overwrite_confirm', { name: bpName }), { danger: true }))) return;
      curList[existIdx] = { ...curList[existIdx], ...extracted, name: bpName };
      _bpSelectedId[selKey] = curList[existIdx].id;
    } else {
      const newId = `bp_${type}_${Date.now()}`;
      curList.push({ id: newId, name: bpName, ...extracted });
      _bpSelectedId[selKey] = newId;
    }
    const saveRes = saveBlueprints(type, curList);
    if (saveRes && saveRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(saveRes.reason);
    }
    if (typeof onRefresh === 'function') onRefresh(false);
  };

  row.appendChild(nameInp);
  row.appendChild(saveBtn);

  if (type === 'hero' && heroKey) {
    const uniLbl = document.createElement('label');
    uniLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:help; user-select:none;';
    uniLbl.title = L('bp.scope_universal_tip');
    const uniChk = document.createElement('input');
    uniChk.type = 'checkbox';
    uniChk.checked = _bpHeroUniversal;
    uniChk.onchange = (e) => { _bpHeroUniversal = e.target.checked; };
    uniLbl.appendChild(uniChk);
    uniLbl.appendChild(document.createTextNode(L('bp.scope_universal')));
    row.appendChild(uniLbl);
  }

  const sep1 = document.createElement('span');
  sep1.style.color = '#585b70';
  sep1.textContent = '|';
  row.appendChild(sep1);

  const sel = document.createElement('select');
  sel.style.cssText = 'width:auto; min-width:190px; padding:5px 8px;';

  const appendOptGroup = (label, items, formatter) => {
    if (!items || items.length === 0) return;
    const og = document.createElement('optgroup');
    og.label = label;
    items.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = formatter(b);
      og.appendChild(opt);
    });
    sel.appendChild(og);
  };

  if (grouped.all.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = L('bp.select_empty');
    sel.appendChild(opt);
    sel.disabled = true;
  } else if (type === 'hero') {
    const hShort = heroKey ? getHeroineName(heroKey, true) : '';
    appendOptGroup(L('bp.group_hero_exclusive', { name: hShort }), grouped.customExclusive, b => `🎀 ${b.name}`);
    appendOptGroup(L('bp.group_hero_universal'), grouped.customUniversal, b => `🌐 ${b.name}`);
    appendOptGroup(L('bp.group_starters'), grouped.starters, b => b.name);
    appendOptGroup(L('bp.group_hero_readonly', { name: hShort }), grouped.readOnlyList, b => (
      b.kind === 'default' ? L('bp.opt_default_fmt', { name: b.name }) : L('bp.opt_orig_fmt', { name: b.name })
    ));
    sel.value = _bpSelectedId[selKey];
  } else if (type === 'pc') {
    appendOptGroup(L('bp.group_custom'), grouped.custom, b => `👤 ${b.name}`);
    appendOptGroup(L('bp.group_starters'), grouped.starters, b => b.name);
    appendOptGroup(L('bp.group_save_orig'), grouped.saveOrig, b => L('bp.opt_orig_fmt', { name: b.name }));
    sel.value = _bpSelectedId[selKey];
  } else {
    appendOptGroup(L('bp.group_custom'), grouped.custom, b => `📋 ${b.name}`);
    appendOptGroup(L('bp.group_save_orig'), grouped.saveOrig, b => L('bp.opt_orig_fmt', { name: b.name }));
    sel.value = _bpSelectedId[selKey];
  }

  const getSelected = () => getGroupedBlueprints(type, effectiveKey, isRecruit, targetObj).all.find(b => b.id === _bpSelectedId[selKey]);

  const applyBtn = document.createElement('button');
  applyBtn.type = 'button';
  applyBtn.className = 'small-btn';
  applyBtn.textContent = L('bp.btn_apply');
  applyBtn.disabled = grouped.all.length === 0 || Boolean(pendingRerollBp);
  applyBtn.onclick = () => {
    if (pendingRerollBp) return;
    const bp = getSelected();
    if (!bp) return;
    const skipFields = templateSkipped?.fields || null;
    const skipTalents = templateSkipped?.talents || null;
    if (type === 'man') {
      applyManBlueprint(targetObj, bp, {
        isRecruit,
        applyName: _bpApplyName,
        applyStats: true,
        applyTalents: true,
        skipFields,
        skipTalents
      });
      if (typeof renderSubNav === 'function' && _bpApplyName && !(skipFields && skipFields.has('name'))) renderSubNav();
    } else if (type === 'pc') {
      applyPcBlueprint(targetObj, bp, {
        rootObj: saveData,
        applyName: _bpApplyName,
        applyResources: _bpApplyResources,
        applyStats: true,
        applyTalents: true,
        skipFields,
        skipTalents
      });
      if (typeof renderSubNav === 'function' && _bpApplyName && !(skipFields && skipFields.has('name'))) renderSubNav();
    } else {
      applyHeroBlueprint(targetObj, bp, { skipFields, skipTalents, heroKey });
    }
    if (typeof onRefresh === 'function') onRefresh(true);
  };

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'danger-btn';
  delBtn.style.padding = '5px 10px';
  delBtn.textContent = L('bp.btn_del');

  const syncDelBtnState = () => {
    const cur = getSelected();
    const isRO = !cur || !!cur.readOnly;
    delBtn.disabled = isRO;
    delBtn.title = (cur && cur.readOnly) ? L('bp.readonly_del_tip') : '';
  };
  syncDelBtnState();

  let applyRollBtnRef = null;

  const revertSingleRerollField = (fieldKey) => {
    if (!pendingRerollBp?.data || !targetObj) return;
    if (fieldKey === 'name') {
      pendingRerollBp.charName = targetObj.name || '';
    } else if (type === 'pc' && fieldKey === 'ap') {
      pendingRerollBp.data.ap = Number(saveData?.ap ?? 5);
    } else if (type === 'pc' && fieldKey === 'trust') {
      pendingRerollBp.data.trust = Number(targetObj.reputation?.trust ?? 0);
    } else if (fieldKey === 'natural_ntr') {
      pendingRerollBp.data.natural_ntr = Boolean(targetObj.natural_ntr ?? true);
    } else if (fieldKey.startsWith('axes.')) {
      const axProp = fieldKey.slice(5);
      if (!pendingRerollBp.data.axes) pendingRerollBp.data.axes = {};
      pendingRerollBp.data.axes[axProp] = targetObj.axes?.[axProp];
    } else {
      pendingRerollBp.data[fieldKey] = targetObj[fieldKey];
    }
    if (rerollLockedFields) rerollLockedFields.delete(fieldKey);
    updatePreview();
  };

  const revertSingleRerollTalent = (tId, isAdded) => {
    if (!pendingRerollBp?.data) return;
    const curList = Array.isArray(pendingRerollBp.data.talents) ? [...pendingRerollBp.data.talents] : [];
    if (isAdded) {
      pendingRerollBp.data.talents = curList.filter(x => x !== tId);
      if (rerollLockedTalents) rerollLockedTalents.delete(tId);
    } else if (!curList.includes(tId)) {
      curList.push(tId);
      pendingRerollBp.data.talents = curList;
    }
    updatePreview();
  };

  const updatePreview = () => {
    const activeBp = pendingRerollBp || getSelected();
    const isReroll = Boolean(pendingRerollBp);
    const diffCount = renderBlueprintDiffPreview(previewBox, {
      type,
      targetObj,
      heroKey,
      bp: activeBp,
      isRecruit,
      isReroll,
      applyName: isReroll ? _bpRerollName : _bpApplyName,
      applyResources: isReroll ? _bpRerollResources : _bpApplyResources,
      applyStats: isReroll ? _bpRerollStats : true,
      applyTalents: isReroll ? _bpRerollTalents : true,
      lockedFields: isReroll ? rerollLockedFields : templateSkipped?.fields,
      lockedTalents: isReroll ? rerollLockedTalents : templateSkipped?.talents,
      onToggleLockField: (fieldKey) => {
        if (isReroll && rerollLockedFields) {
          if (rerollLockedFields.has(fieldKey)) rerollLockedFields.delete(fieldKey);
          else rerollLockedFields.add(fieldKey);
          updatePreview();
        } else if (!isReroll && templateSkipped) {
          if (templateSkipped.fields.has(fieldKey)) templateSkipped.fields.delete(fieldKey);
          else templateSkipped.fields.add(fieldKey);
          updatePreview();
        }
      },
      onToggleLockTalent: (tId, isRemovedInPreview) => {
        if (isReroll && rerollLockedTalents && pendingRerollBp?.data) {
          if (rerollLockedTalents.has(tId)) {
            rerollLockedTalents.delete(tId);
          } else {
            if (isRemovedInPreview) {
              const curList = Array.isArray(pendingRerollBp.data.talents) ? [...pendingRerollBp.data.talents] : [];
              if (!curList.includes(tId)) {
                curList.push(tId);
                pendingRerollBp.data.talents = curList;
              }
            }
            rerollLockedTalents.add(tId);
          }
          updatePreview();
        } else if (!isReroll && templateSkipped) {
          if (templateSkipped.talents.has(tId)) templateSkipped.talents.delete(tId);
          else templateSkipped.talents.add(tId);
          updatePreview();
        }
      },
      onRevertField: isReroll ? (fieldKey) => revertSingleRerollField(fieldKey) : null,
      onRevertTalent: isReroll ? (tId, isAdded) => revertSingleRerollTalent(tId, isAdded) : null,
      onUnlockAll: () => {
        if (isReroll) {
          if (rerollLockedFields) rerollLockedFields.clear();
          if (rerollLockedTalents) rerollLockedTalents.clear();
        } else if (typeof onClearTemplateSkipped === 'function') {
          onClearTemplateSkipped();
        }
        updatePreview();
      }
    });

    if (applyRollBtnRef) {
      applyRollBtnRef.disabled = diffCount === 0;
      applyRollBtnRef.title = diffCount === 0 ? L('bp.preview.no_changes_tip') : '';
    }
    if (!isReroll) {
      applyBtn.disabled = grouped.all.length === 0 || diffCount === 0;
      applyBtn.title = (grouped.all.length > 0 && diffCount === 0) ? L('bp.preview.no_changes_tip') : '';
    } else {
      // B4-BUG-06：重骰預覽模式下停用頂部套用範本鈕，防誤套未預覽之範本
      applyBtn.disabled = true;
      const disLoc = L('bp.reroll.apply_tpl_disabled_tip');
      applyBtn.title = (disLoc && disLoc !== 'bp.reroll.apply_tpl_disabled_tip')
        ? disLoc
        : '目前為隨機重骰預覽模式，請使用下方「✓ 套用重骰結果」或先「↺ 切回範本預覽」';
    }
  };

  sel.onchange = (e) => {
    _bpSelectedId[selKey] = e.target.value;
    if (typeof onClearTemplateSkipped === 'function') onClearTemplateSkipped();
    syncDelBtnState();
    if (pendingRerollBp && typeof onSetPendingReroll === 'function') {
      onSetPendingReroll(null, false);
    } else {
      updatePreview();
    }
  };

  delBtn.onclick = async () => {
    const bp = getSelected();
    if (!bp || bp.readOnly) return;
    if (!(await showConfirmDialog(L('bp.del_confirm', { name: bp.name }), { danger: true }))) return;
    const next = loadBlueprints(type).filter(b => b.id !== bp.id);
    const saveRes = saveBlueprints(type, next);
    if (saveRes && saveRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(saveRes.reason);
    }
    _bpSelectedId[selKey] = getGroupedBlueprints(type, effectiveKey, isRecruit, targetObj).all[0]?.id || '';
    if (typeof onRefresh === 'function') onRefresh(false);
  };

  row.appendChild(sel);
  row.appendChild(applyBtn);

  if (type === 'man' || type === 'pc') {
    const chkLbl = document.createElement('label');
    chkLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = _bpApplyName;
    chk.onchange = (e) => { _bpApplyName = e.target.checked; updatePreview(); };
    chkLbl.appendChild(chk);
    chkLbl.appendChild(document.createTextNode(L('bp.apply_name')));
    row.appendChild(chkLbl);
  }
  if (type === 'pc') {
    const resLbl = document.createElement('label');
    resLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    resLbl.title = _bpL('bp.apply_resources_tip', '勾選後同步覆寫 AP、金錢、保險套與信賴度（預設僅套用外觀、能力與素質）');
    const resChk = document.createElement('input');
    resChk.type = 'checkbox';
    resChk.checked = _bpApplyResources;
    resChk.onchange = (e) => { _bpApplyResources = e.target.checked; updatePreview(); };
    resLbl.append(resChk, document.createTextNode(_bpL('bp.apply_resources', '套用資源 (AP/金錢/套/信賴)')));
    row.appendChild(resLbl);
  }

  row.appendChild(delBtn);

  const sep2 = document.createElement('span');
  sep2.style.color = '#585b70';
  sep2.textContent = '|';

  const expBtn = document.createElement('button');
  expBtn.type = 'button';
  expBtn.className = 'small-btn secondary';
  expBtn.textContent = L('bp.btn_export_all');
  expBtn.title = L('bp.btn_export_all_tip');
  expBtn.onclick = () => exportAllBlueprintsJSON();

  const impBtn = document.createElement('button');
  impBtn.type = 'button';
  impBtn.className = 'small-btn secondary';
  impBtn.textContent = L('bp.btn_import_all');
  impBtn.title = L('bp.btn_import_all_tip');
  impBtn.onclick = () => triggerImportBlueprintsJSON(() => {
    if (typeof onRefresh === 'function') onRefresh(false);
  });

  row.appendChild(sep2);
  row.appendChild(expBtn);
  row.appendChild(impBtn);

  wrap.appendChild(row);

  // 房客專屬：🎲 依原型隨機重骰列 ＋ 🎲 隨機換名預覽 ＋ 四維／素質／換名獨立開關
  if (type === 'man' && typeof generateRecruitProfile === 'function' && typeof onSetPendingReroll === 'function') {
    const rerollBar = document.createElement('div');
    rerollBar.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:10px; padding-top:10px; border-top:1px dashed #313244;';

    const titleSpan = document.createElement('span');
    titleSpan.style.cssText = 'font-size:0.84em; font-weight:bold; color:#cba6f7;';
    titleSpan.textContent = L('bp.reroll.title');
    rerollBar.appendChild(titleSpan);

    const archSel = document.createElement('select');
    archSel.style.cssText = 'width:auto; min-width:170px; padding:5px 8px;';
    const availArch = (typeof getAvailableRecruitArchetypeKeys === 'function')
      ? getAvailableRecruitArchetypeKeys()
      : Object.keys(RECRUIT_ARCHETYPES || {});
    const validReroll = new Set(['random_archetype', 'chaos', ...availArch]);
    if (!validReroll.has(_bpRerollMode)) _bpRerollMode = 'random_archetype';

    [
      ['random_archetype', L('recruit.mode_random_arch')],
      ['chaos', L('recruit.mode_chaos')],
      ...availArch.map(k => [k, L(`recruit.arch.${k}`)])
    ].forEach(([val, lbl]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = lbl;
      archSel.appendChild(o);
    });
    archSel.value = _bpRerollMode;
    archSel.onchange = (e) => { _bpRerollMode = e.target.value; };
    rerollBar.appendChild(archSel);

    const rollBtn = document.createElement('button');
    rollBtn.type = 'button';
    rollBtn.className = 'small-btn purple-btn';
    rollBtn.textContent = L('bp.reroll.btn_roll');
    rollBtn.onclick = () => {
      const prevHeld = pendingEntry
        ? { bp: pendingRerollBp, lockedFields: rerollLockedFields, lockedTalents: rerollLockedTalents }
        : null;
      const nextPreview = buildRerollManBlueprint(_bpRerollMode, targetObj, isRecruit, prevHeld);
      if (nextPreview) onSetPendingReroll(nextPreview, true);
    };
    rerollBar.appendChild(rollBtn);

    const rollNameBtn = document.createElement('button');
    rollNameBtn.type = 'button';
    rollNameBtn.className = 'small-btn secondary';
    rollNameBtn.textContent = L('bp.reroll.btn_roll_name');
    rollNameBtn.title = L('bp.reroll.btn_roll_name_tip');
    rollNameBtn.onclick = () => {
      _bpRerollName = true;
      if (pendingRerollBp) {
        if (rerollLockedFields) rerollLockedFields.delete('name');
        // B4-BUG-01：將目前預覽名與候選人名單一併避開
        const avoid = collectBlueprintAvoidNames(targetObj, isRecruit, [pendingRerollBp.charName || '']);
        const nextName = (typeof pickRandomRecruitName === 'function')
          ? pickRandomRecruitName(avoid)
          : (targetObj?.name || '');
        pendingRerollBp.charName = nextName;
        onSetPendingReroll(pendingRerollBp, true);
      } else {
        const namePreview = buildNameOnlyRerollBlueprint(targetObj, isRecruit);
        if (namePreview) onSetPendingReroll(namePreview, false);
      }
    };
    rerollBar.appendChild(rollNameBtn);

    if (!isRecruit) {
      const stLbl = document.createElement('label');
      stLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
      const stChk = document.createElement('input');
      stChk.type = 'checkbox';
      stChk.checked = _bpRerollStats;
      stChk.onchange = (e) => { _bpRerollStats = e.target.checked; updatePreview(); };
      stLbl.append(stChk, document.createTextNode(L('bp.reroll.chk_stats')));
      rerollBar.appendChild(stLbl);
    }

    const tlLbl = document.createElement('label');
    tlLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    const tlChk = document.createElement('input');
    tlChk.type = 'checkbox';
    tlChk.checked = _bpRerollTalents;
    tlChk.onchange = (e) => { _bpRerollTalents = e.target.checked; updatePreview(); };
    tlLbl.append(tlChk, document.createTextNode(L('bp.reroll.chk_talents')));
    rerollBar.appendChild(tlLbl);

    const nmLbl = document.createElement('label');
    nmLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    const nmChk = document.createElement('input');
    nmChk.type = 'checkbox';
    nmChk.checked = _bpRerollName;
    nmChk.onchange = (e) => { _bpRerollName = e.target.checked; updatePreview(); };
    nmLbl.append(nmChk, document.createTextNode(L('bp.reroll.chk_name')));
    rerollBar.appendChild(nmLbl);

    if (pendingRerollBp) {
      const applyRollBtn = document.createElement('button');
      applyRollBtn.type = 'button';
      applyRollBtn.className = 'small-btn green-btn';
      applyRollBtn.textContent = L('bp.reroll.btn_apply');
      applyRollBtn.onclick = () => {
        applyManBlueprint(targetObj, pendingRerollBp, {
          isRecruit,
          applyName: _bpRerollName,
          applyStats: _bpRerollStats,
          applyTalents: _bpRerollTalents
        });
        if (isRecruit && typeof RECRUIT_ARCHETYPE_META !== 'undefined' && pendingRerollBp.rolledArch) {
          RECRUIT_ARCHETYPE_META.set(targetObj, pendingRerollBp.rolledArch);
        }
        if (typeof renderSubNav === 'function' && _bpRerollName) renderSubNav();
        if (typeof onRefresh === 'function') onRefresh(true);
      };
      applyRollBtnRef = applyRollBtn;

      const cancelRollBtn = document.createElement('button');
      cancelRollBtn.type = 'button';
      cancelRollBtn.className = 'small-btn secondary';
      cancelRollBtn.textContent = L('bp.reroll.btn_cancel');
      cancelRollBtn.onclick = () => onSetPendingReroll(null, false);

      rerollBar.append(applyRollBtn, cancelRollBtn);
    }

    wrap.appendChild(rerollBar);
  }

  // 主角專屬：🎲 依風格隨機重骰列 ＋ 🎲 隨機換名預覽 ＋ 能力／素質／換名獨立開關
  if (type === 'pc' && typeof buildRerollPcBlueprint === 'function' && typeof onSetPendingReroll === 'function') {
    const pcRerollBar = document.createElement('div');
    pcRerollBar.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:10px; padding-top:10px; border-top:1px dashed #313244;';

    const titleSpan = document.createElement('span');
    titleSpan.style.cssText = 'font-size:0.84em; font-weight:bold; color:#cba6f7;';
    titleSpan.textContent = _bpL('bp.pc_reroll.title', '🎲 主角隨機重骰：');
    pcRerollBar.appendChild(titleSpan);

    const modeSel = document.createElement('select');
    modeSel.style.cssText = 'width:auto; min-width:165px; padding:5px 8px;';
    [
      ['balanced', _bpL('bp.pc_reroll.mode_balanced', '🌱 均衡標準')],
      ['growth',   _bpL('bp.pc_reroll.mode_growth',   '📈 高速成長偏向')],
      ['potent',   _bpL('bp.pc_reroll.mode_potent',   '🔥 精力強勢偏向')],
      ['all',      _bpL('bp.pc_reroll.mode_all',      '🎲 完全隨機')]
    ].forEach(([val, lbl]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = lbl;
      modeSel.appendChild(o);
    });
    modeSel.value = _bpPcRerollMode;
    modeSel.onchange = (e) => { _bpPcRerollMode = e.target.value; };
    pcRerollBar.appendChild(modeSel);

    const rollBtn = document.createElement('button');
    rollBtn.type = 'button';
    rollBtn.className = 'small-btn purple-btn';
    rollBtn.textContent = L('bp.reroll.btn_roll');
    rollBtn.onclick = () => {
      const prevHeld = pendingEntry
        ? { bp: pendingRerollBp, prevBp: pendingRerollBp, lockedFields: rerollLockedFields, lockedTalents: rerollLockedTalents }
        : null;
      const nextPreview = buildRerollPcBlueprint(_bpPcRerollMode, targetObj, saveData, prevHeld);
      if (nextPreview) onSetPendingReroll(nextPreview, true);
    };
    pcRerollBar.appendChild(rollBtn);

    const rollNameBtn = document.createElement('button');
    rollNameBtn.type = 'button';
    rollNameBtn.className = 'small-btn secondary';
    rollNameBtn.textContent = L('bp.reroll.btn_roll_name');
    rollNameBtn.title = L('bp.reroll.btn_roll_name_tip');
    rollNameBtn.onclick = () => {
      _bpRerollName = true;
      if (pendingRerollBp) {
        if (rerollLockedFields) rerollLockedFields.delete('name');
        const avoid = collectBlueprintAvoidNames(targetObj, false, [pendingRerollBp.charName || '']);
        const nextName = (typeof pickRandomRecruitName === 'function')
          ? pickRandomRecruitName(avoid)
          : (targetObj?.name || '');
        pendingRerollBp.charName = nextName;
        onSetPendingReroll(pendingRerollBp, true);
      } else if (typeof buildPcNameOnlyRerollBlueprint === 'function') {
        const namePreview = buildPcNameOnlyRerollBlueprint(targetObj, saveData);
        if (namePreview) onSetPendingReroll(namePreview, false);
      }
    };
    pcRerollBar.appendChild(rollNameBtn);

    const mkRerollChk = (lblTxt, checked, onChg) => {
      const l = document.createElement('label');
      l.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
      const c = document.createElement('input');
      c.type = 'checkbox';
      c.checked = checked;
      c.onchange = (e) => { onChg(e.target.checked); updatePreview(); };
      l.append(c, document.createTextNode(lblTxt));
      return l;
    };
    pcRerollBar.append(
      mkRerollChk(L('bp.reroll.chk_stats'), _bpRerollStats, v => { _bpRerollStats = v; }),
      mkRerollChk(L('bp.reroll.chk_talents'), _bpRerollTalents, v => { _bpRerollTalents = v; }),
      mkRerollChk(L('bp.reroll.chk_name'), _bpRerollName, v => { _bpRerollName = v; })
    );

    if (pendingRerollBp) {
      const applyRollBtn = document.createElement('button');
      applyRollBtn.type = 'button';
      applyRollBtn.className = 'small-btn green-btn';
      applyRollBtn.textContent = L('bp.reroll.btn_apply');
      applyRollBtn.onclick = () => {
        applyPcBlueprint(targetObj, pendingRerollBp, {
          rootObj: saveData,
          applyName: _bpRerollName,
          applyResources: _bpRerollResources,
          applyStats: _bpRerollStats,
          applyTalents: _bpRerollTalents
        });
        if (typeof renderSubNav === 'function' && _bpRerollName) renderSubNav();
        if (typeof onRefresh === 'function') onRefresh(true);
      };
      applyRollBtnRef = applyRollBtn;

      const cancelRollBtn = document.createElement('button');
      cancelRollBtn.type = 'button';
      cancelRollBtn.className = 'small-btn secondary';
      cancelRollBtn.textContent = L('bp.reroll.btn_cancel');
      cancelRollBtn.onclick = () => onSetPendingReroll(null, false);

      pcRerollBar.append(applyRollBtn, cancelRollBtn);
    }

    wrap.appendChild(pcRerollBar);
  }

  updatePreview();
  wrap.appendChild(previewBox);
  return wrap;
}

// ==========================================
// 3. 範本／重骰內容預覽與「當前 vs. 目標」分區固定全顯示差異比較元件
// ==========================================
function renderBlueprintDiffPreview(container, {
  type,
  targetObj,
  heroKey = '',
  bp,
  isRecruit = false,
  isReroll = false,
  applyName = false,
  applyResources = false,
  applyStats = true,
  applyTalents = true,
  lockedFields = null,
  lockedTalents = null,
  onToggleLockField = null,
  onToggleLockTalent = null,
  onRevertField = null,
  onRevertTalent = null,
  onUnlockAll = null
}) {
  container.innerHTML = '';
  if (!bp || !bp.data || !targetObj) {
    const emptyEl = document.createElement('div');
    emptyEl.style.cssText = 'font-size:0.84em; color:#6c7086; padding:6px 0;';
    emptyEl.textContent = L('bp.preview.empty');
    container.appendChild(emptyEl);
    return 0;
  }

  const d = bp.data;
  // B4-ENH-04：使用 i18n Studio v2.5 可靜態偵測之直呼 L(`prefix.${val}`)
  const fmtOptLabel = (val, lookupFn) => {
    if (val === undefined || val === null || val === '') return L('common.none');
    const txt = lookupFn(val);
    return txt || String(val);
  };
  const fmtManFieldOpt = (field, val) => fmtOptLabel(val, (v) => {
    if (field === 'pattern') { const t = L(`man.field.pattern.${v}`); return t !== `man.field.pattern.${v}` ? t : ''; }
    if (field === 'power') { const t = L(`man.field.power.${v}`); return t !== `man.field.power.${v}` ? t : ''; }
    if (field === 'size') { const t = L(`man.field.size.${v}`); return t !== `man.field.size.${v}` ? t : ''; }
    if (field === 'cum_speed') { const t = L(`man.field.cum_speed.${v}`); return t !== `man.field.cum_speed.${v}` ? t : ''; }
    return '';
  });
  const fmtManAxisOpt = (axis, val) => fmtOptLabel(val, (v) => {
    if (axis === 'taste_trait') { const t = L(`man.axes.taste_trait.${v}`); return t !== `man.axes.taste_trait.${v}` ? t : ''; }
    if (axis === 'taste_scene') { const t = L(`man.axes.taste_scene.${v}`); return t !== `man.axes.taste_scene.${v}` ? t : ''; }
    if (axis === 'approach') { const t = L(`man.axes.approach.${v}`); return t !== `man.axes.approach.${v}` ? t : ''; }
    if (axis === 'keep') { const t = L(`man.axes.keep.${v}`); return t !== `man.axes.keep.${v}` ? t : ''; }
    if (axis === 'stance') { const t = L(`man.axes.stance.${v}`); return t !== `man.axes.stance.${v}` ? t : ''; }
    if (axis === 'roughness') { const t = L(`man.axes.roughness.${v}`); return t !== `man.axes.roughness.${v}` ? t : ''; }
    return '';
  });
  const fmtHeroTraitOpt = (prop, val) => fmtOptLabel(val, (v) => {
    if (prop === 'fertility') { const t = L(`hero.field.fertility.${v}`); return t !== `hero.field.fertility.${v}` ? t : ''; }
    if (prop === 'sociability') { const t = L(`hero.traits.sociability.${v}`); return t !== `hero.traits.sociability.${v}` ? t : ''; }
    if (prop === 'chastity') { const t = L(`hero.traits.chastity.${v}`); return t !== `hero.traits.chastity.${v}` ? t : ''; }
    if (prop === 'fickleness') { const t = L(`hero.traits.fickleness.${v}`); return t !== `hero.traits.fickleness.${v}` ? t : ''; }
    if (prop === 'jealousy') { const t = L(`hero.traits.jealousy.${v}`); return t !== `hero.traits.jealousy.${v}` ? t : ''; }
    if (prop === 'initiative') { const t = L(`hero.traits.initiative.${v}`); return t !== `hero.traits.initiative.${v}` ? t : ''; }
    if (prop === 'sensitivity') { const t = L(`hero.traits.sensitivity.${v}`); return t !== `hero.traits.sensitivity.${v}` ? t : ''; }
    if (prop === 'loneliness') { const t = L(`hero.traits.loneliness.${v}`); return t !== `hero.traits.loneliness.${v}` ? t : ''; }
    if (prop === 'libido') { const t = L(`hero.traits.libido.${v}`); return t !== `hero.traits.libido.${v}` ? t : ''; }
    if (prop === 'shyness') { const t = L(`hero.traits.shyness.${v}`); return t !== `hero.traits.shyness.${v}` ? t : ''; }
    return '';
  });

  let diffCount = 0;
  const sections = [];

  const makeRow = (fieldKey, label, curRaw, bpRaw, { formatter = (v) => String(v ?? ''), active = true, fullWidth = false } = {}) => {
    const isLocked = Boolean(lockedFields && lockedFields.has(fieldKey));
    const hasTemplateDiff = String(curRaw ?? '') !== String(bpRaw ?? '');
    // 重骰模式：🔒＝鎖定目前預覽值不參與下次重骰；範本模式：🔒＝保留原值不覆蓋
    const effectiveNext = (!active || (!isReroll && isLocked)) ? curRaw : bpRaw;
    const isDiff = String(curRaw ?? '') !== String(effectiveNext ?? '');
    if (isDiff) diffCount++;
    return {
      fieldKey,
      label,
      curText: formatter(curRaw),
      bpText: formatter(effectiveNext),
      rawBpText: formatter(bpRaw),
      isDiff,
      hasTemplateDiff,
      isLocked,
      active,
      fullWidth
    };
  };

  let curTalents = new Set();
  let bpTalents = new Set(Array.isArray(d.talents) ? d.talents : []);

  if (type === 'man') {
    const nextPat = normalizeManBpPattern(d.pattern);
    const nextAxes = resolveManAxesV14(d.axes, targetObj.axes, d.talents);
    bpTalents = new Set(filterManBpTalents(d.talents));

    const baseRows = [
      makeRow('name', L('stat.name'), targetObj.name || '', bp.charName || targetObj.name || '', { active: Boolean(applyName && bp.charName), fullWidth: true }),
      makeRow('pattern', L('man.field.pattern'), targetObj.pattern, nextPat, { formatter: v => fmtManFieldOpt('pattern', v) }),
      makeRow('power', L('man.field.power'), targetObj.power, d.power, { formatter: v => fmtManFieldOpt('power', v) }),
      makeRow('size', L('man.field.size'), targetObj.size, d.size, { formatter: v => fmtManFieldOpt('size', v) }),
      makeRow('cum_speed', L('man.field.cum_speed'), targetObj.cum_speed, d.cum_speed, { formatter: v => fmtManFieldOpt('cum_speed', v) })
    ];
    // 決策 6c：補入 natural_ntr 差異預覽（舊範本未含該鍵時維持原值）
    if (!isRecruit) {
      const curNat = Boolean(targetObj.natural_ntr ?? true);
      const nextNat = d.natural_ntr !== undefined ? Boolean(d.natural_ntr) : curNat;
      baseRows.push(makeRow('natural_ntr', L('man.flag.natural_ntr'), curNat, nextNat, {
        formatter: v => (v ? L('common.yes') : L('common.no')),
        active: d.natural_ntr !== undefined
      }));
    }
    sections.push({
      title: L('bp.preview.sec_base'),
      active: true,
      rows: baseRows
    });

    if (!isRecruit) {
      sections.push({
        title: L('bp.preview.sec_stats'),
        active: applyStats,
        inactiveNote: L('bp.preview.sec_skipped_note'),
        rows: [
          makeRow('charm', L('stat.charm'), targetObj.charm ?? 0, d.charm ?? 0, { active: applyStats }),
          makeRow('skill', L('stat.skill'), targetObj.skill ?? 0, d.skill ?? 0, { active: applyStats }),
          makeRow('vitality', L('stat.vitality'), targetObj.vitality ?? 0, d.vitality ?? 0, { active: applyStats }),
          makeRow('stealth', L('stat.stealth'), targetObj.stealth ?? 0, d.stealth ?? 0, { active: applyStats })
        ]
      });
    }

    sections.push({
      title: L('bp.preview.sec_axes'),
      active: true,
      rows: [
        makeRow('axes.taste_trait', L('man.axes.taste_trait'), targetObj.axes?.taste_trait, nextAxes.taste_trait, { formatter: v => fmtManAxisOpt('taste_trait', v) }),
        makeRow('axes.taste_scene', L('man.axes.taste_scene'), targetObj.axes?.taste_scene, nextAxes.taste_scene, { formatter: v => fmtManAxisOpt('taste_scene', v) }),
        makeRow('axes.approach', L('man.axes.approach'), targetObj.axes?.approach, nextAxes.approach, { formatter: v => fmtManAxisOpt('approach', v) }),
        makeRow('axes.keep', L('man.axes.keep'), targetObj.axes?.keep, nextAxes.keep, { formatter: v => fmtManAxisOpt('keep', v) }),
        makeRow('axes.stance', L('man.axes.stance'), targetObj.axes?.stance, nextAxes.stance, { formatter: v => fmtManAxisOpt('stance', v) }),
        makeRow('axes.roughness', L('man.axes.roughness'), targetObj.axes?.roughness, nextAxes.roughness, { formatter: v => fmtManAxisOpt('roughness', v) })
      ]
    });

    if (isRecruit) {
      VERIFIED_MEN_TALENTS.forEach(t => { if (targetObj[t.id]) curTalents.add(t.id); });
    } else if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => { if (t?.id) curTalents.add(t.id); });
    }
  } else if (type === 'pc') {
    bpTalents = new Set(filterManBpTalents(d.talents));
    const fmtBuildOpt = (val) => {
      if (!val) return L('common.none');
      const k = `pc.build.${val}`;
      const loc = L(k);
      return (loc && loc !== k) ? loc : String(val);
    };
    sections.push({
      title: L('bp.preview.sec_base'),
      active: true,
      rows: [
        makeRow('name', L('stat.name'), targetObj.name || '', bp.charName || targetObj.name || '', { active: Boolean(applyName && bp.charName), fullWidth: true }),
        makeRow('build', L('pc.field.build'), targetObj.build || '', d.build ?? '', { formatter: fmtBuildOpt }),
        makeRow('size', L('man.field.size'), targetObj.size, d.size, { formatter: v => fmtManFieldOpt('size', v) }),
        makeRow('cum_speed', L('man.field.cum_speed'), targetObj.cum_speed, d.cum_speed, { formatter: v => fmtManFieldOpt('cum_speed', v) })
      ]
    });
    sections.push({
      title: L('bp.preview.sec_stats'),
      active: applyStats,
      inactiveNote: L('bp.preview.sec_skipped_note'),
      rows: [
        makeRow('charm', L('stat.charm'), targetObj.charm ?? 0, d.charm ?? 0, { active: applyStats }),
        makeRow('skill', L('stat.skill'), targetObj.skill ?? 0, d.skill ?? 0, { active: applyStats }),
        makeRow('stealth', L('stat.stealth'), targetObj.stealth ?? 0, d.stealth ?? 0, { active: applyStats }),
        makeRow('stamina', L('stat.stamina'), targetObj.stamina ?? 0, d.stamina ?? 0, { active: applyStats }),
        makeRow('stamina_max', L('stat.stamina_max'), targetObj.stamina_max ?? 0, d.stamina_max ?? 0, { active: applyStats })
      ]
    });
    sections.push({
      title: _bpL('bp.preview.sec_resources', '💰 資源與信賴'),
      active: applyResources,
      inactiveNote: L('bp.preview.sec_skipped_note'),
      rows: [
        makeRow('ap', L('stat.ap'), saveData?.ap ?? 0, d.ap ?? (saveData?.ap ?? 0), { active: applyResources }),
        makeRow('money', L('stat.money'), targetObj.money ?? 0, d.money ?? 0, { active: applyResources }),
        makeRow('condoms', L('stat.condoms'), targetObj.condoms ?? 0, d.condoms ?? 0, { active: applyResources }),
        makeRow('trust', L('stat.trust'), targetObj.reputation?.trust ?? 0, d.trust ?? 0, { active: applyResources })
      ]
    });
    if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => { if (t?.id) curTalents.add(t.id); });
    }
  } else {
    const heroRows = [
      makeRow('fertility', L('hero.field.fertility'), targetObj.self?.fertility, d.fertility, { formatter: v => fmtHeroTraitOpt('fertility', v) })
    ];
    const traitList = [
      'sociability', 'chastity', 'fickleness',
      'jealousy', 'initiative', 'sensitivity',
      'loneliness', 'libido', 'shyness'
    ];
    traitList.forEach((prop) => {
      heroRows.push(makeRow(`traits.${prop}`, L(`hero.traits.${prop}`), targetObj.traits?.[prop], d.traits?.[prop], { formatter: v => fmtHeroTraitOpt(prop, v) }));
    });
    sections.push({
      title: L('bp.preview.sec_hero_traits'),
      active: true,
      rows: heroRows
    });

    const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
    if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => {
        if (isHeroBlueprintManagedTalent(t, innateIds, bpTalents)) curTalents.add(t.id);
      });
    }
  }

  const curArgMap = new Map();
  if (type === 'hero' && Array.isArray(targetObj?.talents)) {
    targetObj.talents.forEach(t => { if (t?.id && t.arg) curArgMap.set(t.id, String(t.arg)); });
  }
  // B4-BUG-04：差異預覽與實際套用一致，對 serves 自動套用避開本人解析
  const getBpArgVal = (id) => {
    if (type !== 'hero') return '';
    return resolveSafeHeroTalentArg(id, d?.talentArgs?.[id], heroKey, curArgMap.get(id) || '');
  };

  // 計算素質增減與帶參素質對象變更（考慮重骰素質開關與範本模式單項鎖定）
  const rawAdded = [...bpTalents].filter(id => !curTalents.has(id));
  const rawRemoved = [...curTalents].filter(id => !bpTalents.has(id));
  const sharedIds = [...bpTalents].filter(id => curTalents.has(id));

  let added = [];
  let removed = [];
  let changedArgs = [];
  let skippedChangedArgs = [];
  let kept = [];
  let skippedAdded = [];
  let skippedRemoved = [];

  if (!applyTalents) {
    kept = [...curTalents];
  } else if (isReroll) {
    added = rawAdded;
    removed = rawRemoved;
    kept = sharedIds;
  } else {
    const skipT = lockedTalents || new Set();
    rawAdded.forEach(id => {
      if (skipT.has(id)) skippedAdded.push(id);
      else added.push(id);
    });
    rawRemoved.forEach(id => {
      if (skipT.has(id)) skippedRemoved.push(id);
      else removed.push(id);
    });
    sharedIds.forEach(id => {
      const curA = curArgMap.get(id) || '';
      const bpA = type === 'hero' ? getBpArgVal(id) : curA;
      if (type === 'hero' && curA !== bpA) {
        if (skipT.has(id)) skippedChangedArgs.push(id);
        else changedArgs.push(id);
      } else {
        kept.push(id);
      }
    });
  }
  if (added.length > 0 || removed.length > 0 || changedArgs.length > 0) {
    diffCount += (added.length + removed.length + changedArgs.length);
  }

  // 標題列、鎖定解鎖鈕與差異統計
  const header = document.createElement('div');
  header.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;';
  const titleColor = bp.isRerollPreview ? '#cba6f7' : '#89b4fa';
  const titleText = bp.isRerollPreview ? bp.name : L('bp.preview.title');

  const titleEl = document.createElement('strong');
  titleEl.style.cssText = `font-size:0.88em; color:${titleColor};`;
  titleEl.textContent = titleText;

  const rightSlot = document.createElement('div');
  rightSlot.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const totalLocked = (lockedFields ? lockedFields.size : 0) + (lockedTalents ? lockedTalents.size : 0);
  if (totalLocked > 0 && typeof onUnlockAll === 'function') {
    const unlockBtn = document.createElement('button');
    unlockBtn.type = 'button';
    unlockBtn.className = 'small-btn secondary';
    unlockBtn.style.cssText = 'padding:2px 8px; font-size:0.78em; color:#fab387; border:1px solid #fab38766;';
    unlockBtn.textContent = L('bp.preview.unlock_all', { n: totalLocked });
    unlockBtn.onclick = () => onUnlockAll();
    rightSlot.appendChild(unlockBtn);
  }

  const badge = document.createElement('span');
  if (diffCount === 0) {
    badge.style.cssText = 'font-size:0.8em; padding:2px 8px; border-radius:999px; background:rgba(166,227,161,0.15); color:#a6e3a1; border:1px solid #a6e3a1;';
    badge.textContent = L('bp.preview.same');
  } else {
    badge.style.cssText = 'font-size:0.8em; padding:2px 8px; border-radius:999px; background:rgba(249,226,175,0.15); color:#f9e2af; border:1px solid #f9e2af;';
    badge.textContent = L('bp.preview.diff_count', { n: diffCount });
  }
  rightSlot.appendChild(badge);
  header.append(titleEl, rightSlot);
  container.appendChild(header);

  const tipHoldLock = L('bp.preview.lock_reroll_tip');
  const tipHoldUnlock = L('bp.preview.unlock_reroll_tip');
  const tipSkipLock = L('bp.preview.lock_tpl_tip');
  const tipSkipUnlock = L('bp.preview.unlock_tpl_tip');
  const tipRevert = L('bp.preview.revert_item_tip');
  const tipInactive = L('bp.preview.inactive_lock_tip');

  // 逐區渲染固定 2 欄差異網格
  sections.forEach(sec => {
    const secDiv = document.createElement('div');
    secDiv.className = 'bp-diff-section';

    const secTitle = document.createElement('div');
    secTitle.className = `bp-diff-sec-title${sec.active ? '' : ' is-inactive'}`;
    secTitle.textContent = sec.title;
    if (!sec.active && sec.inactiveNote) {
      const noteSpan = document.createElement('span');
      noteSpan.className = 'bp-diff-sec-note';
      noteSpan.textContent = sec.inactiveNote;
      secTitle.appendChild(noteSpan);
    }
    secDiv.appendChild(secTitle);

    const grid = document.createElement('div');
    grid.className = 'bp-diff-grid';

    sec.rows.forEach(r => {
      const item = document.createElement('div');
      const cls = ['bp-diff-item'];
      if (r.isDiff) cls.push('is-diff');
      if (r.isLocked && r.active) cls.push('is-locked');
      if (!r.active) cls.push('is-inactive');
      if (r.fullWidth) cls.push('is-full');
      item.className = cls.join(' ');

      const lblSpan = document.createElement('span');
      lblSpan.className = 'bp-lbl';
      lblSpan.textContent = r.label;
      item.appendChild(lblSpan);

      const actWrap = document.createElement('span');
      actWrap.className = 'bp-item-actions';

      if (r.isDiff) {
        const curSpan = document.createElement('span');
        curSpan.className = 'bp-cur';
        curSpan.textContent = r.curText;
        const nextSpan = document.createElement('span');
        nextSpan.className = 'bp-next';
        nextSpan.textContent = `➔ ${r.bpText}`;
        actWrap.append(curSpan, nextSpan);
      } else {
        const sameSpan = document.createElement('span');
        sameSpan.className = 'bp-same';
        sameSpan.textContent = r.curText;
        actWrap.appendChild(sameSpan);
      }

      if (isReroll) {
        if (r.isDiff && typeof onRevertField === 'function') {
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.style.cssText = 'padding:0 5px; font-size:0.82em; line-height:1.35;';
          revBtn.textContent = '↺';
          revBtn.title = tipRevert;
          revBtn.onclick = (e) => { e.stopPropagation(); onRevertField(r.fieldKey); };
          actWrap.appendChild(revBtn);
        }
        if (typeof onToggleLockField === 'function') {
          const lockBtn = document.createElement('button');
          lockBtn.type = 'button';
          lockBtn.className = `bp-lock-btn${(r.isLocked && r.active) ? ' is-locked' : ''}`;
          lockBtn.textContent = (r.isLocked && r.active) ? '🔒' : '🔓';
          lockBtn.disabled = !r.active;
          lockBtn.title = !r.active ? tipInactive : (r.isLocked ? tipHoldUnlock : tipHoldLock);
          lockBtn.onclick = (e) => {
            e.stopPropagation();
            if (r.active) onToggleLockField(r.fieldKey);
          };
          actWrap.appendChild(lockBtn);
        }
      } else {
        if (r.active && r.hasTemplateDiff && typeof onToggleLockField === 'function') {
          const lockBtn = document.createElement('button');
          lockBtn.type = 'button';
          lockBtn.className = `bp-lock-btn${r.isLocked ? ' is-locked' : ''}`;
          lockBtn.textContent = r.isLocked ? '🔒' : '🔓';
          lockBtn.title = r.isLocked ? tipSkipUnlock : tipSkipLock;
          lockBtn.onclick = (e) => { e.stopPropagation(); onToggleLockField(r.fieldKey); };
          actWrap.appendChild(lockBtn);
        }
      }

      item.appendChild(actWrap);
      grid.appendChild(item);
    });

    secDiv.appendChild(grid);
    container.appendChild(secDiv);
  });

  // ✨ 素質區塊（固定顯示；支援重骰素質開關、單顆 🔒 必留、單顆 ↺ 還原與範本單顆 🔒 保留原值）
  const tWrap = document.createElement('div');
  tWrap.style.cssText = 'margin-top:10px; padding-top:8px; border-top:1px dashed #313244; display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-size:0.82em;';
  if (!applyTalents) tWrap.style.opacity = '0.58';

  const tTitle = document.createElement('span');
  tTitle.style.color = '#a6adc8';
  tTitle.textContent = !applyTalents
    ? `${L('bp.preview.talents')} ${L('bp.preview.sec_skipped_note')}：`
    : `${L('bp.preview.talents')}：`;
  tWrap.appendChild(tTitle);

  // B4-ENH-04：直呼 L(`man.talent.${id}`) / L(`hero.talent.innate.${id}`) / L(`hero.talent.acq.${id}`)
  const tName = (id, source = 'bp') => {
    let baseLbl = id;
    if (type === 'man' || type === 'pc') {
      const mLbl = L(`man.talent.${id}`);
      if (mLbl && mLbl !== `man.talent.${id}`) baseLbl = mLbl;
    } else {
      const innLbl = L(`hero.talent.innate.${id}`);
      if (innLbl && innLbl !== `hero.talent.innate.${id}`) {
        baseLbl = innLbl;
      } else {
        const acqLbl = L(`hero.talent.acq.${id}`);
        if (acqLbl && acqLbl !== `hero.talent.acq.${id}`) baseLbl = acqLbl;
      }
    }
    if (type === 'hero' && typeof formatTalentDisplayLabel === 'function') {
      const argVal = source === 'cur' ? (curArgMap.get(id) || '') : getBpArgVal(id);
      if (argVal) return formatTalentDisplayLabel({ id, arg: argVal }, baseLbl);
    }
    return baseLbl;
  };

  const tipTalentHoldLock = L('bp.preview.lock_talent_tip');
  const tipTalentHoldUnlock = L('bp.preview.unlock_talent_tip');
  const tipTalentRemLock = L('bp.preview.lock_talent_rem_tip');
  const tipTalentRevert = L('bp.preview.revert_talent_tip');

  const makeTalentChip = ({ id, text, cls, isLocked = false, showRevert = false, revertIsAdded = false, showLock = false, lockIsRemoved = false }) => {
    const chip = document.createElement('span');
    chip.className = `bp-chip ${cls}${isLocked ? ' is-locked' : ''}`;
    const txt = document.createElement('span');
    txt.className = 'bp-chip-txt';
    txt.textContent = text;
    chip.appendChild(txt);

    if (showRevert && typeof onRevertTalent === 'function') {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'bp-chip-act';
      rb.textContent = '↺';
      rb.title = tipTalentRevert;
      rb.onclick = (e) => { e.stopPropagation(); onRevertTalent(id, revertIsAdded); };
      chip.appendChild(rb);
    }

    if (showLock && typeof onToggleLockTalent === 'function') {
      const lb = document.createElement('button');
      lb.type = 'button';
      lb.className = `bp-chip-act${isLocked ? ' is-locked' : ''}`;
      lb.textContent = isLocked ? '🔒' : '🔓';
      if (isReroll) {
        lb.title = isLocked ? tipTalentHoldUnlock : (lockIsRemoved ? tipTalentRemLock : tipTalentHoldLock);
      } else {
        lb.title = isLocked ? tipSkipUnlock : tipSkipLock;
      }
      lb.onclick = (e) => { e.stopPropagation(); onToggleLockTalent(id, lockIsRemoved); };
      chip.appendChild(lb);
    }
    return chip;
  };

  const hasAnyChip = added.length + removed.length + changedArgs.length + skippedChangedArgs.length + kept.length + skippedAdded.length + skippedRemoved.length > 0;
  if (!hasAnyChip) {
    const emptyChip = document.createElement('span');
    emptyChip.className = 'bp-chip empty';
    emptyChip.textContent = L('bp.preview.no_talents');
    tWrap.appendChild(emptyChip);
  } else if (!applyTalents) {
    kept.forEach(id => tWrap.appendChild(makeTalentChip({ id, text: tName(id), cls: 'keep' })));
  } else if (isReroll) {
    added.forEach(id => tWrap.appendChild(makeTalentChip({
      id,
      text: `+ ${tName(id)}`,
      cls: 'add',
      isLocked: Boolean(lockedTalents && lockedTalents.has(id)),
      showRevert: true,
      revertIsAdded: true,
      showLock: true
    })));
    removed.forEach(id => tWrap.appendChild(makeTalentChip({
      id,
      text: `- ${tName(id)}`,
      cls: 'rem',
      isLocked: false,
      showRevert: true,
      revertIsAdded: false,
      showLock: true,
      lockIsRemoved: true
    })));
    kept.forEach(id => tWrap.appendChild(makeTalentChip({
      id,
      text: tName(id),
      cls: 'keep',
      isLocked: Boolean(lockedTalents && lockedTalents.has(id)),
      showLock: true
    })));
  } else {
    added.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `+ ${tName(id, 'bp')}`, cls: 'add', isLocked: false, showLock: true
    })));
    removed.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `- ${tName(id, 'cur')}`, cls: 'rem', isLocked: false, showLock: true
    })));
    changedArgs.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'cur')} ➔ ${tName(id, 'bp')}`, cls: 'mod', isLocked: false, showLock: true
    })));
    skippedChangedArgs.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'cur')}`, cls: 'keep', isLocked: true, showLock: true
    })));
    skippedAdded.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'bp')}`, cls: 'keep', isLocked: true, showLock: true
    })));
    skippedRemoved.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'cur')}`, cls: 'keep', isLocked: true, showLock: true
    })));
    kept.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: tName(id, 'cur'), cls: 'keep'
    })));
  }

  container.appendChild(tWrap);
  return diffCount;
}
