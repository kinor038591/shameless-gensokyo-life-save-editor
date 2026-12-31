// === 主分頁「🔮 寶珠與進度檔」（tab_external_files.js）：記憶寶珠工坊 ＋ 跨周目進度檔獨立子頁 ===

function renderProgressSubTab(area) {
  const host = document.createElement('div');
  host.className = 'card external-progress-subtab';
  if (typeof renderProgressManagerModalBody === 'function') {
    renderProgressManagerModalBody(host, { embedded: true });
  }
  area.appendChild(host);
}

// 主分頁「🔮 寶珠與進度檔」總入口
function renderExternalFilesTab(area) {
  if (currentSubTab === 'progress_mgr') {
    renderProgressSubTab(area);
  } else {
    if (typeof renderOrbsManager === 'function') {
      renderOrbsManager(area);
    }
  }
}
