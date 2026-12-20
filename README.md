# ふしだら幻想郷生活 — Save Editor

[繁體中文](#繁體中文) | [简体中文](#简体中文) | [日本語](#日本語) | [English](#english) | [한국어](#한국어)

🌐 **線上版 / 在线版 / オンライン版 / Online Editor / 온라인 에디터**
👉 **<https://kinor038591.github.io/shameless-gensokyo-life-save-editor/>**

---

## 繁體中文

《放蕩幻想鄉生活》（體驗版）專用的純前端本機存檔編輯器。

### ⚠️ 使用前須知與權利聲明

- **對應版本**：現行版本（**v4.11.6**）專注支援體驗版 **ver 0.5 / 0.51（`Save v52`）**，並於讀入低於 `v52` 或高於已驗證上限之存檔時自動顯示相容提醒。
  - 若需編輯舊版測試體驗版存檔，請至 GitHub 下載對應離線封存版：**Alpha ver 0.14（Save `v49`）** 請用 **[v4.8.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.8.1)**；**Alpha ver 0.13（Save `v45`）** 請用 **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)**。
- **工具作者與問題回報**：本存檔編輯器由個人玩家（**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**）製作維護，與遊戲原作者「**大アザラシ帝国**」無任何關聯。若遇到本工具的操作異常或因修改存檔導致的遊戲問題，請至本專案 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 回報，請勿向遊戲原作者反映編輯器相關問題。
- **非反編譯與權利尊重**：本工具為第三方非官方作品，僅根據正常遊玩產生的存檔（JSON）結構觀察製作，**未對遊戲本體進行解析／反編譯，亦未收錄或再散布任何遊戲圖片、音訊、劇情腳本等素材**；若遊戲原作者提出停止公開或刪除要求，將立即配合處理。
- **隱私與安全**：本工具 100% 於瀏覽器本機端運行，不會上傳任何存檔檔案。修改前請務必備份原始存檔。
- **開發與更新狀態**：存檔編輯器仍在持續開發與調整中，因許多遊戲機制尚未實際體驗過，部分功能可能尚不完整，譯名亦可能與實機略有差異（滑鼠懸停欄位可檢視英文鍵名）。本專案為個人興趣維護，**將視情況不定期更新**；若發現介面用語與遊戲實機不同，歡迎附截圖或實機原文至 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 協助指正。

### ✨ 主要功能（九大主分頁，依使用頻率排序）

- **🌐 五語系、顯示設定、異動確認、快照與設定中心**：支援繁體中文、简体中文、日本語、English、한국어（首次開啟自動偵測瀏覽器語系）；工具列常駐 **`Aa` 顯示設定**（字級／密度／次要文字提亮）、**⚙️ 設定中心**（戰況白名單持久化、匯出前異動確認、沙盒開關、全站瀏覽器記憶備份／還原與 4 級分區重置），載入存檔後提供 **📋 本次異動**（雙層 Diff 分類檢視、單項 `↺ 還原` 與精準跳轉）與 **📸 數值快照**（修改前一次性還原快照、常用模板與三段式讀檔自動套用提醒）；支援 `1`～`9` / `Q`/`E` / `Esc` 快捷鍵。
- **1. 📊 總覽與戰況（純唯讀門面 ＋ 存檔統計彙整）**：
  - **角色動態狀態總覽**：完整涵蓋 **12 位女主角**（靈夢、魔理沙、早苗、咲夜、紫、藍、愛麗絲、華扇、慧音、妹紅、荷取、美鈴，皆具獨立代表色）與現存房客的即時狀態（含合併「醉意 / 用藥」欄、獨立 `🕵️` 新情報未讀數欄、懷孕前 7 天危險日提示、夜間散步中 `🌌`、房客喜好命中推估與所在位置 `🔒` 上鎖／視線懸停／`💕 親密`・`☕ 約會`・`👥/🚪 獨處` 狀態標籤，主角摘要條並附特殊日期事件入口）。
  - **SVG 視覺化關係網**：動態幾何排版（上下雙排／橢圓等弧長環形／女角與男角專屬多邊形）、5 層純男女關係主視圖（含獨立 `💗 開發度` 圖層；**單擊節點聚焦**並自動揭露極端同性強關聯與房客對主角負好感，由底部焦點卡片直接跳轉編輯）。
  - **男女關係熱力矩陣 & 同性／敵對總覽**：單捲軸動態貼合凍結表頭、2 選 1 底色基準 ＋ 5 疊加資訊膠囊（雙向數值、目標、`💘 偏好`、開發度、完整標記），內建 12×12 開局同性親密度 5 階稱號、房客對主角負好感色階與批次編輯彈窗。
  - **戰況排行與趨勢 2.0（三段專精視角）**：⚔️ **競爭與節奏**（表／裏雙視角擂台 2.0、效率對比、男方競技場 2.0）、🤰 **血統、風險與暗面**（`pregnancy × danger_log` 雙層生父對照、危險日避孕風險與全場潛在高危預警、可排序部位開發矩陣與暗面明細）、📈 **泳道與趨勢**（統一膠囊泳道圖 2.0、多存檔折線圖含 `🎯` 單獨檢視與跨檔顯著變動歸因）。
- **2. 👤 角色狀態**：主角、12 位女角與現存房客個體精修（右側預設常駐直編精簡列表並可切換卡片與收合狀態欄；已離開男角收斂至獨立彈窗）、隨身道具（含 12 女角 24 項雙向喜愛禮物 `★` 提示）與屋敷裝修，並保留稱號心得、約會、情報與進階項目等快捷入口。
- **3. 💕 親密與懷孕**：
  - **🤰 懷孕與危險日管理（預設首開）**：三視角整合 **🤱 現行懷孕與產後直編**（非破壞性微調天數／生父認知／候選清單、未滿 7 天內嵌暫時性認知微調、唯讀子嗣總覽與「🧪 進階實驗模式」）、**➕ 新增懷孕設定**（附既孕防覆寫鎖定）與 **🩸 危險日管理**（免手動定位自動推算、三模式隨機相位與排卵藥快切）。
  - **🔥 進行中實況 (`ongoing_sex`)**：即時檢視進行中的親密場次（支援多組並行與預備／進行雙態、即時預測滿足度、直連進行中寶珠與偷窺台詞／流水帳），提供 4 項安全一鍵介入（轉無套內射／安全戴套／雙滿臨界／加速自然收尾）、避孕・體力・量表微調與可切換之「🧪 進階實驗模式」。
  - **🧹 經歷清理與還原**：雙視角聚焦 **🧼 殘留與特殊狀態清理**（橫向掃描全 12 女角體表痕跡／強迫創傷／出軌紀錄／身體傾向與危險期，支援篩選排序與單鍵清除）與 **✨ 純潔還原與定向抹除**（內嵌完整純潔還原面板，並區分安全「🧠 僅清女方記憶」與附因果預警之「🧹 雙向全清」）。
