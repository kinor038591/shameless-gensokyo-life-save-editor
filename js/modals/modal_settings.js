// === 共用彈窗：⚙️ 編輯器設定與瀏覽器記憶（localStorage）管理中心（v0.9 升級版） ===

let _settingsFeedbackMsg = '';
let _settingsPrefsExpanded = false;

function _getSettingsPrefKeyLabel(key) {
  const map = {
    sgl_editor_prefs_v1:        L('modal.settings.pref_key.sgl_editor_prefs_v1'),
    sgl_editor_lang:            L('modal.settings.pref_key.sgl_editor_lang'),
    sgl_editor_ui_prefs_v1:     L('modal.settings.pref_key.sgl_editor_ui_prefs_v1'),
    sgl_editor_macro_prefs_v1:  L('modal.settings.pref_key.sgl_editor_macro_prefs_v1'),
    sgl_editor_ov_rel_prefs_v1: L('modal.settings.pref_key.sgl_editor_ov_rel_prefs_v1'),
    sgl_editor_tab1_prefs_v1:   L('modal.settings.pref_key.sgl_editor_tab1_prefs_v1'),
    sgl_editor_diff_prefs_v1:   L('modal.settings.pref_key.sgl_editor_diff_prefs_v1'),
    sgl_editor_map_cols_v1:     L('modal.settings.pref_key.sgl_editor_map_cols_v1')
  };
  return map[key] || key;
}

function _formatSettingsBytesKb(bytes) {
  const n = Math.max(0, Number(bytes) || 0);
  if (n === 0) return '0.0';
  return (n / 1024).toFixed(n < 10240 ? 2 : 1);
}

function _syncClearedPrefKeyInMemory(key, skipEditorRerender = false) {
  if (key === 'sgl_editor_prefs_v1') {
    if (typeof setChartRivalryFilter === 'function') setChartRivalryFilter('all');
    if (typeof setChartActiveHeroinesOnly === 'function') setChartActiveHeroinesOnly(false);
    if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
    if (typeof saveData !== 'undefined' && saveData && typeof currentSection !== 'undefined' && currentSection === 'lab') {
      if (typeof renderSubNav === 'function') renderSubNav();
    }
  } else if (key === 'sgl_editor_ui_prefs_v1') {
    if (typeof applyUiDisplayPrefs === 'function' && typeof UI_PREFS_DEFAULT !== 'undefined') {
      applyUiDisplayPrefs({ ...UI_PREFS_DEFAULT });
    }
  } else if (key === 'sgl_editor_ov_rel_prefs_v1') {
    if (typeof resetOvRelPrefsState === 'function') resetOvRelPrefsState();
  } else if (key === 'sgl_editor_tab1_prefs_v1') {
    if (typeof resetTab1PrefsState === 'function') resetTab1PrefsState();
  } else if (key === 'sgl_editor_diff_prefs_v1') {
    if (typeof resetDiffPrefsState === 'function') resetDiffPrefsState();
  } else if (key === 'sgl_editor_map_cols_v1') {
    if (typeof resetMapColsPrefState === 'function') resetMapColsPrefState();
  }

  if (!skipEditorRerender && key !== 'sgl_editor_lang' && typeof saveData !== 'undefined' && saveData && typeof renderEditor === 'function') {
    renderEditor();
  }
}

function openSettingsModal() {
  const titleLoc = L('modal.settings.title');
  const title = (titleLoc && titleLoc !== 'modal.settings.title')
    ? titleLoc
    : '⚙️ 編輯器設定與瀏覽器記憶管理';
  _settingsFeedbackMsg = '';
  _settingsPrefsExpanded = false;
  openModal(title, (modalBody) => {
    renderSettingsModalContent(modalBody);
  });
}

