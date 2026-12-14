// === 共用遊戲邏輯層：雙存檔差異比對引擎（純玩家動態摘要 ＋ 篩選降噪 ＋ 安全回寫） ===

function getDiffAllHeroKeys(objA, objB) {
  const keys = Object.keys(HEROINE_NAMES || {});
  const set = new Set();
  const out = [];
  const pushIf = (k) => {
    if (!set.has(k) && (objA?.heroines?.[k] || objB?.heroines?.[k])) {
      set.add(k);
      out.push(k);
    }
  };
  keys.forEach(pushIf);
  Object.keys(objA?.heroines || {}).forEach(pushIf);
  Object.keys(objB?.heroines || {}).forEach(pushIf);
  return out;
}

function getDiffAllManKeys(objA, objB) {
  const set = new Set([
    ...Object.keys(objA?.men || {}),
    ...Object.keys(objB?.men || {})
  ]);
  return Array.from(set).sort((a, b) => {
    if (typeof compareManKeys === 'function') return compareManKeys(a, b);
    return String(a).localeCompare(String(b), undefined, { numeric: true });
  });
}

function getDiffActorName(id, objA, objB) {
  if (!id) return L('common.none');
  if (id === 'unknown') return L('modal.ev.opt_unknown');
  if (id === 'pc') return objB?.pc?.name || objA?.pc?.name || L('common.pc_default');
  if (HEROINE_NAMES?.[id] || objB?.heroines?.[id] || objA?.heroines?.[id]) return getHeroineName(id, true);
  const m = objB?.men?.[id] || objA?.men?.[id];
  if (m) return m.name || id;
  return id;
}

function getDiffSlotLabel(slot) {
  if (!slot) return '';
  const t = L(`slot.${slot}`);
  return (t && t !== `slot.${slot}`) ? t : slot;
}

function getDiffRoomLabel(roomId) {
  if (!roomId) return L('common.none');
  const t = L(`map.room.${roomId}`);
  return (t && t !== `map.room.${roomId}`) ? t : roomId;
}

function getDiffTalentLabel(tId) {
  if (!tId) return '';
  const acq = L(`hero.talent.acq.${tId}`);
  if (acq && acq !== `hero.talent.acq.${tId}`) return acq;
  const inn = L(`hero.talent.innate.${tId}`);
  if (inn && inn !== `hero.talent.innate.${tId}`) return inn;
  const mt = L(`man.talent.${tId}`);
  if (mt && mt !== `man.talent.${tId}`) return mt;
  return tId;
}

function getDiffItemLabel(itemId) {
  const t = L(`item.${itemId}`);
  return (t && t !== `item.${itemId}`) ? t : itemId;
}

function getDiffUpgradeLabel(upId) {
  const t = L(`upgrade.${upId}`);
  return (t && t !== `upgrade.${upId}`) ? t : upId;
}

function getDiffEventLabel(kind) {
  return SPECIAL_EVENT_LABELS?.[kind] || kind || L('common.unknown');
}

function getDiffSourceLabel(src) {
  return SOURCE_LABELS?.[src] || src || L('common.unknown');
}

// 精確依 tokens 回寫或刪除目標物件欄位
function applySaveDiffWriteBack(rootObj, tokens, targetVal, deleteIfMissing = true) {
  if (!rootObj || !Array.isArray(tokens) || tokens.length === 0) return false;
  let cur = rootObj;
  for (let i = 0; i < tokens.length - 1; i++) {
    const t = tokens[i];
    if (cur[t] === undefined || cur[t] === null || typeof cur[t] !== 'object') {
      if (targetVal === undefined && deleteIfMissing) return false;
      cur[t] = typeof tokens[i + 1] === 'number' ? [] : {};
    }
    cur = cur[t];
  }
  const last = tokens[tokens.length - 1];
  if (targetVal === undefined && deleteIfMissing) {
    if (Array.isArray(cur) && typeof last === 'number') {
      if (last >= 0 && last < cur.length) cur.splice(last, 1);
    } else if (cur && typeof cur === 'object') {
      delete cur[last];
    }
    return true;
  }
  cur[last] = structuredClone(targetVal);
  return true;
}

