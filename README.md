# ふしだら幻想郷生活 — Save Editor v4

[繁體中文](#繁體中文) | [简体中文](#简体中文) | [日本語](#日本語) | [English](#english) | [한국어](#한국어)

🌐 **線上版 / 在线版 / オンライン版 / Online Editor / 온라인 에디터**
👉 **<https://kinor038591.github.io/shameless-gensokyo-life-save-editor/>**

> ⚠️ **IMPORTANT / 重要提醒 / 重要 / 중요 안내**
>
> - 本工具為第三方個人製作之**非官方存檔編輯器**，與遊戲原作者「**大アザラシ帝国**」無任何關聯。**本工具或修改存檔相關問題請勿回報給遊戲原作者。** 本工具僅基於正常遊玩產生之存檔（JSON）觀察製作，未對遊戲本體進行解析或反編譯，亦未收錄任何遊戲素材；若遊戲原作者提出停止公開或刪除要求，將立即配合處理。
> - 本工具为第三方个人制作的**非官方存档编辑器**，与游戏原作者“**大アザラシ帝国**”无任何关联。**本工具或修改存档相关问题请勿反馈给游戏原作者。** 本工具仅基于正常游玩产生的存档（JSON）观察制作，未对游戏本体进行解析或反编译，亦未收录任何游戏素材；若游戏原作者提出停止公开或删除要求，将立即配合处理。
> - 本ツールは第三者が個人で制作した**非公式セーブエディタ**であり、ゲーム原作者「**大アザラシ帝国**」様とは一切関係ありません。**本ツールおよび改変セーブに関する不具合・お問い合わせをゲーム原作者様へ送ることはご遠慮ください。** 通常プレイで生成されるセーブデータ（JSON）の観察のみに基づいて作成しており、ゲーム本体の解析・逆コンパイルや素材の収録は一切行っていません。ゲーム原作者様より公開停止・削除のご要請があった場合は速やかに対応いたします。
> - This is an **unofficial third-party save editor** unaffiliated with the game creator (**大アザラシ帝国**). **Do NOT report issues regarding this tool or edited saves to the game creator.** Built strictly by observing normal-play save files (JSON) with no decompiling or game assets included; upon any takedown request from the game creator, it will be complied with promptly.
> - 본 도구는 제3자가 개인적으로 제작한 **비공식 세이브 에디터**이며 게임 원작자(**大アザラシ帝国**)와는 일절 관련이 없습니다. **본 도구 및 수정된 세이브로 인한 오류나 문의는 게임 원작자에게 제보하지 말아 주세요.** 일반 플레이에서 생성되는 세이브 파일(JSON) 관찰만을 바탕으로 제작되었으며 역컴파일이나 게임 소재 수록은 일절 하지 않았습니다. 게임 원작자의 공개 중단 또는 삭제 요청 시 즉시 조치하겠습니다.

---

## 繁體中文

《放蕩幻想鄉生活》（測試體驗版）專用的純前端本機存檔編輯器。

### ⚠️ 使用前須知與權利聲明

- **對應版本**：現行版本（**v4.8.1**，測試體驗版 **ver 0.14 / `Save v49`** 最終穩定版）專注支援 `ver 0.14`（`Save v49`），並於讀入低於 `v49` 或高於已驗證上限之存檔時自動顯示相容提醒。
  - 若需編輯舊版 **ver 0.13（Save `v45`）** 存檔，請至 GitHub **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)** 下載離線封存版使用。
- **非反編譯與權利尊重**：本工具為第三方非官方作品，僅根據正常遊玩產生的存檔（JSON）結構觀察製作，**未對遊戲本體進行解析／反編譯，亦未收錄或再散布任何遊戲圖片、音訊、劇情腳本等素材**；若遊戲原作者提出停止公開或刪除要求，將立即配合處理。
- **隱私與安全**：本工具 100% 於瀏覽器本機端運行，不會上傳任何存檔檔案。修改前請務必備份原始存檔。
- **開發與更新狀態**：因遊戲仍在開發中且部分底層機制尚待釐清，部分功能可能尚不完整，譯名亦可能與實機略有差異（滑鼠懸停欄位可檢視英文參數）。本專案為個人興趣維護，**將視情況不定期更新**。

### ✨ 主要功能（六大主分頁）

