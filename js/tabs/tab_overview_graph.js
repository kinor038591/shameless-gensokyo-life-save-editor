// === 主分頁「📊 總覽與戰況」（tab_overview_graph.js）：🕸️ 視覺化關係網（純 SVG 動態幾何排版，單擊聚焦 ＋ 底部卡片編輯） ===

const SVG_NS = 'http://www.w3.org/2000/svg';

let graphLayoutMode = 'rows'; // 'rows' | 'circle' | 'hero_poly' | 'man_poly'
let graphIncludePcInMen = false;
let graphFocusedNodeId = null;
const graphLayers = {
  romance: true,
  social: false,
  past: false,
  body_lean: false,
  dev: false
};

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    graphFocusedNodeId = null;
  });
}

// 由 heroine_registry.js 單一事實來源動態衍生
const GRAPH_HERO_COLORS = (typeof getHeroineColorMap === 'function') ? getHeroineColorMap() : {};
const GRAPH_FALLBACK_PALETTE = ['#f5c2e7', '#fab387', '#cba6f7', '#94e2d5', '#f2cdcd', '#b4befe'];

if (!window._graphEscBound) {
  window._graphEscBound = true;
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    // B5-BUG-03：開啟彈窗或 Aa 設定浮層時，不穿透清除關係網聚焦
    if (typeof activeModalRenderer === 'function' && activeModalRenderer) return;
    const modalOv = document.getElementById('globalModalOverlay');
    if (modalOv && modalOv.style.display !== 'none') return;
    const prefsPop = document.getElementById('uiPrefsPopover');
    if (prefsPop && prefsPop.style.display !== 'none') return;
    if (currentSection === 'overview' && currentSubTab === 'rel_graph' && graphFocusedNodeId) {
      graphFocusedNodeId = null;
      if (typeof renderEditor === 'function') renderEditor();
    }
  });
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== null && v !== undefined) el.setAttribute(k, String(v));
  });
  return el;
}

function getGraphHeroColor(hKey, idx = 0) {
  if (typeof getHeroineColor === 'function') return getHeroineColor(hKey);
  return GRAPH_HERO_COLORS[hKey] || GRAPH_FALLBACK_PALETTE[idx % GRAPH_FALLBACK_PALETTE.length];
}

function getNodeMonogram(name, id) {
  const clean = String(name || id || '?').trim();
  if (!clean) return '?';
  if (/^[\x00-\x7F]+$/.test(clean)) {
    return clean.slice(0, 2);
  }
  // B5-BUG-08：使用 Array.from 依 Unicode 碼點切字，避免 Emoji 代理對截斷亂碼
  return Array.from(clean).slice(0, 1).join('');
}

// ==========================================
// 1. 節點收集與動態幾何座標計算
// ==========================================
function buildGraphNodes() {
  const hKeys = (typeof getAllHeroineIds === 'function')
    ? getAllHeroineIds(saveData, { presentOnly: true })
    : getAllHeroineKeys().filter(k => Boolean(saveData?.heroines?.[k]));
  const manKeys = getActiveManKeys();
  const pc = saveData?.pc;

  const makeHeroNode = (hKey, idx) => {
    const h = saveData.heroines[hKey];
    const name = getHeroineName(hKey, true);
    const pregDays = Number(h.self?.pregnancy?.days) || 0;
    const isPreg = pregDays > 0 || Boolean(h.self?.pregnancy?.by);
    const isRes = Boolean(saveData?.own_rooms?.[hKey]);
    const isLodge = Boolean(h.lodge_with);
    return {
      id: hKey,
      type: 'heroine',
      name,
      mono: getNodeMonogram(name, hKey),
      color: getGraphHeroColor(hKey, idx),
      jumpKey: `hero:${hKey}`,
      isPreg,
      isRes,
      isLodge,
      lodgeWith: h.lodge_with || ''
    };
  };

  const makePcNode = () => {
    const name = pc?.name || L('common.pc_default');
    return {
      id: 'pc',
      type: 'pc',
      name,
      mono: getNodeMonogram(name, 'pc'),
      color: '#a6e3a1',
      jumpKey: 'pc',
      isPreg: false,
      isRes: false,
      isLodge: false
    };
  };

  const makeManNode = (mKey) => {
    const m = saveData.men[mKey];
    const name = m?.name || mKey;
    return {
      id: mKey,
      type: 'man',
      name,
      mono: getNodeMonogram(name, mKey),
      color: '#89b4fa',
      jumpKey: `man:${mKey}`,
      isPreg: false,
      isRes: Boolean(m?.own_room),
      isLodge: false
    };
  };

  const W = 1000;
  let H = 540;
  const nodes = [];

  if (graphLayoutMode === 'rows') {
    H = 540;
    const topNodes = hKeys.map((k, i) => ({ ...makeHeroNode(k, i), row: 'top' }));
    const bottomNodes = [];
    if (pc) bottomNodes.push({ ...makePcNode(), row: 'bottom' });
    manKeys.forEach(k => bottomNodes.push({ ...makeManNode(k), row: 'bottom' }));

    const placeRow = (list, baseY, staggerDir) => {
      const n = list.length;
      if (n === 0) return;
      const padX = n <= 4 ? 170 : (n <= 8 ? 95 : (n <= 10 ? 64 : 52));
      const staggerY = n > 8 ? 28 : 24;
      list.forEach((nd, i) => {
        nd.x = n === 1 ? W / 2 : padX + (i / (n - 1)) * (W - padX * 2);
        nd.y = (n > 8 && i % 2 === 1) ? baseY + staggerDir * staggerY : baseY;
        nodes.push(nd);
      });
    };

    placeRow(topNodes, 138, -1);
    placeRow(bottomNodes, 384, 1);
  } else if (graphLayoutMode === 'circle') {
    H = 560;
    const all = [];
    hKeys.forEach((k, i) => all.push(makeHeroNode(k, i)));
    if (pc) all.push(makePcNode());
    manKeys.forEach(k => all.push(makeManNode(k)));

    const n = all.length;
    const cx = W / 2;
    const cy = H / 2 - 10;
    const rx = n > 12 ? 420 : 375;
    const ry = n > 12 ? 208 : 190;

    // 依橢圓「等弧長」取樣分佈節點，避免左右兩側因長短軸差異導致節點過度擁擠
    const STEPS = 360;
    const cumLen = new Array(STEPS + 1);
    const ptsX = new Array(STEPS + 1);
    const ptsY = new Array(STEPS + 1);
    cumLen[0] = 0;
    for (let s = 0; s <= STEPS; s++) {
      const a = -Math.PI + (s / STEPS) * Math.PI * 2;
      ptsX[s] = cx + rx * Math.cos(a);
      ptsY[s] = cy + ry * Math.sin(a);
      if (s > 0) {
        cumLen[s] = cumLen[s - 1] + Math.hypot(ptsX[s] - ptsX[s - 1], ptsY[s] - ptsY[s - 1]);
      }
    }
    const totalLen = cumLen[STEPS] || 1;

    all.forEach((nd, i) => {
      const targetLen = ((i + 0.5) / Math.max(1, n)) * totalLen;
      let lo = 0, hi = STEPS;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cumLen[mid] < targetLen) lo = mid + 1;
        else hi = mid;
      }
      const idx = Math.max(1, lo);
      const segLen = (cumLen[idx] - cumLen[idx - 1]) || 1;
      const t = (targetLen - cumLen[idx - 1]) / segLen;
      nd.x = ptsX[idx - 1] + (ptsX[idx] - ptsX[idx - 1]) * t;
      nd.y = ptsY[idx - 1] + (ptsY[idx] - ptsY[idx - 1]) * t;
      nodes.push(nd);
    });
  } else if (graphLayoutMode === 'hero_poly') {
    H = 520;
    const list = hKeys.map((k, i) => makeHeroNode(k, i));
    const n = list.length;
    const cx = W / 2;
    const cy = H / 2 - 10;
    const r = n > 8 ? 188 : 176;
    list.forEach((nd, i) => {
      const ang = -Math.PI / 2 + (i / Math.max(1, n)) * Math.PI * 2;
      nd.x = cx + r * Math.cos(ang);
      nd.y = cy + r * Math.sin(ang);
      nodes.push(nd);
    });
  } else if (graphLayoutMode === 'man_poly') {
    H = 520;
    const list = [];
    if (graphIncludePcInMen && pc) list.push(makePcNode());
    manKeys.forEach(k => list.push(makeManNode(k)));
    const n = list.length;
    const cx = W / 2;
    const cy = H / 2 - 10;
    const r = n > 7 ? 186 : 174;
    list.forEach((nd, i) => {
      const ang = -Math.PI / 2 + (i / Math.max(1, n)) * Math.PI * 2;
      nd.x = cx + r * Math.cos(ang);
      nd.y = cy + r * Math.sin(ang);
      nodes.push(nd);
    });
  }

  const nodeRadius = nodes.length > 14 ? 21 : 26;
  return { W, H, nodes, nodeRadius };
}

