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

### ✨ 主要功能

- **🌐 多語言支援**：支援繁體中文、日本語、English（首次開啟自動偵測瀏覽器語系，亦可手動切換）。
- **💞 關係與動態狀態**：男女／同性關係矩陣、好感與心情、隨身道具與屋敷裝修、約會排程與進階參數。
- **🎛️ 角色人設與招募**：全女角九大個性維度、同居男角特質四軸、仲介所待招募候選人設計。
- **📜 經歷稽核與紀錄**：親密快照明細、懷孕認知證據鏈校準、把柄與流言庫、用藥歷史與台詞圖鑑。
- **🗺️ 地圖與系統規則**：幻想鄉 7 區視覺化移動與永久睡房調度、危險日基準定位、債務與殘留清理。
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

### ✨ 主な機能

- **🌐 多言語対応**：繁體中文・日本語・English に対応（初回起動時はブラウザ言語を自動判定）。
- **💞 関係・動的ステータス**：男女／同性関係マトリクス、好感度・機嫌、所持品・屋敷の改装、デート予定・詳細パラメータ。
- **🎛️ キャラ設定・募集管理**：全ヒロインの性格パラメータ、同居人の特性4軸、口入れ屋の募集候補デザイン。
- **📜 経歴・弱み・ログ監査**：個別性交ログ、妊娠認識の証拠チェーン調整、弱み・噂ライブラリ、薬の使用履歴・セリフ図鑑。
- **🗺️ マップ・システム設定**：幻想郷7エリアの視覚的移動・自室割り当て、危険日基準合わせ、借金・残留フラグ消去。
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

### ✨ Features

- **🌐 Multilingual**: Traditional Chinese, Japanese, and English (auto-detects browser language on first visit).
- **💞 Relations & Status**: Relation & hostility matrices, affection/mood, items & mansion upgrades, date plans, and advanced parameters.
- **🎛️ Character & Recruits**: Heroine 9-dimension personality editor, male resident 4-axis traits, and Job Broker recruit designer.
- **📜 History & Logs**: Intimacy snapshots, pregnancy evidence chain sync, intel/rumors library, drug log, and dialogue index.
- **🗺️ Map & System Rules**: Visual 7-zone Gensokyo map & room assignment, danger-day calibration, debt, and residual flag cleanup.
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