- **🌐 五語系、顯示設定與快捷鍵**：支援繁體中文、简体中文、日本語、English、한국어（首次開啟自動偵測瀏覽器語系）；工具列提供 **`Aa` 顯示設定**（小／中／大／特大字級、三段介面密度與次要文字提亮）；支援 `1`～`6` 主分頁切換、`Q`/`E` 子分頁循環與 `Esc` 關閉彈窗。
- **📊 狀態與關係總覽（純唯讀門面 ＋ 存檔統計彙整）**：
  - **角色動態狀態總覽**：集中檢視全體女角與現存房客的即時狀態、偏好／目標、財務欠款與異常事件提醒（含 `leaving` / `won` / `tossed`、懷孕待見面告知提醒與低心情 `< 40` 警示；點擊房間直開地圖）。
  - **SVG 視覺化關係網**：動態幾何排版（上下雙排／環形／女角與男角專屬多邊形）、4 層純男女關係主視圖（點擊聚焦時自動揭露極端同性強關聯）。
  - **男女關係熱力矩陣 & 同性／敵對總覽**：單捲軸動態貼合凍結表頭、2 選 1 底色基準 ＋ 4 疊加資訊膠囊（雙向數值、目標、開發度、完整標記），內建同性親密度 5 階稱號與批次編輯彈窗。
  - **戰況排行與趨勢 2.0（三段專精視角）**：
    - **⚔️ 競爭與節奏**：女角爭奪擂台 2.0（表／裏雙視角且「主觀意願」不破梗、初吻初體驗、互動活躍度與最高滿足紀錄）、女角×對象效率與節奏對比表、男方競技場 2.0（總量 vs 場均實力、流派定位與生涯動作傾向）。
    - **🤰 血統、風險與暗面**：`pregnancy × danger_log` 雙層生父對照（含排卵藥 `ovul` 受孕承接與頁籤異常計數徽章）、危險日避孕習慣與全場潛在高危預警（含體驗版可親密白名單篩選、即時用藥與防線因子評估）、可排序部位開發矩陣，以及暗面紀錄與漏記明細。
    - **📈 泳道與趨勢**：統一膠囊泳道圖 2.0、支援拖曳多份存檔比對之跨日演變折線圖，以及自動串接用藥薰香 (`drug_log`) 與互動變化的「⚡ 跨檔顯著變動與關聯紀錄」。
- **👤 角色動態編輯 & 情境劇本**：
  - 主角、女角與現存房客個體精修（右側預設常駐直編精簡列表並可切換卡片與收合狀態欄；已離開男角收斂至獨立彈窗）、隨身道具與屋敷裝修、**🏅 稱號與心得（技能樹）編輯器**（對應 `ver 0.14` 脫鉤架構，支援 14 項稱號與已確認之 13 條 `kokoroe_levels` 心得自由配點，含約會提示 `date_hint` 與催眠 `hypno_odd`）、約會排程、掌握情報與進階參數。
  - **🧪 情境劇本 [實驗]**：9 組一鍵劇本（確立戀人〔支援無紀錄女角同步初吻／戴套初體驗〕、懷孕〔支援排卵藥受孕、無自覺 1 次裏層補寫、滿 7 天自動母乳與 `reveal`/`told` 狀態機〕、NTR 淪陷、後宮默許、**入住與同居安排**、開局強化、修羅場抓姦、純潔還原、和平重置），提供偏好記憶、套用前差異預覽與單步復原。
- **🎛️ 角色人設與招募設計**：
  - **角色設計總表與房客管理**：全女角九大個性（轉置為低噪有序刻度條＋多鍵記憶排序鏈）與先天素質／敏感部位矩陣，以及全房客 **ver 0.14 偏好與行為六軸／11 項素質** 橫向對比表；上方提供草稿制 **⚙️ 房客管理** 彈窗（一鍵新增、調整編號順序、補齊缺號與安全刪除）。
  - **角色純淨範本 (Blueprint) 與房客重骰**：支援 4 區固定差異預覽、互不衝突雙模式鎖定與整包 JSON 備份匯出／匯入（保留舊版 ver 0.13 Blueprint JSON 單向匯入轉譯）；房客彈窗整合 **🎲 依原型重骰**（5 組平衡原型、分層獨立素質抽樣、原型偏移四維浮動、零差異自動預骰與防誤關預覽暫存）。
  - **🏢 職業介紹所**：共用 5 組原型權重與混沌隨機生成、五語名稱池、撞名檢查與組合紀錄（註：體驗版 ver 0.14 暫時關閉中途招募，本分頁保留供維護組合紀錄與日後正式版銜接使用）。
- **📜 經歷稽核、把柄與紀錄**：
  - 親密經歷總帳（含無意識次數與初吻／初體驗地點摘要）與單場快照、輕量危險期紀錄 (`danger_log`)、把柄與流言庫、用藥歷史、關係年表、台詞圖鑑。
  - **🔍 雙存檔差異比對器 (Save Diff)**：自動帶入主檔至槽位 B，支援拖曳舊檔比對（分類／角色／降噪篩選、一鍵複製摘要與安全解鎖局部回寫）。
- **🗺️ 地圖調度與系統規則**：幻想鄉 7 區視覺化移動與三種同居／住房調度（`room_pc`／女角同房／房客 `lodge_with`）、防 SL 回溯危險日基準定位、債務與現場殘留清理。
- **🔮 記憶寶珠與照片庫**：三層記憶寶珠編輯（`save_*.json` / `progress.json` / `orbs/*.json`，含對話名批量替換）、偷拍相機架設管理與照片相簿。

### 📂 使用方式

1. 直接點擊開啟 **[線上網頁版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)**（免下載，同樣於瀏覽器本機運行），或下載本專案後以瀏覽器開啟 `index.html`。
2. 點擊上方「載入存檔」，或直接將存檔 JSON 拖曳至視窗即可開始編輯。
3. 遊戲預設存檔快捷路徑（直接貼至 Windows 檔案總管網址列按 Enter 即可自動開啟）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 支持遊戲原作者（大アザラシ帝国）

