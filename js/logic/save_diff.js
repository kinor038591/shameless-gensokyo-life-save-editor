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
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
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

// --- 玩家動態摘要四群組純邏輯子建構器（嚴格零 DOM／零行為變更） ---

function _collectPlayerDiffGeneral(objA, objB, ctx) {
  const { groups, fmtNumDelta } = ctx;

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

  const fmtEvShort = (evObj) => {
    const id = String(evObj?.id || '').trim();
    if (!id) return L('common.none');
    const def = (typeof getDailyEventDef === 'function') ? getDailyEventDef(id) : { icon: '📅', label: id };
    const dayPrefix = evObj?.day !== undefined ? `Day ${evObj.day} ` : '';
    return `${dayPrefix}${def.icon || ''} ${def.label || id}`.trim();
  };
  const teA = String(objA?.flags?.today_event?.id || '').trim();
  const teB = String(objB?.flags?.today_event?.id || '').trim();
  if (teA !== teB) {
    const teLoc = L('diff.sum.event_today_chg');
    const teTitle = (teLoc && teLoc !== 'diff.sum.event_today_chg') ? teLoc : '當日特殊日期事件';
    groups.general.push({
      badge: '🎉', tone: 'info',
      title: teTitle,
      detail: `${fmtEvShort(objA?.flags?.today_event)} ➔ ${fmtEvShort(objB?.flags?.today_event)}`,
      chars: [], delta: null, isMajor: true, isDailyResource: false
    });
  }
  const neA = objA?.flags?.next_event || null;
  const neB = objB?.flags?.next_event || null;
  if (String(neA?.id || '') !== String(neB?.id || '') || Number(neA?.day || 0) !== Number(neB?.day || 0)) {
    const neLoc = L('diff.sum.event_next_chg');
    const neTitle = (neLoc && neLoc !== 'diff.sum.event_next_chg') ? neLoc : '已排程特殊日期事件';
    groups.general.push({
      badge: '📅', tone: 'info',
      title: neTitle,
      detail: `${fmtEvShort(neA)} ➔ ${fmtEvShort(neB)}`,
      chars: [], delta: null, isMajor: true, isDailyResource: false
    });
  }
}

function _collectPlayerDiffRelations(objA, objB, ctx) {
  const { groups, hKeys, mKeys, allActors, uniqChars, fmtNumDelta } = ctx;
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
        ['affection', L('scenario.lbl.aff'), '💞', false, false],
        ['mood', L('scenario.lbl.mood'), '🙂', false, true],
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
            title: `${aName} ➔ ${hName} · ${L('scenario.lbl.aff')}`,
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

  // 女角同性親密度變化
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
}

function _collectPlayerDiffBody(objA, objB, ctx) {
  const { groups, hKeys, allActors, uniqChars, fmtNumDelta } = ctx;
  const yn = (v) => (v ? L('common.yes') : L('common.no'));
  const dangerRemLoc = L('diff.sum.danger_rem');
  const dangerRemTitle = (dangerRemLoc && dangerRemLoc !== 'diff.sum.danger_rem') ? dangerRemLoc : '移除危險期紀錄';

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
        title: `${hName} · ${L('char.hero.parts_lbl')}`,
        detail: pChanges.join(' · '),
        jumpKey: `hero:${hKey}`,
        chars: [hKey], delta: maxPartDelta, isMajor: false, isDailyResource: false
      });
    }

    const pA = hA.self?.pregnancy || {};
    const pB = hB.self?.pregnancy || {};
    const pNotes = [];
    if (Number(pA.days || 0) !== Number(pB.days || 0)) pNotes.push(`${L('char.hero.preg_days')} ${pA.days || 0}➔${pB.days || 0}`);
    if (Number(pA.conceived_day || 0) !== Number(pB.conceived_day || 0)) pNotes.push(`${L('ov.chart.swim_ev_conceived')} D${pA.conceived_day || 0}➔D${pB.conceived_day || 0}`);
    if ((pA.by || '') !== (pB.by || '')) pNotes.push(`${L('char.hero.preg_by')} ${getDiffActorName(pA.by, objA, objB)}➔${getDiffActorName(pB.by, objA, objB)}`);
    if ((pA.believes || '') !== (pB.believes || '')) pNotes.push(`${L('char.hero.preg_believes')} ${getDiffActorName(pA.believes, objA, objB)}➔${getDiffActorName(pB.believes, objA, objB)}`);
    if ((pA.raised_by || '') !== (pB.raised_by || '')) pNotes.push(`${L('char.hero.preg_raised_by')} ${getDiffActorName(pA.raised_by, objA, objB)}➔${getDiffActorName(pB.raised_by, objA, objB)}`);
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
        title: `${hName} · ${L('char.hero.lbl_preg')}`,
        detail: pNotes.join(' · '),
        jumpKey: `hero:${hKey}`,
        chars: uniqChars(hKey, pA.by, pB.by, pA.believes, pB.believes, pA.raised_by, pB.raised_by), delta: null, isMajor: true, isDailyResource: false
      });
    }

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
  });
}

function _collectPlayerDiffBehindHeroines(objA, objB, ctx) {
  const { groups, hKeys, uniqChars, fmtNumDelta } = ctx;
  hKeys.forEach(hKey => {
    const hA = objA?.heroines?.[hKey];
    const hB = objB?.heroines?.[hKey];
    if (!hA || !hB) return;
    const hName = getHeroineName(hKey, true);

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
        title: `${hName} · ${L('map_ui.th_own_room')}`,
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
      ['spite_days', L('char.hero.lbl_spite')],
      ['heartbroken_days', L('char.hero.lbl_heartbroken')]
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
        title: `${hName} · ${L('char.hero.owed_lbl')}`,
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
        title: `${hName} · ${L('char.hero.unpaid_lbl')}`,
        detail: fmtNumDelta(unpA, unpB),
        jumpKey: `hero:${hKey}`,
        chars: [hKey], delta: Math.abs(unpB - unpA), isMajor: false, isDailyResource: true,
        revertSpec: { kind: 'path', tokens: ['flags', 'unpaid_today', hKey], valA: objA?.flags?.unpaid_today?.[hKey], valB: objB?.flags?.unpaid_today?.[hKey] }
      });
    }
  });
}

function _collectPlayerDiffBehindWorld(objA, objB, ctx) {
  const { groups, mKeys, uniqChars, fmtNumDelta } = ctx;

  // 男角動態變化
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
        title: `${mName} ➔ ${pcDispName} · ${L('scenario.lbl.aff')}`,
        detail: fmtNumDelta(pcAffA, pcAffB),
        jumpKey: `man:${mKey}`,
        chars: uniqChars(mKey, 'pc'), delta: Math.abs(pcAffB - pcAffA), isMajor: Math.abs(pcAffB - pcAffA) >= 15, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'affection', 'pc'], valA: mA.affection?.pc, valB: mB.affection?.pc }
      });
    }
    if (Boolean(mA.gave_up) !== Boolean(mB.gave_up)) {
      groups.behind.push({
        badge: '🏳️', tone: 'info',
        title: `${mName} · ${L('ov.samesex.flag_gave_up')}`,
        detail: `${mA.gave_up ? L('common.yes') : L('common.no')} ➔ ${mB.gave_up ? L('common.yes') : L('common.no')}`,
        jumpKey: `man:${mKey}`,
        chars: [mKey], delta: null, isMajor: true, isDailyResource: false,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'gave_up'], valA: mA.gave_up, valB: mB.gave_up }
      });
    }
    if ((mA.target || '') !== (mB.target || '')) {
      groups.behind.push({
        badge: '🎯', tone: 'info',
        title: `${mName} · ${L('char.man.lbl_target')}`,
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
        title: `${mName} · ${L('ov.samesex.th_mood')}`,
        detail: fmtNumDelta(mmA, mmB),
        jumpKey: `man:${mKey}`,
        chars: [mKey], delta: Math.abs(mmB - mmA), isMajor: false, isDailyResource: true,
        revertSpec: { kind: 'path', tokens: ['men', mKey, 'mood'], valA: mA.mood, valB: mB.mood }
      });
    }
  });

  // 把柄情報 (knowledge) 雙向比對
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

  // 人里流言 (town_rumors) 雙向比對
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

  // 偷拍暫存 (pc.spy_shots)
  const spyA = Array.isArray(objA?.pc?.spy_shots) ? objA.pc.spy_shots : [];
  const spyB = Array.isArray(objB?.pc?.spy_shots) ? objB.pc.spy_shots : [];
  if (spyA.length !== spyB.length || JSON.stringify(spyA) !== JSON.stringify(spyB)) {
    const spyLoc = L('diff.sum.spy_shots_chg');
    const spyTitle = (spyLoc && spyLoc !== 'diff.sum.spy_shots_chg') ? spyLoc : '偷拍暫存紀錄 (spy_shots)';
    groups.behind.push({
      badge: '🕵️', tone: spyB.length > spyA.length ? 'warn' : 'info',
      title: spyTitle,
      detail: `${spyA.length} ➔ ${spyB.length}`,
      chars: ['pc'], delta: Math.abs(spyB.length - spyA.length), isMajor: false, isDailyResource: false
    });
  }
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

  const ctx = { groups, hKeys, mKeys, allActors, uniqChars, fmtNumDelta };
  _collectPlayerDiffGeneral(objA, objB, ctx);
  _collectPlayerDiffRelations(objA, objB, ctx);
  _collectPlayerDiffBody(objA, objB, ctx);
  _collectPlayerDiffBehindHeroines(objA, objB, ctx);
  _collectPlayerDiffBehindWorld(objA, objB, ctx);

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


// ==========================================
// 共用純邏輯層：本次異動遞迴 Diff、路徑翻譯、路由解析與安全還原（嚴格零 DOM ／ 零 window ／ 零間接 L）
// ==========================================

function _isDiffPlainObj(v) {
  return Boolean(v && typeof v === 'object' && !Array.isArray(v));
}

function _isDiffDeepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null || a === undefined || b === undefined) return false;
  if (typeof a !== typeof b) return false;
  if (typeof a === 'number' && Number.isNaN(a) && Number.isNaN(b)) return true;
  if (typeof a !== 'object') return false;
  const aArr = Array.isArray(a);
  const bArr = Array.isArray(b);
  if (aArr !== bArr) return false;
  if (aArr) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!_isDiffDeepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (let i = 0; i < ka.length; i++) {
    const k = ka[i];
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
    if (!_isDiffDeepEqual(a[k], b[k])) return false;
  }
  return true;
}

