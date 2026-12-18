// === 共用模組：首頁引導畫面 (Welcome Screen) 與 說明/更新日誌/關於彈窗 ===

const HELP_CONFIG = {
  savePathCopy: "%APPDATA%\\Godot\\app_userdata\\GodotEra2",
  creatorName: "大アザラシ帝国",
  links: {
    cien: "https://ci-en.dlsite.com/creator/35295",
    demo: "https://ci-en.dlsite.com/creator/35295/article/2058367",
    prevWork: "https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html",
    twitter: "https://x.com/AzarashiEmpire"
  }
};

// 更新日誌版本清單（由新到舊；第 0 筆自動掛載「目前版本」徽章，其餘依序排列）
const CHANGELOG_VERSIONS = ['v4_9_4', 'v4_9_3', 'v4_9_2', 'v4_9_1', 'v4_9', 'v4_8_1', 'v4_8', 'v4_7', 'v4_6', 'v4_5_1', 'v4_5', 'v4_4', 'v4_3', 'v4_2', 'v4_1', 'v4_0'];
const CHANGELOG_VISIBLE_COUNT = 3;

let currentHelpTab = "guide"; // "guide" | "changelog" | "about"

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

// ==========================================
// 1) 未載入存檔時：首頁引導畫面（非官方聲明置頂 ＋ 固定三欄導覽卡）
// ==========================================
function renderWelcomeScreen(area) {
  area.innerHTML = '';

  const outer = document.createElement('div');
  outer.style.cssText = 'min-height:calc(100vh - 130px); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:var(--gap-main); padding:16px 0 6vh 0; box-sizing:border-box;';

  // 頂部非官方工具與權利聲明條（置於三欄導覽卡上方，寬度隨字級彈性擴寬）
  const noticeBar = document.createElement('div');
  noticeBar.className = 'welcome-inner';
  noticeBar.style.cssText = 'background:#fab38714; border:1px solid #fab38788; border-left:4px solid #fab387; border-radius:8px; padding:11px 16px; font-size:0.84em; line-height:1.65; color:var(--text-main);';
  noticeBar.innerHTML = L('help.welcome.notice_banner_html');
  outer.appendChild(noticeBar);

  const wrap = document.createElement('div');
  wrap.className = 'welcome-grid welcome-inner';

  // 卡片 1：快速開始與存檔路徑（將複製按鈕緊貼 %APPDATA% 快捷路徑，展開路徑退為下方參考）
  const startCard = document.createElement('div');
  startCard.className = 'card';
  startCard.innerHTML = `
    <h3>${L('help.welcome.start_title')}</h3>
    <div style="font-size:0.86em; line-height:1.65; color:var(--text-main); margin-bottom:10px;">
      ${L('help.welcome.start_desc')}
    </div>
    <div class="welcome-path-box" style="background:#11111b; border:1px solid #45475a; border-radius:6px; padding:10px; margin-bottom:10px;">
      <div style="font-size:0.78em; color:var(--text-sub); margin-bottom:6px; line-height:1.5;">${L('help.welcome.path_label')}</div>
      <code style="display:block; word-break:break-all; color:#f9e2af; font-size:0.84em; background:#181825; border:1px solid #313244; border-radius:4px; padding:6px 8px; margin-bottom:8px;">${HELP_CONFIG.savePathCopy}</code>
      <div class="welcome-path-copy-slot" style="margin-bottom:9px;"></div>
      <div style="border-top:1px dashed #313244; padding-top:7px; font-size:0.74em; color:var(--text-muted); line-height:1.5; word-break:break-all;">
        <span class="welcome-path-full"></span>
      </div>
    </div>
    <div class="hint" style="margin-bottom:0;">${L('help.welcome.safety_hint')}</div>
  `;
  // 用 textContent 安全填入含 <使用者名稱> 的完整路徑，避免被當成 HTML 標籤吃掉
  startCard.querySelector('.welcome-path-full').textContent = L('help.welcome.path_display');

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'small-btn info-btn';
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

  // 卡片 3：遊戲本體介紹與支持遊戲原作者（滿版整齊按鈕 ＋ DLsite 地區限制提示）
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

  const linkBar = document.createElement('div');
  linkBar.style.cssText = 'display:flex; flex-direction:column; gap:7px;';
  linkBar.appendChild(buildLinkButton(L('help.link.demo'), HELP_CONFIG.links.demo, 'green', { fullWidth: true }));
  linkBar.appendChild(buildLinkButton(L('help.link.prev_work'), HELP_CONFIG.links.prevWork, 'purple', { fullWidth: true, title: hasDlsiteNote ? dlsiteNoteText : '' }));
  linkBar.appendChild(buildLinkButton(L('help.link.cien'), HELP_CONFIG.links.cien, 'info', { fullWidth: true }));
  linkBar.appendChild(buildLinkButton(L('help.link.twitter'), HELP_CONFIG.links.twitter, 'secondary', { fullWidth: true }));
  gameCard.appendChild(linkBar);

  if (hasDlsiteNote) {
    const dlsiteNote = document.createElement('div');
    dlsiteNote.style.cssText = 'font-size:0.75em; color:var(--text-muted); margin-top:9px; line-height:1.5;';
    dlsiteNote.textContent = dlsiteNoteText;
    gameCard.appendChild(dlsiteNote);
  }
  wrap.appendChild(gameCard);

  outer.appendChild(wrap);
  area.appendChild(outer);
}

