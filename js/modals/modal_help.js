// === 共用模組：首頁引導畫面 (Welcome Screen) 與 說明/更新日誌/關於彈窗 ===

const HELP_CONFIG = {
  savePathCopy: "%APPDATA%\\Godot\\app_userdata\\GodotEra2",
  creatorName: "大アザラシ帝国",
  editorAuthor: "kinor038591",
  editorLinks: {
    repo: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor",
    issues: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues",
    releases: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases"
  },
  // 舊版封存清單（集中維護於說明彈窗「關於本工具與連結」，避免首頁隨改版膨脹）
  legacyReleases: [
    {
      gameVer: "Alpha ver 0.14",
      saveVer: "Save v49",
      tag: "v4.8.1 Release",
      url: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.8.1"
    },
    {
      gameVer: "Alpha ver 0.13",
      saveVer: "Save v45",
      tag: "v4.5.1 Release",
      url: "https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1"
    }
  ],
  // 遊戲本體與原作者官方連結（未來正式版發售時可於此補入 booth / dlsite 並將 prevWork 專留於彈窗）
  links: {
    cien: "https://ci-en.dlsite.com/creator/35295",
    demo: "https://ci-en.dlsite.com/creator/35295/article/2058367",
    prevWork: "https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html",
    twitter: "https://x.com/AzarashiEmpire"
  }
};

// 更新日誌版本清單（由新到舊；第 0 筆自動掛載「目前版本」徽章，其餘依序排列）
const CHANGELOG_VERSIONS = ['v4_14', 'v4_13_2', 'v4_13_1', 'v4_13', 'v4_12_1', 'v4_12', 'v4_11_10', 'v4_11_9', 'v4_11_8', 'v4_11_7', 'v4_11_6', 'v4_11_5', 'v4_11_4', 'v4_11_3', 'v4_11_2', 'v4_11', 'v4_10', 'v4_9_4', 'v4_9_3', 'v4_9_2', 'v4_9_1', 'v4_9', 'v4_8_1', 'v4_8', 'v4_7', 'v4_6', 'v4_5_1', 'v4_5', 'v4_4', 'v4_3', 'v4_2', 'v4_1', 'v4_0'];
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

  // 卡片 3：遊戲本體介紹與支持遊戲原作者（維持 4 顆滿版按鈕與左右欄等高）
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
  const verStr = (typeof EDITOR_VERSION === 'string' && EDITOR_VERSION) ? EDITOR_VERSION : 'v4.13.2';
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
  pathCode.textContent = HELP_CONFIG.savePathCopy;
  const copySmallBtn = document.createElement('button');
  copySmallBtn.type = 'button';
  copySmallBtn.className = 'small-btn secondary';
  copySmallBtn.textContent = L('help.btn_copy_path');
  copySmallBtn.onclick = () => copySavePathToClipboard(copySmallBtn);
  pathWrap.append(pathLbl, pathCode, copySmallBtn);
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

  const gameLinkWrap = document.createElement('div');
  gameLinkWrap.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px;';
  gameLinkWrap.appendChild(buildLinkButton(L('help.link.demo'), HELP_CONFIG.links.demo, 'green'));
  gameLinkWrap.appendChild(buildLinkButton(L('help.link.prev_work'), HELP_CONFIG.links.prevWork, 'purple', { title: hasDlsiteNote ? dlsiteNoteText : '' }));
  gameLinkWrap.appendChild(buildLinkButton(L('help.link.cien'), HELP_CONFIG.links.cien, 'info'));
  gameLinkWrap.appendChild(buildLinkButton(L('help.link.twitter'), HELP_CONFIG.links.twitter, 'secondary'));
  gameCard.appendChild(gameLinkWrap);

  if (hasDlsiteNote) {
    const noteEl = document.createElement('div');
    noteEl.style.cssText = 'font-size:0.78em; color:var(--text-muted); margin-top:8px; line-height:1.5;';
    noteEl.textContent = dlsiteNoteText;
    gameCard.appendChild(noteEl);
  }
  box.appendChild(gameCard);

  container.appendChild(box);
}

// ==========================================
// 4. 詳細說明與關於彈窗 (三合一分頁)
// ==========================================
function openHelpModal(defaultTab = "guide") {
  currentHelpTab = defaultTab;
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
}