- **4. 🎭 關係手段**：集中所有間接操控與影響關係之工具——**📅 約會排程**（全存檔視角、同日同時段雙向撞期警告、新增列 `NEW` 標記與地點歷史）、**💊 用藥與薰香**（雙視角：**💉 施藥與薰香工坊**支援單／多人施用 5 種藥品與房間薰香連動、選填移動角色與一鍵解除並附預覽復原；**📜 紀錄與現場薰香**提供篩選排序表格與唯讀薰香清理）、**🕵️ 把柄與流言庫**（統一表格式整合「角色把柄與秘密〔含地點欄與批次刪除〕」「人里流言資料庫〔含篩選排序與行內擴散度〕」「🔍 現場用過保險套」），以及 **📷 偷拍相機（預設摺疊）與整合照片相簿**（合併 `pc.photos` 與 `pc.spy_shots`，支援 4 來源多維篩選、勾選批次刪除與新增／編輯彈窗）。
- **5. 🗺️ 地圖與住房**：
  - **🗺️ 幻想鄉全圖**：**8 區 49 房**（含第 8 區 **🏯 迷途之家**、長屋 `🛖`、宅邸 `🏠`）視覺化移動、23 間可上鎖房單鍵 `🔒/🔓` 管理與女主預設自宅標示。
  - **🏠 住房・同居與請離中心**：整併住戶入住／退房管理（房客一鍵「**🛖 搬至長屋 ⇄ 🏠 邀回宅邸**」）、三種同居安排（`room_pc`／女角同房／房客 `lodge_with`）與 **🚪 請離房客（請出幻想鄉）**。
- **6. 🎛️ 人設與招募**：全 12 女角九大個性刻度條（多鍵記憶排序）與 19 項先天／跨池開局素質矩陣（保留 `serves` 等素質 `arg` 屬性）、房客六軸／11 素質橫向對比表、草稿制 **⚙️ 房客管理**、角色純淨範本 (**Blueprint**) 與 **🎲 依原型重骰**，以及 **🏢 職業介紹所**（5 組平衡原型與五語名稱池）。
- **7. ⚙️ 系統與紀錄**：整合 `Save v52` 系統規則與債務／訊息流水帳清理、**📅 特殊日期事件**（檢視當日鎖定事件、取消未來排程、清理宴會歷史與新建事件）、**🏅 稱號與心得（技能樹）**（15 項稱號 ＋ 13 條常規／4 項番外心得），以及 **🔍 雙存檔差異比對器 (Save Diff)**（雙向增刪偵測、IME 即時搜尋與安全解鎖局部回寫）。
- **8. 🔮 寶珠與進度檔**：分流為全新 **🔮 記憶寶珠專注檢視器**（列表 ⇄ 全寬專注檢視頁、支援多選／批次拖曳多顆 `orbs/*.json` 去重比較與篩選排序、雙軸互動折線圖〔女角快感／男方興奮／滿足度 `%` 與絕對值即時切換、高潮・寸止・昏厥異形異色標記與點跳步〕、逐步影格時間軸與收合式角色名批量替換／台詞微調抽屜）、獨立 **🗂️ 跨周目進度檔 (`progress.json`)** 子分頁（含 `gallery_all` 全解鎖開關、通關次數／最高性技／最高能力／巔峰紀錄／`carry` 繼承編輯與 6 分類搜尋檢視），以及獨立 **⚙️ 系統設定檔 (`options.json`)** 子分頁（語言、顯示尺寸、4 軌音量、演出通知、自訂快捷鍵覆寫清除與一鍵開啟實測輔助開關）。
- **9. 🧪 實驗與情境**：
  - **🎬 情境設定**：精簡保留 **6 組**純跨角色／批量情境設定（確立戀人、NTR 淪陷、後宮默許、開局強化、修羅場抓姦、和平重置），具差異預覽與單步復原。
  - **🔬 實機測試沙盒**：提供 JSON 路徑即時探針與受異動追蹤之實驗寫入，以及 `Save v52` 未知新鍵偵察器（可於「⚙️ 設定中心」自由開關）。

### 📂 使用方式