function _getValByTokens(root, tokens) {
  let cur = root;
  for (let i = 0; i < tokens.length; i++) {
    if (cur === null || cur === undefined || typeof cur !== 'object') return undefined;
    cur = cur[tokens[i]];
  }
  return cur;
}

function _pruneEmptyParents(root, initRoot, tokens) {
  if (!root || !Array.isArray(tokens) || tokens.length < 2) return;
  for (let depth = tokens.length - 1; depth >= 1; depth--) {
    const parentTokens = tokens.slice(0, depth);
    const parentObj = _getValByTokens(root, parentTokens);
    if (!_isDiffPlainObj(parentObj) || Object.keys(parentObj).length > 0) break;
    const hadInitParent = _getValByTokens(initRoot, parentTokens) !== undefined;
    if (hadInitParent) break;
    const grandTokens = tokens.slice(0, depth - 1);
    const grandObj = grandTokens.length === 0 ? root : _getValByTokens(root, grandTokens);
    if (_isDiffPlainObj(grandObj)) {
      delete grandObj[tokens[depth - 1]];
    }
  }
}

function _fbDiff(locVal, key, fallback) {
  return (locVal && locVal !== key) ? locVal : fallback;
}

function previewMissingContentMen(curRoot) {
  if (!curRoot || typeof curRoot !== 'object') return [];
  if (!_isDiffPlainObj(curRoot.content) || !_isDiffPlainObj(curRoot.men)) return [];
  const knownPatterns = (typeof CONTENT_MEN_PATTERN_LABELS !== 'undefined' && _isDiffPlainObj(CONTENT_MEN_PATTERN_LABELS?.ja))
    ? Object.keys(CONTENT_MEN_PATTERN_LABELS.ja)
    : ['chara', 'femboy', 'naive', 'pushy'];
  const knownSet = new Set(knownPatterns);
  const existing = _isDiffPlainObj(curRoot.content.men) ? curRoot.content.men : {};
  const missing = [];
  const seen = new Set();

  Object.values(curRoot.men).forEach(m => {
    const pat = m?.pattern;
    if (typeof pat === 'string' && pat && knownSet.has(pat) && !(pat in existing) && !seen.has(pat)) {
      seen.add(pat);
      missing.push(pat);
    }
  });
  return missing;
}

function _isDiffNamespaceContainer(tokens) {
  const n = tokens.length;
  const [t0, t1, t2] = tokens;
  if (n === 1) {
    return ['pc', 'heroines', 'men', 'flags', 'rules', 'estate', 'own_rooms', 'locks', 'kokoroe_levels', 'achievements', 'sightings'].includes(t0);
  }
  if (n === 2) {
    if (t0 === 'pc' && (t1 === 'items' || t1 === 'reputation')) return true;
    if (t0 === 'flags' && ['unpaid_today', 'incense', 'used_condoms', 'text_days', 'start_relations', 'recruits'].includes(t1)) return true;
    if (t0 === 'heroines' || t0 === 'men') return true;
  }
  if (n === 3) {
    if (t0 === 'heroines' && ['self', 'sides', 'traits', 'dates', 'talent_counts', 'talent_ask'].includes(t2)) return true;
    if (t0 === 'men' && ['affection', 'hostility', 'axes', 'reputation'].includes(t2)) return true;
    if (t0 === 'flags' && t1 === 'start_relations') return true;
  }
  if (n === 4) {
    if (t0 === 'heroines' && t2 === 'sides') return true;
    if (t0 === 'heroines' && t2 === 'self' && (tokens[3] === 'parts' || tokens[3] === 'pregnancy')) return true;
  }
  return false;
}

function _isDiffStringSetPath(tokens) {
  const [t0, t1, t2, t3, t4] = tokens;
  if (tokens.length === 2 && t0 === 'estate' && t1 === 'upgrades') return true;
  if (tokens.length === 1 && t0 === 'titles_open') return true;
  if (tokens.length === 2 && t0 === 'pc' && t1 === 'spy_cameras') return true;
  if (tokens.length === 4 && t0 === 'heroines' && t2 === 'self' && t3 === 'drugs') return true;
  if (tokens.length === 5 && t0 === 'heroines' && t2 === 'sides' && t4 === 'accepted') return true;
  if (tokens.length === 3 && t0 === 'flags' && t1 === 'banquet_guests' && t2 === 'ids') return true;
  return false;
}

function _isDiffTalentSetPath(tokens) {
  if (tokens.length === 3 && (tokens[0] === 'heroines' || tokens[0] === 'men') && tokens[2] === 'talents') return true;
  if (tokens.length === 2 && tokens[0] === 'pc' && tokens[1] === 'talents') return true;
  return false;
}

function _isDiffRecordArrayPath(tokens) {
  const [t0, t1, t2] = tokens;
  if (tokens.length === 1 && (t0 === 'orbs' || t0 === 'recruits' || t0 === 'log' || t0 === 'men_log')) return true;
  if (tokens.length === 2 && t0 === 'pc' && ['date_plans', 'knowledge', 'drug_log', 'photos', 'spy_shots', 'recent_log'].includes(t1)) return true;
  if (tokens.length === 3 && t0 === 'men' && ['date_plans', 'knowledge', 'recent_log'].includes(t2)) return true;
  if (tokens.length === 3 && t0 === 'heroines' && t2 === 'knowledge') return true;
  if (tokens.length === 2 && t0 === 'flags' && t1 === 'town_rumors') return true;
  if (tokens.length === 3 && t0 === 'flags' && t1 === 'recruits' && t2 === 'men') return true;
  return false;
}

// 女角 sides 與親密總帳高耦合鍵清單（統一收斂／禁止單項還原／跳轉 Tab 3 親密經歷明細）
const DIFF_SIDE_SEX_LEDGER_KEYS = new Set([
  'recent_sex', 'best_sex', 'acts', 'scene_carry',
  'sex_count', 'creampie_count', 'consensual_count', 'unaware_sex_count',
  'cheat_count', 'max_satisfaction', 'last_satisfaction', 'together_count',
  'kissed', 'faint_count', 'friend_sex', 'hate_sex', 'rel_sex_base', 'last_pct'
]);

function _isDiffHighCouplingContainer(tokens) {
  const [t0, t1, t2, t3, t4] = tokens;
  if (tokens.length === 4 && t0 === 'heroines' && t2 === 'self' && (t3 === 'sexlog' || t3 === 'danger_log')) return true;
  if (tokens.length === 3 && t0 === 'heroines' && t2 === 'talent_counts') return true;
  if (tokens.length === 3 && t0 === 'men' && (t2 === 'sexlog' || t2 === 'reclaim' || t2 === 'recent_log')) return true;
  if (tokens.length === 2 && t0 === 'pc' && t1 === 'recent_log') return true;
  if (tokens.length === 5 && t0 === 'heroines' && t2 === 'sides' && (t4 === 'best_sex' || t4 === 'recent_sex' || t4 === 'acts' || t4 === 'scene_carry')) return true;
  return false;
}

function _isDiffHighCouplingPath(tokens) {
  const [t0, t1, t2, t3, t4] = tokens;
  if (t0 === 'heroines' && t2 === 'self' && (t3 === 'pregnancy' || t3 === 'sexlog' || t3 === 'danger_log')) return true;
  if (t0 === 'heroines' && t2 === 'talent_counts') return true;
  if (t0 === 'men' && (t2 === 'sexlog' || t2 === 'gone' || t2 === 'reclaim' || t2 === 'recent_log')) return true;
  if (t0 === 'pc' && t1 === 'recent_log') return true;
  if (t0 === 'heroines' && t2 === 'sides' && t4 && DIFF_SIDE_SEX_LEDGER_KEYS.has(t4)) return true;
  return false;
}

function _isDiffLinkedPath(tokens) {
  const [t0, t1, t2, t3, t4] = tokens;
  if (t0 === 'intimacy') return true;
  if (t0 === 'own_rooms') return true;
  if (t0 === 'estate' && t1 === 'upgrades') return true;
  if (t0 === 'heroines' && t2 === 'sides' && t4 === 'is_public') return true;
  return false;
}

function _isDiffSnapshotEligible(tokens, safetyLevel, kind) {
  if (safetyLevel === 'high_coupling' || kind === 'added_man') return false;
  if (_isDiffRecordArrayPath(tokens)) return false;
  const [t0, t1] = tokens;
  if (t0 === 'flags' && (t1 === 'text_days' || t1 === 'town_rumors')) return false;
  if (t0 === 'orbs' || t0 === 'log' || t0 === 'men_log') return false;
  return true;
}

function _classifyChangeGroup(tokens, curRoot, initRoot) {
  const [t0, t1] = tokens;
  if (t0 === 'orbs' || t0 === 'orb_seq' || (t0 === 'flags' && t1 === 'orb_seq') || (t0 === 'pc' && (t1 === 'photos' || t1 === 'spy_shots' || t1 === 'spy_cameras'))) {
    return {
      groupId: 'collection',
      category: 'collection',
      groupLabel: _fbDiff(typeof L === 'function' ? L('modal.changes.cat_collection') : '', 'modal.changes.cat_collection', '🔮 寶珠與相簿')
    };
  }
  if (t0 === 'pc' || t0 === 'ap' || t0 === 'estate' || t0 === 'titles_open' || t0 === 'kokoroe_levels' || t0 === 'pack' || t0 === 'achievements' || t0 === 'peaks') {
    return {
      groupId: 'pc',
      category: 'pc',
      groupLabel: `👤 ${getDiffActorName('pc', initRoot, curRoot)}`
    };
  }
  if (t0 === 'heroines' && t1) {
    return {
      groupId: `hero:${t1}`,
      category: 'hero',
      groupLabel: `🎀 ${getHeroineName(t1, true)}`
    };
  }
  if (t0 === 'men' && t1) {
    return {
      groupId: `man:${t1}`,
      category: 'man',
      groupLabel: `🧑 ${getDiffActorName(t1, initRoot, curRoot)}`
    };
  }
  if (t0 === 'ongoing_sex') {
    const actName = t1 ? getDiffActorName(t1, initRoot, curRoot) : '';
    const ogObj = curRoot?.ongoing_sex?.[t1] || initRoot?.ongoing_sex?.[t1];
    const ogMembers = Array.isArray(ogObj?.members) && ogObj.members.length > 1
      ? ogObj.members.map(h => getHeroineName(h, true)).join('・')
      : (ogObj?.id ? getHeroineName(ogObj.id, true) : '');
    const hSuffix = ogMembers ? ` × ${ogMembers}` : '';
    return {
      groupId: t1 ? `ongoing_sex:${t1}` : 'ongoing_sex',
      category: 'hero',
      groupLabel: `${_fbDiff(typeof L === 'function' ? L('sub.ongoing_sex') : '', 'sub.ongoing_sex', '🔥 進行中實況')}${actName ? ` · ${actName}${hSuffix}` : ''}`
    };
  }
  if (t0 === 'intimacy') {
    return {
      groupId: 'hero_intimacy',
      category: 'hero',
      groupLabel: _fbDiff(typeof L === 'function' ? L('ov.samesex.hero_card') : '', 'ov.samesex.hero_card', '🎀 女角同性親密度')
    };
  }
  if (['own_rooms', 'locks', 'rules', 'flags', 'day', 'slot', 'tick', 'summary', 'version', 'rng_seed', 'rng_state', 'recruits', 'log', 'men_log'].includes(t0)) {
    return {
      groupId: 'world',
      category: 'world',
      groupLabel: _fbDiff(typeof L === 'function' ? L('modal.changes.cat_world') : '', 'modal.changes.cat_world', '🗺️ 地圖與規則')
    };
  }
  return {
    groupId: 'other',
    category: 'other',
    groupLabel: _fbDiff(typeof L === 'function' ? L('modal.changes.cat_other') : '', 'modal.changes.cat_other', '📦 其他')
  };
}