function renderSettingsModalContent(body) {
  const rerenderSelf = () => {
    if (typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
  };

  const prefs = (typeof loadEditorGlobalPrefs === 'function')
    ? loadEditorGlobalPrefs()
    : { confirmChangesBeforeExport: false, snapshotAutoApply: true, snapshotAutoReminderMode: 'banner', showLabSandbox: false };

  const wrap = document.createElement('div');
  wrap.className = 'settings-modal-body';

  if (_settingsFeedbackMsg) {
    const fb = document.createElement('div');
    fb.className = 'add-man-feedback';
    fb.style.cssText = 'margin-top:0; margin-bottom:10px;';
    fb.textContent = _settingsFeedbackMsg;
    wrap.appendChild(fb);
  }

  // ==========================================
  // 區塊 1：🎛️ 編輯器行為與進階功能
  // ==========================================
  const sec1 = document.createElement('div');
  sec1.className = 'settings-section';
  const h4_1 = document.createElement('h4');
  h4_1.textContent = L('modal.settings.sec_behavior');
  sec1.appendChild(h4_1);

  const mkCheckRow = (labelTxt, checkedVal, onChange) => {
    const row = document.createElement('label');
    row.className = 'ui-prefs-check';
    row.style.marginBottom = '8px';
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = Boolean(checkedVal);
    chk.onchange = (e) => onChange(e.target.checked);
    const sp = document.createElement('span');
    sp.textContent = labelTxt;
    row.append(chk, sp);
    return row;
  };

  const reportSnapPrefErr = () => {
    const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
    if (stErr && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(stErr.message);
      return true;
    }
    return false;
  };

  sec1.appendChild(mkCheckRow(
    L('modal.settings.opt_export_confirm'),
    prefs.confirmChangesBeforeExport,
    (v) => {
      if (typeof saveEditorGlobalPrefs === 'function') {
        saveEditorGlobalPrefs({ confirmChangesBeforeExport: v });
        reportSnapPrefErr();
      }
      rerenderSelf();
    }
  ));

  sec1.appendChild(mkCheckRow(
    L('modal.settings.opt_snap_auto'),
    prefs.snapshotAutoApply,
    (v) => {
      if (typeof saveEditorGlobalPrefs === 'function') {
        saveEditorGlobalPrefs({ snapshotAutoApply: v });
        reportSnapPrefErr();
      }
      if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
      rerenderSelf();
    }
  ));

  // 讀檔自動套用提醒方式三選一（從屬於自動套用開關，未啟用時視覺變灰停用）
  const snapAutoOn = Boolean(prefs.snapshotAutoApply);
  const modeRow = document.createElement('div');
  modeRow.className = `settings-sub-group${snapAutoOn ? '' : ' is-disabled'}`;
  const modeLbl = document.createElement('div');
  modeLbl.className = 'settings-sub-label';
  modeLbl.textContent = L('modal.settings.opt_snap_mode');
  modeRow.appendChild(modeLbl);

  const modeSeg = document.createElement('div');
  modeSeg.className = 'ov-seg-group';
  modeSeg.style.cssText = 'display:flex; flex-wrap:wrap; width:fit-content;';
  [
    { id: 'banner',  label: L('modal.settings.mode_banner') },
    { id: 'confirm', label: L('modal.settings.mode_confirm') },
    { id: 'silent',  label: L('modal.settings.mode_silent') }
  ].forEach(opt => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${prefs.snapshotAutoReminderMode === opt.id ? 'active' : ''}`;
    b.textContent = opt.label;
    b.disabled = !snapAutoOn;
    b.onclick = () => {
      if (!snapAutoOn) return;
      if (typeof saveEditorGlobalPrefs === 'function') {
        saveEditorGlobalPrefs({ snapshotAutoReminderMode: opt.id });
        reportSnapPrefErr();
      }
      rerenderSelf();
    };
    modeSeg.appendChild(b);
  });
  modeRow.appendChild(modeSeg);
  sec1.appendChild(modeRow);

  // 小分組：🧪 進階與實驗功能
  const expDivider = document.createElement('div');
  expDivider.className = 'settings-sub-divider';
  const expSubHead = document.createElement('div');
  expSubHead.className = 'settings-sub-heading';
  expSubHead.textContent = L('modal.settings.sub_experimental');
  expDivider.appendChild(expSubHead);

  const labRow = mkCheckRow(
    L('modal.settings.opt_lab_sandbox'),
    Boolean(prefs.showLabSandbox),
    (v) => {
      if (typeof saveEditorGlobalPrefs === 'function') {
        saveEditorGlobalPrefs({ showLabSandbox: v });
        reportSnapPrefErr();
      }
      if (typeof saveData !== 'undefined' && saveData && typeof currentSection !== 'undefined' && currentSection === 'lab') {
        if (!v && currentSubTab === 'lab_sandbox') {
          currentSubTab = 'lab_scenarios';
        }
        if (typeof renderSubNav === 'function') renderSubNav();
        if (typeof renderEditor === 'function') renderEditor();
      }
      rerenderSelf();
    }
  );
  labRow.style.marginBottom = '0';
  expDivider.appendChild(labRow);
  sec1.appendChild(expDivider);
  wrap.appendChild(sec1);

  // ==========================================
  // 區塊 2：💾 瀏覽器記憶（localStorage）備份與分區重置
  // ==========================================
  const sec2 = document.createElement('div');
  sec2.className = 'settings-section';
  sec2.style.marginBottom = '0';

  const storageStat = (typeof estimateEditorStorageBytes === 'function')
    ? estimateEditorStorageBytes()
    : { totalBytes: 0 };

  const h4_2 = document.createElement('h4');
  h4_2.className = 'settings-sec-head-flex';
  const h4_2Title = document.createElement('span');
  h4_2Title.textContent = L('modal.settings.sec_storage');
  const usageTag = document.createElement('span');
  usageTag.className = 'mini-tag settings-storage-usage';
  usageTag.textContent = L('modal.settings.storage_usage', { kb: _formatSettingsBytesKb(storageStat.totalBytes) });
  h4_2.append(h4_2Title, usageTag);
  sec2.appendChild(h4_2);

  const manBpCount = (typeof loadBlueprints === 'function') ? loadBlueprints('man').length : 0;
  const heroBpCount = (typeof loadBlueprints === 'function') ? loadBlueprints('hero').length : 0;
  const pcBpCount = (typeof loadBlueprints === 'function') ? loadBlueprints('pc').length : 0;
  let rosterCount = 0;
  try {
    const rArr = JSON.parse(localStorage.getItem(typeof BP_ROSTER_STORAGE_KEY !== 'undefined' ? BP_ROSTER_STORAGE_KEY : 'sgl_editor_recruit_rosters') || '[]');
    if (Array.isArray(rArr)) rosterCount = rArr.length;
  } catch (_) {}
  const allSnaps = (typeof loadSnapshots === 'function') ? loadSnapshots() : [];
  const autoSnapsN = allSnaps.filter(s => s.autoApply).length;
  const prefItems = (typeof listEditorPrefStorageItems === 'function')
    ? listEditorPrefStorageItems()
    : (typeof ALL_EDITOR_PREF_KEYS !== 'undefined' ? ALL_EDITOR_PREF_KEYS : []).map(k => ({ key: k, stored: false, bytes: 0 }));
  const prefKeyCount = prefItems.filter(it => it.stored).length;
  const prefKeyTotal = prefItems.length || 8;

  const statsGrid = document.createElement('div');
  statsGrid.className = 'settings-stats-grid';

  const mkStatCard = (titleTxt, valueTxt, actionBtn = null) => {
    const c = document.createElement('div');
    c.className = 'settings-stat-card';
    const top = document.createElement('div');
    top.className = 'settings-stat-top';
    const t = document.createElement('div');
    t.className = 'settings-stat-title';
    t.textContent = titleTxt;
    top.appendChild(t);
    if (actionBtn) top.appendChild(actionBtn);
    const v = document.createElement('div');
    v.className = 'settings-stat-val';
    v.textContent = valueTxt;
    c.append(top, v);
    return c;
  };

  const snapManageBtn = (typeof openSnapshotsModal === 'function') ? (() => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'small-btn secondary settings-stat-mini-btn';
    btn.textContent = L('modal.settings.btn_manage_snaps');
    btn.onclick = () => openSnapshotsModal();
    return btn;
  })() : null;

  const prefToggleBtn = document.createElement('button');
  prefToggleBtn.type = 'button';
  prefToggleBtn.className = `small-btn ${ _settingsPrefsExpanded ? 'info-btn' : 'secondary' } settings-stat-mini-btn`;
  prefToggleBtn.setAttribute('aria-expanded', _settingsPrefsExpanded ? 'true' : 'false');
  prefToggleBtn.textContent = _settingsPrefsExpanded
    ? L('modal.settings.btn_pref_collapse')
    : L('modal.settings.btn_pref_details');
  prefToggleBtn.onclick = () => {
    _settingsPrefsExpanded = !_settingsPrefsExpanded;
    rerenderSelf();
  };

  const stBpValLoc = L('modal.settings.stat_bp_val', { man: manBpCount, hero: heroBpCount, pc: pcBpCount, roster: rosterCount });
  statsGrid.append(
    mkStatCard(
      L('modal.settings.stat_bp_title'),
      (pcBpCount > 0 && !String(stBpValLoc).includes(String(pcBpCount))) ? `${stBpValLoc} · PC ${pcBpCount}` : stBpValLoc
    ),
    mkStatCard(
      L('modal.settings.stat_snap_title'),
      L('modal.settings.stat_snap_val', { total: allSnaps.length, auto: autoSnapsN }),
      snapManageBtn
    ),
    mkStatCard(
      L('modal.settings.stat_pref_title'),
      L('modal.settings.stat_pref_val', { used: prefKeyCount, total: prefKeyTotal }),
      prefToggleBtn
    )
  );
  sec2.appendChild(statsGrid);

  // 可折疊：8 項介面與篩選偏好明細與單項清除面板
  if (_settingsPrefsExpanded) {
    const detailPanel = document.createElement('div');
    detailPanel.className = 'settings-pref-detail-panel';

    prefItems.forEach(item => {
      const row = document.createElement('div');
      row.className = `settings-pref-item-row${item.stored ? ' is-stored' : ''}`;

      const left = document.createElement('div');
      left.className = 'settings-pref-item-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'settings-pref-item-name';
      nameEl.textContent = _getSettingsPrefKeyLabel(item.key);
      const keyCode = document.createElement('code');
      keyCode.className = 'settings-pref-item-key';
      keyCode.textContent = item.stored
        ? `${item.key} · ${_formatSettingsBytesKb(item.bytes)} KB`
        : item.key;
      left.append(nameEl, keyCode);

      const right = document.createElement('div');
      right.className = 'settings-pref-item-acts';
      const stTag = document.createElement('span');
      stTag.className = `mini-tag ${item.stored ? 'info' : ''}`;
      stTag.textContent = item.stored
        ? L('modal.settings.pref_status_saved')
        : L('modal.settings.pref_status_default');

      const clrOneBtn = document.createElement('button');
      clrOneBtn.type = 'button';
      clrOneBtn.className = 'small-btn secondary settings-pref-clear-btn';
      clrOneBtn.textContent = L('modal.settings.btn_clear_one');
      clrOneBtn.disabled = !item.stored;
      clrOneBtn.onclick = () => {
        if (!item.stored) return;
        const res = (typeof removeEditorPrefKey === 'function')
          ? removeEditorPrefKey(item.key)
          : { ok: false, reason: 'unavailable' };
        if (!res.ok) {
          if (typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(res.reason);
          return;
        }
        _syncClearedPrefKeyInMemory(item.key, false);
        const clearedName = _getSettingsPrefKeyLabel(item.key);
        showToast(L('modal.settings.msg_pref_cleared_one', { name: clearedName }), { type: 'success' });
        rerenderSelf();
      };

      right.append(stTag, clrOneBtn);
      row.append(left, right);
      detailPanel.appendChild(row);
    });

    sec2.appendChild(detailPanel);
  }

  const ioRow = document.createElement('div');
  ioRow.className = 'settings-io-row';

  const expAllBtn = document.createElement('button');
  expAllBtn.type = 'button';
  expAllBtn.className = 'small-btn info-btn';
  expAllBtn.textContent = L('modal.settings.btn_export_all');
  expAllBtn.onclick = () => {
    const payload = {
      format: 'sgl_editor_full_backup_v1',
      exportedAt: new Date().toISOString(),
      blueprintsPayload: (typeof buildAllBlueprintsExportPayload === 'function') ? buildAllBlueprintsExportPayload() : null,
      snapshotsPayload: (typeof buildSnapshotsExportPayload === 'function') ? buildSnapshotsExportPayload() : null,
      prefsMap: (typeof collectAllEditorPrefsBackup === 'function') ? collectAllEditorPrefsBackup() : {}
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sgl_editor_full_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(L('modal.settings.msg_export_ok'), { type: 'success' });
  };

  const impAllBtn = document.createElement('button');
  impAllBtn.type = 'button';
  impAllBtn.className = 'small-btn secondary';
  impAllBtn.textContent = L('modal.settings.btn_import_all');
  impAllBtn.onclick = () => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.onchange = (e) => {
      const f = e.target.files?.[0];
      e.target.value = '';
      if (!f) return;
      const reader = new FileReader();
      reader.onerror = () => {
        showToast(L('msg.json_parse_err', { err: reader.error?.message || 'File read error' }), { type: 'error' });
      };
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            showToast(L('bp.import_invalid'), { type: 'error' });
            return;
          }
          if (parsed.format === 'sgl_editor_full_backup_v1') {
            let bpCount = 0;
            let rCount = 0;
            let storageErrReason = '';
            if (parsed.blueprintsPayload && typeof importAllBlueprintsPayload === 'function') {
              const br = importAllBlueprintsPayload(parsed.blueprintsPayload);
              if (br.storageError) storageErrReason = br.reason || storageErrReason;
              if (br.ok || br.storageError) {
                bpCount = (br.manCount || 0) + (br.heroCount || 0) + (br.pcCount || 0);
                rCount = br.rosterCount || 0;
              }
            }
            let snCount = 0;
            if (parsed.snapshotsPayload && typeof importSnapshotsPayload === 'function') {
              const sr = importSnapshotsPayload(parsed.snapshotsPayload);
              if (sr.storageError) storageErrReason = sr.reason || storageErrReason;
              if (sr.ok || sr.storageError) snCount = sr.count || 0;
            }
            let prCount = 0;
            if (parsed.prefsMap && typeof restoreAllEditorPrefsBackup === 'function') {
              const pr = restoreAllEditorPrefsBackup(parsed.prefsMap);
              if (pr.storageError) storageErrReason = pr.reason || storageErrReason;
              prCount = pr.count || 0;
            }
            if (typeof loadUiDisplayPrefs === 'function' && typeof applyUiDisplayPrefs === 'function') {
              applyUiDisplayPrefs(loadUiDisplayPrefs());
            }
            if (typeof loadEditorGlobalPrefs === 'function') {
              const restoredPrefs = loadEditorGlobalPrefs();
              if (typeof setChartRivalryFilter === 'function') setChartRivalryFilter(restoredPrefs.chartRivalryFilter);
              if (typeof setChartActiveHeroinesOnly === 'function') setChartActiveHeroinesOnly(restoredPrefs.chartActiveHeroinesOnly);
            }
            if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
            if (storageErrReason && typeof notifyStorageWriteFailure === 'function') {
              notifyStorageWriteFailure(storageErrReason);
            } else {
              const msg = L('modal.settings.msg_import_full', { bps: bpCount, rosters: rCount, snaps: snCount, prefs: prCount });
              _settingsFeedbackMsg = msg;
              showToast(msg, { type: 'success' });
            }
            rerenderSelf();
          } else if (parsed.format === 'sgl_editor_snapshots_v1' || Array.isArray(parsed.snapshots)) {
            const sr = importSnapshotsPayload(parsed);
            if (!sr.ok) {
              if (sr.storageError && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(sr.reason);
              else showToast(L('bp.import_invalid'), { type: 'error' });
              return;
            }
            if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
            const msg = L('modal.settings.msg_import_snaps', { n: sr.count });
            _settingsFeedbackMsg = msg;
            showToast(msg, { type: 'success' });
            rerenderSelf();
          } else if (parsed.format === 'sgl_editor_blueprints_v1' || Array.isArray(parsed.manBlueprints) || Array.isArray(parsed.heroBlueprints) || Array.isArray(parsed.pcBlueprints) || Array.isArray(parsed.recruitRosters)) {
            const br = (typeof importAllBlueprintsPayload === 'function') ? importAllBlueprintsPayload(parsed) : { ok: false };
            if (!br.ok) {
              if (br.storageError && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(br.reason);
              else showToast(L('bp.import_invalid'), { type: 'error' });
              return;
            }
            const msg = L('modal.settings.msg_import_bps', { man: br.manCount, hero: br.heroCount, pc: br.pcCount || 0, roster: br.rosterCount });
            _settingsFeedbackMsg = msg;
            showToast(msg, { type: 'success' });
            rerenderSelf();
          } else {
            showToast(L('bp.import_invalid'), { type: 'error' });
          }
        } catch (err) {
          showToast(L('msg.json_parse_err', { err: err.message }), { type: 'error' });
        }
      };
      reader.readAsText(f);
    };
    inp.click();
  };

  ioRow.append(expAllBtn, impAllBtn);
  sec2.appendChild(ioRow);

  const resetRow = document.createElement('div');
  resetRow.className = 'settings-reset-row';

  const resetPrefsBtn = document.createElement('button');
  resetPrefsBtn.type = 'button';
  resetPrefsBtn.className = 'small-btn secondary';
  resetPrefsBtn.textContent = L('modal.settings.btn_reset_prefs');
  resetPrefsBtn.disabled = prefKeyCount === 0;
  resetPrefsBtn.onclick = async () => {
    if (!(await showConfirmDialog(L('modal.settings.confirm_reset_prefs', { n: prefKeyCount }), { danger: true }))) return;
    const rpRes = (typeof resetAllEditorPrefsStorage === 'function') ? resetAllEditorPrefsStorage() : { ok: true };
    if (typeof ALL_EDITOR_PREF_KEYS !== 'undefined') {
      ALL_EDITOR_PREF_KEYS.forEach(k => _syncClearedPrefKeyInMemory(k, true));
    }
    if (typeof saveData !== 'undefined' && saveData && typeof renderEditor === 'function') {
      renderEditor();
    }
    if (rpRes && rpRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(rpRes.reason);
    } else {
      const msg = L('modal.settings.msg_reset_prefs');
      _settingsFeedbackMsg = msg;
      showToast(msg, { type: 'success' });
    }
    rerenderSelf();
  };

  const resetSnapsBtn = document.createElement('button');
  resetSnapsBtn.type = 'button';
  resetSnapsBtn.className = 'small-btn secondary';
  resetSnapsBtn.textContent = L('modal.settings.btn_reset_snaps');
  resetSnapsBtn.disabled = allSnaps.length === 0;
  resetSnapsBtn.onclick = async () => {
    if (!(await showConfirmDialog(L('modal.settings.confirm_reset_snaps', { n: allSnaps.length }), { danger: true }))) return;
    const rsRes = (typeof resetAllSnapshots === 'function') ? resetAllSnapshots() : { ok: true };
    if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
    if (rsRes && rsRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(rsRes.reason);
    } else {
      const msg = L('modal.settings.msg_reset_snaps');
      _settingsFeedbackMsg = msg;
      showToast(msg, { type: 'success' });
    }
    rerenderSelf();
  };

  const resetBpsBtn = document.createElement('button');
  resetBpsBtn.type = 'button';
  resetBpsBtn.className = 'small-btn secondary';
  resetBpsBtn.textContent = L('modal.settings.btn_reset_bps');
  resetBpsBtn.disabled = (manBpCount + heroBpCount + pcBpCount + rosterCount) === 0;
  resetBpsBtn.onclick = async () => {
    if (!(await showConfirmDialog(L('modal.settings.confirm_reset_bps'), { danger: true }))) return;
    const rbRes = (typeof resetAllBlueprintsAndRosters === 'function') ? resetAllBlueprintsAndRosters() : { ok: true };
    if (rbRes && rbRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(rbRes.reason);
    } else {
      const msg = L('modal.settings.msg_reset_bps');
      _settingsFeedbackMsg = msg;
      showToast(msg, { type: 'success' });
    }
    rerenderSelf();
  };

  const resetAllBtn = document.createElement('button');
  resetAllBtn.type = 'button';
  resetAllBtn.className = 'danger-btn settings-reset-all-btn';
  resetAllBtn.textContent = L('modal.settings.btn_reset_all');
  resetAllBtn.onclick = async () => {
    if (!(await showConfirmDialog(L('modal.settings.confirm_reset_all'), { danger: true }))) return;
    if (typeof resetAllEditorPrefsStorage === 'function') resetAllEditorPrefsStorage();
    if (typeof resetAllSnapshots === 'function') resetAllSnapshots();
    if (typeof resetAllBlueprintsAndRosters === 'function') resetAllBlueprintsAndRosters();
    location.reload();
  };

  resetRow.append(resetPrefsBtn, resetSnapsBtn, resetBpsBtn, resetAllBtn);
  sec2.appendChild(resetRow);
  wrap.appendChild(sec2);

  body.appendChild(wrap);
}