1. 直接點擊開啟 **[線上網頁版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)**（免下載，同樣於瀏覽器本機運行），或下載本專案後以瀏覽器開啟 `index.html`。
2. 點擊上方「載入存檔」，或直接將存檔 JSON 拖曳至視窗即可開始編輯。
3. 遊戲預設存檔快捷路徑（直接貼至 Windows 檔案總管網址列按 Enter 即可自動開啟）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2
   ```

### 🔗 支持遊戲原作者（大アザラシ帝国）

- ⬇️ [下載本作體驗版 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 🛒 [購買前作《ふしだら幻想郷ルームシェア》 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [遊戲原作者 Ci-en 專頁（更新資訊）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [遊戲原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 部分地區可能因 DLsite 地區限制而自動跳轉至首頁（前作作品編號：`RJ01730150`）。

---

## 简体中文

《放荡幻想乡生活》（体验版）专用的纯前端本地存档编辑器。

### ⚠️ 使用前须知与权利声明

- **对应版本**：现行版本（**v4.11.6**）专注支持体验版 **ver 0.5 / 0.51（`Save v52`）**，并在读入低于 `v52` 或高于已验证上限的存档时自动显示兼容提醒。
  - 若需编辑旧版测试体验版存档，请前往 GitHub 下载对应离线封存版：**Alpha ver 0.14（Save `v49`）** 请用 **[v4.8.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.8.1)**；**Alpha ver 0.13（Save `v45`）** 请用 **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)**。
- **工具作者与问题反馈**：本存档编辑器由个人玩家（**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**）制作维护，与游戏原作者「**大アザラシ帝国**」无任何关联。若遇到本工具的操作异常或因修改存档导致的游戏问题，请至本项目 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 反馈，请勿向游戏原作者反馈编辑器相关问题。
- **非反编译与权利尊重**：本工具为第三方非官方作品，仅根据正常游玩产生的存档（JSON）结构观察制作，**未对游戏本体进行解析／反编译，亦未收录或再分发任何游戏图片、音频、剧情脚本等素材**；若游戏原作者提出停止公开或删除要求，将立即配合处理。
- **隐私与安全**：本工具 100% 在浏览器本地运行，不会上传任何存档文件。修改前请务必备份原始存档。
- **开发与更新状态**：存档编辑器仍在持续开发与调整中，因许多游戏机制尚未实际体验过，部分功能可能尚不完整，译名亦可能与实机略有差异（鼠标悬停字段可查看英文键名）。本项目为个人兴趣维护，**将视情况不定期更新**；若发现界面用语与游戏实机不同，欢迎附截图或实机原文至 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** 协助指正。

### ✨ 主要功能（九大主标签页，依使用频率排序）

- **🌐 五语言、显示设置、异动确认、快照与设置中心**：支持繁體中文、简体中文、日本語、English、한국어（首次打开自动检测浏览器语言）；工具栏常驻 **`Aa` 显示设置**（字号／密度／次要文字提亮）、**⚙️ 设置中心**（战况白名单持久化、导出前异动确认、沙盒开关、全站浏览器记忆备份／还原与 4 级分区重置），加载存档后提供 **📋 本次异动**（双层 Diff 分类检视、单项 `↺ 还原` 与精准跳转）与 **📸 数值快照**（修改前一次性还原快照、常用模板与三段式读档自动套用提醒）；支持 `1`～`9` / `Q`/`E` / `Esc` 快捷键。
- **1. 📊 总览与战况（纯只读面板 ＋ 存档统计汇总）**：
  - **角色动态状态总览**：完整涵盖 **12 位女主角**（灵梦、魔理沙、早苗、咲夜、紫、蓝、爱丽丝、华扇、慧音、妹红、荷取、美铃，均具独立代表色）与现存房客的实时状态（含合并“醉意 / 用药”栏、独立 `🕵️` 新情报未读数栏、怀孕前 7 天危险日提示、夜间散步中 `🌌`、房客喜好命中推估与所在位置 `🔒` 上锁／视线悬停／`💕 亲密`・`☕ 约会`・`👥/🚪 独处` 状态标签，主角摘要条并附特殊日期事件入口）。
  - **SVG 可视化关系网**：动态几何排版（上下双排／椭圆等弧长环形／女角与男角专属多边形）、5 层纯男女关系主视图（含独立 `💗 开发度` 图层；**单击节点聚焦**并自动揭露极端同性强关联与房客对主角负好感，由底部焦点卡片直接跳转编辑）。
  - **男女关系热力矩阵 & 同性／敌对总览**：单滚轴动态贴合冻结表头、2 选 1 底色基准 ＋ 5 种叠加信息胶囊（双向数值、目标、`💘 偏好`、开发度、完整标记），内置 12×12 开局同性亲密度 5 阶称号、房客对主角负好感色阶与批量编辑弹窗。
  - **战况排行与趋势 2.0（三段专精视角）**：⚔️ **竞争与节奏**（表／里双视角擂台 2.0、效率对比、男方竞技场 2.0）、🤰 **血统、风险与暗面**（`pregnancy × danger_log` 双层生父对照、危险日避孕风险与全场潜在高危预警、可排序部位开发矩阵与暗面明细）、📈 **泳道与趋势**（统一胶囊泳道图 2.0、多存档折线图含 `🎯` 单独检视与跨档显著变动归因）。
- **2. 👤 角色状态**：主角、12 位女角与现存房客个体精修（右侧默认常驻直编精简列表并可切换卡片与收起状态栏；已离开男角收敛至独立弹窗）、随身道具（含 12 女角 24 项双向喜爱礼物 `★` 提示）与宅邸装修，并保留称号心得、约会、情报与进阶项目等快捷入口。
- **3. 💕 亲密与怀孕**：
  - **🤰 怀孕与危险日管理（默认首开）**：三视角整合 **🤱 现行怀孕与产后直编**（非破坏性微调天数／生父认知／候选清单、未满 7 天内嵌暂时性认知微调、只读子嗣总览与“🧪 进阶实验模式”）、**➕ 新增怀孕设置**（附既孕防覆写锁定）与 **🩸 危险日管理**（免手动定位自动推算、三模式随机相位与排卵药快切）。
  - **🔥 进行中实况 (`ongoing_sex`)**：即时检视进行中的亲密场次（支持多组并行与预备／进行双态、即时预测满足度、直连进行中宝珠与偷窥台词／流水账），提供 4 项安全一键介入（转无套内射／安全戴套／双满临界／加速自然收尾）、避孕・体力・量表微调与可切换之“🧪 进阶实验模式”。
  - **🧹 经历清理与还原**：双视角聚焦 **🧼 残留与特殊状态清理**（横向扫描全 12 女角体表痕迹／强迫创伤／出轨记录／身体倾向与危险期，支持筛选排序与单键清除）与 **✨ 纯洁还原与定向抹除**（内嵌完整纯洁还原面板，并区分安全“🧠 仅清女方记忆”与附因果预警之“🧹 双向全清”）。
- **4. 🎭 关系手段**：集中所有间接操控与影响关系的工具——**📅 约会排程**（全存档视角、同日同时段双向撞期警告、新增列 `NEW` 标记与地点历史）、**💊 用药与熏香**（双视角：**💉 施药与熏香工坊**支持单／多人施用 5 种药品与房间熏香联动、选填移动角色与一键解除并附预览恢复；**📜 记录与现场熏香**提供筛选排序表格与只读熏香清理）、**🕵️ 把柄与流言库**（统一表格式整合“角色把柄与秘密〔含地点栏与批量删除〕”“人里流言数据库〔含筛选排序与行内扩散度〕”“🔍 现场用过避孕套”），以及 **📷 偷拍相机（默认折叠）与整合照片相册**（合并 `pc.photos` 与 `pc.spy_shots`，支持 4 来源多维筛选、勾选批量删除与新增／编辑弹窗）。
- **5. 🗺️ 地图与住房**：
  - **🗺️ 幻想乡全图**：**8 区 49 房**（含第 8 区 **🏯 迷途之家**、长屋 `🛖`、宅邸 `🏠`）可视化移动、23 间可上锁房单键 `🔒/🔓` 管理与女主默认自宅标示。
  - **🏠 住房・同居与请离中心**：整并住户入住／退房管理（房客一键「**🛖 搬至长屋 ⇄ 🏠 邀回宅邸**」）、三种同居安排（`room_pc`／女角同房／房客 `lodge_with`）与 **🚪 请离房客（请出幻想乡）**。
- **6. 🎛️ 人设与招募**：全 12 女角九大个性刻度条（多键记忆排序）与 19 项先天／跨池开局素质矩阵（保留 `serves` 等素质 `arg` 属性）、房客六轴／11 素质横向对比表、草稿制 **⚙️ 房客管理**、角色纯净模板 (**Blueprint**) 与 **🎲 依原型重骰**，以及 **🏢 职业介绍所**（5 组平衡原型与五语名称池）。
- **7. ⚙️ 系统与记录**：整合 `Save v52` 系统规则与债务／讯息流水账清理、**📅 特殊日期事件**（检视当日锁定事件、取消未来排程、清理宴会历史与新建事件）、**🏅 称号与心得（技能树）**（15 项称号 ＋ 13 条常规／4 项番外心得），以及 **🔍 双存档差异对比器 (Save Diff)**（双向增删侦测、IME 即时搜索与安全解锁局部回写）。
- **8. 🔮 宝珠与进度档**：分流为全新 **🔮 记忆宝珠专注检视器**（列表 ⇄ 全宽专注检视页、支持多选／批量拖拽多颗 `orbs/*.json` 去重比较与筛选排序、双轴互动折线图〔女角快感／男方兴奋／满足度 `%` 与绝对值即时切换、高潮・寸止・昏厥异形异色标记与点跳步〕、逐步影格时间轴与收合式角色名批量替换／台词微调抽屉）、独立 **🗂️ 跨周目进度档 (`progress.json`)** 子标签页（含 `gallery_all` 全解锁开关、通关次数／最高性技／最高能力／巅峰记录／`carry` 继承编辑与 6 分类搜索检视），以及独立 **⚙️ 系统设置档 (`options.json`)** 子标签页（语言、显示尺寸、4 轨音量、演出通知、自定义快捷键覆写清除与一键开启实测辅助开关）。
- **9. 🧪 实验与情境**：
  - **🎬 情境设置**：精简保留 **6 组**纯跨角色／批量情境设置（确立恋人、NTR 沦陷、后宫默许、开局强化、修罗场抓奸、和平重置），具差异预览与单步恢复。
  - **🔬 实机测试沙盒**：提供 JSON 路径即时探针与受异动追踪之实验写入，以及 `Save v52` 未知新键侦察器（可于“⚙️ 设置中心”自由开关）。

### 📂 使用方式

1. 直接点击打开 **[在线网页版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)**（免下载，同样在浏览器本地运行），或下载本项目后用浏览器打开 `index.html`。
2. 点击上方“加载存档”，或直接将存档 JSON 拖拽至窗口即可开始编辑。
3. 游戏默认存档快捷路径（直接粘贴至 Windows 资源管理器地址栏按 Enter 即可自动打开）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2
   ```

### 🔗 支持游戏原作者（大アザラシ帝国）

- ⬇️ [下载本作体验版 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 🛒 [购买前作《ふしだら幻想郷ルームシェア》 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [游戏原作者 Ci-en 专页（更新信息）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [游戏原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 部分地区可能因 DLsite 地区限制而自动跳转至首页（前作作品编号：`RJ01730150`）。

---

## 日本語

『ふしだら幻想郷生活』（体験版）向けのローカル動作型・非公式セーブエディタです。

### ⚠️ ご利用にあたって・権利表記

- **対応バージョン**：現行版（**v4.11.6**）は体験版 **ver 0.5 / 0.51（`Save v52`）** 専用です。`v52` 未満または検証上限を超えるセーブを読み込むと自動で通知バナーを表示します。
  - 旧テスト体験版セーブの編集には GitHub オフライン版をご利用ください：**Alpha ver 0.14（Save `v49`）** は **[v4.8.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.8.1)**、**Alpha ver 0.13（Save `v45`）** は **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)**。
- **ツール制作者・不具合報告先**：本セーブエディタは個人（**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**）が制作・管理しており、ゲーム原作者「**大アザラシ帝国**」様とは無関係です。本ツールの不具合やセーブ編集に起因するトラブルはゲーム原作者様へ問い合わせず、本プロジェクトの **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** へご報告ください。
- **非公式・非逆コンパイルについて**：本ツールはゲーム原作者「大アザラシ帝国」様とは無関係の第三者が個人で制作したものであり、通常プレイで生成されるセーブデータ（JSON）の観察のみに基づいて作成しています。**ゲーム本体の解析・逆コンパイルや内部データの抽出、画像・音声・シナリオ等のゲーム素材の収録・再配布は一切行っていません。** ゲーム原作者様より公開停止や削除のご要請があった場合は速やかに対応いたします。
- **プライバシーと安全**：本ツールはブラウザ上のローカル環境のみで動作し、セーブデータを外部へ送信することはありません。編集前に必ず元データのバックアップをお取りください。
- **開発・更新について**：本セーブエディタは現在も開発・調整を続けており、未体験のゲーム仕様も多いため、一部機能が不完全であったり、表記が実機と異なる場合があります（項目ホバーで英語のキー名を確認可能）。個人制作のため**更新は不定期**となりますが、実機表記との違いにお気づきの際は、スクリーンショットや実機テキストを添えて **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** よりお知らせいただけると助かります。

### ✨ 主な機能（9 大メインタブ・使用頻度順）

- **🌐 5 言語・表示設定・変更確認・スナップショット＆設定センター**：繁體中文・简体中文・日本語・English・한국어 に対応。ツールバーに **`Aa` 表示設定**と **⚙️ 設定センター**（戦況ホワイトリスト永続化・出力前確認・サンドボックス切替・ブラウザ保存データの一括バックアップ＆4段階リセット）を常設し、セーブ読込後は **📋 今回の変更**（2層差分・個別 `↺ 戻す`・該当箇所ジャンプ）と **📸 数値スナップショット**（変更前1回限り元値保存・定型テンプレ・3段階読込時自動適用）を提供。`1`～`9` / `Q`/`E` / `Esc` に対応。
- **1. 📊 概要・戦況（読み取り専用ダッシュボード ＋ セーブ集計・可視化）**：
  - **キャラ動的状態一覧**：全 **12 ヒロイン**（各固有カラー対応）と現下宿人のステータス、好み／狙い、借金、異常・イベント通知、現在地の施錠／視線・リアルタイム状態タグを一括確認。
  - **SVG 関係図 & 各種ヒートマップ**：動的レイアウト（4種）・純男女5レイヤー（シングルクリック注目＆下部カードから編集ジャンプ）、男女関係ヒートマップ（基準色切替＋5種オーバーレイ）、12×12 同性親密度＆対主人公マイナス好感一覧を搭載。
  - **戦況ランク・推移 2.0（3 視点構成）**：⚔️ **競争・ペース**（表／裏切替＆ネタバレ防止・男方アリーナ2.0）、🤰 **血統・リスク・裏動向**（`pregnancy × danger_log` 2段階父親照合・危険日リスク警告・部位開発比較表）、📈 **年表・推移**（統一カプセル年表2.0・複数セーブ折れ線グラフ＆跨ファイル変動ログ）。
- **2. 👤 キャラ状態**：主人公・12ヒロイン・現下宿人の個別編集（右側常駐リスト／カード切替＆左欄折りたたみ、退去済み男キャラは専用ウィンドウへ分離）、所持品（24種の好物ギフト `★` 表示）・屋敷改装に加え、称号・デート・把握情報・詳細項目へのショートカットを常備。
- **3. 💕 親密・妊娠**：
  - **🤰 妊娠・危険日管理（初期表示）**：**🤱 現在の妊娠・出産**（既妊娠の非破壊編集・7日未満の折りたたみ父親認知調整・出産履歴閲覧＆「🧪 検証用モード」）、**➕ 新規妊娠設定**（既妊娠誤上書きロック付き）、**🩸 危険日管理**（自動算出＆3種シャッフル）の 3 視点構成。
  - **🔥 進行中の行為 (`ongoing_sex`)**：セーブ時点で進行中の親密シーン（複数同時対応・現在予測満足度・進行中宝珠への直結・覗き台詞＆履歴）をリアルタイム監視し、4 種の安全クイック介入・避妊／AI スタミナ／ゲージ微調整と「🧪 検証用モード」を提供。
  - **🧹 履歴整理・復元**：**🧼 痕跡・特殊状態の整理**（全ヒロインの体表痕跡・強行トラウマ・浮気記録・傾倒・危険日ログを一括フィルタ＆個別消去）と **✨ 純潔リセット・個別消去**（純潔リセット統合＋安全な記憶のみ消去／影響警告付きの双方全消去）。
- **4. 🎭 関係工作**：関係や状態へ間接的に働きかける機能を統合——**📅 デート予定**（全セーブ一覧・双方向重複警告・新規行 `NEW` 表示・場所履歴）、**💊 薬・お香**（2視点：**💉 投薬・お香ワークベンチ**で 5 種投薬・部屋お香連動・任意移動・状態解除を差分プレビュー＆復元付きで操作；**📜 履歴・現場お香**で履歴テーブル＆お香消去）、**🕵️ 弱み・噂ライブラリ**（表形式で「把握情報〔場所列＆一括削除〕」「人里の噂〔絞込＆拡散度直接編集〕」「🔍 使用済みゴム痕跡」を統合）、および **📷 盗撮カメラ（初期折りたたみ）＆統合写真アルバム**。
- **5. 🗺️ マップ・居住**：
  - **🗺️ 幻想郷全体マップ**：**8 エリア 49 室**（**🏯 マヨヒガ**・長屋 `🛖`・屋敷 `🏠`）の視覚的移動、23室のワンクリック `🔒/🔓` 施錠管理とヒロイン自室表示。
  - **🏠 居住・同棲・退去センター**：住人入居／退去管理（下宿人の「**🛖 長屋へ移動 ⇄ 🏠 屋敷へ戻す**」）、3種の同棲設定（`room_pc`／ヒロイン同室／`lodge_with`）、および **🚪 下宿人の退去**（実機準拠の `gone`・`ex / faded`・`reclaim` 連動）を統合。
- **6. 🎛️ 設定・募集**：全12ヒロイン性格スケール表＆19先天／クロスプール初期素質マトリクス（`serves` の `arg` 保護対応）、下宿人6軸／11素質比較表、下書き制 **⚙️ 下宿人管理**、キャラテンプレート (**Blueprint**)＆**🎲 タイプ別再抽選**、および **🏢 口入れ屋**（5タイプ生成＆セット保存）。
- **7. ⚙️ システム・記録**：`Save v52` ルール設定・借金・メッセージ＆行動ログ消去、**📅 特殊日付イベント**（当日ロック・予約キャンセル・過去宴会履歴消去＆新規予約）、**🏅 称号・心得（スキルツリー）**（15称号＋通常13／番外4心得）、および **🔍 2つのセーブ差分比較 (Save Diff)**（双方向増減検知・IME検索・安全解除書き戻し）。
- **8. 🔮 宝珠・進捗**：刷新された **🔮 記憶の宝珠フォーカスビューア**（一覧 ⇄ 全幅フォーカス閲覧、複数 `orbs/*.json` の一括読込＆重複除外比較、2軸インタラクティブグラフ〔快感／興奮／満足度 `%`・絶対値切替＆クリック移動〕、ステップ別タイムライン＆折りたたみ名前置換ツール）、独立 **🗂️ 周回進捗ファイル (`progress.json`)** サブタブ（`gallery_all` 全解放・クリア回数／最高性技／最高能力／ピーク記録／引き継ぎ編集＆6分類検索）、および **⚙️ システム設定 (`options.json`)** サブタブ（言語・画面・4系統音量・演出通知・キー変更リセット＆検証アシスト一括オン）に統合。
- **9. 🧪 ラボ・設定**：
  - **🎬 シチュエーション設定**：純粋な一括・クロスキャラ設定 **6 種**（恋人確立・NTR陥落・ハーレム黙認・序盤ブースト・修羅場・平和リセット）を差分プレビュー＆1ステップ復元で適用可能。
  - **🔬 実機テストサンドボックス**：JSON パス即時探査＆変更追跡付き実験書き込み、`Save v52` 未知キー検出器を搭載（「⚙️ 設定センター」から表示切替可能）。

### 📂 使い方

1. **[オンライン版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** をそのままブラウザで開きます（ダウンロード不要・ローカル動作）。または本リポジトリをダウンロードして `index.html` を開きます。
2. 上部の「セーブ読込」ボタンをクリックするか、セーブ JSON をウィンドウへドラッグ＆ドロップします。
3. デフォルトのセーブパス（エクスプローラーのアドレスバーに貼り付けて Enter を押すと自動で開きます）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2
   ```

### 🔗 ゲーム原作者様（大アザラシ帝国）公式リンク

- ⬇️ [体験版ダウンロード (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 🛒 [前作『ふしだら幻想郷ルームシェア』購入 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [ゲーム原作者 Ci-en ページ（更新情報）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [ゲーム原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 一部地域からは DLsite の地域制限によりトップページへリダイレクトされる場合があります（前作の作品ID：`RJ01730150`）。

---

## English

A pure client-side local unofficial save editor for *Shameless Gensokyo Life* (`ふしだら幻想郷生活`) Trial.

### ⚠️ Notice & Rights

- **Supported Version**: This release (**v4.11.6**) is dedicated to Trial **ver 0.5 / 0.51 (`Save v52`)**. Automatic notices appear when loading saves below `v52` or newer than the verified build.
  - To edit legacy Alpha saves, please download the offline archives from GitHub: **[v4.8.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.8.1)** for **Alpha ver 0.14 (`Save v49`)**, or **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)** for **Alpha ver 0.13 (`Save v45`)**.
- **Tool Maintainer & Bug Reports**: This save editor is independently maintained by **[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)** and is unaffiliated with the game creator (**大アザラシ帝国**). Please report bugs in this editor or issues caused by edited saves via **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)** rather than asking the game creator for support.
- **No Decompiling & Creator Rights**: This is an independent, unofficial third-party tool built strictly by observing save files (JSON) generated during normal gameplay. **No decompiling, reverse-engineering, or extraction of game files was performed, and no game assets (images, audio, or scripts) are included or redistributed.** Any request from the game creator to cease distribution or remove this tool will be complied with promptly.
- **Privacy & Safety**: Runs 100% locally in your browser—no files are ever uploaded. Always back up your original save before editing.
- **Development & Updates**: This save editor is still under active development. Since many in-game mechanics have not yet been experienced firsthand, some features may be incomplete and labels may differ slightly from in-game text (hover over fields to inspect raw JSON key names). Maintained as a hobby project with **irregular updates**—if you spot wording that differs from the actual game, feel free to share screenshots or in-game text via **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)**.

### ✨ Features (9 Main Tabs, Ordered by Usage Frequency)

- **🌐 5 Languages, Display Prefs, Changes Review, Snapshots & Settings Center**: Traditional Chinese, Simplified Chinese, Japanese, English, and Korean. Toolbar includes **`Aa` Display Prefs** and a dedicated **⚙️ Settings Center** (persistent chart whitelist, pre-export review toggle, sandbox visibility toggle, full `localStorage` backup/restore & 4-tier reset); once loaded, use **📋 Changes** (two-tier diff, single-item `↺ Revert` & precision jump) and **📸 Snapshots** (one-shot Before snapshots, built-in presets & 3-mode auto-apply on load). Supports `1`–`9`, `Q`/`E`, and `Esc` shortcuts.
- **1. 📊 Overview (Read-Only Dashboard + Save Analytics)**:
  - **Live Status Board**: Covers all **12 heroines** (each with calibrated accent colors) and active residents' live stats, preferences/targets, debts, event alerts, and live status tags (`💕 Sex` / `☕ Date` / `👥/🚪 Alone`).
  - **SVG Relationship Graph & Heatmaps**: 4 dynamic geometric layouts, clean 5-layer main view (**single-click node to focus** and jump from focus card), sticky male-female relation matrix (2 base color modes + 5 overlays), and 12×12 same-sex intimacy & hostility overview.
  - **Rivalry & Trends 2.0 (3 Focused Views)**: ⚔️ **Rivalry & Pace** (spoiler-free Voluntary/All arenas & male efficiency), 🤰 **Bloodline, Risk & Dark** (two-tier `pregnancy × danger_log` father cross-check, danger-day risk forecast & sortable body-part matrix), and 📈 **Swimlane & Trends** (unified capsule swimlane 2.0, multi-save trend lines with `🎯` solo & cross-save causality logs).
- **2. 👤 Characters**: Individual editors for Protagonist, 12 Heroines, and Active Residents (inline compact relation list with card toggle & collapsible left status bar; departed men separated into a dedicated modal), items (24 bi-directional favorite gift `★` hints) & mansion upgrades, plus quick shortcuts to Titles, Dates, Intel, and Advanced fields.
- **3. 💕 Intimacy**:
  - **🤰 Pregnancy & Cycle (Default)**: 3-view workspace featuring **🤱 Active & Births** (non-destructive live pregnancy tuning, collapsible pre-Day-7 cognition tool, read-only birth overview & toggleable **Lab Mode**), **➕ New Pregnancy** (with existing-pregnancy overwrite guard), and **🩸 Danger Days** (auto formula & 3-mode phase shuffler).
  - **🔥 Ongoing Scenes (`ongoing_sex`)**: Live monitor and mid-scene editor for active intimate sessions (multi-session support, live estimated satisfaction, jump to in-progress orb, peeping lines & logs), featuring 4 safe quick interventions, contraception/stamina/gauge tuning, and a toggleable **Lab Mode** for raw keys and full AI/scene flags.
  - **🧹 Cleanup & Reset**: 2-view cleanup hub combining **🧼 Traces & Special States** (all-heroine filterable table for body traces, trauma locks, cheating records, body lean & danger logs) and **✨ Pure Reset & Targeted Wipe** (embedded Pure Reset preset plus safe Memory-Only Wipe vs. impact-checked Full Pair Wipe).
- **4. 🎭 Influence**: Consolidates all indirect relationship-manipulation tools—**📅 Date Plans** (all-save scope, bidirectional conflict alerts, `NEW` row highlight & date spots history), **💊 Drugs & Incense** (dual-view: interactive **💉 Medication & Incense Workshop** for 5 medications, room incense sync, optional movement & bulk status clear with live preview/undo + read-only **📜 History & Room Incense** view), **🕵️ Intel & Rumors** (unified sticky-header tables for Character Intel with clickable Locations & Delete Filtered, Village Rumors with filters & inline Spread editing, and **🔍 Used Condom Traces**), and **📷 Hidden Cameras (collapsed by default) & Unified Photo Album**.
- **5. 🗺️ Map & Housing**:
  - **🗺️ Gensokyo Map**: Visual **8-zone 49-room** map (including Zone 8 **🏯 Mayohiga**, Row House `🛖`, Mansion `🏠`), 23-room one-click `🔒/🔓` lock management & heroine default-home indicators.
  - **🏠 Housing & Depart Center**: Unifies Resident Check-in/out (**🛖 Move to Nagaya ⇄ 🏠 Invite to Mansion**), 3-mode Cohabitation Setup (`room_pc` / same-room heroines / `lodge_with`), and **🚪 Depart Resident** (`gone: true`, `ex / faded` & `reclaim` alignment).
- **6. 🎛️ Design**: Transposed 12-Heroine 9-dimension personality scales (multi-key memory sort) & 19 innate + cross-pool starter talent matrix (preserving parameterized talents like Ran's `serves` `arg`), Resident 6-axis & 11-talent comparison table, draft-based **⚙️ Resident Manager**, **Blueprints** & **🎲 Archetype Reroll**, plus **🏢 Job Broker**.
- **7. ⚙️ System**: Integrates `Save v52` system rules, debt & message/action log cleanup, **📅 Special Events** (locked today's event, cancel future schedules, banquet residue cleanup & new event scheduling), **🏅 Titles & Know-How** (15 titles + 13 standard / 4 Extra `kokoroe_levels`), and **🔍 Two-Save Diff Inspector** (two-way diff, IME-safe search & guarded opt-in write-back).
- **8. 🔮 Orbs & Progress**: Split into the revamped **🔮 Memory Orb Focus Viewer** (List ⇄ Full-Width Viewer, multi-file drag & drop deduplicated comparison list, dual-axis interactive chart with Pleasure/Arousal and toggleable Satisfaction % / Raw Score plus click-to-jump markers, step-by-step timeline, and collapsible name-replace/dialogue drawer) a standalone **🗂️ Progress File (`progress.json`)** sub-tab (with `gallery_all` toggle, clear count / max technique / max abilities / peak / carry-over editing & 6-section search viewer), and a standalone **⚙️ Options File (`options.json`)** sub-tab (language, display, 4 volume sliders, alerts, keybind override reset & one-click testing aids).
- **9. 🧪 Lab & Presets**:
  - **🎬 Scenario Presets**: Streamlined **6** cross-character / batch presets (Establish Lovers, NTR Fall, Accepted Harem, Starter Boost, Caught Drama, Mansion Peace Reset) with live diff previews and single-step undo.
  - **🔬 Live Test Sandbox**: Live JSON path probe with change-tracked experimental writes and a `Save v52` unknown-key scanner (toggleable in **⚙️ Settings Center**).

### 📂 How to Use

1. Open the **[Online Editor](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** directly in your browser (no download required, runs 100% locally), or download this repository and open `index.html`.
2. Click **Load Save** or drag & drop your save JSON directly onto the window.
3. Default save shortcut path (paste into the File Explorer address bar and press Enter to open):

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2
   ```

### 🔗 Support the Game Creator (大アザラシ帝国)

- ⬇️ [Download Trial (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 🛒 [Buy Previous Game: *Shameless Gensokyo Roomshare* (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [Game Creator's Ci-en Page (Updates)](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [Game Creator's X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ In some regions, DLsite's regional restrictions may redirect the store link to the homepage (Previous work ID: `RJ01730150`).

---

## 한국어

『문란한 환상향 생활(ふしだら幻想郷生活)』(체험판) 전용 순수 클라이언트 로컬 비공식 세이브 에디터입니다.

### ⚠️ 사용 전 안내 및 권리 표기

- **지원 버전**: 현행 버전(**v4.11.6**)은 체험판 **ver 0.5 / 0.51(`Save v52`)** 전용입니다. `v52` 미만 또는 검증 상한을 초과하는 세이브를 불러오면 자동으로 안내 배너가 표시됩니다.
  - 구버전 Alpha 세이브 편집은 GitHub 오프라인 보관판을 이용해 주세요: **Alpha ver 0.14(`Save v49`)**는 **[v4.8.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.8.1)**, **Alpha ver 0.13(`Save v45`)**는 **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)**.
- **도구 제작자 및 오류 제보**: 본 세이브 에디터는 개인(**[kinor038591](https://github.com/kinor038591/shameless-gensokyo-life-save-editor)**)이 제작·관리하며 게임 원작자(**大アザラシ帝国**)와 무관합니다. 에디터의 오류나 세이브 수정으로 발생한 문제는 게임 원작자에게 문의하지 마시고 본 프로젝트의 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)**로 제보해 주세요.
- **비역컴파일 및 권리 존중**: 본 도구는 게임 원작자(大アザラシ帝国)와 무관한 제3자가 제작한 비공식 도구이며, 일반 플레이에서 생성되는 세이브 파일(JSON) 관찰만을 바탕으로 제작되었습니다. **게임 본체의 분석·역컴파일, 리소스 추출 및 게임 소재(이미지·음성·시나리오 등)의 수록·재배포는 일절 하지 않았습니다.** 게임 원작자로부터 공개 중단이나 삭제 요청이 있을 경우 즉시 조치하겠습니다.
- **개인정보 및 안전**: 본 도구는 100% 브라우저 로컬 환경에서만 동작하며 어떠한 세이브 파일도 외부로 전송하지 않습니다. 편집 전 반드시 원본 세이브를 백업해 주세요.
- **개발 및 업데이트 상태**: 본 세이브 에디터는 현재도 지속적으로 개발·조정 중이며, 아직 직접 체험해 보지 못한 게임 메커니즘이 많아 일부 기능이 미완성이거나 표기가 실제 게임과 다소 다를 수 있습니다(항목에 마우스를 올리면 영문 키 이름을 확인할 수 있습니다). 개인 취미로 관리되며 **비정기적으로 업데이트**됩니다. 실제 게임 표기와 다른 부분을 발견하시면 스크린샷이나 인게임 원문을 **[GitHub Issues](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/issues)**로 제보해 주시면 감사하겠습니다.

### ✨ 주요 기능（9대 메인 탭・사용 빈도순）

- **🌐 5개 언어·화면 설정·변경 확인·스냅샷 및 설정 센터**: 번체 중국어, 간체 중국어, 일본어, 영어, 한국어 지원. 툴바에 **`Aa` 화면 설정**과 **⚙️ 설정 센터**(전황 화이트리스트 유지, 내보내기 전 확인, 샌드박스 표시 전환, 전체 브라우저 저장 데이터 백업/복원 및 4단계 분할 초기화)를 상시 제공하며, 세이브 로드 후 **📋 이번 변경**(2단계 Diff, 개별 `↺ 복원` 및 정확한 이동)과 **📸 수치 스냅샷**(변경 전 1회성 원본 저장, 프리셋 추출, 3단계 불러오기 자동 적용)을 지원합니다. `1`~`9` / `Q`/`E` / `Esc` 단축키 지원.
- **1. 📊 개요・전황（읽기 전용 대시보드 ＋ 세이브 통계·집계）**:
  - **캐릭터 동적 상태 개요**: 전체 **12명 히로인**(개별 대표색 적용)과 현 하숙인의 실시간 상태, 취향/목표, 부채, 이상 알림 및 실시간 상태 태그(`💕 관계`·`☕ 데이트`·`👥/🚪 단둘이`)를 한눈에 확인합니다.
  - **SVG 관계도 & 히트맵**: 4종 동적 레이아웃, 순수 남녀 5레이어(**노드 클릭 포커스** 및 하단 카드 편집 이동), 남녀 관계 히트맵(2종 배경 기준＋5종 오버레이)과 12×12 동성 친밀도·적대 개요를 제공합니다.
  - **전황 순위 및 추이 2.0（3가지 전문 뷰）**: ⚔️ **경쟁 및 페이스**(스포일러 없는 표/이 시점 전환·남성 아레나 2.0), 🤰 **혈통·리스크·암면**(`pregnancy × danger_log` 2단계 생부 대조·위험일 고위험 예보·정렬 가능한 부위 개발 매트릭스), 📈 **타임라인 및 추이**(통합 캡슐 타임라인 2.0·다중 세이브 꺾은선 그래프 `🎯` 단독 보기 및 변동 인과 요약).
- **2. 👤 캐릭터 상태**: 주인공·12히로인·현 하숙인 개별 편집(우측 상시 직편 리스트/카드 전환 및 좌측 상태란 접기; 퇴거한 남캐는 전용 창으로 분리), 소지품(24종 선호 선물 `★` 표시) 및 저택 개조와 함께 칭호·데이트·파악 정보·고급 항목 바로가기를 제공합니다.
- **3. 💕 친밀・임신**:
  - **🤰 임신・위험일 관리 (기본 탭)**: **🤱 현재 임신・출산**(임신 중 비파괴 미세 조정·7일 미만 접이식 생부 인지 조정·읽기 전용 출산 목록 및 「🧪 고급 테스트 모드」), **➕ 새 임신 설정**(기존 임신 덮어쓰기 방지), **🩸 위험일 관리**(자동 계산 및 3종 리롤)의 3가지 뷰로 구성됩니다.
  - **🔥 진행 중 상황 (`ongoing_sex`)**: 진행 중인 친밀 상황(다중 동시 지원·예상 만족도·진행 중 보주 바로가기·엿보기 대사 및 기록)을 실시간 확인하고 4종 안전 원클릭 개입, 피임/AI 스태미나/게이지 조정 및 「🧪 고급 테스트 모드」를 제공합니다.
  - **🧹 기록 정리・복원**: **🧼 잔류・특수 상태 정리**(전체 히로인 체표 흔적·강제 트라우마·외도 기록·신체 성향 및 위험일 기록 필터링/정렬 및 개별 삭제)와 **✨ 순결 복원・대상별 삭제**(순결 복원 통합＋안전한 기억만 삭제 / 인과 경고 포함 양방향 전체 삭제).
- **4. 🎭 관계 수단**: 관계와 상태에 간접 영향을 주는 도구를 집약——**📅 데이트 일정**(전체 세이브 전환, 양방향 충돌 경고, 새 항목 `NEW` 강조 및 장소 이력), **💊 약물 및 향**(2가지 뷰: 5종 투약·방 향 연동·선택 이동·약효 일괄 해제를 차이 미리보기 및 되돌리기와 함께 제공하는 **💉 투약 및 향 공방** ＋ 읽기 전용 **📜 기록 및 현장 향** 정리), **🕵️ 약점 및 소문 보관함**(고정 헤더 테이블로 캐릭터 약점〔장소 열·일괄 삭제〕·마을 소문〔필터·확산도 인라인 편집〕·**🔍 현장 사용 콘돔** 통합), **📷 몰래카메라(기본 접기) 및 통합 사진첩**.
- **5. 🗺️ 지도・거주**:
  - **🗺️ 환상향 전체 지도**: **8구역 49실**(제8구역 **🏯 마요이가**, 나가야 `🛖`·저택 `🏠`) 시각화 이동, 23실 원클릭 `🔒/🔓` 잠금 관리 및 히로인 자택 표시.
  - **🏠 거주・동거・퇴거 센터**: 입주자 입실/퇴실 관리(하숙인 「**🛖 나가야 이동 ⇄ 🏠 저택 초대**」), 3종 동거 배치(`room_pc` / 히로인 동실 / `lodge_with`) 및 **🚪 하숙인 퇴거**(실기 `gone`·`ex / faded`·`reclaim` 연동)를 통합했습니다.
- **6. 🎛️ 설정・모집**: 전치된 12히로인 9대 성향 스케일바(다중 키 기억 정렬) 및 19종 선천·교차 풀 초기 소질 매트릭스(`serves` `arg` 보호), 하숙인 6축/11소질 비교표, 초안식 **⚙️ 하숙인 관리**, 캐릭터 프리셋(**Blueprint**) 및 **🎲 원형별 리롤**, **🏢 직업소개소**(5종 균형 원형 및 조합 저장).
- **7. ⚙️ 시스템・기록**: `Save v52` 시스템 규칙·부채·메시지 및 행동 로그 정리, **📅 특수 날짜 이벤트**(당일 잠금·예약 취소·이전 연회 잔류 정리 및 신규 예약), **🏅 칭호・비결(스킬 트리)**(15종 칭호＋일반 13종·번외 4종 비결) 및 **🔍 두 세이브 차이 비교 (Save Diff)**(양방향 증감 감지·IME 검색·안전 부분 되돌리기).
- **8. 🔮 보주・진행**: 새롭게 개편된 **🔮 기억의 보주 집중 뷰어**(목록 ⇄ 전체 폭 뷰어, 다중 `orbs/*.json` 드래그 중복 제거 비교 목록, 2축 인터랙티브 그래프〔쾌감·흥분·만족도 `%`/절대값 전환 및 클릭 이동〕, 단계별 타임라인 및 접이식 이름 치환/대사 도구), 독립 **🗂️ 회차 진행 파일 (`progress.json`)** 서브 탭(`gallery_all` 전체 해금, 클리어 횟수/최고 성기술/최고 능력/최고 기록/계승 편집 및 6개 섹션 검색), 그리고 **⚙️ 시스템 설정 (`options.json`)** 서브 탭(언어, 화면 크기, 4채널 볼륨, 연출 알림, 단축키 초기화 및 테스트 보조 원클릭 켜기)으로 구성됩니다.
- **9. 🧪 실험・시나리오**:
  - **🎬 시나리오 설정**: 순수 일괄·교차 캐릭터 설정 **6종**(연인 성립, NTR 타락, 하렘 묵인, 초반 부스트, 수라장, 평화 초기화)을 차이 미리보기 및 1단계 되돌리기와 함께 제공합니다.
  - **🔬 실기 테스트 샌드박스**: JSON 경로 실시간 탐색 및 변경 추적 실험 쓰기, `Save v52` 미지 신규 키 스캐너를 지원합니다(「⚙️ 설정 센터」에서 표시 전환 가능).

### 📂 사용 방법

1. **[온라인 에디터](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** 를 브라우저에서 바로 열거나（다운로드 불필요, 로컬 동작）, 이 저장소를 내려받아 `index.html`을 여세요.
2. 상단의 **세이브 불러오기** 버튼을 클릭하거나 세이브 JSON 파일을 창에 드래그 앤 드롭하세요.
3. 기본 세이브 바로가기 경로（Windows 파일 탐색기 주소창에 붙여넣고 Enter를 누르면 자동으로 열립니다）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2
   ```

### 🔗 게임 원작자（大アザラシ帝国） 공식 링크

- ⬇️ [체험판 다운로드 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2058367)
- 🛒 [전작 『ふしだら幻想郷ルームシェア』 구매 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [게임 원작자 Ci-en 페이지（업데이트 소식）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [게임 원작자 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 일부 지역에서는 DLsite의 지역 제한으로 인해 메인 페이지로 리디렉션될 수 있습니다（전작 작품 번호: `RJ01730150`）.
