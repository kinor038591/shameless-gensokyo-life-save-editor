// === 共用模組：首頁引導畫面 (Welcome Screen) 與 說明/更新日誌/關於彈窗 ===

const DLSITE_NOVPN_SEARCH_BASE = "https://www.dlsite.com/maniax/fsr/=/keyword/";

function buildDlsiteNoVpnUrl(rjId) {
  return `${DLSITE_NOVPN_SEARCH_BASE}${encodeURIComponent(String(rjId || '').trim())}`;
}

const HELP_CONFIG = {
  savePathCopy: "%APPDATA%\\Godot\\app_userdata\\GodotEra2",
  creatorName: "大アザラシ帝国",
  editorAuthor: "kinor038591",
  editorLinks: {
    repo: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor",
    issues: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues",
    releases: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases"
  },
  // 舊版封存清單（保留擴充結構；正式版主線已清空早期 Alpha 封存列表）
  legacyReleases: [],
  // 遊戲本體與原作者官方連結（正式版優先；前作與 DLsite 各別 DLC 集中收錄於說明彈窗）
  links: {
    booth: "https://azarashiempire.booth.pm/items/9575559",
    dlsiteMain: "https://www.dlsite.com/aix/work/=/product_id/RJ01806157.html",
    dlsiteMainId: "RJ01806157",
    patchNotes: "https://ci-en.dlsite.com/creator/35295/article/2084587",
    releasePost: "https://ci-en.dlsite.com/creator/35295/article/2084581",
    demo: "https://ci-en.dlsite.com/creator/35295/article/2058367",
    prevWork: "https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html",
    prevWorkId: "RJ01730150",
    cien: "https://ci-en.dlsite.com/creator/35295",
    twitter: "https://x.com/AzarashiEmpire"
  },
  // DLsite 作品與 DLC 清單（供說明彈窗摺疊區提供一般商品頁＋免 VPN 搜尋加購直連）
  dlsiteItems: [
    { id: "RJ01806157", labelKey: "help.dlsite.item_main",  url: "https://www.dlsite.com/aix/work/=/product_id/RJ01806157.html" },
    { id: "RJ01806741", labelKey: "help.dlsite.item_char1", url: "https://www.dlsite.com/aix/work/=/product_id/RJ01806741.html" },
    { id: "RJ01806774", labelKey: "help.dlsite.item_char2", url: "https://www.dlsite.com/aix/work/=/product_id/RJ01806774.html" },
    { id: "RJ01730150", labelKey: "help.dlsite.item_prev",  url: "https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html" }
  ]
};

// 更新日誌版本清單（由新到舊；第 0 筆自動掛載「目前版本」徽章，其餘依序排列）
const CHANGELOG_VERSIONS = ['v0_3', 'v0_2', 'v0_1'];
const CHANGELOG_VISIBLE_COUNT = 3;

let currentHelpTab = "guide"; // "guide" | "changelog" | "about"
let _pendingHelpScrollId = null;

