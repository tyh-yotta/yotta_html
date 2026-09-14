// Shared Product Database
const productData = [
	// ===================== IIoT 閘道器 (IoT-Gateway) =====================
	// 圖片放在 Html_Data/assets/iiot/；下載按鈕沿用 Html_Data/assets/scada/btn_*.png
	// IoT-Gateway-91xx 系列
	{
	    model: "IOT-Gateway-91xx", series: "IOT-91xx", type: "gateway",
        datasheet: ["IoT-Gateway-9101", "IoT-Gateway-9103"],   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/iiot/IOT-Gateway-91xx.png",
        desc: "IoT-Gateway-91xx 系列為工業級 Modbus 通訊閘道器，具備 1 個 10/100 Mbps 乙太網路埠與 3 個 RS-485 序列埠，可在 Modbus RTU 與 Modbus TCP 之間整合、轉換工業自動化的各種通訊協定，鮑率最高 230.4 Kbps，所有序列訊號內建 8 kV ESD 保護，透過網頁即可完成設定。",
        desc_en: "The IoT-Gateway-91xx series is an industrial Modbus gateway with one 10/100 Mbps Ethernet port and three RS-485 serial ports. It integrates and converts between Modbus RTU and Modbus TCP, supports baud rates up to 230.4 Kbps, has built-in 8 kV ESD protection on all serial signals, and is configured through a web page.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "3x RS-485 / 10/100M Ethernet",
        // 產品頁「規格摘要」表格 (自訂欄位)
        specs: [
            { label: "序列埠", label_en: "Serial Ports", value: "3x RS-485 (2-wire), 端子台", value_en: "3x RS-485 (2-wire), terminal block" },
            { label: "乙太網路", label_en: "Ethernet", value: "1x 10/100 Mbps RJ45, 內建 2.25 kV 保護", value_en: "1x 10/100 Mbps RJ45, built-in 2.25 kV protection" },
            { label: "通訊協定", label_en: "Protocols", value: "Modbus RTU ⇄ Modbus TCP (Client / Server 模式)", value_en: "Modbus RTU ⇄ Modbus TCP (Client / Server mode)" },
            { label: "鮑率", label_en: "Baud Rate", value: "300 bps ~ 230.4 kbps (預設 9.6K)", value_en: "300 bps ~ 230.4 kbps (default 9.6K)" },
            { label: "設定方式", label_en: "Configuration", value: "網頁 (WebPage)", value_en: "Web page" },
            { label: "電源", label_en: "Power", value: "24 VDC, 5 W, 端子台", value_en: "24 VDC, 5 W, terminal block" },
            { label: "尺寸 / 安裝", label_en: "Dimensions / Mounting", value: "72 x 34 x 118 mm (W/H/D), DIN-rail / 壁掛, 0.15 kg", value_en: "72 x 34 x 118 mm (W/H/D), DIN-rail / wall, 0.15 kg" },
            { label: "工作溫度", label_en: "Operating Temp.", value: "-10 ~ 55 °C, 10 ~ 95% RH", value_en: "-10 ~ 55 °C, 10 ~ 95% RH" }
        ],
        // 系列內的各型號 (系列總覽頁與「型號一覽」頁籤會用到)
        models: [
            { name: "IoT-Gateway-9103", feature: "3*port Modbus-RTU To Modbus-TCP Gateway", feature_en: "3*port Modbus-RTU To Modbus-TCP Gateway", serial: "RS-485*3", ethernet: "100Mb", isNew: true },
            { name: "IoT-Gateway-9102", feature: "2*port Modbus-RTU Master to 1*port Modbus-RTU Slave Gateway", feature_en: "2*port Modbus-RTU Master to 1*port Modbus-RTU Slave Gateway", serial: "RS-485*3", ethernet: "100Mb" },
            { name: "IoT-Gateway-9101", feature: "Modbus-TCP to 3*port Modbus-RTU Gateway", feature_en: "Modbus-TCP to 3*port Modbus-RTU Gateway", serial: "RS-485*3", ethernet: "100Mb" }
        ],
        features: [
            "1 x 10/100 Mbps Ethernet port",
            "Integrates / transforms all protocols in Industrial automation",
            "Baud rate: supports up to 230.4 Kbps",
            "Built-in 8-kV ESD protection for all serial signals",
            "Supports 32/64-bit Windows 2000/XP/7/8/8.1/10/11, Linux, Mac, Android"
        ],
        features_en: [
            "1 x 10/100 Mbps Ethernet port",
            "Integrates / transforms all protocols in Industrial automation",
            "Baud rate: supports up to 230.4 Kbps",
            "Built-in 8-kV ESD protection for all serial signals",
            "Supports 32/64-bit Windows 2000/XP/7/8/8.1/10/11, Linux, Mac, Android"
        ],
        applications: [],
        documents: [
            { name: "IoT-Gateway-9101 產品規格書 (Specifications)", name_en: "IoT-Gateway-9101 Specifications", icon: "📄", link: "https://drive.google.com/file/d/1ZeRhIvYn2MfwDT3jk5WbKqIAD6NtJu2z/view?usp=drive_link" },
            { name: "IoT-Gateway-9101 產品規格書 (簡體中文)", name_en: "IoT-Gateway-9101 Specifications (Simplified Chinese)", icon: "📄", link: "https://drive.google.com/file/d/1_6c64SzMFj2DLY8QA-78NW_7mnyG3JC5/view?usp=drive_link" },
            { name: "IoT-Gateway-9103 產品規格書 (Specifications)", name_en: "IoT-Gateway-9103 Specifications", icon: "📄", link: "https://drive.google.com/file/d/1TOUXO9OldHchBMOXJUQ1nWTs6pn_kw1f/view?usp=drive_link" },
            { name: "IoT-Gateway-9103 產品規格書 (簡體中文)", name_en: "IoT-Gateway-9103 Specifications (Simplified Chinese)", icon: "📄", link: "https://drive.google.com/file/d/1APe8x9of3xNlb0inTBZC1CrXoqd5KHOV/view?usp=drive_link" },
            { name: "IoT-Gateway-91xx 相關檔案下載 (Google Drive 資料夾)", name_en: "IoT-Gateway-91xx Downloads (Google Drive folder)", icon: "📁", link: "https://drive.google.com/drive/folders/11D_VVzxjPMYgLpWD_O0pdJvO03cDcejN?usp=drive_link" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-91xx 系列規格</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">點擊圖片可放大檢視。</p>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/iiot/91xx_features.jpg" alt="IoT-Gateway-91xx Features" class="scada-spec-img">
                        <img src="Html_Data/assets/iiot/91xx_spec.png" alt="IoT-Gateway-91xx Specifications" class="scada-spec-img">
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-91xx Specifications</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">Click an image to enlarge.</p>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/iiot/91xx_features.jpg" alt="IoT-Gateway-91xx Features" class="scada-spec-img">
                        <img src="Html_Data/assets/iiot/91xx_spec.png" alt="IoT-Gateway-91xx Specifications" class="scada-spec-img">
                    </div>
                `
            },
            {
                id: "tab-dim",
                title: "尺寸圖",
                title_en: "Dimensions",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">尺寸圖 (Dimensions, 單位 mm)</h3>
                    <div class="scada-spec-sheet" style="max-width: 560px;">
                        <img src="Html_Data/assets/iiot/91xx_dimensions.png" alt="IoT-Gateway-91xx Dimensions" class="scada-spec-img">
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">Dimensions (unit: mm)</h3>
                    <div class="scada-spec-sheet" style="max-width: 560px;">
                        <img src="Html_Data/assets/iiot/91xx_dimensions.png" alt="IoT-Gateway-91xx Dimensions" class="scada-spec-img">
                    </div>
                `
            },
            {
                id: "tab-models",
                title: "型號一覽",
                title_en: "Models",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-91xx 型號一覽</h3>
                    <div class="gw-models" data-models="1"></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-91xx Models</h3>
                    <div class="gw-models" data-models="1"></div>
                `
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3>
                    <div class="scada-btn-group">
                        <div class="scada-btn-col">
                            <strong>IOT-Gateway-9101</strong>
                            <div class="scada-btn-row">
                                <a href="https://drive.google.com/file/d/1ZeRhIvYn2MfwDT3jk5WbKqIAD6NtJu2z/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                                <a href="https://drive.google.com/file/d/1_6c64SzMFj2DLY8QA-78NW_7mnyG3JC5/view?usp=drive_link" target="_blank" class="scada-img-btn" title="簡體中文"><img src="Html_Data/assets/scada/btn_simplified.png" alt="簡體中文"></a>
                            </div>
                        </div>
                        <div class="scada-btn-col">
                            <strong>IOT-Gateway-9103</strong>
                            <div class="scada-btn-row">
                                <a href="https://drive.google.com/file/d/1TOUXO9OldHchBMOXJUQ1nWTs6pn_kw1f/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                                <a href="https://drive.google.com/file/d/1APe8x9of3xNlb0inTBZC1CrXoqd5KHOV/view?usp=drive_link" target="_blank" class="scada-img-btn" title="簡體中文"><img src="Html_Data/assets/scada/btn_simplified.png" alt="簡體中文"></a>
                            </div>
                        </div>
                        <div class="scada-btn-col">
                            <strong>IOT-Gateway-91xx</strong>
                            <div class="scada-btn-row">
                                <a href="https://drive.google.com/drive/folders/11D_VVzxjPMYgLpWD_O0pdJvO03cDcejN?usp=drive_link" target="_blank" class="scada-img-btn" title="DOWNLOAD"><img src="Html_Data/assets/scada/btn_download.png" alt="DOWNLOAD"></a>
                            </div>
                        </div>
                    </div>
                    <p style="color: var(--text-light); margin: 20px 0 10px;">或點擊下方清單項目：</p>
                    <div id="dynamicDocsContainer"></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3>
                    <div class="scada-btn-group">
                        <div class="scada-btn-col">
                            <strong>IOT-Gateway-9101</strong>
                            <div class="scada-btn-row">
                                <a href="https://drive.google.com/file/d/1ZeRhIvYn2MfwDT3jk5WbKqIAD6NtJu2z/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                                <a href="https://drive.google.com/file/d/1_6c64SzMFj2DLY8QA-78NW_7mnyG3JC5/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Simplified Chinese"><img src="Html_Data/assets/scada/btn_simplified.png" alt="Simplified Chinese"></a>
                            </div>
                        </div>
                        <div class="scada-btn-col">
                            <strong>IOT-Gateway-9103</strong>
                            <div class="scada-btn-row">
                                <a href="https://drive.google.com/file/d/1TOUXO9OldHchBMOXJUQ1nWTs6pn_kw1f/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                                <a href="https://drive.google.com/file/d/1APe8x9of3xNlb0inTBZC1CrXoqd5KHOV/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Simplified Chinese"><img src="Html_Data/assets/scada/btn_simplified.png" alt="Simplified Chinese"></a>
                            </div>
                        </div>
                        <div class="scada-btn-col">
                            <strong>IOT-Gateway-91xx</strong>
                            <div class="scada-btn-row">
                                <a href="https://drive.google.com/drive/folders/11D_VVzxjPMYgLpWD_O0pdJvO03cDcejN?usp=drive_link" target="_blank" class="scada-img-btn" title="DOWNLOAD"><img src="Html_Data/assets/scada/btn_download.png" alt="DOWNLOAD"></a>
                            </div>
                        </div>
                    </div>
                    <p style="color: var(--text-light); margin: 20px 0 10px;">Or pick an item from the list:</p>
                    <div id="dynamicDocsContainer"></div>
                `
            }
        ]
    },

	// IoT-Gateway-92xx 系列
	{
	    model: "IOT-Gateway-92xx", series: "IOT-92xx", type: "gateway",
        image: "Html_Data/assets/iiot/IOT-Gateway-92xx.png",
        desc: "IoT-Gateway-92xx 系列為四核心 ARM Cortex-A53 的高效能 Modbus 通訊閘道器，預載 Debian 12 (Xfce) 與遠端桌面，具備 4 個 RS-485 序列埠、1 個 Gigabit 乙太網路埠、2.4G/5G Wi-Fi 與 Single-Pair Ethernet，可在 Modbus RTU 與 Modbus TCP 之間做多埠整合轉換，並提供 HDMI 輸出與 2 個 USB Type-A。",
        desc_en: "The IoT-Gateway-92xx series is a high-performance Modbus gateway built on a quad-core ARM Cortex-A53, preloaded with Debian 12 (Xfce) and remote desktop. It offers four RS-485 serial ports, one Gigabit Ethernet port, 2.4G/5G Wi-Fi and Single-Pair Ethernet for multi-port Modbus RTU / TCP conversion, plus HDMI output and two USB Type-A ports.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "4x RS-485 / GbE / Wi-Fi / SPE",
        specs: [
            { label: "處理器", label_en: "Processor", value: "TI ARM Cortex-A53 Quad Core 1.4GHz", value_en: "TI ARM Cortex-A53 Quad Core 1.4GHz" },
            { label: "記憶體 / 儲存", label_en: "Memory / Storage", value: "LPDDR4 2GB / 32GB eMMC (Onboard)", value_en: "LPDDR4 2GB / 32GB eMMC (Onboard)" },
            { label: "作業系統", label_en: "OS", value: "Debian 12 (Xfce) + Remote Desktop", value_en: "Debian 12 (Xfce) + Remote Desktop" },
            { label: "序列埠", label_en: "Serial Ports", value: "4x RS-485 (2-wire)", value_en: "4x RS-485 (2-wire)" },
            { label: "網路", label_en: "Network", value: "1x GbE RJ45, Wi-Fi (2.4G/5G) + 2x 8dBi 天線, 1x SPE (power-over-data-line)", value_en: "1x GbE RJ45, Wi-Fi (2.4G/5G) + 2x 8dBi antenna, 1x SPE (power-over-data-line)" },
            { label: "顯示 / USB", label_en: "Display / USB", value: "1x HDMI 1920 x 1080 @ 60Hz, 2x USB 2.0 Type A", value_en: "1x HDMI 1920 x 1080 @ 60Hz, 2x USB 2.0 Type A" },
            { label: "電源", label_en: "Power", value: "24 VDC", value_en: "24 VDC" },
            { label: "尺寸 / 安裝", label_en: "Dimensions / Mounting", value: "150 x 120 x 50 mm (L/W/H), DIN-rail / 壁掛, 無風扇", value_en: "150 x 120 x 50 mm (L/W/H), DIN-rail / wall, fanless" },
            { label: "工作溫度", label_en: "Operating Temp.", value: "-10 ~ 55 °C", value_en: "-10 ~ 55 °C" }
        ],
        models: [
            { name: "IoT-Gateway-9203", feature: "4*port Modbus-RTU To 2*port Modbus-TCP Gateway", feature_en: "4*port Modbus-RTU To 2*port Modbus-TCP Gateway", serial: "RS-485*4", ethernet: "1Gb*1 / WIFI (2.4G+5G)", isNew: true },
            { name: "IoT-Gateway-9202", feature: "2*port Modbus-RTU Master to 2*port Modbus-RTU Slave Gateway", feature_en: "2*port Modbus-RTU Master to 2*port Modbus-RTU Slave Gateway", serial: "RS-485*4", ethernet: "1Gb*1 / WIFI (2.4G+5G)" },
            { name: "IoT-Gateway-9201", feature: "2*port Modbus-TCP to 4*port Modbus-RTU Gateway", feature_en: "2*port Modbus-TCP to 4*port Modbus-RTU Gateway", serial: "RS-485*4", ethernet: "1Gb*1 / WIFI (2.4G+5G)" }
        ],
        features: [
            "Quad 64-bit Arm Cortex-A53 processor up to 1.4 GHz",
            "Debian 12 (Xfce) + Remote Desktop (Teamviewer...)",
            "2GB DDR4, 32GB eMMC flash, PowerVR Rogue AXE-1-16M GPU",
            "4 x RS-485, Gigabit Ethernet (RJ45), 2.4/5GHz Wi-Fi, Single-Pair Ethernet with power-over-data-line",
            "Type-A HDMI (1080P), 2 x USB Type-A, RTC (Battery CR1220)"
        ],
        features_en: [
            "Quad 64-bit Arm Cortex-A53 processor up to 1.4 GHz",
            "Debian 12 (Xfce) + Remote Desktop (Teamviewer...)",
            "2GB DDR4, 32GB eMMC flash, PowerVR Rogue AXE-1-16M GPU",
            "4 x RS-485, Gigabit Ethernet (RJ45), 2.4/5GHz Wi-Fi, Single-Pair Ethernet with power-over-data-line",
            "Type-A HDMI (1080P), 2 x USB Type-A, RTC (Battery CR1220)"
        ],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-92xx 系列規格</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">點擊圖片可放大檢視。</p>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/iiot/92xx_features.jpg" alt="IoT-Gateway-92xx Features" class="scada-spec-img">
                        <img src="Html_Data/assets/iiot/92xx_spec.png" alt="IoT-Gateway-92xx Specifications" class="scada-spec-img">
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-92xx Specifications</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">Click an image to enlarge.</p>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/iiot/92xx_features.jpg" alt="IoT-Gateway-92xx Features" class="scada-spec-img">
                        <img src="Html_Data/assets/iiot/92xx_spec.png" alt="IoT-Gateway-92xx Specifications" class="scada-spec-img">
                    </div>
                `
            },
            {
                id: "tab-dim",
                title: "尺寸圖",
                title_en: "Dimensions",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">尺寸圖 (Dimensions, 單位 mm)</h3>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/iiot/92xx_dimensions.png" alt="IoT-Gateway-92xx Dimensions" class="scada-spec-img">
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">Dimensions (unit: mm)</h3>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/iiot/92xx_dimensions.png" alt="IoT-Gateway-92xx Dimensions" class="scada-spec-img">
                    </div>
                `
            },
            {
                id: "tab-models",
                title: "型號一覽",
                title_en: "Models",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-92xx 型號一覽</h3>
                    <div class="gw-models" data-models="1"></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">IoT-Gateway-92xx Models</h3>
                    <div class="gw-models" data-models="1"></div>
                `
            }
        ]
    },

	// ===================== SCADA-IPC 系列 =====================
	// 圖片與規格圖均放在 Html_Data/assets/scada/，設計示範圖庫在 Html_Data/assets/scada/hipc_gallery/
	// SCADA-HIPC (Home Assistant)
	{
	    model: "SCADA-HIPC", series: "SCADA-HIPC", type: "ipc",
        image: "Html_Data/assets/scada/HIPC.png",
        desc: "HIPC 是一款基於 ARM 的高效能 IoT Box PC，四核心處理器開放平台設計，4 個 RS-485 串列埠、1 個 10/100/1000 乙太網路埠、2 個 USB 2.0，工作溫度 -10~+55°C，內建 Wi-Fi (2.4G+5G)。預載 Debian + Home Assistant + Node-RED，可與上千種裝置和服務整合，透過手機或電腦即可管理您的智慧家庭與現場設備。",
        desc_en: "HIPC is an ARM-based high-performance IoT Box PC with a quad-core open platform, 4x RS-485, 1x GbE, 2x USB 2.0, -10~+55°C operating range and built-in Wi-Fi (2.4G+5G). It ships with Debian + Home Assistant + Node-RED, integrating thousands of devices and services so you can manage your site from a phone or PC.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "4x RS-485 / GbE / Wi-Fi",
        ipcSpecs: {
            cpu: "TI ARM Cortex-A53 Quad Core 1.4GHz",
            ram: "LPDDR4 2GB",
            storage: "32GB eMMC (Onboard)",
            display: "1x HDMI up to 1920 x 1080 at 60Hz",
            os: "Debian + Home Assistant + Node-RED",
            ports: "4x RS-485, 2x USB 2.0, 1x GbE, 1x SPE, Wi-Fi (2.4G/5G)"
        },
        ipcSpecs_en: {
            cpu: "TI ARM Cortex-A53 Quad Core 1.4GHz",
            ram: "LPDDR4 2GB",
            storage: "32GB eMMC (Onboard)",
            display: "1x HDMI up to 1920 x 1080 at 60Hz",
            os: "Debian + Home Assistant + Node-RED",
            ports: "4x RS-485, 2x USB 2.0, 1x GbE, 1x SPE, Wi-Fi (2.4G/5G)"
        },
        features: [
            "TI ARM Cortex-A53 Quad Core",
            "Onboard RAM LPDDR4 2 GB, 32GB eMMC",
            "4*RS-485, 2*USB 2.0, 1*GbE, 1*SPE, 1*WIFI(2.4G+5G), 1*HDMI(Type-A)",
            "Built-in Home-Assistant + Node-Red",
            "Operation Temperature -10°C to 55°C"
        ],
        features_en: [
            "TI ARM Cortex-A53 Quad Core",
            "Onboard RAM LPDDR4 2 GB, 32GB eMMC",
            "4*RS-485, 2*USB 2.0, 1*GbE, 1*SPE, 1*WIFI(2.4G+5G), 1*HDMI(Type-A)",
            "Built-in Home-Assistant + Node-Red",
            "Operation Temperature -10°C to 55°C"
        ],
        applications: [],
        documents: [
            { name: "HIPC 產品規格書 (Specifications)", name_en: "HIPC Specifications", icon: "📄", link: "https://drive.google.com/file/d/1vzP7BGzyCNQuiOXH0mY7SLg8tn9fuIa_/view?usp=drive_link" },
            { name: "HIPC 使用指南 (User Guide)", name_en: "HIPC User Guide", icon: "📘", link: "https://drive.google.com/file/d/1S-3AiIl428QYpZYSSyvzc-FzTXFXOUE6/view?usp=drive_link" },
            { name: "HIPC 使用手冊 (User Manual)", name_en: "HIPC User Manual", icon: "📗", link: "https://drive.google.com/file/d/1T-lHBcddufJ0OlyDEyQor9kxAYmPakO7/view?usp=drive_link" }
        ],
        wiringImage: "",
        manualLink: "#",
        // SCADA-HIPC 右側側邊 Tab
        tabs: [
            {
                id: "tab-spec",
                title: "HIPC 規格",
                title_en: "HIPC Spec",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">HIPC 規格</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">ARM Cortex-A53 Quad Core ｜ Debian + Home-Assistant + Node-Red。點擊圖片可放大檢視。</p>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/scada/HIPC_spec_1.jpg" alt="HIPC 規格 1" class="scada-spec-img">
                        <img src="Html_Data/assets/scada/HIPC_spec_2.jpg" alt="HIPC 規格 2" class="scada-spec-img">
                    </div>
                    <div class="scada-btn-row">
                        <a href="https://drive.google.com/file/d/1vzP7BGzyCNQuiOXH0mY7SLg8tn9fuIa_/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                        <a href="https://drive.google.com/file/d/1S-3AiIl428QYpZYSSyvzc-FzTXFXOUE6/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Guide Download"><img src="Html_Data/assets/scada/btn_userguide.png" alt="User Guide Download"></a>
                        <a href="https://drive.google.com/file/d/1T-lHBcddufJ0OlyDEyQor9kxAYmPakO7/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Manual Download"><img src="Html_Data/assets/scada/btn_manual.png" alt="User Manual Download"></a>
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">HIPC Specifications</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">ARM Cortex-A53 Quad Core | Debian + Home-Assistant + Node-Red. Click an image to enlarge.</p>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/scada/HIPC_spec_1.jpg" alt="HIPC Spec 1" class="scada-spec-img">
                        <img src="Html_Data/assets/scada/HIPC_spec_2.jpg" alt="HIPC Spec 2" class="scada-spec-img">
                    </div>
                    <div class="scada-btn-row">
                        <a href="https://drive.google.com/file/d/1vzP7BGzyCNQuiOXH0mY7SLg8tn9fuIa_/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                        <a href="https://drive.google.com/file/d/1S-3AiIl428QYpZYSSyvzc-FzTXFXOUE6/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Guide Download"><img src="Html_Data/assets/scada/btn_userguide.png" alt="User Guide Download"></a>
                        <a href="https://drive.google.com/file/d/1T-lHBcddufJ0OlyDEyQor9kxAYmPakO7/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Manual Download"><img src="Html_Data/assets/scada/btn_manual.png" alt="User Manual Download"></a>
                    </div>
                `
            },
            {
                id: "tab-example",
                title: "實例參考",
                title_en: "Live Demo",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">HIPC 實例參考</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">點擊下方圖片或按鈕，即可開啟 HIPC Home Assistant 線上示範系統（另開新視窗）。</p>
                    <a href="http://www.yottacontrol.com/HAT/index.html" target="_blank" class="scada-demo-link">
                        <img src="Html_Data/assets/scada/HIPC_example.jpg" alt="HIPC 實例參考" class="scada-spec-img" data-no-lightbox="1">
                    </a>
                    <div class="scada-btn-row">
                        <a href="http://www.yottacontrol.com/HAT/index.html" target="_blank" class="btn btn-primary">開啟 HIPC 線上示範 <span class="material-symbols-outlined" style="font-size:18px; vertical-align:middle;">open_in_new</span></a>
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">HIPC Live Demo</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">Click the image or button to open the HIPC Home Assistant online demo (new window).</p>
                    <a href="http://www.yottacontrol.com/HAT/index.html" target="_blank" class="scada-demo-link">
                        <img src="Html_Data/assets/scada/HIPC_example.jpg" alt="HIPC Live Demo" class="scada-spec-img" data-no-lightbox="1">
                    </a>
                    <div class="scada-btn-row">
                        <a href="http://www.yottacontrol.com/HAT/index.html" target="_blank" class="btn btn-primary">Open HIPC Demo <span class="material-symbols-outlined" style="font-size:18px; vertical-align:middle;">open_in_new</span></a>
                    </div>
                `
            },
            {
                id: "tab-gallery",
                title: "設計示範",
                title_en: "Dashboards",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">SCADA-HIPC 儀表設計參考畫面</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">Home Assistant 儀表板設計參考，共 91 張。點擊縮圖可放大檢視。</p>
                    <div class="scada-gallery" data-gallery="Html_Data/assets/scada/hipc_gallery" data-count="91"></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">SCADA-HIPC Dashboard Design Gallery</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">91 Home Assistant dashboard design references. Click a thumbnail to enlarge.</p>
                    <div class="scada-gallery" data-gallery="Html_Data/assets/scada/hipc_gallery" data-count="91"></div>
                `
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">點擊下方項目即可檢視或下載 HIPC 相關手冊與檔案。</p>
                    <div id="dynamicDocsContainer"></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">Click an item to view or download HIPC manuals and files.</p>
                    <div id="dynamicDocsContainer"></div>
                `
            }
        ]
    },

	// SCADA-FIPC (FUXA)
	{
	    model: "SCADA-FIPC", series: "SCADA-FIPC", type: "ipc",
        datasheet: "FIPC",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/scada/FIPC.png",
        desc: "FIPC 是一款基於 ARM 的高效能 IoT Box PC，四核心處理器開放平台設計，4 個 RS-485 串列埠、1 個 10/100/1000 乙太網路埠、2 個 USB 2.0，工作溫度 -10~+55°C，內建 Wi-Fi (2.4G+5G)。預載 Debian + FUXA + Node-RED：FUXA 讓您無需任何 Web 程式設計知識即可建立工業 Web HMI、SCADA 與儀表板，支援 OPC UA、Modbus、BACnet、Ethernet/IP、Siemens S7、WebAPI、MQTT 等通訊。",
        desc_en: "FIPC is an ARM-based high-performance IoT Box PC with a quad-core open platform, 4x RS-485, 1x GbE, 2x USB 2.0, -10~+55°C operating range and built-in Wi-Fi (2.4G+5G). It ships with Debian + FUXA + Node-RED: FUXA lets you build industrial Web HMI, SCADA and dashboards without web programming, connecting via OPC UA, Modbus, BACnet, Ethernet/IP, Siemens S7, WebAPI, MQTT and more.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "4x RS-485 / GbE / Wi-Fi",
        ipcSpecs: {
            cpu: "TI ARM Cortex-A53 Quad Core 1.4GHz",
            ram: "LPDDR4 2GB",
            storage: "32GB eMMC (Onboard)",
            display: "1x HDMI up to 1920 x 1080 at 60Hz",
            os: "Debian + FUXA + Node-RED",
            ports: "4x RS-485, 2x USB 2.0, 1x GbE, 1x SPE, Wi-Fi (2.4G/5G)"
        },
        ipcSpecs_en: {
            cpu: "TI ARM Cortex-A53 Quad Core 1.4GHz",
            ram: "LPDDR4 2GB",
            storage: "32GB eMMC (Onboard)",
            display: "1x HDMI up to 1920 x 1080 at 60Hz",
            os: "Debian + FUXA + Node-RED",
            ports: "4x RS-485, 2x USB 2.0, 1x GbE, 1x SPE, Wi-Fi (2.4G/5G)"
        },
        features: [
            "TI ARM Cortex-A53 Quad Core",
            "Onboard RAM LPDDR4 2 GB, 32GB eMMC",
            "4*RS-485, 2*USB 2.0, 1*GbE, 1*SPE, 1*WIFI(2.4G+5G), 1*HDMI(Type-A)",
            "Built-in FUXA + Node-Red",
            "Operation Temperature -10°C to 55°C"
        ],
        features_en: [
            "TI ARM Cortex-A53 Quad Core",
            "Onboard RAM LPDDR4 2 GB, 32GB eMMC",
            "4*RS-485, 2*USB 2.0, 1*GbE, 1*SPE, 1*WIFI(2.4G+5G), 1*HDMI(Type-A)",
            "Built-in FUXA + Node-Red",
            "Operation Temperature -10°C to 55°C"
        ],
        applications: [],
        documents: [
            { name: "FIPC 產品規格書 (Specifications)", name_en: "FIPC Specifications", icon: "📄", link: "https://drive.google.com/file/d/1SlF9VNTrbQD7giXwVG7w48T1KqWRErZ8/view?usp=drive_link" },
            { name: "FIPC 使用指南 (User Guide)", name_en: "FIPC User Guide", icon: "📘", link: "https://drive.google.com/file/d/1ObFoOvDT3Fh3tAFAorVFJzAnQJLZTfhR/view?usp=drive_link" },
            { name: "FIPC 使用手冊 (User Manual)", name_en: "FIPC User Manual", icon: "📗", link: "https://drive.google.com/file/d/1GhZ7Q_RqUfP1rENn1B2nMVxeGIJEojLA/view?usp=drive_link" },
            { name: "FIPC 下載 (DOWNLOAD)", name_en: "FIPC Download", icon: "💾", link: "https://drive.google.com/file/d/1YBJNDdptQrgyZqrV-nz4hkQcvcuW18JV/view?usp=drive_link" },
            { name: "FIPC 簡體中文版下載", name_en: "FIPC Simplified Chinese Download", icon: "💾", link: "https://drive.google.com/file/d/1kljHj8I4ZsLXSpbYmWzNHTbb3N6eg9FC/view?usp=drive_link" }
        ],
        wiringImage: "",
        manualLink: "#",
        // SCADA-FIPC 右側側邊 Tab
        tabs: [
            {
                id: "tab-spec",
                title: "FIPC 規格",
                title_en: "FIPC Spec",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC 規格</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">ARM Cortex-A53 Quad Core ｜ Debian + FUXA + Node-Red。點擊圖片可放大檢視。</p>
                    <div class="scada-btn-row" style="margin-top:0;">
                        <a href="https://drive.google.com/file/d/1YBJNDdptQrgyZqrV-nz4hkQcvcuW18JV/view?usp=drive_link" target="_blank" class="scada-img-btn" title="DOWNLOAD"><img src="Html_Data/assets/scada/btn_download.png" alt="DOWNLOAD"></a>
                        <a href="https://drive.google.com/file/d/1kljHj8I4ZsLXSpbYmWzNHTbb3N6eg9FC/view?usp=drive_link" target="_blank" class="scada-img-btn" title="簡體中文"><img src="Html_Data/assets/scada/btn_simplified.png" alt="簡體中文"></a>
                    </div>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/scada/FIPC_spec_1.jpg" alt="FIPC 規格 1" class="scada-spec-img">
                        <img src="Html_Data/assets/scada/FIPC_spec_2.jpg" alt="FIPC 規格 2" class="scada-spec-img">
                    </div>
                    <div class="scada-btn-row">
                        <a href="https://drive.google.com/file/d/1SlF9VNTrbQD7giXwVG7w48T1KqWRErZ8/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                        <a href="https://drive.google.com/file/d/1ObFoOvDT3Fh3tAFAorVFJzAnQJLZTfhR/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Guide Download"><img src="Html_Data/assets/scada/btn_userguide.png" alt="User Guide Download"></a>
                        <a href="https://drive.google.com/file/d/1GhZ7Q_RqUfP1rENn1B2nMVxeGIJEojLA/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Manual Download"><img src="Html_Data/assets/scada/btn_manual.png" alt="User Manual Download"></a>
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Specifications</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">ARM Cortex-A53 Quad Core | Debian + FUXA + Node-Red. Click an image to enlarge.</p>
                    <div class="scada-btn-row" style="margin-top:0;">
                        <a href="https://drive.google.com/file/d/1YBJNDdptQrgyZqrV-nz4hkQcvcuW18JV/view?usp=drive_link" target="_blank" class="scada-img-btn" title="DOWNLOAD"><img src="Html_Data/assets/scada/btn_download.png" alt="DOWNLOAD"></a>
                        <a href="https://drive.google.com/file/d/1kljHj8I4ZsLXSpbYmWzNHTbb3N6eg9FC/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Simplified Chinese"><img src="Html_Data/assets/scada/btn_simplified.png" alt="Simplified Chinese"></a>
                    </div>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/scada/FIPC_spec_1.jpg" alt="FIPC Spec 1" class="scada-spec-img">
                        <img src="Html_Data/assets/scada/FIPC_spec_2.jpg" alt="FIPC Spec 2" class="scada-spec-img">
                    </div>
                    <div class="scada-btn-row">
                        <a href="https://drive.google.com/file/d/1SlF9VNTrbQD7giXwVG7w48T1KqWRErZ8/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                        <a href="https://drive.google.com/file/d/1ObFoOvDT3Fh3tAFAorVFJzAnQJLZTfhR/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Guide Download"><img src="Html_Data/assets/scada/btn_userguide.png" alt="User Guide Download"></a>
                        <a href="https://drive.google.com/file/d/1GhZ7Q_RqUfP1rENn1B2nMVxeGIJEojLA/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Manual Download"><img src="Html_Data/assets/scada/btn_manual.png" alt="User Manual Download"></a>
                    </div>
                `
            },
            {
                id: "tab-video",
                title: "影片介紹",
                title_en: "Videos",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC 影片介紹</h3>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/JTM4UITo_Tc" title="FIPC 影片 1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/DIEpk0mZPUU" title="FIPC 影片 2" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Videos</h3>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/JTM4UITo_Tc" title="FIPC Video 1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/DIEpk0mZPUU" title="FIPC Video 2" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                `
            },
            {
                id: "tab-manual",
                title: "動態手冊",
                title_en: "Online Manual",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Dynamic Manual (動態手冊)</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">線上互動式手冊，點擊即可於新視窗開啟。</p>
                    <ul class="scada-doc-list">
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_CHT.htm" target="_blank"><span class="doc-name">FIPC 快速入門 (FIPC_QS_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_ENG.htm" target="_blank"><span class="doc-name">FIPC Quick Start (FIPC_QS_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus.htm" target="_blank"><span class="doc-name">Modbus 使用指南 (FIC_UG_Modbus_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus_ENG.htm" target="_blank"><span class="doc-name">Modbus User Guide (FIC_UG_Modbus_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT.htm" target="_blank"><span class="doc-name">MQTT 使用指南 (FIPC_UG_MQTT_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT_ENG.htm" target="_blank"><span class="doc-name">MQTT User Guide (FIPC_UG_MQTT_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA.htm" target="_blank"><span class="doc-name">OPC UA 使用指南 (FIPC_UG_OPCUA_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA_ENG.htm" target="_blank"><span class="doc-name">OPC UA User Guide (FIPC_UG_OPCUA_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI.htm" target="_blank"><span class="doc-name">WebAPI 使用指南 (FIPC_UG_WebAPI_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI_ENG.htm" target="_blank"><span class="doc-name">WebAPI User Guide (FIPC_UG_WebAPI_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                    </ul>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Dynamic Manual</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">Interactive online manuals. Each opens in a new window.</p>
                    <ul class="scada-doc-list">
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_CHT.htm" target="_blank"><span class="doc-name">FIPC_QS_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_ENG.htm" target="_blank"><span class="doc-name">FIPC_QS_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus.htm" target="_blank"><span class="doc-name">FIC_UG_Modbus_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus_ENG.htm" target="_blank"><span class="doc-name">FIC_UG_Modbus_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT.htm" target="_blank"><span class="doc-name">FIPC_UG_MQTT_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT_ENG.htm" target="_blank"><span class="doc-name">FIPC_UG_MQTT_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA.htm" target="_blank"><span class="doc-name">FIPC_UG_OPCUA_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA_ENG.htm" target="_blank"><span class="doc-name">FIPC_UG_OPCUA_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI.htm" target="_blank"><span class="doc-name">FIPC_UG_WebAPI_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI_ENG.htm" target="_blank"><span class="doc-name">FIPC_UG_WebAPI_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                    </ul>
                `
            },
            {
                id: "tab-demo",
                title: "示範入口",
                title_en: "Demo Site",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC 示範網頁入口</h3>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1881/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC_demo.jpg" alt="FIPC 示範網頁" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1881/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC 示範可操作網頁</strong><br>
                                1. 點選左邊圖示（另開新視窗）<br>
                                2. 帳號：guest ／ 密碼：guest
                            </div>
                        </div>
                    </div>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1882/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC-Lite_demo.jpg" alt="FIPC-Lite 示範網頁" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1882/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC-Lite 示範可操作網頁</strong><br>
                                1. 點選左邊圖示（另開新視窗）<br>
                                2. 帳號：guest ／ 密碼：guest
                            </div>
                        </div>
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Demo Site</h3>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1881/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC_demo.jpg" alt="FIPC Demo" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1881/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC interactive demo</strong><br>
                                1. Click the icon on the left (new window)<br>
                                2. Account: guest / Password: guest
                            </div>
                        </div>
                    </div>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1882/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC-Lite_demo.jpg" alt="FIPC-Lite Demo" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1882/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC-Lite interactive demo</strong><br>
                                1. Click the icon on the left (new window)<br>
                                2. Account: guest / Password: guest
                            </div>
                        </div>
                    </div>
                `
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">點擊下方項目即可檢視或下載 FIPC 相關手冊與檔案。</p>
                    <div id="dynamicDocsContainer"></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">Click an item to view or download FIPC manuals and files.</p>
                    <div id="dynamicDocsContainer"></div>
                `
            }
        ]
    },

	// SCADA-FIPC-Lite (FUXA)
	{
	    model: "SCADA-FIPC-Lite", series: "SCADA-FIPC", type: "ipc",
        datasheet: "FIPC-Lite",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/scada/FIPC-Lite.png",
        desc: "FIPC-Lite 是一款基於 Web 的 SCADA（監控與資料擷取）與 HMI 平台，專為工業自動化、監控與 IIoT 應用而設計。使用者可直接透過瀏覽器建立即時儀表板、控制面板、趨勢圖、警報與資料視覺化介面；無需安裝客戶端軟體、跨平台部署、響應式設計。支援 OPC UA / Modbus TCP/RTU / MQTT / 西門子 S7 / BACnet IP / Ethernet-IP / REST API / 歐姆龍 NJ-NX 等工業通訊協定。",
        desc_en: "FIPC-Lite is a web-based SCADA and HMI platform for industrial automation, monitoring and IIoT. Build real-time dashboards, control panels, trends, alarms and data visualisation directly in a browser with no client software, cross-platform deployment and responsive design. Supports OPC UA, Modbus TCP/RTU, MQTT, Siemens S7, BACnet IP, Ethernet/IP, REST API, Omron NJ-NX and more.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "3x RS-485 / 10/100M Ethernet",
        ipcSpecs: {
            cpu: "TI ARM Cortex-A8 up to 1GHz",
            ram: "DDR3 512MB onboard",
            storage: "eMMC 8GB onboard",
            display: "1x Micro HDMI 1920 x 1080 @ 60Hz",
            os: "Linux Debian + FUXA + Node-RED",
            ports: "3x RS-485, 1x RJ-45 10/100M, 1x USB 2.0 Host, DC 24~36V"
        },
        ipcSpecs_en: {
            cpu: "TI ARM Cortex-A8 up to 1GHz",
            ram: "DDR3 512MB onboard",
            storage: "eMMC 8GB onboard",
            display: "1x Micro HDMI 1920 x 1080 @ 60Hz",
            os: "Linux Debian + FUXA + Node-RED",
            ports: "3x RS-485, 1x RJ-45 10/100M, 1x USB 2.0 Host, DC 24~36V"
        },
        features: [
            "Built-in TI ARM Cortex-A8 Processor up to 1GHz",
            "Built-in 512M RAM, 8GB eMMC",
            "1 x RJ-45 10/100M Ethernet, 3 x RS-485, 1 x Micro HDMI, 1 x USB 2.0 Host",
            "Wide range DC input 24V ~ 36V, Max 10W",
            "Wide operating temperature -10°C ~ +55°C, Full graphical interface"
        ],
        features_en: [
            "Built-in TI ARM Cortex-A8 Processor up to 1GHz",
            "Built-in 512M RAM, 8GB eMMC",
            "1 x RJ-45 10/100M Ethernet, 3 x RS-485, 1 x Micro HDMI, 1 x USB 2.0 Host",
            "Wide range DC input 24V ~ 36V, Max 10W",
            "Wide operating temperature -10°C ~ +55°C, Full graphical interface"
        ],
        applications: [],
        documents: [
            { name: "FIPC-Lite 產品規格書 (Specifications)", name_en: "FIPC-Lite Specifications", icon: "📄", link: "https://drive.google.com/file/d/1Y7mfV4xKJ_rmrI7R2fSj-rFk6YlJnWEd/view?usp=drive_link" },
            { name: "FIPC 使用指南 (User Guide)", name_en: "FIPC User Guide", icon: "📘", link: "https://drive.google.com/file/d/1ObFoOvDT3Fh3tAFAorVFJzAnQJLZTfhR/view?usp=drive_link" },
            { name: "FIPC 使用手冊 (User Manual)", name_en: "FIPC User Manual", icon: "📗", link: "https://drive.google.com/file/d/1GhZ7Q_RqUfP1rENn1B2nMVxeGIJEojLA/view?usp=drive_link" },
            { name: "FIPC-Lite 下載 (DOWNLOAD)", name_en: "FIPC-Lite Download", icon: "💾", link: "https://drive.google.com/file/d/1lF3RDq1b1hFh4hyZ9jPT3DcfIR4Ted_T/view?usp=drive_link" },
            { name: "FIPC-Lite 簡體中文版下載", name_en: "FIPC-Lite Simplified Chinese Download", icon: "💾", link: "https://drive.google.com/file/d/1F_iKBg5SDBJbDHe-O1coko9hV98CUrvM/view?usp=drive_link" }
        ],
        wiringImage: "",
        manualLink: "#",
        // SCADA-FIPC-Lite 右側側邊 Tab
        tabs: [
            {
                id: "tab-spec",
                title: "FIPC-Lite 規格",
                title_en: "FIPC-Lite Spec",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC-Lite 規格</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">ARM Base SCADA IPC ｜ Debian + FUXA + Node-Red。點擊圖片可放大檢視。</p>
                    <div class="scada-btn-row" style="margin-top:0;">
                        <a href="https://drive.google.com/file/d/1lF3RDq1b1hFh4hyZ9jPT3DcfIR4Ted_T/view?usp=drive_link" target="_blank" class="scada-img-btn" title="DOWNLOAD"><img src="Html_Data/assets/scada/btn_download.png" alt="DOWNLOAD"></a>
                        <a href="https://drive.google.com/file/d/1F_iKBg5SDBJbDHe-O1coko9hV98CUrvM/view?usp=drive_link" target="_blank" class="scada-img-btn" title="簡體中文"><img src="Html_Data/assets/scada/btn_simplified.png" alt="簡體中文"></a>
                    </div>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/scada/FIPC-Lite_spec_1.jpg" alt="FIPC-Lite 規格 1" class="scada-spec-img">
                        <img src="Html_Data/assets/scada/FIPC-Lite_spec_2.jpg" alt="FIPC-Lite 規格 2" class="scada-spec-img">
                    </div>
                    <div class="scada-btn-row">
                        <a href="https://drive.google.com/file/d/1Y7mfV4xKJ_rmrI7R2fSj-rFk6YlJnWEd/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                        <a href="https://drive.google.com/file/d/1ObFoOvDT3Fh3tAFAorVFJzAnQJLZTfhR/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Guide Download"><img src="Html_Data/assets/scada/btn_userguide.png" alt="User Guide Download"></a>
                        <a href="https://drive.google.com/file/d/1GhZ7Q_RqUfP1rENn1B2nMVxeGIJEojLA/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Manual Download"><img src="Html_Data/assets/scada/btn_manual.png" alt="User Manual Download"></a>
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC-Lite Specifications</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">ARM Base SCADA IPC | Debian + FUXA + Node-Red. Click an image to enlarge.</p>
                    <div class="scada-btn-row" style="margin-top:0;">
                        <a href="https://drive.google.com/file/d/1lF3RDq1b1hFh4hyZ9jPT3DcfIR4Ted_T/view?usp=drive_link" target="_blank" class="scada-img-btn" title="DOWNLOAD"><img src="Html_Data/assets/scada/btn_download.png" alt="DOWNLOAD"></a>
                        <a href="https://drive.google.com/file/d/1F_iKBg5SDBJbDHe-O1coko9hV98CUrvM/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Simplified Chinese"><img src="Html_Data/assets/scada/btn_simplified.png" alt="Simplified Chinese"></a>
                    </div>
                    <div class="scada-spec-sheet">
                        <img src="Html_Data/assets/scada/FIPC-Lite_spec_1.jpg" alt="FIPC-Lite Spec 1" class="scada-spec-img">
                        <img src="Html_Data/assets/scada/FIPC-Lite_spec_2.jpg" alt="FIPC-Lite Spec 2" class="scada-spec-img">
                    </div>
                    <div class="scada-btn-row">
                        <a href="https://drive.google.com/file/d/1Y7mfV4xKJ_rmrI7R2fSj-rFk6YlJnWEd/view?usp=drive_link" target="_blank" class="scada-img-btn" title="Specifications Download"><img src="Html_Data/assets/scada/btn_spec.png" alt="Specifications Download"></a>
                        <a href="https://drive.google.com/file/d/1ObFoOvDT3Fh3tAFAorVFJzAnQJLZTfhR/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Guide Download"><img src="Html_Data/assets/scada/btn_userguide.png" alt="User Guide Download"></a>
                        <a href="https://drive.google.com/file/d/1GhZ7Q_RqUfP1rENn1B2nMVxeGIJEojLA/view?usp=drive_link" target="_blank" class="scada-img-btn" title="User Manual Download"><img src="Html_Data/assets/scada/btn_manual.png" alt="User Manual Download"></a>
                    </div>
                `
            },
            {
                id: "tab-video",
                title: "影片介紹",
                title_en: "Videos",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC 影片介紹</h3>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/JTM4UITo_Tc" title="FIPC 影片 1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/DIEpk0mZPUU" title="FIPC 影片 2" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Videos</h3>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/JTM4UITo_Tc" title="FIPC Video 1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                    <div class="scada-video"><iframe src="https://www.youtube.com/embed/DIEpk0mZPUU" title="FIPC Video 2" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
                `
            },
            {
                id: "tab-manual",
                title: "動態手冊",
                title_en: "Online Manual",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Dynamic Manual (動態手冊)</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">FIPC 與 FIPC-Lite 共用的線上互動式手冊，點擊即可於新視窗開啟。</p>
                    <ul class="scada-doc-list">
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_CHT.htm" target="_blank"><span class="doc-name">FIPC 快速入門 (FIPC_QS_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_ENG.htm" target="_blank"><span class="doc-name">FIPC Quick Start (FIPC_QS_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus.htm" target="_blank"><span class="doc-name">Modbus 使用指南 (FIC_UG_Modbus_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus_ENG.htm" target="_blank"><span class="doc-name">Modbus User Guide (FIC_UG_Modbus_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT.htm" target="_blank"><span class="doc-name">MQTT 使用指南 (FIPC_UG_MQTT_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT_ENG.htm" target="_blank"><span class="doc-name">MQTT User Guide (FIPC_UG_MQTT_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA.htm" target="_blank"><span class="doc-name">OPC UA 使用指南 (FIPC_UG_OPCUA_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA_ENG.htm" target="_blank"><span class="doc-name">OPC UA User Guide (FIPC_UG_OPCUA_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI.htm" target="_blank"><span class="doc-name">WebAPI 使用指南 (FIPC_UG_WebAPI_CHT)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI_ENG.htm" target="_blank"><span class="doc-name">WebAPI User Guide (FIPC_UG_WebAPI_ENG)</span><span class="doc-dl">DOWNLOAD</span></a></li>
                    </ul>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC Dynamic Manual</h3>
                    <p style="color: var(--text-light); margin-bottom: 15px;">Interactive online manuals shared by FIPC and FIPC-Lite. Each opens in a new window.</p>
                    <ul class="scada-doc-list">
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_CHT.htm" target="_blank"><span class="doc-name">FIPC_QS_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_QS_ENG.htm" target="_blank"><span class="doc-name">FIPC_QS_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus.htm" target="_blank"><span class="doc-name">FIC_UG_Modbus_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIC_UG_Modbus_ENG.htm" target="_blank"><span class="doc-name">FIC_UG_Modbus_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT.htm" target="_blank"><span class="doc-name">FIPC_UG_MQTT_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_MQTT_ENG.htm" target="_blank"><span class="doc-name">FIPC_UG_MQTT_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA.htm" target="_blank"><span class="doc-name">FIPC_UG_OPCUA_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_OPCUA_ENG.htm" target="_blank"><span class="doc-name">FIPC_UG_OPCUA_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI.htm" target="_blank"><span class="doc-name">FIPC_UG_WebAPI_CHT</span><span class="doc-dl">DOWNLOAD</span></a></li>
                        <li><a href="http://www.yottacontrol.com/FIPC/FIPC_UG_WebAPI_ENG.htm" target="_blank"><span class="doc-name">FIPC_UG_WebAPI_ENG</span><span class="doc-dl">DOWNLOAD</span></a></li>
                    </ul>
                `
            },
            {
                id: "tab-demo",
                title: "示範入口",
                title_en: "Demo Site",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC-Lite 示範網頁入口</h3>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1882/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC-Lite_demo.jpg" alt="FIPC-Lite 示範網頁" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1882/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC-Lite 示範可操作網頁</strong><br>
                                1. 點選左邊圖示（另開新視窗）<br>
                                2. 帳號：guest ／ 密碼：guest
                            </div>
                        </div>
                    </div>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1881/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC_demo.jpg" alt="FIPC 示範網頁" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1881/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC 示範可操作網頁</strong><br>
                                1. 點選左邊圖示（另開新視窗）<br>
                                2. 帳號：guest ／ 密碼：guest
                            </div>
                        </div>
                    </div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">FIPC-Lite Demo Site</h3>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1882/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC-Lite_demo.jpg" alt="FIPC-Lite Demo" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1882/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC-Lite interactive demo</strong><br>
                                1. Click the icon on the left (new window)<br>
                                2. Account: guest / Password: guest
                            </div>
                        </div>
                    </div>
                    <div class="scada-demo-block">
                        <a href="http://122.117.137.102:1881/" target="_blank" class="scada-demo-link"><img src="Html_Data/assets/scada/FIPC_demo.jpg" alt="FIPC Demo" class="scada-spec-img" data-no-lightbox="1"></a>
                        <div class="scada-demo-info">
                            <a href="http://122.117.137.102:1881/" target="_blank" class="scada-img-btn" title="Demo Page guest/guest"><img src="Html_Data/assets/scada/btn_demo.png" alt="Demo Page guest/guest"></a>
                            <div>
                                <strong>FIPC interactive demo</strong><br>
                                1. Click the icon on the left (new window)<br>
                                2. Account: guest / Password: guest
                            </div>
                        </div>
                    </div>
                `
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">點擊下方項目即可檢視或下載 FIPC-Lite 相關手冊與檔案。</p>
                    <div id="dynamicDocsContainer"></div>
                `,
                content_en: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">Click an item to view or download FIPC-Lite manuals and files.</p>
                    <div id="dynamicDocsContainer"></div>
                `
            }
        ]
    },

	// A-9N GUI
	{
	    model: "A-9N GUI", series: "A-9N", type: "ipc",
        datasheet: "A-9N(GUI)",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-9N(GUI).png", 
        desc: "A-9N(GUI)邊緣運算器，專為資料採集與視覺化而設計。",
        desc_en: "A-9N(GUI) Edge Controller, designed for data acquisition and visualization.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "Ethernet / Wi-Fi / RS-485",
        ipcSpecs: {
            cpu: "Quad-Core ARM Cortex-A53",
            ram: "2GB DDR4",
            storage: "16GB eMMC",
            display: "HDMI 輸出 (最高支援 1080p)",
            os: "Linux (Debian / Yocto)",
            ports: "2x RJ45 (LAN), 2x USB 2.0, 1x RS485"
        },
        ipcSpecs_en: {
            cpu: "Quad-Core ARM Cortex-A53",
            ram: "2GB DDR4",
            storage: "16GB eMMC",
            display: "HDMI Output (Up to 1080p)",
            os: "Linux (Debian / Yocto)",
            ports: "2x RJ45 (LAN), 2x USB 2.0, 1x RS485"
        },
        features: ["內建看門狗計時器 (Watchdog Timer)", "支援標準 Modbus TCP/RTU", "寬電壓輸入範圍 10~30VDC", "雙重隔離保護設計", "DIN Rail 導軌安裝"],
        features_en: ["Built-in Watchdog Timer", "Supports standard Modbus TCP/RTU", "Wide voltage input 10~30VDC", "Dual isolation protection", "DIN Rail mounting"],
        applications: [
        ],
        documents: [
            { name: "A-9N GUI 型錄", name_en: "A-9N GUI Catalog", icon: "menu_book", link: "https://drive.google.com/file/d/1rlMkm_9tSAGq-q6bDzf3QS_jLd3q91yz/view?usp=drive_link" },
            { name: "A-9N GUI 說明書", name_en: "A-9N GUI Manual", icon: "book", link: "https://drive.google.com/file/d/16StGJNDjK63S_0CRgXa5I6ecmwMw95zV/view?usp=drive_link" }
        ],
        wiringImage: "",
        manualLink: "#",
		// A-9N GUI 右側 Tab區
        tabs: [
            {
                id: "tab-overview",
                title: "產品總覽",
                title_en: "Overview",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">A-9N GUI 邊緣運算器</h3>
                    <img src="https://m1.hocom.tw/Uploads/userfiles/images/1000163_eh202vzdkb1w7ad.png" style="width:100%; margin-bottom: 20px; border-radius: 8px;">
                    <img src="https://m1.hocom.tw/Uploads/userfiles/images/1000163_dy3axpbt9x7katq.png" style="width:100%; margin-bottom: 20px; border-radius: 8px;">
                    <img src="https://m1.hocom.tw/Uploads/userfiles/images/1000163_pu58d7fgss4m04k.png" style="width:100%; margin-bottom: 20px; border-radius: 8px;">
                `
            },
            {
                id: "tab-manual",
                title: "手冊下載",
                title_en: "Manual Download",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">手冊下載 (Manual Download)</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">點擊下方項目即可檢視或下載相關手冊與檔案。</p>
                    <div id="dynamicDocsContainer"></div>
                `
            }
        ]
    },
    // A-9H HMI
    {
        model: "A-9H(HMI人機)", series: "A-9H", type: "ipc",
        datasheet: "A-9H",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-9H.png", 
        desc: "A-9H 是一款基於 ARM 的高效能 IoT Box PC，擁有四核心處理器的開放平台設計，4個 RS-485 串列埠，1個 10/100/1000 乙太網路埠、兩個 USB 2.0 連接埠和工作溫度範圍 -10~+55°C。內建 Wi-Fi (2.4G+5G) 模組。",
        desc_en: "A-9H is an ARM based high-performance IoT Box PC, which has an open platform design with Quad Core processor, Four RS-485 serial ports, one 10/100/1000 Ethernet ports, two USB 2.0 port and operating temperature range of -10~+55°C. Built-in Wi-Fi(2.4G+5G) modules.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        ipcSpecs: {
            cpu: "TI ARM Cortex-A53 Quad Core 1.4GHz",
            ram: "LPDDR4 2GB",
            storage: "32GB eMMC (Onboard)",
            display: "1x HDMI up to 1920 x 1080 at 60Hz",
            os: "Debian 12 + Node-Red",
            ports: "4x RS-485, 2x USB 2.0, 1x GbE, 1x SPE, Wi-Fi(2.4G/5G)"
        },
        ipcSpecs_en: {
            cpu: "TI ARM Cortex-A53 Quad Core 1.4GHz",
            ram: "LPDDR4 2GB",
            storage: "32GB eMMC (Onboard)",
            display: "1x HDMI up to 1920 x 1080 at 60Hz",
            os: "Debian 12 + Node-Red",
            ports: "4x RS-485, 2x USB 2.0, 1x GbE, 1x SPE, Wi-Fi(2.4G/5G)"
        },
        features: [
            "TI ARM Cortex-A53 Quad Core",
            "Onboard RAM LPDDR4 2 GB, 32GB eMMC",
            "4*RS-485, 2*USB 2.0, 1*GbE, 1*SPE, 1*WIFI(2.4G+5G), 1*HDMI(Type-A)",
            "Built-in Node-Red",
            "Operation Temperature -10°C to 55°C"
        ],
        features_en: [
            "TI ARM Cortex-A53 Quad Core",
            "Onboard RAM LPDDR4 2 GB, 32GB eMMC",
            "4*RS-485, 2*USB 2.0, 1*GbE, 1*SPE, 1*WIFI(2.4G+5G), 1*HDMI(Type-A)",
            "Built-in Node-Red",
            "Operation Temperature -10°C to 55°C"
        ],
        applications: [],
        documents: [
            { name: "A-9H 產品規格書 (CHT)", name_en: "A-9H Spec (CHT)", icon: "picture_as_pdf", link: "https://drive.google.com/drive/folders/1OYban5am-cALA_yuYE9z4nGHePNAbPBI" },
            { name: "A-9H 產品規格書 (ENG)", name_en: "A-9H Spec (ENG)", icon: "picture_as_pdf", link: "https://drive.google.com/drive/folders/1OYban5am-cALA_yuYE9z4nGHePNAbPBI" },
            { name: "A-9H 使用手冊 (CHT)", name_en: "A-9H User Manual (CHT)", icon: "menu_book", link: "https://drive.google.com/drive/folders/1OYban5am-cALA_yuYE9z4nGHePNAbPBI" },
            { name: "A-9H 使用手冊 (ENG)", name_en: "A-9H User Manual (ENG)", icon: "menu_book", link: "https://drive.google.com/drive/folders/1OYban5am-cALA_yuYE9z4nGHePNAbPBI" },
            { name: "A9H.zip", name_en: "A9H.zip", icon: "download", link: "https://drive.google.com/drive/folders/1OYban5am-cALA_yuYE9z4nGHePNAbPBI" },
            { name: "還原檔下載", name_en: "Recovery File", icon: "download", link: "https://drive.google.com/drive/folders/1OYban5am-cALA_yuYE9z4nGHePNAbPBI" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-overview",
                title: "產品總覽",
                title_en: "Overview",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">A-9H(HMI人機)</h3>
                    <img src="https://m1.hocom.tw/Uploads/userfiles/images/1000095_vs0d8ws3frbxq2a.jpg" style="width:100%; margin-bottom: 20px; border-radius: 8px;">
                    <img src="https://m1.hocom.tw/Uploads/userfiles/images/1000095_ic6tes5efjwm4gs.jpg" style="width:100%; margin-bottom: 20px; border-radius: 8px;">
                    <img src="https://m1.hocom.tw/Uploads/userfiles/images/1000095_8ch1rfz1jswm3cj.jpg" style="width:100%; margin-bottom: 20px; border-radius: 8px;">
                `
            },
            {
                id: "tab-manual",
                title: "手冊下載",
                title_en: "Manual Download",
                content: `
                    <h3 style="margin-bottom: 15px; color: var(--primary-color);">手冊下載 (Manual Download)</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">點擊下方項目即可檢視或下載相關手冊與檔案。</p>
                    <div id="dynamicDocsContainer"></div>
                `
            }
        ]
    },
	// ===================== A-80x 系列補齊 =====================
    {
        model: "A-8010", series: "A-80x",
        datasheet: "A-8010",
        image: "Html_Data/assets/A-8010.png",
        desc: "智慧型 RS-485 類比數位遠程模組（8AI / 2AO / 4DO）。整體功能相容於 A-1010、新介面可編程之監控軟體【Smart Utility】、編程輸入和輸出型態（含數位和類比）。",
        desc_en: "Smart RS-485 Analog & Digital Remote I/O Module (8AI / 2AO / 4DO). Fully compatible with A-1010, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital and analog).",
        di: "-", do: "4 ch (Sink Transistor)", ai: "8 ch (10-bit)", ao: "2 ch (10-bit)", comm: "RS-485",
        features: ["整體功能相容於 A-1010", "新介面可編程之監控軟體【Smart Utility】", "編程輸入和輸出型態（含數位和類比）", "編程計時器和計數器功能（各 16 組）", "編程數位邏輯閘判斷功能（最多 128 組邏輯閘）", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1010", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital and analog)", "Programmable timer and counter functions (16 sets each)", "Programmable digital logic gate functions (up to 128 logic gates)", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    { 
        model: "A-8012", series: "A-80x", 
        datasheet: "A-8012",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8012.png", 
        desc: "智慧型 RS-485 類比數位遠程模組（2DI / 4AI / 2AO / 2DO）。整體功能相容於 A-1012、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位和類比）。",
        desc_en: "Smart RS-485 Analog & Digital Remote I/O Module (2DI / 4AI / 2AO / 2DO). Fully compatible with A-1012, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital and analog).",
        di: "2 ch", do: "2 ch (Source Transistor)", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "RS-485",
        features: ["整體功能相容於 A-1012", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位和類比）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1012", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital and analog)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8012 應用範例-1", name_en: "A-8012 Application Example 1", link: "Html_Data/solutions/A-8012/Application_Example_1.html" },
            { name: "A-8012 應用範例-2", name_en: "A-8012 Application Example 2", link: "Html_Data/solutions/A-8012/Application_Example_2.html" },
            { name: "A-8012 應用範例-3", name_en: "A-8012 Application Example 3", link: "Html_Data/solutions/A-8012/Application_Example_3.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/_old_label_images/A-8012.png",
        manualLink: "#",
    },
	{
	    model: "A-8019", series: "A-80x", 
        datasheet: "A-8019",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8019.png", 
        desc: "智慧型 RS-485 類比數位遠程模組（4DI / 8AI）。整體功能相容於 A-1019、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位和類比）。",
        desc_en: "Smart RS-485 Analog & Digital Remote I/O Module (4DI / 8AI). Fully compatible with A-1019, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital and analog).",
        di: "4 ch", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1019", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位和類比）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1019", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital and analog)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8019 應用範例-1", name_en: "A-8019 Application Example 1", link: "Html_Data/solutions/A-8019/Application_Example_1.html" },
            { name: "A-8019 應用範例-2", name_en: "A-8019 Application Example 2", link: "Html_Data/solutions/A-8019/Application_Example_2.html" },
            { name: "A-8019 應用範例-3", name_en: "A-8019 Application Example 3", link: "Html_Data/solutions/A-8019/Application_Example_3.html" },
            { name: "A-8019 應用範例-4", name_en: "A-8019 Application Example 4", link: "Html_Data/solutions/A-8012/Application_Example_2.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/_old_label_images/A-8012.png",
        manualLink: "#",
    },

	// A-8051
	{
	    model: "A-8051", series: "A-80x", 
        datasheet: "A-8051",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8051.png", 
        desc: "智慧型 RS-485 數位輸入遠程模組（16DI）。整體功能相容於 A-1051、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital Input Remote I/O Module (16DI). Fully compatible with A-1051, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "16 ch", do: "-", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1051", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1051", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8051 應用範例-1", name_en: "A-8051 Application Example 1", link: "Html_Data/solutions/A-8051/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8051.png",
        manualLink: "#",
    },
		
	// A-8051+
	{
	    model: "A-8051+", series: "A-80x", 
        image: "Html_Data/assets/A-8051.png", 
        desc: "高可靠度的工業控制 I/O 解決方案，適用於多種自動化場景。",
        desc_en: "High-reliability industrial control I/O solution, suitable for various automation scenarios.",
        di: "16 ch", do: "-", ai: "-", ao: "-", comm: "RS-485<br>(isolated)",
        features: ["內建看門狗計時器 (Watchdog Timer)", "支援標準 Modbus RTU 協定", "寬電壓輸入範圍 10~30VDC", "雙重隔離保護設計", "DIN Rail 導軌安裝"],
        features_en: ["Built-in Watchdog Timer", "Supports standard Modbus RTU", "Wide voltage input 10~30VDC", "Dual isolation protection", "DIN Rail mounting"],
        applications: [
            { name: "A-8051+ 應用範例-1", name_en: "A-8051+ Application Example 1", link: "Html_Data/solutions/A-8051/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8051+.png",
        manualLink: "#",
    },
	
	// A-8055
	{
	    model: "A-8055", series: "A-80x", 
        datasheet: "A-8055",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8055.png", 
        desc: "智慧型 RS-485 數位輸出入遠程模組（8DI / 8DO）。整體功能相容於 A-1055、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital I/O Remote Module (8DI / 8DO). Fully compatible with A-1055, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "8 ch", do: "8 ch (Sink Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1055", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1055", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8055 應用範例-1", name_en: "A-8055 Application Example 1", link: "Html_Data/solutions/A-8055/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8055.png",
        manualLink: "#",
    },
	
	// A-8055S
	{
	    model: "A-8055S", series: "A-80x", 
        datasheet: "A-8055S",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8055S.png", 
        desc: "智慧型 RS-485 數位輸出入遠程模組（8DI / 8DO）。整體功能相容於 A-1055S、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital I/O Remote Module (8DI / 8DO). Fully compatible with A-1055S, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "8 ch", do: "8 ch (Source Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1055S", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1055S", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8055S 應用範例-1", name_en: "A-8055S Application Example 1", link: "Html_Data/solutions/A-8055S/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8055S.png",
        manualLink: "#",
    },
	
	// A-8057
	{
	    model: "A-8057", series: "A-80x", 
        datasheet: "A-8057",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8057.png", 
        desc: "智慧型 RS-485 數位輸出遠程模組（12DO）。整體功能相容於 A-1057、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital Output Remote Module (12DO). Fully compatible with A-1057, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "-", do: "12 ch (Source Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1057", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1057", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8057 應用範例-1", name_en: "A-8057 Application Example 1", link: "Html_Data/solutions/A-8057/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8057.png",
        manualLink: "#",
    },
	
	// A-8058
	{
	    model: "A-8058", series: "A-80x", 
        datasheet: "A-8058",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8058.png", 
        desc: "智慧型 RS-485 數位輸出遠程模組（12DO）。整體功能相容於 A-1058、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital Output Remote Module (12DO). Fully compatible with A-1058, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "-", do: "12 ch (Sink Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1058", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1058", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8058 應用範例-1", name_en: "A-8058 Application Example 1", link: "Html_Data/solutions/A-8058/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8058.png",
        manualLink: "#",
    },
	
	// A-8060
	{
	    model: "A-8060", series: "A-80x", 
        datasheet: "A-8060",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8060.png", 
        desc: "智慧型 RS-485 數位輸出入遠程模組（8DI / 4DO）。整體功能相容於 A-1060、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital I/O Remote Module (8DI / 4DO). Fully compatible with A-1060, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "8 ch", do: "4 ch (Power Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1060", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1060", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8060 應用範例-1", name_en: "A-8060 Application Example 1", link: "Html_Data/solutions/A-8060/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8055S.png",
        manualLink: "#",
    },
	
	// A-8068
	{
	    model: "A-8068", series: "A-80x", 
        datasheet: "A-8068",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8068.png", 
        desc: "智慧型 RS-485 數位輸出遠程模組（8DO）。整體功能相容於 A-1068、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital Output Remote Module (8DO). Fully compatible with A-1068, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "-", do: "8 ch (Signal Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1068", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1068", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8068 應用範例-1", name_en: "A-8068 Application Example 1", link: "Html_Data/solutions/A-8068/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8068.png",
        manualLink: "#",
    },
	
	// A-8069
	{
	    model: "A-8069", series: "A-80x", 
        datasheet: "A-8069",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8069.png", 
        desc: "智慧型 RS-485 數位輸出遠程模組（8DO）。整體功能相容於 A-1069、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Digital Output Remote Module (8DO). Fully compatible with A-1069, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "-", do: "8 ch (Power Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1069", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1069", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8069 應用範例-1", name_en: "A-8069 Application Example 1", link: "Html_Data/solutions/A-8069/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/A-8069.png",
        manualLink: "#",
    },
	
	// A-8080
	{
	    model: "A-8080", series: "A-80x", 
        datasheet: "A-8080",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-8080.png", 
        desc: "智慧型 RS-485 照明控制遠程模組（8 HID 繼電器）。整體功能相容於 A-1080、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart RS-485 Lighting Control Remote Module (8 HID relays). Fully compatible with A-1080, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "-", do: "8 ch (HID Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["整體功能相容於 A-1080", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1080", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [
            { name: "A-8080 應用範例-1", name_en: "A-8080 Application Example 1", link: "Html_Data/solutions/A-8080/Application_Example_1.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/_old_label_images/A-8080.png",
        manualLink: "#",
    },
	
	// ===================== A-10x 系列補齊 (自單頁說明書) =====================
    {
        model: "A-1010", series: "A-10x",
        datasheet: "A-1010",
        image: "Html_Data/assets/A-1010.png",
        desc: "RS-485 類比數位遠程模組（8AI / 2AO / 4DO）。類比輸入精確度 10 位元、類比輸出精確度 10 位元、類比輸出入支援 0~10V。",
        desc_en: "RS-485 Analog & Digital Remote I/O Module (8AI / 2AO / 4DO). 10-bit analog input resolution, 10-bit analog output resolution, Analog I/O supports 0~10V.",
        di: "-", do: "4 ch (Sink Transistor)", ai: "8 ch (10-bit)", ao: "2 ch (10-bit)", comm: "RS-485",
        features: ["類比輸入精確度 10 位元", "類比輸出精確度 10 位元", "類比輸出入支援 0~10V", "通訊介面：RS-485", "高速 RS-485 通訊介面（最高 921600bps）", "通訊介面支援 Modbus RTU / ASCII"],
        features_en: ["10-bit analog input resolution", "10-bit analog output resolution", "Analog I/O supports 0~10V", "Communication interface: RS-485", "High-speed RS-485 interface (up to 921600 bps)", "Supports Modbus RTU / ASCII"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1010+", series: "A-10x",
        datasheet: "A-1010+",
        image: "Html_Data/assets/A-1010+.png",
        desc: "RS-485 類比數位遠程模組（8AI / 2AO / 4DO，RS-485 隔離）。類比輸入精確度 10 位元、類比輸出精確度 10 位元、類比輸出入支援 0~10V。",
        desc_en: "RS-485 Analog & Digital Remote I/O Module (8AI / 2AO / 4DO, RS-485 isolated). 10-bit analog input resolution, 10-bit analog output resolution, Analog I/O supports 0~10V.",
        di: "-", do: "4 ch (Sink Transistor)", ai: "8 ch (10-bit)", ao: "2 ch (10-bit)", comm: "RS-485 (isolated)",
        features: ["類比輸入精確度 10 位元", "類比輸出精確度 10 位元", "類比輸出入支援 0~10V", "通訊介面：RS-485", "高速 RS-485 通訊介面（最高 921600bps）", "通訊介面支援 Modbus RTU / ASCII"],
        features_en: ["10-bit analog input resolution", "10-bit analog output resolution", "Analog I/O supports 0~10V", "Communication interface: RS-485", "High-speed RS-485 interface (up to 921600 bps)", "Supports Modbus RTU / ASCII"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1012+", series: "A-10x",
        datasheet: "A-1012+",
        image: "Html_Data/assets/A-1012+.png",
        desc: "RS-485 類比數位遠程模組（2DI / 4AI / 2AO / 2DO，隔離）。類比輸入精確度 16 位元、類比輸出精確度 12 位元、類比輸出入支援 0/4~20mA。",
        desc_en: "RS-485 Analog & Digital Remote I/O Module (2DI / 4AI / 2AO / 2DO, isolated). 16-bit analog input resolution, 12-bit analog output resolution, Analog I/O supports 0/4~20mA.",
        di: "2 ch", do: "2 ch (Source Transistor)", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "RS-485 (isolated)",
        features: ["類比輸入精確度 16 位元", "類比輸出精確度 12 位元", "類比輸出入支援 0/4~20mA", "類比輸入支援 PT-100 or PT-1000（2/3/4-線）", "類比輸入支援斷線偵測", "通訊介面：RS-485"],
        features_en: ["16-bit analog input resolution", "12-bit analog output resolution", "Analog I/O supports 0/4~20mA", "Analog input supports PT-100 or PT-1000 (2/3/4-wire)", "Analog input supports open-circuit (wire-break) detection", "Communication interface: RS-485"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1013", series: "A-10x",
        datasheet: "A-1013",
        image: "Html_Data/assets/A-1013.png",
        desc: "RS-485 類比數位遠程模組（2DI / 4AI / 2AO / 2DO）。類比輸入精確度 16 位元、類比輸出精確度 12 位元、類比輸出入支援 0/2~10V (輸出 max：10mA)。",
        desc_en: "RS-485 Analog & Digital Remote I/O Module (2DI / 4AI / 2AO / 2DO). 16-bit analog input resolution, 12-bit analog output resolution, Analog I/O supports 0/2~10V (output max：10mA).",
        di: "2 ch", do: "2 ch (Source Transistor)", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "RS-485",
        features: ["類比輸入精確度 16 位元", "類比輸出精確度 12 位元", "類比輸出入支援 0/2~10V (輸出 max：10mA)", "類比輸入支援 PT-100 or PT-1000（2/3/4-線）", "通訊介面：RS-485 + USB", "高速 RS-485 通訊介面（最高 921600bps）"],
        features_en: ["16-bit analog input resolution", "12-bit analog output resolution", "Analog I/O supports 0/2~10V (output max：10mA)", "Analog input supports PT-100 or PT-1000 (2/3/4-wire)", "Communication interface: RS-485 + USB", "High-speed RS-485 interface (up to 921600 bps)"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1019+", series: "A-10x",
        datasheet: "A-1019+",
        image: "Html_Data/assets/A-1019+.png",
        desc: "RS-485 類比遠程模組（4DI / 8AI，隔離）。類比輸入精確度 16 位元、類比輸入支援 0/4~20mA、類比輸入支援 J,K,T,E,R,S,B 熱電偶。",
        desc_en: "RS-485 Analog Remote I/O Module (4DI / 8AI, isolated). 16-bit analog input resolution, Analog input supports 0/4~20mA, Analog input supports J, K, T, E, R, S, B thermocouples.",
        di: "4 ch", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "RS-485 (isolated)",
        features: ["類比輸入精確度 16 位元", "類比輸入支援 0/4~20mA", "類比輸入支援 J,K,T,E,R,S,B 熱電偶", "支持 10K/6.8K/4.7K/3.3K/3K/2.7K/2.252K/2.1K/2K/1.5K/1K 熱敏電阻", "類比輸入支援斷線偵測", "通訊介面：RS-485"],
        features_en: ["16-bit analog input resolution", "Analog input supports 0/4~20mA", "Analog input supports J, K, T, E, R, S, B thermocouples", "Supports 10K / 6.8K / 4.7K / 3.3K / 3K / 2.7K / 2.252K / 2.1K / 2K / 1.5K / 1K thermistors", "Analog input supports open-circuit (wire-break) detection", "Communication interface: RS-485"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1020", series: "A-10x",
        datasheet: "A-1020",
        image: "Html_Data/assets/A-1020.png",
        desc: "RS-485 類比遠程模組（4DI / 8AI，0/2~10V）。類比輸入精確度 16 位元、類比輸入支援 0/2~10V、通訊介面：RS-485 + USB。",
        desc_en: "RS-485 Analog Remote I/O Module (4DI / 8AI, 0/2~10V). 16-bit analog input resolution, Analog input supports 0/2~10V, Communication interface: RS-485 + USB.",
        di: "4 ch", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "RS-485",
        features: ["類比輸入精確度 16 位元", "類比輸入支援 0/2~10V", "通訊介面：RS-485 + USB", "高速 RS-485 通訊介面（最高 921600bps）", "通訊介面支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈"],
        features_en: ["16-bit analog input resolution", "Analog input supports 0/2~10V", "Communication interface: RS-485 + USB", "High-speed RS-485 interface (up to 921600 bps)", "Supports Modbus RTU / ASCII", "LED I/O status indicators"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1036+", series: "A-10x",
        datasheet: "A-1036+",
        image: "Html_Data/assets/A-1036+.png",
        desc: "隔離型 RS-485 類比輸出遠程模組（6AO）。類比輸出數量：6、類比輸出 12 位元分辨率、6 個類比輸出可各別配置 0~20mA 或 4~20mA。",
        desc_en: "Isolated RS-485 Analog Output Remote I/O Module (6AO). 6 analog outputs, 12-bit analog output resolution, 6 analog outputs, each individually configurable as 0~20mA or 4~20mA.",
        di: "-", do: "-", ai: "-", ao: "6 ch (12-bit)", comm: "RS-485",
        features: ["類比輸出數量：6", "類比輸出 12 位元分辨率", "6 個類比輸出可各別配置 0~20mA 或 4~20mA", "支持斷線偵測", "通訊介面支援 Modbus RTU / ASCII", "LED 狀態指示燈"],
        features_en: ["6 analog outputs", "12-bit analog output resolution", "6 analog outputs, each individually configurable as 0~20mA or 4~20mA", "Supports open-circuit (wire-break) detection", "Supports Modbus RTU / ASCII", "LED status indicators"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1038+", series: "A-10x",
        datasheet: "A-1038+",
        image: "Html_Data/assets/A-1038+.png",
        desc: "隔離型 RS-485 類比輸出遠程模組（8AO）。類比輸出數量：8、類比輸出 12 位元分辨率、8 個類比輸出 0~10V。",
        desc_en: "Isolated RS-485 Analog Output Remote I/O Module (8AO). 8 analog outputs, 12-bit analog output resolution, 8 analog outputs, 0~10V.",
        di: "-", do: "-", ai: "-", ao: "8 ch (12-bit)", comm: "RS-485",
        features: ["類比輸出數量：8", "類比輸出 12 位元分辨率", "8 個類比輸出 0~10V", "通訊介面支援 Modbus RTU / ASCII", "LED 狀態指示燈", "突波保護 / 抗雷擊保護 / 抗靜電保護"],
        features_en: ["8 analog outputs", "12-bit analog output resolution", "8 analog outputs, 0~10V", "Supports Modbus RTU / ASCII", "LED status indicators", "Surge protection / lightning protection / ESD protection"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1051+", series: "A-10x",
        datasheet: "A-1051+",
        image: "Html_Data/assets/A-1051+.png",
        desc: "RS-485 數位遠程模組（數位輸入 16DI，RS-485 隔離）。可應用於 Yottacontrol 全系列控制器、RS-485 通訊介面、支援 Modbus RTU / ASCII。",
        desc_en: "RS-485 Digital Remote I/O Module (16DI digital input, RS-485 isolated). Works with the full Yottacontrol controller range, RS-485 communication interface, Supports Modbus RTU / ASCII.",
        di: "16 ch", do: "-", ai: "-", ao: "-", comm: "RS-485 (isolated)",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1057", series: "A-10x",
        datasheet: "A-1057",
        image: "Html_Data/assets/A-1057.png",
        desc: "RS-485 數位遠程模組（數位輸出 12DO）。可應用於 Yottacontrol 全系列控制器、RS-485 通訊介面、支援 Modbus RTU / ASCII。",
        desc_en: "RS-485 Digital Remote I/O Module (12DO digital output). Works with the full Yottacontrol controller range, RS-485 communication interface, Supports Modbus RTU / ASCII.",
        di: "-", do: "12 ch (Source Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1058", series: "A-10x",
        datasheet: "A-1058",
        image: "Html_Data/assets/A-1058.png",
        desc: "RS-485 數位遠程模組（數位輸出 12DO）。可應用於 Yottacontrol 全系列控制器、RS-485 通訊介面、支援 Modbus RTU / ASCII。",
        desc_en: "RS-485 Digital Remote I/O Module (12DO digital output). Works with the full Yottacontrol controller range, RS-485 communication interface, Supports Modbus RTU / ASCII.",
        di: "-", do: "12 ch (Sink Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1080", series: "A-10x",
        datasheet: "A-1080",
        image: "Html_Data/assets/A-1080.png",
        desc: "RS-485 數位遠程模組（照明控制模組 / 8 HID 繼電器）。可應用於大樓照明、路燈照明、飯店照明等，達到較佳節能控制、N+1 省配線照明輸出控制、各點手動控制開關與遠程中控室控制。",
        desc_en: "RS-485 Digital Remote I/O Module (lighting control, 8 HID relays). Suitable for building, street and hotel lighting, delivering better energy-saving control, N+1 reduced-wiring lighting output control, Local manual switches plus remote control-room operation.",
        di: "-", do: "8 ch (HID Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於大樓照明、路燈照明、飯店照明等，達到較佳節能控制", "N+1 省配線照明輸出控制", "各點手動控制開關與遠程中控室控制", "LED 狀態指示燈", "可使用 DIN 導軌安裝或螺釘固定", "模組可 AC-24V 供電，減少成本"],
        features_en: ["Suitable for building, street and hotel lighting, delivering better energy-saving control", "N+1 reduced-wiring lighting output control", "Local manual switches plus remote control-room operation", "LED status indicators", "DIN rail mounting or screw fixing", "Module can be powered from AC 24V, reducing cost"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    { 
        model: "A-1012", series: "A-10x", 
        datasheet: "A-1012",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1012.png", 
        desc: "RS-485 類比數位遠程模組（2DI / 4AI / 2AO / 2DO）。類比輸入精確度 16 位元、類比輸出精確度 12 位元、類比輸出入支援 0/4~20mA。",
        desc_en: "RS-485 Analog & Digital Remote I/O Module (2DI / 4AI / 2AO / 2DO). 16-bit analog input resolution, 12-bit analog output resolution, Analog I/O supports 0/4~20mA.",
        di: "2 ch", do: "2 ch (Source Transistor)", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "RS-485",
        features: ["類比輸入精確度 16 位元", "類比輸出精確度 12 位元", "類比輸出入支援 0/4~20mA", "類比輸入支援 PT-100 or PT-1000（2/3/4-線）", "類比輸入支援斷線偵測", "通訊介面：RS-485"],
        features_en: ["16-bit analog input resolution", "12-bit analog output resolution", "Analog I/O supports 0/4~20mA", "Analog input supports PT-100 or PT-1000 (2/3/4-wire)", "Analog input supports open-circuit (wire-break) detection", "Communication interface: RS-485"],
        applications: [
            { name: "廠務自動化(FA)", name_en: "Factory Automation (FA)", link: "Html_Data/solutions/shared/fa.html" },
            { name: "水質監測系統", name_en: "Water Monitoring", link: "Html_Data/solutions/shared/water.html" },
            { name: "智慧農業溫室控制", name_en: "Smart Greenhouse", link: "Html_Data/solutions/shared/agri.html" }
        ],
        documents: [
        ],
        wiringImage: "Html_Data/assets/_old_label_images/A-1012.png",
        manualLink: "#",
    },
    { 
        model: "A-1019", series: "A-10x", 
        datasheet: "A-1019",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1019.png", 
        di: "4 ch", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "RS-485",
        features: ["類比輸入精確度 16 位元", "類比輸入支援 0/4~20mA", "類比輸入支援 J,K,T,E,R,S,B 熱電偶", "支持 10K/6.8K/4.7K/3.3K/3K/2.7K/2.252K/2.1K/2K/1.5K/1K 熱敏電阻", "類比輸入支援斷線偵測", "通訊介面：RS-485"],
        features_en: ["16-bit analog input resolution", "Analog input supports 0/4~20mA", "Analog input supports J, K, T, E, R, S, B thermocouples", "Supports 10K / 6.8K / 4.7K / 3.3K / 3K / 2.7K / 2.252K / 2.1K / 2K / 1.5K / 1K thermistors", "Analog input supports open-circuit (wire-break) detection", "Communication interface: RS-485"],
        applications: [
            { name: "環境數據紀錄", name_en: "Environmental Data Logging", link: "#" },
            { name: "機台狀態監測", name_en: "Machine Status Monitoring", link: "#" },
            { name: "電力監控系統", name_en: "Power Monitoring System", link: "#" }
        ],
        wiringImage: "Html_Data/assets/product.png",
        manualLink: "#"
    },
    { 
        model: "A-1051", series: "A-10x", 
        datasheet: "A-1051",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1051.png", 
        di: "16 ch", do: "-", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [
            { name: "按鈕開關監控", name_en: "Button Switch Monitoring", link: "#" },
            { name: "機台警報信號收集", name_en: "Machine Alarm Collection", link: "#" },
            { name: "生產線計數系統", name_en: "Production Line Counting", link: "#" }
        ],
        wiringImage: "Html_Data/assets/product.png",
        manualLink: "#"
    },
    { 
        model: "A-1060", series: "A-10x", 
        datasheet: "A-1060",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1060.png", 
        di: "8 ch", do: "4 ch (Power Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [
            { name: "燈光控制系統", name_en: "Lighting Control", link: "#" },
            { name: "馬達啟停控制", name_en: "Motor Start/Stop Control", link: "#" },
            { name: "電磁閥驅動", name_en: "Solenoid Valve Drive", link: "#" }
        ],
        wiringImage: "Html_Data/assets/product.png",
        manualLink: "#"
    },
    { 
        model: "A-1055", series: "A-10x", 
        datasheet: "A-1055",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1055.png", 
        di: "8 ch", do: "8 ch (Sink Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [
            { name: "機台連鎖控制", name_en: "Machine Interlock Control", link: "#" },
            { name: "無塵室設備監控", name_en: "Cleanroom Equipment Monitoring", link: "#" },
            { name: "輸送帶控制系統", name_en: "Conveyor Belt Control", link: "#" }
        ],
        wiringImage: "Html_Data/assets/product.png",
        manualLink: "#"
    },
    { 
        model: "A-1055S", series: "A-10x", 
        datasheet: "A-1055S",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1055S.png", 
        di: "8 ch", do: "8 ch (Source Transistor)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [
            { name: "高速包裝機控制", name_en: "High-speed Packaging Machine", link: "#" },
            { name: "半導體設備控制", name_en: "Semiconductor Equipment Control", link: "#" },
            { name: "精密加熱控制", name_en: "Precision Heating Control", link: "#" }
        ],
        wiringImage: "Html_Data/assets/product.png",
        manualLink: "#"
    },
    { 
        model: "A-1068", series: "A-10x", 
        datasheet: "A-1068",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1068.png", 
        di: "-", do: "8 ch (Signal Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [
            { name: "小型警報系統", name_en: "Small Alarm System", link: "#" },
            { name: "風扇啟停控制", name_en: "Fan Start/Stop Control", link: "#" }
        ],
        wiringImage: "Html_Data/assets/product.png",
        manualLink: "#"
    },
    { 
        model: "A-1069", series: "A-10x", 
        datasheet: "A-1069",   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-1069.png", 
        di: "-", do: "8 ch (Power Relay)", ai: "-", ao: "-", comm: "RS-485",
        features: ["可應用於 Yottacontrol 全系列控制器", "RS-485 通訊介面", "支援 Modbus RTU / ASCII", "LED 輸出入狀態指示燈", "操作溫度：−20~+75°C", "5000VDC 隔離電壓保護"],
        features_en: ["Works with the full Yottacontrol controller range", "RS-485 communication interface", "Supports Modbus RTU / ASCII", "LED I/O status indicators", "Operating temperature: −20~+75°C", "5000VDC isolation voltage protection"],
        applications: [
            { name: "自動化門禁控制", name_en: "Automatic Access Control", link: "#" },
            { name: "機房環境監控", name_en: "Data Center Environmental Monitoring", link: "#" }
        ],
        wiringImage: "Html_Data/assets/product.png",
    },
	// ===================== A-12x 系列 (WIFI) =====================
	// 規格與特色取自單頁說明書 (Html_Data/Manuals/datasheets/A-12xx/)
    {
        model: "A-1212", series: "A-12x",
        datasheet: "A-1212",
        image: "Html_Data/assets/A-1212.png",
        desc: "WIFI 類比數位遠程模組（2DI / 4AI / 2AO / 2DO）。類比輸入 16 位元、輸出 12 位元，支援 0/4~20mA 與 PT-100 / PT-1000，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog/digital remote I/O module (2DI / 4AI / 2AO / 2DO). 16-bit analog input, 12-bit output, 0/4~20mA and PT-100 / PT-1000, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "2 ch", do: "2 ch (Source Transistor)", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "Wi-Fi / RS-485 / USB",
        features: ["類比輸入 16 位元 / 類比輸出 12 位元", "支援類比輸入/輸出 0/4~20mA，PT-100 或 PT-1000 (2/3/4 線)，斷線偵測", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "連接 A-3290 WIFI 雙向遙控器可直接控制輸出，無須任何控制器"],
        features_en: ["16-bit analog input / 12-bit analog output", "0/4~20mA in/out, PT-100 or PT-1000 (2/3/4-wire), open-wire detection", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Direct output control with A-3290 Wi-Fi remote, no controller needed"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1213", series: "A-12x",
        datasheet: "A-1213",
        image: "Html_Data/assets/A-1213.png",
        desc: "WIFI 類比數位遠程模組（2DI / 4AI / 2AO / 2DO，0/2~10V）。類比輸入 16 位元、輸出 12 位元，支援 0/2~10V 與 PT-100 / PT-1000，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog/digital remote I/O module (2DI / 4AI / 2AO / 2DO, 0/2~10V). 16-bit analog input, 12-bit output, 0/2~10V and PT-100 / PT-1000, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "2 ch", do: "2 ch (Source Transistor)", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "Wi-Fi / RS-485 / USB",
        features: ["類比輸入 16 位元 / 類比輸出 12 位元", "支援類比輸入/輸出 0/2~10V (輸出 max 10mA)，PT-100 或 PT-1000 (2/3/4 線)", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "免費設定監控軟體 Smart Utility / Yotta Utility"],
        features_en: ["16-bit analog input / 12-bit analog output", "0/2~10V in/out (output max 10mA), PT-100 or PT-1000 (2/3/4-wire)", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Free Smart Utility / Yotta Utility configuration software"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1219", series: "A-12x",
        datasheet: "A-1219",
        image: "Html_Data/assets/A-1219.png",
        desc: "WIFI 類比數位遠程模組（4DI / 8AI）。類比輸入 16 位元，支援 0/4~20mA、J/K/T/E/R/S/B 型熱電偶與多種熱敏電阻並具斷線偵測，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog/digital remote I/O module (4DI / 8AI). 16-bit analog input for 0/4~20mA, J/K/T/E/R/S/B thermocouples and thermistors with open-wire detection, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "4 ch", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "Wi-Fi / RS-485 / USB",
        features: ["類比輸入 16 位元，支援 0/4~20mA", "支援 J, K, T, E, R, S, B 型熱電偶與 10K~1K 熱敏電阻，斷線偵測", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "免費設定監控軟體 Smart Utility / Yotta Utility"],
        features_en: ["16-bit analog input, 0/4~20mA", "J, K, T, E, R, S, B thermocouples and 10K~1K thermistors, open-wire detection", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Free Smart Utility / Yotta Utility configuration software"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1220", series: "A-12x",
        datasheet: "A-1220",
        image: "Html_Data/assets/A-1220.png",
        desc: "WIFI 類比遠程模組（4DI / 8AI，0/2~10V）。類比輸入 16 位元，支援 0/2~10V 電壓輸入，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog remote I/O module (4DI / 8AI, 0/2~10V). 16-bit analog input for 0/2~10V, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "4 ch", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "Wi-Fi / RS-485 / USB",
        features: ["類比輸入 16 位元，支援 0/2~10V", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "可連接 Wi-Fi AP、物聯網 (IoT)、手機、平板電腦、工業 4.0", "免費設定監控軟體 Smart Utility / Yotta Utility"],
        features_en: ["16-bit analog input, 0/2~10V", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Connects to Wi-Fi AP, IoT, phones, tablets, Industry 4.0", "Free Smart Utility / Yotta Utility configuration software"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1251", series: "A-12x",
        datasheet: "A-1251",
        image: "Html_Data/assets/A-1251.png",
        desc: "WIFI 數位輸入遠程模組（16DI）。16 點隔離數位輸入，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi digital input remote module (16DI). 16 isolated digital inputs, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "16 ch", do: "-", ai: "-", ao: "-", comm: "Wi-Fi / RS-485 / USB",
        features: ["16 點隔離數位輸入 (5000VDC 隔離)", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "可連接 Wi-Fi AP、物聯網 (IoT)、手機、平板電腦、工業 4.0", "免費設定監控軟體 Smart Utility / Yotta Utility"],
        features_en: ["16 isolated digital inputs (5000VDC isolation)", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Connects to Wi-Fi AP, IoT, phones, tablets, Industry 4.0", "Free Smart Utility / Yotta Utility configuration software"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1255", series: "A-12x",
        datasheet: "A-1255",
        image: "Html_Data/assets/A-1255.png",
        desc: "WIFI 類比數位遠程模組（8DI / 4AI / 4DO）。內置馬達驅動器可直接連接步進馬達，具過電流 / 過熱 / 欠壓保護，類比輸入 12 位元 0~10V，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog/digital remote I/O module (8DI / 4AI / 4DO). Built-in motor driver for stepper motors with OCP / OTP / UVLO protection, 12-bit 0~10V analog input, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "8 ch", do: "4 ch (Motor Driver)", ai: "4 ch (12-bit)", ao: "-", comm: "Wi-Fi / RS-485 / USB",
        features: ["內置馬達驅動器，可直接連接步進馬達 (8-60VDC, 1.75A)", "輸出過電流保護 (OCP) / 過熱保護 (OTP) / 欠壓鎖定 (UVLO)", "類比輸入 12 位元，支援 0~10V", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "連接 A-3290 WIFI 雙向遙控器可直接控制輸出，無須任何控制器"],
        features_en: ["Built-in motor driver for stepper motors (8-60VDC, 1.75A)", "Output OCP / OTP / UVLO protection", "12-bit analog input, 0~10V", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Direct output control with A-3290 Wi-Fi remote, no controller needed"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1255S", series: "A-12x",
        datasheet: "A-1255S",
        image: "Html_Data/assets/A-1255S.png",
        desc: "WIFI 類比數位遠程模組（8DI / 4AI / 4DO）。4 點 Source 晶體管輸出 (10-40VDC, 1A)，類比輸入 12 位元 0~10V，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog/digital remote I/O module (8DI / 4AI / 4DO). 4 source-transistor outputs (10-40VDC, 1A), 12-bit 0~10V analog input, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "8 ch", do: "4 ch (Source Transistor)", ai: "4 ch (12-bit)", ao: "-", comm: "Wi-Fi / RS-485 / USB",
        features: ["4 點 Source 晶體管輸出 (10-40VDC, 1A)", "類比輸入 12 位元，支援 0~10V", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "連接 A-3290 WIFI 雙向遙控器可直接控制輸出，無須任何控制器"],
        features_en: ["4 source-transistor outputs (10-40VDC, 1A)", "12-bit analog input, 0~10V", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Direct output control with A-3290 Wi-Fi remote, no controller needed"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1260", series: "A-12x",
        datasheet: "A-1260",
        image: "Html_Data/assets/A-1260.png",
        desc: "WIFI 類比數位遠程模組（7DI / 4AI / 4DO）。4 點功率繼電器輸出 (250VAC 7A / 30VDC 7A)，類比輸入 12 位元 0~10V，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog/digital remote I/O module (7DI / 4AI / 4DO). 4 power-relay outputs (250VAC 7A / 30VDC 7A), 12-bit 0~10V analog input, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "7 ch", do: "4 ch (Power Relay)", ai: "4 ch (12-bit)", ao: "-", comm: "Wi-Fi / RS-485 / USB",
        features: ["4 點功率繼電器輸出 (250VAC 7A / 30VDC 7A)", "類比輸入 12 位元，支援 0~10V", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "連接 A-3290 WIFI 雙向遙控器可直接控制輸出，無須任何控制器"],
        features_en: ["4 power-relay outputs (250VAC 7A / 30VDC 7A)", "12-bit analog input, 0~10V", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Direct output control with A-3290 Wi-Fi remote, no controller needed"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1269", series: "A-12x",
        datasheet: "A-1269",
        image: "Html_Data/assets/A-1269.png",
        desc: "WIFI 類比數位遠程模組（4AI / 8DO）。8 點功率繼電器輸出 (250VAC 5A / 30VDC 5A)，類比輸入 12 位元 0~10V，內建 Wi-Fi + RS-485 + USB 三種介面，可當 Wi-Fi AP 使用，支援 Modbus TCP/IP、UDP/IP、RTU、ASCII。",
        desc_en: "Wi-Fi analog/digital remote I/O module (4AI / 8DO). 8 power-relay outputs (250VAC 5A / 30VDC 5A), 12-bit 0~10V analog input, built-in Wi-Fi + RS-485 + USB, Wi-Fi AP mode, Modbus TCP/IP, UDP/IP, RTU and ASCII.",
        di: "-", do: "8 ch (Power Relay)", ai: "4 ch (12-bit)", ao: "-", comm: "Wi-Fi / RS-485 / USB",
        features: ["8 點功率繼電器輸出 (250VAC 5A / 30VDC 5A)", "類比輸入 12 位元，支援 0~10V", "內建 WIFI + RS-485 (最高 921600bps) + USB 介面", "標準 2.4GHz IEEE 802.11 b/g，可當 Wi-Fi AP 使用", "支援 Modbus TCP/IP, UDP/IP, RTU, ASCII", "連接 A-3290 WIFI 雙向遙控器可直接控制輸出，無須任何控制器"],
        features_en: ["8 power-relay outputs (250VAC 5A / 30VDC 5A)", "12-bit analog input, 0~10V", "Built-in Wi-Fi + RS-485 (up to 921600bps) + USB", "2.4GHz IEEE 802.11 b/g, Wi-Fi AP mode", "Modbus TCP/IP, UDP/IP, RTU, ASCII", "Direct output control with A-3290 Wi-Fi remote, no controller needed"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
	// ===================== A-18x 系列 (乙太網路) =====================
    {
        model: "A-1812", series: "A-18x",
        datasheet: "A-1812",
        image: "Html_Data/assets/A-1812.png",
        desc: "Ethernet 類比數位模組（2DI / 4AI / 2AO）。類比輸入 16 位分辨率、類比輸出 12 位分辨率、支持類比輸入/輸出 0/4~20mA。",
        desc_en: "Ethernet Analog & Digital I/O Module (2DI / 4AI / 2AO). 16-bit analog input resolution, 12-bit analog output resolution, Analog input / output supports 0/4~20mA.",
        di: "2 ch", do: "-", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "Ethernet / USB",
        features: ["類比輸入 16 位分辨率", "類比輸出 12 位分辨率", "支持類比輸入/輸出 0/4~20mA", "支持 PT-100 或 PT-1000（2/3/4 線）", "支持斷線偵測", "內建 Ethernet 介面 + USB 介面"],
        features_en: ["16-bit analog input resolution", "12-bit analog output resolution", "Analog input / output supports 0/4~20mA", "Supports PT-100 or PT-1000 (2/3/4-wire)", "Supports open-circuit (wire-break) detection", "Built-in Ethernet interface + USB interface"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1819", series: "A-18x",
        datasheet: "A-1819",
        image: "Html_Data/assets/A-1819.png",
        desc: "Ethernet 類比模組（8AI）。類比輸入 16 位分辨率、支持類比輸入 0/4~20mA、支持 J,K,T,E,R,S,B 型熱電偶。",
        desc_en: "Ethernet Analog Input Module (8AI). 16-bit analog input resolution, Analog input supports 0/4~20mA, Supports J, K, T, E, R, S, B type thermocouples.",
        di: "-", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "Ethernet / USB",
        features: ["類比輸入 16 位分辨率", "支持類比輸入 0/4~20mA", "支持 J,K,T,E,R,S,B 型熱電偶", "支持 10K/6.8K/4.7K/3.3K/3K/2.7K/2.252K/2.1K/2K/1.5K/1K 熱敏電阻", "支持斷線偵測", "內建 Ethernet 介面 + USB 介面"],
        features_en: ["16-bit analog input resolution", "Analog input supports 0/4~20mA", "Supports J, K, T, E, R, S, B type thermocouples", "Supports 10K / 6.8K / 4.7K / 3.3K / 3K / 2.7K / 2.252K / 2.1K / 2K / 1.5K / 1K thermistors", "Supports open-circuit (wire-break) detection", "Built-in Ethernet interface + USB interface"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1851", series: "A-18x",
        datasheet: "A-1851",
        image: "Html_Data/assets/A-1851.png",
        desc: "Ethernet 數位輸入模組（16DI）。內建 Ethernet 介面 + USB 介面、Ethernet 支持 8 個獨立端口同時通訊、可使用手機、平板電腦遠程監控。",
        desc_en: "Ethernet Digital Input Module (16DI). Built-in Ethernet interface + USB interface, Ethernet supports 8 independent ports communicating simultaneously, Remote monitoring from smartphones and tablets.",
        di: "16 ch", do: "-", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["內建 Ethernet 介面 + USB 介面", "Ethernet 支持 8 個獨立端口同時通訊", "可使用手機、平板電腦遠程監控", "提供網頁介面可直接監控與控制", "支持 Modbus TCP/IP, Modbus RTU", "靈活的用戶自定義 Modbus 地址"],
        features_en: ["Built-in Ethernet interface + USB interface", "Ethernet supports 8 independent ports communicating simultaneously", "Remote monitoring from smartphones and tablets", "Built-in web interface for direct monitoring and control", "Supports Modbus TCP/IP and Modbus RTU", "Flexible user-defined Modbus addressing"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1855", series: "A-18x",
        datasheet: "A-1855",
        image: "Html_Data/assets/A-1855.png",
        desc: "Ethernet 數位模組（8DI / 4DO）。內建 Ethernet 介面 + USB 介面、Ethernet 支持 8 個獨立端口同時通訊、可使用手機、平板電腦遠程監控。",
        desc_en: "Ethernet Digital I/O Module (8DI / 4DO). Built-in Ethernet interface + USB interface, Ethernet supports 8 independent ports communicating simultaneously, Remote monitoring from smartphones and tablets.",
        di: "8 ch", do: "4 ch (Motor Driver)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["內建 Ethernet 介面 + USB 介面", "Ethernet 支持 8 個獨立端口同時通訊", "可使用手機、平板電腦遠程監控", "內置馬達驅動器，可直接連接步進馬達", "輸出過電流保護（OCP）/ 輸出過熱保護（OTP）/ 輸出欠壓鎖定（UVLO）", "搭配無線 AP 可連接 A-3290 雙向遙控器直接控制輸出，無須任何控制器"],
        features_en: ["Built-in Ethernet interface + USB interface", "Ethernet supports 8 independent ports communicating simultaneously", "Remote monitoring from smartphones and tablets", "Built-in motor driver, connects directly to stepper motors", "Output over-current protection (OCP) / over-temperature protection (OTP) / under-voltage lockout (UVLO)", "With a wireless AP, the A-3290 two-way remote drives outputs directly, no controller required"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1855S", series: "A-18x",
        datasheet: "A-1855S",
        image: "Html_Data/assets/A-1855S.png",
        desc: "Ethernet 數位模組（8DI / 4DO）。內建 Ethernet 介面 + USB 介面、Ethernet 支持 8 個獨立端口同時通訊、可使用手機、平板電腦遠程監控。",
        desc_en: "Ethernet Digital I/O Module (8DI / 4DO). Built-in Ethernet interface + USB interface, Ethernet supports 8 independent ports communicating simultaneously, Remote monitoring from smartphones and tablets.",
        di: "8 ch", do: "4 ch (Source Transistor)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["內建 Ethernet 介面 + USB 介面", "Ethernet 支持 8 個獨立端口同時通訊", "可使用手機、平板電腦遠程監控", "搭配無線 AP 可連接 A-3290 雙向遙控器直接控制輸出，無須任何控制器", "提供網頁介面可直接監控與控制", "支持 Modbus TCP/IP, Modbus RTU"],
        features_en: ["Built-in Ethernet interface + USB interface", "Ethernet supports 8 independent ports communicating simultaneously", "Remote monitoring from smartphones and tablets", "With a wireless AP, the A-3290 two-way remote drives outputs directly, no controller required", "Built-in web interface for direct monitoring and control", "Supports Modbus TCP/IP and Modbus RTU"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1860", series: "A-18x",
        datasheet: "A-1860",
        image: "Html_Data/assets/A-1860.png",
        desc: "Ethernet 數位模組（8DI / 4DO）。內建 Ethernet 介面 + USB 介面、Ethernet 支持 8 個獨立端口同時通訊、可使用手機、平板電腦遠程監控。",
        desc_en: "Ethernet Digital I/O Module (8DI / 4DO). Built-in Ethernet interface + USB interface, Ethernet supports 8 independent ports communicating simultaneously, Remote monitoring from smartphones and tablets.",
        di: "8 ch", do: "4 ch (Power Relay)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["內建 Ethernet 介面 + USB 介面", "Ethernet 支持 8 個獨立端口同時通訊", "可使用手機、平板電腦遠程監控", "搭配無線 AP 可連接 A-3290 雙向遙控器直接控制輸出，無須任何控制器", "提供網頁介面可直接監控與控制", "支持 Modbus TCP/IP, Modbus RTU"],
        features_en: ["Built-in Ethernet interface + USB interface", "Ethernet supports 8 independent ports communicating simultaneously", "Remote monitoring from smartphones and tablets", "With a wireless AP, the A-3290 two-way remote drives outputs directly, no controller required", "Built-in web interface for direct monitoring and control", "Supports Modbus TCP/IP and Modbus RTU"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1869", series: "A-18x",
        datasheet: "A-1869",
        image: "Html_Data/assets/A-1869.png",
        desc: "Ethernet 數位模組（8DO）。內建 Ethernet 介面 + USB 介面、Ethernet 支持 8 個獨立端口同時通訊、可使用手機、平板電腦遠程監控。",
        desc_en: "Ethernet Digital Output Module (8DO). Built-in Ethernet interface + USB interface, Ethernet supports 8 independent ports communicating simultaneously, Remote monitoring from smartphones and tablets.",
        di: "-", do: "8 ch (Power Relay)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["內建 Ethernet 介面 + USB 介面", "Ethernet 支持 8 個獨立端口同時通訊", "可使用手機、平板電腦遠程監控", "搭配無線 AP 可連接 A-3290 雙向遙控器直接控制輸出，無須任何控制器", "提供網頁介面可直接監控與控制", "支持 Modbus TCP/IP, Modbus RTU"],
        features_en: ["Built-in Ethernet interface + USB interface", "Ethernet supports 8 independent ports communicating simultaneously", "Remote monitoring from smartphones and tablets", "With a wireless AP, the A-3290 two-way remote drives outputs directly, no controller required", "Built-in web interface for direct monitoring and control", "Supports Modbus TCP/IP and Modbus RTU"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
	// ===================== A-19x 系列 (乙太網路菊花鏈) =====================
    {
        model: "A-1955", series: "A-19x",
        datasheet: "A-1955",
        image: "Html_Data/assets/A-1955.png",
        desc: "Ethernet 數位遠程模組-Daisy chain（5DI / 4DO）。通訊隔離避免系統被外部高能雜訊干擾、自動旁路保護、Daisy Chain 靈活架構網路系統。",
        desc_en: "Ethernet Digital Remote I/O Module - Daisy Chain (5DI / 4DO). Communication isolation shields the system from external high-energy noise, Automatic bypass protection, Flexible daisy-chain network architecture.",
        di: "5 ch", do: "4 ch (Motor Driver)", ai: "-", ao: "-", comm: "2x Ethernet (Daisy Chain) / USB",
        features: ["通訊隔離避免系統被外部高能雜訊干擾", "自動旁路保護", "Daisy Chain 靈活架構網路系統", "5 個 DI", "4 個 DO", "支持 Modbus TCP/IP, Modbus RTU"],
        features_en: ["Communication isolation shields the system from external high-energy noise", "Automatic bypass protection", "Flexible daisy-chain network architecture", "5 digital inputs", "4 digital outputs", "Supports Modbus TCP/IP and Modbus RTU"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1955S", series: "A-19x",
        datasheet: "A-1955S",
        image: "Html_Data/assets/A-1955S.png",
        desc: "Ethernet 數位遠程模組-Daisy chain（5DI / 4DO）。通訊隔離避免系統被外部高能雜訊干擾、自動旁路保護、Daisy Chain 靈活架構網路系統。",
        desc_en: "Ethernet Digital Remote I/O Module - Daisy Chain (5DI / 4DO). Communication isolation shields the system from external high-energy noise, Automatic bypass protection, Flexible daisy-chain network architecture.",
        di: "5 ch", do: "4 ch (Source Transistor)", ai: "-", ao: "-", comm: "2x Ethernet (Daisy Chain) / USB",
        features: ["通訊隔離避免系統被外部高能雜訊干擾", "自動旁路保護", "Daisy Chain 靈活架構網路系統", "5 個 DI", "4 個 DO", "支持 Modbus TCP/IP, Modbus RTU"],
        features_en: ["Communication isolation shields the system from external high-energy noise", "Automatic bypass protection", "Flexible daisy-chain network architecture", "5 digital inputs", "4 digital outputs", "Supports Modbus TCP/IP and Modbus RTU"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-1960", series: "A-19x",
        datasheet: "A-1960",
        image: "Html_Data/assets/A-1960.png",
        desc: "Ethernet 數位遠程模組-Daisy chain（5DI / 4DO）。通訊隔離避免系統被外部高能雜訊干擾、自動旁路保護、Daisy Chain 靈活架構網路系統。",
        desc_en: "Ethernet Digital Remote I/O Module - Daisy Chain (5DI / 4DO). Communication isolation shields the system from external high-energy noise, Automatic bypass protection, Flexible daisy-chain network architecture.",
        di: "5 ch", do: "4 ch (Power Relay)", ai: "-", ao: "-", comm: "2x Ethernet (Daisy Chain) / USB",
        features: ["通訊隔離避免系統被外部高能雜訊干擾", "自動旁路保護", "Daisy Chain 靈活架構網路系統", "5 個 DI", "4 個 DO", "支持 Modbus TCP/IP, Modbus RTU"],
        features_en: ["Communication isolation shields the system from external high-energy noise", "Automatic bypass protection", "Flexible daisy-chain network architecture", "5 digital inputs", "4 digital outputs", "Supports Modbus TCP/IP and Modbus RTU"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
	// ===================== A-88x 系列 (乙太網路、自帶邏輯) =====================
    {
        model: "A-8812", series: "A-88x",
        datasheet: "A-8812",
        image: "Html_Data/assets/A-8812.png",
        desc: "智慧型 Ethernet 類比數位遠程模組（2DI / 4AI / 2AO）。整體功能相容於 A-1812、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位和類比）。",
        desc_en: "Smart Ethernet Analog & Digital Remote I/O Module (2DI / 4AI / 2AO). Fully compatible with A-1812, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital and analog).",
        di: "2 ch", do: "-", ai: "4 ch (16-bit)", ao: "2 ch (12-bit)", comm: "Ethernet / USB",
        features: ["整體功能相容於 A-1812", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位和類比）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1812", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital and analog)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-8819", series: "A-88x",
        datasheet: "A-8819",
        image: "Html_Data/assets/A-8819.png",
        desc: "智慧型 Ethernet 類比遠程模組（8AI）。整體功能相容於 A-1819、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位和類比）。",
        desc_en: "Smart Ethernet Analog Remote I/O Module (8AI). Fully compatible with A-1819, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital and analog).",
        di: "-", do: "-", ai: "8 ch (16-bit)", ao: "-", comm: "Ethernet / USB",
        features: ["整體功能相容於 A-1819", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位和類比）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1819", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital and analog)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-8851", series: "A-88x",
        datasheet: "A-8851",
        image: "Html_Data/assets/A-8851.png",
        desc: "智慧型 Ethernet 數位輸入遠程模組（16DI）。整體功能相容於 A-1851、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart Ethernet Digital Input Remote Module (16DI). Fully compatible with A-1851, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "16 ch", do: "-", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["整體功能相容於 A-1851", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1851", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-8855", series: "A-88x",
        datasheet: "A-8855",
        image: "Html_Data/assets/A-8855.png",
        desc: "智慧型 Ethernet 數位遠程模組（8DI / 4DO）。整體功能相容於 A-1855、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart Ethernet Digital Remote I/O Module (8DI / 4DO). Fully compatible with A-1855, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "8 ch", do: "4 ch (Motor Driver)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["整體功能相容於 A-1855", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1855", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-8855S", series: "A-88x",
        datasheet: "A-8855S",
        image: "Html_Data/assets/A-8855S.png",
        desc: "智慧型 Ethernet 數位遠程模組（8DI / 4DO）。整體功能相容於 A-1855S、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart Ethernet Digital Remote I/O Module (8DI / 4DO). Fully compatible with A-1855S, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "8 ch", do: "4 ch (Source Transistor)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["整體功能相容於 A-1855S", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1855S", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-8860", series: "A-88x",
        datasheet: "A-8860",
        image: "Html_Data/assets/A-8860.png",
        desc: "智慧型 Ethernet 數位遠程模組（8DI / 4DO）。整體功能相容於 A-1860、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart Ethernet Digital Remote I/O Module (8DI / 4DO). Fully compatible with A-1860, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "8 ch", do: "4 ch (Power Relay)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["整體功能相容於 A-1860", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1860", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
    {
        model: "A-8869", series: "A-88x",
        datasheet: "A-8869",
        image: "Html_Data/assets/A-8869.png",
        desc: "智慧型 Ethernet 數位遠程模組（8DO）。整體功能相容於 A-1869、新介面可編程之監控軟體「Smart Utility」、編程輸入和輸出型態（含數位）。",
        desc_en: "Smart Ethernet Digital Output Remote Module (8DO). Fully compatible with A-1869, Programmable configuration & monitoring software \"Smart Utility\", Programmable input and output types (digital).",
        di: "-", do: "8 ch (Power Relay)", ai: "-", ao: "-", comm: "Ethernet / USB",
        features: ["整體功能相容於 A-1869", "新介面可編程之監控軟體「Smart Utility」", "編程輸入和輸出型態（含數位）", "編程計時器和計數器功能", "編程數位邏輯閘判斷功能", "編程四則運算、上下沿觸發功能"],
        features_en: ["Fully compatible with A-1869", "Programmable configuration & monitoring software \"Smart Utility\"", "Programmable input and output types (digital)", "Programmable timer and counter functions", "Programmable digital logic gate functions", "Programmable arithmetic operations and rising / falling edge triggers"],
        applications: [],
        documents: [],
        wiringImage: "",
        manualLink: "#"
    },
	// ===================== 控制器 (DCS/PLC) A-51x / A-52x / A-53x (自參考網站) =====================
    {
        model: "A-51x", series: "A-51x", type: "custom",
        image: "Html_Data/assets/controllers/A-5188D.jpg",
        desc: "A-51x 系列 RS-485 可程式自動化控制器：功能方塊 (FBD) + 階梯圖 (LD) 編輯，同時 4 軸控制，內建高速計數器、集成時鐘、兩組 RS-485 可連接分散式模組 (控制點數大於 10000 點)，支援 Modbus RTU/ASCII，可直接連接 ATP2 文本顯示器，並提供免費軟體 YottaEdit + YottaUtility。",
        desc_en: "A-51x series RS-485 programmable automation controllers: FBD + LD editing, 4-axis control, built-in high-speed counter and RTC, two RS-485 ports for distributed modules (>10000 points), Modbus RTU/ASCII, direct ATP2 text panel connection, free YottaEdit + YottaUtility software.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        features: ["功能方塊(FBD)+階梯圖編輯系統(LD)", "同時4軸控制,脈衝輸出達100KHz(總頻400KHZ)", "運轉中可快速編輯程式參數並儲存", "多組自動PI,可同時運算", "多國語言選單,自訂內容也可多國語言", "密碼/安全功能強化", "文本顯示器可預編兩種語言,更換語言無須重編寫程式", "內建高速計數器量測(250KHZ,總頻寬1000KHZ)", "內建集成時鐘/斷電保持,無須添購", "直接連接ATP2,無須編寫程式即可使用文本顯示器", "內建兩組RS-485,可連接分散式模組,控制點數大於10000點", "程式儲存卡(AMB128),具保護功能", "直接連接編碼器(2組硬體A-B相位)與感應器", "內建步進馬達驅動功能,可直接步進馬達,無需步進驅動器", "內建資料紀錄功能,使用標準MicroSD(CSV格式)", "文本顯示器多樣性顯示圖案,跑馬燈,長條圖,指示燈....", "104種功能方塊種類與97種階梯符號,軟體模擬功能", "具天文時鐘功能,免GPS可控制自動遮陽簾", "數位示波器功能,可即時監控變動量", "高階數學運算功能", "通訊支援 MODBUS RTU/ASCII + 任意格式", "功能方塊名稱定義與程式註解", "通訊速度可達921600 bps", "快速自訂真值表功能,免邏輯分解", "通訊可控制數量,時間等精細功能", "快速分解非線性方程式結果", "免費軟體 YottaEdit + YottaUtility", "支援OCP / OTP / UVLO", "內建電流/電壓/PT-100輸入,電流輸出"],
        features_en: ["Function Block Diagram (FBD) + Ladder Diagram (LD) editor", "4-axis simultaneous control, pulse output up to 100 kHz (400 kHz total)", "Edit and save program parameters while running", "Multiple auto-PI loops computed simultaneously", "Multi-language menus, custom content can be multilingual too", "Enhanced password / security functions", "Text panel can be pre-programmed in two languages, switch without re-programming", "Built-in high-speed counter (250 kHz, 1000 kHz total)", "Built-in RTC / power-off retention, nothing extra to buy", "Connect ATP2 text panel directly, no programming required", "Two built-in RS-485 ports for distributed modules, >10000 control points", "Program memory card (AMB128) with protection", "Direct encoder (2 hardware A-B phase) and sensor connection", "Built-in stepper motor driver, no external driver needed", "Built-in data logging to standard MicroSD (CSV)", "Rich text-panel graphics: marquee, bar graph, indicators...", "104 function block types and 97 ladder symbols, software simulation", "Astronomical clock, controls sun shades without GPS", "Digital oscilloscope function for real-time monitoring", "Advanced math functions", "Communication: MODBUS RTU/ASCII + free format", "Function block naming and program comments", "Communication speed up to 921600 bps", "Quick custom truth-table function, no logic decomposition", "Fine communication control of quantity, timing, etc.", "Fast solving of non-linear equations", "Free software YottaEdit + YottaUtility", "Supports OCP / OTP / UVLO", "Built-in current / voltage / PT-100 inputs and current output"],
        models: [{"name": "A-5188D", "image": "Html_Data/assets/controllers/A-5188D.jpg", "feature": "8DI / 4DO Relay Output, LCM 顯示", "feature_en": "8DI / 4DO Relay Output, LCM 顯示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5188", "image": "Html_Data/assets/controllers/A-5188.jpg", "feature": "8DI / 4DO Relay Output, LED 指示", "feature_en": "8DI / 4DO Relay Output, LED 指示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5188M", "image": "Html_Data/assets/controllers/A-5188M.jpg", "feature": "8DI / 4DO Relay Output, Micro-SD, LED 指示", "feature_en": "8DI / 4DO Relay Output, Micro-SD, LED 指示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5188D-T", "image": "Html_Data/assets/controllers/A-5188D-T.jpg", "feature": "8DI / 4DO Transistor Output, LCM 顯示", "feature_en": "8DI / 4DO Transistor Output, LCM 顯示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5188-T", "image": "Html_Data/assets/controllers/A-5188-T.jpg", "feature": "8DI / 4DO Transistor Output, LED 指示", "feature_en": "8DI / 4DO Transistor Output, LED 指示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5188MT", "image": "Html_Data/assets/controllers/A-5188MT.jpg", "feature": "8DI / 4DO Transistor Output, Micro-SD", "feature_en": "8DI / 4DO Transistor Output, Micro-SD", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5189D", "image": "Html_Data/assets/controllers/A-5189D.jpg", "feature": "4DI / 4AI / 4DO Relay Output, LCM 顯示", "feature_en": "4DI / 4AI / 4DO Relay Output, LCM 顯示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5189", "image": "Html_Data/assets/controllers/A-5189.jpg", "feature": "4DI / 4AI / 4DO Relay Output, LED 指示", "feature_en": "4DI / 4AI / 4DO Relay Output, LED 指示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5189M", "image": "Html_Data/assets/controllers/A-5189M.jpg", "feature": "4DI / 4AI / 4DO Relay Output, Micro-SD", "feature_en": "4DI / 4AI / 4DO Relay Output, Micro-SD", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5189D-T", "image": "Html_Data/assets/controllers/A-5189D-T.jpg", "feature": "4DI / 4AI / 4DO Transistor Output, LCM 顯示", "feature_en": "4DI / 4AI / 4DO Transistor Output, LCM 顯示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5189-T", "image": "Html_Data/assets/controllers/A-5189-T.jpg", "feature": "4DI / 4AI / 4DO Transistor Output, LED 指示", "feature_en": "4DI / 4AI / 4DO Transistor Output, LED 指示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5189MT", "image": "Html_Data/assets/controllers/A-5189MT.jpg", "feature": "4DI / 4AI / 4DO Transistor Output, Micro-SD", "feature_en": "4DI / 4AI / 4DO Transistor Output, Micro-SD", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5191", "image": "Html_Data/assets/controllers/A-5191.jpg", "feature": "16DI / 4AI / 10DO Relay Output, LED 指示", "feature_en": "16DI / 4AI / 10DO Relay Output, LED 指示", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5190D", "image": "Html_Data/assets/controllers/A-5190D.jpg", "feature": "2DI / 2DO (Transistor) / 2AI (0/4~20mA) / 2AI (PT-100) / 2AO (0/4~20mA), LCM 顯示", "feature_en": "2DI / 2DO (Transistor) / 2AI (0/4~20mA) / 2AI (PT-100) / 2AO (0/4~20mA), LCM 顯示", "serial": "RS-485*1, USB*1", "ethernet": "-", "isNew": false}, {"name": "A-5190", "image": "Html_Data/assets/controllers/A-5190.jpg", "feature": "2DI / 2DO (Transistor) / 2AI (0/4~20mA) / 2AI (PT-100) / 2AO (0/4~20mA)", "feature_en": "2DI / 2DO (Transistor) / 2AI (0/4~20mA) / 2AI (PT-100) / 2AO (0/4~20mA)", "serial": "RS-485*1, USB*1", "ethernet": "-", "isNew": false}],
        specGroups: [{"title": "A-5188D / A-5188 / A-5188M", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Inputs", "8*DI (Isolation), status low: <2VDC, status high: >4VDC"], ["Outputs", "4*Isolation (Relay)"], ["Continuous Current", "Relay: 5A (resistive load), 2A (inductive load)"], ["Output Operating Frequency", "Relay: 30Hz"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "USB*1, RS-485*2, RS-232*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "12 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"], ["Dimension (W x H x D)", "76.4 x 118.2 x 40.7 mm"], ["Communication Cable", "CAB-MINIUSB60 or RS-485 or RS-232"], ["Note", "*D = LCM Type / *M = Micro-SD Type"]]}, {"title": "A-5188D-T / A-5188-T / A-5188M-T", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Inputs", "8*DI (Isolation), status low: <2VDC, status high: >4VDC"], ["Outputs", "4*Isolation (Transistor)"], ["Continuous Current", "Transistor: 1.75A (OCP/OTP/UVLO)"], ["Output Operating Frequency", "Transistor: 100KHz"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "USB*1, RS-485*2, RS-232*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "12 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"], ["Dimension (W x H x D)", "76.4 x 118.2 x 40.7 mm"], ["Communication Cable", "CAB-MINIUSB60 or RS-485 or RS-232"]]}, {"title": "A-5189D / A-5189 / A-5189M", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Inputs", "4*DI (Isolation) + 4*AI (0~10VDC)"], ["Outputs", "4*Isolation (Relay)"], ["Continuous Current", "Relay: 5A (resistive load), 2A (inductive load)"], ["Output Operating Frequency", "Relay: 30Hz"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "USB*1, RS-485*2, RS-232*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "12 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"], ["Dimension (W x H x D)", "76.4 x 118.2 x 40.7 mm"]]}, {"title": "A-5189D-T / A-5189-T / A-5189M-T", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Inputs", "4*DI (Isolation) + 4*AI (0~10VDC)"], ["Outputs", "4*Isolation (Transistor)"], ["Continuous Current", "Transistor: 1.75A (OCP/OTP/UVLO)"], ["Output Operating Frequency", "Transistor: 100KHz"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "USB*1, RS-485*2, RS-232*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "12 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"], ["Dimension (W x H x D)", "76.4 x 118.2 x 40.7 mm"]]}, {"title": "A-5190D / A-5190 / A-5191", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Digital Inputs", "2*DI (Isolation)"], ["Analog Inputs", "2*Current (0/4~20mA) + 2*PT-100 (-50~+200°C, resolution 0.25°C)"], ["Digital Outputs", "2*Isolation (Transistor)"], ["Analog Outputs", "2*AO (0/4~20mA)"], ["Continuous Current", "Transistor: 10~35VDC / 200mA"], ["Output Operating Frequency", "Transistor: 50KHz"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "USB*1, RS-485*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "10 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"]]}],
        applications: [],
        documents: [
            { name: "A-51x 產品型錄 (PDF)", name_en: "A-51x Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/1B4y_PJi-9cadxgmC1gbZeF72lR1H0S17/view" },
            { name: "YottaEdit / 相關文件下載", name_en: "YottaEdit / related downloads", icon: "💾", link: "https://drive.google.com/file/d/1IbO8BhzMoS4N1Z_Yv-L66aJgDySTcFi7/view?usp=drive_link" },
            { name: "A-51x 詳細介紹 (舊版網頁)", name_en: "A-51x details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/a51_c.html" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-models",
                title: "型號一覽",
                title_en: "Models",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-51x 型號一覽</h3><img src="Html_Data/assets/controllers/A-51x_list.jpg" alt="A-51x list" class="scada-spec-img" style="margin-bottom:15px;"><div class="gw-models" data-models="1" data-layout="cards"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-51x Models</h3><img src="Html_Data/assets/controllers/A-51x_list.jpg" alt="A-51x list" class="scada-spec-img" style="margin-bottom:15px;"><div class="gw-models" data-models="1" data-layout="cards"></div>`
            },
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-51x 規格</h3><div class="spec-groups" data-spec-groups="1"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-51x Specifications</h3><div class="spec-groups" data-spec-groups="1"></div>`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
    {
        model: "A-52x", series: "A-52x", type: "custom",
        image: "Html_Data/assets/controllers/A-5288D.jpg",
        desc: "A-52x 系列 Wi-Fi 可程式自動化控制器：功能與 A-51x 相容並內建 2.4GHz Wi-Fi，可連接一般 Wi-Fi AP 與物聯網遠端遙控，支援 Modbus RTU/ASCII 與 Modbus over TCP/IP、UDP/IP，WPA2-PSK (AES) 加密，可設定成 Wi-Fi to Modbus 3-port Gateway / Serial Device Server，並提供免費 iOS / Android App WStation-Pro 即時監看與控制。",
        desc_en: "A-52x series Wi-Fi programmable automation controllers: A-51x compatible with built-in 2.4GHz Wi-Fi, connects to ordinary Wi-Fi APs and IoT for remote control, Modbus RTU/ASCII plus Modbus over TCP/IP and UDP/IP, WPA2-PSK (AES), configurable as Wi-Fi to Modbus 3-port gateway / serial device server, free WStation-Pro iOS / Android app.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        features: ["功能方塊(FBD)+階梯圖編輯系統(LD)", "同時4軸控制,脈衝輸出達100KHz(總頻寬400KHZ)", "運轉中可快速編輯程式參數並儲存", "多組自動PI,可同時運算", "多國語言選單,自訂內容也可多國語言", "密碼/安全功能強化", "文本顯示器可預編兩種語言,更換語言無須重編寫程式", "內建高速計數器量測(250KHZ,總頻寬1000KHZ)", "內建集成時鐘/斷電保持,無須添購", "程式相容A-51x,A-61x,A-62x系列,無縫整合", "直接連接ATP2,無須編寫程式即可使用文本顯示器", "內建兩組RS-485,可連接分散式模組,可控制點數大於10000點", "支援半橋直流馬達驅動", "直接連接編碼器(2組硬體A-B相位)與感應器", "內建步進馬達驅動功能,可直接外接步進馬達", "文本顯示器多樣性顯示圖案,跑馬燈,長條圖,指示燈....", "104種功能方塊種類與97種階梯符號,軟體模擬功能", "具天文時鐘功能,免GPS可控制自動遮陽簾", "連接ATP2具外部功能鍵與同時雙畫面顯示", "數位示波器功能,可即時監控變動量", "高階數學運算功能", "通訊支援 MODBUS RTU/ASCII + 任意格式", "功能方塊名稱定義與程式註解", "通訊速度可達921600 bps", "快速自訂真值表功能,免邏輯分解", "通訊可控制數量,時間等精細功能", "快速分解非線性方程式結果", "硬體亂數產生器", "免費軟體 YottaEdit + YottaUtility + WStation-Pro(App)", "免費iOS / Android APP WStation-Pro,可即時監看狀態與控制數位類比輸入", "可連接一般Wi-Fi AP,與物聯網銜接,可遠端遙控", "可連接一般Wi-Fi 擴展器,大幅增加訊號涵蓋範圍", "串口電路設計為全球獨家可同時與255組MODBUS裝置通訊", "標準2.4GHz IEEE 802.11 b/g (Wi-Fi)", "可使用市售一般WIFI網路卡下載與監控", "單一Wi-Fi控制器可同時與高達7組Wi-Fi裝置通訊", "支援Server/Station/Groups/Remote/Slave 模式", "所有同系列主機都可自由變換成受控端(遠程模組)", "支援完整MODBUS Over TCP/IP,MODBUS Over UDP/IP", "支援完整WPA2-PSK(AES)加密", "可設定成Wi-Fi to Modbus 3-port Gateways", "可設定成Wi-Fi to Modbus 3-port Serial Device Servers"],
        features_en: ["Function Block Diagram (FBD) + Ladder Diagram (LD) editor", "4-axis simultaneous control, pulse output up to 100 kHz (400 kHz total)", "Edit and save program parameters while running", "Multiple auto-PI loops computed simultaneously", "Multi-language menus, custom content can be multilingual too", "Enhanced password / security functions", "Text panel can be pre-programmed in two languages", "Built-in high-speed counter (250 kHz, 1000 kHz total)", "Built-in RTC / power-off retention", "Program compatible with A-51x, A-61x, A-62x series", "Connect ATP2 text panel directly, no programming required", "Two built-in RS-485 ports for distributed modules, >10000 control points", "Half-bridge DC motor drive support", "Direct encoder (2 hardware A-B phase) and sensor connection", "Built-in stepper motor driver", "Rich text-panel graphics: marquee, bar graph, indicators...", "104 function block types and 97 ladder symbols, software simulation", "Astronomical clock, controls sun shades without GPS", "ATP2 external function keys with dual-screen display", "Digital oscilloscope function", "Advanced math functions", "Communication: MODBUS RTU/ASCII + free format", "Function block naming and program comments", "Communication speed up to 921600 bps", "Quick custom truth-table function", "Fine communication control of quantity, timing, etc.", "Fast solving of non-linear equations", "Hardware random number generator", "Free software YottaEdit + YottaUtility + WStation-Pro (App)", "Free iOS / Android app WStation-Pro for real-time monitoring and control", "Connects to ordinary Wi-Fi APs and IoT for remote control", "Works with ordinary Wi-Fi extenders to enlarge coverage", "Unique serial design communicates with up to 255 MODBUS devices at once", "Standard 2.4 GHz IEEE 802.11 b/g (Wi-Fi)", "Download and monitor with any off-the-shelf Wi-Fi adapter", "One Wi-Fi controller talks to up to 7 Wi-Fi devices simultaneously", "Server / Station / Groups / Remote / Slave modes", "Any unit of the series can become a slave (remote module)", "Full MODBUS over TCP/IP and MODBUS over UDP/IP", "Full WPA2-PSK (AES) encryption", "Configurable as Wi-Fi to Modbus 3-port gateway", "Configurable as Wi-Fi to Modbus 3-port serial device server"],
        models: [{"name": "A-5288D", "image": "Html_Data/assets/controllers/A-5288D.jpg", "feature": "8DI / 4DO Relay Output, LCM 顯示, Wi-Fi", "feature_en": "8DI / 4DO Relay Output, LCM 顯示, Wi-Fi", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "Wi-Fi*1", "isNew": false}, {"name": "A-5288D-T", "image": "Html_Data/assets/controllers/A-5288D-T.jpg", "feature": "8DI / 4DO Transistor Output, LCM 顯示, Wi-Fi", "feature_en": "8DI / 4DO Transistor Output, LCM 顯示, Wi-Fi", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "Wi-Fi*1", "isNew": false}, {"name": "A-5289D", "image": "Html_Data/assets/controllers/A-5289D.jpg", "feature": "4DI / 4AI / 4DO Relay Output, LCM 顯示, Wi-Fi", "feature_en": "4DI / 4AI / 4DO Relay Output, LCM 顯示, Wi-Fi", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "Wi-Fi*1", "isNew": false}, {"name": "A-5289D-T", "image": "Html_Data/assets/controllers/A-5289D-T.jpg", "feature": "4DI / 4AI / 4DO Transistor Output, LCM 顯示, Wi-Fi", "feature_en": "4DI / 4AI / 4DO Transistor Output, LCM 顯示, Wi-Fi", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "Wi-Fi*1", "isNew": false}, {"name": "A-5290D", "image": "Html_Data/assets/controllers/A-5290D.jpg", "feature": "4AI (0/4~20mA*2 + PT-100/1000*2) / 2AO (0/4~20mA) / 2DI / 2DO (Source), LCM 顯示, Wi-Fi", "feature_en": "4AI (0/4~20mA*2 + PT-100/1000*2) / 2AO (0/4~20mA) / 2DI / 2DO (Source), LCM 顯示, Wi-Fi", "serial": "RS-485*1, USB*1", "ethernet": "Wi-Fi*1", "isNew": false}, {"name": "A-5292D", "image": "Html_Data/assets/controllers/A-5292D.jpg", "feature": "4AI (0/2~10V*2 + PT-100/1000*2) / 2AO (0/2~10V) / 2DI / 2DO (Source), LCM 顯示, Wi-Fi", "feature_en": "4AI (0/2~10V*2 + PT-100/1000*2) / 2AO (0/2~10V) / 2DI / 2DO (Source), LCM 顯示, Wi-Fi", "serial": "RS-485*1, USB*1", "ethernet": "Wi-Fi*1", "isNew": true}],
        specGroups: [{"title": "A-5288D / A-5289D", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Inputs", "A-5288D: 8*DI (Isolation)；A-5289D: 4*DI (Isolation) + 4*AI (0~10VDC)"], ["Outputs", "4*Isolation (Relay)"], ["Continuous Current", "Relay: 5A (resistive load), 2A (inductive load)"], ["Output Operating Frequency", "Relay: 30Hz"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "Wi-Fi*1, USB*1, RS-485*2, RS-232*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "12 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"], ["Dimension (W x H x D)", "76.4 x 118.2 x 40.7 mm"], ["Communication Cable", "CAB-MINIUSB60 or RS-485 or RS-232 or Wi-Fi"]]}, {"title": "A-5288D-T / A-5289D-T", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Inputs", "A-5288D-T: 8*DI (Isolation)；A-5289D-T: 4*DI (Isolation) + 4*AI (0~10VDC)"], ["Outputs", "4*Isolation (Transistor)"], ["Continuous Current", "Transistor: 1.75A (OCP/OTP/UVLO)"], ["Output Operating Frequency", "Transistor: 100KHz"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "Wi-Fi*1, USB*1, RS-485*2, RS-232*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "12 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"], ["Dimension (W x H x D)", "76.4 x 118.2 x 40.7 mm"]]}, {"title": "A-5290D / A-5292D", "rows": [["Operation Voltage", "10~30VDC / 24VDC"], ["Digital Inputs", "2*DI (Isolation)"], ["Analog Inputs", "A-5290D: 2*Current (0/4~20mA) + 2*PT-100/1000；A-5292D: 2*Voltage (0/2~10V) + 2*PT-100/1000"], ["Digital Outputs", "2*Isolation (Transistor, Source)"], ["Analog Outputs", "A-5290D: 2*AO (0/4~20mA)；A-5292D: 2*AO (0/2~10V)"], ["Continuous Current", "Transistor: 10~35VDC / 200mA"], ["Output Operating Frequency", "Transistor: 50KHz"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "Wi-Fi*1, USB*1, RS-485*1"], ["Communication Baud Rate", "2400~921600bps"], ["Degree Of Protection", "IP20"], ["Base Controller IOs", "10 IOs"], ["Installation", "35 mm DIN rail or Flush mounting"], ["Dimension (W x H x D)", "76.4 x 118.2 x 40.7 mm"]]}],
        applications: [],
        documents: [
            { name: "A-52x 產品型錄 (PDF)", name_en: "A-52x Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/13fNKcU0yUGDAEj7CAEsVE6BqhOUlf-v0/view?usp=drive_link" },
            { name: "YottaEdit / 相關文件下載", name_en: "YottaEdit / related downloads", icon: "💾", link: "https://drive.google.com/file/d/1IbO8BhzMoS4N1Z_Yv-L66aJgDySTcFi7/view?usp=drive_link" },
            { name: "A-52x 詳細介紹 (舊版網頁)", name_en: "A-52x details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/a52_c.html" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-models",
                title: "型號一覽",
                title_en: "Models",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-52x 型號一覽</h3><img src="Html_Data/assets/controllers/A-52x_list.png" alt="A-52x list" class="scada-spec-img" style="margin-bottom:15px;"><div class="gw-models" data-models="1" data-layout="cards"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-52x Models</h3><img src="Html_Data/assets/controllers/A-52x_list.png" alt="A-52x list" class="scada-spec-img" style="margin-bottom:15px;"><div class="gw-models" data-models="1" data-layout="cards"></div>`
            },
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-52x 規格</h3><div class="spec-groups" data-spec-groups="1"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-52x Specifications</h3><div class="spec-groups" data-spec-groups="1"></div>`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
    {
        model: "A-53x", series: "A-53x", type: "custom",
        image: "Html_Data/assets/controllers/A-5389.png",
        desc: "A-53x 系列乙太網路可程式自動化控制器 (新品)：功能方塊 (FBD) + 階梯圖 (LD) 編輯，內建 Ethernet (100M)、RS-485*2、RS-232 與 USB，支援 Modbus RTU/ASCII、Modbus TCP/IP、UDP/IP，可當 Master 或 Slave，可設定成 Ethernet to Modbus 3-port Gateway / Serial Device Server，支援 A-3290 雙向遙控器，並內建類比電壓輸入與類比電流輸出。",
        desc_en: "A-53x series Ethernet programmable automation controllers (new): FBD + LD editing, built-in Ethernet (100M), 2x RS-485, RS-232 and USB, Modbus RTU/ASCII, Modbus TCP/IP and UDP/IP, Master or Slave operation, configurable as Ethernet to Modbus 3-port gateway / serial device server, A-3290 remote support, built-in analog voltage inputs and current outputs.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        features: ["功能方塊(FBD)+階梯圖編輯系統(LD)", "同時4軸控制,脈衝輸出達100KHz(總頻寬400KHZ)", "運轉中可快速編輯程式參數並儲存", "多組自動PI,可同時運算", "多國語言選單,自訂內容也可多國語言", "密碼/安全功能強化", "文本顯示器可預編兩種語言,更換語言無須重編寫程式", "內建高速計數器量測(250KHZ,總頻寬1000KHZ)", "內建集成時鐘/斷電保持,無須添購", "程式相容A-61x,A-52x,A-62x系列,無縫整合", "直接連接ATP2,無須編寫程式即可使用文本顯示器", "內建兩組RS-485,可連接分散式模組,控制點數大於10000點", "直接連接編碼器(2組硬體A-B相位)與感應器", "內建步進馬達驅動功能,可直接步進馬達,無需步進驅動器", "內建資料紀錄功能,使用標準MicroSD(CSV格式)", "文本顯示器多樣性顯示圖案,跑馬燈,長條圖,指示燈....", "116種功能方塊種類與111種階梯符號,軟體模擬功能", "具天文時鐘功能,免GPS可控制自動遮陽簾", "連接ATP2具外部功能鍵與同時雙畫面顯示", "數位示波器功能,可即時監控變動量", "高階數學運算功能", "通訊支援 MODBUS RTU/ASCII + 任意格式", "功能方塊名稱定義與程式註解", "通訊速度可達921600 bps", "快速自訂真值表功能,免邏輯分解", "通訊可控制數量,時間等精細功能", "快速分解非線性方程式結果", "硬體亂數產生器", "免費軟體 YottaEdit + YottaUtility", "支援A-3290雙向遙控器", "可連接一般Wi-Fi AP，與物聯網銜接，可遠端遙控", "可當Master，也可當Slave", "可設定成 Ethernet To Modbus 3-port Gateways", "可設定成 Ethernet To Modbus 3-port Serial Device Servers", "內建類比電壓輸入，類比電流輸出"],
        features_en: ["Function Block Diagram (FBD) + Ladder Diagram (LD) editor", "4-axis simultaneous control, pulse output up to 100 kHz (400 kHz total)", "Edit and save program parameters while running", "Multiple auto-PI loops computed simultaneously", "Multi-language menus", "Enhanced password / security functions", "Text panel can be pre-programmed in two languages", "Built-in high-speed counter (250 kHz, 1000 kHz total)", "Built-in RTC / power-off retention", "Program compatible with A-61x, A-52x, A-62x series", "Connect ATP2 text panel directly, no programming required", "Two built-in RS-485 ports for distributed modules, >10000 control points", "Direct encoder (2 hardware A-B phase) and sensor connection", "Built-in stepper motor driver, no external driver needed", "Built-in data logging to standard MicroSD (CSV)", "Rich text-panel graphics: marquee, bar graph, indicators...", "116 function block types and 111 ladder symbols, software simulation", "Astronomical clock, controls sun shades without GPS", "ATP2 external function keys with dual-screen display", "Digital oscilloscope function", "Advanced math functions", "Communication: MODBUS RTU/ASCII + free format", "Function block naming and program comments", "Communication speed up to 921600 bps", "Quick custom truth-table function", "Fine communication control of quantity, timing, etc.", "Fast solving of non-linear equations", "Hardware random number generator", "Free software YottaEdit + YottaUtility", "Supports A-3290 two-way remote controller", "Connects to ordinary Wi-Fi APs and IoT for remote control", "Works as Master or Slave", "Configurable as Ethernet to Modbus 3-port gateway", "Configurable as Ethernet to Modbus 3-port serial device server", "Built-in analog voltage inputs and analog current outputs"],
        models: [{"name": "A-5389", "image": "Html_Data/assets/controllers/A-5389.png", "feature": "14DI / 8DO Relay Output / 4AI (0~10V) / 2AO (0/4~20mA), Micro-SD", "feature_en": "14DI / 8DO Relay Output / 4AI (0~10V) / 2AO (0/4~20mA), Micro-SD", "serial": "RS-232*1, RS-485*2, USB*1", "ethernet": "Ethernet (100M)*1", "isNew": true}, {"name": "A-5388", "image": "Html_Data/assets/controllers/A-5388.png", "feature": "6DI / 4DO Relay Output", "feature_en": "6DI / 4DO Relay Output", "serial": "RS-485*1, USB*1", "ethernet": "Ethernet (100M)*1", "isNew": true}],
        specGroups: [{"title": "A-5389", "rows": [["Operation Voltage", "10~30VDC / 24VAC"], ["Digital Inputs", "14*DI (Isolation), status low: <3.9VDC, status high: >4VDC"], ["Digital Outputs", "8*Isolation (Relay)"], ["Continuous Current", "Relay: 5A (resistive load), 2A (inductive load)"], ["Analog Inputs", "4*AI (0~10VDC)"], ["Analog Outputs", "2*AO (0/4~20mA)"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "USB*1, RS-485*2, RS-232*1, Ethernet (100M)"], ["Degree Of Protection", "IP20"], ["Memory card", "Micro SD"], ["Base Controller IOs", "28 AIOs"], ["Installation", "35 mm DIN rail or Flush mounting"]]}, {"title": "A-5388", "rows": [["Operation Voltage", "10~30VDC / 24VAC"], ["Digital Inputs", "6*DI (Isolation), status low: <3.9VDC, status high: >4VDC"], ["Digital Outputs", "4*Isolation (Relay)"], ["Continuous Current", "Relay: 5A (resistive load), 2A (inductive load)"], ["Input Operating Frequency", "250KHz (Total 1000KHz)"], ["RTC / Hold During Power Off", "Yes"], ["Operation Temperature", "-20 to +75 °C"], ["Communication Ports", "USB*1, RS-485*2, RS-232*1, Ethernet (100M)"], ["Degree Of Protection", "IP20"], ["Installation", "35 mm DIN rail or Flush mounting"]]}],
        applications: [],
        documents: [
            { name: "A-5389 產品型錄 (PDF)", name_en: "A-5389 Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/1rCItDAPZcuK2phT4mryyXZxIM3BhiA5U/view?usp=drive_link" },
            { name: "A-5388 產品型錄 (PDF)", name_en: "A-5388 Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/1DbDzthPWRREjT4A9la-5Xyn8_6Lnt7lV/view?usp=drive_link" },
            { name: "YottaEdit / 相關文件下載", name_en: "YottaEdit / related downloads", icon: "💾", link: "https://drive.google.com/file/d/1IbO8BhzMoS4N1Z_Yv-L66aJgDySTcFi7/view?usp=drive_link" },
            { name: "A-53x 更多資料 (Google Drive 資料夾)", name_en: "A-53x more info (Google Drive folder)", icon: "📁", link: "https://drive.google.com/drive/folders/10Los-Q_k922etBaysvYyqgTzpFsiP6Nq?usp=drive_link" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-models",
                title: "型號一覽",
                title_en: "Models",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-53x 型號一覽</h3><img src="Html_Data/assets/controllers/A-53x_list.png" alt="A-53x list" class="scada-spec-img" style="margin-bottom:15px;"><div class="gw-models" data-models="1" data-layout="cards"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-53x Models</h3><img src="Html_Data/assets/controllers/A-53x_list.png" alt="A-53x list" class="scada-spec-img" style="margin-bottom:15px;"><div class="gw-models" data-models="1" data-layout="cards"></div>`
            },
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-53x 規格</h3><div class="spec-groups" data-spec-groups="1"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-53x Specifications</h3><div class="spec-groups" data-spec-groups="1"></div>`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
	// ===================== 計時器 / 計數器 / 轉速計 (自參考網站) =====================
    {
        model: "TC-PRO-2400", series: "TC-PRO-2400", type: "custom",
        image: "Html_Data/assets/misc/TC-PRO-2400.jpg",
        desc: "8 位數高解析度 LCD (8mm) 電池式計時器 / 計數器 / 頻率計 / 轉速計，25 種功能 (15 種計時、10 種計數)，手動與外部歸零，DC 3V 電池壽命 2 年以上，前面板 IP66。",
        desc_en: "Battery-powered timer / counter / frequency meter / tachometer with 8-digit high-resolution LCD (8mm), 25 functions (15 timer, 10 counter), manual and external reset, DC 3V battery life over 2 years, IP66 front panel.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        specs: [{"label": "尺寸", "label_en": "Size", "value": "48 x 24 x 45.7 mm (開孔 45 x 22 mm)", "value_en": "48 x 24 x 45.7 mm (cut-out 45 x 22 mm)"}, {"label": "計時 / 計數範圍", "label_en": "Timer / Counter range", "value": "0 ~ 99999999", "value_en": "0 ~ 99999999"}, {"label": "響應頻率", "label_en": "Response frequency", "value": "2.5Hz ~ 5000Hz", "value_en": "2.5Hz ~ 5000Hz"}, {"label": "RPM 範圍", "label_en": "RPM range", "value": "150 ~ 300000 rpm", "value_en": "150 ~ 300000 rpm"}, {"label": "電源", "label_en": "Power supply", "value": "DC 3V 電池 (壽命 > 2 年)", "value_en": "DC 3V batteries (> 2 years)"}, {"label": "工作溫度", "label_en": "Operation temperature", "value": "-10 ~ 55 °C", "value_en": "-10 ~ 55 °C"}, {"label": "防護等級", "label_en": "Protection", "value": "前面板 IP66 / 後面板 IP20", "value_en": "Front IP66 / rear IP20"}],
        features: ["8-digit high resolution LCD (8mm high)", "Manual reset & external reset", "25 functions (15 timer functions, 10 counter functions, frequency meter & tachometer)", "DC 3V batteries, life > 2 years", "Front panel IP66, size 48 x 24 x 45.7 mm"],
        features_en: ["8-digit high resolution LCD (8mm high)", "Manual reset & external reset", "25 functions (15 timer functions, 10 counter functions, frequency meter & tachometer)", "DC 3V batteries, life > 2 years", "Front panel IP66, size 48 x 24 x 45.7 mm"],
        applications: [],
        documents: [
            { name: "TC-PRO-2400 產品型錄 (PDF)", name_en: "TC-PRO-2400 Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/17QDoaM4uTlfTD0RSj8gDBHSOR-jMzhn8/view?usp=drive_link" },
            { name: "TC-PRO-2400 詳細介紹 (舊版網頁)", name_en: "TC-PRO-2400 details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/tcp2400.html" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">TC-PRO-2400 規格</h3><p style="color: var(--text-light); margin-bottom: 15px;">點擊圖片可放大檢視。</p><img src="Html_Data/assets/misc/TC-PRO-2400_spec.jpg" alt="TC-PRO-2400 spec" class="scada-spec-img">`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">TC-PRO-2400 Specifications</h3><p style="color: var(--text-light); margin-bottom: 15px;">Click the image to enlarge.</p><img src="Html_Data/assets/misc/TC-PRO-2400_spec.jpg" alt="TC-PRO-2400 spec" class="scada-spec-img">`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
    {
        model: "TC-PRO-482x/483x", series: "TC-PRO-48x", type: "custom",
        image: "Html_Data/assets/misc/TC-PRO-48x.jpg",
        desc: "TC-Pro482 / TC-Pro483 系列數位計時器 / 計數器 / 轉速計：背光 LCD 高可視性顯示，支援計時、雙計時、二段計時、一段/二段計數、總量計數、批次計數、雙計數、轉速計等組態，RS-232/485/422 介面支援 Modbus 通訊，可連接 PC / HMI / PLC / DCS，免費軟體 TC-SOFT。",
        desc_en: "TC-Pro482 / TC-Pro483 digital timer / counter / tachometer: highly visible backlit LCD, timer, dual timer, 2-stage timer, 1/2-stage counter, total counter, batch counter, dual counter and tachometer configurations, RS-232/485/422 with Modbus for PC / HMI / PLC / DCS, free TC-SOFT software.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        specs: [{"label": "型式", "label_en": "Type", "value": "TC-Pro482 / TC-Pro483 數位計時器 / 計數器 / 轉速計", "value_en": "TC-Pro482 / TC-Pro483 digital timer / counter / tachometer"}, {"label": "工作電壓", "label_en": "Operating voltage", "value": "100~240VAC (50/60Hz), 24VDC", "value_en": "100~240VAC (50/60Hz), 24VDC"}, {"label": "最高計數速度", "label_en": "Max. counter speed", "value": "482: 30Hz 或 5KHz；483: 30Hz / 1KHz / 5KHz (轉速計 10KHz)", "value_en": "482: 30Hz or 5KHz; 483: 30Hz / 1KHz / 5KHz (10KHz tachometer)"}, {"label": "通訊介面", "label_en": "Interface", "value": "RS-232 / 485 / 422 (Modbus)", "value_en": "RS-232 / 485 / 422 (Modbus)"}, {"label": "控制輸出", "label_en": "Control output", "value": "Relay 5A @ 250VAC；Transistor NPN open collector 100mA @ 30VDC", "value_en": "Relay 5A @ 250VAC; Transistor NPN open collector 100mA @ 30VDC"}, {"label": "安裝", "label_en": "Installation", "value": "DIN rail 或嵌入式", "value_en": "DIN rail or flush mounting"}],
        features: ["Highly visible display with backlit LCD", "Conform to the key design of ergonomics", "Five key protection modes: KP-1~5", "EEPROM (overwrites: 100,000 times min.)", "12VDC external supply power", "Applied to connect PC/HMI/PLC/DCS", "Free PC software \"TC-SOFT\"", "Support Modbus Protocol", "Support RS-232/485/422"],
        features_en: ["Highly visible display with backlit LCD", "Conform to the key design of ergonomics", "Five key protection modes: KP-1~5", "EEPROM (overwrites: 100,000 times min.)", "12VDC external supply power", "Applied to connect PC/HMI/PLC/DCS", "Free PC software \"TC-SOFT\"", "Support Modbus Protocol", "Support RS-232/485/422"],
        applications: [],
        documents: [
            { name: "TC-PRO-482x/483x 產品型錄 (PDF)", name_en: "TC-PRO-482x/483x Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/18_Gp_g7FsI8UY2Lp_sXjLiczgA9o5XxT/view?usp=drive_link" },
            { name: "TC-SOFT 軟體 / 手冊下載", name_en: "TC-SOFT software / manual download", icon: "💾", link: "https://drive.google.com/file/d/1J1V7WDQWcze0OtAJjuSTsRqkzLkpg_Mj/view?usp=drive_link" },
            { name: "TC-PRO-48x 詳細介紹 (舊版網頁)", name_en: "TC-PRO-48x details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/tcp48x.html" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">TC-PRO-482x/483x 規格</h3><p style="color: var(--text-light); margin-bottom: 15px;">點擊圖片可放大檢視。</p><img src="Html_Data/assets/misc/TC-PRO-48x_spec.jpg" alt="TC-PRO-482x/483x spec" class="scada-spec-img">`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">TC-PRO-482x/483x Specifications</h3><p style="color: var(--text-light); margin-bottom: 15px;">Click the image to enlarge.</p><img src="Html_Data/assets/misc/TC-PRO-48x_spec.jpg" alt="TC-PRO-482x/483x spec" class="scada-spec-img">`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
    {
        model: "TC-PRO-4848x", series: "TC-PRO-4848x", type: "custom",
        image: "Html_Data/assets/misc/TC-PRO-48x.jpg",
        desc: "TC-PRO-4848x 週計時器 (2 組設定)：BSC / ADV 兩種版本，兩組獨立輸出迴路，20 組作業時間，循環與脈衝動作、臨時假日設定、夏令時間調整、手動強制輸出、按鍵保護，資料保存 5 年以上，支援 Modbus 通訊與免費軟體 Yotta Utility。",
        desc_en: "TC-PRO-4848x weekly timer (2 settings): BSC / ADV versions, two independent output circuits, 20 banks of operation times, cyclic and pulse operation, temporary holiday setting, summer-time adjustment, manual override, key protection, data retention over 5 years, Modbus support and free Yotta Utility software.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        features: ["BSC and ADV for selection", "Two independent output circuits", "20 banks (groups) of operation times", "Cyclic operation and pulse operation", "Temporary holiday settings", "Summer time adjustment", "Manual operation to control output ON/OFF", "Override and automatic return function", "Key protection function", "Data information reserved > five years", "Support Modbus Protocol", "Free PC software \"Yotta Utility\""],
        features_en: ["BSC and ADV for selection", "Two independent output circuits", "20 banks (groups) of operation times", "Cyclic operation and pulse operation", "Temporary holiday settings", "Summer time adjustment", "Manual operation to control output ON/OFF", "Override and automatic return function", "Key protection function", "Data information reserved > five years", "Support Modbus Protocol", "Free PC software \"Yotta Utility\""],
        applications: [],
        documents: [
            { name: "TC-PRO-4848x 產品型錄 (PDF)", name_en: "TC-PRO-4848x Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/12h0cE8IkdVy6mzgc9wAovnlmZb5b9j2h/view?usp=drive_link" },
            { name: "TC-PRO-4848x 詳細介紹 (舊版網頁)", name_en: "TC-PRO-4848x details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/ts48.html" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">TC-PRO-4848x 規格</h3><p style="color: var(--text-light); margin-bottom: 15px;">點擊圖片可放大檢視。</p><img src="Html_Data/assets/misc/TC-PRO-4848x_spec.jpg" alt="TC-PRO-4848x spec" class="scada-spec-img">`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">TC-PRO-4848x Specifications</h3><p style="color: var(--text-light); margin-bottom: 15px;">Click the image to enlarge.</p><img src="Html_Data/assets/misc/TC-PRO-4848x_spec.jpg" alt="TC-PRO-4848x spec" class="scada-spec-img">`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
	// ===================== 文本顯示器 ATP2 (自單頁說明書) =====================
    {
        model: "ATP2", series: "ATP2", type: "custom",
        datasheet: "ATP2",
        image: "Html_Data/assets/misc/ATP2.png",
        desc: "可程式自動化控制專用文本顯示器。可用於 A-51x/A-52x/A-61x/A-62x 系列可程式自動化控制器、即插即用，免開發程式、多國語言設定與顯示。",
        desc_en: "Text Panel for Programmable Automation Controllers. For A-51x / A-52x / A-61x / A-62x series programmable automation controllers, Plug and play, no programming required, Multi-language configuration and display.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        specs: [{"label": "適用控制器", "label_en": "Compatible controllers", "value": "A-51x / A-52x / A-61x / A-62x 系列", "value_en": "A-51x / A-52x / A-61x / A-62x series"}, {"label": "通訊介面", "label_en": "Interface", "value": "RS-485", "value_en": "RS-485"}],
        features: ["可用於 A-51x/A-52x/A-61x/A-62x 系列可程式自動化控制器", "即插即用，免開發程式", "多國語言設定與顯示", "運轉中可快速編輯程式參數並儲存", "密碼/安全功能強化", "文本顯示器多樣性顯示圖案，跑馬燈、長條圖、指示燈…", "具外部功能鍵與同時雙畫面顯示", "具數位示波器功能可同時追蹤多組類比數值"],
        features_en: ["For A-51x / A-52x / A-61x / A-62x series programmable automation controllers", "Plug and play, no programming required", "Multi-language configuration and display", "Program parameters can be edited and saved while running", "Enhanced password and security functions", "Varied display objects — marquee text, bar graphs, indicators and more", "External function keys with simultaneous dual-screen display", "Digital oscilloscope function tracks several analog values at once"],
        applications: [],
        documents: [

        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
	// ===================== 配件：ASPS 電源、Wi-Fi 雙向遙控器 (自參考網站 / 單頁說明書) =====================
    {
        model: "ASPS", series: "ASPS", type: "custom",
        image: "Html_Data/assets/misc/ASPS.jpg",
        desc: "ASPS 導軌式電源供應器：輸出 24VDC (2A)，全範圍 AC 輸入，短路 / 過電壓保護，自然對流散熱，內建 DC OK 訊號與電源 LED 指示，100% 滿載測試。",
        desc_en: "ASPS DIN-rail power supply: 24VDC (2A) output, universal full-range AC input, short-circuit / over-voltage protection, free-air convection cooling, built-in DC OK signal and power LED, 100% full-load tested.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        features: ["ASPS use for output 24VDC (2A)", "Universal AC input / full range", "Protections: short circuit / over voltage", "Cooling by free air convection", "Built-in DC OK active signal", "LED indicator for power on", "100% full load test"],
        features_en: ["ASPS use for output 24VDC (2A)", "Universal AC input / full range", "Protections: short circuit / over voltage", "Cooling by free air convection", "Built-in DC OK active signal", "LED indicator for power on", "100% full load test"],
        applications: [],
        documents: [
            { name: "ASPS 產品型錄 (PDF)", name_en: "ASPS Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/1A_xTa4fLVf2XNjBbNhZFPWlPL_wbQo_g/view?usp=drive_link" },
            { name: "ASPS 詳細介紹 (舊版網頁)", name_en: "ASPS details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/asps.html" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">ASPS 規格</h3><p style="color: var(--text-light); margin-bottom: 15px;">點擊圖片可放大檢視。</p><img src="Html_Data/assets/misc/ASPS_spec.jpg" alt="ASPS spec" class="scada-spec-img">`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">ASPS Specifications</h3><p style="color: var(--text-light); margin-bottom: 15px;">Click the image to enlarge.</p><img src="Html_Data/assets/misc/ASPS_spec.jpg" alt="ASPS spec" class="scada-spec-img">`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
    {
        model: "A-3288/A-3289", series: "A-3288", type: "custom",
        image: "Html_Data/assets/misc/A-3288.png",
        desc: "Wi-Fi 雙向通訊遙控器 (A-3288 附 1.8\" 液晶顯示屏、9 個功能鍵；A-3289 6 個功能鍵)，可用於 A-52x 系列可程式自動化控制器，開機即用免開發程式，整機 IP66，標準 2.4GHz IEEE 802.11 b/g，WPA2-PSK (AES) 加密，7 組遙控器可同時對應單一控制器。",
        desc_en: "Wi-Fi two-way remote controllers (A-3288 with 1.8\" LCD and 9 function keys; A-3289 with 6 keys) for A-52x programmable automation controllers. Ready to use without programming, IP66, standard 2.4GHz IEEE 802.11 b/g, WPA2-PSK (AES) encryption, up to 7 remotes per controller.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        features: ["可用於A-52x系列可程式自動化控制器", "開機即用,免開發程式", "多國語言設定與顯示", "整機IP66保護,應用面更廣", "遙控器顯示屏可支援多樣性顯示圖案,跑馬燈,長條圖,指示燈", "具外部功能鍵與同時雙畫面顯示", "具數位示波器功能可同時追蹤多組類比數值", "標準2.4GHz IEEE 802.11 b/g (Wi-Fi),各國都可使用", "螢幕解析度:96x64 像素", "資料傳送WPA2-PSK (AES)加密,防護嚴密", "可7組獨立遙控器同時對應單一組控制器", "雙向通訊,可由遙控器的顯示屏了解即時狀況", "可多頻道多分群同時使用,無一般ID組數限制", "可調整Wi-Fi發射功率"],
        features_en: ["For A-52x series programmable automation controllers", "Ready to use, no programming", "Multi-language configuration and display", "IP66 enclosure", "Display supports marquee, bar graph, indicators...", "External function keys with dual-screen display", "Digital oscilloscope tracks multiple analog values", "Standard 2.4GHz IEEE 802.11 b/g (Wi-Fi)", "Screen resolution 96 x 64 pixels", "WPA2-PSK (AES) encrypted transmission", "Up to 7 remotes per controller", "Two-way communication with live status on the display", "Multi-channel, multi-group, no ID limit", "Adjustable Wi-Fi TX power"],
        applications: [],
        documents: [
            { name: "A-3288 快速手冊 (PDF)", name_en: "A-3288 Quick Manual (PDF)", icon: "📄", link: "http://www.yottacontrol.com/new2019/old/download/3288_QM.pdf" },
            { name: "A-3288 / A-3289 產品型錄 (PDF)", name_en: "A-3288 / A-3289 Catalog (PDF)", icon: "📄", link: "https://drive.google.com/file/d/16cXdSY73bgtiRWPeEqPMR2v3eT-YxGH4/view?usp=drive_link" },
            { name: "A-3288 詳細介紹 (舊版網頁)", name_en: "A-3288 details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/3288_c.html" }
        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-spec",
                title: "產品規格",
                title_en: "Specifications",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-3288/A-3289 規格</h3><p style="color: var(--text-light); margin-bottom: 15px;">點擊圖片可放大檢視。</p><img src="Html_Data/assets/misc/A-3288_spec.jpg" alt="A-3288/A-3289 spec" class="scada-spec-img">`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-3288/A-3289 Specifications</h3><p style="color: var(--text-light); margin-bottom: 15px;">Click the image to enlarge.</p><img src="Html_Data/assets/misc/A-3288_spec.jpg" alt="A-3288/A-3289 spec" class="scada-spec-img">`
            },
            {
                id: "tab-photos",
                title: "產品照片",
                title_en: "Photos",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-3288 / A-3289</h3><div class="scada-btn-row"><div style="text-align:center"><img src="Html_Data/assets/misc/A-3288.png" alt="A-3288" class="scada-spec-img" style="width:260px"><div>A-3288</div></div><div style="text-align:center"><img src="Html_Data/assets/misc/A-3289.png" alt="A-3289" class="scada-spec-img" style="width:260px"><div>A-3289</div></div></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">A-3288 / A-3289</h3><div class="scada-btn-row"><div style="text-align:center"><img src="Html_Data/assets/misc/A-3288.png" alt="A-3288" class="scada-spec-img" style="width:260px"><div>A-3288</div></div><div style="text-align:center"><img src="Html_Data/assets/misc/A-3289.png" alt="A-3289" class="scada-spec-img" style="width:260px"><div>A-3289</div></div></div>`
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
    {
        model: "A-3290", series: "A-3290", type: "custom",
        datasheet: "A-3290",
        image: "Html_Data/assets/misc/A-3290.png",
        desc: "Wi-Fi 雙向遙控器（7 功能鍵）。可用於 A-53x 系列乙太網路型控制器（需有無線 AP 裝置）、開機即用，免開發程式、多國語言設定與顯示。",
        desc_en: "Wi-Fi Two-Way Remote Controller (7 function keys). For A-53x series Ethernet controllers (wireless AP required), Ready to use out of the box, no programming required, Multi-language configuration and display.",
        di: "-", do: "-", ai: "-", ao: "-", comm: "-",
        specs: [{"label": "適用產品", "label_en": "Compatible products", "value": "A-53x 系列乙太網路控制器、A-12x / A-18x 系列模組 (需搭配無線 AP)", "value_en": "A-53x Ethernet controllers, A-12x / A-18x modules (wireless AP required)"}, {"label": "無線規格", "label_en": "Wireless", "value": "2.4GHz IEEE 802.11 b/g, WPA2-PSK (AES)", "value_en": "2.4GHz IEEE 802.11 b/g, WPA2-PSK (AES)"}, {"label": "防護等級", "label_en": "Protection", "value": "IP66", "value_en": "IP66"}],
        features: ["可用於 A-53x 系列乙太網路型控制器（需有無線 AP 裝置）", "開機即用，免開發程式", "多國語言設定與顯示", "整機 IP66 保護，應用面更廣", "具外部功能鍵與同時雙畫面顯示", "標準 2.4GHz IEEE 802.11 b/g (Wi-Fi)，各國都可使用", "雙看門狗計時器", "資料傳送 WPA2-PSK(AES) 加密，防護嚴密", "可多頻道多分群同時使用，無一般 ID 組數限制", "功能鍵數量：7 個"],
        features_en: ["For A-53x series Ethernet controllers (wireless AP required)", "Ready to use out of the box, no programming required", "Multi-language configuration and display", "IP66 rated enclosure for a wider range of applications", "External function keys with simultaneous dual-screen display", "Standard 2.4 GHz IEEE 802.11 b/g (Wi-Fi), usable worldwide", "Dual watchdog timers", "WPA2-PSK (AES) encrypted data transmission", "Multi-channel, multi-group operation with no conventional ID-count limit", "7 function keys"],
        applications: [],
        documents: [

        ],
        wiringImage: "",
        manualLink: "#",
        tabs: [
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    },
    { 
        model: "A-15x", series: "A-15x", 
        datasheet: ["A-1520", "A-1520U", "A-1521", "A-1521U", "A-1571U"],   // 單頁說明書資料夾名稱 (Html_Data/Manuals/datasheets/<名稱>/)
        image: "Html_Data/assets/A-15x.jpg", 
        di: "-", do: "-", ai: "-", ao: "-", comm: "RS-232 / RS-485 / RS-422 / USB",
        desc: "A-15x 系列是有線通訊轉換器，提供多種介面轉換選項（如 USB 轉 RS-485），具備 3000VDC 隔離保護與 ESD 保護，支援 DIN Rail 與壁掛安裝。",
        desc_en: "A-15x series are wired communication converters providing multiple interface options (e.g., USB to RS-485) with 3000VDC isolation and ESD protection. Supports DIN Rail and wall mounting.",
        features: ["自動波特率偵測 (300~115200bps)", "3000VDC 隔離保護", "ESD 保護", "無需外部供電 (USB 型號)"],
        features_en: ["Auto Tuner baud rate, 300~115200bps", "3000VDC isolation protection", "ESD protection", "No external power supply (USB type)"],
        applications: [],
        wiringImage: "",
        manualLink: "https://www.yottacontrol.com.tw/h/ServiceDetail?key=z59j7&set=7&cont=7384"
    },
    { 
        model: "A-3450", series: "A-3450", type: "custom",
        image: "Html_Data/assets/A-3450.jpg", 
        desc: "2.4G 無線通訊轉換器",
        desc_en: "2.4G Wireless Communication Converter",
        specs: [
            { label: "工作電壓", label_en: "Operation Voltage", value: "10~30VDC / 24VAC", value_en: "10~30VDC / 24VAC" },
            { label: "最大裝置數", label_en: "Max devices", value: "256 台 (不含中繼器)", value_en: "256 devices (without repeater)" },
            { label: "頻率範圍", label_en: "Frequency range", value: "2400 ~ 2483.5 MHz (RF Data Rate 250K)", value_en: "2400 ~ 2483.5 MHz (RF data rate 250K)" },
            { label: "介面", label_en: "Interface", value: "RS-232 / RS-485 / RS-422 (13-pin 可拆端子台)", value_en: "RS-232 / RS-485 / RS-422 (removable 13-pin terminal block)" },
            { label: "RF 設定", label_en: "RF settings", value: "Groups 0~65535, ID 0~65535, TX Power 0~6, Channel 0~200", value_en: "Groups 0~65535, ID 0~65535, TX power 0~6, channel 0~200" },
            { label: "工作溫度", label_en: "Operation temperature", value: "-20 ~ +75 °C", value_en: "-20 ~ +75 °C" },
            { label: "尺寸 / 安裝", label_en: "Dimension / Installation", value: "76.4 x 118.2 x 40.7 mm, 35mm DIN rail 或嵌入式", value_en: "76.4 x 118.2 x 40.7 mm, 35mm DIN rail or flush mounting" }
        ],
        documents: [
            { name: "A-3450 產品規格書 (PDF)", name_en: "A-3450 Datasheet (PDF)", icon: "📄", link: "http://www.yottacontrol.com/download/3450_E.pdf" },
            { name: "A-3450 詳細介紹 (舊版網頁)", name_en: "A-3450 details (legacy page)", icon: "🔗", link: "http://www.yottacontrol.com/new2019/old/3450.html" }
        ],
        features: [
            "視距傳輸距離可達100 米",
            "提供面向位元組協定數據適應各種用戶協定",
            "可以應用於點對點，點對多點和多點對點的通訊組合方法",
            "自動過濾傳訊中的雜訊",
            "高效糾正編碼技術，抗干擾數據",
            "2.4GHz ISM頻率範圍，無需申請頻段",
            "配備50 ohm SMA天線基座，提供多種天線選擇",
            "同時提供RS-232 / RS-485 / RS-422介面接口",
            "有效速度300〜115200bps"
        ],
        tabs: [
            {
                id: "tab-overview",
                title: "產品總覽",
                title_en: "Overview",
                content: `
                    <div style="font-size: 16px; line-height: 1.8; color: var(--text-main); margin-bottom: 30px;">
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※視距傳輸距離可達100 米</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※提供面向位元組協定數據適應各種用戶協定</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※可以應用於點對點，點對多點和多點對點的通訊組合方法</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※自動過濾傳訊中的雜訊</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※高效糾正編碼技術，抗干擾數據</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※2.4GHz ISM頻率範圍，無需申請頻段</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※配備50 ohm SMA天線基座，提供多種天線選擇</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※同時提供RS-232 / RS-485 / RS-422介面接口</span></span></div>
                        <div><span style="color:#000000"><span style="font-family:Tahoma,Geneva,sans-serif">※有效速度300〜115200bps</span></span></div>
                    </div>

                    <p><span style="font-size:18px"><span style="color:#ffffff"><span style="background-color:#8cc63d; padding: 3px 10px;">Specifications</span></span></span></p>

                    <table class="table table-bordered" style="width:100%; max-width:800px; margin-top: 15px; border-color: #ddd;">
                        <tbody>
                            <tr style="background-color: #f5f5f5;">
                                <td><span style="font-family:Tahoma,Geneva,sans-serif"><span style="font-size:14px"><span style="color:#000000"><strong>A-3450</strong></span></span></span></td>
                            </tr>
                            <tr>
                                <td><span style="font-family:Tahoma,Geneva,sans-serif"><span style="font-size:14px"><span style="color:#000000">
                                <strong>Operation Voltage:</strong> 10~30VDC/24VAC<br />
                                <strong>Supports Max device:</strong> Maximum of 256 devices (Without repeater)<br />
                                <strong>Frequency range:</strong> 2400 &ndash; 2483.5 MHz<br />
                                <strong>Operation temperature:</strong> -20&deg;C to +75 &deg;C<br />
                                <strong>Storage temperature:</strong> -25 &deg;C to +80 &deg;C<br />
                                <strong>Installation:</strong> 35 mm DIN rail or Flush mounting<br />
                                <strong>Connection:</strong> Removable 13-pin Terminal Block ( For RS-422 / 485 / 232 )<br />
                                <strong>RF Module's Groups:</strong> 0~65535<br />
                                <strong>RF Module's ID:</strong> 0~65535<br />
                                <strong>RF Module's TX Power:</strong> 0~6<br />
                                <strong>RF Module's Channel:</strong> 0~200<br />
                                <strong>RF Module's Data Rate:</strong> 250K<br />
                                <strong>Dimension (W x H x D mm):</strong> 76.4*118.2*40.7 mm
                                </span></span></span></td>
                            </tr>
                        </tbody>
                    </table>

                    <p style="margin-top: 30px;">
                        <a href="http://www.yottacontrol.com/download/3450_E.pdf" target="_blank"><img alt="" src="https://web.hocom.tw/ckfinder/connector?command=Proxy&amp;type=Images&amp;currentFolder=%2f&amp;fileName=catalog-icon-7354(2).jpg" style="height:101px; width:120px" /></a>
                        <span style="font-size:16px"><strong>&nbsp; &nbsp;<a href="http://www.yottacontrol.com/new2019/old/3450.html" target="_blank"><u><span style="font-family:Tahoma,Geneva,sans-serif"><img alt="" src="https://m1.hocom.tw/ckfinder/connector?command=Proxy&amp;type=Images&amp;currentFolder=%2f&amp;fileName=More-Info-Button(5).png" style="height:60px; width:150px" /></span></u></a></strong></span>
                    </p>
                `
            },
            {
                id: "tab-docs",
                title: "文件下載",
                title_en: "Downloads",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">文件下載</h3><div id="dynamicDocsContainer"></div>`,
                content_en: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">Downloads</h3><div id="dynamicDocsContainer"></div>`
            }
        ]
    }
];

// 側邊欄分類資料庫
const categoryData = [
    {
        groupId: "scada-ipc",
        title_zh: "SCADA-IPC",
        title_en: "SCADA-IPC",
        link: "products/products_scada.html",   // 主分類總覽頁 (麵包屑與側邊欄會用到，可省略)
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "SCADA-HIPC(Home Assistant)", title_en: "SCADA-HIPC (Home Assistant)", link: "products/product.html?model=SCADA-HIPC" },
            { title_zh: "SCADA-FIPC(FUXA)", title_en: "SCADA-FIPC (FUXA)", link: "products/products_fipc.html" },
            { title_zh: "SCADA-GIPC(Grafana)", title_en: "SCADA-GIPC (Grafana)", link: "products/products_gipc.html" }   // 建置中空白頁
        ]
    },
    {
        groupId: "iiot-gateway",
        title_zh: "IIoT 閘道器",
        title_en: "IIoT Gateway",
        link: "products/products_iiot.html",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "IOT-91xx 系列", title_en: "IOT-91xx Series", link: "products/product.html?model=IOT-Gateway-91xx" },
            { title_zh: "IOT-92xx 系列", title_en: "IOT-92xx Series", link: "products/product.html?model=IOT-Gateway-92xx" }
        ]
    },
    {
        groupId: "ipc",
        title_zh: "工業電腦",
        title_en: "Industrial PC",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "A-9N(GUI)", title_en: "A-9N (GUI)", link: "products/product.html?model=A-9N%20GUI" },
            { title_zh: "A-9H(HMI)", title_en: "A-9H (HMI)", link: "products/product.html?model=A-9H(HMI%E4%BA%BA%E6%A9%9F)" }
        ]
    },
    {
        groupId: "controllers",
        title_zh: "控制器(DCS/PLC)",
        title_en: "Controllers (DCS/PLC)",
        link: "products/products_controllers.html",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "A-51x 系列(RS485)", title_en: "A-51x Series (RS485)", series: "A-51x", link: "products/product.html?model=A-51x" },
            { title_zh: "A-52x 系列(WIFI)", title_en: "A-52x Series (WIFI)", series: "A-52x", link: "products/product.html?model=A-52x" },
            { title_zh: "A-53x 系列(乙太網路)", title_en: "A-53x Series (Ethernet)", series: "A-53x", link: "products/product.html?model=A-53x" }
        ]
    },
    {
        groupId: "io-modules",
        title_zh: "I/O 模組",
        title_en: "I/O Modules",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "A-10x系列(RS485)", title_en: "A-10x Series (RS485)", series: "A-10x", link: "products/products_a10x.html" },
            { title_zh: "A-12x 系列(WIFI)", title_en: "A-12x Series (WIFI)", series: "A-12x", link: "products/products_a12x.html" },
            { title_zh: "A-18x 系列(乙太網路)", title_en: "A-18x Series (Ethernet)", series: "A-18x", link: "products/products_a18x.html" },
            { title_zh: "A-19x 系列(菊花鏈)", title_en: "A-19x Series (Daisy Chain)", series: "A-19x", link: "products/products_a19x.html" }
        ]
    },
    {
        groupId: "smart-io",
        title_zh: "智慧型 I/O 模組",
        title_en: "Smart I/O Modules",
        link: "products/products_a80x.html",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "A-80x 系列(RS485、自帶邏輯)", title_en: "A-80x Series (RS485, built-in logic)", series: "A-80x", link: "products/products_a80x.html" },
            { title_zh: "A-80x 系列範例", title_en: "A-80x Series Examples", series: null, link: "products/products_a80x_examples.html" },
            { title_zh: "A-88x 系列(乙太網路、自帶邏輯)", title_en: "A-88x Series (Ethernet, built-in logic)", series: "A-88x", link: "products/products_a88x.html" }
        ]
    },
    {
        groupId: "converters",
        title_zh: "轉換器",
        title_en: "Converters",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "A-15x(有線)", title_en: "A-15x (Wired)", series: "A-15x", link: "products/product.html?model=A-15x" },
            { title_zh: "A-3450(2.4G無線)", title_en: "A-3450 (2.4G Wireless)", series: "A-3450", link: "products/product.html?model=A-3450" }
        ]
    },
    {
        groupId: "timers",
        title_zh: "計時器/計數器/轉速計",
        title_en: "Timers / Counters / Tachometers",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "TC-PRO-2400(3V電池)", title_en: "TC-PRO-2400 (3V battery)", series: "TC-PRO-2400", link: "products/product.html?model=TC-PRO-2400" },
            { title_zh: "TC-PRO-482x/483x", title_en: "TC-PRO-482x/483x", series: "TC-PRO-48x", link: "products/product.html?model=TC-PRO-482x%2F483x" },
            { title_zh: "TC-PRO-4848x(2 設定)", title_en: "TC-PRO-4848x (2 settings)", series: "TC-PRO-4848x", link: "products/product.html?model=TC-PRO-4848x" }
        ]
    },
    {
        groupId: "text-panel",
        title_zh: "文本顯示器",
        title_en: "Text Panel",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "ATP2 文本顯示器", title_en: "ATP2 Text Panel", series: "ATP2", link: "products/product.html?model=ATP2" }
        ]
    },
    {
        groupId: "accessories",
        title_zh: "配件",
        title_en: "Accessories",
        icon: "expand_more",
        isOpen: false,
        items: [
            { title_zh: "ASPS 電源", title_en: "ASPS Power Supply", series: "ASPS", link: "products/product.html?model=ASPS" },
            { title_zh: "Wi-Fi 雙向通訊遙控器 A-3288/A-3289", title_en: "Wi-Fi Remote A-3288/A-3289", series: "A-3288", link: "products/product.html?model=A-3288%2FA-3289" },
            { title_zh: "Wi-Fi 雙向遙控器 A-3290", title_en: "Wi-Fi Remote A-3290", series: "A-3290", link: "products/product.html?model=A-3290" }
        ]
    }
];

// 主選單資料庫
const mainMenuData = [
    { id: "home", title_zh: "首頁", title_en: "Home", link: "index.html" },
    { id: "about", title_zh: "關於我們", title_en: "About Us", link: "about/about.html" },
    { id: "news", title_zh: "最新消息", title_en: "News", link: "news/news.html" },
    { id: "support", title_zh: "技術支援", title_en: "Support", link: "support/support.html" },
    { id: "products", title_zh: "產品介紹", title_en: "Products", link: "products/products_a80x.html" },
    { id: "location", title_zh: "交通位置", title_en: "Location", link: "location/location.html" },
    { id: "contact", title_zh: "聯絡我們", title_en: "Contact", link: "contact/contact.html" }
];
