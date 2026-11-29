# ふしだら幻想郷生活 — Save Editor v4

[繁體中文](#繁體中文) | [日本語](#日本語) | [English](#english)

🌐 **線上版 / オンライン版 / Online Editor**
👉 **<https://kinor038591.github.io/shameless-gensokyo-life-save-editor/>**

> ⚠️ **IMPORTANT / 重要提醒 / 重要**
>
> - 本工具為非官方玩家自製編輯器，與原作者「**大アザラシ帝国**」無關。**請勿將修改後的存檔問題回報給原作者。**
> - 本ツールは非公式のファンメイド・エディタであり、原作者「**大アザラシ帝国**」様とは一切関係ありません。**改変セーブに関する不具合を原作者様へ報告しないでください。**
> - This is an unofficial fan-made save editor unaffiliated with the creator (**大アザラシ帝国**). **Do NOT report issues caused by edited saves to the game creator.**

---

## 繁體中文

《ふしだら幻想郷生活》（測試體驗版）專用的純前端本機存檔編輯器。

### ⚠️ 使用前須知

- **對應版本**：目前驗證對應測試體驗版 **v0.13**（存檔版本 `45`）。
- **隱私與安全**：本工具 100% 於瀏覽器本機端運行，不會上傳任何存檔檔案。修改前請務必備份原始存檔。
- **開發與更新狀態**：因遊戲仍在開發中且部分底層機制尚待釐清，部分功能可能尚不完整，譯名亦可能與實機略有差異（滑鼠懸停欄位可檢視英文參數）。本專案為個人興趣維護，**將視情況不定期更新**。

### ✨ 主要功能（六大主分頁）

- **🌐 多語言支援**：支援繁體中文、日本語、English（首次開啟自動偵測瀏覽器語系，亦可手動切換）。
- **📊 狀態與關係總覽（純唯讀門面）**：
  - **角色動態狀態總覽**：集中檢視全體女角與現存男角的即時狀態、財務欠款與異常事件提醒（點擊房間直開地圖）。
  - **SVG 視覺化關係網**：動態幾何排版（上下雙排／環形／女角與男角專屬多邊形）、5 層複選圖層濾鏡、點擊聚焦高亮。
  - **男女關係熱力矩陣 & 同性／敵對總覽**：支援女➔男／男➔女／雙向視角與精簡／完整標記切換，內建同性親密度 5 階稱號與批次編輯彈窗。
  - **戰況排行與趨勢**：懷孕與子嗣血統看板、女角爭奪擂台、男方競技場、單檔逐日里程碑泳道圖，以及支援拖曳多份存檔比對的跨日演變折線圖。
- **👤 角色動態編輯 & 情境劇本**：
  - 主角、女角與現存男角個體精修（已離開男角收斂至獨立彈窗）、隨身道具與屋敷裝修、約會排程、掌握情報與進階參數（含後天素質計數、吻痕／傾訴排程、懷孕生父與同步防重置）。
  - **🧪 情境劇本 [實驗]**：6 組一鍵劇本（確立戀人、懷孕、NTR 淪陷、後宮默許、純潔還原、和平重置），提供套用前 2 欄差異預覽與單步復原。
- **🎛️ 角色人設與招募設計**：
  - 全女角九大個性與全男角特質四軸對比表、**角色純淨範本系統 (Blueprint)**（支援差異預覽與整包 JSON 備份匯出／匯入）。
  - 仲介所待招募候選人：內建 8 種權重原型與混沌隨機生成、多語名稱池、撞名檢查與組合紀錄。
- **📜 經歷稽核、把柄與紀錄**：親密經歷總帳與單場快照、輕量危險期紀錄 (`danger_log`)、把柄與流言庫、用藥歷史、關係年表與台詞圖鑑。
- **🗺️ 地圖調度與系統規則**：幻想鄉 7 區視覺化移動與住房調度（支援 `own_rooms` 與同居 `lodge_with`）、危險日基準定位、債務與現場殘留清理。
- **🔮 記憶寶珠與照片庫**：三層記憶寶珠編輯（`save_*.json` / `progress.json` / `orbs/*.json`，含對話名批量替換）、拍攝與偷拍照片相簿。

### 📂 使用方式

1. 直接點擊開啟 **[線上網頁版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)**（免下載，同樣於瀏覽器本機運行），或下載本專案後以瀏覽器開啟 `index.html`。
2. 點擊上方「載入存檔」，或直接將存檔 JSON 拖曳至視窗即可開始編輯。
3. 遊戲預設存檔路徑（可直接貼至 Windows 檔案總管網址列）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 支持原作者（大アザラシ帝国）

- ⬇️ [下載本作試玩版 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [購買前作《ふしだら幻想郷ルームシェア》 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [作者 Ci-en 專頁（更新資訊）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

---

## 日本語

『ふしだら幻想郷生活』（テスト体験版）向けのローカル動作型セーブエディタです。

### ⚠️ ご利用にあたって

- **対応バージョン**：テスト体験版 **v0.13**（セーブ版 `45`）にて動作確認済み。
- **プライバシーと安全**：本ツールはブラウザ上のローカル環境のみで動作し、セーブデータを外部へ送信することはありません。編集前に必ず元データのバックアップをお取りください。
- **開発・更新について**：ゲーム仕様の検証途中およびエディタ開発中のため、一部機能が不完全であったり、表記が実機と異なる場合があります（項目ホバーで内部パラメータを確認可能）。個人制作のため、**更新は不定期**となります。

### ✨ 主な機能（6 大メインタブ）

- **🌐 多言語対応**：繁體中文・日本語・English に対応（初回起動時はブラウザ言語を自動判定）。
- **📊 状態・関係一覧（読み取り専用ダッシュボード）**：
  - **キャラ動的状態一覧**：全ヒロイン・現同居人のステータス、借金、異常・イベント通知を一括確認（現在地クリックでマップ起動）。
  - **SVG 関係図**：動的レイアウト（上下2列／円形／ヒロイン・男キャラ専用多角形）、5種のレイヤー切替、クリック注目モード。
  - **男女関係ヒートマップ & 同性・敵対一覧**：女➔男／男➔女／双方向切替、同性親密度5段階表示と一括編集モーダルを搭載。
  - **戦況ランク・推移**：妊娠・血統リスク一覧、ヒロイン争奪戦、男性陣アリーナ、単体セーブ日別マイルストーン年表、複数セーブのドラッグ＆ドロップ対応日別推移折れ線グラフ。
- **👤 キャラ個別編集 & シナリオマクロ**：
  - 主人公・ヒロイン・同居人の個別編集（退去済み男キャラは専用ウィンドウへ分離）、所持品・屋敷改装、デート予定、把握情報、詳細パラメータ（後天素質カウント・痕跡・報告予定・父親設定と同期機能）。
  - **🧪 シナリオ [実験]**：6種の一括シナリオ（恋人確立・妊娠・NTR陥落・ハーレム黙認・純潔リセット・平和リセット）を事前差分プレビュー＆1ステップ復元付きで適用可能。
- **🎛️ キャラ設定・募集管理**：
  - 全ヒロイン性格・同居人4軸比較表、**キャラテンプレート機能 (Blueprint)**（差分プレビュー＆一括 JSON バックアップ対応）。
  - 口入れ屋の募集候補：8種の傾向別ランダム生成、多言語名前プール、名前重複チェック、セット保存機能。
- **📜 経歴・弱み・ログ監査**：性交履歴明細・個別スナップショット、危険日ログ (`danger_log`)、弱み・噂ライブラリ、薬の使用履歴、関係年表、既読セリフ図鑑。
- **🗺️ マップ配置・システム設定**：幻想郷7エリアの視覚的移動・居住管理（`own_rooms` および同棲 `lodge_with` 対応）、危険日基準合わせ、借金・残留フラグ消去。
- **🔮 記憶の宝珠・写真庫**：3層構造の記憶の宝珠編集（`save_*.json` / `progress.json` / `orbs/*.json`、キャラ名一括置換対応）、撮影・盗撮写真アルバム。

### 📂 使い方

1. **[オンライン版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** をそのままブラウザで開きます（ダウンロード不要・ローカル動作）。または本リポジトリをダウンロードして `index.html` を開きます。
2. 上部の「セーブ読込」ボタンをクリックするか、セーブ JSON をウィンドウへドラッグ＆ドロップします。
3. デフォルトのセーブフォルダ（エクスプローラーのアドレスバーに貼り付け可能）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 原作者様（大アザラシ帝国）公式リンク

- ⬇️ [体験版ダウンロード (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [前作『ふしだら幻想郷ルームシェア』購入 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [作者 Ci-en ページ（更新情報）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

---

## English

A pure client-side local save editor for *Shameless Gensokyo Life* (`ふしだら幻想郷生活`) Test Demo.

### ⚠️ Notice

- **Supported Version**: Verified for Test Demo **v0.13** (save version `45`).
- **Privacy & Safety**: Runs 100% locally in your browser—no files are ever uploaded. Always back up your original save before editing.
- **Development & Updates**: Because the game is still in development and not all mechanics are fully understood yet, some features may be incomplete and labels may differ slightly from in-game text (hover over fields to inspect raw JSON keys). Maintained as a hobby project with **irregular updates**.

### ✨ Features (6 Main Tabs)

- **🌐 Multilingual**: Traditional Chinese, Japanese, and English (auto-detects browser language on first visit).
- **📊 Status & Relations (Read-Only Overview)**:
  - **Live Status Board**: View all heroines and active residents' live stats, debts, and event alerts at a glance (click locations to open the map).
  - **SVG Relationship Graph**: Dynamic geometric layouts (Two Rows / Circle / Heroine & Men Polygons), 5 toggleable layers, and click-to-focus highlighting.
  - **Relation & Same-Sex Heatmaps**: F➔M / M➔F / Both perspective switching, compact/full flag toggles, 5-tier friendship labels, and a Batch Edit modal.
  - **Rivalry & Trends**: Pregnancy & bloodline risk board, heroine rivalry arena, male performance arena, single-save daily milestone swimlanes, and drag-and-drop multi-save trend line charts.
- **👤 Character Editor & Scenarios**:
  - Individual editors for Protagonist, Heroines, and Active Residents (departed men separated into a dedicated modal), items & mansion upgrades, date plans, intel viewer, and advanced parameters (talent counters, marks, pending reports, pregnancy father fields & sync).
  - **🧪 Scenarios [Exp]**: 6 one-click scenario macros (Establish Lovers, Pregnancy, NTR Fall, Accepted Harem, Pure Reset, Mansion Peace Reset) with 2-column diff preview and single-step undo.
- **🎛️ Character & Recruits**:
  - Heroine 9-dimension & male 4-axis comparison tables, **Character Blueprints** (save/apply with diff preview & full JSON backup export/import).
  - Job Broker Recruits: 8 weighted archetypes + chaos randomizer, localized name pools, duplicate name warnings, and saved rosters.
- **📜 History, Intel & Logs**: Intimacy ledger & snapshots, lightweight `danger_log` cleaner, intel/rumors library, drug log, relationship timeline, and dialogue index.
- **🗺️ Map & System Rules**: Visual 7-zone Gensokyo map & housing manager (supports both `own_rooms` and `lodge_with` lodging), danger-day calibration, debt, and residual flag cleanup.
- **🔮 Orbs & Photos**: 3-tier Memory Orb editor (`save_*.json` / `progress.json` / `orbs/*.json`, with batch dialogue name replace), camera photos, and spy shots.

### 📂 How to Use

1. Open the **[Online Editor](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** directly in your browser (no download required, runs 100% locally), or download this repository and open `index.html`.
2. Click **Load Save** or drag & drop your save JSON directly onto the window.
3. Default save folder (paste into File Explorer address bar):

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 Support the Creator (大アザラシ帝国)

- ⬇️ [Download Demo (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [Buy Previous Game: *Shameless Gensokyo Roomshare* (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [Creator's Ci-en Page (Updates)](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [Creator's X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)