// 玩家動態摘要轉譯器（四大分群卡片，每筆附帶 chars / delta / isMajor / isDailyResource）
function buildPlayerDiffSummary(objA, objB) {
  const groups = {
    general: [],     // 時間、主角能力、道具與裝修
    relations: [],   // 男女關係、好感/開發、同性親密與男角敵對
    body: [],        // 親密戰績、生理部位、懷孕、危險期、後天素質
    behind: []       // 把柄情報、流言、吻痕、傾訴、搬遷同居、欠款
  };

  const hKeys = getDiffAllHeroKeys(objA, objB);
  const mKeys = getDiffAllManKeys(objA, objB);
  const allActors = ['pc', ...mKeys];
  const uniqChars = (...ids) => Array.from(new Set(ids.filter(id => id && id !== 'unknown')));

  const fmtNumDelta = (a, b) => {
    const d = Number((b - a).toFixed(2));
    return `${a} ➔ ${b} (${d > 0 ? '+' : ''}${d})`;
  };

  // --- A. 時間、大局與主角 ---
  const dayA = Number(objA?.day ?? 1), dayB = Number(objB?.day ?? 1);
  const slotA = String(objA?.slot || ''), slotB = String(objB?.slot || '');
  const tickA = Number(objA?.tick ?? 0), tickB = Number(objB?.tick ?? 0);
  if (dayA !== dayB || slotA !== slotB || tickA !== tickB) {
    groups.general.push({
      badge: '🕒', tone: 'info',
      title: L('diff.sum.time_shift'),
      detail: `Day ${dayA} ${getDiffSlotLabel(slotA)} (tick ${tickA}) ➔ Day ${dayB} ${getDiffSlotLabel(slotB)} (tick ${tickB})`,
      chars: [], delta: null, isMajor: false, isDailyResource: false
    });
  }

  if (objA?.pc && objB?.pc) {
    const pcStats = [
      ['money', L('stat.money'), true],
      ['charm', L('stat.charm'), false],
      ['skill', L('stat.skill'), false],
      ['stealth', L('stat.stealth'), false],
      ['stamina_max', L('stat.stamina_max'), false],
      ['condoms', L('stat.condoms'), true]
    ];
    pcStats.forEach(([prop, lbl, isDaily]) => {
      const va = Number(objA.pc[prop] ?? 0);
      const vb = Number(objB.pc[prop] ?? 0);
      if (va !== vb) {
        const absD = Math.abs(vb - va);
        groups.general.push({
          badge: '👤', tone: vb > va ? 'good' : 'warn',
          title: `${getDiffActorName('pc', objA, objB)} · ${lbl}`,
          detail: fmtNumDelta(va, vb),
          jumpKey: 'pc',
          chars: ['pc'], delta: absD, isMajor: !isDaily && absD >= 5, isDailyResource: isDaily,
          revertSpec: { kind: 'path', tokens: ['pc', prop], valA: objA.pc[prop], valB: objB.pc[prop] }
        });
      }
    });

    const trustA = Number(objA.pc.reputation?.trust ?? 0);
    const trustB = Number(objB.pc.reputation?.trust ?? 0);
    if (trustA !== trustB) {
      const absD = Math.abs(trustB - trustA);
      groups.general.push({
        badge: '👤', tone: trustB > trustA ? 'good' : 'warn',
        title: `${getDiffActorName('pc', objA, objB)} · ${L('stat.trust')}`,
        detail: fmtNumDelta(trustA, trustB),
        jumpKey: 'pc',
        chars: ['pc'], delta: absD, isMajor: absD >= 5, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['pc', 'reputation', 'trust'], valA: objA.pc.reputation?.trust, valB: objB.pc.reputation?.trust }
      });
    }

    const itemKeys = new Set([...Object.keys(objA.pc.items || {}), ...Object.keys(objB.pc.items || {})]);
    itemKeys.forEach(ik => {
      const va = Number(objA.pc.items?.[ik] ?? 0);
      const vb = Number(objB.pc.items?.[ik] ?? 0);
      if (va !== vb) {
        groups.general.push({
          badge: '🎒', tone: vb > va ? 'good' : 'neutral',
          title: `${L('diff.sum.item')} · ${getDiffItemLabel(ik)}`,
          detail: fmtNumDelta(va, vb),
          chars: ['pc'], delta: Math.abs(vb - va), isMajor: false, isDailyResource: true,
          revertSpec: { kind: 'path', tokens: ['pc', 'items', ik], valA: objA.pc.items?.[ik], valB: objB.pc.items?.[ik] }
        });
      }
    });
  }

  const upA = new Set(objA?.estate?.upgrades || []);
  const upB = new Set(objB?.estate?.upgrades || []);
  upB.forEach(u => {
    if (!upA.has(u)) {
      groups.general.push({
        badge: '🏠', tone: 'good', title: L('diff.sum.upgrade_add'), detail: `+ ${getDiffUpgradeLabel(u)}`,
        chars: ['pc'], delta: null, isMajor: true, isDailyResource: false
      });
    }
  });
  upA.forEach(u => {
    if (!upB.has(u)) {
      groups.general.push({
        badge: '🏠', tone: 'warn', title: L('diff.sum.upgrade_rem'), detail: `- ${getDiffUpgradeLabel(u)}`,
        chars: ['pc'], delta: null, isMajor: true, isDailyResource: false
      });
    }
  });

  // --- B. 關係與競爭異動 ---
  const sideFlagList = ['is_public', 'foul', 'cheat_open', 'disdain', 'self_confessed', 'last_dumped'];

  hKeys.forEach(hKey => {
    const hA = objA?.heroines?.[hKey];
    const hB = objB?.heroines?.[hKey];
    if (!hA || !hB) return;
    const hName = getHeroineName(hKey, true);

    allActors.forEach(aKey => {
      const sA = hA.sides?.[aKey];
      const sB = hB.sides?.[aKey];
      if (!sA && !sB) return;
      const aName = getDiffActorName(aKey, objA, objB);
      const pairTitle = `${hName} × ${aName}`;
      const pairChars = uniqChars(hKey, aKey);

      const relA = sA?.relation || 'stranger';
      const relB = sB?.relation || 'stranger';
      if (relA !== relB) {
        const negTarget = ['quarrel', 'wavering', 'ex', 'hate'].includes(relB);
        groups.relations.push({
          badge: negTarget ? '⚡' : '💞',
          tone: negTarget ? 'warn' : 'good',
          title: `${pairTitle} · ${L('rel.relation')}`,
          detail: `${REL_LABELS[relA] || relA} ➔ ${REL_LABELS[relB] || relB}`,
          jumpKey: `hero:${hKey}`,
          chars: pairChars, delta: null, isMajor: true, isDailyResource: false,
          revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'sides', aKey, 'relation'], valA: sA?.relation, valB: sB?.relation }
        });
      }

      [
        ['affection', L('macro.lbl.aff'), '💞', false, false],
        ['mood', L('macro.lbl.mood'), '🙂', false, true],
        ['dev', L('rel.dev'), '💗', false, false],
        ['surpass_count', L('side.field.surpass_count'), '⚡', true, false]
      ].forEach(([prop, lbl, icon, isMaj, isDaily]) => {
        const va = Number(sA?.[prop] ?? (prop === 'mood' ? 50 : 0));
        const vb = Number(sB?.[prop] ?? (prop === 'mood' ? 50 : 0));
        if (va !== vb) {
          groups.relations.push({
            badge: icon,
            tone: prop === 'surpass_count' ? 'warn' : (vb > va ? 'good' : 'warn'),
            title: `${pairTitle} · ${lbl}`,
            detail: fmtNumDelta(va, vb),
            jumpKey: `hero:${hKey}`,
            chars: pairChars, delta: Math.abs(vb - va), isMajor: isMaj, isDailyResource: isDaily,
            revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'sides', aKey, prop], valA: sA?.[prop], valB: sB?.[prop] }
          });
        }
      });

      if (aKey !== 'pc' && objA?.men?.[aKey] && objB?.men?.[aKey]) {
        const ma = Number(objA.men[aKey].affection?.[hKey] ?? 0);
        const mb = Number(objB.men[aKey].affection?.[hKey] ?? 0);
        if (ma !== mb) {
          groups.relations.push({
            badge: '🧑',
            tone: mb > ma ? 'info' : 'warn',
            title: `${aName} ➔ ${hName} · ${L('macro.lbl.aff')}`,
            detail: fmtNumDelta(ma, mb),
            jumpKey: `man:${aKey}`,
            chars: pairChars, delta: Math.abs(mb - ma), isMajor: false, isDailyResource: false,
            revertSpec: { kind: 'path', tokens: ['men', aKey, 'affection', hKey], valA: objA.men[aKey].affection?.[hKey], valB: objB.men[aKey].affection?.[hKey] }
          });
        }
      }

      sideFlagList.forEach(fp => {
        const fa = Boolean(sA?.[fp]);
        const fb = Boolean(sB?.[fp]);
        if (fa !== fb) {
          groups.relations.push({
            badge: '🏷️',
            tone: fb ? 'warn' : 'good',
            title: `${pairTitle} · ${L(`side.flag.${fp}`)}`,
            detail: `${fa ? L('common.yes') : L('common.no')} ➔ ${fb ? L('common.yes') : L('common.no')}`,
            jumpKey: `hero:${hKey}`,
            chars: pairChars, delta: null, isMajor: true, isDailyResource: false,
            revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'sides', aKey, fp], valA: sA?.[fp], valB: sB?.[fp] }
          });
        }
      });

      if ((sA?.waver_to || '') !== (sB?.waver_to || '')) {
        groups.relations.push({
          badge: '💔', tone: 'warn',
          title: `${pairTitle} · ${L('side.field.waver_to')}`,
          detail: `${getDiffActorName(sA?.waver_to, objA, objB)} ➔ ${getDiffActorName(sB?.waver_to, objA, objB)}`,
          jumpKey: `hero:${hKey}`,
          chars: uniqChars(hKey, aKey, sA?.waver_to, sB?.waver_to), delta: null, isMajor: true, isDailyResource: false,
          revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'sides', aKey, 'waver_to'], valA: sA?.waver_to, valB: sB?.waver_to }
        });
      }
      if ((sA?.ex_reason || '') !== (sB?.ex_reason || '')) {
        const fmtEx = (r) => (typeof formatExReason === 'function' ? formatExReason(r) : r) || L('common.none');
        groups.relations.push({
          badge: '💔', tone: 'warn',
          title: `${pairTitle} · ${L('side.field.ex_reason')}`,
          detail: `${fmtEx(sA?.ex_reason)} ➔ ${fmtEx(sB?.ex_reason)}`,
          jumpKey: `hero:${hKey}`,
          chars: pairChars, delta: null, isMajor: true, isDailyResource: false
        });
      }
      if (Number(sA?.tiff_day || 0) !== Number(sB?.tiff_day || 0)) {
        groups.behind.push({
          badge: '💢', tone: 'warn',
          title: `${pairTitle} · ${L('diff.sum.tiff')}`,
          detail: `Day ${sA?.tiff_day || 0} ➔ Day ${sB?.tiff_day || 0}`,
          jumpKey: `hero:${hKey}`,
          chars: pairChars, delta: null, isMajor: true, isDailyResource: false,
          revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'sides', aKey, 'tiff_day'], valA: sA?.tiff_day, valB: sB?.tiff_day }
        });
      }
    });
  });

  // 女角同性親密度變化（B7B-BUG-11：缺鍵讀取 DEFAULT_HEROINE_INTIMACY；B7B-BUG-03：revertSpec 保留原始值防誤寫）
  for (let i = 0; i < hKeys.length; i++) {
    for (let j = i + 1; j < hKeys.length; j++) {
      const a = hKeys[i], b = hKeys[j];
      const defInt = (typeof getDefaultHeroineIntimacy === 'function')
        ? getDefaultHeroineIntimacy(a, b)
        : (typeof DEFAULT_HEROINE_INTIMACY !== 'undefined' ? (DEFAULT_HEROINE_INTIMACY[a]?.[b] ?? 50) : 50);
      const rawA = objA?.intimacy?.[a]?.[b];
      const rawB = objB?.intimacy?.[a]?.[b];
      const va = Number(rawA ?? defInt);
      const vb = Number(rawB ?? defInt);
      if (va !== vb) {
        groups.relations.push({
          badge: '👭', tone: vb > va ? 'good' : 'warn',
          title: `${getHeroineName(a, true)} ↔ ${getHeroineName(b, true)} · ${L('ov.samesex.hero_card')}`,
          detail: fmtNumDelta(va, vb),
          chars: [a, b], delta: Math.abs(vb - va), isMajor: false, isDailyResource: false,
          revertSpec: { kind: 'intimacy', h1: a, h2: b, valA: rawA, valB: rawB }
        });
      }
    }
  }

  // 男角彼此敵對值變化
  for (let i = 0; i < mKeys.length; i++) {
    for (let j = 0; j < mKeys.length; j++) {
      if (i === j) continue;
      const a = mKeys[i], b = mKeys[j];
      if (!objA?.men?.[a] || !objB?.men?.[a]) continue;
      const va = Number(objA.men[a].hostility?.[b] ?? 0);
      const vb = Number(objB.men[a].hostility?.[b] ?? 0);
      if (va !== vb) {
        groups.relations.push({
          badge: '⚔️', tone: vb > va ? 'warn' : 'good',
          title: `${getDiffActorName(a, objA, objB)} ➔ ${getDiffActorName(b, objA, objB)} · ${L('diff.sum.hostility')}`,
          detail: fmtNumDelta(va, vb),
          jumpKey: `man:${a}`,
          chars: [a, b], delta: Math.abs(vb - va), isMajor: false, isDailyResource: false,
          revertSpec: { kind: 'path', tokens: ['men', a, 'hostility', b], valA: objA.men[a].hostility?.[b], valB: objB.men[a].hostility?.[b] }
        });
      }
    }
  }

  // --- C. 生理、親密與懷孕變化 ---
  hKeys.forEach(hKey => {
    const hA = objA?.heroines?.[hKey];
    const hB = objB?.heroines?.[hKey];
    if (!hA || !hB) return;
    const hName = getHeroineName(hKey, true);

    const nA = hA.self?.sexlog?.all?.n || {};
    const nB = hB.self?.sexlog?.all?.n || {};
    const sexDiff = (Number(nB.sex) || 0) - (Number(nA.sex) || 0);
    const crDiff = (Number(nB.creampie) || 0) - (Number(nA.creampie) || 0);
    const orgDiff = (Number(nB.orgasms) || 0) - (Number(nA.orgasms) || 0);
    if (sexDiff !== 0 || crDiff !== 0 || orgDiff !== 0) {
      const partnerNotes = [];
      const changedActors = [hKey];
      allActors.forEach(aKey => {
        const dSex = (Number(hB.sides?.[aKey]?.sex_count) || 0) - (Number(hA.sides?.[aKey]?.sex_count) || 0);
        const dCr = (Number(hB.sides?.[aKey]?.creampie_count) || 0) - (Number(hA.sides?.[aKey]?.creampie_count) || 0);
        if (dSex !== 0 || dCr !== 0) {
          changedActors.push(aKey);
          partnerNotes.push(`${getDiffActorName(aKey, objA, objB)} (${L('ov.chart.m_sex')}${dSex >= 0 ? '+' : ''}${dSex}${dCr !== 0 ? ` / ${L('ov.chart.m_creampie')}${dCr >= 0 ? '+' : ''}${dCr}` : ''})`);
        }
      });
      const baseStr = `${L('ov.chart.m_sex')} ${sexDiff >= 0 ? '+' : ''}${sexDiff} · ${L('ov.chart.m_creampie')} ${crDiff >= 0 ? '+' : ''}${crDiff} · ${L('ov.chart.m_orgasms')} ${orgDiff >= 0 ? '+' : ''}${orgDiff}`;
      groups.body.push({
        badge: '❤️', tone: 'warn', risk: true,
        title: `${hName} · ${L('diff.sum.intimacy_delta')}`,
        detail: partnerNotes.length > 0 ? `${baseStr}｜${partnerNotes.join('、')}` : baseStr,
        jumpKey: `hero:${hKey}`,
        chars: uniqChars(...changedActors), delta: null, isMajor: true, isDailyResource: false
      });
    }

    [
      ['lust', L('stat.lust'), '🔥'],
      ['loneliness', L('rel.loneliness'), '🥺']
    ].forEach(([prop, lbl, icon]) => {
      const va = Number(hA.self?.[prop] ?? 0);
      const vb = Number(hB.self?.[prop] ?? 0);
      if (va !== vb) {
        groups.body.push({
          badge: icon, tone: vb > va ? 'warn' : 'info',
          title: `${hName} · ${lbl}`,
          detail: fmtNumDelta(va, vb),
          jumpKey: `hero:${hKey}`,
          chars: [hKey], delta: Math.abs(vb - va), isMajor: false, isDailyResource: true,
          revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'self', prop], valA: hA.self?.[prop], valB: hB.self?.[prop] }
        });
      }
    });

    const pChanges = [];
    let maxPartDelta = 0;
    [['mouth', L('ov.chart.part_m')], ['breast', L('ov.chart.part_b')], ['pussy', L('ov.chart.part_p')]].forEach(([pk, pl]) => {
      const va = Number(hA.self?.parts?.[pk] ?? 0);
      const vb = Number(hB.self?.parts?.[pk] ?? 0);
      if (va !== vb) {
        pChanges.push(`${pl} ${va}➔${vb}`);
        maxPartDelta = Math.max(maxPartDelta, Math.abs(vb - va));
      }
    });
    if (pChanges.length > 0) {
      groups.body.push({
        badge: '💗', tone: 'info',
        title: `${hName} · ${L('tab1.hero.parts_lbl')}`,
        detail: pChanges.join(' · '),
        jumpKey: `hero:${hKey}`,
        chars: [hKey], delta: maxPartDelta, isMajor: false, isDailyResource: false
      });
    }

    // B7B-BUG-12：補齊 Save v52 全套懷孕旗標（conceived_day / raised_by / reveal / alone / forced / denied / puzzled / thought）
    const pA = hA.self?.pregnancy || {};
    const pB = hB.self?.pregnancy || {};
    const pNotes = [];
    const yn = (v) => (v ? L('common.yes') : L('common.no'));
    if (Number(pA.days || 0) !== Number(pB.days || 0)) pNotes.push(`${L('tab1.hero.preg_days')} ${pA.days || 0}➔${pB.days || 0}`);
    if (Number(pA.conceived_day || 0) !== Number(pB.conceived_day || 0)) pNotes.push(`${L('ov.chart.swim_ev_conceived')} D${pA.conceived_day || 0}➔D${pB.conceived_day || 0}`);
    if ((pA.by || '') !== (pB.by || '')) pNotes.push(`${L('tab1.hero.preg_by')} ${getDiffActorName(pA.by, objA, objB)}➔${getDiffActorName(pB.by, objA, objB)}`);
    if ((pA.believes || '') !== (pB.believes || '')) pNotes.push(`${L('tab1.hero.preg_believes')} ${getDiffActorName(pA.believes, objA, objB)}➔${getDiffActorName(pB.believes, objA, objB)}`);
    if ((pA.raised_by || '') !== (pB.raised_by || '')) pNotes.push(`${L('tab1.hero.preg_raised_by')} ${getDiffActorName(pA.raised_by, objA, objB)}➔${getDiffActorName(pB.raised_by, objA, objB)}`);
    if (Boolean(pA.known) !== Boolean(pB.known)) pNotes.push(`${L('hero.preg.known')} ${yn(pA.known)}➔${yn(pB.known)}`);
    if (Boolean(pA.told) !== Boolean(pB.told)) pNotes.push(`${L('hero.preg.told')} ${yn(pA.told)}➔${yn(pB.told)}`);
    if (Boolean(pA.reveal) !== Boolean(pB.reveal)) pNotes.push(`${L('hero.preg.reveal')} ${yn(pA.reveal)}➔${yn(pB.reveal)}`);
    if (Boolean(pA.alone) !== Boolean(pB.alone)) pNotes.push(`${L('hero.preg.alone')} ${yn(pA.alone)}➔${yn(pB.alone)}`);
    if (Boolean(pA.forced) !== Boolean(pB.forced)) pNotes.push(`${L('hero.preg.forced')} ${yn(pA.forced)}➔${yn(pB.forced)}`);
    if (Boolean(pA.denied) !== Boolean(pB.denied)) pNotes.push(`${L('hero.preg.denied')} ${yn(pA.denied)}➔${yn(pB.denied)}`);
    if (Boolean(pA.puzzled) !== Boolean(pB.puzzled)) pNotes.push(`${L('hero.preg.puzzled')} ${yn(pA.puzzled)}➔${yn(pB.puzzled)}`);
    if (Boolean(pA.thought) !== Boolean(pB.thought)) pNotes.push(`${L('hero.preg.thought')} ${yn(pA.thought)}➔${yn(pB.thought)}`);
    if (pNotes.length > 0) {
      groups.body.push({
        badge: '🤰', tone: 'warn', risk: true,
        title: `${hName} · ${L('tab1.hero.lbl_preg')}`,
        detail: pNotes.join(' · '),
        jumpKey: `hero:${hKey}`,
        chars: uniqChars(hKey, pA.by, pB.by, pA.believes, pB.believes, pA.raised_by, pB.raised_by), delta: null, isMajor: true, isDailyResource: false
      });
    }

    // B7B-BUG-04：danger_log 改採多重集合簽章差集，雙向抓出新增、刪除與同長度覆寫
    const dlA = Array.isArray(hA.self?.danger_log) ? hA.self.danger_log : [];
    const dlB = Array.isArray(hB.self?.danger_log) ? hB.self.danger_log : [];
    const dlSig = (e) => `${e?.day ?? ''}|${e?.actor ?? ''}|${e?.way ?? ''}|${e?.aware ? 1 : 0}|${e?.believed ?? ''}`;
    const dlCountA = new Map();
    dlA.forEach(e => {
      if (!e) return;
      const s = dlSig(e);
      dlCountA.set(s, (dlCountA.get(s) || 0) + 1);
    });
    const dlCountB = new Map();
    dlB.forEach(e => {
      if (!e) return;
      const s = dlSig(e);
      dlCountB.set(s, (dlCountB.get(s) || 0) + 1);
    });
    const remCountA = new Map(dlCountA);
    dlB.forEach(entry => {
      if (!entry) return;
      const s = dlSig(entry);
      const left = remCountA.get(s) || 0;
      if (left > 0) {
        remCountA.set(s, left - 1);
      } else {
        groups.body.push({
          badge: '💧', tone: entry.way === 'inside' ? 'warn' : 'info', risk: true,
          title: `${hName} · ${L('diff.sum.danger_add')}`,
          detail: `Day ${entry.day ?? '?'} · ${getDiffActorName(entry.actor, objA, objB)} (${entry.way || '-'})`,
          jumpKey: `hero:${hKey}`,
          chars: uniqChars(hKey, entry.actor), delta: null, isMajor: true, isDailyResource: false
        });
      }
    });
    const remCountB = new Map(dlCountB);
    const dangerRemLoc = L('diff.sum.danger_rem');
    const dangerRemTitle = (dangerRemLoc && dangerRemLoc !== 'diff.sum.danger_rem') ? dangerRemLoc : '移除危險期紀錄';
    dlA.forEach(entry => {
      if (!entry) return;
      const s = dlSig(entry);
      const left = remCountB.get(s) || 0;
      if (left > 0) {
        remCountB.set(s, left - 1);
      } else {
        groups.body.push({
          badge: '💧', tone: 'good', risk: true,
          title: `${hName} · ${dangerRemTitle}`,
          detail: `- Day ${entry.day ?? '?'} · ${getDiffActorName(entry.actor, objA, objB)} (${entry.way || '-'})`,
          jumpKey: `hero:${hKey}`,
          chars: uniqChars(hKey, entry.actor), delta: null, isMajor: true, isDailyResource: false
        });
      }
    });

    const tA = new Set((hA.talents || []).map(t => t?.id).filter(Boolean));
    const tB = new Set((hB.talents || []).map(t => t?.id).filter(Boolean));
    tB.forEach(tid => {
      if (!tA.has(tid)) {
        groups.body.push({
          badge: '✨', tone: 'good', risk: true,
          title: `${hName} · ${L('diff.sum.talent_add')}`,
          detail: `+ ${getDiffTalentLabel(tid)} (${tid})`,
          jumpKey: `hero:${hKey}`,
          chars: [hKey], delta: null, isMajor: true, isDailyResource: false
        });
      }
    });
    tA.forEach(tid => {
      if (!tB.has(tid)) {
        groups.body.push({
          badge: '✨', tone: 'warn', risk: true,
          title: `${hName} · ${L('diff.sum.talent_rem')}`,
          detail: `- ${getDiffTalentLabel(tid)} (${tid})`,
          jumpKey: `hero:${hKey}`,
          chars: [hKey], delta: null, isMajor: true, isDailyResource: false
        });
      }
    });

    // --- D. 幕後暗流 ---
    if ((hA.lodge_with || '') !== (hB.lodge_with || '')) {
      groups.behind.push({
        badge: '🏠', tone: 'warn',
        title: `${hName} · ${L('hero.field.lodge_with')}`,
        detail: `${getDiffActorName(hA.lodge_with, objA, objB)} ➔ ${getDiffActorName(hB.lodge_with, objA, objB)}`,
        jumpKey: `hero:${hKey}`,
        chars: uniqChars(hKey, hA.lodge_with, hB.lodge_with), delta: null, isMajor: true, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'lodge_with'], valA: hA.lodge_with, valB: hB.lodge_with }
      });
    }
    if ((objA?.own_rooms?.[hKey] || '') !== (objB?.own_rooms?.[hKey] || '')) {
      groups.behind.push({
        badge: '🚪', tone: 'info', risk: true,
        title: `${hName} · ${L('tab4.map.th_own_room')}`,
        detail: `${getDiffRoomLabel(objA?.own_rooms?.[hKey])} ➔ ${getDiffRoomLabel(objB?.own_rooms?.[hKey])}`,
        jumpKey: `hero:${hKey}`,
        chars: [hKey], delta: null, isMajor: true, isDailyResource: false
      });
    }
    if ((hA.self?.body_lean || '') !== (hB.self?.body_lean || '')) {
      groups.behind.push({
        badge: '💕', tone: 'warn',
        title: `${hName} · ${L('hero.field.body_lean')}`,
        detail: `${getDiffActorName(hA.self?.body_lean, objA, objB)} ➔ ${getDiffActorName(hB.self?.body_lean, objA, objB)}`,
        jumpKey: `hero:${hKey}`,
        chars: uniqChars(hKey, hA.self?.body_lean, hB.self?.body_lean), delta: null, isMajor: true, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'self', 'body_lean'], valA: hA.self?.body_lean, valB: hB.self?.body_lean }
      });
    }
    if ((hA.self?.mark?.by || '') !== (hB.self?.mark?.by || '')) {
      groups.behind.push({
        badge: '💋', tone: 'warn',
        title: `${hName} · ${L('hero.field.mark')}`,
        detail: `${getDiffActorName(hA.self?.mark?.by, objA, objB)} ➔ ${getDiffActorName(hB.self?.mark?.by, objA, objB)}`,
        jumpKey: `hero:${hKey}`,
        chars: uniqChars(hKey, hA.self?.mark?.by, hB.self?.mark?.by), delta: null, isMajor: true, isDailyResource: false
      });
    }
    if ((hA.self?.report_due?.man || '') !== (hB.self?.report_due?.man || '')) {
      groups.behind.push({
        badge: '💬', tone: 'info',
        title: `${hName} · ${L('hero.field.report_due')}`,
        detail: `${getDiffActorName(hA.self?.report_due?.man, objA, objB)} ➔ ${getDiffActorName(hB.self?.report_due?.man, objA, objB)}`,
        jumpKey: `hero:${hKey}`,
        chars: uniqChars(hKey, hA.self?.report_due?.man, hB.self?.report_due?.man), delta: null, isMajor: true, isDailyResource: false
      });
    }
    [
      ['spite_days', L('tab1.hero.lbl_spite')],
      ['heartbroken_days', L('tab1.hero.lbl_heartbroken')]
    ].forEach(([prop, lbl]) => {
      const va = Number(hA.self?.[prop] ?? 0);
      const vb = Number(hB.self?.[prop] ?? 0);
      if (va !== vb) {
        groups.behind.push({
          badge: '💢', tone: vb > va ? 'warn' : 'good',
          title: `${hName} · ${lbl}`,
          detail: fmtNumDelta(va, vb),
          jumpKey: `hero:${hKey}`,
          chars: [hKey], delta: Math.abs(vb - va), isMajor: vb > va, isDailyResource: false,
          revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'self', prop], valA: hA.self?.[prop], valB: hB.self?.[prop] }
        });
      }
    });
    const owedA = Number(hA.owed ?? 0), owedB = Number(hB.owed ?? 0);
    if (owedA !== owedB) {
      groups.behind.push({
        badge: '💰', tone: owedB > owedA ? 'warn' : 'good',
        title: `${hName} · ${L('tab1.hero.owed_lbl')}`,
        detail: fmtNumDelta(owedA, owedB),
        jumpKey: `hero:${hKey}`,
        chars: [hKey], delta: Math.abs(owedB - owedA), isMajor: false, isDailyResource: true,
        revertSpec: { kind: 'path', tokens: ['heroines', hKey, 'owed'], valA: hA.owed, valB: hB.owed }
      });
    }
    const unpA = Number(objA?.flags?.unpaid_today?.[hKey] ?? 0);
    const unpB = Number(objB?.flags?.unpaid_today?.[hKey] ?? 0);
    if (unpA !== unpB) {
      groups.behind.push({
        badge: '💰', tone: unpB > unpA ? 'warn' : 'good',
        title: `${hName} · ${L('tab1.hero.unpaid_lbl')}`,
        detail: fmtNumDelta(unpA, unpB),
        jumpKey: `hero:${hKey}`,
        chars: [hKey], delta: Math.abs(unpB - unpA), isMajor: false, isDailyResource: true,
        revertSpec: { kind: 'path', tokens: ['flags', 'unpaid_today', hKey], valA: objA?.flags?.unpaid_today?.[hKey], valB: objB?.flags?.unpaid_today?.[hKey] }
      });
    }
  });

  // 男角動態變化（B7B-BUG-04 補移除偵測；B7B-BUG-12 補 affection.pc 與 left_manor）
  const manRemLoc = L('diff.sum.man_removed');
  const manRemTitle = (manRemLoc && manRemLoc !== 'diff.sum.man_removed') ? manRemLoc : '房客移除';
  const leftManorLoc = L('man.field.left_manor');
  const leftManorTitle = (leftManorLoc && leftManorLoc !== 'man.field.left_manor') ? leftManorLoc : '曾搬至長屋';
  const pcDispName = getDiffActorName('pc', objA, objB);

  mKeys.forEach(mKey => {
    const mA = objA?.men?.[mKey];
    const mB = objB?.men?.[mKey];
    const mName = getDiffActorName(mKey, objA, objB);
    if (!mA && mB) {
      groups.behind.push({
        badge: '🧑', tone: 'good', title: L('diff.sum.man_joined'), detail: `${mName} (${mKey})`,
        jumpKey: `man:${mKey}`, chars: [mKey], delta: null, isMajor: true, isDailyResource: false
      });
      return;
    }
    if (mA && !mB) {
      groups.behind.push({
        badge: '🚪', tone: 'warn', title: manRemTitle, detail: `- ${mName} (${mKey})`,
        chars: [mKey], delta: null, isMajor: true, isDailyResource: false
      });
      return;
    }
    if (!mA || !mB) return;
    if (Boolean(mA.gone) !== Boolean(mB.gone)) {
      groups.behind.push({
        badge: '🚪', tone: 'warn', risk: true,
        title: `${mName} · ${L('man.field.gone')}`,
        detail: `${mA.gone ? L('common.yes') : L('common.no')} ➔ ${mB.gone ? L('common.yes') : L('common.no')}`,
        chars: [mKey], delta: null, isMajor: true, isDailyResource: false
      });
    }
    if (Boolean(mA.left_manor) !== Boolean(mB.left_manor)) {
      groups.behind.push({
        badge: '🛖', tone: 'info',
        title: `${mName} · ${leftManorTitle}`,
        detail: `${mA.left_manor ? L('common.yes') : L('common.no')} ➔ ${mB.left_manor ? L('common.yes') : L('common.no')}`,
        jumpKey: `man:${mKey}`,
        chars: [mKey], delta: null, isMajor: true, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'left_manor'], valA: mA.left_manor, valB: mB.left_manor }
      });
    }
    const pcAffA = Number(mA.affection?.pc ?? 0);
    const pcAffB = Number(mB.affection?.pc ?? 0);
    if (pcAffA !== pcAffB) {
      groups.relations.push({
        badge: '👤', tone: pcAffB > pcAffA ? 'good' : 'warn',
        title: `${mName} ➔ ${pcDispName} · ${L('macro.lbl.aff')}`,
        detail: fmtNumDelta(pcAffA, pcAffB),
        jumpKey: `man:${mKey}`,
        chars: uniqChars(mKey, 'pc'), delta: Math.abs(pcAffB - pcAffA), isMajor: Math.abs(pcAffB - pcAffA) >= 15, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'affection', 'pc'], valA: mA.affection?.pc, valB: mB.affection?.pc }
      });
    }
    if (Boolean(mA.gave_up) !== Boolean(mB.gave_up)) {
      groups.behind.push({
        badge: '🏳️', tone: 'info',
        title: `${mName} · ${L('tab1.samesex.flag_gave_up')}`,
        detail: `${mA.gave_up ? L('common.yes') : L('common.no')} ➔ ${mB.gave_up ? L('common.yes') : L('common.no')}`,
        jumpKey: `man:${mKey}`,
        chars: [mKey], delta: null, isMajor: true, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'gave_up'], valA: mA.gave_up, valB: mB.gave_up }
      });
    }
    if ((mA.target || '') !== (mB.target || '')) {
      groups.behind.push({
        badge: '🎯', tone: 'info',
        title: `${mName} · ${L('tab1.man.lbl_target')}`,
        detail: `${getDiffActorName(mA.target, objA, objB)} ➔ ${getDiffActorName(mB.target, objA, objB)}`,
        jumpKey: `man:${mKey}`,
        chars: uniqChars(mKey, mA.target, mB.target), delta: null, isMajor: false, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'target'], valA: mA.target, valB: mB.target }
      });
    }
    const mmA = Number(mA.mood ?? 50), mmB = Number(mB.mood ?? 50);
    if (Math.abs(mmB - mmA) >= 10) {
      groups.behind.push({
        badge: '🙂', tone: mmB > mmA ? 'good' : 'warn',
        title: `${mName} · ${L('tab1.samesex.th_mood')}`,
        detail: fmtNumDelta(mmA, mmB),
        jumpKey: `man:${mKey}`,
        chars: [mKey], delta: Math.abs(mmB - mmA), isMajor: false, isDailyResource: true,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'mood'], valA: mA.mood, valB: mB.mood }
      });
    }
  });

  // 把柄情報 (knowledge) 雙向比對（B7B-BUG-04：新增與移除皆報）
  const collectKnowledgeSigs = (root) => {
    const map = new Map();
    const scan = (holderId, arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach(k => {
        if (!k) return;
        const sig = `${holderId}|${k.day ?? ''}|${k.actor ?? ''}|${k.about ?? ''}|${k.kind ?? ''}|${k.source ?? ''}`;
        if (!map.has(sig)) map.set(sig, { holderId, k });
      });
    };
    scan('pc', root?.pc?.knowledge);
    Object.entries(root?.heroines || {}).forEach(([hk, ho]) => scan(hk, ho?.knowledge));
    Object.entries(root?.men || {}).forEach(([mk, mo]) => scan(mk, mo?.knowledge));
    return map;
  };
  const kMapA = collectKnowledgeSigs(objA);
  const kMapB = collectKnowledgeSigs(objB);
  kMapB.forEach(({ holderId, k }, sig) => {
    if (!kMapA.has(sig)) {
      groups.behind.push({
        badge: '🕵️', tone: 'warn',
        title: `${L('diff.sum.intel_add')} · [${getDiffActorName(holderId, objA, objB)}]`,
        detail: `Day ${k.day ?? '?'} · ${getDiffActorName(k.actor, objA, objB)} → ${getDiffActorName(k.about, objA, objB)} [${getDiffEventLabel(k.kind)}] (${getDiffSourceLabel(k.source)})`,
        chars: uniqChars(holderId, k.actor, k.about), delta: null, isMajor: true, isDailyResource: false
      });
    }
  });
  const intelRemLoc = L('diff.sum.intel_rem');
  const intelRemTitle = (intelRemLoc && intelRemLoc !== 'diff.sum.intel_rem') ? intelRemLoc : '移除掌握情報';
  kMapA.forEach(({ holderId, k }, sig) => {
    if (!kMapB.has(sig)) {
      groups.behind.push({
        badge: '🕵️', tone: 'good',
        title: `${intelRemTitle} · [${getDiffActorName(holderId, objA, objB)}]`,
        detail: `- Day ${k.day ?? '?'} · ${getDiffActorName(k.actor, objA, objB)} → ${getDiffActorName(k.about, objA, objB)} [${getDiffEventLabel(k.kind)}] (${getDiffSourceLabel(k.source)})`,
        chars: uniqChars(holderId, k.actor, k.about), delta: null, isMajor: true, isDailyResource: false
      });
    }
  });

  // 人里流言 (town_rumors) 雙向比對（B7B-BUG-04：新增與移除皆報）
  const rumorSig = (r) => `${r?.day ?? ''}|${r?.actor ?? ''}|${r?.about ?? ''}|${r?.kind ?? ''}|${r?.place ?? ''}`;
  const rArrA = Array.isArray(objA?.flags?.town_rumors) ? objA.flags.town_rumors : [];
  const rArrB = Array.isArray(objB?.flags?.town_rumors) ? objB.flags.town_rumors : [];
  const rSetA = new Set(rArrA.map(rumorSig));
  const rSetB = new Set(rArrB.map(rumorSig));
  rArrB.forEach(r => {
    if (r && !rSetA.has(rumorSig(r))) {
      groups.behind.push({
        badge: '🗣️', tone: 'info',
        title: L('diff.sum.rumor_add'),
        detail: `Day ${r.day ?? '?'} · ${getDiffActorName(r.actor, objA, objB)} & ${getDiffActorName(r.about, objA, objB)} [${getDiffEventLabel(r.kind)}]`,
        chars: uniqChars(r.actor, r.about), delta: null, isMajor: true, isDailyResource: false
      });
    }
  });
  const rumorRemLoc = L('diff.sum.rumor_rem');
  const rumorRemTitle = (rumorRemLoc && rumorRemLoc !== 'diff.sum.rumor_rem') ? rumorRemLoc : '移除人里流言';
  rArrA.forEach(r => {
    if (r && !rSetB.has(rumorSig(r))) {
      groups.behind.push({
        badge: '🗣️', tone: 'good',
        title: rumorRemTitle,
        detail: `- Day ${r.day ?? '?'} · ${getDiffActorName(r.actor, objA, objB)} & ${getDiffActorName(r.about, objA, objB)} [${getDiffEventLabel(r.kind)}]`,
        chars: uniqChars(r.actor, r.about), delta: null, isMajor: true, isDailyResource: false
      });
    }
  });

  return groups;
}

function formatPlayerDiffSummaryText(renderedSections, resA, resB, shownCount) {
  const dA = resA.data || {}, dB = resB.data || {};
  const tA = `Day ${dA.day ?? '?'} ${getDiffSlotLabel(dA.slot)} (tick ${dA.tick ?? 0})`;
  const tB = `Day ${dB.day ?? '?'} ${getDiffSlotLabel(dB.slot)} (tick ${dB.tick ?? 0})`;
  const lines = [
    `# ${L('diff.copy_header', { fileA: resA.fileName, fileB: resB.fileName })}`,
    L('diff.copy_time_fmt', { timeA: tA, timeB: tB, n: shownCount }),
    ''
  ];
  renderedSections.forEach(sec => {
    lines.push(`## ${sec.title}`);
    sec.items.forEach(it => {
      lines.push(`- ${it.title}：${it.detail}`);
    });
    lines.push('');
  });
  return lines.join('\n').trim();
}