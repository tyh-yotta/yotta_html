# Yottacontrol 產品資料庫與頁籤維護手冊

所有的產品資訊都集中管理在 `js/data.js` 檔案中的 `productData` 陣列裡。目前產品頁面的內容與右側抽屜頁籤皆採**「資料驅動 (Data-Driven)」**設計，您不需要去修改 HTML 檔案，所有的顯示內容都會根據這份資料庫自動產生。

---

## 📦 單一產品資料結構概覽

一個完整的產品資料會用一組大括號 `{}` 包起來，所有的參數（屬性）之間必須用逗號 `,` 隔開。

```javascript
{ 
    model: "A-1012", 
    image: "assets/A-1012.png",
    desc: "高可靠度的工業控制 I/O 解決方案...",
    desc_en: "High-reliability industrial control I/O solution...",
    // ... 規格與特色 ...
    tabs: [
        // 專屬頁籤設定
    ]
}
```

---

## 📝 參數對照表 (Parameters List)

### 1. 基礎資訊與描述
| 參數名稱 | 說明 | 必填 | 範例格式 |
| :--- | :--- | :---: | :--- |
| `model` | **產品型號**。會顯示在麵包屑與標題上，也作為網址搜尋的依據（如 `?model=A-1012`）。 | ✅ | `"A-1012"` |
| `image` | **產品主圖路徑**。顯示於左側的大圖。建議填寫相對於根目錄的路徑。 | ✅ | `"assets/A-1012.png"` |
| `desc` | **產品簡介 (中文)**。顯示於型號下方的簡短敘述。 | ❌ | `"適用於多種自動化場景。"` |
| `desc_en` | **產品簡介 (英文)**。英文版模式下的簡短敘述。 | ❌ | `"Suitable for various automation scenarios."` |

### 2. 規格表參數 (Specifications)
這部分會對應到產品頁面中的「規格總覽表格」。如果該產品沒有某項規格，可以填入 `"-"` 或留白。

| 參數名稱 | 說明 | 必填 | 範例格式 |
| :--- | :--- | :---: | :--- |
| `di` | 數位輸入 (Digital Input) 通道數。 | ❌ | `"8 ch"` 或 `"-"` |
| `do` | 數位輸出 (Digital Output) 通道數與類型。 | ❌ | `"4 ch (Relay)"` |
| `ai` | 類比輸入 (Analog Input) 通道數。 | ❌ | `"4 ch"` |
| `ao` | 類比輸出 (Analog Output) 通道數。 | ❌ | `"2 ch"` |
| `comm` | 通訊介面種類。需要強制換行時可寫 `<br>`，例如 `"RS-485<br>(isolated)"`（`di/do/ai/ao` 同樣適用）。 | ❌ | `"RS-485"` |

### 2-1. 工業電腦 / SCADA-IPC 類產品的規格 (ipcSpecs)
沒有 DI/DO 的產品（A-9N、A-9H、SCADA-HIPC、SCADA-FIPC…）請加上 `type: "ipc"`，並改填 `ipcSpecs`（中文）與 `ipcSpecs_en`（英文），產品頁的規格表與系列總覽頁（`data-mode="ipc"`）都會改用這組欄位：

| 欄位 | 說明 | 範例 |
| :--- | :--- | :--- |
| `cpu` | 處理器 | `"TI ARM Cortex-A53 Quad Core 1.4GHz"` |
| `ram` | 記憶體 | `"LPDDR4 2GB"` |
| `storage` | 儲存空間 | `"32GB eMMC (Onboard)"` |
| `display` | 顯示輸出（只在產品頁顯示） | `"1x HDMI up to 1920 x 1080 at 60Hz"` |
| `os` | 作業系統 / 平台 | `"Debian + FUXA + Node-RED"` |
| `ports` | 連接埠 | `"4x RS-485, 2x USB 2.0, 1x GbE"` |