function copySavePathToClipboard(btnEl) {
  const path = HELP_CONFIG.savePathCopy;
  const onCopied = () => {
    // B7A-BUG-01：以 dataset.origLabel 與 clearTimeout 防 1.8 秒內連點卡死在「已複製」
    if (!btnEl.dataset.origLabel) {
      btnEl.dataset.origLabel = btnEl.textContent;
    }
    if (btnEl._copyResetTimer) {
      clearTimeout(btnEl._copyResetTimer);
      btnEl._copyResetTimer = null;
    }
    btnEl.textContent = L('help.btn_copied');
    btnEl.classList.add('green-btn');
    btnEl._copyResetTimer = setTimeout(() => {
      btnEl.textContent = btnEl.dataset.origLabel || L('help.btn_copy_path');
      btnEl.classList.remove('green-btn');
      btnEl._copyResetTimer = null;
    }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(path).then(onCopied).catch(() => {
      prompt(L('help.copy_fallback'), path);
    });
  } else {
    prompt(L('help.copy_fallback'), path);
  }
}

function buildLinkButton(label, url, theme = "secondary", opts = {}) {
  const palettes = {
    green:     { bg: "#a6e3a122", border: "#a6e3a1", color: "#a6e3a1" },
    purple:    { bg: "#cba6f722", border: "#cba6f7", color: "#cba6f7" },
    info:      { bg: "#89dceb22", border: "#89dceb", color: "#89dceb" },
    secondary: { bg: "#313244",   border: "#585b70", color: "#cdd6f4" }
  };
  const p = palettes[theme] || palettes.secondary;

  const a = document.createElement('a');
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  if (opts.title) a.title = opts.title;

  const widthCss = opts.fullWidth
    ? 'width: 100%; box-sizing: border-box; justify-content: flex-start; padding: 6px 12px;'
    : 'padding: 5px 10px;';

  a.style.cssText = `
    display: inline-flex; align-items: center; gap: 6px;
    ${widthCss} border-radius: 6px; font-size: 0.82em; font-weight: bold;
    text-decoration: none; cursor: pointer; transition: filter 0.15s;
    background: ${p.bg}; border: 1px solid ${p.border}; color: ${p.color};
  `;
  a.onmouseenter = () => { a.style.filter = 'brightness(1.2)'; };
  a.onmouseleave = () => { a.style.filter = 'none'; };
  a.textContent = label;
  return a;
}

function buildActionLinkButton(label, onClick, theme = "secondary", opts = {}) {
  const palettes = {
    green:     { bg: "#a6e3a122", border: "#a6e3a1", color: "#a6e3a1" },
    purple:    { bg: "#cba6f722", border: "#cba6f7", color: "#cba6f7" },
    info:      { bg: "#89dceb22", border: "#89dceb", color: "#89dceb" },
    secondary: { bg: "#313244",   border: "#585b70", color: "#cdd6f4" }
  };
  const p = palettes[theme] || palettes.secondary;

  const btn = document.createElement('button');
  btn.type = 'button';
  if (opts.title) btn.title = opts.title;
  const widthCss = opts.fullWidth
    ? 'width: 100%; box-sizing: border-box; justify-content: center; padding: 6px 10px;'
    : 'padding: 5px 10px;';

  btn.style.cssText = `
    display: inline-flex; align-items: center; gap: 6px;
    ${widthCss} border-radius: 6px; font-size: 0.82em; font-weight: bold;
    cursor: pointer; transition: filter 0.15s;
    background: ${p.bg}; border: 1px solid ${p.border}; color: ${p.color};
  `;
  btn.onmouseenter = () => { btn.style.filter = 'brightness(1.2)'; };
  btn.onmouseleave = () => { btn.style.filter = 'none'; };
  btn.textContent = label;
  btn.onclick = onClick;
  return btn;
}

// ==========================================
// 1. 未載入存檔時：首頁引導畫面（非官方聲明置頂 ＋ 固定三欄導覽卡）
// ==========================================
function renderWelcomeScreen(area) {
  area.innerHTML = '';

  const outer = document.createElement('div');
  outer.style.cssText = 'min-height:calc(100vh - 130px); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:var(--gap-main); padding:16px 0 6vh 0; box-sizing:border-box;';

  // 頂部非官方工具與權利聲明條（精簡 3 條；完整免責、開發細節與舊版封存導向彈窗「關於本工具與連結」）
  const noticeBar = document.createElement('div');
  noticeBar.className = 'welcome-inner';
  noticeBar.style.cssText = 'background:#fab38714; border:1px solid #fab38788; border-left:4px solid #fab387; border-radius:8px; padding:11px 16px; font-size:0.84em; line-height:1.65; color:var(--text-main);';
  noticeBar.innerHTML = L('help.welcome.notice_banner_html');
  noticeBar.querySelectorAll('[data-open-help]').forEach(btn => {
    btn.addEventListener('click', () => {
      openHelpModal(btn.getAttribute('data-open-help') || 'about');
    });
  });
  outer.appendChild(noticeBar);

  const wrap = document.createElement('div');
  wrap.className = 'welcome-grid welcome-inner';

  // 卡片 1：快速開始與存檔路徑（正式版優先顯示 <遊戲資料夾>\save，下方附唯讀目錄回退路徑與複製鈕）
  const startCard = document.createElement('div');
  startCard.className = 'card';
  startCard.innerHTML = `
    <h3>${L('help.welcome.start_title')}</h3>
    <div style="font-size:0.86em; line-height:1.65; color:var(--text-main); margin-bottom:10px;">
      ${L('help.welcome.start_desc')}
    </div>
    <div class="welcome-path-box" style="background:#11111b; border:1px solid #45475a; border-radius:6px; padding:10px; margin-bottom:10px;">
      <div style="font-size:0.78em; color:var(--text-sub); margin-bottom:6px; line-height:1.5;">${L('help.welcome.path_label')}</div>
      <code class="welcome-path-main" style="display:block; word-break:break-all; color:#f9e2af; font-size:0.86em; background:#181825; border:1px solid #313244; border-radius:4px; padding:6px 8px; margin-bottom:9px;"></code>
      <div style="border-top:1px dashed #313244; padding-top:8px; font-size:0.74em; color:var(--text-muted); line-height:1.5; word-break:break-all;">
        <div class="welcome-path-full" style="margin-bottom:6px;"></div>
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
          <code style="color:#a6adc8; background:#181825; border:1px solid #313244; border-radius:4px; padding:2px 6px;">${HELP_CONFIG.savePathCopy}</code>
          <span class="welcome-path-copy-slot"></span>
        </div>
      </div>
    </div>
    <div class="hint" style="margin-bottom:0;">${L('help.welcome.safety_hint')}</div>
  `;
  // 用 textContent 安全填入含角括號的路徑提示，避免被當成 HTML 標籤吃掉
  const mainPathLoc = L('help.welcome.path_main');
  startCard.querySelector('.welcome-path-main').textContent = (mainPathLoc && mainPathLoc !== 'help.welcome.path_main') ? mainPathLoc : '<遊戲資料夾>\\save';
  startCard.querySelector('.welcome-path-full').textContent = L('help.welcome.path_display');

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'small-btn secondary';
  copyBtn.textContent = L('help.btn_copy_path');
  copyBtn.onclick = () => copySavePathToClipboard(copyBtn);
  startCard.querySelector('.welcome-path-copy-slot').appendChild(copyBtn);
  wrap.appendChild(startCard);

  // 卡片 2：核心功能導覽
  const featCard = document.createElement('div');
  featCard.className = 'card';
  featCard.innerHTML = `
    <h3>${L('help.welcome.feat_title')}</h3>
    <div style="font-size:0.85em; line-height:1.75; color:var(--text-main);">
      ${L('help.welcome.feat_list_html')}
    </div>
  `;
  const openDetailBtn = document.createElement('button');
  openDetailBtn.type = 'button';
  openDetailBtn.className = 'small-btn secondary';
  openDetailBtn.style.marginTop = '12px';
  openDetailBtn.textContent = L('help.welcome.btn_open_guide');
  openDetailBtn.onclick = () => openHelpModal('guide');
  featCard.appendChild(openDetailBtn);
  wrap.appendChild(featCard);

  // 卡片 3：遊戲本體介紹與支持遊戲原作者（3 排正式版優先佈局 ＋ 附註行免 VPN 直連，與左右欄等高）
  const gameCard = document.createElement('div');
  gameCard.className = 'card';
  gameCard.innerHTML = `
    <h3>${L('help.welcome.game_title')}</h3>
    <div style="font-size:0.85em; line-height:1.7; color:var(--text-main); margin-bottom:12px;">
      ${L('help.about.game_intro_html')}
    </div>
    <div style="font-size:0.82em; color:var(--text-sub); margin-bottom:10px;">
      ${L('help.about.creator_line', { creator: HELP_CONFIG.creatorName })}
    </div>
  `;

  const dlsiteNoteText = L('help.link.dlsite_region_note');
  const hasDlsiteNote = Boolean(dlsiteNoteText && dlsiteNoteText !== 'help.link.dlsite_region_note');

  // 統一 3×2 六鈕網格（列1 DLsite＋DLC／免VPN ｜ 列2 BOOTH＋修正補丁 ｜ 列3 原作者社群；體驗版移至說明彈窗）
  const linkGrid = document.createElement('div');
  linkGrid.className = 'welcome-link-grid-2';
  linkGrid.appendChild(buildLinkButton(L('help.link.full_dlsite'), HELP_CONFIG.links.dlsiteMain, 'purple', { fullWidth: true, title: hasDlsiteNote ? dlsiteNoteText : '' }));
  linkGrid.appendChild(buildActionLinkButton(L('help.link.more_stores'), () => openHelpModal('about', 'help-about-store'), 'purple', { fullWidth: true }));
  linkGrid.appendChild(buildLinkButton(L('help.link.full_booth'), HELP_CONFIG.links.booth, 'green', { fullWidth: true }));
  const patchShortLoc = L('help.link.patch_short');
  const patchBtn = buildLinkButton(
    (patchShortLoc && patchShortLoc !== 'help.link.patch_short') ? patchShortLoc : '🛠️ 修正補丁・問題回報 (Ci-en)',
    HELP_CONFIG.links.patchNotes,
    'info',
    { fullWidth: true }
  );
  linkGrid.appendChild(patchBtn);
  linkGrid.appendChild(buildLinkButton(L('help.link.twitter_short'), HELP_CONFIG.links.twitter, 'secondary', { fullWidth: true }));
  linkGrid.appendChild(buildLinkButton(L('help.link.cien_short'), HELP_CONFIG.links.cien, 'secondary', { fullWidth: true }));
  gameCard.appendChild(linkGrid);

  // 底部附註：免 VPN 搜尋加購直連 ＋ 導向說明彈窗檢視詳細免 VPN 購買方法
  const dlsiteNote = document.createElement('div');
  dlsiteNote.className = 'welcome-dlsite-note';
  dlsiteNote.appendChild(document.createTextNode(L('help.welcome.dlsite_novpn_prefix')));

  const noVpnA = document.createElement('a');
  noVpnA.href = buildDlsiteNoVpnUrl(HELP_CONFIG.links.dlsiteMainId);
  noVpnA.target = '_blank';
  noVpnA.rel = 'noopener noreferrer';
  noVpnA.className = 'help-inline-link';
  noVpnA.textContent = L('help.welcome.dlsite_novpn_link', { id: HELP_CONFIG.links.dlsiteMainId });
  dlsiteNote.appendChild(noVpnA);

  dlsiteNote.appendChild(document.createTextNode(L('help.welcome.dlsite_novpn_suffix')));

  const guideLinkLoc = L('help.welcome.dlsite_novpn_guide_link');
  const guideBtn = document.createElement('a');
  guideBtn.href = '#help-about-store';
  guideBtn.className = 'help-inline-link';
  guideBtn.style.cssText = 'margin-left:4px; color:#f9e2af; font-weight:bold;';
  guideBtn.textContent = (guideLinkLoc && guideLinkLoc !== 'help.welcome.dlsite_novpn_guide_link')
    ? guideLinkLoc
    : '查看詳細免 VPN 購買步驟與全作品清單 ↗';
  guideBtn.onclick = (e) => {
    e.preventDefault();
    openHelpModal('about', 'help-about-store');
  };
  dlsiteNote.appendChild(guideBtn);
  gameCard.appendChild(dlsiteNote);

  wrap.appendChild(gameCard);

  outer.appendChild(wrap);
  area.appendChild(outer);
}

// ==========================================
// 2. 更新日誌模組化渲染（自動標記目前版本 ＋ 折疊早期紀錄）
// ==========================================
function buildChangelogCard(ver, isCurrent) {
  const titleText = L(`help.changelog.${ver}.title`);
  const listHtml = L(`help.changelog.${ver}_html`);
  if (titleText === `help.changelog.${ver}.title` && listHtml === `help.changelog.${ver}_html`) return null;

  const card = document.createElement('div');
  card.className = 'card';
  card.style.background = '#11111b';

  const h3 = document.createElement('h3');
  h3.style.cssText = 'margin-bottom:6px; display:flex; align-items:center; flex-wrap:wrap; gap:8px;';

  const titleSpan = document.createElement('span');
  titleSpan.textContent = titleText;
  h3.appendChild(titleSpan);

  if (isCurrent) {
    const badgeText = L('help.changelog.current_badge');
    if (badgeText && badgeText !== 'help.changelog.current_badge') {
      const badge = document.createElement('span');
      badge.className = 'mini-tag info';
      badge.style.cssText = 'font-size:0.74em; font-weight:bold;';
      badge.textContent = badgeText;
      h3.appendChild(badge);
    }
  }
  card.appendChild(h3);

  const ul = document.createElement('ul');
  ul.style.cssText = 'margin:0; padding-left:18px;';
  ul.innerHTML = listHtml;
  card.appendChild(ul);
  return card;
}

function renderChangelogBox(container) {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex; flex-direction:column; gap:12px; font-size:0.86em; line-height:1.7; color:var(--text-main);';

  const cards = CHANGELOG_VERSIONS
    .map((ver, idx) => buildChangelogCard(ver, idx === 0))
    .filter(Boolean);

  if (cards.length === 0) {
    container.appendChild(box);
    return;
  }

  const recentCards = cards.slice(0, CHANGELOG_VISIBLE_COUNT);
  const olderCards = cards.slice(CHANGELOG_VISIBLE_COUNT);

  recentCards.forEach(c => box.appendChild(c));

  if (olderCards.length > 0) {
    const det = document.createElement('details');
    det.style.cssText = 'background:#11111b; border:1px dashed #45475a; border-radius:8px; padding:10px 14px;';

    const sum = document.createElement('summary');
    sum.style.cssText = 'cursor:pointer; font-weight:bold; color:var(--text-sub); user-select:none;';
    sum.textContent = L('help.changelog.older_toggle', { n: olderCards.length });
    det.appendChild(sum);

    const oldWrap = document.createElement('div');
    oldWrap.style.cssText = 'display:flex; flex-direction:column; gap:12px; margin-top:12px;';
    olderCards.forEach(c => {
      c.style.background = '#181825';
      oldWrap.appendChild(c);
    });
    det.appendChild(oldWrap);
    box.appendChild(det);
  }

  container.appendChild(box);
}

// ==========================================
// 3. 關於本工具與相關連結（分三張獨立卡片：工具維護者 / 版本與舊版封存 / 遊戲本體與原作者）
// ==========================================
function renderHelpAboutBox(container) {
  const esc = (typeof escapeHtml === 'function') ? escapeHtml : (s => String(s ?? ''));
  const verStr = (typeof EDITOR_VERSION === 'string' && EDITOR_VERSION) ? EDITOR_VERSION : '';
  const dlsiteNoteText = L('help.link.dlsite_region_note');
  const hasDlsiteNote = Boolean(dlsiteNoteText && dlsiteNoteText !== 'help.link.dlsite_region_note');

  const box = document.createElement('div');
  box.style.cssText = 'display:flex; flex-direction:column; gap:12px; font-size:0.86em; line-height:1.7; color:var(--text-main);';

  // --- 卡片 1：關於本存檔編輯器（工具維護者專區） ---
  const toolCard = document.createElement('div');
  toolCard.className = 'card';
  toolCard.style.background = '#11111b';

  const toolH3 = document.createElement('h3');
  toolH3.style.marginBottom = '8px';
  toolH3.textContent = L('help.about.sec_tool');
  toolCard.appendChild(toolH3);

  const metaLine = document.createElement('div');
  metaLine.className = 'help-about-meta';
  metaLine.innerHTML = L('help.about.maintainer_line_html', {
    ver: esc(verStr),
    author: esc(HELP_CONFIG.editorAuthor)
  });
  toolCard.appendChild(metaLine);

  const devStatus = document.createElement('div');
  devStatus.style.marginBottom = '10px';
  devStatus.innerHTML = L('help.about.dev_status_html');
  toolCard.appendChild(devStatus);

  const toolBtnBar = document.createElement('div');
  toolBtnBar.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;';
  toolBtnBar.appendChild(buildLinkButton(L('help.link.github_repo'), HELP_CONFIG.editorLinks.repo, 'info'));
  toolBtnBar.appendChild(buildLinkButton(L('help.link.github_issues'), HELP_CONFIG.editorLinks.issues, 'purple'));
  toolCard.appendChild(toolBtnBar);

  const discEl = document.createElement('div');
  discEl.className = 'hint';
  discEl.style.marginBottom = '0';
  discEl.textContent = L('help.about.disclaimer');
  toolCard.appendChild(discEl);
  box.appendChild(toolCard);

  // --- 卡片 2：版本對應與舊版封存（可長期擴充區） ---
  const verCard = document.createElement('div');
  verCard.className = 'card';
  verCard.style.background = '#11111b';

  const verH3 = document.createElement('h3');
  verH3.style.marginBottom = '8px';
  verH3.textContent = L('help.about.sec_versions');
  verCard.appendChild(verH3);

  const verCur = document.createElement('div');
  verCur.style.marginBottom = '10px';
  verCur.innerHTML = L('help.about.ver_current_html', { ver: esc(verStr) });
  verCard.appendChild(verCur);

  if (Array.isArray(HELP_CONFIG.legacyReleases) && HELP_CONFIG.legacyReleases.length > 0) {
    const legLabel = document.createElement('div');
    legLabel.style.cssText = 'font-size:0.84em; color:var(--text-sub); margin-bottom:6px; font-weight:bold;';
    legLabel.textContent = L('help.about.legacy_label');
    verCard.appendChild(legLabel);

    const legList = document.createElement('div');
    legList.className = 'help-about-legacy-list';
    HELP_CONFIG.legacyReleases.forEach(rel => {
      const row = document.createElement('div');
      row.className = 'help-about-legacy-row';

      const left = document.createElement('span');
      left.innerHTML = `<strong>${esc(rel.gameVer)}</strong> <span class="mini-tag" style="margin-left:4px;">${esc(rel.saveVer)}</span>`;
      row.appendChild(left);

      row.appendChild(buildLinkButton(`📦 ${rel.tag}`, rel.url, 'secondary'));
      legList.appendChild(row);
    });
    verCard.appendChild(legList);
  }

  const verFooter = document.createElement('div');
  verFooter.className = 'help-about-savepath';

  const pathWrap = document.createElement('div');
  pathWrap.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px; font-size:0.84em; color:var(--text-sub);';
  const pathLbl = document.createElement('span');
  pathLbl.textContent = L('help.about.save_path_inline');
  const pathCode = document.createElement('code');
  pathCode.style.cssText = 'color:#f9e2af; background:#181825; border:1px solid #313244; border-radius:4px; padding:2px 6px;';
  const aboutMainPath = L('help.welcome.path_main');
  pathCode.textContent = (aboutMainPath && aboutMainPath !== 'help.welcome.path_main') ? aboutMainPath : '<遊戲資料夾>\\save';
  pathWrap.append(pathLbl, pathCode);
  verFooter.appendChild(pathWrap);

  verFooter.appendChild(buildLinkButton(L('help.link.github_releases'), HELP_CONFIG.editorLinks.releases, 'secondary'));
  verCard.appendChild(verFooter);
  box.appendChild(verCard);

  // --- 卡片 3：遊戲本體介紹與支持遊戲原作者（大アザラシ帝国專區） ---
  const gameCard = document.createElement('div');
  gameCard.className = 'card';
  gameCard.style.background = '#11111b';

  const gameH3 = document.createElement('h3');
  gameH3.style.marginBottom = '8px';
  gameH3.textContent = L('help.about.sec_game');
  gameCard.appendChild(gameH3);

  const gameIntro = document.createElement('div');
  gameIntro.style.marginBottom = '10px';
  gameIntro.innerHTML = L('help.about.game_intro_html');
  gameCard.appendChild(gameIntro);

  const creatorSub = document.createElement('div');
  creatorSub.style.cssText = 'font-weight:bold; color:var(--accent-blue); margin-bottom:8px; padding-top:8px; border-top:1px dashed #313244;';
  creatorSub.textContent = L('help.about.sec_links', { creator: HELP_CONFIG.creatorName });
  gameCard.appendChild(creatorSub);

  // 上排：修正補丁、免費體驗版與原作者官方社群（與下方購買清單零重複）
  const gameLinkWrap = document.createElement('div');
  gameLinkWrap.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px;';
  const patchFullLoc = L('help.link.patch');
  gameLinkWrap.appendChild(buildLinkButton(
    (patchFullLoc && patchFullLoc !== 'help.link.patch') ? patchFullLoc : '🛠️ 修正補丁・問題回報 (Ci-en)',
    HELP_CONFIG.links.patchNotes,
    'info'
  ));
  gameLinkWrap.appendChild(buildLinkButton(L('help.link.demo'), HELP_CONFIG.links.demo, 'secondary'));
  gameLinkWrap.appendChild(buildLinkButton(L('help.link.cien'), HELP_CONFIG.links.cien, 'secondary'));
  gameLinkWrap.appendChild(buildLinkButton(L('help.link.twitter'), HELP_CONFIG.links.twitter, 'secondary'));
  gameCard.appendChild(gameLinkWrap);

  // 下方：集中購買清單（免摺疊直接展開，涵蓋 BOOTH 全含 ＋ DLsite 本編／角色 DLC①②／前作）
  const storeSec = document.createElement('div');
  storeSec.id = 'help-about-store';
  storeSec.className = 'help-store-section';

  const storeTitle = document.createElement('div');
  storeTitle.className = 'help-store-sec-title';
  storeTitle.textContent = L('help.dlsite.store_sec_title');
  storeSec.appendChild(storeTitle);

  const novpnCallout = document.createElement('div');
  novpnCallout.className = 'help-dlsite-novpn-callout';
  const novpnTitle = document.createElement('div');
  novpnTitle.className = 'help-dlsite-novpn-callout-title';
  const novpnTitleLoc = L('help.dlsite.novpn_title');
  novpnTitle.textContent = (novpnTitleLoc && novpnTitleLoc !== 'help.dlsite.novpn_title')
    ? novpnTitleLoc
    : '💡 非日本地區免 VPN 購買方法（DLsite）';
  const descEl = document.createElement('div');
  descEl.className = 'help-dlsite-novpn-callout-body';
  const descHtmlLoc = L('help.dlsite.novpn_desc_html');
  if (descHtmlLoc && descHtmlLoc !== 'help.dlsite.novpn_desc_html') {
    descEl.innerHTML = descHtmlLoc;
  } else {
    descEl.textContent = L('help.dlsite.novpn_desc');
  }
  novpnCallout.append(novpnTitle, descEl);
  storeSec.appendChild(novpnCallout);

  const listEl = document.createElement('div');
  listEl.className = 'help-dlsite-novpn-list';

  // 第 1 筆：BOOTH（DLC 全部包含）
  const boothRow = document.createElement('div');
  boothRow.className = 'help-dlsite-novpn-row';
  const boothLeft = document.createElement('div');
  boothLeft.className = 'help-dlsite-novpn-label';
  const boothName = document.createElement('span');
  boothName.textContent = L('help.dlsite.item_booth');
  const boothTag = document.createElement('code');
  boothTag.className = 'help-dlsite-rj-code is-booth';
  boothTag.textContent = 'BOOTH';
  boothLeft.append(boothName, boothTag);
  const boothRight = document.createElement('div');
  boothRight.className = 'help-dlsite-novpn-actions';
  boothRight.appendChild(buildLinkButton(L('help.dlsite.btn_booth'), HELP_CONFIG.links.booth, 'green'));
  boothRow.append(boothLeft, boothRight);
  listEl.appendChild(boothRow);

  // 第 2～5 筆：DLsite 商品與免 VPN 搜尋加購雙連結
  (HELP_CONFIG.dlsiteItems || []).forEach(item => {
    const row = document.createElement('div');
    row.className = 'help-dlsite-novpn-row';

    const left = document.createElement('div');
    left.className = 'help-dlsite-novpn-label';
    const nameSpan = document.createElement('span');
    nameSpan.textContent = L(item.labelKey);
    const idTag = document.createElement('code');
    idTag.className = 'help-dlsite-rj-code';
    idTag.textContent = item.id;
    left.append(nameSpan, idTag);

    const right = document.createElement('div');
    right.className = 'help-dlsite-novpn-actions';
    right.appendChild(buildLinkButton(L('help.dlsite.btn_store'), item.url, 'secondary', { title: hasDlsiteNote ? dlsiteNoteText : '' }));
    right.appendChild(buildLinkButton(L('help.dlsite.btn_novpn'), buildDlsiteNoVpnUrl(item.id), 'green'));

    row.append(left, right);
    listEl.appendChild(row);
  });
  storeSec.appendChild(listEl);

  const moreNote = document.createElement('div');
  moreNote.className = 'help-dlsite-novpn-foot';
  moreNote.textContent = L('help.dlsite.dlc_more_note');
  storeSec.appendChild(moreNote);

  gameCard.appendChild(storeSec);
  box.appendChild(gameCard);

  container.appendChild(box);
}

// ==========================================
// 4. 詳細說明與關於彈窗 (三合一分頁)
// ==========================================
function openHelpModal(defaultTab = "guide", scrollToId = null) {
  currentHelpTab = defaultTab;
  _pendingHelpScrollId = scrollToId || null;
  openModal(L('help.modal.title'), renderHelpModalContent);
}

function _resolveCurrentHelpGuideSectionId() {
  if (typeof saveData === 'undefined' || !saveData) return '';
  const sec = (typeof currentSection === 'string') ? currentSection : '';
  const sub = (typeof currentSubTab === 'string') ? currentSubTab : '';

  if (sec === 'overview') return 'sec7';
  if (sec === 'characters') return 'sec8';
  if (sec === 'design') return 'sec1';
  if ((sec === 'intimacy' && (sub === 'pregnancy_mgr' || sub === 'ongoing_sex')) || (sec === 'influence' && sub === 'dates_mgr')) return 'sec2';
  if ((sec === 'intimacy' && sub === 'sex_detail') || (sec === 'lab' && sub === 'lab_scenarios')) return 'sec3';
  if (sec === 'influence' && (sub === 'hypno_mgr' || sub === 'drug_log')) return 'sec4';
  if (sec === 'influence' && (sub === 'man_ok_mgr' || sub === 'intel_lib' || sub === 'photos_mgr')) return 'sec9';
  if (sec === 'map' || (sec === 'system' && (sub === 'sys_rules' || sub === 'sys_events'))) return 'sec10';
  if ((sec === 'system' && sub === 'save_diff') || (sec === 'lab' && sub === 'lab_sandbox')) return 'sec5';
  if (sec === 'external' || (sec === 'system' && sub === 'sys_titles')) return 'sec6';
  return '';
}

function renderHelpGuideBox(container) {
  const wrap = document.createElement('div');
  wrap.className = 'help-guide-wrap';

  // 1) 頂部常駐卡：快速上手與快捷鍵
  const quickCard = document.createElement('div');
  quickCard.className = 'card';
  quickCard.style.cssText = 'background:#11111b; margin-bottom:0;';
  const qH3 = document.createElement('h3');
  qH3.style.marginBottom = '6px';
  qH3.textContent = L('help.guide.quick_title');
  const qBody = document.createElement('div');
  qBody.className = 'help-guide-accordion-body';
  qBody.innerHTML = L('help.guide.quick_html');
  quickCard.append(qH3, qBody);
  wrap.appendChild(quickCard);

  // 2) 偵測目前所在頁面是否有對應指南條目（有則自動展開該項，無則預設全收合）
  const matchedId = _resolveCurrentHelpGuideSectionId();
  const accList = [];
  let matchedDet = null;

  const toolbar = document.createElement('div');
  toolbar.className = 'help-guide-toolbar';

  const leftTools = document.createElement('div');
  leftTools.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:8px;';

  const hintSpan = document.createElement('span');
  hintSpan.className = 'hint';
  hintSpan.style.margin = '0';
  hintSpan.textContent = L('help.guide.sec_hint');
  leftTools.appendChild(hintSpan);

  const jumpMatchBtn = document.createElement('button');
  jumpMatchBtn.type = 'button';
  jumpMatchBtn.className = 'small-btn info-btn';
  jumpMatchBtn.style.display = 'none';
  jumpMatchBtn.textContent = L('help.guide.btn_jump_current');
  jumpMatchBtn.onclick = () => {
    if (matchedDet) {
      matchedDet.open = true;
      matchedDet.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    }
  };
  leftTools.appendChild(jumpMatchBtn);

  const toggleAllBtn = document.createElement('button');
  toggleAllBtn.type = 'button';
  toggleAllBtn.className = 'small-btn secondary';
  const syncToggleBtnLabel = () => {
    const allOpen = accList.length > 0 && accList.every(d => d.open);
    toggleAllBtn.textContent = allOpen ? L('help.guide.btn_collapse_all') : L('help.guide.btn_expand_all');
  };
  toggleAllBtn.onclick = () => {
    const allOpen = accList.length > 0 && accList.every(d => d.open);
    accList.forEach(d => { d.open = !allOpen; });
    syncToggleBtnLabel();
  };
  toolbar.append(leftTools, toggleAllBtn);
  wrap.appendChild(toolbar);

  // 3) 十大情境實戰指南（依九大主分頁動線排列，單層摺疊；有對應目前分頁則自動展開）
  [
    { id: 'sec7',  titleKey: 'help.guide.sec7_title',  htmlKey: 'help.guide.sec7_html' },
    { id: 'sec8',  titleKey: 'help.guide.sec8_title',  htmlKey: 'help.guide.sec8_html' },
    { id: 'sec3',  titleKey: 'help.guide.sec3_title',  htmlKey: 'help.guide.sec3_html' },
    { id: 'sec2',  titleKey: 'help.guide.sec2_title',  htmlKey: 'help.guide.sec2_html' },
    { id: 'sec9',  titleKey: 'help.guide.sec9_title',  htmlKey: 'help.guide.sec9_html' },
    { id: 'sec4',  titleKey: 'help.guide.sec4_title',  htmlKey: 'help.guide.sec4_html' },
    { id: 'sec10', titleKey: 'help.guide.sec10_title', htmlKey: 'help.guide.sec10_html' },
    { id: 'sec1',  titleKey: 'help.guide.sec1_title',  htmlKey: 'help.guide.sec1_html' },
    { id: 'sec5',  titleKey: 'help.guide.sec5_title',  htmlKey: 'help.guide.sec5_html' },
    { id: 'sec6',  titleKey: 'help.guide.sec6_title',  htmlKey: 'help.guide.sec6_html' }
  ].forEach(sec => {
    const isMatched = Boolean(matchedId && matchedId === sec.id);
    const det = document.createElement('details');
    det.className = `help-guide-accordion${isMatched ? ' is-context-match' : ''}`;
    if (isMatched) {
      det.open = true;
      matchedDet = det;
    }
    det.ontoggle = syncToggleBtnLabel;

    const sum = document.createElement('summary');
    const sumLeft = document.createElement('span');
    sumLeft.className = 'help-guide-sum-title';
    sumLeft.textContent = L(sec.titleKey);
    if (isMatched) {
      const badge = document.createElement('span');
      badge.className = 'mini-tag info';
      badge.textContent = L('help.guide.badge_current_page');
      sumLeft.appendChild(badge);
    }
    sum.appendChild(sumLeft);

    const body = document.createElement('div');
    body.className = 'help-guide-accordion-body';
    body.innerHTML = L(sec.htmlKey);

    det.append(sum, body);
    accList.push(det);
    wrap.appendChild(det);
  });

  if (matchedDet) {
    jumpMatchBtn.style.display = 'inline-flex';
  }
  syncToggleBtnLabel();
  container.appendChild(wrap);
}

function renderHelpModalContent(container) {
  // B7A-BUG-01：保留外層 container 不覆寫，分頁切換一律重繪外層容器，杜絕 .help-modal-body 無限巢狀堆疊
  container.innerHTML = '';
  const helpWrap = document.createElement('div');
  helpWrap.className = 'help-modal-body';
  container.appendChild(helpWrap);

  const tabBar = document.createElement('div');
  tabBar.className = 'pill-group';
  tabBar.style.marginBottom = '14px';

  [
    { id: 'guide', label: L('help.tab.guide') },
    { id: 'changelog', label: L('help.tab.changelog') },
    { id: 'about', label: L('help.tab.about') }
  ].forEach(t => {
    const p = document.createElement('span');
    p.className = `pill ${currentHelpTab === t.id ? 'selected' : ''}`;
    p.textContent = t.label;
    p.onclick = () => {
      currentHelpTab = t.id;
      renderHelpModalContent(container);
      container.scrollTop = 0;
    };
    tabBar.appendChild(p);
  });
  helpWrap.appendChild(tabBar);

  if (currentHelpTab === 'guide') {
    renderHelpGuideBox(helpWrap);
  } else if (currentHelpTab === 'changelog') {
    renderChangelogBox(helpWrap);
  } else if (currentHelpTab === 'about') {
    renderHelpAboutBox(helpWrap);
  }

  if (_pendingHelpScrollId) {
    const targetId = _pendingHelpScrollId;
    _pendingHelpScrollId = null;
    const targetEl = helpWrap.querySelector(`#${targetId}`);
    if (targetEl && typeof targetEl.scrollIntoView === 'function') {
      requestAnimationFrame(() => targetEl.scrollIntoView({ behavior: 'auto', block: 'start' }));
    }
  }
}
