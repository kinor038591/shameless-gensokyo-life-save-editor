// === 共用彈窗層：modal_options.js（v4.11.4：⚙️ 系統設定檔 options.json 獨立管理彈窗與 Tab 8-3 嵌入式子頁） ===

function _optL(key, fallback, vars = null) {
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

const OPTIONS_ENUM_FALLBACKS = {
  language: { ja: '日本語 (ja)', en: 'English (en)', ko: '한국어 (ko)', zh_CN: '简体中文 (zh_CN)' },
  text_size: { xs: '極小 (xs)', s: '小 (s)', m: '中 (m)', l: '大 (l)', xl: '極大 (xl)' },
  display_mode: { windowed: '視窗 (windowed)', fullscreen: '全螢幕 (fullscreen)' },
  window_size: { '1280x720': '1280×720', '1600x900': '1600×900' },
  side_tab: { work: '僅工作時切換', train: '僅鍛鍊時切換', both: '兩者都切換', none: '不切換' },
  fade: { normal: '普通', fast: '快', day_only: '僅換日時' },
  effects: { normal: '普通', reduced: '減少', none: '無' },
  alert_strength: { none: '無', hint: '暗示（不寫是誰）', clear: '明確（寫出誰在哪裡）' },
  scene_text: { normal: '普通', fast: '快', all: '一次顯示' },
  scene_auto_speed: { normal: '普通 (normal)' }
};

const OPTIONS_KEYBIND_FALLBACKS = {
  hypno_menu: '開啟／關閉催眠裝置一覽',
  cancel: '關閉／開啟設定',
  quick_save: '快速存檔',
  quick_load: '快速讀檔',
  fullscreen: '切換視窗／全螢幕',
  bug_report: '問題回報'
};

function _optEnumLabel(fieldKey, val) {
  const loc = (typeof L === 'function') ? L(`options.val.${fieldKey}.${val}`) : '';
  if (loc && loc !== `options.val.${fieldKey}.${val}`) return loc;
  return OPTIONS_ENUM_FALLBACKS[fieldKey]?.[val] || String(val);
}

function _optKeybindActionLabel(actionId) {
  const loc = (typeof L === 'function') ? L(`options.kb.${actionId}`) : '';
  if (loc && loc !== `options.kb.${actionId}`) return loc;
  return OPTIONS_KEYBIND_FALLBACKS[actionId] || actionId;
}

function _triggerOptionsDownload() {
  if (typeof hasOptionsData !== 'function' || !hasOptionsData()) return;
  const st = getOptionsState();
  const jsonText = serializeOptionsJson(st.data);
  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = st.fileName || 'options.json';
  a.click();
  URL.revokeObjectURL(url);
}

function _notifyOptionsUiRefresh(isEmbedded = false) {
  if (typeof updateProgressStatusBadge === 'function') updateProgressStatusBadge();
  if (typeof currentSection !== 'undefined' && currentSection === 'external') {
    if (typeof renderSubNav === 'function') renderSubNav();
    if (!isEmbedded && typeof renderEditor === 'function') {
      renderEditor();
    }
  }
}

function openOptionsManagerModal() {
  openModal(_optL('options.modal_title', '⚙️ 系統設定檔 (options.json) 管理'), (body) => {
    renderOptionsManagerModalBody(body, { embedded: false });
  });
}

function renderOptionsManagerModalBody(container, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  container.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = isEmbedded ? 'options-modal-body options-embedded' : 'options-modal-body';
  container.appendChild(wrap);

  const loaded = typeof hasOptionsData === 'function' && hasOptionsData();
  const st = loaded ? getOptionsState() : { loaded: false, data: null, initial: null, fileName: 'options.json' };
  const sum = loaded ? summarizeOptionsData(st.data) : null;

  const rerender = () => {
    _notifyOptionsUiRefresh(isEmbedded);
    renderOptionsManagerModalBody(container, opts);
  };

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.json';
  fileInput.style.display = 'none';
  fileInput.onchange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const res = loadOptionsDataIntoState(parsed, file.name);
        if (!res.ok) {
          alert(_optL('options.err_invalid', '無法載入系統設定檔：{err}', { err: res.error }));
          return;
        }
        rerender();
      } catch (err) {
        alert(_optL('options.err_json', 'JSON 解析失敗：{err}', { err: err.message }));
      }
    };
    reader.onerror = () => alert(_optL('options.err_json', '檔案讀取失敗'));
    reader.readAsText(file);
  };
  wrap.appendChild(fileInput);

  // --- 頂部操作列 ---
  const topBar = document.createElement('div');
  topBar.className = 'progress-topbar';

  const statusWrap = document.createElement('div');
  statusWrap.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  if (loaded && sum) {
    const fnSpan = document.createElement('strong');
    fnSpan.style.color = '#89dceb';
    fnSpan.textContent = `⚙️ ${st.fileName}`;
    statusWrap.appendChild(fnSpan);

    const verPill = document.createElement('span');
    verPill.className = 'ver-badge';
    verPill.textContent = `options v${sum.version ?? '?'}`;
    statusWrap.appendChild(verPill);

    if (sum.hasChanges) {
      const dirtyPill = document.createElement('span');
      dirtyPill.className = 'mini-tag warn';
      dirtyPill.textContent = _optL('options.badge_dirty', '已變更 {n} 項（尚未匯出）', { n: sum.changedCount });
      statusWrap.appendChild(dirtyPill);
    } else {
      const cleanPill = document.createElement('span');
      cleanPill.className = 'mini-tag info';
      cleanPill.textContent = _optL('options.badge_clean', '與原始設定檔一致');
      statusWrap.appendChild(cleanPill);
    }
  } else {
    const emptyLbl = document.createElement('span');
    emptyLbl.style.color = 'var(--text-sub)';
    emptyLbl.textContent = _optL('options.not_loaded', '尚未載入系統設定檔 (options.json)');
    statusWrap.appendChild(emptyLbl);
  }

  const btnBar = document.createElement('div');
  btnBar.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const loadBtn = document.createElement('button');
  loadBtn.type = 'button';
  loadBtn.className = 'small-btn info-btn';
  loadBtn.textContent = loaded
    ? _optL('options.btn_reload', '📂 更換設定檔')
    : _optL('options.btn_load', '📂 載入 options.json');
  loadBtn.onclick = () => fileInput.click();
  btnBar.appendChild(loadBtn);

  if (loaded) {
    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'small-btn green-btn';
    exportBtn.textContent = _optL('options.btn_export', '💾 匯出 options.json');
    exportBtn.onclick = () => _triggerOptionsDownload();
    btnBar.appendChild(exportBtn);

    const revertBtn = document.createElement('button');
    revertBtn.type = 'button';
    revertBtn.className = 'small-btn secondary';
    revertBtn.textContent = _optL('options.btn_revert', '↺ 還原變更');
    revertBtn.disabled = !sum.hasChanges;
    revertBtn.onclick = () => {
      if (!confirm(_optL('options.confirm_revert', '確定捨棄對 options.json 的所有修改並還原至載入時狀態嗎？'))) return;
      revertOptionsDataToInitial();
      rerender();
    };
    btnBar.appendChild(revertBtn);

    const closeFileBtn = document.createElement('button');
    closeFileBtn.type = 'button';
    closeFileBtn.className = 'small-btn danger-btn';
    closeFileBtn.textContent = _optL('options.btn_unload', '✕ 卸載');
    closeFileBtn.onclick = () => {
      if (sum.hasChanges && !confirm(_optL('options.confirm_unload', 'options.json 尚有未匯出的修改，確定卸載關閉嗎？'))) return;
      resetOptionsDataState();
      rerender();
    };
    btnBar.appendChild(closeFileBtn);
  }

  topBar.append(statusWrap, btnBar);
  wrap.appendChild(topBar);

  if (!loaded || !sum) {
    const emptyBox = document.createElement('div');
    emptyBox.className = 'card';
    emptyBox.style.cssText = 'background:#11111b; text-align:center; padding:26px 18px; margin-bottom:0;';

    const title = document.createElement('div');
    title.style.cssText = 'font-size:1em; font-weight:bold; color:#89dceb; margin-bottom:8px;';
    title.textContent = _optL('options.empty_title', '載入遊戲存檔目錄中的 options.json 以檢視與調整系統設定');

    const desc = document.createElement('div');
    desc.style.cssText = 'font-size:0.84em; color:var(--text-sub); line-height:1.65; max-width:620px; margin:0 auto 14px auto;';
    desc.textContent = _optL(
      'options.empty_desc',
      'options.json 獨立於單輪存檔（save_*.json）與進度檔（progress.json），儲存語言、顯示尺寸、5 軌音量、演出通知、快捷鍵覆寫以及實測輔助開關（量表數字顯示／檢定成功率顯示）。可點上方按鈕載入，或直接將 options.json 拖曳至視窗。'
    );

    const bigLoadBtn = document.createElement('button');
    bigLoadBtn.type = 'button';
    bigLoadBtn.className = 'info-btn';
    bigLoadBtn.textContent = _optL('options.btn_load', '📂 載入 options.json');
    bigLoadBtn.onclick = () => fileInput.click();

    emptyBox.append(title, desc, bigLoadBtn);
    wrap.appendChild(emptyBox);
    return;
  }

  const data = st.data;
  const initData = st.initial || {};
  const isFieldChanged = (k) => JSON.stringify(initData[k]) !== JSON.stringify(data[k]);

  const makeRevertBtnIfChanged = (k) => {
    if (!isFieldChanged(k)) return null;
    const rb = document.createElement('button');
    rb.type = 'button';
    rb.className = 'revert-btn';
    rb.textContent = '↺';
    rb.title = L('common.revert_to', { val: String(initData[k] ?? '') });
    rb.onclick = () => {
      revertOptionsField(data, k);
      rerender();
    };
    return rb;
  };

  // --- 頂部高亮卡：🔬 實測輔助快捷區 ---
  const helperCard = document.createElement('div');
  helperCard.className = `progress-unlock-card options-helper-card ${sum.testingBothOn ? 'is-on' : ''}`;

  const hTop = document.createElement('div');
  hTop.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:10px;';

  const hLeft = document.createElement('div');
  const hTitle = document.createElement('div');
  hTitle.style.cssText = 'font-weight:bold; color:var(--text-main); margin-bottom:3px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  const hTitleTxt = document.createElement('span');
  hTitleTxt.textContent = _optL('options.helper.title', '🔬 實測與數值透明化輔助');
  const hBadge = document.createElement('span');
  hBadge.className = `mini-tag ${sum.testingBothOn ? 'info' : ''}`;
  hBadge.textContent = sum.testingBothOn
    ? _optL('options.helper.all_on', '✅ 兩項皆已開啟')
    : _optL('options.helper.partial', '部分關閉');
  hTitle.append(hTitleTxt, hBadge);

  const hDesc = document.createElement('div');
  hDesc.style.cssText = 'font-size:0.8em; color:var(--text-sub); line-height:1.5;';
  hDesc.textContent = _optL('options.helper.desc', '開啟後可在遊戲內直接看到親密量表精確數字與檢定指令成功率 %，最方便比對數值機制。');
  hLeft.append(hTitle, hDesc);

  const enableBothBtn = document.createElement('button');
  enableBothBtn.type = 'button';
  enableBothBtn.className = 'small-btn green-btn';
  enableBothBtn.textContent = _optL('options.helper.btn_all_on', '⚡ 一鍵全開實測輔助');
  enableBothBtn.disabled = sum.testingBothOn;
  enableBothBtn.onclick = () => {
    enableOptionsTestingHelpers(data);
    rerender();
  };
  hTop.append(hLeft, enableBothBtn);
  helperCard.appendChild(hTop);

  const hRow = document.createElement('div');
  hRow.style.cssText = 'display:flex; gap:10px; flex-wrap:wrap; align-items:center;';
  [
    { key: 'scene_numbers', lbl: _optL('options.field.scene_numbers', '量表以數字顯示'), tip: _optL('options.field.scene_numbers.tip', '以數字代替文字顯示親密場景量表') },
    { key: 'success_rate',  lbl: _optL('options.field.success_rate', '顯示檢定成功率'), tip: _optL('options.field.success_rate.tip', '滑鼠移至涉及運氣之指令按鈕時以 % 顯示成功率') }
  ].forEach(item => {
    const grp = document.createElement('div');
    grp.style.cssText = 'display:inline-flex; align-items:center; gap:5px;';
    const rb = makeRevertBtnIfChanged(item.key);
    if (rb) grp.appendChild(rb);
    const pill = document.createElement('label');
    pill.className = 'progress-toggle-pill';
    pill.title = item.tip;
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = Boolean(data[item.key]);
    chk.onchange = (e) => {
      setOptionsFieldValue(data, item.key, e.target.checked);
      rerender();
    };
    const sp = document.createElement('span');
    sp.textContent = item.lbl;
    pill.append(chk, sp);
    grp.appendChild(pill);
    hRow.appendChild(grp);
  });
  helperCard.appendChild(hRow);
  wrap.appendChild(helperCard);

  if (sum.hasChanges && sum.diffItems.length > 0) {
    const diffBar = document.createElement('div');
    diffBar.className = 'changes-preview-note';
    const dTitle = document.createElement('strong');
    dTitle.textContent = _optL('options.diff_prefix', '📝 本次對 options.json 的變更：');
    const dText = document.createElement('span');
    dText.textContent = sum.diffItems.map(it => `${it.key} (${it.beforeSummary} ➔ ${it.afterSummary})`).join(' ｜ ');
    diffBar.append(dTitle, document.createTextNode(' '), dText);
    wrap.appendChild(diffBar);
  }

  const buildSelectRow = (fieldKey, labelText, tipText = '') => {
    const row = document.createElement('div');
    row.className = 'options-field-row';
    const lblWrap = document.createElement('div');
    lblWrap.className = 'options-field-lbl';
    const lblSpan = document.createElement('span');
    lblSpan.textContent = labelText;
    lblWrap.appendChild(lblSpan);
    if (tipText) {
      const sub = document.createElement('div');
      sub.className = 'options-field-tip';
      sub.textContent = tipText;
      lblWrap.appendChild(sub);
    }

    const ctrlWrap = document.createElement('div');
    ctrlWrap.className = 'options-field-ctrl';
    const rb = makeRevertBtnIfChanged(fieldKey);
    if (rb) ctrlWrap.appendChild(rb);

    const sel = document.createElement('select');
    sel.className = 'w-sel-sm';
    const curVal = data[fieldKey] !== undefined ? String(data[fieldKey]) : '';
    const knownVals = OPTIONS_ENUM_VALUES[fieldKey] || [];
    const optList = knownVals.slice();
    if (curVal && !optList.includes(curVal)) optList.push(curVal);

    optList.forEach(v => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = knownVals.includes(v) ? _optEnumLabel(fieldKey, v) : `${v} (${_optL('options.unknown_val', '原檔自訂值')})`;
      if (v === curVal) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => {
      setOptionsFieldValue(data, fieldKey, e.target.value);
      rerender();
    };
    ctrlWrap.appendChild(sel);
    row.append(lblWrap, ctrlWrap);
    return row;
  };

  const buildDatalistRow = (fieldKey, labelText, tipText = '') => {
    const row = document.createElement('div');
    row.className = 'options-field-row';
    const lblWrap = document.createElement('div');
    lblWrap.className = 'options-field-lbl';
    const lblSpan = document.createElement('span');
    lblSpan.textContent = labelText;
    lblWrap.appendChild(lblSpan);
    if (tipText) {
      const sub = document.createElement('div');
      sub.className = 'options-field-tip';
      sub.textContent = tipText;
      lblWrap.appendChild(sub);
    }

    const ctrlWrap = document.createElement('div');
    ctrlWrap.className = 'options-field-ctrl';
    const rb = makeRevertBtnIfChanged(fieldKey);
    if (rb) ctrlWrap.appendChild(rb);

    const listId = `opt_dl_${fieldKey}`;
    const dl = document.createElement('datalist');
    dl.id = listId;
    (OPTIONS_ENUM_VALUES[fieldKey] || []).forEach(v => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = _optEnumLabel(fieldKey, v);
      dl.appendChild(o);
    });

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'w-sel-sm';
    inp.setAttribute('list', listId);
    inp.value = data[fieldKey] !== undefined ? String(data[fieldKey]) : '';
    inp.onchange = (e) => {
      setOptionsFieldValue(data, fieldKey, e.target.value.trim());
      rerender();
    };
    ctrlWrap.append(inp, dl);
    row.append(lblWrap, ctrlWrap);
    return row;
  };

  const buildBoolRow = (fieldKey, labelText, tipText = '') => {
    const row = document.createElement('div');
    row.className = 'options-field-row';
    const lblWrap = document.createElement('div');
    lblWrap.className = 'options-field-lbl';
    const lblSpan = document.createElement('span');
    lblSpan.textContent = labelText;
    lblWrap.appendChild(lblSpan);
    if (tipText) {
      const sub = document.createElement('div');
      sub.className = 'options-field-tip';
      sub.textContent = tipText;
      lblWrap.appendChild(sub);
    }

    const ctrlWrap = document.createElement('div');
    ctrlWrap.className = 'options-field-ctrl';
    const rb = makeRevertBtnIfChanged(fieldKey);
    if (rb) ctrlWrap.appendChild(rb);

    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = Boolean(data[fieldKey]);
    chk.onchange = (e) => {
      setOptionsFieldValue(data, fieldKey, e.target.checked);
      rerender();
    };
    ctrlWrap.appendChild(chk);
    row.append(lblWrap, ctrlWrap);
    return row;
  };

  const buildVolumeRow = (fieldKey, labelText) => {
    const row = document.createElement('div');
    row.className = 'options-field-row';
    const lblWrap = document.createElement('div');
    lblWrap.className = 'options-field-lbl';
    lblWrap.textContent = labelText;

    const ctrlWrap = document.createElement('div');
    ctrlWrap.className = 'options-field-ctrl options-vol-ctrl';
    const rb = makeRevertBtnIfChanged(fieldKey);
    if (rb) ctrlWrap.appendChild(rb);

    const curNum = Number.isFinite(Number(data[fieldKey])) ? Math.max(0, Math.min(100, Math.round(Number(data[fieldKey])))) : 0;

    const range = document.createElement('input');
    range.type = 'range';
    range.min = '0';
    range.max = '100';
    range.step = '1';
    range.className = 'options-vol-slider';
    range.value = String(curNum);

    const numInp = document.createElement('input');
    numInp.type = 'number';
    numInp.min = '0';
    numInp.max = '100';
    numInp.className = 'w-xs';
    numInp.value = String(curNum);

    range.oninput = (e) => { numInp.value = e.target.value; };
    range.onchange = (e) => {
      setOptionsFieldValue(data, fieldKey, Number(e.target.value));
      rerender();
    };
    numInp.onchange = (e) => {
      setOptionsFieldValue(data, fieldKey, Number(e.target.value));
      rerender();
    };

    ctrlWrap.append(range, numInp);
    row.append(lblWrap, ctrlWrap);
    return row;
  };

  // --- 雙欄卡片區 ---
  const mainGrid = document.createElement('div');
  mainGrid.className = 'options-grid';

  const genCard = document.createElement('div');
  genCard.className = 'card';
  genCard.style.cssText = 'background:#11111b; margin-bottom:0;';
  const genH3 = document.createElement('h3');
  genH3.textContent = _optL('options.sec.general', '🖥️ 常規顯示與音量');
  genCard.appendChild(genH3);

  genCard.appendChild(buildSelectRow('language', _optL('options.field.language', '遊戲語言')));
  genCard.appendChild(buildSelectRow('text_size', _optL('options.field.text_size', '文字大小'), _optL('options.field.text_size.tip', '僅限日誌與親密場景文字')));
  genCard.appendChild(buildSelectRow('display_mode', _optL('options.field.display_mode', '顯示模式')));
  genCard.appendChild(buildSelectRow('window_size', _optL('options.field.window_size', '視窗大小')));
  genCard.appendChild(buildSelectRow('side_tab', _optL('options.field.side_tab', '工作／鍛鍊時右上角分頁'), _optL('options.field.side_tab.tip', '按下時是否將右上角切換至主角分頁')));
  genCard.appendChild(buildBoolRow('quickload_confirm', _optL('options.field.quickload_confirm', '快速讀檔確認 (F7)')));
  genCard.appendChild(buildBoolRow('op_skip', _optL('options.field.op_skip', '略過開局導入 (op_skip)'), _optL('options.field.op_skip.tip', '未出現在設定視窗的隱藏開關')));

  const volSep = document.createElement('div');
  volSep.className = 'options-sub-heading';
  volSep.textContent = _optL('options.sec.audio', '🔊 音量設定 (0–100)');
  genCard.appendChild(volSep);

  genCard.appendChild(buildVolumeRow('volume_master', _optL('options.field.volume_master', '主音量')));
  genCard.appendChild(buildVolumeRow('volume_bgm', _optL('options.field.volume_bgm', 'BGM 音量')));
  genCard.appendChild(buildVolumeRow('volume_se', _optL('options.field.volume_se', '音效音量')));
  genCard.appendChild(buildVolumeRow('volume_ero', _optL('options.field.volume_ero', '親密音效音量')));
  genCard.appendChild(buildVolumeRow('volume_voice', _optL('options.field.volume_voice', '語音音量')));

  const presCard = document.createElement('div');
  presCard.className = 'card';
  presCard.style.cssText = 'background:#11111b; margin-bottom:0;';
  const presH3 = document.createElement('h3');
  presH3.textContent = _optL('options.sec.presentation', '🎬 演出、通知與場景文字');
  presCard.appendChild(presH3);

  presCard.appendChild(buildSelectRow('fade', _optL('options.field.fade', '場景切換轉場')));
  presCard.appendChild(buildBoolRow('fade_skip', _optL('options.field.fade_skip', '點擊跳過黑屏'), _optL('options.field.fade_skip.tip', '睡覺迎來早晨之夜間黑屏無法跳過')));
  presCard.appendChild(buildSelectRow('effects', _optL('options.field.effects', '演出量'), _optL('options.field.effects.tip', '畫面震動、閃光與立繪動作')));
  presCard.appendChild(buildSelectRow('alert_strength', _optL('options.field.alert_strength', '看不見之處的通知')));
  presCard.appendChild(buildBoolRow('erostat_alert', _optL('options.field.erostat_alert', '親密節點通知'), _optL('options.field.erostat_alert.tip', '初體驗、開發度升段、第 10 次等')));
  presCard.appendChild(buildBoolRow('cross_section', _optL('options.field.cross_section', '顯示斷面圖小窗')));
  presCard.appendChild(buildSelectRow('scene_text', _optL('options.field.scene_text', '親密文字推進速度')));
  presCard.appendChild(buildDatalistRow('scene_auto_speed', _optL('options.field.scene_auto_speed', '場景自動推進速度'), _optL('options.field.scene_auto_speed.tip', '親密場景內工具列自動推進速度（實檔已觀測值：normal；支援自由輸入測試其他字串）')));

  mainGrid.append(genCard, presCard);
  wrap.appendChild(mainGrid);

  // --- 底部卡：⌨️ 快捷鍵覆寫 ---
  const kbCard = document.createElement('div');
  kbCard.className = 'card';
  kbCard.style.cssText = 'background:#11111b; margin-bottom:0;';

  const kbH3 = document.createElement('h3');
  const kbTitle = document.createElement('span');
  kbTitle.textContent = _optL('options.sec.keybinds', '⌨️ 自訂快捷鍵覆寫 (keybinds · {n} 項)', { n: sum.keybindsCount });
  kbH3.appendChild(kbTitle);

  const kbActs = document.createElement('div');
  kbActs.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;';
  const kbRev = makeRevertBtnIfChanged('keybinds');
  if (kbRev) kbActs.appendChild(kbRev);

  const clrAllKbBtn = document.createElement('button');
  clrAllKbBtn.type = 'button';
  clrAllKbBtn.className = 'small-btn danger-btn';
  clrAllKbBtn.textContent = _optL('options.kb.btn_clear_all', '🧹 清空全部自訂按鍵');
  clrAllKbBtn.disabled = sum.keybindsCount === 0;
  clrAllKbBtn.onclick = () => {
    clearAllOptionsKeybinds(data);
    rerender();
  };
  kbActs.appendChild(clrAllKbBtn);
  kbH3.appendChild(kbActs);
  kbCard.appendChild(kbH3);

  const kbObj = (data.keybinds && typeof data.keybinds === 'object' && !Array.isArray(data.keybinds)) ? data.keybinds : {};
  const kbEntries = Object.entries(kbObj);
  if (kbEntries.length === 0) {
    const empKb = document.createElement('div');
    empKb.style.cssText = 'font-size:0.82em; color:var(--text-muted);';
    empKb.textContent = _optL('options.kb.empty', '目前沒有自訂覆寫快捷鍵（全部 11 項指令均沿用遊戲預設鍵位）。');
    kbCard.appendChild(empKb);
  } else {
    const kbList = document.createElement('div');
    kbList.className = 'options-kb-list';
    kbEntries.forEach(([actId, bindVal]) => {
      const r = document.createElement('div');
      r.className = 'options-kb-row';

      const left = document.createElement('div');
      left.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
      const actCode = document.createElement('code');
      actCode.style.color = '#89b4fa';
      actCode.textContent = actId;
      const actDesc = document.createElement('span');
      actDesc.style.color = 'var(--text-sub)';
      actDesc.textContent = _optKeybindActionLabel(actId);
      left.append(actCode, actDesc);

      const right = document.createElement('div');
      right.style.cssText = 'display:flex; align-items:center; gap:8px;';
      const valTag = document.createElement('code');
      valTag.className = 'mini-tag info';
      valTag.textContent = String(bindVal);
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'small-btn secondary';
      delBtn.textContent = _optL('options.kb.btn_reset_one', '↺ 恢復預設');
      delBtn.onclick = () => {
        clearOptionsKeybind(data, actId);
        rerender();
      };
      right.append(valTag, delBtn);
      r.append(left, right);
      kbList.appendChild(r);
    });
    kbCard.appendChild(kbList);
  }

  if (sum.unknownKeys.length > 0) {
    const unkWrap = document.createElement('div');
    unkWrap.className = 'options-unknown-box';
    unkWrap.textContent = _optL(
      'options.unknown_keys_note',
      'ℹ️ 偵測到 {n} 個額外未知設定鍵（匯出時將原封保留不被刪除）：{keys}',
      { n: sum.unknownKeys.length, keys: sum.unknownKeys.join(', ') }
    );
    kbCard.appendChild(unkWrap);
  }

  wrap.appendChild(kbCard);
}