`series` 請填側邊欄子項目名稱裡有出現的字串（例如 `"SCADA-FIPC"` 對應子項目「SCADA-FIPC(FUXA)」），側邊欄與麵包屑才會正確標示目前所在系列。

### 3. 產品特色 (Features)
以「陣列 (Array)」的形式填寫，畫面上會自動把每一項加上打勾圖示。

| 參數名稱 | 說明 | 必填 | 範例格式 |
| :--- | :--- | :---: | :--- |
| `features` | **產品特色 (中文)**。每項特色用引號包起來，逗號隔開。 | ✅ | `["支援 Modbus", "寬電壓輸入"]` |
| `features_en` | **產品特色 (英文)**。對應中文的英文翻譯。 | ❌ | `["Supports Modbus", "Wide voltage"]` |

### 4. 應用領域 (Applications)
顯示於產品「產品應用」頁籤中的標籤按鈕。點擊後會在下方展開對應的解決方案網頁。

| 參數名稱 | 說明 | 必填 | 範例格式 |
| :--- | :--- | :---: | :--- |
| `applications` | 陣列格式。包含 `name` (中文), `name_en` (英文), `link` (網頁路徑)。 | ❌ | `[{ name: "廠務自動化", name_en: "FA", link: "solutions/fa.html" }]` |

### 5. 其他相容參數
供預設頁籤使用的快速下載連結：

| 參數名稱 | 說明 | 必填 | 範例格式 |
| :--- | :--- | :---: | :--- |
| `manualLink` | 使用手冊的直接下載路徑 (PDF)。 | ❌ | `"assets/pdf/manual.pdf"` |
| `specLink` | 規格書的直接下載路徑 (PDF)。 | ❌ | `"assets/pdf/spec.pdf"` |
| `wiringImage` | 接線圖圖片路徑。 | ❌ | `"assets/wiring.png"` |

---

## 🛠️ 動態抽屜頁籤 (Dynamic Tabs) 進階修改指南

您可以為每一個產品自訂專屬的「側邊抽屜頁籤」與對應的內容，只需修改 `tabs` 陣列。

### 如何修改或新增頁籤？
在該產品的資料中，加入或修改 `tabs` 這個陣列屬性。以下是標準的格式範例：

```javascript
{ 
    model: "A-1012", 
    image: "assets/A-1012.png",
    
    // 👇 就是這個 tabs 陣列
    tabs: [
        {
            id: "tab-docs",
            title: "技術文件",
            content: "<h3>文件下載區</h3><p>這裡可以放下載按鈕的 HTML。</p>"
        },
        {
            id: "tab-wiring",
            title: "接線圖",
            content: "<img src='assets/A-1012.png' alt='接線圖'>"
        }
    ]
}
```

### 頁籤欄位詳細說明
在 `tabs` 陣列中，每一個大括號 `{}` 就代表一個獨立的頁籤。它包含三個必須填寫的屬性：

1. **`id` (頁籤識別碼)**
   - 用來在程式內部對應按鈕與抽屜內容。必須是英文字母或數字，且在同一個產品中**不能重複**（如 `"tab-docs"`）。
2. **`title` (頁籤顯示名稱)**
   - 顯示在右側直式立體標籤上的文字（如 `"技術文件"`）。文字不宜過長。若是雙語版本可加上 `title_en`。
3. **`content` (抽屜內的內容)**
   - 當使用者點擊該頁籤，抽屜滑出時所顯示的完整內容。
   - 支援**完整的 HTML 語法**。若是雙語版本可加上 `content_en`。