// ==========================================
// 2) 更新日誌模組化渲染（自動標記目前版本 ＋ 折疊早期紀錄）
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
// 3) 詳細說明與關於彈窗 (三合一分頁)
// ==========================================
function openHelpModal(defaultTab = "guide") {
  currentHelpTab = defaultTab;
  openModal(L('help.modal.title'), renderHelpModalContent);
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
    };
    tabBar.appendChild(p);
  });
  helpWrap.appendChild(tabBar);

  if (currentHelpTab === 'guide') {
    const box = document.createElement('div');
    box.style.cssText = 'display:flex; flex-direction:column; gap:12px; font-size:0.86em; line-height:1.7; color:var(--text-main);';
    box.innerHTML = L('help.guide.content_html');
    helpWrap.appendChild(box);
  } else if (currentHelpTab === 'changelog') {
    renderChangelogBox(helpWrap);
  } else if (currentHelpTab === 'about') {
    const dlsiteNoteText = L('help.link.dlsite_region_note');
    const hasDlsiteNote = Boolean(dlsiteNoteText && dlsiteNoteText !== 'help.link.dlsite_region_note');

    const box = document.createElement('div');
    box.style.cssText = 'display:flex; flex-direction:column; gap:12px; font-size:0.86em; line-height:1.7; color:var(--text-main);';
    box.innerHTML = `
      <div class="card" style="background:#11111b;">
        <h3 style="margin-bottom:8px;">${L('help.about.sec_game')}</h3>
        <div>${L('help.about.game_intro_html')}</div>
      </div>
      <div class="card" style="background:#11111b;">
        <h3 style="margin-bottom:8px;">${L('help.about.sec_links', { creator: HELP_CONFIG.creatorName })}</h3>
        <div id="helpAboutLinks" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:8px;"></div>
        <div id="helpAboutDlsiteNote" style="display:none; font-size:0.78em; color:var(--text-muted); margin-bottom:8px; line-height:1.5;"></div>
        <div style="font-size:0.84em; color:var(--text-sub);">
          ${L('help.about.save_path_inline')} <code>${HELP_CONFIG.savePathCopy}</code>
        </div>
      </div>
      <div class="hint" style="margin-bottom:0;">${L('help.about.disclaimer')}</div>
    `;
    const lWrap = box.querySelector('#helpAboutLinks');
    lWrap.appendChild(buildLinkButton(L('help.link.demo'), HELP_CONFIG.links.demo, 'green'));
    lWrap.appendChild(buildLinkButton(L('help.link.prev_work'), HELP_CONFIG.links.prevWork, 'purple', { title: hasDlsiteNote ? dlsiteNoteText : '' }));
    lWrap.appendChild(buildLinkButton(L('help.link.cien'), HELP_CONFIG.links.cien, 'info'));
    lWrap.appendChild(buildLinkButton(L('help.link.twitter'), HELP_CONFIG.links.twitter, 'secondary'));
    if (hasDlsiteNote) {
      const noteEl = box.querySelector('#helpAboutDlsiteNote');
      noteEl.textContent = dlsiteNoteText;
      noteEl.style.display = 'block';
    }
    helpWrap.appendChild(box);
  }
}
