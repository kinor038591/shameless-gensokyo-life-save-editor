# ふしだら幻想郷生活 - Save Editor

[![Online Editor](https://img.shields.io/badge/Online%20Editor-Live-89b4fa)](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)
[![Updated](https://img.shields.io/github/last-commit/kinor038591/shameless-gensokyo-life-save-editor?label=Updated&color=f9e2af)](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/commits/main)
[![Game](https://img.shields.io/badge/Game-ver%201.00--1.02%20(Save%20v54)-a6e3a1)](#繁體中文)
[![License](https://img.shields.io/github/license/kinor038591/shameless-gensokyo-life-save-editor?color=cba6f7)](./LICENSE)

[繁體中文](#繁體中文) | [简体中文](#简体中文) | [日本語](#日本語) | [English](#english) | [한국어](#한국어)

🌐 **線上版 / 在线版 / オンライン版 / Online Editor / 온라인 에디터**
👉 **<https://kinor038591.github.io/shameless-gensokyo-life-save-editor/>**

📦 **離線版下載 / 离线版下载 / オフライン版 / Offline ZIP / 오프라인 ZIP (`main`)**
👉 **[Download Latest ZIP](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/archive/refs/heads/main.zip)**（解壓後雙擊 `index.html` / Extract & open `index.html`）

---

## 繁體中文

《放蕩幻想鄉生活》專用的純前端本機存檔編輯器。支援繁體中文、简体中文、日本語、English、한국어五語介面，100% 於瀏覽器本機運行、零檔案上傳。

### ⚠️ 使用前須知與權利聲明

- **對應版本**：支援遊戲 **ver 1.00–1.02（`Save v54`）**，讀入較低或較高版本存檔時會自動顯示提醒（較舊存檔可先於最新版遊戲另存升級）。
- **工具作者與問題回報**：本工具由個人玩家（**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**）製作維護，與遊戲原作者「**大アザラシ帝国**」無任何關聯。若遇到本工具的操作異常或因修改存檔導致的遊戲問題，請至本專案 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 回報，請勿向遊戲原作者反映編輯器相關問題。
- **非反編譯與權利尊重**：僅根據正常遊玩產生的存檔（JSON）結構觀察製作，**未對遊戲本體進行解析／反編譯，亦未收錄或再散布任何遊戲圖片、音訊或劇情腳本**（多語字典僅引用遊戲介面名詞與簡短說明文字以對應存檔欄位）；若遊戲原作者提出停止公開或刪除要求，將立即配合處理。
- **授權與第三方聲明**：本專案自撰程式碼採 **[MIT License](./LICENSE)** 授權；遊戲原名、實機原文與東方 Project 角色設定不在 MIT 授權範圍內，詳見 **[NOTICE.md](./NOTICE.md)**。
- **隱私與開發狀態**：100% 本機運行零上傳，修改前請務必備份原始存檔。本專案為個人興趣不定期更新，若發現介面譯名與實機略有差異（滑鼠懸停欄位可看原鍵名），歡迎附截圖或原文至 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 協助指正。

### ✨ 可以改什麼？能改到什麼程度？

| 想調整什麼 | 可以改到什麼程度 |
| :--- | :--- |
| **角色數值與人設** | 主角能力／金錢／道具／裝修／全 157 項成就與新版心得（含房東等級、42 項心得樹與超點番外）、12 女角與房客的好感／心情／開發度／個性／素質與**角色數值鎖定（含雙向同性親密度鎖）**、範本備份套用、原型重骰、房客增刪調序與職業介紹所 |
| **戀愛、懷孕與關係** | 直接調整關係狀態與同性親密度、微調現行懷孕（天數／生父認知／候選／子嗣）或一鍵安排懷孕、危險日自動推算與重骰、一鍵純潔還原或定向抹除記憶與殘留 |
| **即時實況介入** | 中途介入**進行中的親密事件**（戴套／內射／體力／量表，支援多人後宮與房客預排劇本檢視）、調整或安全中斷**進行中的約會行程**、管理當日／未來特殊事件與房間門鎖 |
| **間接手段與催眠** | 施放或解除 5 種藥品與房間薰香、管理角色把柄／流言／相片與偷拍相機、管理**催眠裝置（階段 0–6、全 13 技支援超點）**、女角催眠深度與 19 項永久暗示、今日認知覆寫、改寫額度重置與房客催眠威脅 |
| **地圖與住房安排** | 全幻想鄉 8 區 49 房視覺化移動、安排主角／女角／房客同居、房客「搬至長屋 ⇄ 邀回宅邸」、請出幻想鄉、**外出保留關係與請回幻想鄉**（並提供無住房與突破 5 人上限實驗開關） |
| **總覽分析與防呆** | 12 女角即時狀態、SVG 關係網、熱力矩陣、戰況排行與多存檔趨勢折線圖、**結局紀錄與圖鑑（交叉比對進度檔）**、雙存檔差異比對、**本次異動確認（單項還原）**、**數值快照自動套用**與 6 組快捷情境設定 |
| **支援檔案類型** | 直接拖曳自動辨識 3 類檔案：主存檔 (`save_*.json`)、跨周目進度檔 (`progress.json`，含全畫廊解鎖開關)、記憶寶珠 (`orbs/*.json`，含多人後宮逐人結算、滿足度折線圖與影格時間軸) |

> 💡 完整分頁導覽、快捷鍵（`1`～`9` / `Q`・`E` / `Esc`）與操作技巧請於工具右上角點擊「**📘 說明**」檢視。

### 📂 使用方式

1. 直接開啟 **[線上網頁版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)**（免下載，同樣於瀏覽器本機運行），或下載本專案後開啟 `index.html`。
2. 點擊上方「載入存檔」，或直接將支援的 JSON 檔案拖曳至視窗即可開始編輯。
3. 遊戲預設存檔位置（與 `ShamelessGensokyoLife.exe` 同層的 `save` 資料夾）：

   ```text
   <遊戲資料夾>\save
   ```

   > 若將遊戲放於 `Program Files` 等無寫入權限資料夾，遊戲會改存於 `%APPDATA%\Godot\app_userdata\GodotEra2`。

### 🔗 支持遊戲原作者（大アザラシ帝国）

- 🛒 **購買遊戲本編與 DLC**：[BOOTH（DLC 全部包含）](https://azarashiempire.booth.pm/items/9575559) ｜ [DLsite 本編](https://www.dlsite.com/aix/work/=/product_id/RJ01806157.html)（免 VPN 加購：[全系列搜尋頁（本編＋全 DLC）](https://www.dlsite.com/maniax/fsr/=/keyword/%E3%81%B5%E3%81%97%E3%81%A0%E3%82%89%E5%B9%BB%E6%83%B3%E9%83%B7%E7%94%9F%E6%B4%BB)）
- 🛠️ [官方修正補丁・問題回報 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2084587)
- ⬇️ [下載免費體驗版 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 📰 [遊戲原作者 Ci-en 專頁（發售公告、DLC 與更新補丁）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [遊戲原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 非日本地區若直接開啟 DLsite 商品頁自動跳轉首頁，點擊上方免 VPN 搜尋頁連結即可於搜尋結果直接加入購物車購買（購買後可自購買履歷或 DLsite Play 下載）。

---

## 简体中文

《放荡幻想乡生活》专用的纯前端本地存档编辑器。支持繁體中文、简体中文、日本語、English、한국어五语界面，100% 在浏览器本地运行、零文件上传。

### ⚠️ 使用前须知与权利声明

- **对应版本**：支持游戏 **ver 1.00–1.02（`Save v54`）**，读入较低或较高版本存档时会自动显示提醒（较旧存档可先于最新版游戏另存升级）。
- **工具作者与问题反馈**：本工具由个人玩家（**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**）制作维护，与游戏原作者「**大アザラシ帝国**」无任何关联。若遇到本工具的操作异常或因修改存档导致的游戏问题，请至本项目 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 反馈，请勿向游戏原作者反馈编辑器相关问题。
- **非反编译与权利尊重**：仅根据正常游玩产生的存档（JSON）结构观察制作，**未对游戏本体进行解析／反编译，亦未收录或再分发任何游戏图片、音频或剧情脚本**（多语字典仅引用游戏界面名词与简短说明文字以对应存档字段）；若游戏原作者提出停止公开或删除要求，将立即配合处理。
- **授权与第三方声明**：本项目自撰代码采用 **[MIT License](./LICENSE)** 授权；游戏原名、实机原文与东方 Project 角色设定不在 MIT 授权范围内，详见 **[NOTICE.md](./NOTICE.md)**。
- **隐私与开发状态**：100% 本地运行零上传，修改前请务必备份原始存档。本项目为个人兴趣不定期更新，若发现界面译名与实机略有差异（鼠标悬停字段可看原键名），欢迎附截图或原文至 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 协助指正。

### ✨ 可以改什么？能改到什么程度？

| 想调整什么 | 可以改到什么程度 |
| :--- | :--- |
| **角色数值与人设** | 主角能力／金钱／道具／装修／全 157 项成就与新版心得（含房东等级、42 项心得树与超点番外）、12 女角与房客的好感／心情／开发度／个性／素质与**角色数值锁定（含双向同性亲密度锁）**、模板备份套用、原型重骰、房客增删调序与职业介绍所 |
| **恋爱、怀孕与关系** | 直接调整关系状态与同性亲密度、微调现行怀孕（天数／生父认知／候选／子嗣）或一键安排怀孕、危险日自动推算与重骰、一键纯洁还原或定向抹除记忆与残留 |
| **即时实况介入** | 中途介入**进行中的亲密事件**（戴套／内射／体力／量表，支持多人后宫与房客预排剧本检视）、调整或安全中断**进行中的约会行程**、管理当日／未来特殊事件与房间门锁 |
| **间接手段与催眠** | 施放或解除 5 种药品与房间熏香、管理角色把柄／流言／相片与偷拍相机、管理**催眠装置（阶段 0–6、全 13 技支持超点）**、女角催眠深度与 19 项永久暗示、今日认知覆写、改写额度重置与房客催眠威胁 |
| **地图与住房安排** | 全幻想乡 8 区 49 房可视化移动、安排主角／女角／房客同居、房客“搬至长屋 ⇄ 邀回宅邸”、请出幻想乡、**外出保留关系与请回幻想乡**（并提供无住房与突破 5 人上限实验开关） |
| **总览分析与防呆** | 12 女角实时状态、SVG 关系网、热力矩阵、战况排行与多存档趋势折线图、**结局记录与图鉴（交叉比对进度档）**、双存档差异比对、**本次异动确认（单项还原）**、**数值快照自动套用**与 6 组快捷情境设置 |
| **支持文件类型** | 直接拖拽自动识别 3 类文件：主存档 (`save_*.json`)、跨周目进度档 (`progress.json`，含全画廊解锁开关)、记忆宝珠 (`orbs/*.json`，含多人后宫逐人结算、满足度折线图与影格时间轴) |

> 💡 完整分页导览、快捷键（`1`～`9` / `Q`・`E` / `Esc`）与操作技巧请于工具右上角点击“**📘 说明**”查看。

### 📂 使用方式

1. 直接打开 **[在线网页版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)**（免下载，同样在浏览器本地运行），或下载本项目后打开 `index.html`。
2. 点击上方“加载存档”，或直接将支持的 JSON 文件拖拽至窗口即可开始编辑。
3. 游戏默认存档位置（与 `ShamelessGensokyoLife.exe` 同层的 `save` 文件夹）：

   ```text
   <游戏文件夹>\save
   ```

   > 若将游戏放于 `Program Files` 等无写入权限文件夹，游戏会改存于 `%APPDATA%\Godot\app_userdata\GodotEra2`。

### 🔗 支持游戏原作者（大アザラシ帝国）

- 🛒 **购买游戏本体与 DLC**：[BOOTH（DLC 全部包含）](https://azarashiempire.booth.pm/items/9575559) ｜ [DLsite 本体](https://www.dlsite.com/aix/work/=/product_id/RJ01806157.html)（免 VPN 加购：[全系列搜索页（本体＋全 DLC）](https://www.dlsite.com/maniax/fsr/=/keyword/%E3%81%B5%E3%81%97%E3%81%A0%E3%82%89%E5%B9%BB%E6%83%B3%E9%83%B7%E7%94%9F%E6%B4%BB)）
- 🛠️ [官方修正补丁・问题反馈 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2084587)
- ⬇️ [下载免费体验版 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 📰 [游戏原作者 Ci-en 专页（发售公告、DLC 与更新补丁）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [游戏原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 非日本地区若直接打开 DLsite 商品页自动跳转首页，点击上方免 VPN 搜索页链接即可在搜索结果直接加入购物车购买（购买后可自购买记录或 DLsite Play 下载）。

---

## 日本語

『ふしだら幻想郷生活』向けのローカル動作型・非公式セーブエディタです。5 言語 UI（繁體中文・简体中文・日本語・English・한국어）に対応し、ブラウザ上のローカル環境のみで動作します。

### ⚠️ ご利用にあたって・権利表記

- **対応バージョン**：ゲーム **ver 1.00–1.02（`Save v54`）** に対応しています。より古い・新しいバージョン読込時は自動で通知します（古いセーブは最新版ゲームで一度上書き保存してからご利用ください）。
- **ツール制作者・不具合報告先**：本ツールは個人（**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**）が制作・管理しており、ゲーム原作者「**大アザラシ帝国**」様とは無関係です。本ツールの不具合やセーブ編集に起因するトラブルはゲーム原作者様へ問い合わせず、本プロジェクトの **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** へご報告ください。
- **非公式・非逆コンパイルについて**：通常プレイで生成されるセーブデータ（JSON）の観察のみに基づいて作成しています。**ゲーム本体の解析・逆コンパイルや内部データの抽出、画像・音声・シナリオ等の収録・再配布は一切行っていません**（多言語辞書にはセーブ項目対応のためゲーム内 UI 用語および簡潔な説明表記のみ引用しています）。ゲーム原作者様より公開停止や削除のご要請があった場合は速やかに対応いたします。
- **ライセンス・第三者権利表記**：本プロジェクト自作コードのライセンスは **[MIT License](./LICENSE)** です。ゲーム名称・ゲーム内原文および東方 Project の設定等は対象外であり、詳細は **[NOTICE.md](./NOTICE.md)** をご確認ください。
- **プライバシーと更新について**：データは外部へ一切送信されません（編集前のバックアップを推奨）。個人制作のため更新は不定期です。実機表記との違いにお気づきの際は、項目ホバーでキー名を確認のうえ **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** へお知らせください。

### ✨ 何をどこまで編集できる？

| 項目 | 編集・操作できる範囲 |
| :--- | :--- |
| **ステータス・キャラ設定** | 主人公の能力・所持金・所持品・改装・全 157 実績＆新版心得（大家レベル・42種心得・超過＆番外対応）、12 ヒロイン＆下宿人の好感・気分・開発度・個性・素質および**数値ロック（双方向同性親密度ロック対応）**、テンプレート保存＆原型別再抽選、下宿人の追加・削除・並替・口入れ屋 |
| **恋愛・妊娠・関係整理** | 関係状態＆同性親密度の編集、妊娠中の直接微調整（日数・父親認識・候補・出産履歴）や新規妊娠設定、危険日の自動算出＆ランダム位相、一括純潔復元・個別記憶／痕跡消去 |
| **進行中シーンへの介入** | **進行中の親密シーン**への途中介入（避妊・中出し・体力・ゲージ、ハーレム＆下宿人予定スクリプト閲覧対応）、**進行中デート**のコース変更や安全中断、当日／予定イベント管理、23 室の施錠切替 |
| **間接工作・催眠システム** | 5 種の薬・部屋お香の適用／解除、把握情報・人里の噂・写真庫・盗撮カメラ管理、**催眠装置（段階 0〜6・全 13 スキル超過配分対応）**、ヒロイン催眠深度・19 種の永続暗示・今日の認識上書き・改変枠リセット、下宿人の催眠＆脅迫管理 |
| **マップ・居住管理** | 幻想郷 8 エリア 49 室の移動、主人公／ヒロイン／下宿人の同棲設定、下宿人の「長屋へ移動 ⇄ 屋敷へ戻す」、退去、**関係保持の外出＆復帰**（部屋なし・5 人上限解除の実験スイッチ対応） |
| **全体分析・安全機能** | 12 ヒロイン動的状態、SVG 関係図、関係マトリクス、戦況ランク＆複数セーブ推移グラフ、**エンディング記録＆図鑑（進捗ファイル既読照合）**、2 セーブ差分比較、**今回の変更確認（個別復元）**、**スナップショット自動適用**、6 種のシチュエーション設定 |
| **対応ファイル形式** | ドラッグ＆ドロップ自動判別：メインセーブ (`save_*.json`)、進捗ファイル (`progress.json`・ギャラリー全解放対応)、記憶の宝珠 (`orbs/*.json`・ハーレム個別精算＆満足度グラフ・コマ送り対応) |

> 💡 各タブの詳しい機能やショートカット（`1`〜`9` / `Q`・`E` / `Esc`）はツール右上の「**📘 ガイド**」から確認できます。

### 📂 使い方

1. **[オンライン版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** をブラウザで開く（ダウンロード不要・ローカル動作）、または本リポジトリをダウンロードして `index.html` を開きます。
2. 上部の「セーブ読込」を押すか、対応 JSON ファイルをウィンドウへドラッグ＆ドロップします。
3. デフォルトのセーブ保存先（`ShamelessGensokyoLife.exe` と同じフォルダ内の `save`）：

   ```text
   <ゲームフォルダ>\save
   ```

   > `Program Files` など書き込み権限の無い場所に置いた場合は、`%APPDATA%\Godot\app_userdata\GodotEra2` に保存されます。

### 🔗 ゲーム原作者様（大アザラシ帝国）公式リンク

- 🛒 **ゲーム本編・DLC を購入**：[BOOTH（DLC 全部入り）](https://azarashiempire.booth.pm/items/9575559) ｜ [DLsite 本編](https://www.dlsite.com/aix/work/=/product_id/RJ01806157.html)（VPN 不要検索：[シリーズ一覧（本編＋全 DLC）](https://www.dlsite.com/maniax/fsr/=/keyword/%E3%81%B5%E3%81%97%E3%81%A0%E3%82%89%E5%B9%BB%E6%83%B3%E9%83%B7%E7%94%9F%E6%B4%BB)）
- 🛠️ [公式修正パッチ・不具合報告 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2084587)
- ⬇️ [無料体験版ダウンロード (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 📰 [ゲーム原作者 Ci-en ページ（発売情報・DLC・更新パッチ）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [ゲーム原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 日本外地域から DLsite 作品ページがトップへリダイレクトされる場合、上記の VPN 不要検索リンクから検索結果上で直接カートへ追加して購入できます（購入後は購入履歴または DLsite Play からダウンロード可能）。

---

## English

A pure client-side local unofficial save editor for *Shameless Gensokyo Life* (`ふしだら幻想郷生活`). Supports 5 languages (繁體中文 / 简体中文 / 日本語 / English / 한국어) and runs 100% locally in your browser with zero file uploads.

### ⚠️ Notice & Rights

- **Supported Version**: Targets game **ver 1.00–1.02 (`Save v54`)**, with automatic alerts when loading older or newer save versions (older saves can be upgraded by re-saving in the latest game).
- **Tool Maintainer & Bug Reports**: Independently maintained by **[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)** and unaffiliated with the game creator (**大アザラシ帝国**). Please report editor bugs or issues caused by edited saves via **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** rather than contacting the game creator.
- **No Decompiling & Creator Rights**: Built strictly by observing save files (JSON) generated during normal gameplay. **No decompiling, reverse-engineering, or game assets (images, audio, or story scripts) are included or redistributed** (localization dictionaries only reference in-game UI terms and brief labels for save-field mapping). Any request from the game creator to cease distribution or remove this tool will be honored promptly.
- **License & Third-Party Notice**: Original code in this repository is licensed under the **[MIT License](./LICENSE)**. In-game text/translations and Touhou Project IP are excluded and belong to their respective owners; see **[NOTICE.md](./NOTICE.md)** for details.
- **Privacy & Updates**: Runs 100% locally with zero uploads (always back up original saves first). Maintained as an irregular hobby project; if in-game wording differs (hover any field to see its JSON key), feel free to report via **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)**.

### ✨ What Can You Edit?

| Category | What's Supported |
| :--- | :--- |
| **Stats, Traits & Roster** | PC abilities, money, inventory, upgrades, all 157 achievements & 42-skill Kokoroe tree (Landlord Lv 1–20, over-spend & bonus skills); all 12 heroines & residents' affection, mood, dev, traits, talents & **character stat locks (including symmetrical same-sex intimacy locks)**; Blueprints, archetype reroll, resident add/remove/reorder & Job Broker |
| **Romance, Pregnancy & Cleanup** | Edit relations & same-sex intimacy, tune active pregnancies (days, believed father, candidates, children) or create new ones, auto-calculated Danger Days & phase reroll, one-click Pure Reset or targeted memory/trace cleanup |
| **Live Scene Intervention** | Intervene mid-scene in **ongoing intimacy acts** (condoms, creampie intent, AI stamina, gauges, plus multi-heroine harem & boarder action-queue views), edit/extend or safely abort **ongoing dates**, manage daily/scheduled special events & 23 lockable doors |
| **Influence & Hypnosis** | Apply or clear 5 medications & room incense, manage character intel, village rumors, hidden cameras & unified album, plus a dedicated **Hypnosis System** (device stages 0–6 & all 13 skills w/ over-spend, heroine depth, 19 permanent suggestions, daily perception overrides, rewrite quota resets & resident hypnosis/leverage control) |
| **Map & Housing** | Visual movement across all 8 zones / 49 rooms, cohabitation setups (PC / heroine / resident), resident Longhouse ⇄ Manor transfers, permanent departure, **relation-preserving Temporary Away & Return Resident** (plus experimental homeless & 5-cap override toggles) |
| **Analytics & Safety Net** | 12-heroine live board, SVG Relationship Graph, heatmaps, Rivalry & Trends with multi-save charts, **Endings tracker & catalog (cross-checked with progress file)**, Save Diff comparison, **Session Changes review (per-field undo)**, **auto-applying Snapshots**, and 6 quick Scenario Presets |
| **Supported File Types** | Drag & drop auto-detection for 3 file types: Main Saves (`save_*.json`), Progress File (`progress.json` w/ full-gallery unlock), and Memory Orbs (`orbs/*.json` w/ multi-heroine harem per-member breakdown, satisfaction charts & step timeline) |

> 💡 Click **📘 Guide** in the top-right corner of the editor for detailed per-tab help and keyboard shortcuts (`1`–`9` / `Q`・`E` / `Esc`).

### 📂 How to Use

1. Open the **[Online Editor](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** directly in your browser (no download required, 100% local), or download this repo and open `index.html`.
2. Click **Load Save** or drag & drop any supported JSON file directly onto the window.
3. Default save folder (inside the `save` folder next to `ShamelessGensokyoLife.exe`):

   ```text
   <Game Folder>\save
   ```

   > If placed in a write-protected directory (such as `Program Files`), saves fall back to `%APPDATA%\Godot\app_userdata\GodotEra2`.

### 🔗 Support the Game Creator (大アザラシ帝国)

- 🛒 **Buy Game & DLCs**: [BOOTH (All DLCs Included)](https://azarashiempire.booth.pm/items/9575559) ｜ [DLsite (Base Game)](https://www.dlsite.com/aix/work/=/product_id/RJ01806157.html) (VPN-free cart: [Search Base + All DLCs](https://www.dlsite.com/maniax/fsr/=/keyword/%E3%81%B5%E3%81%97%E3%81%A0%E3%82%89%E5%B9%BB%E6%83%B3%E9%83%B7%E7%94%9F%E6%B4%BB))
- 🛠️ [Official Patches & Bug Reports (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2084587)
- ⬇️ [Download Free Trial (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 📰 [Game Creator's Ci-en Page (Release Notes, DLCs & Patches)](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [Game Creator's X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ Outside Japan, if DLsite store pages redirect to the homepage, use the VPN-free search link above to add items directly to your cart from the search results (downloadable via purchase history or DLsite Play).

---

## 한국어

『문란한 환상향 생활(ふしだら幻想郷生活)』 전용 순수 클라이언트 로컬 비공식 세이브 에디터입니다. 5개 언어 UI(繁體中文 / 简体中文 / 日本語 / English / 한국어)를 지원하며 100% 브라우저 로컬 환경에서만 동작합니다.

### ⚠️ 사용 전 안내 및 권리 표기

- **지원 버전**: 게임 **ver 1.00–1.02(`Save v54`)** 기준이며, 더 낮거나 높은 버전의 세이브를 불러오면 자동으로 안내를 표시합니다(이전 세이브는 최신 버전 게임에서 다시 저장해 업그레이드할 수 있습니다).
- **도구 제작자 및 오류 제보**: 본 도구는 개인(**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**)이 제작·관리하며 게임 원작자(**大アザラシ帝国**)와 무관합니다. 에디터 오류나 세이브 수정으로 발생한 문제는 게임 원작자에게 문의하지 마시고 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)**로 제보해 주세요.
- **비역컴파일 및 권리 존중**: 일반 플레이에서 생성되는 세이브 파일(JSON) 관찰만을 바탕으로 제작되었습니다. **게임 본체의 분석·역컴파일, 리소스 추출 및 게임 소재(이미지·음성·시나리오 등)의 수록·재배포는 일절 하지 않았습니다** (다국어 사전에는 세이브 항목 대응을 위한 인게임 UI 용어와 짧은 설명 표기만 인용합니다). 원작자의 공개 중단 또는 삭제 요청 시 즉시 조치하겠습니다.
- **라이선스 및 제3자 권리 고지**: 본 프로젝트에서 직접 작성한 코드는 **[MIT License](./LICENSE)**가 적용됩니다. 게임 원문·번역 및 동방 Project 설정은 적용 대상에서 제외되며, 자세한 내용은 **[NOTICE.md](./NOTICE.md)**를 참고해 주세요.
- **개인정보 및 업데이트**: 외부 업로드 없이 100% 로컬에서 동작하며 편집 전 백업을 권장합니다. 개인 취미로 비정기 업데이트되며, 실제 게임 표기와 다른 부분은(항목 호버로 키 이름 확인 가능) **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)**로 제보해 주세요.

### ✨ 무엇을 어느 정도까지 편집할 수 있나요?

| 항목 | 편집 및 제어 가능 범위 |
| :--- | :--- |
| **능력치·성향·로스터** | 주인공 능력치·소지금·소지품·개조·전체 157 업적 및 신판 마음가짐(집주인 레벨·42종 스킬·초과/번외 지원), 12히로인 및 하숙인의 호감·기분·개발도·성향·소질 및 **캐릭터 수치 잠금(양방향 동성 친밀도 잠금 포함)**, 프리셋 백업/적용, 원형별 리롤, 하숙인 추가·삭제·정렬 및 직업소개소 |
| **연애·임신·기록 정리** | 관계 상태 및 동성 친밀도 편집, 진행 중인 임신 미세 조정(일수·친부 인식·후보·출산 기록) 및 신규 임신 설정, 위험일 자동 계산·랜덤 위상, 원클릭 순결 복원 또는 지정 기억/잔류 삭제 |
| **진행 중 실황 개입** | **진행 중인 친밀 장면** 중도 개입(피임·질내사정 의향·체력·게이지, 다인 하렘·하숙인 예정 스크립트 조회 지원), **진행 중인 데이트** 코스 변경 및 안전 중단, 당일/예약 특수 이벤트 및 23실 잠금 관리 |
| **간접 수단 및 최면** | 5종 약물 및 방 향 투여/해제, 캐릭터 약점·소문·몰래카메라·통합 사진첩 관리, **최면 장치(단계 0~6·전체 13종 스킬 초과 배분 지원)**·히로인 최면 깊이 및 19종 영구 암시·오늘의 인식 덮어쓰기·개변 한도 초기화·하숙인 최면 및 협박 관리 |
| **지도 및 주거 관리** | 환상향 8구역 49실 이동, 주인공/히로인/하숙인 동거 설정, 하숙인 「장옥 이동 ⇄ 저택 복귀」, 환상향 퇴거, **관계 유지 외출 및 복귀**(무주택·5명 상한 해제 실험 스위치 지원) |
| **개요 분석 및 안전장치** | 12히로인 실시간 상태, SVG 관계도, 관계 히트맵, 전황 순위 및 다중 세이브 추이 그래프, **엔딩 기록 및 도감(진행 파일 열람 여부 대조)**, 2개 세이브 비교, **이번 변경 확인(개별 되돌리기)**, **스냅샷 자동 적용** 및 6종 시나리오 설정 |
| **지원 파일 형식** | 드래그 앤 드롭 자동 인식 3종: 메인 세이브(`save_*.json`), 진행 파일(`progress.json`·갤러리 전체 해금 지원), 기억의 보주(`orbs/*.json`·다인 하렘 멤버별 정산·만족도 그래프 및 프레임 타임라인) |

> 💡 탭별 상세 설명과 단축키(`1`~`9` / `Q`·`E` / `Esc`)는 에디터 우측 상단의 **📘 가이드**에서 확인하세요.

### 📂 사용 방법

1. **[온라인 에디터](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** 를 브라우저에서 바로 열거나(다운로드 불필요, 로컬 동작), 이 저장소를 내려받아 `index.html`을 여세요.
2. 상단의 **세이브 불러오기** 버튼을 클릭하거나 지원하는 JSON 파일을 창에 드래그 앤 드롭하세요.
3. 기본 세이브 폴더(`ShamelessGensokyoLife.exe`와 같은 폴더 안의 `save`):

   ```text
   <게임 폴더>\save
   ```

   > `Program Files` 등 쓰기 권한이 없는 폴더에 게임을 둔 경우 `%APPDATA%\Godot\app_userdata\GodotEra2`에 저장됩니다.

### 🔗 게임 원작자（大アザラシ帝国） 공식 링크

- 🛒 **게임 본편 및 DLC 구매**: [BOOTH (모든 DLC 포함)](https://azarashiempire.booth.pm/items/9575559) ｜ [DLsite 본편](https://www.dlsite.com/aix/work/=/product_id/RJ01806157.html) (VPN 불필요 검색: [전체 시리즈(본편+모든 DLC)](https://www.dlsite.com/maniax/fsr/=/keyword/%E3%81%B5%E3%81%97%E3%81%A0%E3%82%89%E5%B9%BB%E6%83%B3%E9%83%B7%E7%94%9F%E6%B4%BB))
- 🛠️ [공식 수정 패치 · 버그 제보 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2084587)
- ⬇️ [무료 체험판 다운로드 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 📰 [게임 원작자 Ci-en 페이지（발매 안내·DLC·업데이트 패치）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [게임 원작자 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 일본 외 지역에서 DLsite 상품 페이지가 메인으로 리디렉션될 경우, 위 VPN 불필요 검색 링크의 검색 결과 화면에서 바로 장바구니에 담아 구매할 수 있습니다(구매 후 구매 이력 또는 DLsite Play에서 다운로드 가능).
