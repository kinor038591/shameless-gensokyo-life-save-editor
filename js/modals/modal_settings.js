// === 共用彈窗：⚙️ 編輯器設定與瀏覽器記憶（localStorage）管理中心（v4.9.3） ===

let _settingsFeedbackMsg = '';

function openSettingsModal() {
  const titleLoc = L('modal.settings.title');
  const title = (titleLoc && titleLoc !== 'modal.settings.title')
    ? titleLoc
    : '⚙️ 編輯器設定與瀏覽器記憶管理';
  _settingsFeedbackMsg = '';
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
    : { confirmChangesBeforeExport: false, snapshotAutoApply: true, snapshotAutoReminderMode: 'banner', showLabSandbox: true };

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
  // 區塊 1：🎛️ 分析、異動與快照偏好（僅含讀檔自動套用與匯出異動確認）
  // ==========================================
  const sec1 = document.createElement('div');
  sec1.className = 'settings-section';
  const h4_1 = document.createElement('h4');
  const sec1Loc = L('modal.settings.sec_behavior');
  h4_1.textContent = (sec1Loc && sec1Loc !== 'modal.settings.sec_behavior') ? sec1Loc : '🎛️ 分析、異動與快照偏好';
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

  const optExpLoc = L('modal.settings.opt_export_confirm');
  sec1.appendChild(mkCheckRow(
    (optExpLoc && optExpLoc !== 'modal.settings.opt_export_confirm') ? optExpLoc : '匯出存檔前自動開啟「📋 本次異動確認」彈窗（預設關閉）',
    prefs.confirmChangesBeforeExport,
    (v) => {
      if (typeof saveEditorGlobalPrefs === 'function') {
        saveEditorGlobalPrefs({ confirmChangesBeforeExport: v });
        reportSnapPrefErr();
      }
      rerenderSelf();
    }
  ));

  const optAutoLoc = L('modal.settings.opt_snap_auto');
  sec1.appendChild(mkCheckRow(
    (optAutoLoc && optAutoLoc !== 'modal.settings.opt_snap_auto') ? optAutoLoc : '載入主存檔時自動套用已啟用之數值快照',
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

  // 讀檔自動套用提醒方式三選一
  const modeRow = document.createElement('div');
  modeRow.style.cssText = 'display:flex; flex-direction:column; gap:6px; margin-top:4px;';
  const modeLbl = document.createElement('div');
  modeLbl.style.cssText = 'font-size:0.83em; color:var(--text-sub); font-weight:600;';
  const optModeLoc = L('modal.settings.opt_snap_mode');
  modeLbl.textContent = (optModeLoc && optModeLoc !== 'modal.settings.opt_snap_mode') ? optModeLoc : '讀檔自動套用提醒方式';
  modeRow.appendChild(modeLbl);

  const modeSeg = document.createElement('div');
  modeSeg.className = 'ov-seg-group';
  modeSeg.style.cssText = 'display:flex; flex-wrap:wrap; width:fit-content;';
  const mBannerLoc = L('modal.settings.mode_banner');
  const mConfLoc = L('modal.settings.mode_confirm');
  const mSilentLoc = L('modal.settings.mode_silent');
  [
    { id: 'banner',  label: (mBannerLoc && mBannerLoc !== 'modal.settings.mode_banner') ? mBannerLoc : '橫幅通知＋一鍵撤銷（預設）' },
    { id: 'confirm', label: (mConfLoc && mConfLoc !== 'modal.settings.mode_confirm') ? mConfLoc : '套用前先彈窗確認' },
    { id: 'silent',  label: (mSilentLoc && mSilentLoc !== 'modal.settings.mode_silent') ? mSilentLoc : '靜默套用（僅更新異動計數）' }
  ].forEach(opt => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${prefs.snapshotAutoReminderMode === opt.id ? 'active' : ''}`;
    b.textContent = opt.label;
    b.onclick = () => {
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

  const optLabLoc = L('modal.settings.opt_lab_sandbox');
  const labRow = mkCheckRow(
    (optLabLoc && optLabLoc !== 'modal.settings.opt_lab_sandbox')
      ? optLabLoc
      : '顯示第 9 分頁「🔬 實機測試沙盒」子頁（進階 JSON 多重搜尋、路徑探針與實驗寫入用）',
    prefs.showLabSandbox !== false,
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
  labRow.style.marginTop = '10px';
  labRow.style.marginBottom = '0';
  sec1.appendChild(labRow);
  wrap.appendChild(sec1);

  // ==========================================
  // 區塊 2：💾 瀏覽器記憶（localStorage）備份與分區重置
  // ==========================================
  const sec2 = document.createElement('div');
  sec2.className = 'settings-section';
  sec2.style.marginBottom = '0';
  const h4_2 = document.createElement('h4');
  const sec2Loc = L('modal.settings.sec_storage');
  h4_2.textContent = (sec2Loc && sec2Loc !== 'modal.settings.sec_storage') ? sec2Loc : '💾 瀏覽器記憶（localStorage）備份與分區重置';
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
  const prefKeyCount = (typeof getStoredEditorPrefsCount === 'function') ? getStoredEditorPrefsCount() : 0;
  const prefKeyTotal = (typeof ALL_EDITOR_PREF_KEYS !== 'undefined') ? ALL_EDITOR_PREF_KEYS.length : 8;

  const statsGrid = document.createElement('div');
  statsGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:8px; margin-bottom:12px;';
  const mkStatCard = (titleTxt, valueTxt) => {
    const c = document.createElement('div');
    c.style.cssText = 'background:#181825; border:1px solid #313244; border-radius:6px; padding:8px 10px;';
    const t = document.createElement('div');
    t.style.cssText = 'font-size:0.76em; color:var(--text-sub); margin-bottom:3px;';
    t.textContent = titleTxt;
    const v = document.createElement('div');
    v.style.cssText = 'font-size:0.86em; color:#cdd6f4; font-weight:bold;';
    v.textContent = valueTxt;
    c.append(t, v);
    return c;
  };
  const stBpTitleLoc = L('modal.settings.stat_bp_title');
  const stBpValLoc = L('modal.settings.stat_bp_val', { man: manBpCount, hero: heroBpCount, pc: pcBpCount, roster: rosterCount });
  const stSnapTitleLoc = L('modal.settings.stat_snap_title');
  const stSnapValLoc = L('modal.settings.stat_snap_val', { total: allSnaps.length, auto: autoSnapsN });
  const stPrefTitleLoc = L('modal.settings.stat_pref_title');
  const stPrefValLoc = L('modal.settings.stat_pref_val', { used: prefKeyCount, total: prefKeyTotal });
  statsGrid.append(
    mkStatCard(
      (stBpTitleLoc && stBpTitleLoc !== 'modal.settings.stat_bp_title') ? stBpTitleLoc : '📋 藍圖與招募組合',
      (stBpValLoc && stBpValLoc !== 'modal.settings.stat_bp_val') ? (pcBpCount > 0 && !String(stBpValLoc).includes(String(pcBpCount)) ? `${stBpValLoc} · PC ${pcBpCount}` : stBpValLoc) : `主角 ${pcBpCount} · 房客 ${manBpCount} · 女角 ${heroBpCount} · 組合 ${rosterCount}`
    ),
    mkStatCard(
      (stSnapTitleLoc && stSnapTitleLoc !== 'modal.settings.stat_snap_title') ? stSnapTitleLoc : '📸 數值快照',
      (stSnapValLoc && stSnapValLoc !== 'modal.settings.stat_snap_val') ? stSnapValLoc : `共 ${allSnaps.length} 組（⚡ 自動 ${autoSnapsN} 組）`
    ),
    mkStatCard(
      (stPrefTitleLoc && stPrefTitleLoc !== 'modal.settings.stat_pref_title') ? stPrefTitleLoc : '🎛️ 介面與篩選偏好',
      (stPrefValLoc && stPrefValLoc !== 'modal.settings.stat_pref_val') ? stPrefValLoc : `已存 ${prefKeyCount} / ${prefKeyTotal} 鍵`
    )
  );
  sec2.appendChild(statsGrid);

  const ioRow = document.createElement('div');
  ioRow.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;';

  const expAllBtn = document.createElement('button');
  expAllBtn.type = 'button';
  expAllBtn.className = 'small-btn info-btn';
  const expAllLoc = L('modal.settings.btn_export_all');
  expAllBtn.textContent = (expAllLoc && expAllLoc !== 'modal.settings.btn_export_all') ? expAllLoc : '📤 完整匯出全部記憶 (.json)';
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
  };

  const impAllBtn = document.createElement('button');
  impAllBtn.type = 'button';
  impAllBtn.className = 'small-btn secondary';
  const impAllLoc = L('modal.settings.btn_import_all');
  impAllBtn.textContent = (impAllLoc && impAllLoc !== 'modal.settings.btn_import_all') ? impAllLoc : '📥 匯入備份 (.json)';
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
        alert(L('msg.json_parse_err', { err: reader.error?.message || 'File read error' }));
      };
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            alert(L('bp.import_invalid'));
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
              const fbFullLoc = L('modal.settings.msg_import_full', { bps: bpCount, rosters: rCount, snaps: snCount, prefs: prCount });
              _settingsFeedbackMsg = (fbFullLoc && fbFullLoc !== 'modal.settings.msg_import_full')
                ? fbFullLoc
                : `✓ 已還原完整備份（藍圖 ${bpCount} · 組合 ${rCount} · 快照 ${snCount} · 偏好 ${prCount} 鍵）。若含語系或篩選變更，建議重新整理頁面。`;
            }
            rerenderSelf();
          } else if (parsed.format === 'sgl_editor_snapshots_v1' || Array.isArray(parsed.snapshots)) {
            const sr = importSnapshotsPayload(parsed);
            if (!sr.ok) {
              if (sr.storageError && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(sr.reason);
              else alert(L('bp.import_invalid'));
              return;
            }
            if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
            const fbSnLoc = L('modal.settings.msg_import_snaps', { n: sr.count });
            _settingsFeedbackMsg = (fbSnLoc && fbSnLoc !== 'modal.settings.msg_import_snaps')
              ? fbSnLoc
              : `✓ 已辨識並匯入獨立快照備份（${sr.count} 組）。`;
            rerenderSelf();
          } else if (parsed.format === 'sgl_editor_blueprints_v1' || Array.isArray(parsed.manBlueprints) || Array.isArray(parsed.heroBlueprints) || Array.isArray(parsed.pcBlueprints) || Array.isArray(parsed.recruitRosters)) {
            const br = (typeof importAllBlueprintsPayload === 'function') ? importAllBlueprintsPayload(parsed) : { ok: false };
            if (!br.ok) {
              if (br.storageError && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(br.reason);
              else alert(L('bp.import_invalid'));
              return;
            }
            const fbBpLoc = L('modal.settings.msg_import_bps', { man: br.manCount, hero: br.heroCount, pc: br.pcCount || 0, roster: br.rosterCount });
            _settingsFeedbackMsg = (fbBpLoc && fbBpLoc !== 'modal.settings.msg_import_bps')
              ? fbBpLoc
              : `✓ 已辨識並匯入藍圖備份（房客 ${br.manCount} · 女角 ${br.heroCount} · 組合 ${br.rosterCount}）。`;
            rerenderSelf();
          } else {
            alert(L('bp.import_invalid'));
          }
        } catch (err) {
          alert(L('msg.json_parse_err', { err: err.message }));
        }
      };
      reader.readAsText(f);
    };
    inp.click();
  };

  ioRow.append(expAllBtn, impAllBtn);
  sec2.appendChild(ioRow);

  const resetRow = document.createElement('div');
  resetRow.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px; padding-top:10px; border-top:1px dashed #313244;';

  const resetPrefsBtn = document.createElement('button');
  resetPrefsBtn.type = 'button';
  resetPrefsBtn.className = 'small-btn secondary';
  const rpLoc = L('modal.settings.btn_reset_prefs');
  resetPrefsBtn.textContent = (rpLoc && rpLoc !== 'modal.settings.btn_reset_prefs') ? rpLoc : '↺ 僅重置介面與篩選偏好';
  resetPrefsBtn.onclick = () => {
    const cfLoc = L('modal.settings.confirm_reset_prefs', { n: prefKeyTotal });
    if (!confirm((cfLoc && cfLoc !== 'modal.settings.confirm_reset_prefs') ? cfLoc : `確定要清除全部 ${prefKeyTotal} 項介面與篩選偏好（保留藍圖與數值快照）嗎？`)) return;
    const rpRes = (typeof resetAllEditorPrefsStorage === 'function') ? resetAllEditorPrefsStorage() : { ok: true };
    if (typeof applyUiDisplayPrefs === 'function' && typeof UI_PREFS_DEFAULT !== 'undefined') {
      applyUiDisplayPrefs({ ...UI_PREFS_DEFAULT });
    }
    if (typeof setChartRivalryFilter === 'function') setChartRivalryFilter('all');
    if (typeof setChartActiveHeroinesOnly === 'function') setChartActiveHeroinesOnly(false);
    if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
    if (rpRes && rpRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(rpRes.reason);
    } else {
      const msgLoc = L('modal.settings.msg_reset_prefs');
      _settingsFeedbackMsg = (msgLoc && msgLoc !== 'modal.settings.msg_reset_prefs') ? msgLoc : '✓ 已清除介面與篩選偏好。建議重新整理頁面以使所有頁籤記憶體篩選完全重置。';
    }
    rerenderSelf();
  };

  const resetSnapsBtn = document.createElement('button');
  resetSnapsBtn.type = 'button';
  resetSnapsBtn.className = 'small-btn secondary';
  const rsLoc = L('modal.settings.btn_reset_snaps');
  resetSnapsBtn.textContent = (rsLoc && rsLoc !== 'modal.settings.btn_reset_snaps') ? rsLoc : '🗑️ 僅清除數值快照';
  resetSnapsBtn.disabled = allSnaps.length === 0;
  resetSnapsBtn.onclick = () => {
    const cfLoc = L('modal.settings.confirm_reset_snaps', { n: allSnaps.length });
    if (!confirm((cfLoc && cfLoc !== 'modal.settings.confirm_reset_snaps') ? cfLoc : `確定要清除全部 ${allSnaps.length} 組數值快照嗎？此動作無法復原。`)) return;
    const rsRes = (typeof resetAllSnapshots === 'function') ? resetAllSnapshots() : { ok: true };
    if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
    if (rsRes && rsRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(rsRes.reason);
    } else {
      const msgLoc = L('modal.settings.msg_reset_snaps');
      _settingsFeedbackMsg = (msgLoc && msgLoc !== 'modal.settings.msg_reset_snaps') ? msgLoc : '✓ 已清除全部數值快照。';
    }
    rerenderSelf();
  };

  const resetBpsBtn = document.createElement('button');
  resetBpsBtn.type = 'button';
  resetBpsBtn.className = 'small-btn secondary';
  const rbLoc = L('modal.settings.btn_reset_bps');
  resetBpsBtn.textContent = (rbLoc && rbLoc !== 'modal.settings.btn_reset_bps') ? rbLoc : '🗑️ 僅清除藍圖與招募組合';
  resetBpsBtn.disabled = (manBpCount + heroBpCount + rosterCount) === 0;
  resetBpsBtn.onclick = () => {
    const cfLoc = L('modal.settings.confirm_reset_bps');
    if (!confirm((cfLoc && cfLoc !== 'modal.settings.confirm_reset_bps') ? cfLoc : '確定要清除全部自訂藍圖與職業介紹所招募組合嗎？此動作無法復原。')) return;
    const rbRes = (typeof resetAllBlueprintsAndRosters === 'function') ? resetAllBlueprintsAndRosters() : { ok: true };
    if (rbRes && rbRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(rbRes.reason);
    } else {
      const msgLoc = L('modal.settings.msg_reset_bps');
      _settingsFeedbackMsg = (msgLoc && msgLoc !== 'modal.settings.msg_reset_bps') ? msgLoc : '✓ 已清除全部藍圖與招募組合。';
    }
    rerenderSelf();
  };

  const resetAllBtn = document.createElement('button');
  resetAllBtn.type = 'button';
  resetAllBtn.className = 'danger-btn';
  resetAllBtn.style.padding = '5px 10px';
  const raLoc = L('modal.settings.btn_reset_all');
  resetAllBtn.textContent = (raLoc && raLoc !== 'modal.settings.btn_reset_all') ? raLoc : '⚠️ 全部重置為出廠預設';
  resetAllBtn.onclick = () => {
    const cfLoc = L('modal.settings.confirm_reset_all');
    if (!confirm((cfLoc && cfLoc !== 'modal.settings.confirm_reset_all') ? cfLoc : '確定要清除所有瀏覽器記憶（含藍圖、招募組合、數值快照與所有介面偏好）並重新載入頁面嗎？')) return;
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