function translateSessionChangeLabel(tokens, curRoot, initRoot) {
  if (!Array.isArray(tokens) || tokens.length === 0) return '';
  const [t0, t1, t2, t3, t4] = tokens;
  const pcName = getDiffActorName('pc', initRoot, curRoot);

  const fmtSideProp = (p) => {
    if (p === 'relation') return L('rel.relation');
    if (p === 'affection') return L('scenario.lbl.aff');
    if (p === 'mood') return L('scenario.lbl.mood');
    if (p === 'dev') return L('rel.dev');
    if (p === 'surpass_count') return L('side.field.surpass_count');
    if (p === 'waver_to') return L('side.field.waver_to');
    if (p === 'ex_reason') return L('side.field.ex_reason');
    if (p === 'broken_promise') return _fbDiff(L('side.field.broken_promise'), 'side.field.broken_promise', '親密違約／失信次數 (broken_promise)');
    if (p === 'hypno_quarrel_day') return _fbDiff(L('intimacy.traces.desc_hypno_quarrel'), 'intimacy.traces.desc_hypno_quarrel', '催眠命令吵架日 (hypno_quarrel_day)');
    if (p === 'is_public' || p === 'disdain' || p === 'foul' || p === 'cheat_open' || p === 'self_confessed' || p === 'last_dumped') {
      const fLoc = L(`side.flag.${p}`);
      return (fLoc && fLoc !== `side.flag.${p}`) ? fLoc : p;
    }
    if (p === 'accepted') return '默許對象 (accepted)';
    if (p === 'lend_level') return L('side.field.lend_level');
    if (p === 'lend_day') return _fbDiff(L('side.field.lend_day'), 'side.field.lend_day', '房客出借同意日 (lend_day)');
    if (p === 'man_ok') return _fbDiff(L('side.field.man_ok'), 'side.field.man_ok', '「和他可以」出借許可 (man_ok)');
    if (p === 'promise_broken_day') return _fbDiff(L('side.field.promise_broken_day'), 'side.field.promise_broken_day', '出借破戒日 (promise_broken_day)');
    if (p === 'best_sex') return '最佳親密紀錄 (best_sex)';
    if (p === 'recent_sex') return '最近親密紀錄 (recent_sex)';
    if (p === 'acts') return '體位／動作計數 (acts)';
    if (p === 'kissed') return L('intimacy.sex.th_kissed');
    if (p === 'sex_count') return L('intimacy.sex.th_sex');
    if (p === 'consensual_count') return L('intimacy.sex.th_consensual');
    if (p === 'unaware_sex_count') return L('intimacy.sex.th_unaware');
    if (p === 'creampie_count') return L('intimacy.sex.th_creampie');
    if (p === 'cheat_count') return L('intimacy.sex.th_cheat');
    if (p === 'max_satisfaction') return L('intimacy.sex.th_max_sat');
    if (p === 'together_count') return '同時高潮次數 (together_count)';
    if (p === 'trio_with') return '多人同場對象 (trio_with)';
    if (p === 'last_satisfaction') return '最近滿足度 (last_satisfaction)';
    return p;
  };

  if (t0 === 'ap') return `${pcName} · ${L('stat.ap')}`;
  if (t0 === 'day') return L('system.rules.day');
  if (t0 === 'slot') return L('system.rules.slot');
  if (t0 === 'tick') return L('system.rules.tick');
  if (t0 === 'version') return L('system.rules.version');
  if (t0 === 'rng_seed') return L('system.rules.rng_seed');
  if (t0 === 'rng_state') return L('system.rules.rng_state');
  if (t0 === 'titles_open') return _fbDiff(L('modal.titles.cat.titles_pool'), 'modal.titles.cat.titles_pool', '已解鎖稱號');
  if (t0 === 'achievements') {
    const achTitle = _fbDiff(L('modal.progress.kpi_achievements'), 'modal.progress.kpi_achievements', '成就');
    if (!t1) return `🏆 ${achTitle}`;
    let achDisp = t1;
    if (t1.startsWith('lover_') || t1.startsWith('sex_')) {
      const isLover = t1.startsWith('lover_');
      const hId = t1.slice(isLover ? 6 : 4);
      const hName = getHeroineName(hId, true);
      const tplKey = isLover ? 'ach.hero.lover_fmt' : 'ach.hero.sex_fmt';
      const tpl = L(tplKey, { name: hName });
      achDisp = (tpl && tpl !== tplKey) ? tpl : `${hName} (${t1})`;
    } else {
      const loc = L(`ach.${t1}`);
      if (loc && loc !== `ach.${t1}`) achDisp = loc;
    }
    return `🏆 ${achTitle} · ${achDisp}`;
  }
  if (t0 === 'peaks') {
    const pkTitle = _fbDiff(L('modal.progress.sec_peaks'), 'modal.progress.sec_peaks', '巔峰紀錄 (peaks)');
    return t1 ? `${pkTitle} · ${t1}` : pkTitle;
  }
  if (t0 === 'orbs') return _fbDiff(L('sub.orbs_mgr', { n: '' }), 'sub.orbs_mgr', '記憶寶珠').replace(/\s*\(\)\s*$/, '');
  if (t0 === 'ongoing_sex' && t1) {
    const aName = getDiffActorName(t1, initRoot, curRoot);
    const ogObj = curRoot?.ongoing_sex?.[t1] || initRoot?.ongoing_sex?.[t1];
    const ogMembers = Array.isArray(ogObj?.members) && ogObj.members.length > 1
      ? ogObj.members.map(h => getHeroineName(h, true)).join('・')
      : (ogObj?.id ? getHeroineName(ogObj.id, true) : '');
    const pairStr = ogMembers ? `${aName} × ${ogMembers}` : aName;
    const subPath = tokens.slice(2).join('.');
    return subPath ? `🔥 ${pairStr} · ${subPath}` : `🔥 ${pairStr}`;
  }
  if (t0 === 'log') return L('system.rules.log');
  if (t0 === 'men_log') return L('system.rules.men_log');

  if (t0 === 'estate' && t1 === 'upgrades') return L('modal.assets.estate_title');
  if (t0 === 'estate' && t1 === 'rent') {
    const rentLbl = _fbDiff(L('estate.rent.title_short'), 'estate.rent.title_short', '每日生活費');
    return t2 ? `${getDiffActorName(t2, initRoot, curRoot)} · ${rentLbl}` : rentLbl;
  }
  if (t0 === 'kokoroe_levels' && t1) {
    const eff = L(`kokoroe.${t1}.eff`);
    const effName = (eff && eff !== `kokoroe.${t1}.eff`) ? eff : t1;
    return `${_fbDiff(L('modal.titles.unknown_kind_skill'), 'modal.titles.unknown_kind_skill', '心得')} · ${effName}`;
  }
  if (t0 === 'own_rooms' && t1) {
    return `${getHeroineName(t1, true)} · ${L('map_ui.th_own_room')}`;
  }
  if (t0 === 'locks' && t1) {
    return `🔒 ${getDiffRoomLabel(t1)}`;
  }
  if (t0 === 'rules' && t1) {
    if (t1 === 'difficulty') return L('system.rules.difficulty');
    if (t1 === 'orb_days') return L('system.rules.orb_days');
    return `rules.${t1}`;
  }
  if (t0 === 'flags' && t1) {
    if (t1 === 'today_event') return _fbDiff(L('diff.sum.event_today_chg'), 'diff.sum.event_today_chg', '當日特殊日期事件');
    if (t1 === 'next_event') return _fbDiff(L('diff.sum.event_next_chg'), 'diff.sum.event_next_chg', '已排程特殊日期事件');
    if (t1 === 'banquet_guests') return t2 === 'ids' ? '宴會賓客名單 (banquet_guests.ids)' : '宴會賓客 (banquet_guests)';
    if (t1 === 'banquet_line_day') return '上次宴會台詞天數 (banquet_line_day)';
    if (t1 === 'unpaid_today' && t2) return `${getHeroineName(t2, true)} · ${L('char.hero.unpaid_lbl')}`;
    if (t1 === 'town_rumors') return L('influence.rumor.title');
    if (t1 === 'incense') return L('system.rules.incense');
    if (t1 === 'used_condoms') return L('system.rules.used_condoms');
    if (t1 === 'text_days') return 'flags.text_days';
    if (t1 === 'recruits') return L('sub.recruits');
    if (t1 === 'start_relations') {
      const srLbl = L('scenario.lbl.start_relation');
      if (t2 && t3) return `${getHeroineName(t2, true)} × ${getDiffActorName(t3, initRoot, curRoot)} · ${srLbl}`;
      return srLbl;
    }
    return tokens.join('.');
  }

  if (t0 === 'pack' && t1 === 'noncon') {
    const hypTitle = _fbDiff(L('sub.hypno_mgr'), 'sub.hypno_mgr', '🌀 催眠系統');
    if (t2 === 'hypno_cast') return `${hypTitle} · ${L('pc.field.hypno_cast')}`;
    if (t2 === 'device') {
      if (t3 === 'stage') return `${hypTitle} · ${_fbDiff(L('hypno.device.stage_lbl'), 'hypno.device.stage_lbl', '裝置階段 (0–6)')}`;
      if (t3 === 'depth_base') return `${hypTitle} · ${_fbDiff(L('hypno.adv.depth_base'), 'hypno.adv.depth_base', '基礎深度基準')}`;
      if (t3 === 'owned') return `${hypTitle} · ${L('pc.field.dev_owned')}`;
      if (t3 === 'full') return `${hypTitle} · ${L('pc.field.dev_full')}`;
      if (t3 === 'taken' && t4) {
        const skLoc = L(`hypno.skill.${t4}`);
        const skName = (skLoc && skLoc !== `hypno.skill.${t4}`) ? skLoc : t4;
        return `${hypTitle} · ${skName} (taken.${t4})`;
      }
      return `${hypTitle} · ${tokens.slice(2).join('.')}`;
    }
    return `${hypTitle} · ${tokens.slice(2).join('.')}`;
  }

  if (t0 === 'ends' && t1) {
    const endTitle = _fbDiff(L('sub.sys_endings'), 'sub.sys_endings', '🎬 結局紀錄');
    const meta = (typeof resolveEndingDisplayMeta === 'function')
      ? resolveEndingDisplayMeta(t1, curRoot?.ends?.[t1] || initRoot?.ends?.[t1], curRoot || initRoot)
      : null;
    if (meta && meta.verified) {
      const prefix = meta.heroKey ? `${getHeroineName(meta.heroKey, true)} · ` : '';
      return `${endTitle} · ${prefix}${meta.title} (${t1})`;
    }
    return `${endTitle} · ${t1}`;
  }
  if (t0 === 'ends_track' && t1) {
    const endTitle = _fbDiff(L('sub.sys_endings'), 'sub.sys_endings', '🎬 結局紀錄');
    return `${endTitle} · ends_track.${t1}`;
  }

  if (t0 === 'run_records' && t1) {
    const mSteal = /^steal\.(.+)$/.exec(String(t1));
    if (mSteal) {
      return `${_fbDiff(L('man.field.stolen'), 'man.field.stolen', '房間遭竊紀錄')} · ${getDiffActorName(mSteal[1], initRoot, curRoot)}`;
    }
    return tokens.join('.');
  }
  if (t0 === 'pc' && t1) {
    if (t1 === 'items' && t2) return `${pcName} · ${L('diff.sum.item')} · ${getDiffItemLabel(t2)}`;
    if (t1 === 'reputation' && t2 === 'trust') return `${pcName} · ${L('stat.trust')}`;
    if (t1 === 'date_plans') return `${pcName} · ${L('modal.dates.th_day')}`;
    if (t1 === 'knowledge') return `${pcName} · ${L('influence.intel.title')}`;
    if (t1 === 'drug_log') return `${pcName} · ${_fbDiff(L('sub.drug_log', { n: '' }), 'sub.drug_log', '用藥紀錄').replace(/\s*\(\)\s*$/, '')}`;
    if (t1 === 'photos') return `${pcName} · ${_fbDiff(L('photos.item.store_photos'), 'photos.item.store_photos', '一般相簿 (pc.photos)')}`;
    if (t1 === 'spy_shots') return `${pcName} · ${_fbDiff(L('diff.sum.spy_shots_chg'), 'diff.sum.spy_shots_chg', '偷拍暫存紀錄 (spy_shots)')}`;
    if (t1 === 'spy_cameras') return `${pcName} · ${L('photos.cam.title', { n: '' }).replace(/\s*\([^)]*\)\s*$/, '')}`;
    if (t1 === 'searched_rooms') return `${pcName} · ${_fbDiff(L('pc.field.searched_rooms'), 'pc.field.searched_rooms', '已搜查房間')}${t2 ? ` · ${getDiffRoomLabel(t2)}` : ''}`;
    if (t1 === 'steal_trail') return `${pcName} · ${_fbDiff(L('pc.field.steal_trail'), 'pc.field.steal_trail', '搜查／行竊蹤跡')}${t2 ? ` (${tokens.slice(2).join('.')})` : ''}`;
    if (t1 === 'title') return `${pcName} · ${L('modal.titles.equipped_lbl')}`;
    if (t1 === 'room') return `${pcName} · ${L('ov.status.th_room')}`;
    if (t1 === 'build') return `${pcName} · ${L('pc.field.build')}`;
    if (t1 === 'art') return `${pcName} · ${_fbDiff(L('pc.field.art'), 'pc.field.art', '外觀')}`;
    if (t1 === 'exp_past') return `${pcName} · ${_fbDiff(L('pc.field.exp_past'), 'pc.field.exp_past', '過去經驗')}${t2 ? ` (${t2})` : ''}`;
    if (t1 === 'size') return `${pcName} · ${L('man.field.size')}`;
    if (t1 === 'cum_speed') return `${pcName} · ${L('man.field.cum_speed')}`;
    if (t1 === 'stamina_day') return `${pcName} · ${L('pc.field.stamina_day')}`;
    if (t1 === 'talents') return `${pcName} · ${L('bp.preview.talents')}`;
    const statLoc = L(`stat.${t1}`);
    if (statLoc && statLoc !== `stat.${t1}`) return `${pcName} · ${statLoc}`;
    return `${pcName} · ${tokens.slice(1).join('.')}`;
  }

  if (t0 === 'heroines' && t1) {
    const hName = getHeroineName(t1, true);
    if (t2 === 'sides' && t3 && t4) {
      return `${hName} × ${getDiffActorName(t3, initRoot, curRoot)} · ${fmtSideProp(t4)}`;
    }
    if (t2 === 'traits' && t3) {
      const trLoc = L(`hero.traits.${t3}`);
      return `${hName} · ${(trLoc && trLoc !== `hero.traits.${t3}`) ? trLoc : t3}`;
    }
    if (t2 === 'talents') return `${hName} · ${L('bp.preview.talents')}`;
    if (t2 === 'talent_counts') return `${hName} · 素質累計計數 (talent_counts)`;
    if (t2 === 'room') return `${hName} · ${L('ov.status.th_room')}`;
    if (t2 === 'money') return `${hName} · ${L('stat.money')}`;
    if (t2 === 'owed') return `${hName} · ${L('char.hero.owed_lbl')}`;
    if (t2 === 'exp_past') return `${hName} · ${_fbDiff(L('pc.field.exp_past'), 'pc.field.exp_past', '過去經驗')}${t3 ? ` (${t3})` : ''}`;
    if (t2 === 'resident_reason') return `${hName} · 入住原因 (resident_reason)`;
    if (t2 === 'lodge_with') return `${hName} · ${L('hero.field.lodge_with')}`;
    if (t2 === 'night_invite') return `${hName} · ${_fbDiff(L('hero.field.night_invite'), 'hero.field.night_invite', '夜間叫來／邀來對象')}`;
    if (t2 === 'stay_home_day') return `${hName} · ${_fbDiff(L('hero.field.stay_home_day'), 'hero.field.stay_home_day', '約定留在家中日期')}`;
    if (t2 === 'ask_invite') return `${hName} · ${_fbDiff(L('hero.field.ask_invite'), 'hero.field.ask_invite', '代邀入住委託')}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    if (t2 === 'invite_eased') return `${hName} · ${_fbDiff(L('hero.field.invite_eased'), 'hero.field.invite_eased', '入住邀請加成')}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    if (t2 === 'first_breakfast_day') return `${hName} · ${_fbDiff(L('hero.field.first_breakfast_day'), 'hero.field.first_breakfast_day', '入住首次早餐預定日')}`;
    if (t2 === 'sent_to_man') return `${hName} · ${_fbDiff(L('hero.field.sent_to_man'), 'hero.field.sent_to_man', '派去讓房客抱紀錄 (sent_to_man)')}`;
    if (t2 === 'loan_broken') return `${hName} · ${_fbDiff(L('hero.field.loan_broken'), 'hero.field.loan_broken', '出借破戒紀錄 (loan_broken)')}`;
    if (t2 === 'loan_accepted') return `${hName} · ${_fbDiff(L('hero.field.loan_accepted'), 'hero.field.loan_accepted', '累計接受出借次數 (loan_accepted)')}`;
    if (t2 === 'knowledge') return `${hName} · ${L('influence.intel.title')}`;
    if (t2 === 'dates' && t3) return `${hName} · ${getDiffRoomLabel(t3)}`;
    if (t2 === 'self' && t3) {
      if (t3 === 'stat_locks') {
        const lkLbl = L('char.lock.diff_label');
        if (t4 === 'lust') return `${hName} · ${lkLbl} · ${L('stat.lust')}`;
        if (t4 === 'loneliness') return `${hName} · ${lkLbl} · ${L('rel.loneliness')}`;
        if (t4 === 'intimacy' && tokens[5]) {
          return `${hName} ↔ ${getHeroineName(tokens[5], true)} · ${L('char.lock.diff_intimacy')}`;
        }
        if (t4 && tokens[5]) {
          return `${hName} × ${getDiffActorName(t4, initRoot, curRoot)} · ${lkLbl} (${fmtSideProp(tokens[5])})`;
        }
        return `${hName} · ${lkLbl}${t4 ? ` (${tokens.slice(4).join('.')})` : ''}`;
      }
      if (t3 === 'lust') return `${hName} · ${L('stat.lust')}`;
      if (t3 === 'loneliness') return `${hName} · ${L('rel.loneliness')}`;
      if (t3 === 'drunk') return `${hName} · ${L('stat.drunk')}`;
      if (t3 === 'fertility') return `${hName} · ${L('hero.field.fertility')}`;
      if (t3 === 'cycle_phase') return `${hName} · ${L('char.hero.lbl_danger_cal')}`;
      if (t3 === 'body_lean') return `${hName} · ${L('hero.field.body_lean')}`;
      if (t3 === 'drugs') return `${hName} · 體內藥效 (self.drugs)`;
      if (t3 === 'spite_days') return `${hName} · ${L('char.hero.lbl_spite')}`;
      if (t3 === 'heartbroken_days') return `${hName} · ${L('char.hero.lbl_heartbroken')}`;
      if (t3 === 'sexlog') return `${hName} · 親密紀錄 (sexlog)`;
      if (t3 === 'danger_log') return `${hName} · 危險期紀錄 (danger_log)`;
      if (t3 === 'pregnancy') return `${hName} · ${L('char.hero.lbl_preg')}${t4 ? ` (${tokens.slice(4).join('.')})` : ''}`;
      if (t3 === 'children') return `${hName} · 子嗣紀錄 (self.children)`;
      if (t3 === 'birth_days') return `${hName} · ${_fbDiff(L('preg.adv.birth_days'), 'preg.adv.birth_days', '距生產天數')} (self.birth_days)`;
      if (t3 === 'child_talk_day') return `${hName} · 談論孩子日 (self.child_talk_day)`;
      if (t3 === 'report_visit') return `${hName} · ${_fbDiff(L('hero.field.report_visit'), 'hero.field.report_visit', '主動回報情事')}`;
      if (t3 === 'undressed_from' || t3 === 'undressed_room' || t3 === 'undressed_seen_by') {
        return `${hName} · ${_fbDiff(L('hero.field.undressed_state'), 'hero.field.undressed_state', '強迫脫衣殘留')} (${t3})`;
      }
      if (t3 === 'parts' && t4) {
        const pMap = { mouth: L('ov.chart.part_m'), breast: L('ov.chart.part_b'), pussy: L('ov.chart.part_p') };
        return `${hName} · ${L('char.hero.parts_lbl')} · ${pMap[t4] || t4}`;
      }
      if (t3 === 'asleep' || t3 === 'solo' || t3 === 'bathing_home' || t3 === 'sleepless') {
        const hf = L(`hero.flag.${t3}`);
        return `${hName} · ${(hf && hf !== `hero.flag.${t3}`) ? hf : t3}`;
      }
    }
    if (t2 === 'pack' && t3 === 'noncon' && t4 === 'sleep_drug') return `${hName} · ${L('stat.sleep_drug')}`;
    if (t2 === 'pack' && t3 === 'noncon' && t4 === 'nap_day') return `${hName} · ${L('hero.field.nap_day')}`;
    if (t2 === 'pack' && t3 === 'noncon' && t4 && String(t4).startsWith('preg_')) {
      return `${hName} · ${L('char.hero.lbl_preg')} (${t4})`;
    }
    if (t2 === 'pack' && t3 === 'noncon') {
      const hypLbl = _fbDiff(L('sub.hypno_mgr'), 'sub.hypno_mgr', '🌀 催眠系統');
      if (t4 === 'hypno') return `${hName} · ${L('stat.hypno')}`;
      if (t4 === 'depth') return `${hName} · ${L('hero.field.hypno_depth')}`;
      if (t4 === 'hypno_used') return `${hName} · ${_fbDiff(L('hypno.adv.hypno_used'), 'hypno.adv.hypno_used', '已開啟催眠選單')}`;
      if (t4 === 'hypno_rel') return `${hName} · ${_fbDiff(L('hypno.adv.hypno_rel'), 'hypno.adv.hypno_rel', '催眠前關係快照')}`;
      if (t4 === 'suggestions') return `${hName} · ${_fbDiff(L('hypno.sug.section_title'), 'hypno.sug.section_title', '永久暗示')} (suggestions)`;
      if (t4 === 'sug_days') return `${hName} · ${_fbDiff(L('hypno.sug.days_lbl'), 'hypno.sug.days_lbl', '暗示累計天數')} (sug_days)`;
      if (t4 === 'suggest_since') return `${hName} · ${_fbDiff(L('hypno.sug.since_lbl'), 'hypno.sug.since_lbl', '暗示起始日')} (suggest_since)`;
      if (t4 === 'hypno_accepts') return `${hName} · ${_fbDiff(L('hypno.accepts.title'), 'hypno.accepts.title', '催眠接納對象')} (hypno_accepts)`;
      if (t4 === 'perception') return `${hName} · ${hypLbl} (${tokens.slice(4).join('.')})`;
      if (t4 === 'rewrite_day' || t4 === 'rewrite_used') return `${hName} · ${hypLbl} (${tokens.slice(4).join('.')})`;
      return `${hName} · ${hypLbl}${t4 ? ` (${tokens.slice(4).join('.')})` : ''}`;
    }
    return `${hName} · ${tokens.slice(2).join('.')}`;
  }

  if (t0 === 'men' && t1) {
    const mName = getDiffActorName(t1, initRoot, curRoot);
    if (t2 === 'affection' && t3) return `${mName} ➔ ${getDiffActorName(t3, initRoot, curRoot)} · ${L('scenario.lbl.aff')}`;
    if (t2 === 'hostility' && t3) return `${mName} ➔ ${getDiffActorName(t3, initRoot, curRoot)} · ${L('diff.sum.hostility')}`;
    if (t2 === 'axes' && t3) {
      const axLoc = L(`man.axes.${t3}`);
      return `${mName} · ${(axLoc && axLoc !== `man.axes.${t3}`) ? axLoc : t3}`;
    }
    if (t2 === 'talents') return `${mName} · ${L('bp.preview.talents')}`;
    if (t2 === 'date_plans') return `${mName} · ${L('modal.dates.th_day')}`;
    if (t2 === 'date_now') {
      const dnLbl = _fbDiff(L('modal.dates.ongoing.diff_lbl'), 'modal.dates.ongoing.diff_lbl', '進行中約會');
      return `${mName} · ${dnLbl}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    }
    if (t2 === 'knowledge') return `${mName} · ${L('influence.intel.title')}`;
    if (t2 === 'own_room') return `${mName} · ${L('map_ui.th_own_room')}`;
    if (t2 === 'room') return `${mName} · ${L('ov.status.th_room')}`;
    if (t2 === 'target') return `${mName} · ${L('char.man.lbl_target')}`;
    if (t2 === 'stat_locks') {
      const lkLbl = L('char.lock.diff_label');
      if (t3 === 'lust') return `${mName} · ${lkLbl} · ${L('stat.lust')}`;
      return `${mName} · ${lkLbl}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    }
    if (t2 === 'reputation' && t3 === 'trust') return `${mName} · ${L('stat.self_trust')}`;
    if (t2 === 'gone') return `${mName} · ${L('man.field.gone')}`;
    if (t2 === 'reclaim') return `${mName} · 離場挽回計數 (reclaim)`;
    if (t2 === 'sexlog') return `${mName} · 親密紀錄 (sexlog)`;
    if (t2 === 'mood') return `${mName} · ${L('ov.samesex.th_mood')}`;
    if (t2 === 'pattern' || t2 === 'power' || t2 === 'size' || t2 === 'cum_speed') {
      const mf = L(`man.field.${t2}`);
      return `${mName} · ${(mf && mf !== `man.field.${t2}`) ? mf : t2}`;
    }
    if (t2 === 'art') return `${mName} · ${_fbDiff(L('man.field.art'), 'man.field.art', '外觀')}`;
    if (t2 === 'exp_past') return `${mName} · ${_fbDiff(L('pc.field.exp_past'), 'pc.field.exp_past', '過去經驗')}${t3 ? ` (${t3})` : ''}`;
    if (t2 === 'natural_ntr') return `${mName} · ${L('man.flag.natural_ntr')}`;
    if (t2 === 'gift_today_day' || t2 === 'gift_day') return `${mName} · 最近贈禮日 (${t2})`;
    if (t2 === 'numbed_day') return `${mName} · ${L('man.field.numbed_day')}`;
    if (t2 === 'stamina_day') return `${mName} · ${L('man.field.stamina_day')}`;
    if (t2 === 'letter') return `${mName} · ${_fbDiff(L('man.field.letter'), 'man.field.letter', '收信約會／偽造信件')}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    if (t2 === 'searched') return `${mName} · ${_fbDiff(L('man.field.searched'), 'man.field.searched', '房間遭搜查紀錄')}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    if (t2 === 'stolen') return `${mName} · ${_fbDiff(L('man.field.stolen'), 'man.field.stolen', '房間遭竊紀錄')}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    if (t2 === 'taste_pin') return `${mName} · ${_fbDiff(L('hypno.man.taste_pin'), 'hypno.man.taste_pin', '改變喜好 (taste_pin)')}`;
    if (t2 === 'steer') return `${mName} · ${_fbDiff(L('hypno.man.steer'), 'hypno.man.steer', '催眠盯上目標 (steer)')}${t3 ? ` (${tokens.slice(3).join('.')})` : ''}`;
    if (t2 === 'pack' && t3 === 'noncon') {
      if (t4 === 'hypno') return `${mName} · ${L('stat.hypno')}`;
      if (t4 === 'sleep_drug') return `${mName} · ${L('stat.sleep_drug')}`;
      if (t4 === 'suggestions') return `${mName} · ${_fbDiff(L('hypno.man.suggestions_lbl'), 'hypno.man.suggestions_lbl', '房客催眠暗示')} (suggestions)`;
      if (t4 === 'held') return `${mName} · ${_fbDiff(L('hypno.man.held_title'), 'hypno.man.held_title', '威脅把柄')} (held${tokens.length > 5 ? `.${tokens.slice(5).join('.')}` : ''})`;
      if (t4 === 'held_hands_off' || t4 === 'held_steer' || t4 === 'gave_up') {
        return `${mName} · 脅迫／催眠紀錄 (${t4})`;
      }
      return `${mName} · 特殊互動狀態 (${tokens.slice(3).join('.')})`;
    }
    const stLoc = t2 ? L(`stat.${t2}`) : '';
    if (stLoc && stLoc !== `stat.${t2}`) return `${mName} · ${stLoc}`;
    return `${mName} · ${tokens.slice(2).join('.')}`;
  }

  return tokens.join('.');
}

function resolveChangeJumpTarget(tokens, curRoot) {
  if (!Array.isArray(tokens) || tokens.length === 0) return null;
  const [t0, t1, t2, t3, t4] = tokens;

  if (t0 === 'pc' && t1 === 'items') {
    return { section: 'characters', subTab: 'pc', modalFn: 'openPcAssetsModal' };
  }
  if (t0 === 'estate' && (t1 === 'upgrades' || t1 === 'rent')) {
    return { section: 'map', subTab: 'estate_mgr' };
  }
  if (t0 === 'flags' && t1 === 'unpaid_today') {
    return { section: 'map', subTab: 'estate_mgr' };
  }
  if (t0 === 'titles_open' || t0 === 'kokoroe_levels' || t0 === 'achievements' || (t0 === 'pc' && t1 === 'title')) {
    return { section: 'system', subTab: 'sys_titles' };
  }
  if (t0 === 'pc' && t1 === 'date_plans') {
    return { modalFn: 'openDatePlansModal', modalArgs: ['pc'] };
  }
  if (t0 === 'men' && t1 && t2 === 'date_plans') {
    if (curRoot?.men?.[t1]?.gone) return { modalFn: 'openGoneMenModal', preSelect: { goneManKey: t1 } };
    return { modalFn: 'openDatePlansModal', modalArgs: ['man', t1] };
  }
  if (t0 === 'men' && t1 && t2 === 'date_now') {
    if (curRoot?.men?.[t1]?.gone) return { modalFn: 'openGoneMenModal', preSelect: { goneManKey: t1 } };
    return { section: 'influence', subTab: 'dates_mgr' };
  }
  if (t0 === 'heroines' && t1 && t2 === 'dates') {
    return { modalFn: 'openDatePlansModal', modalArgs: ['hero', t1] };
  }
  if (t0 === 'pc' && t1 === 'knowledge') {
    return { modalFn: 'openKnowledgeModal', modalArgs: ['pc'] };
  }
  if (t0 === 'heroines' && t1 && t2 === 'knowledge') {
    return { modalFn: 'openKnowledgeModal', modalArgs: ['hero', t1] };
  }
  if (t0 === 'men' && t1 && t2 === 'knowledge') {
    return { modalFn: 'openKnowledgeModal', modalArgs: ['man', t1] };
  }
  if ((t0 === 'pc' && t1 === 'drug_log') || (t0 === 'flags' && t1 === 'incense')) {
    return { section: 'influence', subTab: 'drug_log', preSelect: { drugSubView: 'records' } };
  }
  if (t0 === 'pc' && (t1 === 'photos' || t1 === 'spy_shots' || t1 === 'spy_cameras')) {
    return { section: 'influence', subTab: 'photos_mgr' };
  }
  if (t0 === 'pack' && t1 === 'noncon') {
    return { section: 'influence', subTab: 'hypno_mgr' };
  }
  if (t0 === 'ongoing_sex') {
    return { section: 'intimacy', subTab: 'ongoing_sex', preSelect: t1 ? { ongoingActorKey: t1 } : null };
  }
  if (t0 === 'orbs' || t0 === 'orb_seq' || (t0 === 'flags' && t1 === 'orb_seq')) {
    return { section: 'external', subTab: 'orbs_mgr' };
  }
  if (t0 === 'ends' || t0 === 'ends_track') {
    return { section: 'system', subTab: 'sys_endings' };
  }
  if (t0 === 'flags' && (t1 === 'today_event' || t1 === 'next_event' || String(t1 || '').startsWith('banquet_'))) {
    return { section: 'system', subTab: 'sys_events' };
  }
  if (t0 === 'flags' && t1 === 'town_rumors') {
    return { section: 'influence', subTab: 'intel_lib', preSelect: { intelSubView: 'rumors' } };
  }
  if (t0 === 'flags' && t1 === 'used_condoms') {
    return { section: 'influence', subTab: 'intel_lib', preSelect: { intelSubView: 'condoms' } };
  }
  if (t0 === 'flags' && t1 === 'text_days') {
    return { section: 'system', subTab: 'sys_rules' };
  }
  if (t0 === 'flags' && t1 === 'start_relations' && t2) {
    return { section: 'characters', subTab: `hero:${t2}` };
  }
  if (t0 === 'recruits' || (t0 === 'flags' && t1 === 'recruits')) {
    return { section: 'design', subTab: 'recruits' };
  }
  if (t0 === 'heroines' && t1) {
    if (t2 === 'traits') return { section: 'design', subTab: 'hero_matrix' };
    if ((t2 === 'sides' && t3 === 'pc' && t4 === 'man_ok') || t2 === 'sent_to_man' || t2 === 'loan_broken') {
      return { section: 'influence', subTab: 'man_ok_mgr' };
    }
    if (t2 === 'self' && t3 === 'stat_locks' && t4 === 'intimacy') {
      return { section: 'overview', subTab: 'same_sex_overview' };
    }
    if (t2 === 'self' && t3 === 'cycle_phase') {
      return { section: 'intimacy', subTab: 'pregnancy_mgr', preSelect: { pregSubView: 'cycle' } };
    }
    if (
      (t2 === 'self' && (t3 === 'pregnancy' || t3 === 'children' || t3 === 'birth_days' || t3 === 'child_talk_day')) ||
      (t2 === 'pack' && t3 === 'noncon' && t4 && String(t4).startsWith('preg_')) ||
      (t2 === 'talent_counts' && t3 === 'births')
    ) {
      return { section: 'intimacy', subTab: 'pregnancy_mgr', preSelect: { pregSubView: 'active_preg' } };
    }
    if (t2 === 'pack' && t3 === 'noncon' && t4 && t4 !== 'sleep_drug' && t4 !== 'nap_day' && !String(t4).startsWith('preg_')) {
      return { section: 'influence', subTab: 'hypno_mgr', preSelect: { hypnoHeroKey: t1 } };
    }
    if (
      t2 === 'forced_by' ||
      (t2 === 'self' && ['cum_left', 'mark', 'mark_seen', 'sleep_trace_day', 'sleep_trace_drunk', 'assaulted_by', 'assaulted_days', 'spite_days', 'heartbroken_days', 'body_lean', 'danger_log'].includes(t3)) ||
      (t2 === 'sides' && t4 && ['remembered_assaults', 'remembered_coercions', 'repelled_day', 'foul', 'broken_promise', 'pushed_day', 'hypno_quarrel_day', 'cheat_days', 'cheat_ok', 'cheat_confronted', 'cheat_open', 'last_cheat_day'].includes(t4))
    ) {
      return { section: 'intimacy', subTab: 'sex_detail', preSelect: { intimacySubView: 'traces', auditHeroineKey: t1 } };
    }
    if (
      (t2 === 'self' && t3 === 'sexlog') ||
      t2 === 'talent_counts' ||
      (t2 === 'sides' && t4 && DIFF_SIDE_SEX_LEDGER_KEYS.has(t4))
    ) {
      return { section: 'intimacy', subTab: 'sex_detail', preSelect: { intimacySubView: 'cleanup', auditHeroineKey: t1 } };
    }
    return { section: 'characters', subTab: `hero:${t1}` };
  }
  if (t0 === 'men' && t1) {
    if (curRoot?.men?.[t1]?.gone) {
      return { modalFn: 'openGoneMenModal', preSelect: { goneManKey: t1 } };
    }
    if ((t2 === 'pack' && t3 === 'noncon') || t2 === 'taste_pin' || t2 === 'steer') {
      return { section: 'influence', subTab: 'hypno_mgr', preSelect: { hypnoSubView: 'men', hypnoManKey: t1 } };
    }
    if (t2 && ['axes', 'pattern', 'power', 'size', 'cum_speed', 'natural_ntr', 'talents'].includes(t2)) {
      return { section: 'design', subTab: 'men_matrix' };
    }
    return { section: 'characters', subTab: `man:${t1}` };
  }
  if (t0 === 'own_rooms') {
    return { section: 'map', subTab: 'housing_mgr' };
  }
  if (t0 === 'locks') {
    return { section: 'map', subTab: 'visual_map' };
  }
  if (t0 === 'rules' || t0 === 'day' || t0 === 'slot' || t0 === 'tick' || t0 === 'log' || t0 === 'men_log' || t0 === 'flags') {
    return { section: 'system', subTab: 'sys_rules' };
  }
  if (t0 === 'intimacy') {
    return { section: 'overview', subTab: 'same_sex_overview' };
  }
  if (t0 === 'pc' && (t1 === 'talents' || t1 === 'build')) {
    return { section: 'characters', subTab: 'pc', preSelect: { tab1RightTab: 'design' } };
  }
  if (t0 === 'pc' || t0 === 'ap') {
    return { section: 'characters', subTab: 'pc' };
  }
  return null;
}

function buildSessionChangesSummary(initRoot, curRoot) {
  const contentMenPreview = previewMissingContentMen(curRoot);
  if (!initRoot || !curRoot || initRoot === curRoot) {
    return { totalCount: 0, groups: [], allItems: [], contentMenPreview };
  }

  const allItems = [];
  const groupMap = new Map();

  const ensureGroup = (groupId, category, label) => {
    if (!groupMap.has(groupId)) {
      groupMap.set(groupId, { id: groupId, category, label, items: [] });
    }
    return groupMap.get(groupId);
  };

  const pushItem = (item, groupLabel) => {
    allItems.push(item);
    ensureGroup(item.groupId, item.category, groupLabel).items.push(item);
  };

  // 1) 偵測本次新增整名房客（吸收伴生鍵防爆出 20+ 筆散鍵）
  const addedManKeys = Object.keys(curRoot?.men || {}).filter(k => Boolean(curRoot.men[k]) && !initRoot?.men?.[k]);
  const addedManSet = new Set(addedManKeys);
  const absorbedCountByMan = new Map(addedManKeys.map(k => [k, 0]));

  let maxCurManNum = 0;
  Object.keys(curRoot?.men || {}).forEach(k => {
    const m = /^man(\d+)$/.exec(k);
    if (m) maxCurManNum = Math.max(maxCurManNum, Number(m[1]) || 0);
  });
  const expectedSeqForAdded = Math.max(Number(initRoot?.men_seq) || 0, maxCurManNum);

  const shouldAbsorbForAddedMan = (tokens, valA) => {
    if (addedManSet.size === 0) return '';
    const [t0, t1, t2, t3] = tokens;
    if (tokens.length === 1 && t0 === 'men_seq' && Number(curRoot.men_seq) === expectedSeqForAdded) {
      return addedManKeys[addedManKeys.length - 1];
    }
    if (valA !== undefined) return '';
    if (tokens.length === 4 && t0 === 'heroines' && t2 === 'sides' && addedManSet.has(t3)) return t3;
    if (tokens.length === 4 && t0 === 'men' && t2 === 'hostility' && addedManSet.has(t3)) return t3;
    if (tokens.length === 4 && t0 === 'flags' && t1 === 'start_relations' && addedManSet.has(t3)) return t3;
    return '';
  };

  const emitStandardItem = (tokens, valA, valB, extra = {}) => {
    const pathStr = tokens.join('.');
    const isHigh = _isDiffHighCouplingPath(tokens);
    const isLinked = !isHigh && _isDiffLinkedPath(tokens);
    const safetyLevel = extra.safetyLevel || (isHigh ? 'high_coupling' : (isLinked ? 'linked' : 'safe'));
    const kind = extra.kind || (valA === undefined ? 'added' : (valB === undefined ? 'removed' : 'changed'));
    const cls = _classifyChangeGroup(tokens, curRoot, initRoot);

    const snapshotEligible = extra.snapshotEligible !== undefined
      ? extra.snapshotEligible
      : _isDiffSnapshotEligible(tokens, safetyLevel, kind);

    let revertSpec = null;
    if (safetyLevel !== 'high_coupling') {
      if (extra.revertSpec !== undefined) {
        revertSpec = extra.revertSpec;
      } else {
        revertSpec = {
          kind: kind === 'set_diff' ? 'set_diff' : 'path',
          tokens: [...tokens],
          targetVal: valA === undefined ? undefined : structuredClone(valA)
        };
      }
    }

    pushItem({
      id: extra.id || pathStr,
      pathStr,
      tokens: [...tokens],
      groupId: cls.groupId,
      category: cls.category,
      kind,
      label: extra.label || translateSessionChangeLabel(tokens, curRoot, initRoot),
      detailNote: extra.detailNote || '',
      oldVal: valA,
      newVal: valB,
      arrCounts: extra.arrCounts || null,
      setAdded: extra.setAdded || [],
      setRemoved: extra.setRemoved || [],
      safetyLevel,
      snapshotEligible,
      revertSpec,
      jumpTarget: extra.jumpTarget !== undefined ? extra.jumpTarget : resolveChangeJumpTarget(tokens, curRoot)
    }, cls.groupLabel);
  };

  // 2) 同性親密對稱去重（intimacy[h1][h2] 與 intimacy[h2][h1] 收斂為 1 筆）
  const processIntimacy = () => {
    const intA = initRoot?.intimacy;
    const intB = curRoot?.intimacy;
    if (_isDiffDeepEqual(intA, intB)) return;
    const hSet = new Set([
      ...Object.keys(intA || {}),
      ...Object.keys(intB || {}),
      ...getDiffAllHeroKeys(initRoot, curRoot)
    ]);
    const hList = Array.from(hSet).sort();
    for (let i = 0; i < hList.length; i++) {
      for (let j = i + 1; j < hList.length; j++) {
        const h1 = hList[i], h2 = hList[j];
        const rawA12 = intA?.[h1]?.[h2];
        const rawB12 = intB?.[h1]?.[h2];
        const rawA21 = intA?.[h2]?.[h1];
        const rawB21 = intB?.[h2]?.[h1];
        if (rawA12 === rawB12 && rawA21 === rawB21) continue;
        const defInt = (typeof getDefaultHeroineIntimacy === 'function')
          ? getDefaultHeroineIntimacy(h1, h2)
          : 50;
        const effA = rawA12 !== undefined ? Number(rawA12) : (rawA21 !== undefined ? Number(rawA21) : defInt);
        const effB = rawB12 !== undefined ? Number(rawB12) : (rawB21 !== undefined ? Number(rawB21) : defInt);
        const targetRaw = rawA12 !== undefined ? rawA12 : rawA21;
        const grpLabel = _fbDiff(typeof L === 'function' ? L('ov.samesex.hero_card') : '', 'ov.samesex.hero_card', '🎀 女角同性親密度');
        pushItem({
          id: `intimacy:${h1}|${h2}`,
          pathStr: `intimacy.${h1}.${h2}`,
          tokens: ['intimacy', h1, h2],
          groupId: 'hero_intimacy',
          category: 'hero',
          kind: 'intimacy',
          label: `${getHeroineName(h1, true)} ↔ ${getHeroineName(h2, true)} · ${L('ov.samesex.hero_card')}`,
          detailNote: '',
          oldVal: effA,
          newVal: effB,
          arrCounts: null,
          setAdded: [],
          setRemoved: [],
          safetyLevel: 'linked',
          snapshotEligible: true,
          revertSpec: { kind: 'intimacy', h1, h2, targetVal: targetRaw },
          jumpTarget: { section: 'overview', subTab: 'same_sex_overview' }
        }, grpLabel);
      }
    }
  };

  // 3) 主遞迴比對
  const walk = (a, b, tokens) => {
    if (a === b) return;

    const absMan = shouldAbsorbForAddedMan(tokens, a);
    if (absMan) {
      absorbedCountByMan.set(absMan, (absorbedCountByMan.get(absMan) || 0) + 1);
      return;
    }

    if (tokens.length === 1 && tokens[0] === 'intimacy') {
      processIntimacy();
      return;
    }
    if (tokens.length === 2 && tokens[0] === 'men' && addedManSet.has(tokens[1])) {
      return;
    }

    // 集合陣列差集（字串集合）
    if (_isDiffStringSetPath(tokens)) {
      const arrA = Array.isArray(a) ? a : [];
      const arrB = Array.isArray(b) ? b : [];
      const setA = new Set(arrA);
      const setB = new Set(arrB);
      const fmtEl = (el) => {
        if (tokens[0] === 'estate' && tokens[1] === 'upgrades') return getDiffUpgradeLabel(el);
        if (tokens[0] === 'pc' && tokens[1] === 'spy_cameras') return getDiffRoomLabel(el);
        if (tokens[0] === 'heroines' && tokens[3] === 'drugs') return getDiffItemLabel(el);
        if (tokens[0] === 'heroines' && tokens[4] === 'accepted') return getHeroineName(el, true);
        if (tokens[0] === 'flags' && tokens[1] === 'banquet_guests') return getHeroineName(el, true);
        if (tokens[0] === 'titles_open') {
          const tl = L(`titles.${el}`);
          return (tl && tl !== `titles.${el}`) ? tl : String(el);
        }
        return String(el);
      };
      const added = Array.from(setB).filter(x => !setA.has(x)).map(fmtEl);
      const removed = Array.from(setA).filter(x => !setB.has(x)).map(fmtEl);
      if (added.length === 0 && removed.length === 0) return;
      emitStandardItem(tokens, a, b, { kind: 'set_diff', setAdded: added, setRemoved: removed });
      return;
    }

    // 素質物件陣列集合差集（含 id + arg）
    if (_isDiffTalentSetPath(tokens)) {
      const arrA = Array.isArray(a) ? a : [];
      const arrB = Array.isArray(b) ? b : [];
      const sigOf = (t) => `${String(t?.id || '')}|${String(t?.arg || '')}`;
      const fmtTalent = (t) => {
        const base = getDiffTalentLabel(t?.id || '');
        const arg = String(t?.arg || '').trim();
        return arg ? `${base} (${getDiffActorName(arg, initRoot, curRoot)})` : base;
      };
      const mapA = new Map();
      arrA.forEach(t => { if (t?.id) mapA.set(sigOf(t), t); });
      const mapB = new Map();
      arrB.forEach(t => { if (t?.id) mapB.set(sigOf(t), t); });
      const added = [];
      const removed = [];
      mapB.forEach((t, sig) => { if (!mapA.has(sig)) added.push(fmtTalent(t)); });
      mapA.forEach((t, sig) => { if (!mapB.has(sig)) removed.push(fmtTalent(t)); });
      if (added.length === 0 && removed.length === 0) return;
      emitStandardItem(tokens, a, b, { kind: 'set_diff', setAdded: added, setRemoved: removed });
      return;
    }

    // 高耦合大型紀錄容器（sexlog / danger_log / best_sex / recent_sex / recent_log / reclaim）收斂為 1 筆
    if (_isDiffHighCouplingContainer(tokens)) {
      if (_isDiffDeepEqual(a, b)) return;
      const arrCounts = (Array.isArray(a) || Array.isArray(b))
        ? { oldN: Array.isArray(a) ? a.length : 0, newN: Array.isArray(b) ? b.length : 0 }
        : null;
      emitStandardItem(tokens, a, b, { arrCounts, safetyLevel: 'high_coupling', snapshotEligible: false, revertSpec: null });
      return;
    }

    // 一般歷史／事件陣列收斂為 1 筆長度摘要
    if (_isDiffRecordArrayPath(tokens)) {
      if (_isDiffDeepEqual(a, b)) return;
      const oldN = Array.isArray(a) ? a.length : 0;
      const newN = Array.isArray(b) ? b.length : 0;
      emitStandardItem(tokens, a, b, { arrCounts: { oldN, newN }, snapshotEligible: false });
      return;
    }

    // 其餘陣列：整條比對，不展開索引子鍵
    if (Array.isArray(a) || Array.isArray(b)) {
      if (_isDiffDeepEqual(a, b)) return;
      const oldN = Array.isArray(a) ? a.length : 0;
      const newN = Array.isArray(b) ? b.length : 0;
      emitStandardItem(tokens, a, b, { arrCounts: { oldN, newN } });
      return;
    }

    // 整包物件新增／刪除止步（非命名空間容器不展開其內部葉鍵）
    const aObj = _isDiffPlainObj(a);
    const bObj = _isDiffPlainObj(b);
    if ((a === undefined && bObj) || (b === undefined && aObj)) {
      if (!_isDiffNamespaceContainer(tokens)) {
        emitStandardItem(tokens, a, b);
        return;
      }
      const keys = Object.keys(aObj ? a : b);
      keys.forEach(k => {
        walk(aObj ? a[k] : undefined, bObj ? b[k] : undefined, [...tokens, k]);
      });
      return;
    }

    if (aObj && bObj) {
      const keySet = new Set([...Object.keys(a), ...Object.keys(b)]);
      keySet.forEach(k => {
        if (a[k] === b[k]) return;
        walk(a[k], b[k], [...tokens, k]);
      });
      return;
    }

    // 葉節點純值（或型別變更）
    if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) return;
    emitStandardItem(tokens, a, b);
  };

  const rootKeys = new Set([...Object.keys(initRoot || {}), ...Object.keys(curRoot || {})]);
  rootKeys.forEach(k => {
    if (initRoot[k] === curRoot[k]) return;
    walk(initRoot[k], curRoot[k], [k]);
  });

  // 4) 補入已收斂之本次新增房客（1 名房客 = 1 筆 added_man）
  addedManKeys.forEach(mKey => {
    const man = curRoot.men[mKey];
    const mName = man?.name || mKey;
    const absorbedN = absorbedCountByMan.get(mKey) || 0;
    const noteLoc = (typeof L === 'function')
      ? L('modal.changes.added_man_summary', { name: mName, n: absorbedN })
      : '';
    const note = _fbDiff(
      noteLoc,
      'modal.changes.added_man_summary',
      `新增房客 ${mName}（含同步建立 ${absorbedN} 項關聯結構）`
    );
    pushItem({
      id: `added_man:${mKey}`,
      pathStr: `men.${mKey}`,
      tokens: ['men', mKey],
      groupId: `man:${mKey}`,
      category: 'man',
      kind: 'added_man',
      label: `🧑 ${mName} (${mKey})`,
      detailNote: note,
      oldVal: undefined,
      newVal: mName,
      arrCounts: null,
      setAdded: [],
      setRemoved: [],
      safetyLevel: 'linked',
      snapshotEligible: false,
      revertSpec: { kind: 'added_man', mKey },
      jumpTarget: resolveChangeJumpTarget(['men', mKey], curRoot)
    }, `🧑 ${mName}`);
  });

  const catRank = { pc: 0, hero: 1, man: 2, world: 3, collection: 4, other: 5 };
  const groups = Array.from(groupMap.values()).sort((g1, g2) => {
    const r = (catRank[g1.category] ?? 9) - (catRank[g2.category] ?? 9);
    if (r !== 0) return r;
    return g1.id.localeCompare(g2.id);
  });

  return {
    totalCount: allItems.length,
    groups,
    allItems,
    contentMenPreview
  };
}

function revertSaveChange(root, spec, initRoot = null) {
  if (!root || typeof root !== 'object' || !spec || typeof spec !== 'object') {
    return { ok: false, reason: 'invalid_spec' };
  }
  const ir = initRoot !== null ? initRoot : (typeof initialSaveData !== 'undefined' ? initialSaveData : null);

  if (spec.kind === 'added_man') {
    if (!spec.mKey || typeof removeSessionAddedResidentMan !== 'function') {
      return { ok: false, reason: 'invalid_spec' };
    }
    const res = removeSessionAddedResidentMan(spec.mKey, root, ir);
    return res?.ok ? { ok: true } : { ok: false, reason: res?.reason || 'remove_failed' };
  }

  if (spec.kind === 'intimacy') {
    const { h1, h2, targetVal } = spec;
    if (!h1 || !h2) return { ok: false, reason: 'invalid_spec' };
    if (targetVal === undefined) {
      if (root.intimacy?.[h1]) delete root.intimacy[h1][h2];
      if (root.intimacy?.[h2]) delete root.intimacy[h2][h1];
      _pruneEmptyParents(root, ir, ['intimacy', h1, h2]);
      _pruneEmptyParents(root, ir, ['intimacy', h2, h1]);
    } else {
      if (!_isDiffPlainObj(root.intimacy)) root.intimacy = {};
      if (!_isDiffPlainObj(root.intimacy[h1])) root.intimacy[h1] = {};
      if (!_isDiffPlainObj(root.intimacy[h2])) root.intimacy[h2] = {};
      root.intimacy[h1][h2] = Number(targetVal);
      root.intimacy[h2][h1] = Number(targetVal);
    }
    return { ok: true };
  }

  if (spec.kind === 'path' || spec.kind === 'set_diff') {
    const tokens = spec.tokens;
    if (!Array.isArray(tokens) || tokens.length === 0) {
      return { ok: false, reason: 'invalid_spec' };
    }

    // 跨周目父實體防呆（拒絕寫入畸形幽靈鍵）
    const [t0, t1, t2, t3] = tokens;
    if (t0 === 'men' && t1 && tokens.length > 2 && !root.men?.[t1]) {
      return { ok: false, reason: 'missing_parent', targetId: t1 };
    }
    if (t0 === 'heroines' && t1) {
      if (!root.heroines?.[t1]) {
        return { ok: false, reason: 'missing_parent', targetId: t1 };
      }
      if (t2 === 'sides' && t3) {
        const actorExists = t3 === 'pc' ? Boolean(root.pc) : Boolean(root.men?.[t3]);
        if (!actorExists || !root.heroines[t1].sides?.[t3]) {
          return { ok: false, reason: 'missing_parent', targetId: `${t1}.sides.${t3}` };
        }
      }
    }

    const ok = applySaveDiffWriteBack(root, tokens, spec.targetVal, true);
    if (spec.targetVal === undefined) {
      _pruneEmptyParents(root, ir, tokens);
    }

    // 觸發共用連動器
    if (
      tokens.length === 5 &&
      tokens[0] === 'heroines' &&
      tokens[2] === 'sides' &&
      tokens[4] === 'is_public' &&
      typeof saveData !== 'undefined' && root === saveData &&
      typeof syncPublicLoverKnowledge === 'function'
    ) {
      syncPublicLoverKnowledge(tokens[1], tokens[3], Boolean(spec.targetVal));
    }
    if (tokens[0] === 'own_rooms' && typeof reconcileFullHouseTitle === 'function') {
      reconcileFullHouseTitle(root, ir);
    }
    if (tokens[0] === 'estate' && tokens[1] === 'upgrades' && typeof reconcileEstateUpgradeTitles === 'function') {
      reconcileEstateUpgradeTitles(root, ir);
    }

    return { ok: Boolean(ok) };
  }

  return { ok: false, reason: 'unknown_kind' };
}

// ==========================================
// 純邏輯 JSON 多重搜尋引擎（供第 9 分頁實機測試沙盒使用，零 DOM／零存檔寫入）
// 支援：空格 AND、| 或逗號 OR、-詞 排除、* 萬用字元、頂層範圍與日誌降噪
// ==========================================
const SAVE_JSON_SEARCH_MAIN_SCOPES = new Set(['pc', 'heroines', 'men', 'flags', 'rules', 'orbs']);
const SAVE_JSON_SEARCH_LOG_KEYS = new Set(['log', 'men_log', 'sexlog', 'recent_log', 'danger_log']);

function _compileSearchTermMatcher(rawTerm) {
  const cleaned = String(rawTerm || '').trim().replace(/^\$\./, '');
  if (!cleaned) return null;
  if (cleaned.includes('*')) {
    const escaped = cleaned.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
    const re = new RegExp(escaped, 'i');
    return (haystack) => re.test(haystack);
  }
  const needle = cleaned.toLowerCase();
  return (haystack) => haystack.toLowerCase().includes(needle);
}

function parseSaveJsonSearchQuery(rawQuery) {
  const text = String(rawQuery || '').trim();
  if (!text) return { includes: [], excludes: [], hasQuery: false };

  const tokens = [];
  const tokenRe = /(-?)"([^"]+)"|(\S+)/g;
  let m;
  while ((m = tokenRe.exec(text)) !== null) {
    if (m[2] !== undefined) {
      tokens.push({ raw: m[2], isExclude: m[1] === '-', quoted: true });
    } else if (m[3]) {
      const rawTok = m[3];
      if (rawTok.startsWith('-') && rawTok.length > 1) {
        tokens.push({ raw: rawTok.slice(1), isExclude: true, quoted: false });
      } else {
        tokens.push({ raw: rawTok, isExclude: false, quoted: false });
      }
    }
  }

  const includes = [];
  const excludes = [];
  tokens.forEach(tok => {
    const alts = tok.quoted
      ? [tok.raw]
      : tok.raw.split(/[|,]/).map(s => s.trim()).filter(Boolean);
    const matchers = alts.map(_compileSearchTermMatcher).filter(Boolean);
    if (matchers.length === 0) return;
    if (tok.isExclude) excludes.push(matchers);
    else includes.push(matchers);
  });

  return {
    includes,
    excludes,
    hasQuery: includes.length > 0 || excludes.length > 0
  };
}

function _formatSearchValType(val) {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (Array.isArray(val)) return `array(${val.length})`;
  if (typeof val === 'object') return `object(${Object.keys(val).length})`;
  return typeof val;
}

function _formatSearchBriefPreview(val, maxLen = 120) {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (typeof val === 'string') {
    const s = JSON.stringify(val);
    return s.length > maxLen ? `${s.slice(0, maxLen)}…` : s;
  }
  if (typeof val !== 'object') return String(val);
  try {
    const s = JSON.stringify(val);
    return s.length > maxLen ? `${s.slice(0, maxLen)}…` : s;
  } catch (_) {
    return '[Object]';
  }
}

function searchSaveJsonTree(root, rawQuery, opts = {}) {
  const scope = String(opts.scope || 'ALL');
  const target = String(opts.target || 'both'); // 'both' | 'path' | 'value'
  const valKind = String(opts.valKind || 'all'); // 'all' | 'primitive' | 'container'
  const excludeLogs = opts.excludeLogs !== false;
  const limit = Math.max(1, Math.min(500, Number(opts.limit) || 150));
  const maxScanHits = Math.max(limit, Number(opts.maxScanHits) || 5000);

  const parsed = parseSaveJsonSearchQuery(rawQuery);
  if (!root || typeof root !== 'object') {
    return { hasQuery: parsed.hasQuery, totalMatches: 0, capped: false, items: [] };
  }
  if (!parsed.hasQuery && scope === 'ALL') {
    return { hasQuery: false, totalMatches: 0, capped: false, items: [] };
  }

  const items = [];
  let totalMatches = 0;
  let capped = false;
  const seenObjs = new WeakSet();

  const matchesGroup = (matchers, pathStr, valStr, hasVal) => {
    for (let i = 0; i < matchers.length; i++) {
      const fn = matchers[i];
      if (target === 'path') {
        if (fn(pathStr)) return true;
      } else if (target === 'value') {
        if (hasVal && fn(valStr)) return true;
      } else {
        if (fn(pathStr) || (hasVal && fn(valStr))) return true;
      }
    }
    return false;
  };

  const evalNode = (pathStr, keyName, topScope, val) => {
    const isContainer = val !== null && typeof val === 'object';
    if (valKind === 'primitive' && isContainer) return;
    if (valKind === 'container' && !isContainer) return;

    const hasVal = !isContainer;
    const valStr = isContainer ? '' : (val === null ? 'null' : String(val));

    if (target === 'value' && !hasVal) return;

    if (parsed.hasQuery) {
      for (let i = 0; i < parsed.includes.length; i++) {
        if (!matchesGroup(parsed.includes[i], pathStr, valStr, hasVal)) return;
      }
      for (let i = 0; i < parsed.excludes.length; i++) {
        if (matchesGroup(parsed.excludes[i], pathStr, valStr, hasVal)) return;
      }
    }

    totalMatches += 1;
    if (items.length < limit) {
      items.push({
        path: pathStr,
        key: keyName,
        scope: topScope,
        valType: _formatSearchValType(val),
        isContainer,
        preview: _formatSearchBriefPreview(val, 120)
      });
    }
    if (totalMatches >= maxScanHits) capped = true;
  };

  const walk = (node, prefixPath, topScope) => {
    if (capped || !node || typeof node !== 'object') return;
    if (seenObjs.has(node)) return;
    seenObjs.add(node);

    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i++) {
        if (capped) return;
        const val = node[i];
        const nextPath = prefixPath ? `${prefixPath}.${i}` : String(i);
        evalNode(nextPath, String(i), topScope, val);
        if (val && typeof val === 'object') {
          walk(val, nextPath, topScope);
        }
      }
      return;
    }

    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      if (capped) return;
      const k = keys[i];
      const nextTop = topScope || (SAVE_JSON_SEARCH_MAIN_SCOPES.has(k) ? k : 'other');
      if (!topScope && scope !== 'ALL' && nextTop !== scope) continue;
      if (excludeLogs && SAVE_JSON_SEARCH_LOG_KEYS.has(k)) continue;

      const val = node[k];
      const nextPath = prefixPath ? `${prefixPath}.${k}` : k;
      evalNode(nextPath, k, nextTop, val);
      if (val && typeof val === 'object') {
        walk(val, nextPath, nextTop);
      }
    }
  };

  walk(root, '', '');

  return {
    hasQuery: parsed.hasQuery,
    totalMatches,
    capped,
    items
  };
}
