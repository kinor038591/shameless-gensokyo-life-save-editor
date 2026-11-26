// === 共用介面輔助函式 ===

const DRUNK_STAGE_VALS = [0, 1, 2, 3];

function createDrunkSelect(targetObj, propName, initPath) {
  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const curVal = Number(targetObj[propName] ?? 0);
  const sel = document.createElement('select');
  const exists = DRUNK_STAGE_VALS.includes(curVal);

  if (!exists) {
    const extraOpt = document.createElement('option');
    extraOpt.value = curVal;
    extraOpt.textContent = L("drunk.other", { val: curVal });
    extraOpt.selected = true;
    sel.appendChild(extraOpt);
  }

  DRUNK_STAGE_VALS.forEach(val => {
    const o = document.createElement('option');
    o.value = val;
    o.textContent = L(`drunk.${val}`);
    if (val === curVal) o.selected = true;
    sel.appendChild(o);
  });

  sel.onchange = (e) => {
    targetObj[propName] = Number(e.target.value);
    notifyDataChanged();
  };

  wrap.appendChild(sel);

  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  if (initPath && initVal !== undefined && Number(curVal) !== Number(initVal)) {
    const revBtn = document.createElement('button');
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_to", { val: initVal });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      targetObj[propName] = structuredClone(initVal);
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  return wrap;
}

function getActorDisplayName(id) {
  if (!id) return L("common.none_unknown");
  if (id === "pc") return `${saveData?.pc?.name || L("common.pc_default")} (pc)`;
  if (HEROINE_NAMES[id]) return `${getHeroineName(id, true)} (${id})`;
  if (saveData?.men?.[id]) return `${saveData.men[id].name || id} (${id})`;
  if (SPECIAL_EVENT_LABELS[id]) return SPECIAL_EVENT_LABELS[id];
  return id;
}

function getShortActorLabel(id) {
  if (!id || id === "unknown") return L("common.unclear");
  if (id === "pc") return saveData?.pc?.name || L("common.pc_default");
  if (HEROINE_NAMES[id]) return getHeroineName(id, true);
  if (saveData?.men?.[id]) return saveData.men[id].name || id;
  return id;
}

function getHeroineShortActorName(actorId) {
  return getShortActorLabel(actorId);
}

function getHeroineStatusBadgeHtml(h) {
  if (!h || !h.self) return "";
  const pregDays = Number(h.self.pregnancy?.days) || 0;
  if (pregDays > 0 || h.self.pregnancy?.by) {
    const fatherShort = getHeroineShortActorName(h.self.pregnancy?.by);
    return `<span class="mini-tag warn">${L("badge.preg", { days: pregDays, father: fatherShort })}</span>`;
  }
  const rem = calcHeroineDangerRemDays(h);
  if (rem === 0) return `<span class="mini-tag warn">${L("badge.danger_today")}</span>`;
  if (rem !== null) return `<span class="mini-tag info">${L("badge.danger_rem", { days: rem })}</span>`;
  return `<span class="mini-tag" style="cursor:pointer; border-color:#f9e2af88;" title="${L("badge.uncalibrated_tip")}" onclick="openCycleAnchorModal()">${L("badge.uncalibrated", { phase: h.self.cycle_phase ?? 0 })}<span style="color:#f9e2af;">${L("badge.uncalibrated_tag")}</span></span>`;
}