// ==========================================
// 2. 關係連線收集（依 5 大圖層濾鏡）
// ==========================================
function buildGraphEdges(nodeMap) {
  const edges = [];
  const hasBoth = (a, b) => Boolean(nodeMap.has(a) && nodeMap.has(b) && a !== b);
  const hKeys = Array.from(nodeMap.values()).filter(n => n.type === 'heroine').map(n => n.id);
  const manKeys = Array.from(nodeMap.values()).filter(n => n.type === 'man').map(n => n.id);
  const actorIds = [];
  if (nodeMap.has('pc')) actorIds.push('pc');
  manKeys.forEach(k => actorIds.push(k));

  const isHeroPoly = graphLayoutMode === 'hero_poly';
  const isManPoly = graphLayoutMode === 'man_poly';
  const effLayers = isHeroPoly
    ? { romance: false, social: true, past: false, hostility: false, body_lean: false, dev: false }
    : isManPoly
      ? { romance: false, social: false, past: false, hostility: true, body_lean: false, dev: false }
      : { ...graphLayers, hostility: false };

  // --- A. 女角 × 男方（主角／男角）連線 ---
  if (!isHeroPoly && !isManPoly) {
    hKeys.forEach(hKey => {
      const h = saveData.heroines?.[hKey];
      if (!h) return;
      const hName = getHeroineName(hKey, true);

      actorIds.forEach(aKey => {
        if (!hasBoth(hKey, aKey)) return;
        const side = h.sides?.[aKey];
        const aName = getShortActorLabel(aKey);
        const revAff = aKey !== 'pc' ? Number(saveData.men?.[aKey]?.affection?.[hKey] ?? 0) : null;
        const affStr = revAff !== null
          ? `${L('ov.rel.both_f')} ${side?.affection ?? 0} / ${L('ov.rel.both_m')} ${revAff}`
          : `${L('macro.lbl.aff')} ${side?.affection ?? 0}`;
        const devStr = `${L('rel.dev')} ${side?.dev ?? 0}`;
        const howNote = (side?.how && typeof formatLoverHow === 'function')
          ? `｜${L('ov.rel.tip_how', { how: formatLoverHow(side.how, side.how_day) })}`
          : '';

        if (side) {
          const rel = side.relation || 'stranger';
          const aff = Number(side.affection ?? 0);

          // 圖層 1：戀愛與特殊關係
          if (effLayers.romance) {
            if (rel === 'lover') {
              const isPub = Boolean(side.is_public);
              const lbl = `${REL_LABELS.lover}${isPub ? L('tab1.rel.public_suffix') : L('tab1.rel.secret_suffix')}`;
              edges.push({
                from: hKey, to: aKey, layer: 'romance', kind: isPub ? 'lover_pub' : 'lover_sec',
                shape: 'line', dash: isPub ? null : '8 4',
                color: '#ff5c93', width: isPub ? 3.4 : 2.1, opacity: isPub ? 1 : 0.88,
                glow: isPub, midBadge: isPub ? '❤️' : '', zOrder: isPub ? 3 : 2,
                title: `${hName} × ${aName}`, badgeText: lbl,
                detail: `${affStr}｜${devStr}${howNote}`
              });
            } else if (rel === 'crush') {
              edges.push({
                from: hKey, to: aKey, layer: 'romance', kind: 'crush',
                shape: 'line', dash: '3 4', color: '#f5c2e7', width: 1.8, opacity: 0.85,
                arrowEnd: 'pink-soft', zOrder: 2,
                title: `${hName} ➔ ${aName}`, badgeText: REL_LABELS.crush,
                detail: `${affStr}｜${devStr}`
              });
            } else if (rel === 'wavering') {
              const isPub = Boolean(side.is_public);
              const lbl = `${REL_LABELS.wavering}${isPub ? L('tab1.rel.public_suffix') : L('tab1.rel.secret_suffix')}`;
              const wNote = side.waver_to ? `｜${L('ov.rel.tip_waver', { who: getShortActorLabel(side.waver_to) })}` : '';
              edges.push({
                from: hKey, to: aKey, layer: 'romance', kind: 'wavering',
                shape: 'wave', dash: '7 4', color: '#cba6f7', width: 2.3, opacity: 0.95, zOrder: 3,
                title: `${hName} × ${aName}`, badgeText: lbl,
                detail: `${affStr}｜${devStr}${howNote}${wNote}`
              });
            } else if (rel === 'quarrel') {
              edges.push({
                from: hKey, to: aKey, layer: 'romance', kind: 'quarrel',
                shape: 'zigzag', dash: '6 3', color: '#fab387', width: 2.1,
                opacity: 0.92, zOrder: 3,
                title: `${hName} × ${aName}`, badgeText: REL_LABELS.quarrel,
                detail: `${affStr}｜${devStr}${howNote}`
              });
            } else if (rel === 'coerced') {
              edges.push({
                from: aKey, to: hKey, layer: 'romance', kind: 'coerced',
                shape: 'line', dash: '3 4', color: '#a6e3a1', width: 2.3,
                arrowEnd: 'green-soft', zOrder: 3,
                title: `${aName} ➔ ${hName}`, badgeText: REL_LABELS.coerced,
                detail: `${affStr}｜${devStr}`
              });
            } else if (rel === 'submit') {
              edges.push({
                from: aKey, to: hKey, layer: 'romance', kind: 'submit',
                shape: 'line', color: '#50fa7b', width: 2.7,
                arrowEnd: 'green-bright', zOrder: 3,
                title: `${aName} ➔ ${hName}`, badgeText: REL_LABELS.submit,
                detail: `${affStr}｜${devStr}`
              });
            } else if (rel === 'hate') {
              const deep = aff <= -40;
              const lbl = deep ? L('tab1.rel.hate_deep') : L('tab1.rel.hate_mild');
              edges.push({
                from: hKey, to: aKey, layer: 'romance', kind: deep ? 'hate_deep' : 'hate_mild',
                shape: 'zigzag', dash: '6 3', color: deep ? '#ff3b5c' : '#ff7b7b', width: deep ? 2.2 : 1.7,
                opacity: 0.9, zOrder: 3,
                title: `${hName} × ${aName}`, badgeText: lbl,
                detail: `${affStr}｜${devStr}｜${L('tab1.hero.tip_hate')}`
              });
            }
          }

          // 圖層 2：交情（朋友）
          if (effLayers.social && rel === 'friend') {
            edges.push({
              from: hKey, to: aKey, layer: 'social', kind: 'friend',
              shape: 'line', color: '#9399b2', width: 1.7, opacity: 0.82, zOrder: 2,
              title: `${hName} × ${aName}`, badgeText: REL_LABELS.friend,
              detail: `${affStr}｜${devStr}`
            });
          }

          // 圖層 3：過去（前戀人）
          if (effLayers.past && rel === 'ex') {
            const exLabel = typeof formatExReason === 'function' ? formatExReason(side.ex_reason) : side.ex_reason;
            const exNote = exLabel ? `｜${L('ov.rel.tip_ex', { reason: exLabel })}` : '';
            edges.push({
              from: hKey, to: aKey, layer: 'past', kind: 'ex',
              shape: 'line', dash: '10 6', color: '#9aa7d1', width: 2.0, zOrder: 2,
              title: `${hName} × ${aName}`, badgeText: REL_LABELS.ex,
              detail: `${affStr}${exNote}`
            });
          }
        }

        // 獨立圖層 5：身體淪陷（頂層主視覺）
        if (effLayers.body_lean && h.self?.body_lean === aKey) {
          edges.push({
            from: hKey, to: aKey, layer: 'body_lean', kind: 'body_lean',
            shape: 'wave', color: '#ff4d94', width: 2.6, glow: true,
            arrowEnd: 'pink-hot', zOrder: 3,
            title: `${hName} ➔ ${aName}`, badgeText: L('ov.graph.leg_lean'),
            detail: `${L('hero.field.body_lean')}｜${affStr}｜${devStr}`
          });
        }

        // 開發度獨立圖層（20–59 初步 / 60–99 深度 / 100 完全）
        const devVal = Number(side?.dev) || 0;
        if (effLayers.dev && devVal >= 20) {
          const isMax = devVal >= 100;
          const isHigh = devVal >= 60 && devVal < 100;
          edges.push({
            from: hKey, to: aKey, layer: 'dev',
            kind: isMax ? 'dev_100' : (isHigh ? 'dev_60' : 'dev_20'),
            shape: 'line',
            color: isMax ? '#ff4d8d' : (isHigh ? '#f38ba8' : '#cba6f7'),
            width: isMax ? 3.6 : (isHigh ? 2.6 : 1.5),
            opacity: isMax ? 0.96 : (isHigh ? 0.85 : 0.65),
            glow: isMax,
            zOrder: isMax ? 3 : 2,
            title: `${hName} × ${aName}`,
            badgeText: `${L('rel.dev')} ${devVal}`,
            detail: `${devStr}｜${affStr}`
          });
        }

      });
    });
  }

  // --- B. 女角彼此同性親密度（女角多邊形全階顯示；主視圖僅於聚焦女角時自動揭露極端值 ≥80 摯友 / <20 交惡） ---
  const focusedNode = graphFocusedNodeId ? nodeMap.get(graphFocusedNodeId) : null;
  const showHeroSameSexInMain = !isHeroPoly && !isManPoly && focusedNode?.type === 'heroine';
  const showManExtremeHosInMain = !isHeroPoly && !isManPoly && focusedNode?.type === 'man';

  if (isHeroPoly) {
    for (let i = 0; i < hKeys.length; i++) {
      for (let j = i + 1; j < hKeys.length; j++) {
        const a = hKeys[i];
        const b = hKeys[j];
        const val = typeof getHeroineIntimacyVal === 'function' ? getHeroineIntimacyVal(a, b) : Number(saveData.intimacy?.[a]?.[b] ?? (typeof DEFAULT_HEROINE_INTIMACY !== 'undefined' ? DEFAULT_HEROINE_INTIMACY[a]?.[b] : undefined) ?? 50);
        const nameA = getHeroineName(a, true);
        const nameB = getHeroineName(b, true);

        if (val >= 60) {
          const isBest = val >= 80;
          edges.push({
            from: a, to: b, layer: 'social', kind: isBest ? 'int_best' : 'int_friendly',
            shape: 'line', color: isBest ? '#a6e3a1' : '#b4c6e7', width: isBest ? 2.5 : 1.7,
            title: `${nameA} ↔ ${nameB}`,
            badgeText: `${isBest ? L('ov.int.best') : L('ov.int.friendly')} (${val})`,
            detail: `${L('ov.samesex.hero_card')}：${val}`
          });
        } else if (val < 20) {
          edges.push({
            from: a, to: b, layer: 'social', kind: 'int_hostile',
            shape: 'zigzag', dash: '6 3', color: '#ff6b8b', width: 1.8, opacity: 0.88,
            title: `${nameA} ↔ ${nameB}`,
            badgeText: `${L('ov.int.hostile')} (${val})`,
            detail: `${L('ov.samesex.hero_card')}：${val}`
          });
        } else if (val < 40) {
          edges.push({
            from: a, to: b, layer: 'social', kind: 'int_distant',
            shape: 'line', dash: '4 4', color: '#7f849c', width: 1.5,
            title: `${nameA} ↔ ${nameB}`,
            badgeText: `${L('ov.int.distant')} (${val})`,
            detail: `${L('ov.samesex.hero_card')}：${val}`
          });
        }
      }
    }
  } else if (showHeroSameSexInMain) {
    const fId = focusedNode.id;
    const fName = getHeroineName(fId, true);
    hKeys.forEach(other => {
      if (other === fId) return;
      const val = typeof getHeroineIntimacyVal === 'function' ? getHeroineIntimacyVal(fId, other) : Number(saveData.intimacy?.[fId]?.[other] ?? (typeof DEFAULT_HEROINE_INTIMACY !== 'undefined' ? DEFAULT_HEROINE_INTIMACY[fId]?.[other] : undefined) ?? 50);
      if (val < 80 && val >= 20) return;
      const oName = getHeroineName(other, true);
      if (val >= 80) {
        edges.push({
          from: fId, to: other, layer: 'focus_same_sex', kind: 'int_best',
          shape: 'line', color: '#a6e3a1', width: 2.5, opacity: 0.95, zOrder: 3,
          title: `${fName} ↔ ${oName}`,
          badgeText: `${L('ov.int.best')} (${val})`,
          detail: `${L('ov.samesex.hero_card')}：${val}`
        });
      } else {
        edges.push({
          from: fId, to: other, layer: 'focus_same_sex', kind: 'int_hostile',
          shape: 'zigzag', dash: '6 3', color: '#ff6b8b', width: 2.0, opacity: 0.94, zOrder: 3,
          title: `${fName} ↔ ${oName}`,
          badgeText: `${L('ov.int.hostile')} (${val})`,
          detail: `${L('ov.samesex.hero_card')}：${val}`
        });
      }
    });
  }

  // --- C. 男角彼此敵對（男角多邊形全階詳情 1–49 淡化 / 50–79 中度 / ≥80 高度；主視圖僅於聚焦男角時自動揭露 ≥80 高度敵對） ---
  if (isManPoly) {
    for (let i = 0; i < manKeys.length; i++) {
      for (let j = i + 1; j < manKeys.length; j++) {
        const a = manKeys[i];
        const b = manKeys[j];
        const hAB = Number(saveData.men?.[a]?.hostility?.[b] ?? 0);
        const hBA = Number(saveData.men?.[b]?.hostility?.[a] ?? 0);
        const maxH = Math.max(hAB, hBA);
        if (maxH <= 0) continue;

        const nameA = saveData.men[a]?.name || a;
        const nameB = saveData.men[b]?.name || b;
        const isHigh = maxH >= 80;
        const isMid = !isHigh && maxH >= 50;
        const isLow = maxH < 50;
        const color = isHigh ? '#ff5c77' : (isMid ? '#fab387' : '#9399b2');
        const marker = isHigh ? 'red' : (isMid ? 'orange' : 'muted');
        const dirMin = isLow ? 1 : 50;

        let from = a;
        let to = b;
        let arrowStart = null;
        let arrowEnd = marker;
        let title = `${nameA} ➔ ${nameB}`;

        if (hAB >= dirMin && hBA >= dirMin) {
          arrowStart = marker;
          arrowEnd = marker;
          title = `${nameA} ↔ ${nameB}`;
        } else if (hBA >= dirMin && hAB < dirMin) {
          from = b;
          to = a;
          title = `${nameB} ➔ ${nameA}`;
        }

        edges.push({
          from, to, layer: 'hostility', kind: isHigh ? 'hos_high' : (isMid ? 'hos_mid' : 'hos_low'),
          shape: isLow ? 'line' : 'zigzag',
          dash: isLow ? '4 4' : '6 3',
          color,
          width: isHigh ? 2.3 : (isMid ? 1.8 : 1.3),
          opacity: isHigh ? 0.96 : (isMid ? 0.82 : (maxH >= 30 ? 0.48 : 0.30)),
          zOrder: isHigh ? 3 : (isMid ? 2 : 1),
          arrowStart, arrowEnd,
          title,
          badgeText: L('ov.graph.hos_badge', { val: maxH }),
          detail: `${nameA} ➔ ${nameB}: ${hAB}｜${nameB} ➔ ${nameA}: ${hBA}`
        });
      }
    }
  } else if (showManExtremeHosInMain) {
    const fId = focusedNode.id;
    const fName = saveData.men[fId]?.name || fId;
    manKeys.forEach(other => {
      if (other === fId) return;
      const hFO = Number(saveData.men?.[fId]?.hostility?.[other] ?? 0);
      const hOF = Number(saveData.men?.[other]?.hostility?.[fId] ?? 0);
      const maxH = Math.max(hFO, hOF);
      if (maxH < 80) return;

      const oName = saveData.men[other]?.name || other;
      let from = fId;
      let to = other;
      let arrowStart = null;
      const arrowEnd = 'red';
      let title = `${fName} ➔ ${oName}`;

      if (hFO >= 80 && hOF >= 80) {
        arrowStart = 'red';
        title = `${fName} ↔ ${oName}`;
      } else if (hOF >= 80 && hFO < 80) {
        from = other;
        to = fId;
        title = `${oName} ➔ ${fName}`;
      }

      edges.push({
        from, to, layer: 'focus_same_sex', kind: 'hos_high',
        shape: 'zigzag', dash: '6 3', color: '#ff5c77', width: 2.2, opacity: 0.96, zOrder: 3,
        arrowStart, arrowEnd,
        title,
        badgeText: L('ov.graph.hos_badge', { val: maxH }),
        detail: `${fName} ➔ ${oName}: ${hFO}｜${oName} ➔ ${fName}: ${hOF}`
      });
    });
  }

  // --- D. 男角對主角好感（男角多邊形勾選包含主角時全顯；主視圖聚焦主角或男角時自動揭露負值反感／討厭） ---
  const showM2PcInFocus = !isHeroPoly && !isManPoly && nodeMap.has('pc') && (focusedNode?.type === 'pc' || focusedNode?.type === 'man');
  if ((isManPoly && graphIncludePcInMen && nodeMap.has('pc')) || showM2PcInFocus) {
    const pcName = saveData.pc?.name || L('common.pc_default');
    const targetMen = (showM2PcInFocus && focusedNode?.type === 'man') ? [focusedNode.id] : manKeys;
    targetMen.forEach(mKey => {
      if (!nodeMap.has(mKey)) return;
      const aff = Number(saveData.men?.[mKey]?.affection?.pc ?? 0);
      if (showM2PcInFocus && aff >= 0) return;
      if (aff === 0) return;
      const mObj = saveData.men[mKey];
      const mName = mObj?.name || mKey;
      const mMood = Number(mObj?.mood ?? 50);
      const isDeepNeg = aff <= -40;
      const isNeg = aff < 0;
      const tier = typeof getManToPcAffTier === 'function' ? getManToPcAffTier(aff) : null;
      const tierTxt = tier ? `（${tier.label}）` : '';
      edges.push({
        from: mKey, to: 'pc',
        layer: showM2PcInFocus ? 'focus_same_sex' : (isNeg ? 'hostility' : 'social'),
        kind: isDeepNeg ? 'm2pc_hate' : (isNeg ? 'm2pc_wary' : 'm2pc_pos'),
        shape: isNeg ? 'zigzag' : 'line',
        dash: isDeepNeg ? '5 2' : (isNeg ? '6 3' : null),
        color: isDeepNeg ? '#ff5c77' : (isNeg ? '#fab387' : (aff >= 50 ? '#89dceb' : '#9399b2')),
        width: isDeepNeg ? 2.3 : (isNeg ? 1.8 : (aff >= 50 ? 2.2 : 1.6)),
        opacity: isDeepNeg ? 0.96 : (isNeg ? 0.88 : 0.85),
        zOrder: isDeepNeg ? 3 : 2,
        arrowEnd: isDeepNeg ? 'red' : (isNeg ? 'orange' : (aff >= 50 ? 'cyan' : 'muted')),
        title: `${mName} ➔ ${pcName}`,
        badgeText: `${L('tab1.samesex.th_aff_pc', { name: pcName })} ${aff}${tierTxt}`,
        detail: `${mName} ➔ ${pcName}｜${L('macro.lbl.aff')} ${aff}${tierTxt}｜${L('ov.status.th_mood')} ${mMood}`
      });
    });
  }

  return edges;
}

