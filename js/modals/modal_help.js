// === 共用模組：首頁引導畫面 (Welcome Screen) 與 說明/更新日誌/關於彈窗 ===

const HELP_CONFIG = {
  savePathCopy: "%APPDATA%\\Godot\\app_userdata\\GodotEra2\\alpha",
  creatorName: "大アザラシ帝国",
  links: {
    cien: "https://ci-en.dlsite.com/creator/35295",
    demo: "https://ci-en.dlsite.com/creator/35295/article/2021609",
    prevWork: "https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html",
    twitter: "https://x.com/AzarashiEmpire"
  }
};

let currentHelpTab = "guide"; // "guide" | "changelog" | "about"

function copySavePathToClipboard(btnEl) {
  const path = HELP_CONFIG.savePathCopy;
  const onCopied = () => {
    const orig = btnEl.textContent;
    btnEl.textContent = L('help.btn_copied');
    btnEl.classList.add('green-btn');
    setTimeout(() => {
      btnEl.textContent = orig;
      btnEl.classList.remove('green-btn');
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

function buildLinkButton(label, url, theme = "secondary") {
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
  a.style.cssText = `
    display: inline-flex; align-items: center; gap: 4px;
    padding: 5px 10px; border-radius: 6px; font-size: 0.82em; font-weight: bold;
    text-decoration: none; cursor: pointer; transition: filter 0.15s;
    background: ${p.bg}; border: 1px solid ${p.border}; color: ${p.color};
  `;
  a.onmouseenter = () => { a.style.filter = 'brightness(1.2)'; };
  a.onmouseleave = () => { a.style.filter = 'none'; };
  a.textContent = label;
  return a;
}

// ==========================================
// 1) 未載入存檔時：首頁引導畫面（視覺置中偏上）
// ==========================================
function renderWelcomeScreen(area) {
  area.innerHTML = '';

  const outer = document.createElement('div');
  outer.style.cssText = 'min-height:calc(100vh - 130px); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; padding:16px 0 8vh 0; box-sizing:border-box;';

  const wrap = document.createElement('div');
  wrap.className = 'grid';
  wrap.style.cssText = 'width:100%; max-width:1280px;';

  // 卡片 1：快速開始與存檔路徑
  const startCard = document.createElement('div');
  startCard.className = 'card';
  startCard.innerHTML = `
    <h3>${L('help.welcome.start_title')}</h3>
    <div style="font-size:0.86em; line-height:1.65; color:#cdd6f4; margin-bottom:10px;">
      ${L('help.welcome.start_desc')}
    </div>
    <div class="welcome-path-box" style="background:#11111b; border:1px solid #45475a; border-radius:6px; padding:10px; margin-bottom:10px;">
      <div style="font-size:0.78em; color:#a6adc8; margin-bottom:4px;">${L('help.welcome.path_label')}</div>
      <code style="display:block; word-break:break-all; color:#f9e2af; font-size:0.84em; margin-bottom:6px;">${HELP_CONFIG.savePathCopy}</code>
      <div class="welcome-path-full" style="font-size:0.75em; color:#a6adc8; margin-bottom:8px; word-break:break-all;"></div>
    </div>
    <div class="hint" style="margin-bottom:0;">${L('help.welcome.safety_hint')}</div>
  `;
  // 用 textContent 安全填入含 <使用者名稱> 的完整路徑，避免被當成 HTML 標籤吃掉
  startCard.querySelector('.welcome-path-full').textContent = L('help.welcome.path_display');

  const copyBtn = document.createElement('button');
  copyBtn.className = 'small-btn info-btn';
  copyBtn.textContent = L('help.btn_copy_path');
  copyBtn.onclick = () => copySavePathToClipboard(copyBtn);
  startCard.querySelector('.welcome-path-box').appendChild(copyBtn);
  wrap.appendChild(startCard);

  // 卡片 2：核心功能導覽
  const featCard = document.createElement('div');
  featCard.className = 'card';
  featCard.innerHTML = `
    <h3>${L('help.welcome.feat_title')}</h3>
    <div style="font-size:0.85em; line-height:1.75; color:#cdd6f4;">
      ${L('help.welcome.feat_list_html')}
    </div>
  `;
  const openDetailBtn = document.createElement('button');
  openDetailBtn.className = 'small-btn secondary';
  openDetailBtn.style.marginTop = '12px';
  openDetailBtn.textContent = L('help.welcome.btn_open_guide');
  openDetailBtn.onclick = () => openHelpModal('guide');
  featCard.appendChild(openDetailBtn);
  wrap.appendChild(featCard);

  // 卡片 3：遊戲簡介與支持原作者
  const gameCard = document.createElement('div');
  gameCard.className = 'card';
  gameCard.innerHTML = `
    <h3>${L('help.welcome.game_title')}</h3>
    <div style="font-size:0.85em; line-height:1.7; color:#cdd6f4; margin-bottom:12px;">
      ${L('help.about.game_intro_html')}
    </div>
    <div style="font-size:0.82em; color:#a6adc8; margin-bottom:10px;">
      ${L('help.about.creator_line', { creator: HELP_CONFIG.creatorName })}
    </div>
  `;
  const linkBar = document.createElement('div');
  linkBar.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px;';
  linkBar.appendChild(buildLinkButton(L('help.link.demo'), HELP_CONFIG.links.demo, 'green'));
  linkBar.appendChild(buildLinkButton(L('help.link.prev_work'), HELP_CONFIG.links.prevWork, 'purple'));
  linkBar.appendChild(buildLinkButton(L('help.link.cien'), HELP_CONFIG.links.cien, 'info'));
  linkBar.appendChild(buildLinkButton(L('help.link.twitter'), HELP_CONFIG.links.twitter, 'secondary'));
  gameCard.appendChild(linkBar);
  wrap.appendChild(gameCard);

  outer.appendChild(wrap);
  const noticeBar = document.createElement('div');
  noticeBar.style.cssText = 'width:100%; max-width:1280px; box-sizing:border-box; background:#fab38714; border:1px solid #fab38788; border-left:4px solid #fab387; border-radius:8px; padding:12px 16px; font-size:0.84em; line-height:1.7; color:#cdd6f4;';
  noticeBar.innerHTML = L('help.welcome.notice_banner_html');
  outer.appendChild(noticeBar);
  area.appendChild(outer);
}

// ==========================================
// 2) 詳細說明與關於彈窗 (三合一分頁)
// ==========================================
function openHelpModal(defaultTab = "guide") {
  currentHelpTab = defaultTab;
  openModal(L('help.modal.title'), renderHelpModalContent);
}

function renderHelpModalContent(body) {
  body.innerHTML = '';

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
      renderHelpModalContent(body);
    };
    tabBar.appendChild(p);
  });
  body.appendChild(tabBar);

  if (currentHelpTab === 'guide') {
    const box = document.createElement('div');
    box.style.cssText = 'display:flex; flex-direction:column; gap:12px; font-size:0.86em; line-height:1.7; color:#cdd6f4;';
    box.innerHTML = L('help.guide.content_html');
    body.appendChild(box);
  } else if (currentHelpTab === 'changelog') {
    const box = document.createElement('div');
    box.style.cssText = 'display:flex; flex-direction:column; gap:12px; font-size:0.86em; line-height:1.7; color:#cdd6f4;';
    box.innerHTML = L('help.changelog.content_html');
    body.appendChild(box);
  } else if (currentHelpTab === 'about') {
    const box = document.createElement('div');
    box.style.cssText = 'display:flex; flex-direction:column; gap:12px; font-size:0.86em; line-height:1.7; color:#cdd6f4;';
    box.innerHTML = `
      <div class="card" style="background:#11111b;">
        <h3 style="margin-bottom:8px;">${L('help.about.sec_game')}</h3>
        <div>${L('help.about.game_intro_html')}</div>
      </div>
      <div class="card" style="background:#11111b;">
        <h3 style="margin-bottom:8px;">${L('help.about.sec_links', { creator: HELP_CONFIG.creatorName })}</h3>
        <div id="helpAboutLinks" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;"></div>
        <div style="font-size:0.84em; color:#a6adc8;">
          ${L('help.about.save_path_inline')} <code>${HELP_CONFIG.savePathCopy}</code>
        </div>
      </div>
      <div class="hint" style="margin-bottom:0;">${L('help.about.disclaimer')}</div>
    `;
    const lWrap = box.querySelector('#helpAboutLinks');
    lWrap.appendChild(buildLinkButton(L('help.link.demo'), HELP_CONFIG.links.demo, 'small-btn green-btn'));
    lWrap.appendChild(buildLinkButton(L('help.link.prev_work'), HELP_CONFIG.links.prevWork, 'small-btn purple-btn'));
    lWrap.appendChild(buildLinkButton(L('help.link.cien'), HELP_CONFIG.links.cien, 'small-btn info-btn'));
    lWrap.appendChild(buildLinkButton(L('help.link.twitter'), HELP_CONFIG.links.twitter, 'small-btn secondary'));
    body.appendChild(box);
  }
}