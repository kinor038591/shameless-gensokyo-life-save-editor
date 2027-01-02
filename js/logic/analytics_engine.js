// === 共用分析引擎層：AnalyticsEngine（100% 純唯讀・零 DOM） ===
// 職責：跨角色／跨對象／跨存檔的統計聚合、表/裏（主觀非強迫 vs 全部實績）分離、
//       身體關係升溫勢頭、懷孕 × danger_log 雙層推測、部位開發對比、泳道事件與多檔因果歸因。
// 鐵律：所有函式皆接收 root（預設 saveData）或快照陣列並回傳純資料，絕不修改 saveData、絕不碰 DOM。

const AnalyticsEngine = (() => {
  const SLOT_ORDER = { early: 0, morning: 1, noon: 2, evening: 3, night: 4, late: 5 };
  const SLOT_NAMES = ['early', 'morning', 'noon', 'evening', 'night', 'late'];

  // 實測判準：強迫侵犯寫入 coerced: true, forced: false；催眠與熟睡亦屬非自願場次；醉倒醒來合意仍留於表視角
  function isNonVoluntarySession(s) {
    return Boolean(s && typeof s === 'object' && (s.forced || s.coerced || s.sleeping || s.hypno));
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function clampRate01(n) {
    const v = round2(n);
    return Math.max(0, Math.min(1, v));
  }

  function createPairCache() {
    return new Map();
  }

  function resolveRoot(root) {
    return root || (typeof saveData !== 'undefined' ? saveData : null);
  }

  function getHeroKeys(root) {
    const r = resolveRoot(root);
    if (!r?.heroines) return [];
    const base = (typeof getAllHeroineIds === 'function')
      ? getAllHeroineIds(r, { presentOnly: true })
      : (typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys(r) : []);
    const keys = base.filter(k => r.heroines[k]);
    Object.keys(r.heroines).forEach(k => {
      if (!keys.includes(k)) keys.push(k);
    });
    return keys;
  }

  function sortManKeysNumeric(keys) {
    return [...keys].sort((a, b) => {
      const na = parseInt(String(a).replace(/^man/, ''), 10);
      const nb = parseInt(String(b).replace(/^man/, ''), 10);
      if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
      return String(a).localeCompare(String(b));
    });
  }

  function getActorKeys(root) {
    const r = resolveRoot(root);
    const allMenRaw = Object.keys(r?.men || {});
    const sorted = sortManKeysNumeric(allMenRaw);
    const activeMen = sorted.filter(k => !r.men[k]?.gone);
    const goneMen = sorted.filter(k => Boolean(r.men[k]?.gone));
    const allMen = [...activeMen, ...goneMen];
    return {
      activeMen,
      goneMen,
      allMen,
      allActors: ['pc', ...allMen]
    };
  }

  // ------------------------------------------
  // 1. 單對（女角 × 男方）完整雙軌分析（表：主觀非強迫 / 裏：全部實績）
  // ------------------------------------------
  function getPairSummary(root, hKey, actorId, pairCache = null) {
    const r = resolveRoot(root);
    const h = r?.heroines?.[hKey];
    if (!h) return null;
    const cacheKey = (pairCache instanceof Map) ? `${hKey}|${actorId}` : '';
    if (cacheKey && pairCache.has(cacheKey)) return pairCache.get(cacheKey);

    const curDay = Number(r.day) || 1;
    const side = h.sides?.[actorId] || {};
    const logAll = h.self?.sexlog?.all || {};
    const logAware = h.self?.sexlog?.aware || {};

    const pAll = logAll.pairs?.[actorId] || {};
    const pAware = logAware.pairs?.[actorId] || {};
    const nAll = pAll.n || {};
    const nAware = pAware.n || {};

    const recentAll = Array.isArray(pAll.recent) ? pAll.recent : [];
    const recentAware = Array.isArray(pAware.recent) ? pAware.recent : [];

    // 裏紀錄（all：實際全部）
    const sexAll = Math.max(Number(side.sex_count) || 0, Number(nAll.sex) || 0);
    const orgasmsAll = Number(nAll.orgasms) || 0;
    const creampieAll = Math.max(Number(side.creampie_count) || 0, Number(nAll.creampie) || 0);
    const creampieWantedAll = Number(nAll.creampie_wanted) || 0;
    const cheatAll = Math.max(Number(side.cheat_count) || 0, Number(nAll.cheat) || 0);
    const faintsAll = Number(side.faint_count) || 0;
    const togetherAll = Math.max(Number(side.together_count) || 0, Number(nAll.together) || 0);
    const paidAll = Number(nAll.paid) || 0;
    const forcedAll = Number(nAll.forced) || 0;
    const unawareSleep = Number(nAll.unaware_sleep) || 0;
    const unawareDrunk = Number(nAll.unaware_drunk) || 0;
    const climaxFastAll = Number(nAll.climax_fast) || 0;
    const climaxSlowAll = Number(nAll.climax_slow) || 0;
    const outsidePromisedAll = Number(nAll.outside_promised) || 0;
    const cumHoledRecent = recentAll.reduce((acc, it) => acc + (Number(it?.cum_holed) || 0), 0);
    const hypnoRecent = recentAll.reduce((acc, it) => acc + (it?.hypno ? 1 : 0), 0);
    const coercedRecent = recentAll.reduce((acc, it) => acc + (it?.coerced ? 1 : 0), 0);

    // 表紀錄（aware：女角主觀記憶）
    const sexAware = Number(nAware.sex) || 0;
    const orgasmsAware = Number(nAware.orgasms) || 0;
    const creampieAware = Number(nAware.creampie) || 0;
    const creampieWantedAware = Number(nAware.creampie_wanted) || 0;
    const cheatAware = Number(nAware.cheat) || 0;
    const forcedAware = Number(nAware.forced) || 0;
    const togetherAware = Number(nAware.together) || 0;
    const climaxFastAware = Number(nAware.climax_fast) || 0;
    const climaxSlowAware = Number(nAware.climax_slow) || 0;

    // 主觀且非強迫（voluntary：表視角效率基準；B6A-BUG-03 若存在 sexlog.aware 結構且 sexAware === 0，不回退 consensual_count 杜絕清記憶幽靈場次）
    const consensualSide = Number(side.consensual_count) || 0;
    const hasAwareLogStruct = Boolean(h.self?.sexlog && typeof h.self.sexlog.aware === 'object' && h.self.sexlog.aware !== null);
    const sexVoluntary = sexAware > 0
      ? Math.max(0, sexAware - forcedAware)
      : (hasAwareLogStruct ? 0 : consensualSide);
    const orgasmsVoluntary = sexVoluntary > 0 ? orgasmsAware : 0;

    // 非主觀與非意願獨立統計（noncon）
    const unawareSex = Math.max(
      Number(side.unaware_sex_count) || 0,
      unawareSleep + unawareDrunk,
      Math.max(0, sexAll - sexAware)
    );
    const hateSex = Number(side.hate_sex) || 0;
    const foul = Boolean(side.foul);
    const brokenPromise = Number(side.broken_promise) || 0;
    const rememberedCoercions = Number(side.remembered_coercions) || 0;
    const rel = side.relation || 'stranger';
    const isCoerced = rel === 'coerced';
    const isSubmit = rel === 'submit';
    const totalNoncon = unawareSex + forcedAll;

    // 初吻／初交／近期日期（雙軌比對）
    const kissAllObj = logAll.kisses?.[actorId] || null;
    const kissAwareObj = logAware.kisses?.[actorId] || null;
    const firstKissDayAll = Number(kissAllObj?.day) || 0;
    const firstKissDayAware = Number(kissAwareObj?.day) || 0;

    const firstSexAllObj = pAll.first_sex || null;
    const firstSexAwareObj = pAware.first_sex || null;
    const firstSexDayAll = Number(firstSexAllObj?.day) || 0;
    const firstSexDayAware = Number(firstSexAwareObj?.day) || 0;

    const lastSexDayAll = Math.max(
      Number(recentAll[0]?.day) || 0,
      Number(side.recent_sex?.day) || 0,
      firstSexDayAll
    );
    const lastSexDayAware = Math.max(
      Number(recentAware[0]?.day) || 0,
      firstSexDayAware
    );

    // 最佳滿足度（表：排除強迫／脅迫／催眠／熟睡最佳；裏：真實最佳）
    const bestAllObj = (pAll.best && Object.keys(pAll.best).length > 0) ? pAll.best : (side.best_sex || {});
    const bestAwareObj = (pAware.best && Object.keys(pAware.best).length > 0) ? pAware.best : {};
    let bestVolObj = bestAwareObj;
    if (isNonVoluntarySession(bestVolObj)) {
      const nonForcedRec = recentAware.filter(s => s && !isNonVoluntarySession(s));
      bestVolObj = nonForcedRec.sort((a, b) => (Number(b.satisfaction) || 0) - (Number(a.satisfaction) || 0))[0] || {};
    }

    const bestSatAll = Math.max(Number(bestAllObj?.satisfaction) || 0, Number(side.max_satisfaction) || 0);
    const bestPctAll = Number(bestAllObj?.pct) || 0;
    const bestDayAll = Number(bestAllObj?.day) || 0;

    const bestSatVol = sexVoluntary > 0 ? (Number(bestVolObj?.satisfaction) || 0) : 0;
    const bestPctVol = sexVoluntary > 0 ? (Number(bestVolObj?.pct) || 0) : 0;
    const bestDayVol = sexVoluntary > 0 ? (Number(bestVolObj?.day) || 0) : 0;

    // 效率與節奏指標（決策 4 + B6A-BUG-03：表視角無法拆強迫之累計指標統一以 sexAware 為分母並夾限比率 0..1；昏厥無表軌來源故回傳 null）
    const volDenom = sexAware > 0 ? sexAware : sexVoluntary;
    const hasForcedAwareSplit = Boolean(sexVoluntary > 0 && forcedAware > 0 && sexAware > sexVoluntary);
    const avgOrgasmsAll = sexAll > 0 ? round2(orgasmsAll / sexAll) : 0;
    const avgOrgasmsVol = (sexVoluntary > 0 && volDenom > 0) ? round2(orgasmsVoluntary / volDenom) : 0;
    const avgCreampieAll = sexAll > 0 ? round2(creampieAll / sexAll) : 0;
    const avgCreampieVol = (sexVoluntary > 0 && volDenom > 0) ? round2(creampieAware / volDenom) : 0;
    const avgCreampieWantedAll = sexAll > 0 ? round2(creampieWantedAll / sexAll) : 0;
    const avgCreampieWantedVol = (sexVoluntary > 0 && volDenom > 0) ? round2(creampieWantedAware / volDenom) : 0;
    const avgTogetherAll = sexAll > 0 ? round2(togetherAll / sexAll) : 0;
    const avgTogetherVol = (sexVoluntary > 0 && volDenom > 0) ? round2(togetherAware / volDenom) : 0;
    const avgFaintsAll = sexAll > 0 ? round2(faintsAll / sexAll) : 0;
    const avgFaintsVol = null;
    const creampieWantedRateAll = creampieAll > 0 ? clampRate01(creampieWantedAll / creampieAll) : 0;
    const creampieWantedRateVol = (sexVoluntary > 0 && creampieAware > 0) ? clampRate01(creampieWantedAware / creampieAware) : 0;
    const cheatRateAll = sexAll > 0 ? clampRate01(cheatAll / sexAll) : 0;
    const cheatRateVol = (sexVoluntary > 0 && volDenom > 0) ? clampRate01(cheatAware / volDenom) : 0;

    // 升溫勢頭雙軌推算（all：全部實績；voluntary：僅女角主觀自願紀錄）
    const buildMomentumTrack = (rawRecent, sexCount, firstDay, lastDay, bestSat, fallbackObj) => {
      const sessions = rawRecent
        .filter(it => it && typeof it === 'object')
        .map(it => ({
          day: Number(it.day) || 0,
          orgasms: Number(it.orgasms) || 0,
          satisfaction: Number(it.satisfaction) || 0
        }));
      const daysSince = lastDay > 0 ? Math.max(0, curDay - lastDay) : null;
      const rec3d = sessions.filter(item => item.day >= Math.max(1, curDay - 2));
      const r3Count = rec3d.length;
      const r3Capped = sessions.length >= 3 && r3Count === sessions.length && sexCount > sessions.length;
      const r3Org = rec3d.reduce((acc, it) => acc + it.orgasms, 0);
      const r3Sat = rec3d.reduce((acc, it) => Math.max(acc, it.satisfaction), 0);
      const span = (firstDay > 0 && lastDay >= firstDay)
        ? Math.max(1, lastDay - firstDay + 1)
        : 0;

      let tag = 'none';
      if (sexCount > 0) {
        if (r3Count >= 2 || (r3Count >= 1 && r3Org >= 4)) {
          tag = 'surging';
        } else if (r3Count >= 1) {
          tag = 'warming';
        } else if (daysSince !== null && daysSince >= 4 && (sexCount >= 2 || bestSat >= 150)) {
          tag = 'cooling';
        } else {
          tag = 'steady';
        }
      }

      let fallbackSession = null;
      if (sexCount > 0 && sessions.length === 0 && fallbackObj && typeof fallbackObj === 'object') {
        const fbDay = Number(fallbackObj.day) || 0;
        const fbSat = Number(fallbackObj.satisfaction) || 0;
        const fbOrg = Number(fallbackObj.orgasms) || 0;
        if (fbDay > 0 || fbSat > 0 || fbOrg > 0) {
          fallbackSession = { day: fbDay, orgasms: fbOrg, satisfaction: fbSat };
        }
      }

      return {
        tag,
        firstSexDay: firstDay,
        lastSexDay: lastDay,
        daysSinceLastSex: daysSince,
        spanDays: span,
        recent3dCount: r3Count,
        recent3dCapped: r3Capped,
        recent3dOrgasms: r3Org,
        recent3dMaxSat: r3Sat,
        recentSessions: sessions,
        fallbackSession
      };
    };

    // save_35 + save_27/36/57 實測判準：醉倒醒來轉合意留於表視角；強迫／脅迫 (coerced)／熟睡／催眠皆排除
    const recentVolRaw = sexVoluntary > 0
      ? recentAware.filter(it => it && typeof it === 'object' && !isNonVoluntarySession(it))
      : [];
    const volRecentDays = recentVolRaw
      .map(it => Number(it.day))
      .filter(d => Number.isFinite(d) && d > 0);
    const minVolRecentDay = volRecentDays.length > 0 ? Math.min(...volRecentDays) : 0;
    const maxVolRecentDay = volRecentDays.length > 0 ? Math.max(...volRecentDays) : 0;
    const firstAwareDayClean = (firstSexAwareObj && !isNonVoluntarySession(firstSexAwareObj) && Number(firstSexAwareObj.day) > 0)
      ? Number(firstSexAwareObj.day)
      : 0;
    const firstSexDayVol = sexVoluntary > 0
      ? (firstAwareDayClean || minVolRecentDay || bestDayVol || firstSexDayAware)
      : 0;
    const lastSexDayVol = sexVoluntary > 0
      ? Math.max(maxVolRecentDay, bestDayVol, firstSexDayVol)
      : 0;
    const volFallbackSource = (bestVolObj && !isNonVoluntarySession(bestVolObj) && (Number(bestVolObj.day) || Number(bestVolObj.satisfaction)))
      ? bestVolObj
      : (firstSexAwareObj && !isNonVoluntarySession(firstSexAwareObj) ? firstSexAwareObj : null);

    const momentumAll = buildMomentumTrack(recentAll, sexAll, firstSexDayAll, lastSexDayAll, bestSatAll, null);
    const momentumVol = buildMomentumTrack(recentVolRaw, sexVoluntary, firstSexDayVol, lastSexDayVol, bestSatVol, volFallbackSource);

    const manObj = actorId !== 'pc' ? r.men?.[actorId] : null;

    const summary = {
      hKey,
      actorId,
      all: {
        sex: sexAll,
        orgasms: orgasmsAll,
        creampie: creampieAll,
        creampieWanted: creampieWantedAll,
        cheat: cheatAll,
        faints: faintsAll,
        together: togetherAll,
        paid: paidAll,
        forced: forcedAll,
        climaxFast: climaxFastAll,
        climaxSlow: climaxSlowAll,
        outsidePromised: outsidePromisedAll,
        cumHoledRecent,
        bestSat: bestSatAll,
        bestPct: bestPctAll,
        bestDay: bestDayAll,
        firstSexDay: firstSexDayAll,
        lastSexDay: lastSexDayAll,
        firstKissDay: firstKissDayAll,
        avgOrgasms: avgOrgasmsAll,
        avgCreampie: avgCreampieAll,
        avgCreampieWanted: avgCreampieWantedAll,
        avgTogether: avgTogetherAll,
        avgFaints: avgFaintsAll,
        creampieWantedRate: creampieWantedRateAll,
        cheatRate: cheatRateAll,
        recentCount: recentAll.length
      },
      aware: {
        sex: sexAware,
        orgasms: orgasmsAware,
        creampie: creampieAware,
        creampieWanted: creampieWantedAware,
        cheat: cheatAware,
        forced: forcedAware,
        together: togetherAware,
        climaxFast: climaxFastAware,
        climaxSlow: climaxSlowAware,
        firstSexDay: firstSexDayAware,
        lastSexDay: lastSexDayAware,
        firstKissDay: firstKissDayAware
      },
      voluntary: {
        sex: sexVoluntary,
        awareDenom: volDenom,
        hasForcedAwareSplit,
        consensualCount: consensualSide,
        orgasms: orgasmsVoluntary,
        creampie: sexVoluntary > 0 ? creampieAware : 0,
        creampieWanted: sexVoluntary > 0 ? creampieWantedAware : 0,
        cheat: sexVoluntary > 0 ? cheatAware : 0,
        together: sexVoluntary > 0 ? togetherAware : 0,
        faints: null,
        climaxFast: climaxFastAware,
        climaxSlow: climaxSlowAware,
        bestSat: bestSatVol,
        bestPct: bestPctVol,
        bestDay: bestDayVol,
        firstSexDay: firstSexDayVol,
        lastSexDay: lastSexDayVol,
        avgOrgasms: avgOrgasmsVol,
        avgCreampie: avgCreampieVol,
        avgCreampieWanted: avgCreampieWantedVol,
        avgTogether: avgTogetherVol,
        avgFaints: avgFaintsVol,
        creampieWantedRate: creampieWantedRateVol,
        cheatRate: cheatRateVol
      },
      noncon: {
        unawareSex,
        unawareSleep,
        unawareDrunk,
        forced: forcedAll,
        hateSex,
        foul,
        brokenPromise,
        hypnoRecent,
        coercedRecent,
        rememberedCoercions,
        isCoerced,
        isSubmit,
        totalNoncon,
        hasNoncon: totalNoncon > 0 || isCoerced || isSubmit || foul || hypnoRecent > 0 || coercedRecent > 0
      },
      discrepancy: {
        firstSexMismatch: Boolean(firstSexDayAll > 0 && firstSexDayAll !== firstSexDayAware),
        firstKissMismatch: Boolean(firstKissDayAll > 0 && firstKissDayAll !== firstKissDayAware),
        sexCountGap: Math.max(0, sexAll - sexAware),
        creampieGap: Math.max(0, creampieAll - creampieAware),
        orgasmsGap: Math.max(0, orgasmsAll - orgasmsAware),
        togetherGap: Math.max(0, togetherAll - togetherAware)
      },
      momentum: {
        ...momentumAll,
        all: momentumAll,
        voluntary: momentumVol
      },
      relation: {
        relation: rel,
        isPublic: Boolean(side.is_public),
        affection: Number(side.affection ?? 0),
        manAffection: manObj ? Number(manObj.affection?.[hKey] ?? 0) : null,
        dev: Number(side.dev ?? 0),
        mood: Number(side.mood ?? 50),
        dateCount: Number(side.date_count) || 0,
        surpassCount: Number(side.surpass_count) || 0,
        how: side.how || '',
        howDay: Number(side.how_day) || 0,
        waverTo: side.waver_to || '',
        manOkLevel: actorId !== 'pc' ? String(h.sides?.pc?.man_ok?.[actorId] || '') : '',
        lendLevel: actorId !== 'pc' ? String(side.lend_level || '') : '',
        cheatOk: actorId !== 'pc' ? Boolean(h.sides?.pc?.cheat_ok?.[actorId]) : false,
        isBodyLean: h.self?.body_lean === actorId,
        isTarget: Boolean(manObj && manObj.target === hKey)
      }
    };
    if (cacheKey) pairCache.set(cacheKey, summary);
    return summary;
  }

  // ------------------------------------------
  // 2. 單女角爭奪擂台與效率對比分析（含表/裏初體驗差異）
  // ------------------------------------------
  function analyzeHeroineRivalry(root, hKey, opts = {}) {
    const r = resolveRoot(root);
    const h = r?.heroines?.[hKey];
    if (!h) return null;

    const mode = opts.mode === 'all' ? 'all' : 'voluntary';
    const { allActors } = getActorKeys(r);
    const logAll = h.self?.sexlog?.all || {};
    const logAware = h.self?.sexlog?.aware || {};

    const fkAll = logAll.first_kiss || {};
    const fkAware = logAware.first_kiss || {};
    const fsAll = logAll.first_sex || {};
    const fsAware = logAware.first_sex || {};

    const firstKiss = {
      all: {
        actor: fkAll.actor || '',
        day: Number(fkAll.day) || 0,
        room: fkAll.room || '',
        forced: Boolean(fkAll.forced),
        coerced: Boolean(fkAll.coerced),
        hypno: Boolean(fkAll.hypno),
        drunk: Boolean(fkAll.drunk),
        sleeping: Boolean(fkAll.sleeping),
        unaware: Boolean(fkAll.sleeping || fkAll.drunk)
      },
      aware: {
        actor: fkAware.actor || '',
        day: Number(fkAware.day) || 0,
        room: fkAware.room || ''
      },
      mismatch: Boolean(
        (fkAll.actor || '') !== (fkAware.actor || '') ||
        (Number(fkAll.day) || 0) !== (Number(fkAware.day) || 0)
      )
    };

    const firstSex = {
      all: {
        actor: fsAll.actor || '',
        day: Number(fsAll.day) || 0,
        room: fsAll.room || '',
        forced: Boolean(fsAll.forced),
        coerced: Boolean(fsAll.coerced),
        hypno: Boolean(fsAll.hypno),
        sleeping: Boolean(fsAll.sleeping),
        drunk: Boolean(fsAll.drunk)
      },
      aware: {
        actor: fsAware.actor || '',
        day: Number(fsAware.day) || 0,
        room: fsAware.room || '',
        forced: Boolean(fsAware.forced),
        coerced: Boolean(fsAware.coerced),
        hypno: Boolean(fsAware.hypno)
      },
      mismatch: Boolean(
        (fsAll.actor || '') !== (fsAware.actor || '') ||
        (Number(fsAll.day) || 0) !== (Number(fsAware.day) || 0)
      )
    };

    const pairCache = (opts.pairCache instanceof Map) ? opts.pairCache : createPairCache();
    const pairs = [];
    allActors.forEach(aId => {
      const ps = getPairSummary(r, hKey, aId, pairCache);
      if (!ps) return;
      const activeInvolved = ps.all.sex > 0 || ps.relation.dateCount > 0 || ps.relation.affection > 0 ||
        ps.relation.relation !== 'stranger' || ps.relation.isTarget || ps.relation.isBodyLean;
      if (activeInvolved) pairs.push(ps);
    });

    // 標註高量低效 vs 低量碾壓反差（依所選視角 mode）
    const sexOf = (p) => (mode === 'all' ? p.all.sex : p.voluntary.sex);
    const avgOf = (p) => (mode === 'all' ? p.all.avgOrgasms : p.voluntary.avgOrgasms);
    const satOf = (p) => (mode === 'all' ? p.all.bestSat : p.voluntary.bestSat);

    const activeSexPairs = pairs.filter(p => sexOf(p) > 0);
    let volLeader = null;
    let effLeader = null;
    if (activeSexPairs.length >= 2) {
      volLeader = [...activeSexPairs].sort((a, b) => sexOf(b) - sexOf(a) || avgOf(b) - avgOf(a))[0];
      const effPool = activeSexPairs.filter(p => sexOf(p) >= 2);
      const usePool = effPool.length >= 2 ? effPool : activeSexPairs;
      effLeader = [...usePool].sort((a, b) => avgOf(b) - avgOf(a) || satOf(b) - satOf(a))[0];
    }

    pairs.forEach(p => {
      p.isVolumeLeader = Boolean(volLeader && p.actorId === volLeader.actorId);
      p.isEfficiencyLeader = Boolean(effLeader && p.actorId === effLeader.actorId);
      p.contrastTag = '';
      if (volLeader && effLeader && volLeader.actorId !== effLeader.actorId) {
        const volAvg = avgOf(volLeader);
        const effAvg = avgOf(effLeader);
        const bigGap = (effAvg - volAvg) >= 1.0 && (volAvg === 0 || effAvg >= volAvg * 1.4);
        if (bigGap) {
          if (p.actorId === volLeader.actorId) p.contrastTag = 'high_vol_low_eff';
          else if (p.actorId === effLeader.actorId) p.contrastTag = 'low_vol_high_eff';
        }
      }
      p.isFirstKiss = Boolean(firstKiss.all.actor === p.actorId);
      p.isFirstSex = Boolean(firstSex.all.actor === p.actorId);
      p.isAwareFirstSex = Boolean(firstSex.aware.actor === p.actorId);
    });

    const nAll = logAll.n || {};
    const nAware = logAware.n || {};

    return {
      hKey,
      mode,
      bodyLean: h.self?.body_lean || '',
      firstKiss,
      firstSex,
      bestRecord: {
        all: logAll.best || {},
        aware: logAware.best || {}
      },
      pairs,
      totals: {
        sexAll: Number(nAll.sex) || pairs.reduce((s, p) => s + p.all.sex, 0),
        sexAware: Number(nAware.sex) || pairs.reduce((s, p) => s + p.aware.sex, 0),
        orgasmsAll: Number(nAll.orgasms) || 0,
        orgasmsAware: Number(nAware.orgasms) || 0,
        creampieAll: Number(nAll.creampie) || 0,
        creampieWanted: Number(nAll.creampie_wanted) || 0,
        cheatAll: Number(nAll.cheat) || 0,
        unawareTotal: (Number(nAll.unaware_sleep) || 0) + (Number(nAll.unaware_drunk) || 0),
        forcedTotal: Number(nAll.forced) || 0,
        dates: pairs.reduce((s, p) => s + p.relation.dateCount, 0)
      }
    };
  }

  // ------------------------------------------
  // 3. 男方競技場 2.0（統一自女角反向彙整，含總量 vs 單次實力與流派定位）
  // ------------------------------------------
  function analyzeMenArena(root, opts = {}) {
    const r = resolveRoot(root);
    if (!r?.heroines) return [];
    const includeGone = Boolean(opts.includeGone);
    const mode = opts.mode === 'all' ? 'all' : 'voluntary';

    const pairCache = (opts.pairCache instanceof Map) ? opts.pairCache : createPairCache();
    const hKeys = getHeroKeys(r);
    const { activeMen, allMen } = getActorKeys(r);
    const actorIds = ['pc', ...(includeGone ? allMen : activeMen)];

    // B6A-BUG-04（依 save_9 實測）：從 recent_log 過濾 inserted === true 彙總與 man.sexlog.acts 同口徑之動作場次
    const collectActsFromRecentLog = (recentLog) => {
      const acts = {};
      let sessions = 0;
      if (!Array.isArray(recentLog)) return { acts, sessions };
      recentLog.forEach(rec => {
        if (!rec || !rec.inserted) return;
        sessions++;
        const seen = new Set();
        (Array.isArray(rec.acts) ? rec.acts : []).forEach(act => {
          if (!act || seen.has(act)) return;
          seen.add(act);
          acts[act] = (acts[act] || 0) + 1;
        });
      });
      return { acts, sessions };
    };

    const rows = actorIds.map(actorId => {
      const isPc = actorId === 'pc';
      const manObj = !isPc ? (r.men?.[actorId] || {}) : null;

      let totalSexAll = 0;
      let totalSexAware = 0;
      let totalSexVoluntary = 0;
      let totalOrgasmsAll = 0;
      let totalOrgasmsVol = 0;
      let totalCreampieAll = 0;
      let totalCreampieVol = 0;
      let totalCreampieWantedAll = 0;
      let totalCreampieWantedVol = 0;
      let totalCheatAll = 0;
      let totalCheatVol = 0;
      let totalFaintsAll = 0;
      let totalFaintsVol = 0;
      let totalDates = 0;
      let totalUnaware = 0;
      let totalForced = 0;
      let loverCount = 0;
      let crushCount = 0;
      let bodyLeanCount = 0;
      let maxSatAll = 0;
      let maxSatVol = 0;
      let maxPctAll = 0;

      const perHeroine = {};
      const partnerEntries = [];

      hKeys.forEach(hKey => {
        const ps = getPairSummary(r, hKey, actorId, pairCache);
        if (!ps) return;
        perHeroine[hKey] = ps;

        totalSexAll += ps.all.sex;
        totalSexAware += ps.aware.sex;
        totalSexVoluntary += ps.voluntary.sex;
        totalOrgasmsAll += ps.all.orgasms;
        totalOrgasmsVol += ps.voluntary.orgasms;
        totalCreampieAll += ps.all.creampie;
        totalCreampieVol += ps.voluntary.sex > 0 ? ps.voluntary.creampie : 0;
        totalCreampieWantedAll += ps.all.creampieWanted;
        totalCreampieWantedVol += ps.voluntary.sex > 0 ? ps.voluntary.creampieWanted : 0;
        totalCheatAll += ps.all.cheat;
        totalCheatVol += ps.voluntary.sex > 0 ? ps.voluntary.cheat : 0;
        totalFaintsAll += ps.all.faints;
        if (ps.voluntary.sex > 0 && ps.voluntary.faints !== null) {
          totalFaintsVol += ps.voluntary.faints;
        }
        totalDates += ps.relation.dateCount;
        totalUnaware += ps.noncon.unawareSex;
        totalForced += ps.noncon.forced;

        if (ps.relation.relation === 'lover' || ps.relation.relation === 'wavering') loverCount++;
        if (ps.relation.relation === 'crush') crushCount++;
        if (ps.relation.isBodyLean) bodyLeanCount++;
        if (ps.all.bestSat > maxSatAll) maxSatAll = ps.all.bestSat;
        if (ps.voluntary.bestSat > maxSatVol) maxSatVol = ps.voluntary.bestSat;
        if (ps.all.bestPct > maxPctAll) maxPctAll = ps.all.bestPct;

        const modeSex = mode === 'all' ? ps.all.sex : ps.voluntary.sex;
        if (modeSex > 0) {
          partnerEntries.push({
            hKey,
            sexAll: ps.all.sex,
            sexMode: modeSex,
            avgOrgasms: mode === 'all' ? ps.all.avgOrgasms : ps.voluntary.avgOrgasms,
            maxSat: mode === 'all' ? ps.all.bestSat : ps.voluntary.bestSat,
            relation: ps.relation.relation,
            affection: ps.relation.affection,
            dev: ps.relation.dev
          });
        }
      });

      const isAll = mode === 'all';
      const totalSexMode = isAll ? totalSexAll : totalSexVoluntary;
      const totalCreampie = isAll ? totalCreampieAll : totalCreampieVol;
      const totalCreampieWanted = isAll ? totalCreampieWantedAll : totalCreampieWantedVol;
      const totalCheat = isAll ? totalCheatAll : totalCheatVol;
      // 決策 4：表視角不破梗，昏厥無表軌來源時回傳 null（UI 顯示 —）
      const totalFaints = isAll ? totalFaintsAll : null;

      const partnerCount = partnerEntries.length;
      const totalNoncon = totalUnaware + totalForced;
      const volDenomArena = totalSexAware > 0 ? totalSexAware : totalSexVoluntary;
      const avgOrgasmsAll = totalSexAll > 0 ? round2(totalOrgasmsAll / totalSexAll) : 0;
      const avgOrgasmsVol = (totalSexVoluntary > 0 && volDenomArena > 0) ? round2(totalOrgasmsVol / volDenomArena) : 0;
      const effAvg = isAll ? avgOrgasmsAll : avgOrgasmsVol;
      const effMaxSat = isAll ? maxSatAll : maxSatVol;

      // 最佳狀態對象（先看場均高潮，平手看最高滿足與次數）
      const bestPartner = partnerEntries.length > 0
        ? [...partnerEntries].sort((a, b) =>
            b.avgOrgasms - a.avgOrgasms || b.maxSat - a.maxSat || b.sexMode - a.sexMode
          )[0]
        : null;

      // 集中度（最高對象次數佔總次數比例，依所選視角計算）
      const maxSingleShare = totalSexMode > 0 && partnerEntries.length > 0
        ? Math.max(...partnerEntries.map(p => p.sexMode)) / totalSexMode
        : 0;

      // B6A-BUG-04：男房客讀 sexlog.acts；主角 pc（或無 sexlog.acts 者）改由 recent_log (inserted) 彙總同口徑場次
      let actorActs = {};
      let actorActsSessions = totalSexAll;
      if (manObj?.sexlog?.acts && Object.keys(manObj.sexlog.acts).length > 0) {
        actorActs = { ...manObj.sexlog.acts };
        actorActsSessions = Number(manObj?.sexlog?.n?.sex) || totalSexAll;
      } else {
        const rlSrc = isPc ? r.pc?.recent_log : manObj?.recent_log;
        const rlRes = collectActsFromRecentLog(rlSrc);
        actorActs = rlRes.acts;
        actorActsSessions = rlRes.sessions || totalSexAll;
      }

      return {
        actorId,
        isPc,
        gone: Boolean(manObj?.gone),
        target: manObj?.target || '',
        totalSexAll,
        totalSexAware,
        totalSexVoluntary,
        totalSexMode,
        totalOrgasmsAll,
        totalOrgasmsVol,
        totalCreampie,
        totalCreampieAll,
        totalCreampieVol,
        totalCreampieWanted,
        totalCheat,
        totalFaints,
        totalFaintsAll,
        totalDates,
        totalUnaware,
        totalForced,
        totalNoncon,
        partnerCount,
        loverCount,
        crushCount,
        bodyLeanCount,
        avgOrgasmsAll,
        avgOrgasmsVol,
        effAvg,
        maxSatAll,
        maxSatVol,
        effMaxSat,
        maxPctAll,
        maxSingleShare: round2(maxSingleShare),
        bestPartner,
        perHeroine,
        acts: actorActs,
        actsSessions: actorActsSessions,
        archetype: 'none'
      };
    });

    // 流派定位判定（依目前視角判定；主觀意願模式下不揭露暗中偷襲派，切至全部實績才翻牌）
    const activeSexRows = rows.filter(x => x.totalSexMode >= 3);
    const topAvg = activeSexRows.reduce((m, x) => Math.max(m, x.effAvg), 0);

    rows.forEach(row => {
      if (row.totalSexMode < 3) {
        row.archetype = 'none';
        return;
      }
      if (mode === 'all' && row.totalNoncon / Math.max(1, row.totalSexAll) >= 0.4) {
        row.archetype = 'stealth';
      } else if (row.effAvg >= 2.5 || (topAvg >= 1.8 && row.effAvg >= topAvg * 0.92 && row.effMaxSat >= 160)) {
        row.archetype = 'quality';
      } else if (row.partnerCount >= 3 && row.totalSexMode >= 8) {
        row.archetype = 'volume';
      } else if ((row.maxSingleShare >= 0.65 || row.partnerCount <= 2) && (row.loverCount >= 1 || (mode === 'all' && row.bodyLeanCount >= 1))) {
        row.archetype = 'devoted';
      } else {
        row.archetype = 'balanced';
      }
    });

    return rows;
  }

  // ------------------------------------------
  // 4. 血統版圖與懷孕預測（pregnancy × danger_log 雙層 ±3 日窗口，含 inside/outside 候選與排卵藥 normal 日承接）
  // ------------------------------------------
  function analyzePregnancyAndBloodline(root) {
    const r = resolveRoot(root);
    if (!r?.heroines) return null;

    const curDay = Number(r.day) || 1;
    const hKeys = getHeroKeys(r);
    const drugLog = Array.isArray(r.pc?.drug_log) ? r.pc.drug_log : [];

    const pregnantHeroines = [];
    const atRiskHeroines = [];
    const druggedCalmHeroines = [];
    const perHeroine = {};
    const childrenByFather = {};
    const childrenByMother = {};
    const dangerActivity7d = {};
    const dangerActivityAll = {};
    let totalChildren = 0;
    let mismatchAlertCount = 0;

    const touchAct = (map, actorId, hKey, isAware) => {
      if (!actorId) return;
      if (!map[actorId]) map[actorId] = { actorId, count: 0, awareCount: 0, unawareCount: 0, heroines: [] };
      map[actorId].count++;
      if (isAware) map[actorId].awareCount++;
      else map[actorId].unawareCount++;
      if (!map[actorId].heroines.includes(hKey)) map[actorId].heroines.push(hKey);
    };

    hKeys.forEach(hKey => {
      const h = r.heroines[hKey];
      const self = h.self || {};
      const preg = self.pregnancy || {};
      const nc = h.pack?.noncon || {};
      const dlog = Array.isArray(self.danger_log) ? self.danger_log : [];
      const activeDrugs = Array.isArray(self.drugs) ? self.drugs.filter(Boolean) : [];
      const hasOvul = activeDrugs.includes('ovul');
      const hasAphro = activeDrugs.includes('aphro');

      const days = Number(preg.days) || 0;
      const conceivedDay = Number(preg.conceived_day) || 0;
      const by = preg.by || '';
      const believes = preg.believes || '';
      const raisedBy = preg.raised_by || '';
      const known = Boolean(preg.known);
      const isPreg = days > 0 || Boolean(by);
      const bdInfo = (typeof getHeroineBirthDaysInfo === 'function')
        ? getHeroineBirthDaysInfo(h)
        : (() => {
            const rawBd = Number(self.birth_days);
            const bd = (self.birth_days !== undefined && self.birth_days !== null && self.birth_days !== '' && Number.isFinite(rawBd) && rawBd > 0)
              ? Math.round(rawBd)
              : 14;
            return { birthDays: bd, awareDay: Math.max(1, Math.ceil(bd / 2)) };
          })();
      const birthDays = bdInfo.birthDays;
      const awareDay = bdInfo.awareDay;
      const hasBelly = Boolean(isPreg && (known || days >= awareDay));

      // 全生涯危險日內射統計
      dlog.forEach(dl => {
        if (dl?.way === 'inside' && dl.actor) {
          touchAct(dangerActivityAll, dl.actor, hKey, Boolean(dl.aware));
        }
      });

      // 子嗣血統歸戶（含母方認知生父 believes 比對）
      const children = Array.isArray(self.children) ? self.children : [];
      children.forEach(c => {
        totalChildren++;
        const f = c.father || 'unknown';
        const cBel = c.believes || '';
        const cMismatch = Boolean(
          f !== 'unknown' && cBel && (cBel === 'unknown' || cBel !== f)
        );
        if (!childrenByFather[f]) childrenByFather[f] = [];
        const childEntry = {
          hKey,
          day: Number(c.day) || 0,
          father: f,
          believes: cBel,
          mismatch: cMismatch,
          raisedBy: c.raised_by || ''
        };
        childrenByFather[f].push(childEntry);
        if (!childrenByMother[hKey]) childrenByMother[hKey] = [];
        childrenByMother[hKey].push(childEntry);
      });

      let primaryWindowLogs = [];
      let secondaryWindowLogs = [];
      let normalDayInsideLogs = [];
      let unawareWindowLogs = [];
      let predictedPrimary = [];
      let predictedSecondary = [];
      let predictionStatus = 'none'; // 'known_match' | 'known_mismatch' | 'likely_match' | 'likely_mismatch' | 'likely_ambiguous' | 'likely_unknown'
      let recent7dInsideLogs = [];
      let ovulAssisted = false;

      if (isPreg) {
        // 實測確認（save_35/53/57/60）：cDay ± 4 不進候選，且 way === 'outside' 與 'inside' 皆進第 7 天候選、'condom' 排除
        const hasConceivedDay = preg.conceived_day !== undefined && preg.conceived_day !== null && (conceivedDay !== 0 || days > 0);
        const winStart = hasConceivedDay ? (conceivedDay - 3) : Math.max(1, curDay - 3);
        const winEnd = hasConceivedDay ? Math.min(curDay, conceivedDay + 3) : curDay;

        // 檢查受孕當日或近 1 日是否有投餵排卵藥紀錄
        const ovulLoggedOnConceive = hasConceivedDay && drugLog.some(d =>
          d && d.id === hKey && d.drug === 'ovul' && Math.abs((Number(d.day) || 0) - conceivedDay) <= 1
        );

        dlog.forEach(dl => {
          if (!dl || !dl.actor) return;
          const isInside = dl.way === 'inside';
          const isOutside = dl.way === 'outside';
          if (!isInside && !isOutside) return;
          const d = Number(dl.day);
          if (!Number.isFinite(d) || d < winStart || d > winEnd) return;
          if (isInside) {
            touchAct(dangerActivity7d, dl.actor, hKey, Boolean(dl.aware));
          }

          if (dl.aware) {
            const isDangerBelieved = dl.believed === 'danger';
            if (hasConceivedDay && d === conceivedDay) {
              // 實測確認：受孕日當日有意識之內射與無套外射（含排卵藥下 believed: "normal"）皆會納入第 7 天察覺生父候選
              primaryWindowLogs.push(dl);
              if (!isDangerBelieved) {
                normalDayInsideLogs.push(dl);
                ovulAssisted = true;
              }
            } else if (isDangerBelieved) {
              secondaryWindowLogs.push(dl);
            } else {
              normalDayInsideLogs.push(dl);
            }
          } else if (isInside) {
            unawareWindowLogs.push(dl);
          }
        });

        if (ovulLoggedOnConceive || (hasOvul && conceivedDay === curDay)) {
          ovulAssisted = true;
        }
        // 若窗口內無 danger 日自覺紀錄，改由非危險日有意識內射（如排卵藥受孕）承接次要候選
        if (primaryWindowLogs.length === 0 && secondaryWindowLogs.length === 0 && normalDayInsideLogs.length > 0) {
          secondaryWindowLogs = [...normalDayInsideLogs];
          ovulAssisted = true;
        }

        predictedPrimary = [...new Set(primaryWindowLogs.map(x => x.actor))];
        predictedSecondary = [...new Set(secondaryWindowLogs.map(x => x.actor))].filter(a => !predictedPrimary.includes(a));

        if (known) {
          // B6A-BUG-02：known === true 且 by 非空時，believes 為空／unknown 或 !== by 皆判異常並計入警示
          const isKnownAnomaly = Boolean(by && (!believes || believes === 'unknown' || believes !== by));
          predictionStatus = isKnownAnomaly ? 'known_mismatch' : 'known_match';
          if (isKnownAnomaly) mismatchAlertCount++;
        } else {
          if (predictedPrimary.length > 0) {
            if (by && !predictedPrimary.includes(by)) {
              predictionStatus = 'likely_mismatch';
              mismatchAlertCount++;
            } else if (predictedPrimary.length >= 2) {
              predictionStatus = 'likely_ambiguous';
            } else {
              predictionStatus = 'likely_match';
            }
          } else if (predictedSecondary.length > 0) {
            if (by && !predictedSecondary.includes(by)) {
              predictionStatus = 'likely_mismatch';
              mismatchAlertCount++;
            } else if (predictedSecondary.length >= 2) {
              predictionStatus = 'likely_ambiguous';
            } else {
              predictionStatus = 'likely_match';
            }
          } else {
            predictionStatus = 'likely_unknown';
            if (by) mismatchAlertCount++;
          }
        }
      } else {
        const minDay = Math.max(1, curDay - 7);
        recent7dInsideLogs = dlog.filter(dl => dl?.way === 'inside' && dl.actor && (Number(dl.day) || 0) >= minDay);
        recent7dInsideLogs.forEach(dl => {
          touchAct(dangerActivity7d, dl.actor, hKey, Boolean(dl.aware));
        });
      }

      const info = {
        hKey,
        isPreg,
        days,
        birthDays,
        awareDay,
        hasBelly,
        conceivedDay,
        conceivedHow: preg.conceived_how || '',
        known,
        knownDay: Number(preg.known_day) || 0,
        alone: Boolean(preg.alone),
        reveal: Boolean(preg.reveal),
        told: Boolean(preg.told),
        thought: Boolean(preg.thought),
        denied: Boolean(preg.denied),
        puzzled: Boolean(preg.puzzled),
        by,
        believes,
        raisedBy,
        candidates: Array.isArray(preg.candidates) ? [...preg.candidates] : [],
        forced: Boolean(preg.forced),
        awareForced: Boolean(preg.aware_forced),
        manAcceptsChild: Boolean(preg.man_accepts_child),
        manLover: (preg.man_lover && typeof preg.man_lover === 'object' && preg.man_lover.man)
          ? {
              man: String(preg.man_lover.man),
              case: String(preg.man_lover.case || ''),
              done: Boolean(preg.man_lover.done),
              hide: Boolean(preg.man_lover.hide)
            }
          : null,
        pregEnded: Number(nc.preg_ended) || 0,
        pregEndedDay: Number(nc.preg_ended_day) || 0,
        childrenCount: children.length,
        activeDrugs,
        hasOvul,
        hasAphro,
        ovulAssisted,
        primaryWindowLogs,
        secondaryWindowLogs,
        normalDayInsideLogs,
        unawareWindowLogs,
        predictedPrimary,
        predictedSecondary,
        predictionStatus,
        recent7dInsideLogs
      };

      perHeroine[hKey] = info;
      if (isPreg) pregnantHeroines.push(info);
      else if (recent7dInsideLogs.length > 0) atRiskHeroines.push(info);
      else if (hasOvul || hasAphro) druggedCalmHeroines.push(info);
    });

    pregnantHeroines.sort((a, b) => b.days - a.days);
    atRiskHeroines.sort((a, b) => b.recent7dInsideLogs.length - a.recent7dInsideLogs.length);

    return {
      curDay,
      perHeroine,
      pregnantHeroines,
      atRiskHeroines,
      druggedCalmHeroines,
      dangerActivity7d,
      dangerActivityAll,
      childrenByFather,
      childrenByMother,
      pregCount: pregnantHeroines.length,
      totalChildren,
      mismatchAlertCount
    };
  }


  // ------------------------------------------
  // 4.5 危險日避孕習慣與致孕風險統計（雙模式：既有危險日紀錄 ⇄ 全場潛在高危預警，整合週期公式、用藥、催眠、強精、出借與房客主動性）
  // ------------------------------------------
  function analyzeDangerBehavior(root, opts = {}) {
    const r = resolveRoot(root);
    if (!r?.heroines) {
      return {
        scope: '7d',
        actorProfiles: [],
        riskPairs: [],
        potentialRiskPairs: []
      };
    }

    const scope = opts.scope === 'all' ? 'all' : '7d';
    const curDay = Number(r.day) || 1;
    const hKeys = getHeroKeys(r);
    const { activeMen } = getActorKeys(r);
    const activeActors = ['pc', ...activeMen];

    const fertWeight = { certain: 4, high: 3, normal: 2, low: 1, off: 0 };
    const fertScoreMap = { certain: 28, high: 18, normal: 8, low: 2, off: 0 };
    const cycleTarget = (typeof getEffectiveDangerCycleTarget === 'function' && typeof saveData !== 'undefined' && r === saveData)
      ? getEffectiveDangerCycleTarget()
      : 3;

    // 實測鎖定：pc.talents 與 men.*.talents 共用格式且 potent 對主角即時生效
    const hasActorTalent = (actorId, tid) => {
      const t = actorId === 'pc' ? (r.pc?.talents || []) : (r.men?.[actorId]?.talents || []);
      return Array.isArray(t) && t.some(x => x?.id === tid);
    };
    const hasManOnlyTalent = (actorId, tid) => (actorId === 'pc' ? false : hasActorTalent(actorId, tid));
    // 當日強精劑（stamina_day === curDay）：射精量 +5 且實戰尺寸臨時 +1 級（主角與房客通用）
    const hasStaminaBoost = (actorId) => {
      const obj = actorId === 'pc' ? r.pc : r.men?.[actorId];
      if (!obj || obj.stamina_day === undefined || obj.stamina_day === null || obj.stamina_day === '') return false;
      return Number(obj.stamina_day) === curDay;
    };
    // B6A-BUG-04：合併 actor.recent_log 與全女角 sexlog.all.pairs[actorId].recent 互補彙總（同場次去重不重複計）
    const getHoledRecentForActor = (actorId) => {
      const bySession = new Map();
      const addEntry = (key, val) => {
        const n = Number(val) || 0;
        if (n <= 0) return;
        const prev = bySession.get(key) || 0;
        if (n > prev) bySession.set(key, n);
      };
      const rl = actorId === 'pc' ? (r.pc?.recent_log || []) : (r.men?.[actorId]?.recent_log || []);
      if (Array.isArray(rl)) {
        rl.forEach((it, idx) => {
          const n = Number(it?.cum_holed) || 0;
          if (n <= 0) return;
          const k = it.heroine ? `${it.heroine}|${Number(it.day) || 0}|${Number(it.slot) || 0}` : `__rl_${idx}`;
          addEntry(k, n);
        });
      }
      hKeys.forEach(hk => {
        const pRecent = r.heroines?.[hk]?.self?.sexlog?.all?.pairs?.[actorId]?.recent;
        if (!Array.isArray(pRecent)) return;
        pRecent.forEach(it => {
          const n = Number(it?.cum_holed) || 0;
          if (n <= 0) return;
          const k = `${hk}|${Number(it.day) || 0}|${Number(it.slot) || 0}`;
          addEntry(k, n);
        });
      });
      let total = 0;
      bySession.forEach(v => { total += v; });
      return total;
    };

    const actorMap = {};
    const pairMap = {};

    const ensureActor = (actorId) => {
      if (!actorMap[actorId]) {
        actorMap[actorId] = {
          actorId,
          potent: hasActorTalent(actorId, 'potent'),
          staminaBoost: hasStaminaBoost(actorId),
          holedRecent: getHoledRecentForActor(actorId),
          outsidePromisedTotal: 0,
          total: 0,
          inside: 0,
          outside: 0,
          condom: 0,
          unawareInside: 0,
          nonLoverInside: 0,
          insideByHeroine: {},
          outsideByHeroine: {},
          condomByHeroine: {},
          behaviorTag: 'mixed'
        };
      }
      return actorMap[actorId];
    };

    const buildHeroineEnv = (hKey) => {
      const h = r.heroines[hKey];
      const self = h.self || {};
      const preg = self.pregnancy || {};
      const nc = h.pack?.noncon || {};
      const perception = (nc.perception && typeof nc.perception === 'object') ? nc.perception : {};
      const drugs = Array.isArray(self.drugs) ? self.drugs.filter(Boolean) : [];
      const tSet = new Set((h.talents || []).map(t => t?.id).filter(Boolean));
      const pregDays = Number(preg.days) || 0;
      const isPreg = pregDays > 0 || Boolean(preg.by);
      const hasPhase = self.cycle_phase !== undefined && self.cycle_phase !== null && self.cycle_phase !== '';
      const dangerRemDays = hasPhase
        ? ((((cycleTarget - (curDay + (Number(self.cycle_phase) || 0))) % 4) + 4) % 4)
        : null;
      const napToday = Number(nc.nap_day) === curDay;

      // 彙整任一在場房客是否對主角授與 lend_level（「讓我抱你女友」）
      let pcLendLevel = '';
      const lendRank = { oral: 1, condom: 2, all: 3 };
      Object.entries(h.sides || {}).forEach(([ak, sObj]) => {
        if (ak === 'pc' || !sObj?.lend_level) return;
        const lv = String(sObj.lend_level);
        if ((lendRank[lv] || 0) > (lendRank[pcLendLevel] || 0)) pcLendLevel = lv;
      });

      return {
        h,
        self,
        preg,
        isPreg,
        fertility: self.fertility || 'normal',
        dangerRemDays,
        isDangerToday: dangerRemDays === 0,
        isDangerTomorrow: dangerRemDays === 1,
        drugs,
        hasOvul: drugs.includes('ovul'),
        hasAphro: drugs.includes('aphro'),
        sleepDrug: Boolean(nc.sleep_drug || self.sleep_drug || napToday),
        napToday,
        isHypno: Boolean(nc.hypno),
        hypnoDepth: Number(nc.depth) || 0,
        suggestions: Array.isArray(nc.suggestions) ? nc.suggestions.slice() : [],
        perception,
        percCycleSafe: Boolean(perception.cycle_safe),
        percInnocent: Boolean(perception.innocent),
        pcLendLevel,
        lust: Number(self.lust ?? 0),
        drunk: Number(self.drunk ?? 0),
        chastity: h.traits?.chastity || '',
        hasCreampieLover: tSet.has('creampie_lover'),
        hasDangerHeat: tSet.has('danger_heat')
      };
    };

    const heroEnvMap = {};
    hKeys.forEach(hKey => { heroEnvMap[hKey] = buildHeroineEnv(hKey); });

    const createPairRecord = (hKey, actorId) => {
      const env = heroEnvMap[hKey];
      const side = env.h.sides?.[actorId] || {};
      const rel = side.relation || 'stranger';
      const isNonLover = rel !== 'lover' && rel !== 'wavering';
      const isPregByThis = env.isPreg && env.preg.by === actorId;
      const isPc = actorId === 'pc';
      const manObj = !isPc ? (r.men?.[actorId] || null) : null;
      const pairsAll = env.self.sexlog?.all?.pairs || {};
      const pairN = pairsAll[actorId]?.n || {};
      const pairRecent = Array.isArray(pairsAll[actorId]?.recent) ? pairsAll[actorId].recent : [];
      const pairHoled = pairRecent.reduce((s, it) => s + (Number(it?.cum_holed) || 0), 0);
      const rawInit = manObj?.initiative;
      const isInitiativeOff = Boolean(!isPc && rawInit !== undefined && rawInit !== null && rawInit !== '' && Number(rawInit) <= -1);
      const isNumbedToday = Boolean(!isPc && manObj && Number(manObj.numbed_day) === curDay);
      const isGaveUp = Boolean(!isPc && manObj?.gave_up);
      const isHandsOff = Boolean(!isPc && manObj?.hands_off?.id === hKey && (Number(manObj.hands_off.days) || 0) > 0);
      const manNc = !isPc ? (manObj?.pack?.noncon || {}) : {};
      const manNcSugs = Array.isArray(manNc.suggestions) ? manNc.suggestions : [];
      const manHypnoHandsOff = Boolean(!isPc && manNcSugs.includes('hands_off'));
      const manHeldHandsOff = Boolean(!isPc && manNc.held_hands_off === hKey);
      const manSteerTarget = Boolean(
        !isPc && (
          (manObj?.steer?.id === hKey && (Number(manObj.steer.days) || 0) > 0) ||
          manNc.held_steer === hKey
        )
      );
      const sugList = env.suggestions || [];
      const sugCreampieOk = sugList.includes('creampie_ok');
      const sugPersona = sugList.includes('persona');
      const sugRoutine = isPc ? sugList.includes('routine_pc') : sugList.includes(`routine_man:${actorId}`);
      const sugSeek = isPc
        ? (sugList.includes('seek_pc') || sugList.includes('obey_pc'))
        : sugList.includes(`seek_man:${actorId}`);
      const sugAvoid = Boolean(!isPc && sugList.includes(`avoid_man:${actorId}`));
      const percRel = String(env.perception[`relation_${actorId}`] || '');
      const percLover = percRel === 'lover';
      const manOkLevel = !isPc ? String(env.h.sides?.pc?.man_ok?.[actorId] || '') : '';
      const loanPermLevel = !isPc ? manOkLevel : env.pcLendLevel;

      return {
        hKey,
        actorId,
        isPc,
        fertility: env.fertility,
        fertRank: fertWeight[env.fertility] ?? 2,
        dangerRemDays: env.dangerRemDays,
        isDangerToday: env.isDangerToday,
        isDangerTomorrow: env.isDangerTomorrow,
        isPreg: env.isPreg,
        isPregByThis,
        relation: rel,
        isNonLover,
        affection: Number(side.affection ?? 0),
        dev: Number(side.dev ?? 0),
        sexAll: Math.max(Number(side.sex_count) || 0, Number(pairN.sex) || 0),
        dateCount: Number(side.date_count) || 0,
        isTarget: Boolean(manObj && manObj.target === hKey),
        // 女方即時用藥、催眠與狀態
        drugs: [...env.drugs],
        hasOvul: env.hasOvul,
        hasAphro: env.hasAphro,
        sleepDrug: env.sleepDrug,
        isHypno: env.isHypno,
        sugCreampieOk,
        sugPersona,
        sugRoutine,
        sugSeek,
        sugAvoid,
        percCycleSafe: env.percCycleSafe,
        percInnocent: env.percInnocent,
        percRel,
        percLover,
        loanPermLevel,
        lust: env.lust,
        drunk: env.drunk,
        chastity: env.chastity,
        hasCreampieLover: env.hasCreampieLover,
        hasDangerHeat: env.hasDangerHeat,
        // 男方生理、強精與主動性（主角僅套用通用天賦與強精，不套用 NPC 性格軸）
        potent: hasActorTalent(actorId, 'potent'),
        staminaBoost: hasStaminaBoost(actorId),
        roughness: !isPc ? (manObj?.axes?.roughness || '') : '',
        approach: !isPc ? (manObj?.axes?.approach || '') : '',
        hasNightRaid: hasManOnlyTalent(actorId, 'night_raid'),
        hasPlyDrink: hasManOnlyTalent(actorId, 'ply_drink'),
        isInitiativeOff,
        isNumbedToday,
        isGaveUp,
        isHandsOff,
        manHypnoHandsOff,
        manHeldHandsOff,
        manSteerTarget,
        holedRecent: pairHoled > 0 ? pairHoled : getHoledRecentForActor(actorId),
        // 危險日實績計數
        total: 0,
        inside: 0,
        outside: 0,
        condom: 0,
        unawareInside: 0,
        outsidePromised: Number(pairN.outside_promised) || 0,
        riskScore: 0,
        riskTier: 'low',
        factors: []
      };
    };

    const ensurePair = (hKey, actorId) => {
      const pk = `${hKey}|${actorId}`;
      if (!pairMap[pk]) pairMap[pk] = createPairRecord(hKey, actorId);
      return pairMap[pk];
    };

    hKeys.forEach(hKey => {
      const env = heroEnvMap[hKey];
      const dlog = Array.isArray(env.self.danger_log) ? env.self.danger_log : [];
      const cDay = Number(env.preg.conceived_day) || 0;

      const winStart = env.isPreg
        ? (cDay > 0 ? Math.max(1, cDay - 7) : Math.max(1, curDay - 7))
        : Math.max(1, curDay - 7);
      const winEnd = env.isPreg && cDay > 0 ? cDay : curDay;

      // 統計 outside_promised（全生涯對象統計）
      const pairsAll = env.self.sexlog?.all?.pairs || {};
      Object.entries(pairsAll).forEach(([aId, pObj]) => {
        const op = Number(pObj?.n?.outside_promised) || 0;
        if (op > 0) {
          const ap = ensureActor(aId);
          ap.outsidePromisedTotal += op;
        }
      });

      dlog.forEach(dl => {
        if (!dl || !dl.actor) return;
        const d = Number(dl.day) || 0;
        if (scope === '7d' && (d < winStart || d > winEnd)) return;

        const aId = dl.actor;
        const way = dl.way || '';
        const aware = Boolean(dl.aware);
        const rel = env.h.sides?.[aId]?.relation || 'stranger';
        const isNonLover = rel !== 'lover' && rel !== 'wavering';

        const ap = ensureActor(aId);
        const pr = ensurePair(hKey, aId);

        ap.total++;
        pr.total++;

        if (way === 'inside') {
          ap.inside++;
          pr.inside++;
          if (!aware) {
            ap.unawareInside++;
            pr.unawareInside++;
          }
          if (isNonLover) ap.nonLoverInside++;
          if (!ap.insideByHeroine[hKey]) {
            ap.insideByHeroine[hKey] = { hKey, count: 0, unaware: 0, rel, isNonLover, fertility: env.fertility };
          }
          ap.insideByHeroine[hKey].count++;
          if (!aware) ap.insideByHeroine[hKey].unaware++;
        } else if (way === 'outside') {
          ap.outside++;
          pr.outside++;
          ap.outsideByHeroine[hKey] = (ap.outsideByHeroine[hKey] || 0) + 1;
        } else if (way === 'condom') {
          ap.condom++;
          pr.condom++;
          ap.condomByHeroine[hKey] = (ap.condomByHeroine[hKey] || 0) + 1;
        }
      });
    });

    // 透明化定性風險評估（整合受孕體質、多重用藥、女角開發防線、男方玩法與實際紀錄）
    const evaluatePairRisk = (pr, isPotentialMode) => {
      const out = { ...pr, factors: [] };
      if (out.fertility === 'off') {
        out.riskScore = 0;
        out.riskTier = 'off';
        return out;
      }

      let sc = 0;
      const pushFactor = (code, delta, cat, params = null) => {
        sc += delta;
        out.factors.push({
          code,
          delta,
          polarity: delta < 0 ? 'neg' : 'pos',
          cat,
          params
        });
      };

      // 1. 基礎生理條件、週期危險日與強精加成
      sc += fertScoreMap[out.fertility] ?? 8;
      if (out.fertility === 'certain' || out.fertility === 'high') {
        out.factors.push({ code: `fert_${out.fertility}`, delta: fertScoreMap[out.fertility], polarity: 'pos', cat: 'bio', params: null });
      }
      if (isPotentialMode) {
        if (out.isDangerToday) pushFactor('danger_today', 22, 'bio');
        else if (out.isDangerTomorrow) pushFactor('danger_soon', 8, 'bio');
        else if (out.dangerRemDays !== null && out.dangerRemDays >= 2 && !out.hasOvul) {
          pushFactor('safe_day', -16, 'bio', { d: out.dangerRemDays });
        }
      }
      if (out.potent) pushFactor('potent', 18, 'bio');
      if (out.staminaBoost) pushFactor('stamina_boost', 16, 'bio');

      // 2. 即時用藥與催眠狀態（支援排卵藥／春藥／催眠認知與 19 項永久暗示疊加）
      if (out.hasOvul) pushFactor('ovul', 26, 'drug');
      if (out.hasAphro) pushFactor('aphro', 14, 'drug');
      if (out.sleepDrug) pushFactor('sleep_drug', 16, 'drug');
      if (out.isHypno) pushFactor('hypno_active', 24, 'drug');
      if (out.sugCreampieOk) pushFactor('sug_creampie_ok', 22, 'drug');
      if (out.sugPersona) pushFactor('sug_persona', 20, 'drug');
      if (out.sugRoutine) pushFactor('sug_routine', 14, 'drug');
      if (out.sugSeek) pushFactor('sug_seek', 10, 'drug');
      if (out.sugAvoid) pushFactor('sug_avoid', -18, 'drug');
      if (out.percCycleSafe) pushFactor('perc_cycle_safe', 16, 'drug');
      if (out.percInnocent) pushFactor('perc_innocent', 14, 'drug');

      // 3. 女方防線狀態與出借許可
      if (out.dev >= 80) pushFactor('dev_full', 22, 'defense');
      else if (out.dev >= 50) pushFactor('dev_mid', 12, 'defense');
      if (out.affection >= 60 && out.relation !== 'hate') pushFactor('aff_high', 8, 'defense');
      if (out.lust >= 70) pushFactor('lust_high', 10, 'defense');
      if (out.drunk >= 2) pushFactor('drunk', 12, 'defense');
      if (out.hasCreampieLover) pushFactor('creampie_lover', 16, 'defense');
      if (out.hasDangerHeat) {
        const heatDelta = (!isPotentialMode || out.isDangerToday || out.isDangerTomorrow) ? 12 : 4;
        pushFactor('danger_heat', heatDelta, 'defense');
      }
      if (out.chastity === 'anyone' || out.chastity === 'loose' || out.chastity === 'easy') {
        pushFactor('chastity_easy', out.chastity === 'anyone' ? 12 : 8, 'defense');
      }
      if (out.percLover && out.isNonLover) pushFactor('perc_lover', 14, 'defense');
      if (out.loanPermLevel === 'all') pushFactor('loan_all', 16, 'defense');
      else if (out.loanPermLevel === 'condom') pushFactor('loan_condom', -6, 'defense');
      else if (out.loanPermLevel === 'oral') pushFactor('loan_oral', -12, 'defense');
      if ((out.chastity === 'lover_only' || out.chastity === 'cautious') && out.isNonLover && out.dev < 50 && !out.sleepDrug && !out.isHypno && !out.sugPersona && !out.sugRoutine && !out.sugCreampieOk && !out.percLover && out.loanPermLevel !== 'all') {
        pushFactor('chastity_guard', out.chastity === 'cautious' ? -18 : -14, 'defense');
      }

      // 4. 男方越界傾向、主動性停機與緩衝（僅 NPC 房客套用性格軸；主角留白）
      if (!out.isPc) {
        if (isPotentialMode && out.isInitiativeOff) {
          pushFactor('init_off', -50, 'actor');
        } else {
          if (out.roughness === 'rough') pushFactor('rough', 14, 'actor');
          else if (out.roughness === 'gentle') pushFactor('gentle', -12, 'actor');
          if (out.approach === 'body') pushFactor('body_approach', 6, 'actor');
          else if (out.approach === 'force') pushFactor('force_approach', 16, 'actor');
          else if (out.approach === 'threat') pushFactor('threat_approach', 12, 'actor');
          if (out.hasNightRaid) pushFactor('night_raid', 12, 'actor');
          if (out.hasPlyDrink) pushFactor('ply_drink', 8, 'actor');
        }
        if (isPotentialMode && out.manSteerTarget) pushFactor('man_steer', 14, 'actor');
        if (isPotentialMode && out.isNumbedToday) pushFactor('man_numbed', -35, 'actor');
        if (isPotentialMode && out.isGaveUp) pushFactor('man_gave_up', -24, 'actor');
        if (isPotentialMode && out.isHandsOff) pushFactor('man_hands_off', -22, 'actor');
        if (isPotentialMode && out.manHypnoHandsOff) pushFactor('man_hypno_hands_off', -26, 'actor');
        if (isPotentialMode && out.manHeldHandsOff) pushFactor('man_held_hands_off', -22, 'actor');
      }
      if (out.holedRecent > 0) pushFactor('holed', 14, 'actor');

      // 5. 既有危險日實績與關係風險
      if (out.inside > 0) {
        pushFactor('raw_in', Math.min(4, out.inside) * 10, 'act', { n: out.inside });
        if (out.unawareInside > 0) pushFactor('unaware_in', 18, 'act', { u: out.unawareInside });
        if (out.isNonLover) pushFactor('nonlover', 8, 'act');
      } else if (out.total > 0) {
        if (out.outside > 0) pushFactor('outside_only', -6, 'act');
        else if (out.condom > 0) pushFactor('condom_only', -14, 'act');
      } else if (isPotentialMode && out.isNonLover && !out.isInitiativeOff && (out.dev >= 50 || out.approach === 'force' || out.approach === 'threat' || out.hasNightRaid || out.hasOvul || out.isHypno)) {
        pushFactor('nonlover', 6, 'act');
      }

      out.riskScore = Math.max(0, sc);

      if (!isPotentialMode) {
        if (out.inside > 0 && (out.riskScore >= 96 || (out.fertility === 'certain' && out.riskScore >= 72) || (out.hasOvul && out.riskScore >= 72))) {
          out.riskTier = 'extreme';
        } else if ((out.inside > 0 && out.riskScore >= 64) || out.unawareInside > 0 || (out.inside > 0 && out.fertility === 'certain')) {
          out.riskTier = 'high';
        } else if (out.inside > 0 || out.riskScore >= 58) {
          out.riskTier = 'mid';
        } else {
          out.riskTier = 'low';
        }
      } else {
        if (out.isInitiativeOff && out.inside === 0) {
          out.riskTier = 'low';
        } else if (out.riskScore >= 86 || (out.hasOvul && out.riskScore >= 64) || (out.isDangerToday && out.riskScore >= 76)) {
          out.riskTier = 'extreme';
        } else if (out.riskScore >= 60) {
          out.riskTier = 'high';
        } else if (out.riskScore >= 36) {
          out.riskTier = 'mid';
        } else {
          out.riskTier = 'low';
        }
      }

      return out;
    };

    // 1. 只保留有危險日紀錄的男方並貼行為判讀標籤
    const actorProfiles = Object.values(actorMap)
      .filter(ap => ap.total > 0)
      .map(ap => {
        const insideShare = ap.total > 0 ? ap.inside / ap.total : 0;
        const safeShare = ap.total > 0 ? (ap.outside + ap.condom) / ap.total : 0;
        if (ap.unawareInside > 0) ap.behaviorTag = 'unaware_risk';
        else if (ap.nonLoverInside > 0) ap.behaviorTag = 'nonlover_risk';
        else if (ap.inside >= 2 && insideShare >= 0.7) ap.behaviorTag = 'raw_inside';
        else if (ap.inside === 0 && ap.condom >= ap.outside && ap.condom > 0) ap.behaviorTag = 'condom_pref';
        else if (ap.inside === 0 && ap.outside > 0) ap.behaviorTag = 'pullout_pref';
        else if (safeShare >= 0.5) ap.behaviorTag = 'cautious';
        else ap.behaviorTag = 'mixed';
        ap.insideRate = round2(insideShare);
        ap.condomRate = round2(ap.total > 0 ? ap.condom / ap.total : 0);
        return ap;
      })
      .sort((a, b) =>
        b.inside - a.inside ||
        b.unawareInside - a.unawareInside ||
        b.total - a.total
      );

    // 2. 既有危險日紀錄配對排行（logged）
    const riskPairs = Object.values(pairMap)
      .filter(pr => pr.total > 0)
      .map(pr => evaluatePairRisk(pr, false))
      .sort((a, b) =>
        b.riskScore - a.riskScore ||
        b.inside - a.inside ||
        b.fertRank - a.fertRank
      );

    // 3. 全場潛在高危預警（potential：全體未懷孕、未關受孕之女角 × 在場角色，整合週期、主動性、催眠與出借）
    const potentialRaw = [];
    hKeys.forEach(hKey => {
      const env = heroEnvMap[hKey];
      if (env.isPreg || env.fertility === 'off') return;

      activeActors.forEach(aId => {
        const pk = `${hKey}|${aId}`;
        const baseRec = pairMap[pk] || createPairRecord(hKey, aId);
        // 過濾完全無交集且無藥效／催眠／夜襲威脅的路人配對（initiative <= -1 已停機房客不因夜襲單項拉入）
        const activeNightRaid = baseRec.hasNightRaid && !baseRec.isInitiativeOff;
        const hasBasis = baseRec.total > 0 || baseRec.sexAll > 0 || baseRec.affection >= 40 ||
          baseRec.dev >= 30 || baseRec.relation !== 'stranger' || baseRec.isTarget ||
          baseRec.hasOvul || baseRec.hasAphro || baseRec.sleepDrug || activeNightRaid ||
          baseRec.isHypno || baseRec.sugCreampieOk || baseRec.sugPersona || baseRec.sugRoutine ||
          baseRec.sugSeek || baseRec.manSteerTarget ||
          baseRec.percCycleSafe || baseRec.percInnocent || baseRec.percLover ||
          baseRec.loanPermLevel === 'all';
        if (!hasBasis) return;

        const evaluated = evaluatePairRisk(baseRec, true);
        if (evaluated.riskScore >= 24 || evaluated.total > 0 || evaluated.hasOvul || evaluated.hasAphro || evaluated.isHypno || evaluated.manSteerTarget || evaluated.sugCreampieOk || evaluated.sugPersona) {
          potentialRaw.push(evaluated);
        }
      });
    });

    const potentialRiskPairs = potentialRaw.sort((a, b) =>
      b.riskScore - a.riskScore ||
      (b.isDangerToday ? 1 : 0) - (a.isDangerToday ? 1 : 0) ||
      (b.hasOvul ? 1 : 0) - (a.hasOvul ? 1 : 0) ||
      b.dev - a.dev ||
      b.inside - a.inside
    );

    return {
      scope,
      actorProfiles,
      riskPairs,
      potentialRiskPairs
    };
  }

  // ------------------------------------------
  // 4.6 暗面行為與知情落差歸因（只列有異常紀錄之女角，含催眠深度、foul、偷拔套穿幫與出借破戒）
  // ------------------------------------------
  function analyzeDarkSides(root, opts = {}) {
    const r = resolveRoot(root);
    if (!r?.heroines) {
      return { rows: [], controlledMen: [], summary: { heroCount: 0, unaware: 0, forced: 0, cheat: 0, paid: 0, brokenPromise: 0, hypnoHeroCount: 0, suggestionHeroCount: 0, menControlledCount: 0 } };
    }

    const pairCache = (opts.pairCache instanceof Map) ? opts.pairCache : createPairCache();
    const hKeys = getHeroKeys(r);
    const { allActors, activeMen } = getActorKeys(r);
    const rows = [];
    const summary = { heroCount: 0, unaware: 0, forced: 0, cheat: 0, paid: 0, brokenPromise: 0, hypnoHeroCount: 0, suggestionHeroCount: 0, menControlledCount: 0 };

    hKeys.forEach(hKey => {
      const h = r.heroines[hKey] || {};
      const nc = h.pack?.noncon || {};
      const hypnoDepth = Math.round((Number(nc.depth) || 0) * 10) / 10;
      const isHypno = Boolean(nc.hypno);
      const suggestions = Array.isArray(nc.suggestions) ? nc.suggestions.slice() : [];
      const hypnoAccepts = Array.isArray(nc.hypno_accepts) ? nc.hypno_accepts.slice() : [];
      const threatened = Number(nc.threatened) || 0;
      const lb = (h.loan_broken && typeof h.loan_broken === 'object' && h.loan_broken.man)
        ? { man: String(h.loan_broken.man), day: Number(h.loan_broken.day) || 0, level: String(h.loan_broken.level || '') }
        : null;

      const unawareActors = [];
      const forcedActors = [];
      const cheatActors = [];
      const paidDeceptActors = [];

      let totalUnaware = 0;
      let totalSexGap = 0;
      let totalForced = 0;
      let totalCheat = 0;
      let totalPaid = 0;
      let totalOutsidePromised = 0;
      let totalHoledRecent = 0;
      let totalBrokenPromise = 0;

      allActors.forEach(aId => {
        const ps = getPairSummary(r, hKey, aId, pairCache);
        if (!ps) return;

        // 1. 無意識侵犯與知情落差
        const uTot = ps.noncon.unawareSex;
        const sGap = ps.discrepancy.sexCountGap;
        if (uTot > 0 || sGap > 0) {
          totalUnaware += uTot;
          totalSexGap += sGap;
          unawareActors.push({
            actorId: aId,
            sleep: ps.noncon.unawareSleep,
            drunk: ps.noncon.unawareDrunk,
            unawareTotal: uTot,
            sexGap: sGap,
            creampieGap: ps.discrepancy.creampieGap,
            orgasmsGap: ps.discrepancy.orgasmsGap,
            togetherGap: ps.discrepancy.togetherGap
          });
        }

        // 2. 強迫、脅迫壓制、非合意紀錄 (foul) 與催眠場次
        if (ps.noncon.forced > 0 || ps.noncon.isCoerced || ps.noncon.isSubmit || ps.noncon.foul || ps.noncon.hypnoRecent > 0 || ps.noncon.rememberedCoercions > 0) {
          totalForced += ps.noncon.forced;
          forcedActors.push({
            actorId: aId,
            forced: ps.noncon.forced,
            relation: ps.relation.relation,
            isCoerced: ps.noncon.isCoerced,
            isSubmit: ps.noncon.isSubmit,
            foul: ps.noncon.foul,
            hypnoRecent: ps.noncon.hypnoRecent,
            rememberedCoercions: ps.noncon.rememberedCoercions
          });
        }

        // 3. 偷情出軌對象拆解
        if (ps.all.cheat > 0) {
          totalCheat += ps.all.cheat;
          cheatActors.push({
            actorId: aId,
            count: ps.all.cheat,
            relation: ps.relation.relation,
            pct: 0
          });
        }

        // 4. 金錢交易與違約（約定外射／破洞套／偷拔套穿幫）
        if (ps.all.paid > 0 || ps.all.outsidePromised > 0 || ps.all.cumHoledRecent > 0 || ps.noncon.brokenPromise > 0) {
          totalPaid += ps.all.paid;
          totalOutsidePromised += ps.all.outsidePromised;
          totalHoledRecent += ps.all.cumHoledRecent;
          totalBrokenPromise += ps.noncon.brokenPromise;
          paidDeceptActors.push({
            actorId: aId,
            paid: ps.all.paid,
            outsidePromised: ps.all.outsidePromised,
            holedRecent: ps.all.cumHoledRecent,
            brokenPromise: ps.noncon.brokenPromise
          });
        }
      });

      const hasAny = unawareActors.length > 0 || forcedActors.length > 0 || cheatActors.length > 0 ||
        paidDeceptActors.length > 0 || hypnoDepth > 0 || isHypno || suggestions.length > 0 || hypnoAccepts.length > 0 || threatened > 0 || Boolean(lb);
      if (!hasAny) return;

      unawareActors.sort((a, b) => b.unawareTotal - a.unawareTotal || b.creampieGap - a.creampieGap);
      forcedActors.sort((a, b) => b.forced - a.forced || b.hypnoRecent - a.hypnoRecent || (b.foul ? 1 : 0) - (a.foul ? 1 : 0));
      cheatActors.sort((a, b) => b.count - a.count);
      cheatActors.forEach(c => {
        c.pct = totalCheat > 0 ? Math.round((c.count / totalCheat) * 100) : 0;
      });
      paidDeceptActors.sort((a, b) => (b.paid + b.holedRecent + b.brokenPromise + b.outsidePromised) - (a.paid + a.holedRecent + a.brokenPromise + a.outsidePromised));

      summary.heroCount++;
      summary.unaware += totalUnaware;
      summary.forced += totalForced;
      summary.cheat += totalCheat;
      summary.paid += totalPaid;
      summary.brokenPromise += totalBrokenPromise;
      if (hypnoDepth > 0 || isHypno || suggestions.length > 0) summary.hypnoHeroCount++;
      if (suggestions.length > 0) summary.suggestionHeroCount++;

      rows.push({
        hKey,
        hypnoDepth,
        isHypno,
        suggestions,
        hypnoAccepts,
        threatened,
        loanBroken: lb,
        unawareAndGap: {
          totalUnaware,
          totalSexGap,
          actorCount: unawareActors.length,
          actors: unawareActors
        },
        forcedAndCoerced: {
          totalForced,
          actorCount: forcedActors.length,
          actors: forcedActors
        },
        cheating: {
          total: totalCheat,
          actorCount: cheatActors.length,
          actors: cheatActors
        },
        paidAndDeception: {
          totalPaid,
          totalOutsidePromised,
          totalHoledRecent,
          totalBrokenPromise,
          actorCount: paidDeceptActors.length,
          actors: paidDeceptActors
        }
      });
    });

    // 房客催眠／威脅把柄受控清單（ver 1.00–1.02 men.*.pack.noncon）
    const controlledMen = [];
    activeMen.forEach(mKey => {
      const m = r.men?.[mKey];
      if (!m) return;
      const mNc = m.pack?.noncon || {};
      const mHypno = Boolean(mNc.hypno);
      const mSugs = Array.isArray(mNc.suggestions) ? mNc.suggestions.slice() : [];
      const heldObj = (mNc.held && typeof mNc.held === 'object' && Object.keys(mNc.held).length > 0) ? mNc.held : null;
      const heldHandsOff = String(mNc.held_hands_off || '');
      const heldSteer = String(mNc.held_steer || '');
      const steerTarget = (m.steer && m.steer.id && (Number(m.steer.days) || 0) > 0) ? String(m.steer.id) : '';
      const hasSleep = Boolean(mNc.sleep_drug);
      if (mHypno || mSugs.length > 0 || heldObj || heldHandsOff || heldSteer || steerTarget || hasSleep) {
        controlledMen.push({
          mKey,
          name: m.name || mKey,
          isHypno: mHypno,
          sleepDrug: hasSleep,
          suggestions: mSugs,
          hasHeld: Boolean(heldObj),
          heldKind: String(heldObj?.kind || ''),
          heldHandsOff,
          heldSteer,
          steerTarget
        });
      }
    });
    summary.menControlledCount = controlledMen.length;

    return { rows, controlledMen, summary };
  }

  // ------------------------------------------
  // 5. 部位開發橫向比較矩陣（含行為次數掛鉤，預留正式版新體位）
  // ------------------------------------------
  function analyzeBodyParts(root) {
    const r = resolveRoot(root);
    if (!r?.heroines) return { rows: [], leaders: {} };

    const hKeys = getHeroKeys(r);
    const rows = hKeys.map(hKey => {
      const h = r.heroines[hKey];
      const self = h.self || {};
      const pts = self.parts || {};
      const mouth = Number(pts.mouth) || 0;
      const breast = Number(pts.breast) || 0;
      const pussy = Number(pts.pussy) || 0;
      const total = mouth + breast + pussy;

      const tIds = new Set((h.talents || []).map(t => t?.id).filter(Boolean));
      const sensMouth = tIds.has('sensitive_mouth');
      const sensBreast = tIds.has('sensitive_breast');
      const sensPussy = tIds.has('sensitive_pussy');
      const sensCount = (sensMouth ? 1 : 0) + (sensBreast ? 1 : 0) + (sensPussy ? 1 : 0);

      // 全生涯動作次數（未來正式版若新增騎乘/背後/口交/乳交等將自動帶出）
      const acts = { ...(self.sexlog?.all?.acts || {}) };

      return {
        hKey,
        mouth,
        breast,
        pussy,
        total,
        sensMouth,
        sensBreast,
        sensPussy,
        sensCount,
        sensitivityTrait: h.traits?.sensitivity || '',
        bodyLean: self.body_lean || '',
        acts
      };
    });

    const pickLeader = (field) => {
      let best = null;
      rows.forEach(row => {
        if (row[field] > 0 && (!best || row[field] > best[field])) best = row;
      });
      return best ? { hKey: best.hKey, val: best[field] } : null;
    };

    return {
      rows,
      leaders: {
        mouth: pickLeader('mouth'),
        breast: pickLeader('breast'),
        pussy: pickLeader('pussy'),
        total: pickLeader('total')
      }
    };
  }

  // ------------------------------------------
  // 6. 頂部 Dashboard 總彙整（向下相容原 collectDashboardData）
  // ------------------------------------------
  function collectDashboardData(root) {
    const r = resolveRoot(root);
    const hKeys = getHeroKeys(r);
    const { activeMen, goneMen, allActors } = getActorKeys(r);
    const activeManIndexMap = new Map(activeMen.map((k, i) => [k, i]));

    let totalSex = 0;
    let totalDates = 0;
    let ntrAlertCount = 0;
    let topRecord = null;

    hKeys.forEach(hKey => {
      const h = r.heroines[hKey];
      const logAll = h.self?.sexlog?.all || {};
      const nObj = logAll.n || {};

      let hSex = Number(nObj.sex) || 0;
      if (hSex === 0) {
        Object.values(h.sides || {}).forEach(s => { hSex += Number(s?.sex_count) || 0; });
      }
      totalSex += hSex;
      Object.entries(h.sides || {}).forEach(([aKey, s]) => {
        totalDates += Number(s?.date_count) || 0;
        if (s?.relation === 'wavering' || (aKey !== 'pc' && (Number(s?.surpass_count) || 0) > 0)) {
          ntrAlertCount++;
        }
      });
      if (h.self?.body_lean && h.self.body_lean !== 'pc') ntrAlertCount++;

      const best = logAll.best;
      if (best && best.actor && (Number(best.satisfaction) || Number(best.pct))) {
        const sat = Number(best.satisfaction) || 0;
        const pct = Number(best.pct) || 0;
        if (!topRecord || sat > topRecord.sat || (sat === topRecord.sat && pct > topRecord.pct)) {
          topRecord = { hKey, actor: best.actor, sat, pct, day: best.day };
        }
      }
    });

    const blood = analyzePregnancyAndBloodline(r) || {
      pregCount: 0, totalChildren: 0, mismatchAlertCount: 0,
      childrenByFather: {}, childrenByMother: {}, dangerActivityAll: {}
    };

    // 向下相容舊版計數格式
    const childrenByFatherCount = {};
    Object.entries(blood.childrenByFather || {}).forEach(([f, list]) => {
      childrenByFatherCount[f] = list.length;
    });
    const dangerInsideByActor = {};
    Object.entries(blood.dangerActivityAll || {}).forEach(([a, obj]) => {
      dangerInsideByActor[a] = obj.count;
    });

    return {
      hKeys,
      activeMen,
      goneMen,
      allActorIds: allActors,
      activeManIndexMap,
      childrenByFather: childrenByFatherCount,
      dangerInsideByActor,
      bloodline: blood,
      kpi: {
        totalSex,
        totalDates,
        pregCount: blood.pregCount,
        childrenCount: blood.totalChildren,
        ntrAlertCount,
        mismatchAlertCount: blood.mismatchAlertCount,
        topRecord
      }
    };
  }

  // ------------------------------------------
  // 7. 單檔逐日里程碑泳道事件萃取（上帝視角雙軌初體驗・分手/出借破戒/同住・完整危險日）
  // ------------------------------------------
  function collectSwimlaneEvents(root, hKeys, filters, resolvers = {}) {
    const r = resolveRoot(root);
    const f = filters || { first: true, rel: true, risk: true, preg: true, talent: true, end: true };
    const getActorName = resolvers.getActorDisplay || ((id) => id || '');
    const getHeroName = resolvers.getHeroName || ((k) => (typeof getHeroineName === 'function' ? getHeroineName(k, true) : k));
    const getTalentName = resolvers.getTalentLabel || ((id) => id);
    const fmtHow = resolvers.formatHow || ((how) => (typeof formatLoverHow === 'function' ? formatLoverHow(how) : how));
    const fmtExReason = resolvers.formatExReason || ((reason) => (typeof formatExReason === 'function' ? formatExReason(reason) : reason));

    const events = [];
    const curDay = Number(r?.day) || 1;
    let maxDay = curDay;
    const regDay = (d) => { const n = Number(d) || 0; if (n > maxDay) maxDay = n; return n; };

    (hKeys || []).forEach(hKey => {
      const h = r?.heroines?.[hKey];
      if (!h) return;
      const hName = getHeroName(hKey);
      const logAll = h.self?.sexlog?.all || {};

      // 1. 初吻 / 初體驗（上帝視角：支援「實際初體驗」與「自覺初體驗」雙軌分列）
      if (f.first) {
        if (logAll.first_kiss?.day > 0) {
          const d = regDay(logAll.first_kiss.day);
          events.push({
            hKey, actorId: String(logAll.first_kiss.actor || ''), day: d, cat: 'first', evType: 'first_kiss', priority: 6, icon: '💋', color: '#f5c2e7',
            shortLabel: L('ov.chart.swim_ev_kiss'),
            title: `${hName}｜${L('ov.chart.swim_ev_kiss')}`,
            badge: `Day ${d}`,
            detail: `${L('intimacy.sex.th_actor')}：${getActorName(logAll.first_kiss.actor)}`
          });
        }
        const fs = logAll.first_sex;
        const fsa = h.self?.sexlog?.aware?.first_sex || logAll.first_sex_aware;
        if (fs?.day > 0) {
          const d = regDay(fs.day);
          const flags = [];
          if (fs.aware === false || fs.sleeping || fs.drunk) flags.push(L('ov.chart.swim_flag_unaware'));
          if (fs.forced || fs.coerced) flags.push(L('ov.chart.swim_flag_forced'));
          if (fs.hypno) flags.push(L('ov.chart.swim_flag_hypno'));
          const flagSuffix = flags.length > 0 ? `（${flags.join('・')}）` : '';
          events.push({
            hKey, actorId: String(fs.actor || ''), day: d, cat: 'first', evType: 'first_sex', priority: 5, icon: '❤️', color: '#ff5c93',
            shortLabel: L('ov.chart.swim_ev_sex'),
            title: `${hName}｜${L('ov.chart.swim_ev_sex')}`,
            badge: `Day ${d}`,
            detail: `${L('intimacy.sex.th_actor')}：${getActorName(fs.actor)}${flagSuffix}`
          });
        }
        if (fsa?.day > 0) {
          const isSameAsActual = Boolean(
            fs?.day > 0 && Number(fs.day) === Number(fsa.day) && String(fs.actor || '') === String(fsa.actor || '')
          );
          if (!isSameAsActual) {
            const d = regDay(fsa.day);
            events.push({
              hKey, actorId: String(fsa.actor || ''), day: d, cat: 'first', evType: 'first_sex_aware', priority: 5.3, icon: '💞', color: '#f5a97f',
              shortLabel: L('ov.chart.swim_ev_sex_aware'),
              title: `${hName}｜${L('ov.chart.swim_ev_sex_aware')}`,
              badge: `Day ${d}`,
              detail: `${L('intimacy.sex.th_actor')}：${getActorName(fsa.actor)}`
            });
          }
        }
      }

      // 2. 成為戀人 / 告白被拒 / 分手橫刀奪愛 / 催眠爭執 / 出借破戒 / 成為房客同住
      if (f.rel) {
        const loggedLoanBrokenKeys = new Set();
        const lb = h.loan_broken;
        if (lb && typeof lb === 'object' && Number(lb.day) > 0 && lb.man) {
          const d = regDay(lb.day);
          loggedLoanBrokenKeys.add(`${lb.man}|${d}`);
          const aName = getActorName(lb.man);
          events.push({
            hKey, actorId: String(lb.man), day: d, cat: 'rel', evType: 'loan_broken', priority: 4.8, icon: '🚫', color: '#f38ba8',
            shortLabel: L('ov.chart.swim_ev_loan_broken'),
            title: `${hName} × ${aName}｜${L('ov.chart.swim_ev_loan_broken')}`,
            badge: `Day ${d}`,
            detail: aName
          });
        }

        if (Number(h.resident_since) > 0) {
          const d = regDay(h.resident_since);
          events.push({
            hKey, actorId: 'pc', day: d, cat: 'rel', evType: 'resident', priority: 6.5, icon: '🏠', color: '#a6e3a1',
            shortLabel: L('ov.chart.swim_ev_resident'),
            title: `${hName}｜${L('ov.chart.swim_ev_resident')}`,
            badge: `Day ${d}`,
            detail: L('ov.chart.swim_resident_detail')
          });
        }

        Object.entries(h.sides || {}).forEach(([aKey, s]) => {
          if (!s) return;
          const aName = getActorName(aKey);
          if (s.how && Number(s.how_day) > 0) {
            const d = regDay(s.how_day);
            const howLbl = fmtHow(s.how);
            events.push({
              hKey, actorId: aKey, day: d, cat: 'rel', evType: 'lover', priority: 4, icon: '💍', color: '#f9e2af',
              shortLabel: L('ov.chart.swim_ev_lover'),
              title: `${hName} × ${aName}｜${L('ov.chart.swim_ev_lover')}`,
              badge: `Day ${d}`,
              detail: `${aName}（${howLbl}）`
            });
          }
          const breakupDay = Number(s.stolen_day) > 0
            ? Number(s.stolen_day)
            : (Number(s.ex?.since_day) > 0 ? Number(s.ex.since_day) : 0);
          if (breakupDay > 0) {
            const d = regDay(breakupDay);
            const detParts = [aName];
            if (s.ex_reason) detParts.push(fmtExReason(s.ex_reason));
            if (s.stolen_by) detParts.push(L('ov.chart.swim_stolen_by', { by: getActorName(s.stolen_by) }));
            events.push({
              hKey, actorId: aKey, day: d, cat: 'rel', evType: 'breakup', priority: 4.5, icon: '💔', color: '#f38ba8',
              shortLabel: L('ov.chart.swim_ev_breakup'),
              title: `${hName} × ${aName}｜${L('ov.chart.swim_ev_breakup')}`,
              badge: `Day ${d}`,
              detail: detParts.join(' · ')
            });
          }
          if (Number(s.hypno_quarrel_day) > 0) {
            const d = regDay(s.hypno_quarrel_day);
            events.push({
              hKey, actorId: aKey, day: d, cat: 'rel', evType: 'hypno_quarrel', priority: 5.2, icon: '⚡', color: '#eba0ac',
              shortLabel: L('ov.chart.swim_ev_hypno_quarrel'),
              title: `${hName} × ${aName}｜${L('ov.chart.swim_ev_hypno_quarrel')}`,
              badge: `Day ${d}`,
              detail: aName
            });
          }
          if (Number(s.promise_broken_day) > 0) {
            const d = regDay(s.promise_broken_day);
            if (!loggedLoanBrokenKeys.has(`${aKey}|${d}`)) {
              events.push({
                hKey, actorId: aKey, day: d, cat: 'rel', evType: 'loan_broken', priority: 4.8, icon: '🚫', color: '#f38ba8',
                shortLabel: L('ov.chart.swim_ev_loan_broken'),
                title: `${hName} × ${aName}｜${L('ov.chart.swim_ev_loan_broken')}`,
                badge: `Day ${d}`,
                detail: aName
              });
            }
          }
          if (Number(s.confess_failed_day) > 0) {
            const d = regDay(s.confess_failed_day);
            events.push({
              hKey, actorId: aKey, day: d, cat: 'rel', evType: 'reject', priority: 11, icon: '✕', color: '#9399b2',
              shortLabel: L('ov.chart.swim_ev_reject'),
              title: `${aName} ➔ ${hName}｜${L('ov.chart.swim_ev_reject')}`,
              badge: `Day ${d}`,
              detail: `${aName}｜${L('rel.relation')}：${(typeof REL_LABELS !== 'undefined' && REL_LABELS[s.relation]) || s.relation}`
            });
          }
        });
      }

      // 3. 危險日無套紀錄（含 inside 與 outside，採自然中文自覺／非危險日認知標註）
      if (f.risk) {
        (h.self?.danger_log || []).forEach(dl => {
          if (!dl || Number(dl.day) <= 0) return;
          const isInside = dl.way === 'inside';
          const isOutside = dl.way === 'outside';
          if (!isInside && !isOutside) return;
          const d = regDay(dl.day);
          const aName = getActorName(dl.actor);
          const awareTxt = dl.aware ? L('ov.chart.swim_aware_yes') : L('ov.chart.swim_aware_no');
          const tags = [awareTxt];
          if (dl.believed && dl.believed !== 'danger') {
            tags.push(L('ov.chart.swim_believed_normal'));
          }
          const evShort = isInside ? L('ov.chart.swim_ev_danger') : L('ov.chart.swim_ev_danger_out');
          events.push({
            hKey,
            actorId: String(dl.actor || ''),
            day: d,
            cat: 'risk',
            evType: isInside ? 'danger' : 'danger_out',
            priority: isInside ? 10 : 10.5,
            icon: isInside ? '💧' : '💦',
            color: isInside ? '#fab387' : '#89dceb',
            shortLabel: evShort,
            title: `${hName} × ${aName}｜${evShort}`,
            badge: `Day ${d}`,
            detail: `${aName}（${tags.join('・')}）`
          });
        });
      }

      // 3.5 懷孕進程
      if (f.preg) {
        const preg = h.self?.pregnancy || {};
        const cDay = Number(preg.conceived_day) || 0;
        if (cDay > 0) {
          const d = regDay(cDay);
          events.push({
            hKey, actorId: String(preg.by || ''), day: d, cat: 'preg', evType: 'conceived', priority: 3, icon: '🤰', color: '#f5c2e7',
            shortLabel: L('ov.chart.swim_ev_conceived'),
            title: `${hName}｜${L('ov.chart.swim_ev_conceived')}`,
            badge: `Day ${d}`,
            detail: `${L('char.hero.preg_by')}：${getActorName(preg.by)}`
          });
          if (preg.known) {
            const rawKnownDay = Number(preg.known_day) > 0 ? Number(preg.known_day) : (cDay + 7);
            const kd = regDay(rawKnownDay);
            const kParts = [
              `${L('char.hero.preg_believes')}：${getActorName(preg.believes)}`,
              `${L('char.hero.preg_by')}：${getActorName(preg.by)}`
            ];
            if (preg.raised_by) {
              kParts.push(`${L('char.hero.preg_raised_by')}：${getActorName(preg.raised_by)}`);
            }
            events.push({
              hKey, actorId: String(preg.by || preg.believes || ''), day: kd, cat: 'preg', evType: 'preg_known', priority: 8, icon: '🔔', color: '#cba6f7',
              shortLabel: L('ov.chart.swim_ev_preg_known'),
              title: `${hName}｜${L('ov.chart.swim_ev_preg_known')}`,
              badge: `Day ${kd}`,
              detail: kParts.join(' ｜ ')
            });
          }
        }
        const nc = h.pack?.noncon || {};
        if (Number(nc.preg_ended_day) > 0) {
          const ed = regDay(nc.preg_ended_day);
          events.push({
            hKey, actorId: '', day: ed, cat: 'preg', evType: 'preg_ended', priority: 2, icon: '🥀', color: '#f38ba8',
            shortLabel: L('ov.chart.swim_ev_preg_ended'),
            title: `${hName}｜${L('ov.chart.swim_ev_preg_ended')}`,
            badge: `Day ${ed}`,
            detail: L('ov.chart.swim_preg_ended_n', { n: Number(nc.preg_ended) || 1 })
          });
        }
      }

      // 4. 後天素質覺醒
      if (f.talent) {
        (h.talents || []).forEach(t => {
          if (t?.id && Number(t.day) > 0) {
            const d = regDay(t.day);
            events.push({
              hKey, actorId: '', day: d, cat: 'talent', evType: 'talent', priority: 9, icon: '✨', color: '#cba6f7',
              shortLabel: L('ov.chart.swim_ev_talent'),
              title: `${hName}｜${L('ov.chart.swim_ev_talent')}`,
              badge: `Day ${d}`,
              detail: `${getTalentName(t.id)} (${t.id})`
            });
          }
        });
      }

      // 5. 產子與結局分支
      if (f.end) {
        (h.self?.children || []).forEach(c => {
          if (Number(c.day) > 0) {
            const d = regDay(c.day);
            events.push({
              hKey, actorId: String(c.father || ''), day: d, cat: 'end', evType: 'child', priority: 7, icon: '👶', color: '#89dceb',
              shortLabel: L('ov.chart.swim_ev_child'),
              title: `${hName}｜${L('ov.chart.swim_ev_child')}`,
              badge: `Day ${d}`,
              detail: `${L('char.hero.preg_by')}：${getActorName(c.father)}`
            });
          }
        });
        const swimEnds = (typeof getHeroineSwimlaneEndings === 'function')
          ? getHeroineSwimlaneEndings(r, hKey)
          : Object.entries(r?.ends || {})
            .filter(([endKey, info]) => (endKey.startsWith(`${hKey}:`) || (Array.isArray(info?.ids) && info.ids.includes(hKey))) && Number(info?.day) > 0)
            .map(([endKey, info]) => ({ endKey, day: Number(info.day), title: endKey, isCombo: endKey.startsWith('combo:'), verified: false }));
        swimEnds.forEach(item => {
          const d = regDay(item.day);
          const lblText = item.verified ? `${item.title} (${item.endKey})` : item.endKey;
          events.push({
            hKey, actorId: '', day: d, cat: 'end', evType: 'end', priority: 1, icon: item.isCombo ? '🌟' : '🏆', color: '#a6e3a1',
            shortLabel: item.verified ? item.title : L('ov.chart.swim_ev_end'),
            title: `${hName}｜${L('ov.chart.swim_ev_end')}`,
            badge: `Day ${d}`,
            detail: lblText
          });
        });
      }
    });

    return { events, maxDay: Math.max(2, maxDay) };
  }

  // ------------------------------------------
  // 8. 擴充版多存檔快照抽取 ＋ 跨檔事件因果歸因分析
  // ------------------------------------------
  function extractTrendSnapshot(parsed, fileName, isCurrent = false) {
    if (!parsed || !parsed.heroines) return null;
    const day = Number(parsed.day) || 1;
    const slot = String(parsed.slot || 'early');
    const slotIdx = SLOT_ORDER[slot] ?? 0;
    const tick = Number(parsed.tick) || 0;
    const savedAt = String(parsed.saved_at || '');
    const ownRooms = parsed.own_rooms || {};
    const todayEventId = String(parsed.flags?.today_event?.id || '');
    const hypnoStage = Number(parsed.pack?.noncon?.device?.stage ?? 0);

    const heroines = {};
    const actors = {
      pc: {
        name: parsed.pc?.name || L('common.pc_default'),
        gone: false,
        sex: 0,
        orgasms: 0,
        creampie: 0,
        lovers: 0,
        cheat: 0
      }
    };
    const ensureActorStat = (aKey) => {
      if (!actors[aKey]) {
        const mObj = parsed.men?.[aKey];
        actors[aKey] = {
          name: mObj?.name || aKey,
          gone: Boolean(mObj?.gone),
          sex: 0,
          orgasms: 0,
          creampie: 0,
          lovers: 0,
          cheat: 0
        };
      }
      return actors[aKey];
    };
    Object.keys(parsed.men || {}).forEach(mk => ensureActorStat(mk));

    Object.entries(parsed.heroines || {}).forEach(([hKey, h]) => {
      const sides = {};
      const logAll = h.self?.sexlog?.all || {};
      const logAllPairs = logAll.pairs || {};
      const logAllN = logAll.n || {};
      let sumSex = 0;
      let sumOrg = 0;
      let sumCr = 0;

      Object.entries(h.sides || {}).forEach(([aKey, s]) => {
        const pN = logAllPairs[aKey]?.n || {};
        const unawCnt = Math.max(
          Number(s?.unaware_sex_count) || 0,
          (Number(pN.unaware_sleep) || 0) + (Number(pN.unaware_drunk) || 0)
        );
        const sSex = Math.max(Number(s?.sex_count) || 0, Number(pN.sex) || 0);
        const sOrg = Number(pN.orgasms) || 0;
        const sCr = Math.max(Number(s?.creampie_count) || 0, Number(pN.creampie) || 0);
        const sCheat = Math.max(Number(s?.cheat_count) || 0, Number(pN.cheat) || 0);
        const sRel = s?.relation || 'stranger';

        sumSex += sSex;
        sumOrg += sOrg;
        sumCr += sCr;

        const aStat = ensureActorStat(aKey);
        aStat.sex += sSex;
        aStat.orgasms += sOrg;
        aStat.creampie += sCr;
        aStat.cheat += sCheat;
        if (sRel === 'lover' || sRel === 'wavering') aStat.lovers++;

        sides[aKey] = {
          aff: Number(s?.affection ?? 0),
          dev: Number(s?.dev ?? 0),
          rel: sRel,
          exReason: String(s?.ex_reason || ''),
          mood: Number(s?.mood ?? 50),
          sex: sSex,
          orgasms: sOrg,
          creampie: sCr,
          cheat: sCheat,
          paid: Number(pN.paid) || 0,
          forced: Number(pN.forced) || 0,
          unaware: unawCnt,
          brokenPromise: Number(s?.broken_promise) || 0,
          foul: Boolean(s?.foul),
          dates: Number(s?.date_count) || 0
        };
      });
      const pts = h.self?.parts || {};
      const preg = h.self?.pregnancy || {};
      const nc = h.pack?.noncon || {};
      const lb = (h.loan_broken && typeof h.loan_broken === 'object' && h.loan_broken.man)
        ? { man: String(h.loan_broken.man), day: Number(h.loan_broken.day) || 0, level: String(h.loan_broken.level || '') }
        : null;
      const manOkRaw = h.sides?.pc?.man_ok;
      const manOk = (manOkRaw && typeof manOkRaw === 'object') ? { ...manOkRaw } : {};
      heroines[hKey] = {
        lust: Number(h.self?.lust ?? 0),
        partsSum: (Number(pts.mouth) || 0) + (Number(pts.breast) || 0) + (Number(pts.pussy) || 0),
        totalSex: Math.max(Number(logAllN.sex) || 0, sumSex),
        totalOrgasms: Math.max(Number(logAllN.orgasms) || 0, sumOrg),
        totalCreampie: Math.max(Number(logAllN.creampie) || 0, sumCr),
        pregDays: Number(preg.days) || 0,
        pregBy: preg.by || '',
        pregBelieves: preg.believes || '',
        pregKnown: Boolean(preg.known),
        lodgeWith: h.lodge_with || '',
        ownRoom: ownRooms[hKey] || '',
        bodyLean: h.self?.body_lean || '',
        hypno: Boolean(nc.hypno),
        hypnoDepth: Math.round((Number(nc.depth) || 0) * 10) / 10,
        suggestions: Array.isArray(nc.suggestions) ? nc.suggestions.slice() : [],
        threatened: Number(nc.threatened) || 0,
        loanBrokenKey: lb ? `${lb.man}|${lb.day}|${lb.level}` : '',
        loanBroken: lb,
        manOk,
        talents: (h.talents || []).map(t => t?.id).filter(Boolean),
        sides
      };
    });

    const men = {};
    Object.entries(parsed.men || {}).forEach(([mKey, m]) => {
      const hosVals = Object.entries(m.hostility || {})
        .filter(([ok]) => ok !== mKey && !parsed.men?.[ok]?.gone)
        .map(([, v]) => Number(v) || 0);
      const avgHos = hosVals.length > 0 ? Math.round(hosVals.reduce((a, b) => a + b, 0) / hosVals.length) : 0;
      const mNc = m.pack?.noncon || {};
      const mHeld = Boolean(mNc.held && typeof mNc.held === 'object' && Object.keys(mNc.held).length > 0);
      men[mKey] = {
        name: m.name || mKey,
        gone: Boolean(m.gone),
        leftManor: Boolean(m.left_manor),
        gaveUp: Boolean(m.gave_up),
        ownRoom: String(m.own_room || ''),
        avgHos,
        hypno: Boolean(mNc.hypno),
        suggestions: Array.isArray(mNc.suggestions) ? mNc.suggestions.slice() : [],
        hasHeld: mHeld
      };
    });

    const endsMap = {};
    if (parsed.ends && typeof parsed.ends === 'object' && !Array.isArray(parsed.ends)) {
      Object.entries(parsed.ends).forEach(([ek, ev]) => {
        endsMap[ek] = {
          day: Number(ev?.day) || 0,
          ids: Array.isArray(ev?.ids) ? ev.ids.slice() : []
        };
      });
    }

    const drugLog = Array.isArray(parsed.pc?.drug_log)
      ? parsed.pc.drug_log.map(d => ({
          day: Number(d?.day) || 0,
          slot: typeof d?.slot === 'number' ? d.slot : (SLOT_ORDER[d?.slot] ?? 0),
          drug: String(d?.drug || ''),
          id: String(d?.id || ''),
          via: String(d?.via || '')
        }))
      : [];

    return {
      key: `${fileName}|${day}|${slot}|${tick}`,
      fileName,
      day,
      slot,
      slotIdx,
      tick,
      savedAt,
      timeVal: day * 10 + slotIdx,
      timePos: Math.round((day + (slotIdx / 6)) * 1000) / 1000,
      isCurrent,
      pcName: parsed.pc?.name || L('common.pc_default'),
      todayEventId,
      hypnoStage,
      ends: endsMap,
      heroines,
      men,
      actors,
      drugLog
    };
  }

  function analyzeTrendCausality(sortedSnaps) {
    if (!Array.isArray(sortedSnaps) || sortedSnaps.length < 2) return [];
    const intervals = [];

    const sameDrugEntry = (a, b) => (
      a && b && a.day === b.day && a.slot === b.slot &&
      a.drug === b.drug && a.id === b.id && a.via === b.via
    );

    const CORE_REL_SET = new Set(['lover', 'wavering', 'quarrel', 'ex', 'coerced', 'submit', 'hate', 'crush']);

    const priorityOf = (kind) => ({
      ending_gain: 0.8,
      preg_start: 1,
      preg_known: 2,
      body_lean: 3,
      rel_shift: 4,
      threatened: 4.5,
      loan_broken: 4.8,
      hypno_stage: 5,
      hypno_sug: 5.2,
      hypno_depth: 5.5,
      man_noncon: 5.6,
      man_status: 5.8,
      lodge: 6,
      own_room: 6.5,
      man_ok_change: 6.8,
      talent_gain: 7
    }[kind] ?? 50);

    for (let i = 1; i < sortedSnaps.length; i++) {
      const prev = sortedSnaps[i - 1];
      const next = sortedSnaps[i];
      const spanDays = Math.max(0, (Number(next.day) || 0) - (Number(prev.day) || 0));

      // 區間內新增的用藥／薰香紀錄（優先偵測同線追加切片，支援同時段不同 tick 比對）
      const prevDrugs = Array.isArray(prev.drugLog) ? prev.drugLog : [];
      const nextDrugs = Array.isArray(next.drugLog) ? next.drugLog : [];
      let drugsInSpan = [];
      const isPrefixAppend = nextDrugs.length >= prevDrugs.length && (
        prevDrugs.length === 0 || (
          sameDrugEntry(prevDrugs[0], nextDrugs[0]) &&
          sameDrugEntry(prevDrugs[prevDrugs.length - 1], nextDrugs[prevDrugs.length - 1])
        )
      );
      if (isPrefixAppend) {
        drugsInSpan = nextDrugs.slice(prevDrugs.length);
      } else {
        // B6A-BUG-07：非前綴追加改採多重集合差集（支援同日同時段不同分支比對）
        const drugEntrySig = (d) => `${Number(d?.day) || 0}|${Number(d?.slot) || 0}|${d?.drug || ''}|${d?.id || ''}|${d?.via || ''}`;
        const prevCounts = new Map();
        prevDrugs.forEach(d => {
          const sig = drugEntrySig(d);
          prevCounts.set(sig, (prevCounts.get(sig) || 0) + 1);
        });
        drugsInSpan = [];
        nextDrugs.forEach(d => {
          if (!d) return;
          const sig = drugEntrySig(d);
          const rem = prevCounts.get(sig) || 0;
          if (rem > 0) {
            prevCounts.set(sig, rem - 1);
          } else {
            drugsInSpan.push(d);
          }
        });
      }

      const drugsByChar = {};
      const drugSummaryMap = {};
      drugsInSpan.forEach(d => {
        if (!drugsByChar[d.id]) drugsByChar[d.id] = [];
        drugsByChar[d.id].push(d);
        // B6A-BUG-07：保留原始 via（incense / meal / feed / direct）不壓扁
        const normVia = d.via ? String(d.via) : 'direct';
        const sk = `${d.drug}|${normVia}`;
        if (!drugSummaryMap[sk]) {
          drugSummaryMap[sk] = { drug: d.drug, via: normVia, count: 0, targets: [] };
        }
        drugSummaryMap[sk].count++;
        if (d.id && !drugSummaryMap[sk].targets.includes(d.id)) {
          drugSummaryMap[sk].targets.push(d.id);
        }
      });

      // 精準藥效歸因：僅於短區間 (<= 3 天) 且藥效與事件具實質關聯時掛載，杜絕麻痺藥誤歸因至受孕或數十天前事件
      const pushRelevantDrugs = (causes, hKey, aKey, eventKind, ctx = {}) => {
        if (spanDays > 3) return;
        const heroAllowed = new Set();
        const actorAllowed = new Set();

        if (eventKind === 'preg_start') {
          heroAllowed.add('ovul');
          heroAllowed.add('aphro');
          if (ctx.unawDelta > 0) heroAllowed.add('sleep');
          actorAllowed.add('stamina');
        } else if (eventKind === 'body_lean') {
          heroAllowed.add('aphro');
          actorAllowed.add('stamina');
        } else if (eventKind === 'talent_gain') {
          heroAllowed.add('aphro');
          heroAllowed.add('ovul');
        } else if (eventKind === 'rel_shift') {
          if (ctx.unawDelta > 0) heroAllowed.add('sleep');
          if (ctx.sexDelta > 0) heroAllowed.add('aphro');
        }

        const seen = {};
        const addMatching = (cid, allowedSet) => {
          if (!cid || allowedSet.size === 0) return;
          (drugsByChar[cid] || []).forEach(d => {
            if (!allowedSet.has(d.drug)) return;
            const normVia = d.via ? String(d.via) : 'direct';
            const dk = `${d.drug}|${normVia}`;
            if (!seen[dk]) seen[dk] = { type: 'drug', drug: d.drug, via: normVia, count: 0 };
            seen[dk].count++;
          });
        };
        addMatching(hKey, heroAllowed);
        addMatching(aKey, actorAllowed);
        Object.values(seen).forEach(c => causes.push(c));
      };

      const buildPairCauses = (hKey, aKey, sp, sn, eventKind) => {
        const causes = [];
        const sexDelta = Math.max(0, (sn.sex || 0) - (sp.sex || 0));
        const crDelta = Math.max(0, (sn.creampie || 0) - (sp.creampie || 0));
        const unawDelta = Math.max(0, (sn.unaware || 0) - (sp.unaware || 0));
        const forcedDelta = Math.max(0, (sn.forced || 0) - (sp.forced || 0));
        const cheatDelta = Math.max(0, (sn.cheat || 0) - (sp.cheat || 0));
        const paidDelta = Math.max(0, (sn.paid || 0) - (sp.paid || 0));
        const brokenPromiseDelta = Math.max(0, (sn.brokenPromise || 0) - (sp.brokenPromise || 0));
        const dateDelta = Math.max(0, (sn.dates || 0) - (sp.dates || 0));

        if (unawDelta > 0) causes.push({ type: 'unaware_delta', count: unawDelta });
        if (forcedDelta > 0) causes.push({ type: 'forced_delta', count: forcedDelta });
        if (cheatDelta > 0) causes.push({ type: 'cheat_delta', count: cheatDelta });
        if (paidDelta > 0) causes.push({ type: 'paid_delta', count: paidDelta });
        if (brokenPromiseDelta > 0) causes.push({ type: 'broken_promise_delta', count: brokenPromiseDelta });
        if (sexDelta > 0) causes.push({ type: 'sex_delta', count: sexDelta });
        if (crDelta > 0) causes.push({ type: 'creampie_delta', count: crDelta });
        if (dateDelta > 0) causes.push({ type: 'date_delta', count: dateDelta });
        pushRelevantDrugs(causes, hKey, aKey, eventKind, { unawDelta, sexDelta });
        return causes;
      };

      const findings = [];
      const hKeys = Object.keys(next.heroines || {});

      // 0. 催眠裝置階段升級 ＋ 新達成結局 (ends)
      if ((Number(next.hypnoStage) || 0) > (Number(prev.hypnoStage) || 0)) {
        findings.push({
          kind: 'hypno_stage',
          category: 'dark',
          severity: 'major',
          tone: 'warn',
          hKey: '',
          actorId: 'pc',
          from: Number(prev.hypnoStage) || 0,
          to: Number(next.hypnoStage) || 0,
          causes: [],
          hasDrug: false
        });
      }
      const prevEnds = prev.ends || {};
      const nextEnds = next.ends || {};
      const gainedEnds = Object.keys(nextEnds).filter(ek => !Object.prototype.hasOwnProperty.call(prevEnds, ek));
      gainedEnds.forEach(ek => {
        const info = nextEnds[ek] || {};
        const meta = (typeof resolveEndingDisplayMeta === 'function')
          ? resolveEndingDisplayMeta(ek, info)
          : { endKey: ek, heroKey: ek.includes(':') ? ek.split(':')[0] : '', title: ek, verified: false, day: info.day || 0 };
        const endHKey = (meta.heroKey && next.heroines?.[meta.heroKey]) ? meta.heroKey : '';
        findings.push({
          kind: 'ending_gain',
          category: 'rel',
          severity: 'major',
          tone: 'good',
          hKey: endHKey,
          actorId: '',
          endKey: ek,
          endTitle: meta.title,
          endVerified: meta.verified,
          causes: [],
          hasDrug: false
        });
      });

      hKeys.forEach(hKey => {
        const hPrev = prev.heroines?.[hKey];
        const hNext = next.heroines?.[hKey];
        if (!hPrev || !hNext) return;

        // 1. 懷孕起始／察覺（B6A-BUG-07：兩獨立 if 防跨多日吞事件；B6A-BUG-02：空白／unknown 同步判 mismatch）
        if (!hPrev.pregBy && hNext.pregBy) {
          const sp = hPrev.sides?.[hNext.pregBy] || {};
          const sn = hNext.sides?.[hNext.pregBy] || {};
          const causes = buildPairCauses(hKey, hNext.pregBy, sp, sn, 'preg_start');
          findings.push({
            kind: 'preg_start',
            category: 'preg',
            severity: 'major',
            tone: 'warn',
            hKey,
            actorId: hNext.pregBy,
            causes,
            hasDrug: causes.some(c => c.type === 'drug')
          });
        }
        if (!hPrev.pregKnown && hNext.pregKnown) {
          const mismatch = Boolean(
            hNext.pregBy && (!hNext.pregBelieves || hNext.pregBelieves === 'unknown' || hNext.pregBy !== hNext.pregBelieves)
          );
          findings.push({
            kind: 'preg_known',
            category: 'preg',
            severity: 'major',
            tone: mismatch ? 'warn' : 'info',
            hKey,
            actorId: hNext.pregBy,
            believes: hNext.pregBelieves || '',
            mismatch,
            causes: [],
            hasDrug: false
          });
        }

        // 2. 身體淪陷／搬入同居／入住變動
        if (hPrev.bodyLean !== hNext.bodyLean && hNext.bodyLean) {
          const sp = hPrev.sides?.[hNext.bodyLean] || {};
          const sn = hNext.sides?.[hNext.bodyLean] || {};
          const causes = buildPairCauses(hKey, hNext.bodyLean, sp, sn, 'body_lean');
          findings.push({
            kind: 'body_lean',
            category: 'body',
            severity: 'major',
            tone: 'warn',
            hKey,
            actorId: hNext.bodyLean,
            causes,
            hasDrug: causes.some(c => c.type === 'drug')
          });
        }
        if (hPrev.lodgeWith !== hNext.lodgeWith && hNext.lodgeWith) {
          findings.push({
            kind: 'lodge',
            category: 'rel',
            severity: 'major',
            tone: 'info',
            hKey,
            actorId: hNext.lodgeWith,
            causes: [],
            hasDrug: false
          });
        }
        if (hPrev.ownRoom !== hNext.ownRoom && hNext.ownRoom) {
          findings.push({
            kind: 'own_room',
            category: 'rel',
            severity: 'major',
            tone: 'good',
            hKey,
            actorId: hNext.ownRoom === 'room_pc' ? 'pc' : '',
            roomFrom: hPrev.ownRoom,
            roomTo: hNext.ownRoom,
            causes: [],
            hasDrug: false
          });
        }

        // 3. 新覺醒後天素質
        const prevTSet = new Set(hPrev.talents || []);
        const gainedTalents = (hNext.talents || []).filter(t => !prevTSet.has(t));
        if (gainedTalents.length > 0) {
          const causes = [];
          pushRelevantDrugs(causes, hKey, '', 'talent_gain');
          findings.push({
            kind: 'talent_gain',
            category: 'body',
            severity: 'major',
            tone: 'info',
            hKey,
            actorId: '',
            talents: gainedTalents,
            causes,
            hasDrug: causes.some(c => c.type === 'drug')
          });
        }

        // 3.5 催眠深度躍升、威脅、出借破戒與出借許可變動
        const prevDepth = Number(hPrev.hypnoDepth) || 0;
        const nextDepth = Number(hNext.hypnoDepth) || 0;
        const depthDelta = Math.round((nextDepth - prevDepth) * 10) / 10;
        const crossedDepthTier = (prevDepth < 30 && nextDepth >= 30) || (prevDepth < 100 && nextDepth >= 100);
        if (depthDelta >= 15 || crossedDepthTier) {
          findings.push({
            kind: 'hypno_depth',
            category: 'dark',
            severity: crossedDepthTier ? 'major' : 'normal',
            tone: 'warn',
            hKey,
            actorId: 'pc',
            from: prevDepth,
            to: nextDepth,
            delta: depthDelta,
            causes: [],
            hasDrug: false
          });
        }
        const prevSugSet = new Set(hPrev.suggestions || []);
        const addedSugs = (hNext.suggestions || []).filter(s => !prevSugSet.has(s));
        if (addedSugs.length > 0) {
          findings.push({
            kind: 'hypno_sug',
            category: 'dark',
            severity: 'major',
            tone: 'warn',
            hKey,
            actorId: 'pc',
            added: addedSugs,
            causes: [],
            hasDrug: false
          });
        }
        if ((Number(hNext.threatened) || 0) > (Number(hPrev.threatened) || 0)) {
          findings.push({
            kind: 'threatened',
            category: 'dark',
            severity: 'major',
            tone: 'warn',
            hKey,
            actorId: 'pc',
            causes: [],
            hasDrug: false
          });
        }
        if (hNext.loanBrokenKey && hNext.loanBrokenKey !== hPrev.loanBrokenKey && hNext.loanBroken) {
          findings.push({
            kind: 'loan_broken',
            category: 'dark',
            severity: 'major',
            tone: 'warn',
            hKey,
            actorId: hNext.loanBroken.man,
            loanLevel: hNext.loanBroken.level,
            causes: [],
            hasDrug: false
          });
        }
        const prevOk = hPrev.manOk || {};
        const nextOk = hNext.manOk || {};
        const okMen = new Set([...Object.keys(prevOk), ...Object.keys(nextOk)]);
        okMen.forEach(mk => {
          const fromLv = String(prevOk[mk] || '');
          const toLv = String(nextOk[mk] || '');
          if (fromLv !== toLv) {
            findings.push({
              kind: 'man_ok_change',
              category: 'dark',
              severity: 'normal',
              tone: toLv ? 'warn' : 'info',
              hKey,
              actorId: mk,
              fromLevel: fromLv,
              toLevel: toLv,
              causes: [],
              hasDrug: false
            });
          }
        });

        // 4. 關鍵關係轉折（只保留進出戀人/變心/吵架/前戀人/脅迫/順從/厭惡/暗戀，過濾熟人↔朋友與純數值雜訊）
        Object.entries(hNext.sides || {}).forEach(([aKey, sn]) => {
          const sp = hPrev.sides?.[aKey];
          if (!sp) return;
          if (sn.rel === sp.rel) return;
          if (!CORE_REL_SET.has(sn.rel) && !CORE_REL_SET.has(sp.rel)) return;

          const affDelta = sn.aff - sp.aff;
          const devDelta = sn.dev - sp.dev;
          const sexDelta = (sn.sex || 0) - (sp.sex || 0);
          const causes = buildPairCauses(hKey, aKey, sp, sn, 'rel_shift');

          let tone = 'info';
          if (sn.rel === 'hate' || sn.rel === 'quarrel' || sn.rel === 'wavering' || sn.rel === 'ex' || sn.rel === 'coerced' || affDelta <= -15) {
            tone = 'warn';
          } else if (sn.rel === 'lover' || sn.rel === 'crush' || affDelta >= 15) {
            tone = 'good';
          }
          findings.push({
            kind: 'rel_shift',
            category: 'rel',
            severity: 'major',
            tone,
            hKey,
            actorId: aKey,
            relFrom: sp.rel,
            relTo: sn.rel,
            exReason: sn.rel === 'ex' ? (sn.exReason || '') : '',
            affFrom: sp.aff,
            affTo: sn.aff,
            affDelta,
            devFrom: sp.dev,
            devTo: sn.dev,
            devDelta,
            sexDelta,
            causes,
            hasDrug: causes.some(c => c.type === 'drug')
          });
        });
      });

      // 5. 男角離場變動（請出幻想鄉／搬至長屋；略過低參考價值的放棄與平均敵對雜訊）
      Object.entries(next.men || {}).forEach(([mKey, mn]) => {
        const mp = prev.men?.[mKey];
        if (!mp) return;
        if (!mp.gone && mn.gone) {
          findings.push({
            kind: 'man_status',
            category: 'rel',
            severity: 'major',
            tone: 'warn',
            hKey: '',
            actorId: mKey,
            statusType: 'gone',
            causes: [],
            hasDrug: false
          });
        } else if (!mp.leftManor && mn.leftManor) {
          findings.push({
            kind: 'man_status',
            category: 'rel',
            severity: 'major',
            tone: 'info',
            hKey: '',
            actorId: mKey,
            statusType: 'left_manor',
            causes: [],
            hasDrug: false
          });
        }
        const prevManSug = new Set(mp.suggestions || []);
        const addedManSug = (mn.suggestions || []).filter(s => !prevManSug.has(s));
        const heldAdded = !mp.hasHeld && Boolean(mn.hasHeld);
        if (addedManSug.length > 0 || heldAdded) {
          findings.push({
            kind: 'man_noncon',
            category: 'dark',
            severity: 'major',
            tone: 'warn',
            hKey: '',
            actorId: mKey,
            addedSugs: addedManSug,
            heldAdded,
            causes: [],
            hasDrug: false
          });
        }
      });

      findings.sort((a, b) =>
        priorityOf(a.kind) - priorityOf(b.kind) ||
        Math.abs(b.affDelta ?? b.delta ?? 0) - Math.abs(a.affDelta ?? a.delta ?? 0)
      );

      intervals.push({
        fromSnap: { day: prev.day, slot: prev.slot, tick: prev.tick, fileName: prev.fileName },
        toSnap: { day: next.day, slot: next.slot, tick: next.tick, fileName: next.fileName },
        spanDays,
        todayEventId: next.todayEventId || '',
        drugCount: drugsInSpan.length,
        drugSummary: Object.values(drugSummaryMap).sort((a, b) => b.count - a.count),
        findings
      });
    }

    return intervals;
  }

  // 輕量快照指紋（供因果分析快取比對，避免每次互動重繪對整包快照做 JSON.stringify）
  function computeTrendSnapSignature(snap) {
    if (!snap || typeof snap !== 'object') return '';
    if (!snap.isCurrent) return String(snap.key || '');
    const hKeys = Object.keys(snap.heroines || {}).sort();
    const hParts = hKeys.map(hk => {
      const h = snap.heroines[hk];
      const sKeys = Object.keys(h.sides || {}).sort();
      const sSig = sKeys.map(ak => {
        const sv = h.sides[ak];
        return `${ak}:${sv.rel}:${sv.aff}:${sv.dev}:${sv.sex}:${sv.unaware}:${sv.dates}:${sv.brokenPromise}`;
      }).join(',');
      return `${hk}|${h.totalSex}|${h.partsSum}|${h.pregDays}:${h.pregBy}:${h.pregKnown ? 1 : 0}|${h.hypnoDepth}|${(h.suggestions || []).length}|${(h.talents || []).length}|${h.lodgeWith}|${h.ownRoom}|${h.bodyLean}|${h.loanBrokenKey}|${h.threatened}|${sSig}`;
    });
    const mKeys = Object.keys(snap.men || {}).sort();
    const mParts = mKeys.map(mk => {
      const m = snap.men[mk];
      return `${mk}:${m.gone ? 1 : 0}:${m.leftManor ? 1 : 0}:${m.hasHeld ? 1 : 0}:${(m.suggestions || []).length}`;
    });
    const endKeys = Object.keys(snap.ends || {}).sort().join(',');
    return `CUR:${snap.day}:${snap.slotIdx}:${snap.tick}:${snap.todayEventId}:${snap.hypnoStage}:${(snap.drugLog || []).length}:${endKeys}:${hParts.join(';')}:${mParts.join(';')}`;
  }

  return {
    SLOT_ORDER,
    SLOT_NAMES,
    createPairCache,
    getHeroKeys,
    getActorKeys,
    getPairSummary,
    analyzeHeroineRivalry,
    analyzeMenArena,
    analyzePregnancyAndBloodline,
    analyzeDangerBehavior,
    analyzeDarkSides,
    analyzeBodyParts,
    collectDashboardData,
    collectSwimlaneEvents,
    extractTrendSnapshot,
    computeTrendSnapSignature,
    analyzeTrendCausality
  };
})();