// ==========================================
// 3. 純 SVG 數學路徑建構（直線 / 貝茲弧線 / 波浪 / 鋸齒閃電）
// ==========================================
function buildEdgeGeometry(edge, nFrom, nTo, pairIndex, pairTotal, nodeRadius, canvasH) {
  const dx = nTo.x - nFrom.x;
  const dy = nTo.y - nFrom.y;
  const rawDist = Math.hypot(dx, dy) || 1;

  // 以字典序固定法向量方向，確保同一對節點的多條雙向線朝兩側均勻散開
  const isCanon = edge.from < edge.to;
  const cdx = isCanon ? dx : -dx;
  const cdy = isCanon ? dy : -dy;
  const nx = -cdy / rawDist;
  const ny = cdx / rawDist;

  let ctrlX = (nFrom.x + nTo.x) / 2;
  let ctrlY = (nFrom.y + nTo.y) / 2;

  const sameRowTop = graphLayoutMode === 'rows' && nFrom.row === 'top' && nTo.row === 'top';
  const sameRowBottom = graphLayoutMode === 'rows' && nFrom.row === 'bottom' && nTo.row === 'bottom';

  if (sameRowTop) {
    const pull = 36 + rawDist * 0.16 + pairIndex * 18;
    ctrlY = Math.max(16, Math.min(nFrom.y, nTo.y) - pull);
  } else if (sameRowBottom) {
    const pull = 36 + rawDist * 0.16 + pairIndex * 18;
    ctrlY = Math.min(canvasH - 16, Math.max(nFrom.y, nTo.y) + pull);
  } else if (pairTotal > 1) {
    const spread = (pairIndex - (pairTotal - 1) / 2) * 34;
    ctrlX += nx * spread;
    ctrlY += ny * spread;
  }

  // 沿起始與終點切線內縮至圓環外緣，避免線條與箭頭刺進圓心
  const sDx = ctrlX - nFrom.x;
  const sDy = ctrlY - nFrom.y;
  const sLen = Math.hypot(sDx, sDy) || 1;
  const eDx = nTo.x - ctrlX;
  const eDy = nTo.y - ctrlY;
  const eLen = Math.hypot(eDx, eDy) || 1;

  const padStart = nodeRadius + (edge.arrowStart ? 10 : 4);
  const padEnd = nodeRadius + (edge.arrowEnd ? 10 : 4);

  const sx = nFrom.x + (sDx / sLen) * padStart;
  const sy = nFrom.y + (sDy / sLen) * padStart;
  const ex = nTo.x - (eDx / eLen) * padEnd;
  const ey = nTo.y - (eDy / eLen) * padEnd;

  const evalBezier = (t) => {
    const mt = 1 - t;
    return {
      x: mt * mt * sx + 2 * mt * t * ctrlX + t * t * ex,
      y: mt * mt * sy + 2 * mt * t * ctrlY + t * t * ey
    };
  };

  const mid = evalBezier(0.5);
  const smoothPath = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;

  if (edge.shape === 'line') {
    return { d: smoothPath, hitD: smoothPath, mid };
  }

  // 估算弧長並沿法向量生成波浪或閃電折線（兩端自動收斂至 0 以對齊箭頭）
  let estLen = 0;
  let prevP = evalBezier(0);
  for (let i = 1; i <= 16; i++) {
    const curP = evalBezier(i / 16);
    estLen += Math.hypot(curP.x - prevP.x, curP.y - prevP.y);
    prevP = curP;
  }
  const isWave = edge.shape === 'wave';
  const stepPx = isWave ? 5 : 13;
  const steps = Math.max(10, Math.min(96, Math.round(estLen / stepPx)));
  const ampMax = isWave ? 4.4 : 3.0;

  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = evalBezier(t);
    if (i === 0 || i === steps) {
      pts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      continue;
    }
    const tx = 2 * (1 - t) * (ctrlX - sx) + 2 * t * (ex - ctrlX);
    const ty = 2 * (1 - t) * (ctrlY - sy) + 2 * t * (ey - ctrlY);
    const tLen = Math.hypot(tx, ty) || 1;
    const lnx = -ty / tLen;
    const lny = tx / tLen;

    const env = Math.min(1, t / 0.14, (1 - t) / 0.14);
    const offset = isWave
      ? Math.sin(t * estLen * 0.15) * ampMax * env
      : ((i % 2 === 0 ? 1 : -1) * ampMax * env);

    pts.push(`L ${(p.x + lnx * offset).toFixed(1)} ${(p.y + lny * offset).toFixed(1)}`);
  }

  return { d: pts.join(' '), hitD: smoothPath, mid };
}

