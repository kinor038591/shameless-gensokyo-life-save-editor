// === 主分頁「💕 親密與懷孕」（tab_pregnancy.js）：🤰 懷孕與危險日管理（危險日推算 ＋ 懷孕設定 ＋ 未滿 7 天生父認知微調） ===

let _pregActiveView = 'all'; // 'all' | 'cycle' | 'pregnancy' | 'cognition'
let _pregCogSelectedHero = '';
let _pregCogTargetActor = 'pc';

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _pregActiveView = 'all';
    _pregCogSelectedHero = '';
    _pregCogTargetActor = 'pc';
  });
}

function _pregL(key, fallback, vars = null) {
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

// 區塊 3：🧪 未滿 7 天懷孕生父認知微調（自實驗室沙盒升格納編）
function buildPregCognitionCard() {
  const card = document.createElement('div');
  card.className = 'card lab-tool-card';

  const h3 = document.createElement('h3');
  const hTxt = document.createElement('span');
  hTxt.textContent = _pregL('tab6.preg_lab.title', '🧪 未滿 7 天懷孕生父認知微調');
  h3.appendChild(hTxt);
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = _pregL(
    'tab6.preg_lab.hint',
    '針對自然懷孕未滿 7 天（尚待第 7 天清晨結算候選生父）之女角，檢視 [受孕日 ± 3 日] 內的 danger_log 並即時預覽第 7 天候選清單；可逐筆切換為戴套（way: "condom"）或依目標對象微調，完全不碰 sexlog。'
  );
  card.appendChild(hint);

  const hKeys = typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys() : Object.keys(saveData?.heroines || {});
  const earlyPregKeys = hKeys.filter(hk => {
    const p = saveData?.heroines?.[hk]?.self?.pregnancy;
    if (!p || !p.by) return false;
    const days = Number(p.days) || 0;
    return days > 0 && days < 7 && !p.known;
  });

  if (earlyPregKeys.length === 0) {
    const emp = document.createElement('div');
    emp.style.cssText = 'padding:12px 14px; background:#11111b; border:1px dashed #45475a; border-radius:6px; font-size:0.84em; color:var(--text-sub);';
    emp.textContent = _pregL('tab6.preg_lab.none', '目前存檔中沒有「懷孕未滿 7 天且尚未察覺」的女角。');
    card.appendChild(emp);
    return card;
  }

  if (!earlyPregKeys.includes(_pregCogSelectedHero)) {
    _pregCogSelectedHero = earlyPregKeys[0];
  }

  const selBar = document.createElement('div');
  selBar.style.cssText = 'display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:10px;';

  const hSel = document.createElement('select');
  hSel.style.width = 'auto';
  earlyPregKeys.forEach(hk => {
    const p = saveData.heroines[hk].self.pregnancy;
    const o = document.createElement('option');
    o.value = hk;
    o.textContent = `${getHeroineName(hk, true)}（第 ${p.days} 天 · 實際生父: ${p.by}）`;
    if (hk === _pregCogSelectedHero) o.selected = true;
    hSel.appendChild(o);
  });
  hSel.onchange = (e) => {
    _pregCogSelectedHero = e.target.value;
    renderEditor();
  };

  const heroObj = saveData.heroines[_pregCogSelectedHero];
  const preg = heroObj.self.pregnancy;
  const curDay = Number(saveData.day) || 1;
  const cDay = preg.conceived_day !== undefined ? Number(preg.conceived_day) : (curDay - (Number(preg.days) || 1));
  const winMin = cDay - 3;
  const winMax = cDay + 3;

  const infoPill = document.createElement('span');
  infoPill.className = 'mini-tag info';
  infoPill.textContent = `受孕日 D${cDay} ｜ 觀察窗口 D${winMin}～D${winMax} ｜ 實際生父：${preg.by}`;

  selBar.append(hSel, infoPill);
  card.appendChild(selBar);

  const dLog = Array.isArray(heroObj.self?.danger_log) ? heroObj.self.danger_log : [];
  const winEntries = [];
  dLog.forEach((rec, idx) => {
    const d = Number(rec?.day);
    if (Number.isFinite(d) && d >= winMin && d <= winMax) {
      winEntries.push({ rec, idx });
    }
  });

  // 推算第 7 天候選清單（aware === true 且 way === 'inside' 或 'outside'）
  const expectedCands = [];
  winEntries.forEach(({ rec }) => {
    if (rec?.aware && (rec.way === 'inside' || rec.way === 'outside') && rec.actor && !expectedCands.includes(rec.actor)) {
      expectedCands.push(rec.actor);
    }
  });

  const actorDisplay = (aid) => {
    if (aid === 'pc') return `👤 ${saveData?.pc?.name || '主角'} (pc)`;
    const m = saveData?.men?.[aid];
    return m ? `🧑 ${m.name || aid} (${aid})` : String(aid || 'unknown');
  };

  const candBox = document.createElement('div');
  candBox.style.cssText = 'padding:8px 12px; background:#11111b; border:1px solid #313244; border-radius:6px; margin-bottom:10px; font-size:0.85em;';
  const candLbl = document.createElement('strong');
  candLbl.style.color = '#f9e2af';
  candLbl.textContent = '🔮 第 7 天預期生父候選：';
  const candVal = document.createElement('span');
  candVal.textContent = expectedCands.length > 0
    ? expectedCands.map(actorDisplay).join('、')
    : '（無符合候選 ➔ 結算為 unknown）';
  candBox.append(candLbl, document.createTextNode(' '), candVal);
  card.appendChild(candBox);

  // 快捷指定目標對象列
  const actorChoices = ['pc', ...(typeof getActiveManKeys === 'function' ? getActiveManKeys() : Object.keys(saveData?.men || {}))];
  if (!actorChoices.includes(_pregCogTargetActor)) _pregCogTargetActor = 'pc';

  const quickRow = document.createElement('div');
  quickRow.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:10px;';

  const aSel = document.createElement('select');
  aSel.style.width = 'auto';
  actorChoices.forEach(aid => {
    const o = document.createElement('option');
    o.value = aid;
    o.textContent = `目標對象：${actorDisplay(aid)}`;
    if (aid === _pregCogTargetActor) o.selected = true;
    aSel.appendChild(o);
  });
  aSel.onchange = (e) => { _pregCogTargetActor = e.target.value; };

  const exclOthersBtn = document.createElement('button');
  exclOthersBtn.type = 'button';
  exclOthersBtn.className = 'small-btn info-btn';
  exclOthersBtn.textContent = '🛡️ 窗口內他方全改戴套';
  exclOthersBtn.title = '將窗口內非目標對象之有意識 inside / outside 改記為 way: "condom"（保留原紀錄）';
  exclOthersBtn.onclick = () => {
    let changed = 0;
    winEntries.forEach(({ rec }) => {
      if (rec.actor !== _pregCogTargetActor && rec.aware && (rec.way === 'inside' || rec.way === 'outside')) {
        rec.way = 'condom';
        changed++;
      }
    });
    if (changed === 0) {
      alert('窗口內沒有需要排除的他方有意識內射／外射紀錄。');
      return;
    }
    notifyDataChanged();
  };

  const allCondomBtn = document.createElement('button');
  allCondomBtn.type = 'button';
  allCondomBtn.className = 'small-btn secondary';
  allCondomBtn.textContent = '🛡️ 窗口內全員改戴套 (unknown)';
  allCondomBtn.onclick = () => {
    let changed = 0;
    winEntries.forEach(({ rec }) => {
      if (rec.aware && (rec.way === 'inside' || rec.way === 'outside')) {
        rec.way = 'condom';
        changed++;
      }
    });
    if (changed === 0) {
      alert('窗口內已無會進入候選的紀錄。');
      return;
    }
    notifyDataChanged();
  };

  const injectOneBtn = document.createElement('button');
  injectOneBtn.type = 'button';
  injectOneBtn.className = 'small-btn purple-btn';
  injectOneBtn.textContent = `🧪 植入 D${cDay} 單筆目標假記憶`;
  injectOneBtn.title = '僅於 danger_log 植入 1 筆指定對象之受孕日有意識紀錄（不動 sexlog）';
  injectOneBtn.onclick = () => {
    const alreadyHas = winEntries.some(({ rec }) => rec.actor === _pregCogTargetActor && rec.aware && (rec.way === 'inside' || rec.way === 'outside'));
    if (alreadyHas) {
      alert('窗口內已存在目標對象的有效候選紀錄，無須重複植入。');
      return;
    }
    if (!confirm(`確定為 ${getHeroineName(_pregCogSelectedHero, true)} 在 danger_log 植入 1 筆「D${cDay} · ${_pregCogTargetActor} · inside · aware: true」的實驗紀錄嗎？（不動 sexlog，可由本次異動確認還原）`)) return;
    if (!Array.isArray(heroObj.self.danger_log)) heroObj.self.danger_log = [];
    heroObj.self.danger_log.push({
      actor: _pregCogTargetActor,
      aware: true,
      believed: 'danger',
      day: cDay,
      way: 'inside'
    });
    notifyDataChanged();
  };

  quickRow.append(aSel, exclOthersBtn, allCondomBtn, injectOneBtn);
  card.appendChild(quickRow);

  if (winEntries.length === 0) {
    const empLog = document.createElement('div');
    empLog.style.cssText = 'font-size:0.83em; color:var(--text-muted); padding:6px 4px;';
    empLog.textContent = `窗口 D${winMin}～D${winMax} 內目前沒有 danger_log 紀錄。`;
    card.appendChild(empLog);
  } else {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    ['日期', '對象', '有意識', '方式 (way)', '進候選？', '快速切換'].forEach(t => {
      const th = document.createElement('th');
      th.textContent = t;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    winEntries.forEach(({ rec }) => {
      const qualifies = Boolean(rec.aware && (rec.way === 'inside' || rec.way === 'outside'));
      const tr = document.createElement('tr');

      const tdD = document.createElement('td');
      tdD.textContent = `D${rec.day}${Number(rec.day) === cDay ? ' ★' : ''}`;

      const tdA = document.createElement('td');
      tdA.textContent = actorDisplay(rec.actor);

      const tdAw = document.createElement('td');
      tdAw.textContent = rec.aware ? '✓ 有意識' : '💤 無意識';

      const tdW = document.createElement('td');
      const wCode = document.createElement('code');
      wCode.textContent = String(rec.way || '');
      tdW.appendChild(wCode);

      const tdQ = document.createElement('td');
      const qTag = document.createElement('span');
      qTag.className = `mini-tag ${qualifies ? 'warn' : ''}`;
      qTag.textContent = qualifies ? '✓ 納入候選' : '— 排除';
      tdQ.appendChild(qTag);

      const tdBtn = document.createElement('td');
      const togBtn = document.createElement('button');
      togBtn.type = 'button';
      togBtn.className = 'small-btn secondary';
      togBtn.textContent = rec.way === 'condom' ? '改為 inside' : '改為 condom';
      togBtn.onclick = () => {
        rec.way = rec.way === 'condom' ? 'inside' : 'condom';
        notifyDataChanged();
      };
      tdBtn.appendChild(togBtn);

      tr.append(tdD, tdA, tdAw, tdW, tdQ, tdBtn);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    card.appendChild(tbl);
  }

  return card;
}

// 相容舊函式名
function _buildLabPregCognitionCard() {
  return buildPregCognitionCard();
}

// Tab 3-2「🤰 懷孕與危險日管理」總入口
function renderPregnancyTab(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('tab3.need_save')}</div>`;
    return;
  }

  // 若由外部跳轉指定聚焦懷孕區塊，重置為對應檢視並清除一次性標記
  if (typeof window !== 'undefined' && window._pendingPregnancySection) {
    const targetSec = window._pendingPregnancySection;
    window._pendingPregnancySection = null;
    if (targetSec === 'pregnancy' || targetSec === 'cycle' || targetSec === 'cognition') {
      _pregActiveView = targetSec;
    }
  }

  const wrap = document.createElement('div');
  wrap.className = 'preg-hub-wrap';
  wrap.style.cssText = 'display:flex; flex-direction:column; gap:14px;';

  // 頂部分段聚焦切換列
  const topBar = document.createElement('div');
  topBar.className = 'card';
  topBar.style.cssText = 'margin-bottom:0; padding:10px 14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;';

  const titleSpan = document.createElement('strong');
  titleSpan.style.color = '#f5c2e7';
  titleSpan.textContent = _pregL('sub.pregnancy_mgr', '🤰 懷孕與危險日管理');

  const seg = document.createElement('div');
  seg.className = 'ov-seg-group';
  const viewDefs = [
    { id: 'all',       label: _pregL('tab_preg.view_all', '📋 全部展開') },
    { id: 'cycle',     label: _pregL('tab_preg.view_cycle', '🩸 危險日管理') },
    { id: 'pregnancy', label: _pregL('tab_preg.view_setup', '🤰 懷孕設定') },
    { id: 'cognition', label: _pregL('tab_preg.view_cognition', '🧪 生父認知微調') }
  ];
  viewDefs.forEach(vd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${_pregActiveView === vd.id ? 'active' : ''}`;
    b.textContent = vd.label;
    b.onclick = () => {
      _pregActiveView = vd.id;
      renderEditor();
    };
    seg.appendChild(b);
  });

  topBar.append(titleSpan, seg);
  wrap.appendChild(topBar);

  // 區塊 1：🩸 危險日推算與相位管理
  if (_pregActiveView === 'all' || _pregActiveView === 'cycle') {
    if (typeof buildCycleCalibratorCard === 'function') {
      wrap.appendChild(buildCycleCalibratorCard(false, { embedded: true }));
    }
  }

  // 區塊 2：🤰 懷孕設定與狀態調整（共用情境設定面板）
  if (_pregActiveView === 'all' || _pregActiveView === 'pregnancy') {
    const pregHost = document.createElement('div');
    pregHost.className = 'preg-scenario-host';
    if (typeof renderEmbeddedScenarioPanel === 'function') {
      renderEmbeddedScenarioPanel(pregHost, 'pregnancy');
    }
    wrap.appendChild(pregHost);
  }

  // 區塊 3：🧪 未滿 7 天懷孕生父認知微調
  if (_pregActiveView === 'all' || _pregActiveView === 'cognition') {
    wrap.appendChild(buildPregCognitionCard());
  }

  area.appendChild(wrap);
}