- ⬇️ [下載本作試玩版 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [購買前作《ふしだら幻想郷ルームシェア》 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [遊戲原作者 Ci-en 專頁（更新資訊）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [遊戲原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 部分地區可能因 DLsite 地區限制而自動跳轉至首頁（前作作品編號：`RJ01730150`）。

---

## 简体中文

《放荡幻想乡生活》（测试体验版）专用的纯前端本地存档编辑器。

### ⚠️ 使用前须知与权利声明

- **对应版本**：现行版本（**v4.8.1**，测试体验版 **ver 0.14 / `Save v49`** 最终稳定版）专注支持 `ver 0.14`（`Save v49`），并在读入低于 `v49` 或高于已验证上限的存档时自动显示兼容提醒。
  - 若需编辑旧版 **ver 0.13（Save `v45`）** 存档，请前往 GitHub **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)** 下载离线封存版使用。
- **非反编译与权利尊重**：本工具为第三方非官方作品，仅根据正常游玩产生的存档（JSON）结构观察制作，**未对游戏本体进行解析／反编译，亦未收录或再分发任何游戏图片、音频、剧情脚本等素材**；若游戏原作者提出停止公开或删除要求，将立即配合处理。
- **隐私与安全**：本工具 100% 在浏览器本地运行，不会上传任何存档文件。修改前请务必备份原始存档。
- **开发与更新状态**：因游戏仍在开发中且部分底层机制尚待厘清，部分功能可能尚不完整，译名亦可能与实机略有差异（鼠标悬停字段可查看英文参数）。本项目为个人兴趣维护，**将视情况不定期更新**。

### ✨ 主要功能（六大主标签页）

- **🌐 五语言、显示设置与快捷键**：支持繁體中文、简体中文、日本語、English、한국어（首次打开自动检测浏览器语言）；工具栏提供 **`Aa` 显示设置**（小／中／大／特大字号、三档界面密度与次要文字提亮）；支持 `1`～`6` 主标签页切换、`Q`/`E` 子标签页循环与 `Esc` 关闭弹窗。
- **📊 状态与关系总览（纯只读面板 ＋ 存档统计汇总）**：
  - **角色动态状态总览**：集中查看全体女角与现存房客的实时状态、喜好／目标、财务欠款与异常事件提醒（含 `leaving` / `won` / `tossed`、怀孕待见面告知提醒与低心情 `< 40` 警示；点击房间直达地图）。
  - **SVG 可视化关系网**：动态几何排版（上下双排／环形／女角与男角专属多边形）、4 层纯男女关系主视图（点击聚焦时自动揭露极端同性强关联）。
  - **男女关系热力矩阵 & 同性／敌对总览**：单滚轴动态贴合冻结表头、2 选 1 底色基准 ＋ 4 种叠加信息胶囊（双向数值、目标、开发度、完整标记），内置同性亲密度 5 阶称号与批量编辑弹窗。
  - **战况排行与趋势 2.0（三段专精视角）**：
    - **⚔️ 竞争与节奏**：女角争夺擂台 2.0（表／里双视角且“主观意愿”不剧透、初吻初体验、互动活跃度与最高满足记录）、女角×对象效率与节奏对比表、男方竞技场 2.0（总量 vs 场均实力、流派定位与生涯动作倾向）。
    - **🤰 血统、风险与暗面**：`pregnancy × danger_log` 双层生父对照（含排卵药 `ovul` 受孕承接与标签页异常计数徽章）、危险日避孕习惯与全场潜在高危预警（含体验版可亲密白名单筛选、实时用药与防线因子评估）、可排序部位开发矩阵，以及暗面记录与漏记明细。
    - **📈 泳道与趋势**：统一胶囊泳道图 2.0、支持拖拽多份存档对比的跨日演变折线图，以及自动串接用药熏香 (`drug_log`) 与互动变化的“⚡ 跨档显著变动与关联记录”。
- **👤 角色动态编辑 & 情境剧本**：
  - 主角、女角与现存房客个体精修（右侧默认常驻直编精简列表并可切换卡片与收起状态栏；已离开男角收敛至独立弹窗）、随身道具与宅邸装修、**🏅 称号与心得（技能树）编辑器**（对应 `ver 0.14` 脱钩架构，支持 14 项称号与已确认的 13 条 `kokoroe_levels` 心得自由加点，含约会提示 `date_hint` 与催眠 `hypno_odd`）、约会排程、掌握情报与进阶参数。
  - **🧪 情境剧本 [实验]**：9 组一键剧本（确立恋人〔支持无记录女角同步初吻／戴套初体验〕、怀孕〔支持排卵药受孕、无自觉 1 次里层补写、满 7 天自动母乳与 `reveal`/`told` 状态机〕、NTR 沦陷、后宫默许、**入住与同居安排**、开局强化、修罗场抓奸、纯洁还原、和平重置），提供偏好记忆、应用前差异预览与单步撤销。
- **🎛️ 角色人设与招募设计**：
  - **角色设计总表与房客管理**：全女角九大个性（转置为低噪有序刻度条＋多键记忆排序链）与先天素质／敏感部位矩阵，以及全房客 **ver 0.14 喜好与行为六轴／11 项素质** 横向对比表；上方提供草稿制 **⚙️ 房客管理** 弹窗（一键新增、调整编号顺序、补齐缺号与安全删除）。
  - **角色纯净模板 (Blueprint) 与房客重骰**：支持 4 区固定差异预览、互不冲突双模式锁定与整包 JSON 备份导出／导入（保留旧版 ver 0.13 Blueprint JSON 单向导入转译）；房客弹窗整合 **🎲 依原型重骰**（5 组平衡原型、分层独立素质抽样、原型偏移四维浮动、零差异自动预骰与防误关预览暂存）。
  - **🏢 职业介绍所**：共用 5 组原型权重与混沌随机生成、五语名称池、重名检查与组合记录（注：体验版 ver 0.14 暂时关闭中途招募，本页保留供维护组合记录与日后正式版衔接使用）。
- **📜 经历稽核、把柄与记录**：
  - 亲密经历总账（含无意识次数与初吻／初体验地点摘要）与单场快照、轻量危险期记录 (`danger_log`)、把柄与流言库、用药历史、关系年表、台词图鉴。
  - **🔍 双存档差异对比器 (Save Diff)**：自动带入主档至槽位 B，支持拖拽旧档对比（分类／角色／降噪筛选、一键复制摘要与安全解锁局部回写）。
- **🗺️ 地图调度与系统规则**：幻想乡 7 区可视化移动与三种同居／住房调度（`room_pc`／女角同房／房客 `lodge_with`）、防 SL 回溯危险日基准定位、债务与现场残留清理。
- **🔮 记忆宝珠与照片库**：三层记忆宝珠编辑（`save_*.json` / `progress.json` / `orbs/*.json`，含对话名批量替换）、偷拍相机架设管理与照片相册。

### 📂 使用方式

1. 直接点击打开 **[在线网页版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)**（免下载，同样在浏览器本地运行），或下载本项目后用浏览器打开 `index.html`。
2. 点击上方“加载存档”，或直接将存档 JSON 拖拽至窗口即可开始编辑。
3. 游戏默认存档快捷路径（直接粘贴至 Windows 资源管理器地址栏按 Enter 即可自动打开）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 支持游戏原作者（大アザラシ帝国）

- ⬇️ [下载本作试玩版 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [购买前作《ふしだら幻想郷ルームシェア》 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [游戏原作者 Ci-en 专页（更新信息）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [游戏原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 部分地区可能因 DLsite 地区限制而自动跳转至首页（前作作品编号：`RJ01730150`）。

---

## 日本語

『ふしだら幻想郷生活』（テスト体験版）向けのローカル動作型・非公式セーブエディタです。

### ⚠️ ご利用にあたって・権利表記

- **対応バージョン**：現行版（**v4.8.1**、テスト体験版 **ver 0.14 / `Save v49`** 最終安定版）は `ver 0.14`（`Save v49`）専用です。`v49` 未満または検証上限を超えるセーブを読み込むと自動で通知バナーを表示します。
  - 旧版 **ver 0.13（Save `v45`）** セーブの編集には GitHub **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)**（オフライン専用版）をご利用ください。
- **非公式・非逆コンパイルについて**：本ツールはゲーム原作者「大アザラシ帝国」様とは無関係の第三者が個人で制作したものであり、通常プレイで生成されるセーブデータ（JSON）の観察のみに基づいて作成しています。**ゲーム本体の解析・逆コンパイルや内部データの抽出、画像・音声・シナリオ等のゲーム素材の収録・再配布は一切行っていません。** ゲーム原作者様より公開停止や削除のご要請があった場合は速やかに対応いたします。
- **プライバシーと安全**：本ツールはブラウザ上のローカル環境のみで動作し、セーブデータを外部へ送信することはありません。編集前に必ず元データのバックアップをお取りください。
- **開発・更新について**：ゲーム仕様の検証途中およびエディタ開発中のため、一部機能が不完全であったり、表記が実機と異なる場合があります（項目ホバーで内部パラメータを確認可能）。個人制作のため、**更新は不定期**となります。

### ✨ 主な機能（6 大メインタブ）

- **🌐 5 言語対応・表示設定・ショートカット**：繁體中文・简体中文・日本語・English・한국어 に対応（初回起動時はブラウザ言語を自動判定）。ツールバーに **`Aa` 表示設定**（文字サイズ 4 段階・レイアウト密度 3 段階・薄い文字の明度補正）を搭載。数字キー `1`～`6`、`Q`/`E` サブタブ循環、`Esc` に対応。
- **📊 状態・関係一覧（読み取り専用ダッシュボード ＋ セーブ集計・可視化）**：
  - **キャラ動的状態一覧**：全ヒロイン・現下宿人のステータス、好み／狙い、借金、`leaving` / `won` / `tossed` 通知、妊娠報告待ち通知、機嫌 `< 40` 低下警告を一括確認（現在地クリックでマップ起動）。
  - **SVG 関係図**：動的レイアウト（上下2列／円形／多角形）、純男女4レイヤー主表示（クリック注目時に極端な同性強関係を自動表示）。
  - **男女関係ヒートマップ & 同性・敵対一覧**：単一スクロール動的固定見出し、基準色切替＋4 種の重ね表示（双方向数値・狙い・開発度・詳細タグ）、同性親密度5段階と一括編集モーダルを搭載。
  - **戦況ランク・推移 2.0（3 視点構成）**：
    - **⚔️ 競争・ペース**：ヒロイン争奪戦2.0（表／裏切替＆自覚モードのネタバレ防止・初キス初体験・最近の活発度・最高満足記録）、相手別効率＆ペース比較表、男性陣アリーナ2.0（総量 vs 1回あたり実力・タイプ判定・累計プレイ傾向）。
    - **🤰 血統・リスク・裏動向**：`pregnancy × danger_log` 2段階父親候補照合（排卵剤 `ovul` 受胎対応＆タブ異常バッジ）、危険日の避妊傾向＆全体潜在リスク警告（体験版H解禁ホワイトリスト・薬効＆防線因子評価）、並べ替え対応の部位開発比較表、裏動向と未自覚差分の内訳一覧。
    - **📈 年表・推移**：統一カプセル年表2.0、複数セーブのドラッグ＆ドロップ対応日別折れ線グラフ、投薬・お香 (`drug_log`) や行動変化と照合する「⚡ セーブ間の大きな変動と関連ログ」。
- **👤 キャラ個別編集 & シナリオマクロ**：
  - 主人公・ヒロイン・下宿人の個別編集（右側は既定で常駐リスト直編モード・カード切替＆左欄折りたたみ対応；退去済み男キャラは専用ウィンドウへ分離）、所持品・屋敷改装、**🏅 称号・心得（スキルツリー）エディタ**（`ver 0.14` の称号・心得切り離し対応、14 称号＆13 心得 `kokoroe_levels` 自由取得）、デート予定、把握情報、詳細パラメータ。
  - **🧪 シナリオ [実験]**：全 9 種の一括シナリオ（恋人確立〔未経験ヒロインの初キス・ゴムあり初体験を同時記録〕・妊娠〔排卵剤受胎・無自覚1回裏補完・7日以上母乳自動付与＆`reveal`/`told`切替〕・NTR陥落・ハーレム黙認・**入居・同棲設定**・序盤ブースト・修羅場・純潔リセット・平和リセット）を設定記憶・差分プレビュー・1 ステップ復元付きで適用可能。
- **🎛️ キャラ設定・募集管理**：
  - **キャラ比較デザイン表＆下宿人管理**：全ヒロイン性格（行転置スケールバー＆複数キー記憶ソート）＆先天素質／敏感部位マトリクス、下宿人 **ver 0.14 好み＆行動 6 軸／11 素質** 比較表に加え、上部に下書き制 **⚙️ 下宿人管理** モーダル（一括追加・並べ替え・欠番詰め・安全削除）を搭載。
  - **キャラテンプレート (Blueprint)＆下宿人再抽選**：4区分固定差分プレビュー・競合しないモード別ロック・一括 JSON バックアップに対応（旧 ver 0.13 Blueprint JSON の一方向変換インポート保護を維持）。下宿人用窓には **🎲 タイプ別再抽選**（5 タイプ・階層別素質抽選・タイプ別 4 能力揺らぎ・自動初回プレビュー・誤閉鎖時の結果保持）を統合。
  - **🏢 口入れ屋**：共通の 5 タイプ重み付け＆カオスランダム生成、5 言語名前プール、名前重複チェック、セット保存機能（※体験版 ver 0.14 では途中募集が停止中のため、セット保存・製品版向けに維持）。
- **📜 経歴・弱み・ログ監査**：
  - 性交履歴明細（無自覚回数・初キス／初えっち場所要約付き）・個別スナップショット、危険日ログ (`danger_log`)、弱み・噂ライブラリ、薬の使用履歴、関係年表、既読セリフ図鑑。
  - **🔍 2 つのセーブ差分比較 (Save Diff)**：編集中セーブを既定でスロット B へ配置し、旧セーブをドラッグするだけでカテゴリ／キャラ／ノイズ除外・要約コピー・安全解除書き戻しが可能。
- **🗺️ マップ配置・システム設定**：幻想郷7エリアの視覚的移動・3種の同棲＆居住管理（`room_pc`／ヒロイン同室／下宿人 `lodge_with`）、巻き戻り対策付き危険日基準合わせ、借金・残留フラグ消去。
- **🔮 記憶の宝珠・写真庫**：3層構造の記憶の宝珠編集（`save_*.json` / `progress.json` / `orbs/*.json`、キャラ名一括置換対応）、盗撮カメラ設置管理＆写真アルバム。

### 📂 使い方

1. **[オンライン版](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** をそのままブラウザで開きます（ダウンロード不要・ローカル動作）。または本リポジトリをダウンロードして `index.html` を開きます。
2. 上部の「セーブ読込」ボタンをクリックするか、セーブ JSON をウィンドウへドラッグ＆ドロップします。
3. デフォルトのセーブパス（エクスプローラーのアドレスバーに貼り付けて Enter を押すと自動で開きます）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 ゲーム原作者様（大アザラシ帝国）公式リンク

- ⬇️ [体験版ダウンロード (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [前作『ふしだら幻想郷ルームシェア』購入 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [ゲーム原作者 Ci-en ページ（更新情報）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [ゲーム原作者 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 一部地域からは DLsite の地域制限によりトップページへリダイレクトされる場合があります（前作の作品ID：`RJ01730150`）。

---

## English

A pure client-side local unofficial save editor for *Shameless Gensokyo Life* (`ふしだら幻想郷生活`) Alpha.

### ⚠️ Notice & Rights

- **Supported Version**: This release (**v4.8.1**, final stable release for Alpha **ver 0.14 / `Save v49`**) is dedicated to Alpha **ver 0.14** (`Save v49`). Automatic notices appear when loading saves below `v49` or newer than the verified build.
  - To edit legacy **ver 0.13 (`Save v45`)** saves, please download the offline archive from GitHub **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)**.
- **No Decompiling & Creator Rights**: This is an independent, unofficial third-party tool built strictly by observing save files (JSON) generated during normal gameplay. **No decompiling, reverse-engineering, or extraction of game files was performed, and no game assets (images, audio, or scripts) are included or redistributed.** Any request from the game creator to cease distribution or remove this tool will be complied with promptly.
- **Privacy & Safety**: Runs 100% locally in your browser—no files are ever uploaded. Always back up your original save before editing.
- **Development & Updates**: Because the game is still in development and not all mechanics are fully understood yet, some features may be incomplete and labels may differ slightly from in-game text (hover over fields to inspect raw JSON keys). Maintained as a hobby project with **irregular updates**.

### ✨ Features (6 Main Tabs)

- **🌐 5 Languages, Display Prefs & Shortcuts**: Traditional Chinese, Simplified Chinese, Japanese, English, and Korean (auto-detects browser language on first visit). Includes an **`Aa` Display & Readability** popover (S/M/L/XL font size, 3 UI densities, muted-text contrast boost). Supports `1`–`6` main tab switching, `Q`/`E` sub-tab cycling, and `Esc` to close modals.
- **📊 Status & Relations (Read-Only Overview + Save Stats & Summaries)**:
  - **Live Status Board**: View all heroines and active residents' live stats, preferences/targets, debts, and event alerts (`leaving` / `won` / `tossed`, pending pregnancy disclosure alerts, low mood `< 40`; click locations to open the map).
  - **SVG Relationship Graph**: Dynamic geometric layouts (Two Rows / Circle / Heroine & Men Polygons), clean 4-layer male-female main view (auto-revealing extreme same-sex ties when focusing a node).
  - **Relation & Same-Sex Heatmaps**: Single-scroll sticky matrix, 2-base color switcher + 4 overlay toggles (Both Numbers, Target, Dev, Full Flags), 5-tier friendship labels, and a Batch Edit modal.
  - **Rivalry & Trends 2.0 (3 Focused Views)**:
    - **⚔️ Rivalry & Pace**: Heroine Rivalry Arena 2.0 (spoiler-free Voluntary/All toggle, first kiss/time, activity tags, top satisfaction strips), Heroine × Partner Efficiency & Pace/Limits tables, and Male Arena 2.0 (volume vs. per-session power, archetypes & lifetime action breakdown).
    - **🤰 Bloodline, Risk & Dark**: Two-tier `pregnancy × danger_log` father cross-check (with ovulation drug `ovul` support & tab alert badges), danger-day contraception & live risk forecast (with Alpha intimacy whitelist & active drug/defense factors), sortable body-part matrix, and dark-side & memory-gap breakdown.
    - **📈 Swimlane & Trends**: Unified capsule swimlane timeline 2.0, drag-and-drop multi-save trend line charts, and automatic **⚡ Cross-Save Changes & Related Logs** summaries cross-referenced with `drug_log` and intimacy deltas.
- **👤 Character Editor & Scenarios**:
  - Individual editors for Protagonist, Heroines, and Active Residents (defaults to an inline compact relation list with card toggle & collapsible left status column; departed men separated into a dedicated modal), items & mansion upgrades, **🏅 Titles & Know-How Editor** (pure `ver 0.14` decoupled architecture with 14 titles and 13 verified `kokoroe_levels` Know-How lines including `date_hint` & `hypno_odd`), date plans, intel viewer, and advanced parameters.
  - **🧪 Scenarios [Exp]**: 9 one-click scenario macros (Establish Lovers [optional first kiss & condom first-time for untouched heroines], Pregnancy [ovulation drug mode, hidden 1x unaware log, auto Day 7+ lactation & `reveal`/`told` toggle], NTR Fall, Accepted Harem, **Housing & Cohabitation**, Starter Boost, Caught Drama, Pure Reset, Mansion Peace Reset) with saved prefs, live diff preview, and single-step undo.
- **🎛️ Character & Recruits**:
  - **Comparison Tables & Draft Resident Manager**: Transposed Heroine 9-dimension scale table (with multi-key memory sorting) & innate/sensitive-part matrix, Resident **ver 0.14 6-axis & 11-talent** table, plus draft-based **⚙️ Resident Manager** modal (one-click add, reorder IDs, compact gaps, safe deletion).
  - **Character Presets (Blueprint) & Archetype Reroll**: 4-section fixed diff previews, conflict-free dual-mode locks & full JSON backup export/import (retains one-way import conversion for legacy ver 0.13 Blueprint JSON). Resident preset modal integrates **🎲 Archetype Reroll** (5 balanced archetypes, tiered talent rolling, archetype-offset 4-stat variance, auto-preview on zero-diff open, and close-safe preview cache).
  - **🏢 Job Broker**: Shared 5-archetype weighted & chaos randomizer, 5-language name pools, duplicate name warnings, and saved rosters (Note: mid-game hiring is currently disabled in Alpha ver 0.14; tab retained for saved rosters & full release).
- **📜 History, Intel & Logs**:
  - Intimacy ledger (with unaware counts and First Kiss / First Time location summaries) & snapshots, lightweight `danger_log` cleaner, intel/rumors library, drug log, relationship timeline, and dialogue index.
  - **🔍 Two-Save Diff Inspector**: Auto-loads your active save into Slot B; drop an older save to inspect changes with category/character/noise filters, summary copy, and opt-in write-back.
- **🗺️ Map & System Rules**: Visual 7-zone Gensokyo map & 3-mode cohabitation/housing manager (`room_pc` / same-room heroines / `lodge_with`), SL-rollback-safe danger-day calibration, debt, and residual flag cleanup.
- **🔮 Orbs & Photos**: 3-tier Memory Orb editor (`save_*.json` / `progress.json` / `orbs/*.json`, with batch dialogue name replace), hidden camera install/pickup manager, and photo album.

### 📂 How to Use

1. Open the **[Online Editor](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** directly in your browser (no download required, runs 100% locally), or download this repository and open `index.html`.
2. Click **Load Save** or drag & drop your save JSON directly onto the window.
3. Default save shortcut path (paste into the File Explorer address bar and press Enter to open):

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 Support the Game Creator (大アザラシ帝国)

- ⬇️ [Download Alpha (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [Buy Previous Game: *Shameless Gensokyo Roomshare* (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [Game Creator's Ci-en Page (Updates)](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [Game Creator's X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ In some regions, DLsite's regional restrictions may redirect the store link to the homepage (Previous work ID: `RJ01730150`).

---

## 한국어

『후시다라 환상향 생활(ふしだら幻想郷生活)』(테스트 체험판) 전용 순수 클라이언트 로컬 비공식 세이브 에디터입니다.

### ⚠️ 사용 전 안내 및 권리 표기

- **지원 버전**: 현행 버전(**v4.8.1**, 테스트 체험판 **ver 0.14 / `Save v49`** 최종 안정판)은 `ver 0.14`(`Save v49`) 전용입니다. `v49` 미만 또는 검증 상한을 초과하는 세이브를 불러오면 자동으로 안내 배너가 표시됩니다.
  - 구버전 **ver 0.13(`Save v45`)** 세이브 편집은 GitHub **[v4.5.1 Release](https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1)** 오프라인 보관판을 이용해 주세요.
- **비역컴파일 및 권리 존중**: 본 도구는 게임 원작자(大アザラシ帝国)와 무관한 제3자가 제작한 비공식 도구이며, 일반 플레이에서 생성되는 세이브 파일(JSON) 관찰만을 바탕으로 제작되었습니다. **게임 본체의 분석·역컴파일, 리소스 추출 및 게임 소재(이미지·음성·시나리오 등)의 수록·재배포는 일절 하지 않았습니다.** 게임 원작자로부터 공개 중단이나 삭제 요청이 있을 경우 즉시 조치하겠습니다.
- **개인정보 및 안전**: 본 도구는 100% 브라우저 로컬 환경에서만 동작하며 어떠한 세이브 파일도 외부로 전송하지 않습니다. 편집 전 반드시 원본 세이브를 백업해 주세요.
- **개발 및 업데이트 상태**: 게임이 아직 개발 중이고 일부 내부 메커니즘이 완전히 파악되지 않아 일부 기능이 미완성이거나 표기가 실제 게임과 다소 다를 수 있습니다（항목에 마우스를 올리면 내부 영문 파라미터를 확인할 수 있습니다）. 개인 취미로 관리되며 **비정기적으로 업데이트**됩니다.

### ✨ 주요 기능（6대 메인 탭）

- **🌐 5개 언어·화면 설정 및 단축키**: 번체 중국어, 간체 중국어, 일본어, 영어, 한국어 지원（최초 실행 시 브라우저 언어 자동 감지）. 툴바의 **`Aa` 화면 설정**（글자 크기 4단계, 화면 밀도 3단계, 보조 텍스트 대비 강화）과 `1`~`6` / `Q`/`E` / `Esc` 단축키 지원.
- **📊 상태 및 관계 개요（읽기 전용 대시보드 ＋ 세이브 통계·집계）**：
  - **캐릭터 동적 상태 개요**: 전체 히로인과 현 하숙인의 실시간 상태, 취향/목표, 부채, 이상 및 이벤트 알림(`leaving` / `won` / `tossed`, 임신 보고 대기 알림, 기분 `< 40` 경고)을 한눈에 확인（위치 클릭 시 지도 열기）.
  - **SVG 관계도**: 동적 레이아웃（상하 2열 / 원형 / 다각형）, 4개 순수 남녀 레이어 기본 표시(노드 클릭 포커스 시 극단적 동성 강관계 자동 표시).
  - **남녀 관계 히트맵 & 동성/적대 개요**: 단일 스크롤 동적 고정 헤더, 2종 배경 기준 전환 + 4종 오버레이 캡슐（양방향 수치, 목표, 개발도, 전체 태그）, 동성 친밀도 5단계 표기 및 일괄 편집 모달 제공.
  - **전황 순위 및 추이 2.0（3가지 전문 뷰）**：
    - **⚔️ 경쟁 및 페이스**: 히로인 쟁탈전 2.0(스포일러 없는 표/이 시점 전환, 첫 키스·첫 경험, 최근 활발도, 최고 만족 기록), 대상별 효율 및 페이스·한계 비교표, 남성 아레나 2.0(총량 vs 회당 실력, 성향 분류 및 누적 행위 성향).
    - **🤰 혈통·리스크·암면**: `pregnancy × danger_log` 2단계 생부 대조(배란유발제 `ovul` 대응 및 탭 이상 배지), 위험일 피임 집계 및 전체 잠재 고위험 예보(체험판 친밀 해금 화이트리스트·약효/방어선 요인 평가), 정렬 가능한 부위 개발 매트릭스, 암면 및 누락 상세 내역.
    - **📈 타임라인 및 추이**: 통합 캡슐 타임라인 2.0, 여러 세이브를 드래그해 비교하는 일별 추이 꺾은선 그래프, 투약·향(`drug_log`) 및 상호작용 변화와 교차 대조하는 「⚡ 세이브 간 주요 변동 및 관련 기록」.
- **👤 캐릭터 개별 편집 & 시나리오 매크로**：
  - 주인공·히로인·현 하숙인 개별 편집（우측은 기본 상시 직편 리스트로 표시되며 카드 전환 및 좌측 상태란 접기 지원; 퇴거한 남캐는 전용 모달로 분리）, 소지품 및 저택 인테리어, **🏅 칭호 및 비결（스킬 트리） 에디터**（`ver 0.14` 분리 구조 대응, 14종 칭호 및 확인된 13종 `kokoroe_levels` 비결 자유 배분）, 데이트 일정, 파악 정보, 상세 파라미터.
  - **🧪 시나리오 [실험]**: 9종 원클릭 매크로（연인 성립〔미경험 히로인 첫 키스·콘돔 첫 경험 동시 기록〕, 임신〔배란유발제·무자각 1회 이면 기록·7일 이상 모유 자동 부여 및 `reveal`/`told` 전환〕, NTR 타락, 하렘 묵인, **입주 및 동거 배치**, 초반 부스트, 수라장, 순결 복원, 평화 초기화）를 설정 기억, 적용 전 차이 미리보기, 1단계 실행 취소와 함께 제공.
- **🎛️ 캐릭터 설정 및 모집 관리**：
  - **캐릭터 비교표 및 초안식 하숙인 관리**: 전치된 히로인 9대 성향 스케일바 표(다중 키 기억 정렬) 및 선천·민감 부위 매트릭스, 하숙인 **ver 0.14 취향·행동 6축 / 11종 소질** 비교표와 상단 초안식 **⚙️ 하숙인 관리** 창(원클릭 추가, 순서 변경, 빈 번호 채우기, 안전 삭제) 지원.
  - **캐릭터 프리셋(Blueprint) 및 하숙인 리롤**: 4구역 고정 차이 미리보기, 충돌 없는 이중 모드 잠금 및 일괄 JSON 백업 내보내기/가져오기(구 ver 0.13 Blueprint JSON 단방향 변환 가져오기 유지). 하숙인 프리셋 창에 **🎲 원형별 리롤**(5종 균형 원형, 계층별 소질 추첨, 원형별 4대 능력치 편차, 0차이 자동 프리뷰, 오작동 닫기 방지 결과 기억) 통합.
  - **🏢 직업소개소**: 공용 5종 원형 가중치 및 혼돈 랜덤 생성, 5개 국어 이름 풀, 중복 이름 경고, 조합 저장 기능（참고: 체험판 ver 0.14에서는 도중 모집이 비활성화되어 조합 저장 및 정식판 대비용으로 유지）.
- **📜 경력·약점·기록 조회**：
  - 친밀 경력 내역(무자각 횟수 및 첫 키스/첫 경험 장소 요약 포함) 및 스냅샷, 위험일 기록 (`danger_log`) 정리, 약점·소문 보관함, 약물 사용 이력, 관계 연표, 대사 도감.
  - **🔍 두 세이브 차이 비교 (Save Diff)**: 현재 세이브를 슬롯 B에 자동 배치하며, 이전 세이브를 드래그해 카테고리/캐릭터/노이즈 필터, 요약 복사, 안전 잠금 해제 부분 되돌리기 가능.
- **🗺️ 지도 배치 및 시스템 규칙**: 환상향 7개 구역 시각화 이동 및 3종 동거·거주 관리（`room_pc` / 히로인 동실 / 하숙인 `lodge_with`）, SL 되감기 방지 위험일 기준 보정, 부채 및 잔류 플래그 정리.
- **🔮 기억의 보주 및 사진첩**: 3계층 기억의 보주 편집（`save_*.json` / `progress.json` / `orbs/*.json`, 대화 이름 일괄 치환 포함）, 몰래카메라 설치 관리 및 사진첩.

### 📂 사용 방법

1. **[온라인 에디터](https://kinor038591.github.io/shameless-gensokyo-life-save-editor/)** 를 브라우저에서 바로 열거나（다운로드 불필요, 로컬 동작）, 이 저장소를 내려받아 `index.html`을 여세요.
2. 상단의 **세이브 불러오기** 버튼을 클릭하거나 세이브 JSON 파일을 창에 드래그 앤 드롭하세요.
3. 기본 세이브 바로가기 경로（Windows 파일 탐색기 주소창에 붙여넣고 Enter를 누르면 자동으로 열립니다）：

   ```text
   %APPDATA%\Godot\app_userdata\GodotEra2\alpha
   ```

### 🔗 게임 원작자（大アザラシ帝国） 공식 링크

- ⬇️ [체험판 다운로드 (Ci-en)](https://ci-en.dlsite.com/creator/35295/article/2021609)
- 🛒 [전작 『ふしだら幻想郷ルームシェア』 구매 (DLsite)](https://www.dlsite.com/aix/work/=/product_id/RJ01730150.html)
- 📰 [게임 원작자 Ci-en 페이지（업데이트 소식）](https://ci-en.dlsite.com/creator/35295)
- 𝕏 [게임 원작자 X (Twitter) (@AzarashiEmpire)](https://x.com/AzarashiEmpire)

> ※ 일부 지역에서는 DLsite의 지역 제한으로 인해 메인 페이지로 리디렉션될 수 있습니다（전작 작품 번호: `RJ01730150`）.