// ==========================================
// 4. 主渲染函式（工具列 ＋ SVG 畫布 ＋ 圖例 ＋ 聚焦明細）
// ==========================================
function buildDynamicGraphLegend(edges = []) {
  const isHeroPoly = graphLayoutMode === 'hero_poly';
  const isManPoly = graphLayoutMode === 'man_poly';

  const makeSvgIcon = (spec) => {
    const dashAttr = spec.dash ? `stroke-dasharray="${spec.dash}"` : '';
    const arrowHtml = spec.arrow
      ? `<polygon points="23,2.5 29,6 23,9.5" fill="${spec.color}"/>`
      : '';
    const endX = spec.arrow ? 24 : 28;
    let d = `M 1 6 L ${endX} 6`;
    if (spec.shape === 'wave') {
      d = `M 1 6 Q 5 1.5 9 6 T 17 6 T ${endX} 6`;
    } else if (spec.shape === 'zigzag') {
      d = `M 1 6 L 5 3 L 9 9 L 13 3 L 17 9 L 21 3 L ${endX} 6`;
    }
    const badgeHtml = spec.heart
      ? `<circle cx="14" cy="6" r="4.5" fill="#181825" stroke="${spec.color}" stroke-width="1"/><text x="14" y="8.4" text-anchor="middle" font-size="6.2" fill="${spec.color}">♥</text>`
      : '';
    return `<svg class="graph-leg-svg" viewBox="0 0 30 12" width="30" height="12"><path d="${d}" fill="none" stroke="${spec.color}" stroke-width="${spec.w || 2}" stroke-linecap="round" stroke-linejoin="round" ${dashAttr}/>${badgeHtml}${arrowHtml}</svg>`;
  };

  const items = [];
  if (isHeroPoly) {
    items.push(
      { color: '#a6e3a1', w: 2.5, label: `${L('ov.int.best')} (≥80)` },
      { color: '#b4c6e7', w: 1.7, label: `${L('ov.int.friendly')} (60–79)` },
      { color: '#7f849c', w: 1.5, dash: '4 3', label: `${L('ov.int.distant')} (20–39)` },
      { color: '#ff6b8b', w: 1.8, shape: 'zigzag', dash: '5 2', label: `${L('ov.int.hostile')} (<20)` }
    );
  } else if (isManPoly) {
    items.push(
      { color: '#9399b2', w: 1.4, dash: '4 3', arrow: true, label: L('ov.graph.leg_hos_low') },
      { color: '#fab387', w: 1.8, shape: 'zigzag', dash: '5 2', arrow: true, label: L('ov.graph.leg_hos_mid') },
      { color: '#ff5c77', w: 2.2, shape: 'zigzag', dash: '5 2', arrow: true, label: L('ov.graph.leg_hos_high') }
    );
    if (graphIncludePcInMen) {
      items.push(
        { color: '#9399b2', w: 1.6, arrow: true, label: `${L('ov.graph.leg_m2pc')} (1–49)` },
        { color: '#89dceb', w: 2.2, arrow: true, label: `${L('ov.graph.leg_m2pc')} (≥50)` },
        { color: '#fab387', w: 1.8, shape: 'zigzag', dash: '6 3', arrow: true, label: L('ov.graph.leg_m2pc_wary') },
        { color: '#ff5c77', w: 2.3, shape: 'zigzag', dash: '5 2', arrow: true, label: L('ov.graph.leg_m2pc_hate') }
      );
    }
  } else {
    if (graphLayers.romance) {
      items.push(
        { color: '#ff5c93', w: 3.2, heart: true, label: L('ov.graph.leg_lover_pub') },
        { color: '#ff5c93', w: 2.0, dash: '6 3', label: L('ov.graph.leg_lover_sec') },
        { color: '#f5c2e7', w: 1.8, dash: '2.5 3', arrow: true, label: L('ov.graph.leg_crush') },
        { color: '#cba6f7', w: 2.2, shape: 'wave', dash: '5 3', label: L('ov.graph.leg_wavering') },
        { color: '#fab387', w: 2.1, shape: 'zigzag', dash: '5 2', label: L('ov.graph.leg_quarrel') },
        { color: '#ff3b5c', w: 2.0, shape: 'zigzag', dash: '5 2', label: L('ov.graph.leg_hate') },
        { color: '#a6e3a1', w: 2.1, dash: '2.5 3', arrow: true, label: L('ov.graph.leg_coerced') },
        { color: '#50fa7b', w: 2.4, arrow: true, label: L('ov.graph.leg_submit') }
      );
    }
    if (graphLayers.social) {
      items.push({ color: '#9399b2', w: 1.8, label: L('ov.graph.leg_friend') });
    }
    if (graphLayers.past) {
      items.push({ color: '#9aa7d1', w: 2.0, dash: '8 4', label: L('ov.graph.leg_ex') });
    }
    if (graphLayers.body_lean) {
      items.push({ color: '#ff4d94', w: 2.4, shape: 'wave', arrow: true, label: L('ov.graph.leg_lean') });
    }
    if (graphLayers.dev) {
      items.push(
        { color: '#cba6f7', w: 1.5, label: L('ov.graph.leg_dev_20') },
        { color: '#f38ba8', w: 2.6, label: L('ov.graph.leg_dev_60') },
        { color: '#ff4d8d', w: 3.6, label: L('ov.graph.leg_dev_100') }
      );
    }
    // 聚焦時若有自動揭露極端同性強關聯，即時補充圖例
    const focusKinds = new Set((edges || []).filter(e => e.layer === 'focus_same_sex').map(e => e.kind));
    if (focusKinds.has('int_best')) {
      items.push({ color: '#a6e3a1', w: 2.5, label: `${L('ov.int.best')} (≥80)` });
    }
    if (focusKinds.has('int_hostile')) {
      items.push({ color: '#ff6b8b', w: 2.0, shape: 'zigzag', dash: '5 2', label: `${L('ov.int.hostile')} (<20)` });
    }
    if (focusKinds.has('hos_high')) {
      items.push({ color: '#ff5c77', w: 2.2, shape: 'zigzag', dash: '5 2', arrow: true, label: L('ov.graph.leg_hos_high') });
    }
    if (focusKinds.has('m2pc_wary')) {
      items.push({ color: '#fab387', w: 1.8, shape: 'zigzag', dash: '6 3', arrow: true, label: L('ov.graph.leg_m2pc_wary') });
    }
    if (focusKinds.has('m2pc_hate')) {
      items.push({ color: '#ff5c77', w: 2.3, shape: 'zigzag', dash: '5 2', arrow: true, label: L('ov.graph.leg_m2pc_hate') });
    }
  }

  const legend = document.createElement('div');
  legend.className = 'graph-legend';
  items.forEach(spec => {
    const sp = document.createElement('span');
    sp.className = 'graph-leg-item';
    sp.innerHTML = `${makeSvgIcon(spec)}<span>${escapeHtml(spec.label)}</span>`;
    legend.appendChild(sp);
  });
  return legend;
}