> **小技巧：使用反引號 (\`) 換行**
> 如果 HTML 內容很長，強烈建議在 JavaScript 中使用反引號 `` ` `` 來包覆字串，這樣您就可以直接換行，不需要把所有 HTML 擠在同一行。

範例：
```javascript
content: `
    <h3 style="color: #1e6eb8; margin-bottom: 15px;">產品配線圖</h3>
    <div class="wiring-container">
        <img src="assets/A-1012-wiring.png" style="max-width: 100%;">
    </div>
`
```

---

## ⚠️ 撰寫與修改時的注意事項

1. **標點符號**：請務必確保所有的引號 `""`、逗號 `,` 都是**半形英文符號**。
2. **最後一項不加逗號**：在物件或陣列的最後一個元素後面，建議不要加上逗號以保證相容性。
3. **引號衝突**：如果您用雙引號 `" "` 來包覆 content 字串，裡面的 HTML 屬性 (例如 `class="btn"`) 就必須改用單引號 `' '`，否則程式會報錯。這也是為什麼**建議使用反引號 (\`)** 來包覆外層字串的原因。
4. **預設頁籤機制**：如果您在 `data.js` 裡的某個產品**沒有設定 `tabs` 屬性**，系統會自動幫它套用一套「預設頁籤」（包含技術文件、常見問題與產品應用），因此畫面不會空掉。
5. **樣式排版**：抽屜所有的內容都包覆在 `.inline-drawer-pane` 這個區塊內。如果需要特殊排版，可以直接加上 `style="..."` 行內樣式，或是統一將自訂 CSS 寫在 `product.css` 裡。


---

## 🖼️ 頁籤內容的圖片路徑、圖庫與放大檢視（SCADA-IPC 頁面用法）

1. **圖片 / 連結路徑一律從 `Html_Data/...` 開始寫**（例如 `Html_Data/assets/scada/HIPC_spec_1.jpg`）。程式會在載入頁籤時自動補上 `../`，不用管產品頁在 `products/` 資料夾內。
2. **可放大的圖片**：給 `<img>` 加上 `class="scada-spec-img"`，點擊就會全螢幕放大（再點一下或按 Esc 關閉）。若圖片本身是連結（例如示範網頁入口）而不想放大，再加 `data-no-lightbox="1"`。
3. **圖庫（多張圖自動排版）**：把圖片以 `01.jpg、02.jpg、…` 兩位數流水號命名放進一個資料夾，然後在頁籤內容放一行：
   ```html
   <div class="scada-gallery" data-gallery="Html_Data/assets/scada/hipc_gallery" data-count="91"></div>
   ```
   `data-count` 是張數；副檔名不是 jpg 時加 `data-ext="png"`。縮圖點擊可放大。
4. **圖片按鈕列**：`<div class="scada-btn-row">` 裡放 `<a class="scada-img-btn" href="..." target="_blank"><img src="Html_Data/assets/scada/btn_spec.png"></a>`，現成按鈕圖有 `btn_spec / btn_userguide / btn_manual / btn_download / btn_simplified / btn_demo`。
5. **YouTube 影片**：`<div class="scada-video"><iframe src="https://www.youtube.com/embed/影片ID" allowfullscreen></iframe></div>`，會自動維持 16:9。
6. **文件清單**：`<ul class="scada-doc-list"><li><a href="..." target="_blank"><span class="doc-name">名稱</span><span class="doc-dl">DOWNLOAD</span></a></li></ul>`。

以上樣式都定義在 `css/product.css` 最下方的「SCADA-IPC 頁籤內容樣式」區塊，實際範例請看 `data.js` 裡的 `SCADA-HIPC`、`SCADA-FIPC`、`SCADA-FIPC-Lite` 三筆資料。


---

## 🔌 閘道器 / 轉換器類產品：自訂規格摘要與型號表（IIoT 閘道器用法）

一個「系列」當成一筆產品（例如 `IOT-Gateway-91xx`），系列內的各型號用 `models` 陣列列出：

| 欄位 | 說明 |
| :--- | :--- |
| `specs` | 產品頁左側「規格摘要」表格的自訂列，每列 `{ label, label_en, value, value_en }`。有填 `specs` 時會取代 DI/DO 表與 `ipcSpecs` 表。 |
| `models` | 系列內各型號 `{ name, feature, feature_en, serial, ethernet, isNew }`。`isNew: true` 會加紅色「新品」標籤。 |

- 產品頁籤裡放 `<div class="gw-models" data-models="1"></div>`，會自動依 `models` 產生「型號 / 功能 / 序列埠 / 乙太網路」表格。
- 系列總覽頁（如 `products/products_iiot.html`）的 `<tbody>` 用 `data-mode="gateway"`，會把每個系列的 `models` 各展開成一列，最後一欄連回該系列的產品頁。
- 多欄的下載按鈕請用 `<div class="scada-btn-group">` 包多個 `<div class="scada-btn-col"><strong>型號</strong><div class="scada-btn-row">…按鈕…</div></div>`。


---

## 📑 單頁說明書 (datasheet)：「產品規格」頁籤與「文件下載」自動化

每個型號的單頁說明書（`D:\Claude 單頁說明書\單頁說明書 完成\<型號>\`，含 `_TW / _EN / _CN` 的 `.html` 與 `.pdf` 及 `img/`）複製到網站的
`Html_Data/Manuals/datasheets/<型號>/` 之後，只要在該產品資料加一行：

```javascript
datasheet: "A-8012",                 // 一個型號
datasheet: ["A-1520", "A-1521"],     // 一個產品頁涵蓋多個型號 (例如 A-15x)
```

網站就會自動：
1. 在右側頁籤最前面加上 **「產品規格」**：內嵌 HTML 版說明書（可切換 繁中 / English / 简中，多型號時可切換型號），並提供「另開視窗」與「PDF」按鈕。
2. 在 **「文件下載」** 清單自動列出該型號的 繁中 / English / 简中 三個 PDF（排在 `documents` 手動項目之前）。
3. 在系列總覽頁（`products_a10x.html`、`products_a80x.html` 的表格加了 `class="has-ds"` 與第 7 欄）顯示 繁中 / EN / 简中 PDF 連結。

> 資料夾名稱與檔名必須一致：`datasheets/A-9N(GUI)/A-9N(GUI)_TW.pdf`。新增型號時可用 `MaintenanceTools/Import-Datasheet.ps1 A-8010` 直接複製整個資料夾。
> 沒有單頁說明書的產品（如 A-8051+、A-3450、SCADA-HIPC、IOT-Gateway-92xx）不要填 `datasheet`，頁籤會維持原樣。

**I/O 模組（A-10x / A-80x）已改用預設頁籤**：產品規格 → 文件下載 → 常見問題 → 產品應用，不需再為每個型號手寫 `tabs`；原本指向不存在 PDF 的 `documents` 項目已移除。


---

## 🧩 控制器 / 計時器 / 配件類產品（type: "custom"）的兩個新欄位

| 欄位 | 用途 | 頁籤寫法 |
| :--- | :--- | :--- |
| `models` + `image` | 型號卡片（圖片 + 型號 + 功能 + 通訊埠），控制器用 | `<div class="gw-models" data-models="1" data-layout="cards"></div>` |
| `specGroups` | 多組規格表 `[{ title, rows: [[項目, 值], …] }, …]`，同一系列多個機型各一表 | `<div class="spec-groups" data-spec-groups="1"></div>` |

範例請看 `data.js` 的 `A-51x`、`A-52x`、`A-53x`；計時器 / 配件請看 `TC-PRO-2400`、`ASPS`、`A-3288/A-3289`（規格圖 + `specs` 摘要 + 文件下載）。
A-80x 範例頁 `products/products_a80x_examples.html` 是靜態表格，範例檔放在 `Html_Data/solutions/A-80x_examples/`，新增範例直接在表格加一列即可。


> **換產品圖片後畫面沒更新？** 把 `js/script.js` 最上方的 `PRODUCT_IMG_VER` 數字加 1，瀏覽器就會重新抓圖。舊的標籤式圖片保留在 `assets/_old_label_images/`。
