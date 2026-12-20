// === 主分頁「🔮 寶珠與進度檔」（tab_external_files.js）：記憶寶珠工坊 ＋ 跨周目進度檔 ＋ 系統設定檔獨立子頁 ===

function renderProgressSubTab(area) {
  const host = document.createElement('div');
  host.className = 'card external-progress-subtab';
  if (typeof renderProgressManagerModalBody === 'function') {
    renderProgressManagerModalBody(host, { embedded: true });
  }
  area.appendChild(host);
}

function renderOptionsSubTab(area) {
  const host = document.createElement('div');
  host.className = 'card external-options-subtab';
  if (typeof renderOptionsManagerModalBody === 'function') {
    renderOptionsManagerModalBody(host, { embedded: true });
  }
  area.appendChild(host);
}

// 主分頁「🔮 寶珠與進度檔」總入口
function renderExternalFilesTab(area) {
  if (currentSubTab === 'progress_mgr') {
    renderProgressSubTab(area);
  } else if (currentSubTab === 'options_mgr') {
    renderOptionsSubTab(area);
  } else {
    if (typeof renderOrbsManager === 'function') {
      renderOrbsManager(area);
    }
  }
}