function renderRelGraphOverview(area) {
  if (!saveData?.heroines) return;

  const host = document.createElement('div');
  host.className = 'graph-host';
  area.appendChild(host);

  // 浮動懸停提示卡片（掛在 area 內，切換分頁自動銷毀）
  const tooltip = document.createElement('div');
  tooltip.className = 'graph-tooltip';
  area.appendChild(tooltip);

  const showTooltip = (ev, title, badgeText, detail) => {
    tooltip.innerHTML = `
      <div class="graph-tt-head"><strong>${escapeHtml(title)}</strong><span class="mini-tag info">${escapeHtml(badgeText)}</span></div>
      <div class="graph-tt-body">${escapeHtml(detail)}</div>
    `;
    tooltip.style.display = 'block';
    moveTooltip(ev);
  };
  const moveTooltip = (ev) => {
    const pad = 14;
    const tw = tooltip.offsetWidth || 240;
    const th = tooltip.offsetHeight || 64;
    let x = ev.clientX + pad;
    let y = ev.clientY + pad;
    if (x + tw > window.innerWidth - 10) x = ev.clientX - tw - pad;
    if (y + th > window.innerHeight - 10) y = ev.clientY - th - pad;
    tooltip.style.left = `${Math.max(8, x)}px`;
    tooltip.style.top = `${Math.max(8, y)}px`;
  };
  const hideTooltip = () => { tooltip.style.display = 'none'; };

  const rerender = () => {
    hideTooltip();
    host.innerHTML = '';

    const { W, H, nodes, nodeRadius } = buildGraphNodes();
    const nodeMap = new Map(nodes.map(n => [n.id, n]));
    if (graphFocusedNodeId && !nodeMap.has(graphFocusedNodeId)) {
      graphFocusedNodeId = null;
    }

    const edges = buildGraphEdges(nodeMap);

    // --- 頂部控制卡 ---
    const card = document.createElement('div');
    card.className = 'card';

    const h3 = document.createElement('h3');
    const h3Span = document.createElement('span');
    h3Span.textContent = L('ov.graph.title');
    h3.appendChild(h3Span);

    // 右上版面切換群組
    const layoutSeg = document.createElement('div');
    layoutSeg.className = 'ov-seg-group';
    [
      { id: 'rows',      label: L('ov.graph.layout_rows') },
      { id: 'circle',    label: L('ov.graph.layout_circle') },
      { id: 'hero_poly', label: L('ov.graph.layout_hero_poly') },
      { id: 'man_poly',  label: L('ov.graph.layout_man_poly') }
    ].forEach(m => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${graphLayoutMode === m.id ? 'active' : ''}`;
      b.textContent = m.label;
      b.onclick = () => {
        graphLayoutMode = m.id;
        rerender();
      };
      layoutSeg.appendChild(b);
    });
    h3.appendChild(layoutSeg);
    card.appendChild(h3);

    // 第二排：6 顆複選圖層開關 ＋ 輔助選項
    const filterBar = document.createElement('div');
    filterBar.className = 'graph-filter-bar';

    if (graphLayoutMode === 'hero_poly' || graphLayoutMode === 'man_poly') {
      const modeBadge = document.createElement('span');
      modeBadge.className = 'mini-tag info';
      modeBadge.style.padding = '4px 10px';
      modeBadge.textContent = graphLayoutMode === 'hero_poly'
        ? L('ov.graph.mode_badge_hero')
        : L('ov.graph.mode_badge_man');
      filterBar.appendChild(modeBadge);
    } else {
      const pillWrap = document.createElement('div');
      pillWrap.className = 'pill-group';
      const layerSpecs = [
        { id: 'romance',   label: L('ov.graph.layer_romance') },
        { id: 'social',    label: L('ov.graph.layer_social') },
        { id: 'past',      label: L('ov.graph.layer_past') },
        { id: 'body_lean', label: L('ov.graph.layer_lean') },
        { id: 'dev',       label: L('ov.graph.layer_dev') }
      ];
      layerSpecs.forEach(ly => {
        const p = document.createElement('span');
        p.className = `pill ${graphLayers[ly.id] ? 'selected' : ''}`;
        p.textContent = ly.label;
        p.onclick = () => { graphLayers[ly.id] = !graphLayers[ly.id]; rerender(); };
        pillWrap.appendChild(p);
      });
      filterBar.appendChild(pillWrap);
    }

    const rightOpts = document.createElement('div');
    rightOpts.style.cssText = 'display:flex; align-items:center; gap:10px; flex-wrap:wrap;';

    if (graphLayoutMode === 'man_poly') {
      const pcToggle = document.createElement('label');
      pcToggle.className = 'graph-inline-check';
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = graphIncludePcInMen;
      chk.onchange = (e) => { graphIncludePcInMen = e.target.checked; rerender(); };
      pcToggle.appendChild(chk);
      pcToggle.appendChild(document.createTextNode(L('ov.graph.include_pc')));
      rightOpts.appendChild(pcToggle);
    }

    if (graphFocusedNodeId) {
      const clrFocusBtn = document.createElement('button');
      clrFocusBtn.type = 'button';
      clrFocusBtn.className = 'small-btn secondary';
      clrFocusBtn.textContent = L('ov.graph.btn_clear_focus');
      clrFocusBtn.onclick = () => { graphFocusedNodeId = null; rerender(); };
      rightOpts.appendChild(clrFocusBtn);
    }

    const hintSpan = document.createElement('span');
    hintSpan.style.cssText = 'font-size:0.78em; color:#7f849c;';
    hintSpan.textContent = L('ov.graph.interact_hint');
    rightOpts.appendChild(hintSpan);

    filterBar.appendChild(rightOpts);
    card.appendChild(filterBar);

    // --- 畫布上方動態緊湊圖例（只顯示目前視圖／圖層的線條範例） ---
    const topLegend = buildDynamicGraphLegend(edges);
    if (topLegend.children.length > 0) card.appendChild(topLegend);

    // --- SVG 畫布 ---
    const stageWrap = document.createElement('div');
    stageWrap.className = 'graph-stage-wrap';

    if (nodes.length === 0) {
      const emptyStageDiv = document.createElement('div');
      emptyStageDiv.style.cssText = 'padding:40px; text-align:center; color:#7f849c;';
      emptyStageDiv.textContent = L('ov.samesex.men_empty');
      stageWrap.appendChild(emptyStageDiv);
      card.appendChild(stageWrap);
      host.appendChild(card);
      return;
    }

    const svg = svgEl('svg', {
      viewBox: `0 0 ${W} ${H}`,
      preserveAspectRatio: 'xMidYMid meet',
      class: 'graph-svg'
    });

    // 箭頭標記定義 (<defs>)
    const defs = svgEl('defs');
    const markerSpecs = [
      { id: 'pink-soft',    color: '#f5c2e7' },
      { id: 'pink-hot',     color: '#ff4d94' },
      { id: 'green-soft',   color: '#a6e3a1' },
      { id: 'green-bright', color: '#50fa7b' },
      { id: 'cyan',         color: '#89dceb' },
      { id: 'muted',        color: '#9399b2' },
      { id: 'orange',       color: '#fab387' },
      { id: 'red',          color: '#ff5c77' }
    ];
    markerSpecs.forEach(({ id, color }) => {
      const m = svgEl('marker', {
        id: `arrow-${id}`,
        viewBox: '0 0 10 10',
        refX: '8.5',
        refY: '5',
        markerWidth: '7',
        markerHeight: '7',
        orient: 'auto-start-reverse',
        markerUnits: 'userSpaceOnUse'
      });
      m.appendChild(svgEl('path', { d: 'M 0 1.2 L 9 5 L 0 8.8 z', fill: color }));
      defs.appendChild(m);
    });

    // 發光濾鏡
    const glowFilter = svgEl('filter', { id: 'graph-glow', x: '-25%', y: '-25%', width: '150%', height: '150%' });
    glowFilter.appendChild(svgEl('feGaussianBlur', { stdDeviation: '2.6', result: 'blur' }));
    const merge = svgEl('feMerge');
    merge.appendChild(svgEl('feMergeNode', { in: 'blur' }));
    merge.appendChild(svgEl('feMergeNode', { in: 'SourceGraphic' }));
    glowFilter.appendChild(merge);
    defs.appendChild(glowFilter);
    svg.appendChild(defs);

    // 點擊畫布空白處取消聚焦
    const bgRect = svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: 'transparent' });
    bgRect.addEventListener('click', () => {
      if (graphFocusedNodeId) { graphFocusedNodeId = null; rerender(); }
    });
    svg.appendChild(bgRect);

    // 淡色參考導引線（上下雙排模式的分區淡字提示 / 多邊形淡圓框）
    if (graphLayoutMode === 'rows') {
      const topLbl = svgEl('text', { x: 18, y: 26, fill: '#45475a', 'font-size': 12, 'font-weight': 'bold' });
      topLbl.textContent = L('tab4.map.grp_hero');
      svg.appendChild(topLbl);
      const botLbl = svgEl('text', { x: 18, y: H - 14, fill: '#45475a', 'font-size': 12, 'font-weight': 'bold' });
      botLbl.textContent = `${L('tab4.map.grp_pc')} / ${L('tab4.map.grp_man')}`;
      svg.appendChild(botLbl);
    } else if (graphLayoutMode === 'hero_poly' || graphLayoutMode === 'man_poly') {
      const guideR = graphLayoutMode === 'hero_poly'
        ? (nodes.length > 8 ? 188 : 176)
        : (nodes.length > 7 ? 186 : 174);
      svg.appendChild(svgEl('circle', {
        cx: W / 2, cy: H / 2 - 10, r: guideR,
        fill: 'none', stroke: '#313244', 'stroke-width': 1, 'stroke-dasharray': '4 6',
        'pointer-events': 'none'
      }));
    }

    // 計算聚焦關聯集合
    const focusNeighbors = new Set();
    if (graphFocusedNodeId) {
      focusNeighbors.add(graphFocusedNodeId);
      edges.forEach(e => {
        if (e.from === graphFocusedNodeId) focusNeighbors.add(e.to);
        if (e.to === graphFocusedNodeId) focusNeighbors.add(e.from);
      });
    }

    // 同對節點分組（避免多條線重疊）
    const pairBuckets = new Map();
    edges.forEach(e => {
      const pKey = e.from < e.to ? `${e.from}|${e.to}` : `${e.to}|${e.from}`;
      if (!pairBuckets.has(pKey)) pairBuckets.set(pKey, []);
      pairBuckets.get(pKey).push(e);
    });

    // --- 繪製連線層（依 zOrder 排序：底層輔助線先畫、主戀愛線覆蓋在頂層） ---
    const orderedEdges = [...edges].sort((a, b) => (a.zOrder || 2) - (b.zOrder || 2));
    const edgeLayer = svgEl('g', { class: 'graph-edges-layer' });
    orderedEdges.forEach(e => {
      const nFrom = nodeMap.get(e.from);
      const nTo = nodeMap.get(e.to);
      if (!nFrom || !nTo) return;

      const pKey = e.from < e.to ? `${e.from}|${e.to}` : `${e.to}|${e.from}`;
      const bucket = pairBuckets.get(pKey);
      const pIdx = bucket.indexOf(e);
      const geom = buildEdgeGeometry(e, nFrom, nTo, pIdx, bucket.length, nodeRadius, H);

      const isFocusedEdge = !graphFocusedNodeId || e.from === graphFocusedNodeId || e.to === graphFocusedNodeId;
      const gEdge = svgEl('g', {
        class: `graph-edge-group ${isFocusedEdge ? '' : 'is-faded'}`
      });

      // 可見線段（聚焦時將關聯的底層輔助線提亮至 0.95）
      const effOpacity = (graphFocusedNodeId && isFocusedEdge && (e.zOrder || 2) === 1) ? 0.95 : e.opacity;
      const visAttrs = {
        d: geom.d,
        fill: 'none',
        stroke: e.color,
        'stroke-width': e.width || 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: 'graph-edge-path'
      };
      if (e.dash) visAttrs['stroke-dasharray'] = e.dash;
      if (effOpacity) visAttrs['stroke-opacity'] = effOpacity;
      if (e.glow) visAttrs.filter = 'url(#graph-glow)';
      if (e.arrowStart) visAttrs['marker-start'] = `url(#arrow-${e.arrowStart})`;
      if (e.arrowEnd) visAttrs['marker-end'] = `url(#arrow-${e.arrowEnd})`;

      const visPath = svgEl('path', visAttrs);
      gEdge.appendChild(visPath);

      // 中段徽章（公開戀人 ❤️）
      if (e.midBadge) {
        const bg = svgEl('circle', {
          cx: geom.mid.x, cy: geom.mid.y, r: 9,
          fill: '#181825', stroke: e.color, 'stroke-width': 1, 'pointer-events': 'none'
        });
        const tx = svgEl('text', {
          x: geom.mid.x, y: geom.mid.y + 3.5,
          'text-anchor': 'middle', 'font-size': 10, 'pointer-events': 'none'
        });
        tx.textContent = e.midBadge;
        gEdge.appendChild(bg);
        gEdge.appendChild(tx);
      }

      // 寬感應區（方便滑鼠懸停細線與虛線）
      const hitPath = svgEl('path', {
        d: geom.hitD,
        fill: 'none',
        stroke: 'transparent',
        'stroke-width': 15,
        class: 'graph-edge-hit'
      });
      hitPath.addEventListener('mouseenter', (ev) => {
        gEdge.classList.add('is-hover');
        showTooltip(ev, e.title, e.badgeText, e.detail);
      });
      hitPath.addEventListener('mousemove', moveTooltip);
      hitPath.addEventListener('mouseleave', () => {
        gEdge.classList.remove('is-hover');
        hideTooltip();
      });
      gEdge.appendChild(hitPath);
      edgeLayer.appendChild(gEdge);
    });
    svg.appendChild(edgeLayer);

    // --- 繪製節點層 ---
    const nodeLayer = svgEl('g', { class: 'graph-nodes-layer' });
    nodes.forEach(nd => {
      const isFocused = graphFocusedNodeId === nd.id;
      const isRelated = !graphFocusedNodeId || focusNeighbors.has(nd.id);
      const gNode = svgEl('g', {
        transform: `translate(${nd.x.toFixed(1)}, ${nd.y.toFixed(1)})`,
        class: `graph-node ${isFocused ? 'is-focused' : ''} ${isRelated ? '' : 'is-faded'}`
      });

      if (isFocused) {
        gNode.appendChild(svgEl('circle', {
          r: nodeRadius + 6,
          fill: 'none',
          stroke: '#f9e2af',
          'stroke-width': 2.5,
          'stroke-dasharray': '4 3',
          filter: 'url(#graph-glow)'
        }));
      }

      // 主圓形本體
      gNode.appendChild(svgEl('circle', {
        r: nodeRadius,
        fill: nd.type === 'pc' ? '#1e2c26' : (nd.type === 'man' ? '#1a2338' : '#1e1e2e'),
        stroke: nd.color,
        'stroke-width': isFocused ? 3.5 : 2.5
      }));

      // 中心縮寫字（依 Unicode 碼點數決定字級，避免 Emoji 被縮字）
      const monoTxt = svgEl('text', {
        x: 0, y: 6,
        'text-anchor': 'middle',
        fill: nd.color,
        'font-size': Array.from(nd.mono).length > 1 ? 14 : 17,
        'font-weight': 'bold'
      });
      monoTxt.textContent = nd.mono;
      gNode.appendChild(monoTxt);

      // 圓下方角色短名
      const nameTxt = svgEl('text', {
        x: 0, y: nodeRadius + 16,
        'text-anchor': 'middle',
        fill: nd.color,
        'font-size': 12.5,
        'font-weight': 'bold'
      });
      nameTxt.textContent = nd.name;
      gNode.appendChild(nameTxt);

      // 右上角狀態微角標（懷孕 🤰）
      if (nd.isPreg) {
        const pBg = svgEl('circle', { cx: nodeRadius * 0.72, cy: -nodeRadius * 0.72, r: 9, fill: '#181825', stroke: '#cba6f7', 'stroke-width': 1.2 });
        const pTx = svgEl('text', { x: nodeRadius * 0.72, y: -nodeRadius * 0.72 + 3.5, 'text-anchor': 'middle', 'font-size': 10 });
        pTx.textContent = '🤰';
        gNode.appendChild(pBg);
        gNode.appendChild(pTx);
      }

      // B5-BUG-06：入住 (own_rooms) 與同居 (lodge_with) 角標支援並存不互遮（並存時分列左下／右下）
      if (nd.type === 'heroine' && (nd.isRes || nd.isLodge)) {
        const appendHeroCornerBadge = (bx, by, bCol, textStr, tipText) => {
          const bg = svgEl('g');
          if (tipText) {
            const tEl = svgEl('title');
            tEl.textContent = tipText;
            bg.appendChild(tEl);
          }
          bg.appendChild(svgEl('circle', { cx: bx, cy: by, r: 8.5, fill: '#181825', stroke: bCol, 'stroke-width': 1.2 }));
          const bTx = svgEl('text', { x: bx, y: by + 3.2, 'text-anchor': 'middle', fill: bCol, 'font-size': 9, 'font-weight': 'bold' });
          bTx.textContent = Array.from(String(textStr || '')).slice(0, 1).join('');
          bg.appendChild(bTx);
          gNode.appendChild(bg);
        };
        if (nd.isRes) {
          appendHeroCornerBadge(
            -nodeRadius * 0.74, nodeRadius * 0.68, '#a6e3a1',
            L('ov.rel.badge_res'), L('ov.rel.badge_res_tip')
          );
        }
        if (nd.isLodge) {
          const lodgeManName = saveData?.men?.[nd.lodgeWith]?.name || nd.lodgeWith;
          appendHeroCornerBadge(
            nd.isRes ? nodeRadius * 0.74 : -nodeRadius * 0.74,
            nodeRadius * 0.68, '#f5c2e7',
            L('ov.rel.badge_lodge'), L('ov.rel.badge_lodge_tip', { man: lodgeManName })
          );
        }
      }

      // 決策 1（B5-BUG-02）：取消雙擊跳轉，維持單擊即時聚焦 ＋ 底部聚焦卡「前往編輯此角色」鈕跳轉
      gNode.addEventListener('click', (ev) => {
        ev.stopPropagation();
        graphFocusedNodeId = (graphFocusedNodeId === nd.id) ? null : nd.id;
        rerender();
      });

      nodeLayer.appendChild(gNode);
    });
    svg.appendChild(nodeLayer);

    if (edges.length === 0) {
      const emptyTx = svgEl('text', {
        x: W / 2, y: H / 2,
        'text-anchor': 'middle',
        fill: '#6c7086',
        'font-size': 14
      });
      emptyTx.textContent = L('ov.graph.no_edges');
      svg.appendChild(emptyTx);
    }

    stageWrap.appendChild(svg);
    card.appendChild(stageWrap);
    host.appendChild(card);

    // --- 聚焦模式：底部精簡關聯明細卡 ---
    if (graphFocusedNodeId && nodeMap.has(graphFocusedNodeId)) {
      const fNode = nodeMap.get(graphFocusedNodeId);
      const relEdges = edges.filter(e => e.from === fNode.id || e.to === fNode.id);

      const fCard = document.createElement('div');
      fCard.className = 'card graph-focus-card';

      const fh = document.createElement('h3');
      const fhSpan = document.createElement('span');
      fhSpan.textContent = L('ov.graph.focus_title', { name: fNode.name, n: relEdges.length });
      fh.appendChild(fhSpan);

      const fBtns = document.createElement('div');
      fBtns.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'small-btn green-btn';
      jumpBtn.textContent = L('ov.graph.btn_edit_char');
      jumpBtn.onclick = () => jumpToCharacter(fNode.jumpKey);
      fBtns.appendChild(jumpBtn);

      const closeFocusBtn = document.createElement('button');
      closeFocusBtn.type = 'button';
      closeFocusBtn.className = 'small-btn secondary';
      closeFocusBtn.textContent = L('ov.graph.btn_clear_focus');
      closeFocusBtn.onclick = () => { graphFocusedNodeId = null; rerender(); };
      fBtns.appendChild(closeFocusBtn);

      fh.appendChild(fBtns);
      fCard.appendChild(fh);

      if (relEdges.length === 0) {
        // B5-BUG-01：以 createElement + appendChild 追加空態提示，保留上方兩顆按鈕事件監聽器
        const emptyFocusEl = document.createElement('div');
        emptyFocusEl.style.cssText = 'color:#7f849c; font-size:0.84em;';
        emptyFocusEl.textContent = L('ov.graph.focus_empty');
        fCard.appendChild(emptyFocusEl);
      } else {
        const list = document.createElement('div');
        list.className = 'graph-focus-list';
        relEdges.forEach(e => {
          const otherId = e.from === fNode.id ? e.to : e.from;
          const otherNode = nodeMap.get(otherId);
          const item = document.createElement('div');
          item.className = 'graph-focus-item';
          item.style.borderLeftColor = e.color;

          const top = document.createElement('div');
          top.className = 'graph-focus-top';

          const partnerBtn = document.createElement('span');
          partnerBtn.className = 'char-link';
          partnerBtn.style.color = otherNode?.color || '#89b4fa';
          partnerBtn.textContent = e.title;
          partnerBtn.title = L('ov.graph.focus_switch_tip');
          partnerBtn.onclick = () => { graphFocusedNodeId = otherId; rerender(); };

          const badge = document.createElement('span');
          badge.className = 'mini-tag';
          badge.style.borderColor = e.color;
          badge.style.color = e.color;
          badge.textContent = e.badgeText;

          top.appendChild(partnerBtn);
          top.appendChild(badge);
          item.appendChild(top);

          const sub = document.createElement('div');
          sub.className = 'graph-focus-detail';
          sub.textContent = e.detail;
          item.appendChild(sub);

          list.appendChild(item);
        });
        fCard.appendChild(list);
      }

      host.appendChild(fCard);
    }
  };

  rerender();
}