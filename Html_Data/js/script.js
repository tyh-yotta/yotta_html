// 產品圖片版本號：換過圖片後把數字 +1，瀏覽器就不會讀到舊快取
const PRODUCT_IMG_VER = '3';

document.addEventListener('DOMContentLoaded', () => {
    // (Sidebar accordion logic has been moved to common.js dynamic renderer)

    // 1. Homepage Hero Slider Logic
    const heroSlider = document.getElementById('heroSlider');
    if (heroSlider) {
        const slides = heroSlider.querySelectorAll('.slide');
        const dots = heroSlider.querySelectorAll('.dot');
        let currentSlide = 0;
        let slideInterval;

        function goToSlide(index) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            let nextIndex = (currentSlide + 1) % slides.length;
            goToSlide(nextIndex);
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetInterval();
            });
        });

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000); // Change image every 5 seconds
        }

        // Start autoplay
        resetInterval();
    }

    // 2. Image Gallery Logic (for product pages)
    const mainImage = document.getElementById('mainImage');
    const thumbs = document.querySelectorAll('.thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // Remove active class from all thumbs
            thumbs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked thumb
            this.classList.add('active');
            
            // Swap main image source with a fade effect
            mainImage.style.opacity = '0.5';
            setTimeout(() => {
                mainImage.src = this.src;
                mainImage.style.opacity = '1';
            }, 150);
        });
    });

    // 3. Mobile Menu Toggle Placeholder
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            alert('Mobile menu toggle triggered!');
        });
    }
    // 4. Dynamic Specifications Table Rendering
    const tableBody = document.getElementById('specTableBody');
    const modelGrid = document.getElementById('modelGrid');

    function renderIndexContent() {
        const pathParts = window.location.pathname.split('/');
        const isSubfolder = ['products', 'about', 'news', 'support', 'contact', 'solutions', 'location'].includes(pathParts[pathParts.length - 2]);
        const basePath = isSubfolder ? '../' : '';

        // data-series 可填多個系列，用逗號分隔 (例如 "SCADA-HIPC,SCADA-FIPC")
        const filterBySeries = (seriesAttr, el) => {
            if (!seriesAttr) return productData;
            const list = seriesAttr.split(',').map(x => x.trim()).filter(Boolean);
            let out = productData.filter(p => list.includes(p.series));
            // data-sort="model"：依型號自然排序 (A-1010, A-1010+, A-1012, ...)
            if (el && el.getAttribute('data-sort') === 'model') {
                out = out.slice().sort((a, b) => a.model.localeCompare(b.model, 'en', { numeric: true }));
            }
            return out;
        };

        if (tableBody) {
            tableBody.innerHTML = '';
            const targetSeries = tableBody.getAttribute('data-series');
            const tableMode = tableBody.getAttribute('data-mode') || 'io';   // "io" (預設) 或 "ipc"
            const filteredData = filterBySeries(targetSeries, tableBody);
            const isEn = window.currentLang === 'en';

            filteredData.forEach(product => {
                const tr = document.createElement('tr');
                const encodedModel = encodeURIComponent(product.model);
                const productUrl = basePath ? `product.html?model=${encodedModel}` : `products/product.html?model=${encodedModel}`;
                const modelCell = `<td><a href="${productUrl}" style="color: var(--accent-color); text-decoration: none; transition: color 0.2s;" onmouseover="this.style.color='var(--primary-color)'" onmouseout="this.style.color='var(--accent-color)'"><strong>${product.model}</strong></a></td>`;
                if (tableMode === 'gateway') {
                    // 閘道器類：每個 models[] 的型號各一列
                    const seriesName = product.model;
                    (product.models || []).forEach(m => {
                        const r = document.createElement('tr');
                        const feat = (isEn && m.feature_en) ? m.feature_en : m.feature;
                        const badge = m.isNew ? ` <span class="gw-new">${isEn ? 'NEW' : '新品'}</span>` : '';
                        r.innerHTML = `
                            <td><strong>${m.name}</strong>${badge}</td>
                            <td>${feat || '-'}</td>
                            <td>${m.serial || '-'}</td>
                            <td>${m.ethernet || '-'}</td>
                            <td><a href="${productUrl}" style="color: var(--accent-color); text-decoration: none;">${seriesName}</a></td>
                        `;
                        tableBody.appendChild(r);
                    });
                    return;
                }
                if (tableMode === 'ipc') {
                    // 工業電腦 / SCADA-IPC 類產品：改顯示 ipcSpecs 欄位
                    const sp = (isEn && product.ipcSpecs_en) ? product.ipcSpecs_en : (product.ipcSpecs || {});
                    tr.innerHTML = modelCell + `
                        <td>${sp.cpu || '-'}</td>
                        <td>${sp.ram || '-'}</td>
                        <td>${sp.storage || '-'}</td>
                        <td>${sp.os || '-'}</td>
                        <td>${sp.ports || '-'}</td>
                    `;
                } else {
                    // 有 datasheet 的產品，在最後一欄放 PDF 下載 (表格需有第 7 個 <th>，見 products_a80x.html)
                    let dsCell = '';
                    if (tableBody.closest('table') && tableBody.closest('table').classList.contains('has-ds')) {
                        const dsModels = product.datasheet ? [].concat(product.datasheet) : [];
                        if (dsModels.length) {
                            const m = dsModels[0];
                            const u = (lang) => `${basePath}Html_Data/Manuals/datasheets/${encodeURIComponent(m)}/${encodeURIComponent(m)}_${lang}.pdf`;
                            dsCell = `<td class="ds-cell"><a href="${u('TW')}" target="_blank" title="繁體中文 PDF">繁中</a><a href="${u('EN')}" target="_blank" title="English PDF">EN</a><a href="${u('CN')}" target="_blank" title="简体中文 PDF">简中</a></td>`;
                        } else {
                            dsCell = '<td class="ds-cell">-</td>';
                        }
                    }
                    tr.innerHTML = modelCell + `
                        <td>${product.di}</td>
                        <td>${product.do}</td>
                        <td>${product.ai}</td>
                        <td>${product.ao}</td>
                        <td>${product.comm}</td>
                    ` + dsCell;
                }
                tableBody.appendChild(tr);
            });
        }

        if (modelGrid) {
            modelGrid.innerHTML = '';
            const targetSeries = modelGrid.getAttribute('data-series');
            const filteredData = filterBySeries(targetSeries, modelGrid);
            
            filteredData.forEach(product => {
                const card = document.createElement('a');
                // If we are in root, product page is products/product.html. If in products/, it's just product.html
                const encodedModel = encodeURIComponent(product.model);
                const productUrl = basePath ? `product.html?model=${encodedModel}` : `products/product.html?model=${encodedModel}`;
                card.href = productUrl;
                card.className = 'model-card';
                card.title = window.currentLang === 'zh' ? `前往 ${product.model} 專屬頁面` : `Go to ${product.model} page`;
                
                card.innerHTML = `
                    <div class="model-card-img-wrapper">
                        <img src="${basePath}${product.image}?v=${PRODUCT_IMG_VER}" alt="${product.model}" class="model-card-img">
                    </div>
                    <div class="model-card-title">${product.model}</div>
                `;
                modelGrid.appendChild(card);
            });
        }
    }
    
    renderIndexContent();
    window.addEventListener('languageChanged', () => {
        renderIndexContent();
        renderProductDetail();
    });

    // 5. Dynamic Product Detail Page Logic
    function renderProductDetail() {
        // Check if we are on the product detail page and have a model parameter
        const urlParams = new URLSearchParams(window.location.search);
        const modelQuery = urlParams.get('model');
        
        if (!modelQuery || !document.getElementById('productDetailArea')) return;

        const product = productData.find(p => p.model === modelQuery);
        if (!product) return;

        const isEn = window.currentLang === 'en';
        const pathParts = window.location.pathname.split('/');
        const isSubfolder = ['products', 'about', 'news', 'support', 'contact', 'solutions', 'location'].includes(pathParts[pathParts.length - 2]);
        const basePath = isSubfolder ? '../' : '';

        // Update Text & Specs
        document.title = `${product.model} | Yottacontrol`;
        document.getElementById('breadcrumbModel').textContent = product.model;

        // Dynamic breadcrumb series update
        const breadcrumbCategory = document.getElementById('breadcrumbCategory');
        const breadcrumbSeries = document.getElementById('breadcrumbSeries');
        const breadcrumbSeriesSeparator = document.getElementById('breadcrumbSeriesSeparator');
        
        if (breadcrumbSeries && product.series) {
            let matchedSeries = null;
            let matchedCategory = null;
            categoryData.forEach(cat => {
                cat.items.forEach(item => {
                    // item.series 有定義時以它為準 (null 代表永不匹配)，否則退回用名稱包含判斷
                    const hit = ('series' in item) ? (item.series === product.series)
                        : ((item.title_en && item.title_en.includes(product.series)) || (item.title_zh && item.title_zh.includes(product.series)));
                    if (hit && !matchedSeries) {
                        matchedSeries = item;
                        matchedCategory = cat;
                    }
                });
            });
            
            if (matchedCategory && breadcrumbCategory) {
                breadcrumbCategory.textContent = isEn ? matchedCategory.title_en : matchedCategory.title_zh;
                if (matchedCategory.link) {
                    // 主分類若有自己的總覽頁 (categoryData 的 link)，麵包屑優先連到該頁
                    const catLinkParts = matchedCategory.link.split('/');
                    breadcrumbCategory.href = catLinkParts[catLinkParts.length - 1];
                } else if (matchedCategory.items.length > 0) {
                    const catLinkParts = matchedCategory.items[0].link.split('/');
                    breadcrumbCategory.href = catLinkParts[catLinkParts.length - 1];
                }
                breadcrumbCategory.removeAttribute('data-i18n');
            }

            if (matchedSeries) {
                if (matchedSeries.link.includes('product.html?model=')) {
                    breadcrumbSeries.style.display = 'none';
                    if (breadcrumbSeriesSeparator) breadcrumbSeriesSeparator.style.display = 'none';
                } else {
                    breadcrumbSeries.style.display = '';
                    if (breadcrumbSeriesSeparator) breadcrumbSeriesSeparator.style.display = '';
                    
                    const linkParts = matchedSeries.link.split('/');
                    const fileName = linkParts[linkParts.length - 1];
                    breadcrumbSeries.href = fileName;
                    breadcrumbSeries.textContent = isEn ? matchedSeries.title_en : matchedSeries.title_zh;
                }
            }
        }

        document.getElementById('detailTitle').textContent = product.model;
        document.getElementById('detailImage').src = `${basePath}${product.image}?v=${PRODUCT_IMG_VER}`;
        
        const descEl = document.getElementById('detailDesc');
        if (descEl) {
            descEl.textContent = isEn && product.desc_en ? product.desc_en : (product.desc || '');
        }
        
        const ioSpecsContainer = document.getElementById('ioSpecsContainer');
        let ipcSpecsContainer = document.getElementById('ipcSpecsContainer');
        
        if (Array.isArray(product.specs) && product.specs.length > 0) {
            // 自訂規格摘要 (specs 陣列：label / label_en / value / value_en)
            if (ioSpecsContainer) ioSpecsContainer.style.display = 'none';
            if (!ipcSpecsContainer) {
                ipcSpecsContainer = document.createElement('div');
                ipcSpecsContainer.id = 'ipcSpecsContainer';
                ipcSpecsContainer.className = 'product-specs-summary';
                ipcSpecsContainer.style.marginTop = '15px';
                if (ioSpecsContainer) ioSpecsContainer.parentNode.insertBefore(ipcSpecsContainer, ioSpecsContainer.nextSibling);
            }
            ipcSpecsContainer.style.display = 'block';
            ipcSpecsContainer.innerHTML = '<table class="spec-table summary-table"><tbody>' + product.specs.map(row => {
                const l = (isEn && row.label_en) ? row.label_en : row.label;
                const v = (isEn && row.value_en) ? row.value_en : row.value;
                return `<tr><th>${l}</th><td>${v}</td></tr>`;
            }).join('') + '</tbody></table>';
        } else if (product.type === 'ipc') {
            if (ioSpecsContainer) ioSpecsContainer.style.display = 'none';
            if (!ipcSpecsContainer) {
                ipcSpecsContainer = document.createElement('div');
                ipcSpecsContainer.id = 'ipcSpecsContainer';
                ipcSpecsContainer.className = 'product-specs-summary';
                ipcSpecsContainer.style.marginTop = '15px';
                if (ioSpecsContainer) {
                    ioSpecsContainer.parentNode.insertBefore(ipcSpecsContainer, ioSpecsContainer.nextSibling);
                }
            }
            ipcSpecsContainer.style.display = 'block';
            
            const specs = (isEn && product.ipcSpecs_en) ? product.ipcSpecs_en : (product.ipcSpecs || {});
            let tableHtml = '<table class="spec-table summary-table"><tbody>';
            if (specs.cpu) tableHtml += `<tr><th>${isEn ? 'Processor' : '處理器'}</th><td>${specs.cpu}</td></tr>`;
            if (specs.ram) tableHtml += `<tr><th>${isEn ? 'Memory' : '記憶體'}</th><td>${specs.ram}</td></tr>`;
            if (specs.storage) tableHtml += `<tr><th>${isEn ? 'Storage' : '儲存空間'}</th><td>${specs.storage}</td></tr>`;
            if (specs.display) tableHtml += `<tr><th>${isEn ? 'Display' : '顯示器'}</th><td>${specs.display}</td></tr>`;
            if (specs.os) tableHtml += `<tr><th>${isEn ? 'OS' : '作業系統'}</th><td>${specs.os}</td></tr>`;
            if (specs.ports) tableHtml += `<tr><th>${isEn ? 'I/O Ports' : '連接埠'}</th><td>${specs.ports}</td></tr>`;
            tableHtml += '</tbody></table>';
            ipcSpecsContainer.innerHTML = tableHtml;
        } else if (product.type === 'custom') {
            if (ioSpecsContainer) ioSpecsContainer.style.display = 'none';
            if (ipcSpecsContainer) ipcSpecsContainer.style.display = 'none';
        } else {
            if (ipcSpecsContainer) ipcSpecsContainer.style.display = 'none';
            if (ioSpecsContainer) ioSpecsContainer.style.display = 'block';
            
            // 以 innerHTML 寫入，資料裡可用 <br> 強制換行 (例如 "RS-485<br>(isolated)")
            document.getElementById('detailDi').innerHTML = product.di || '-';
            document.getElementById('detailDo').innerHTML = product.do || '-';
            document.getElementById('detailAi').innerHTML = product.ai || '-';
            document.getElementById('detailAo').innerHTML = product.ao || '-';
            document.getElementById('detailComm').innerHTML = product.comm || '-';
        }

        // Render Dynamic Tabs First (so other scripts can find generated elements)
        const tabsContainer = document.getElementById('dynamicTabsContainer');
        const panesContainer = document.getElementById('dynamicPanesContainer');
        
        if (tabsContainer && panesContainer) {
            const specHref = product.specLink && product.specLink !== '#' ? basePath + product.specLink : '#';
            const manualHref = product.manualLink && product.manualLink !== '#' ? basePath + product.manualLink : '#';
            
            const specOnClick = specHref === '#' ? `onclick="alert(window.currentLang === 'en' ? 'Coming Soon' : '建置中'); return false;"` : `target="_blank"`;
            const manualOnClick = manualHref === '#' ? `onclick="alert(window.currentLang === 'en' ? 'Coming Soon' : '建置中'); return false;"` : `target="_blank"`;

            // ---------- 單頁說明書 (datasheet) ----------
            // product.datasheet = "A-8012" 或 ["A-1520","A-1521"]，對應 Html_Data/Manuals/datasheets/<名稱>/<名稱>_TW|EN|CN.html|pdf
            const dsModels = product.datasheet ? [].concat(product.datasheet) : [];
            const dsUrl = (m, lang, ext) => `${basePath}Html_Data/Manuals/datasheets/${encodeURIComponent(m)}/${encodeURIComponent(m)}_${lang}.${ext}`;
            const dsAutoDocs = [];
            dsModels.forEach(m => {
                dsAutoDocs.push({ name: `${m} 產品規格書 (繁體中文)`, name_en: `${m} Datasheet (Traditional Chinese)`, icon: '📄', link: dsUrl(m, 'TW', 'pdf') });
                dsAutoDocs.push({ name: `${m} 產品規格書 (English)`, name_en: `${m} Datasheet (English)`, icon: '📄', link: dsUrl(m, 'EN', 'pdf') });
                dsAutoDocs.push({ name: `${m} 產品規格書 (简体中文)`, name_en: `${m} Datasheet (Simplified Chinese)`, icon: '📄', link: dsUrl(m, 'CN', 'pdf') });
            });
            const dsLang = isEn ? 'EN' : 'TW';
            const datasheetTab = dsModels.length ? {
                id: "tab-datasheet",
                title: isEn ? "Datasheet" : "產品規格",
                title_en: "Datasheet",
                content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">${isEn ? 'Datasheet' : '產品規格 (單頁說明書)'}</h3>
                          <div class="ds-toolbar">
                              ${dsModels.length > 1 ? `<div class="ds-group ds-models">${dsModels.map((m, i) => `<button type="button" class="ds-btn ds-model${i === 0 ? ' active' : ''}" data-model="${m}">${m}</button>`).join('')}</div>` : ''}
                              <div class="ds-group ds-langs">
                                  <button type="button" class="ds-btn ds-lang${dsLang === 'TW' ? ' active' : ''}" data-lang="TW">繁中</button>
                                  <button type="button" class="ds-btn ds-lang${dsLang === 'EN' ? ' active' : ''}" data-lang="EN">English</button>
                                  <button type="button" class="ds-btn ds-lang" data-lang="CN">简中</button>
                              </div>
                              <div class="ds-group ds-actions">
                                  <a class="ds-btn ds-open" href="${dsUrl(dsModels[0], dsLang, 'html')}" target="_blank" title="${isEn ? 'Open in new window' : '另開新視窗'}"><span class="material-symbols-outlined">open_in_new</span>${isEn ? 'Open' : '另開視窗'}</a>
                                  <a class="ds-btn ds-pdf" href="${dsUrl(dsModels[0], dsLang, 'pdf')}" target="_blank" title="PDF"><span class="material-symbols-outlined">picture_as_pdf</span>PDF</a>
                              </div>
                          </div>
                          <div class="ds-frame-wrap"><iframe class="ds-frame" src="${dsUrl(dsModels[0], dsLang, 'html')}" title="${dsModels[0]} datasheet" loading="lazy"></iframe></div>`
            } : null;

            const defaultTabs = [
                {
                    id: "tab-docs",
                    title: isEn ? "Downloads" : "文件下載",
                    title_en: "Downloads",
                    content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">${isEn ? 'Downloads' : '文件下載'}</h3>
                              <p style="color: var(--text-light); margin-bottom: 20px;">${isEn ? 'Click an item to view or download the datasheet / manual.' : '點擊下方項目即可檢視或下載產品規格書與相關文件。'}</p>
                              <div id="dynamicDocsContainer"></div>`
                },
                {
                    id: "tab-faq",
                    title: isEn ? "FAQ" : "常見問題",
                    title_en: "FAQ",
                    content: isEn ? `<h3 style="margin-bottom: 15px; color: var(--primary-color);">FAQ</h3>
                              <p style="color: var(--text-main); line-height: 1.6;">
                                  <strong>Q: Which protocols does this product support?</strong><br>
                                  <span style="color: var(--text-light);">A: Standard Modbus RTU, so it integrates easily with PLC / HMI / SCADA systems.</span>
                              </p>
                              <p style="color: var(--text-main); line-height: 1.6; margin-top: 15px;">
                                  <strong>Q: How do I set the Modbus ID and baud rate?</strong><br>
                                  <span style="color: var(--text-light);">A: Use the Yotta Utility software via RS-485. Default ID is 1; baud rate 1200 to 115200 bps, default 9600 bps.</span>
                              </p>
                              <p style="color: var(--text-main); line-height: 1.6; margin-top: 15px;">
                                  <strong>Q: Can it be mounted on a standard DIN rail?</strong><br>
                                  <span style="color: var(--text-light);">A: Yes, the module has a standard 35 mm DIN-rail clip on the back.</span>
                              </p>` : `<h3 style="margin-bottom: 15px; color: var(--primary-color);">常見問題 (FAQ)</h3>
                              <p style="color: var(--text-main); line-height: 1.6;">
                                  <strong>Q: 此產品支援哪些通訊協定？</strong><br>
                                  <span style="color: var(--text-light);">A: 本產品支援標準的 Modbus RTU 通訊協定，能輕易整合至 PLC / HMI / SCADA 等工業自動化系統。</span>
                              </p>
                              <p style="color: var(--text-main); line-height: 1.6; margin-top: 15px;">
                                  <strong>Q: 如何設定 Modbus ID 與鮑率？</strong><br>
                                  <span style="color: var(--text-light);">A: 請使用 Yotta Utility 軟體透過 RS-485 介面進行設定。預設 ID 為 1；鮑率支援 1200 ~ 115200 bps，出廠預設 9600 bps。</span>
                              </p>
                              <p style="color: var(--text-main); line-height: 1.6; margin-top: 15px;">
                                  <strong>Q: 可以安裝在標準導軌上嗎？</strong><br>
                                  <span style="color: var(--text-light);">A: 是的，模組背面設計有標準 35mm DIN Rail 卡榫，可以直接扣上導軌。</span>
                              </p>`
                },
                {
                    id: "tab-apps",
                    title: isEn ? "Applications" : "產品應用",
                    title_en: "Applications",
                    content: `<h3 style="margin-bottom: 15px; color: var(--primary-color);">${isEn ? 'Applications' : '產品應用'}</h3>
                              <div class="application-tags" id="detailApplications"></div>`
                }
            ];

            let tabsToRender = product.tabs && product.tabs.length > 0 ? product.tabs.slice() : defaultTabs;
            // 有單頁說明書的產品，自動把「產品規格」頁籤放在最前面 (除非該產品自己定義了 tab-datasheet)
            if (datasheetTab && !tabsToRender.some(t => t.id === 'tab-datasheet')) {
                tabsToRender = [datasheetTab].concat(tabsToRender);
            }

            tabsContainer.innerHTML = '';
            panesContainer.innerHTML = '';

            tabsToRender.forEach((tab) => {
                const tabTitle = isEn && tab.title_en ? tab.title_en : tab.title;
                const tabContent = isEn && tab.content_en ? tab.content_en : tab.content;
                
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'inline-book-tab';
                btn.setAttribute('data-target', tab.id);
                btn.setAttribute('onclick', 'switchTab(this)');
                btn.innerHTML = `<span class="tab-text">${tabTitle}</span>`;
                tabsContainer.appendChild(btn);

                const pane = document.createElement('div');
                pane.className = 'inline-drawer-pane';
                pane.id = tab.id;
                pane.innerHTML = tabContent;

                // 頁籤內容裡以 "Html_Data/..." 開頭的圖片/連結路徑，自動補上相對於 products/ 的前綴
                pane.querySelectorAll('img[src^="Html_Data/"]').forEach(img => { img.setAttribute('src', basePath + img.getAttribute('src')); });
                pane.querySelectorAll('a[href^="Html_Data/"]').forEach(a => { a.setAttribute('href', basePath + a.getAttribute('href')); });

                // 圖庫：<div class="scada-gallery" data-gallery="資料夾" data-count="張數"></div>
                // 會自動產生 01.jpg ~ NN.jpg 的縮圖 (兩位數流水號)
                pane.querySelectorAll('.scada-gallery[data-gallery]').forEach(g => {
                    const folder = g.getAttribute('data-gallery').replace(/\/$/, '');
                    const count = parseInt(g.getAttribute('data-count'), 10) || 0;
                    const ext = g.getAttribute('data-ext') || 'jpg';
                    let html = '';
                    for (let i = 1; i <= count; i++) {
                        const file = `${basePath}${folder}/${String(i).padStart(2, '0')}.${ext}`;
                        html += `<a href="${file}" class="scada-gallery-item" target="_blank"><img src="${file}" alt="${i}" loading="lazy"></a>`;
                    }
                    g.innerHTML = html;
                });

                // 型號一覽：<div class="gw-models" data-models="1"></div> 會依 product.models 產生表格
                pane.querySelectorAll('.gw-models[data-models]').forEach(box => {
                    if (box.getAttribute('data-layout') === 'cards') {
                        // 卡片式：每個型號一張卡 (圖片 + 型號 + 功能)
                        box.innerHTML = '<div class="gw-cards">' + (product.models || []).map(m => {
                            const feat = (isEn && m.feature_en) ? m.feature_en : m.feature;
                            const badge = m.isNew ? ` <span class="gw-new">${isEn ? 'NEW' : '新品'}</span>` : '';
                            const img = m.image ? `<div class="gw-card-img"><img src="${basePath}${m.image}" alt="${m.name}" loading="lazy"></div>` : '';
                            const ports = [m.serial, m.ethernet].filter(x => x && x !== '-').join(' / ');
                            return `<div class="gw-card">${img}<div class="gw-card-name">${m.name}${badge}</div><div class="gw-card-feat">${feat || ''}</div>${ports ? `<div class="gw-card-ports">${ports}</div>` : ''}</div>`;
                        }).join('') + '</div>';
                        return;
                    }
                    const rows = (product.models || []).map(m => {
                        const feat = (isEn && m.feature_en) ? m.feature_en : m.feature;
                        const badge = m.isNew ? ` <span class="gw-new">${isEn ? 'NEW' : '新品'}</span>` : '';
                        return `<tr><td><strong>${m.name}</strong>${badge}</td><td>${feat || '-'}</td><td>${m.serial || '-'}</td><td>${m.ethernet || '-'}</td></tr>`;
                    }).join('');
                    box.innerHTML = `<div class="table-responsive"><table class="spec-table gw-models-table"><thead><tr>
                        <th>${isEn ? 'Model' : '型號'}</th><th>${isEn ? 'Features' : '功能'}</th><th>${isEn ? 'Serial' : '序列埠'}</th><th>${isEn ? 'Ethernet' : '乙太網路'}</th>
                        </tr></thead><tbody>${rows}</tbody></table></div>`;
                });

                // 規格分組：<div class="spec-groups" data-spec-groups="1"></div> 依 product.specGroups 產生多個表格
                pane.querySelectorAll('.spec-groups[data-spec-groups]').forEach(box => {
                    box.innerHTML = (product.specGroups || []).map(g => {
                        const title = (isEn && g.title_en) ? g.title_en : g.title;
                        const rows = (g.rows || []).map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('');
                        return `<h4 class="spec-group-title">${title}</h4><table class="spec-table summary-table spec-group-table"><tbody>${rows}</tbody></table>`;
                    }).join('');
                });

                panesContainer.appendChild(pane);
            });

            // 單頁說明書頁籤：型號 / 語言切換、另開視窗、PDF、iframe 自動縮放
            const dsPane = document.getElementById('tab-datasheet');
            if (dsPane && dsModels.length) {
                const frame = dsPane.querySelector('.ds-frame');
                const openBtn = dsPane.querySelector('.ds-open');
                const pdfBtn = dsPane.querySelector('.ds-pdf');
                let curModel = dsModels[0], curLang = dsLang;
                const refresh = () => {
                    frame.src = dsUrl(curModel, curLang, 'html');
                    openBtn.href = dsUrl(curModel, curLang, 'html');
                    pdfBtn.href = dsUrl(curModel, curLang, 'pdf');
                    dsPane.querySelectorAll('.ds-model').forEach(b => b.classList.toggle('active', b.getAttribute('data-model') === curModel));
                    dsPane.querySelectorAll('.ds-lang').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === curLang));
                };
                dsPane.querySelectorAll('.ds-model').forEach(b => b.addEventListener('click', () => { curModel = b.getAttribute('data-model'); refresh(); }));
                dsPane.querySelectorAll('.ds-lang').forEach(b => b.addEventListener('click', () => { curLang = b.getAttribute('data-lang'); refresh(); }));
                // 同網域：把 A4 版面縮放到 iframe 寬度 (頁籤未展開時寬度為 0，需等展開後再算)
                const fitDatasheet = () => {
                    try {
                        const d = frame.contentDocument;
                        const sheet = d && d.querySelector('.sheet');
                        if (!sheet || frame.clientWidth < 100) return;
                        d.body.style.background = 'transparent';
                        d.body.style.zoom = '1';
                        sheet.style.margin = '0 auto';
                        const need = sheet.getBoundingClientRect().width + 8;
                        const scale = Math.max(0.3, Math.min(1, frame.clientWidth / need));
                        d.body.style.zoom = String(scale);
                        const h = Math.ceil(d.documentElement.scrollHeight * scale) + 30;
                        frame.style.height = Math.max(600, h) + 'px';
                    } catch (e) { /* ignore */ }
                };
                frame.addEventListener('load', fitDatasheet);
                document.addEventListener('click', (e) => {
                    if (e.target.closest('[data-target="tab-datasheet"]')) setTimeout(fitDatasheet, 450);
                });
                window.addEventListener('resize', fitDatasheet);
            }

            // Inject dynamic documents if the container exists
            const docsContainer = document.getElementById('dynamicDocsContainer');
            if (docsContainer) {
                let docsContentHtml = '';
                const allDocs = dsAutoDocs.concat(product.documents || []);
                if (allDocs.length > 0) {
                    docsContentHtml = '<ul style="list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--border-color);">' + allDocs.map(doc => {
                        const docName = isEn && doc.name_en ? doc.name_en : doc.name;
                        const icon = doc.icon || '📄';
                        const link = doc.link && doc.link !== '#' ? (doc.link.startsWith('http') ? doc.link : basePath + doc.link) : '#';
                        const onClick = link === '#' ? `onclick="alert(window.currentLang === 'en' ? 'Coming Soon' : '建置中'); return false;"` : `target="_blank"`;
                        return `<li style="border-bottom: 1px solid var(--border-color);">
                                    <a href="${link}" ${onClick} style="display: flex; align-items: center; padding: 12px 15px; text-decoration: none; color: var(--text-main); transition: background 0.2s;" onmouseover="this.style.background='rgba(128,128,128,0.1)'" onmouseout="this.style.background='transparent'">
                                        <span style="font-size: 1.5rem; margin-right: 15px;">${icon}</span>
                                        <span style="flex-grow: 1; font-weight: 500; font-size: 1.05rem;">${docName}</span>
                                        <span class="material-symbols-outlined" style="color: var(--primary-color);">download</span>
                                    </a>
                                </li>`;
                    }).join('') + '</ul>';
                } else {
                    // Fallback to old specLink / manualLink logic
                    docsContentHtml = `<ul style="list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--border-color);">
                        <li style="border-bottom: 1px solid var(--border-color);">
                            <a href="${specHref}" ${specOnClick} style="display: flex; align-items: center; padding: 12px 15px; text-decoration: none; color: var(--text-main); transition: background 0.2s;" onmouseover="this.style.background='rgba(128,128,128,0.1)'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 1.5rem; margin-right: 15px;">📄</span>
                                <span style="flex-grow: 1; font-weight: 500; font-size: 1.05rem;">${isEn ? 'Spec Sheet' : '下載文件'}</span>
                                <span class="material-symbols-outlined" style="color: var(--primary-color);">download</span>
                            </a>
                        </li>
                        <li style="border-bottom: 1px solid var(--border-color);">
                            <a href="${manualHref}" ${manualOnClick} style="display: flex; align-items: center; padding: 12px 15px; text-decoration: none; color: var(--text-main); transition: background 0.2s;" onmouseover="this.style.background='rgba(128,128,128,0.1)'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 1.5rem; margin-right: 15px;">📘</span>
                                <span style="flex-grow: 1; font-weight: 500; font-size: 1.05rem;">${isEn ? 'User Manual' : '下載使用手冊'}</span>
                                <span class="material-symbols-outlined" style="color: var(--primary-color);">download</span>
                            </a>
                        </li>
                    </ul>`;
                }
                docsContainer.innerHTML = docsContentHtml;
            }
        }

        // Update Features
        const features = isEn && product.features_en ? product.features_en : (product.features || []);
        const featuresHtml = features.map(f => `<li><span class="material-symbols-outlined icon">check_circle</span> ${f}</li>`).join('');
        const detailFeatures = document.getElementById('detailFeatures');
        if (detailFeatures) {
            detailFeatures.innerHTML = featuresHtml;
            // Optionally hide the features section if there are no features
            const featuresContainer = detailFeatures.closest('.product-features');
            if (featuresContainer) {
                featuresContainer.style.display = features.length > 0 ? 'block' : 'none';
            }
        }

        // Update Applications (Now targeting the container generated by tabs)
        const detailApps = document.getElementById('detailApplications');
        if (detailApps && product.applications) {
            const appsHtml = product.applications.map(app => {
                const appName = isEn && app.name_en ? app.name_en : app.name;
                return `<a href="#" data-link="${basePath}${app.link}" class="app-tag">${appName}</a>`;
            }).join('');
            detailApps.innerHTML = appsHtml;

            const appTags = detailApps.querySelectorAll('.app-tag');
            
            const iframeContainer = document.createElement('div');
            iframeContainer.id = 'solutionContainer';
            iframeContainer.style = 'display: none; margin-top: 20px; border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden; width: 100%; height: 500px; position: relative;';
            
            iframeContainer.innerHTML = `
                <div style="padding: 10px; background: var(--bg-card); border-bottom: 1px solid var(--border-color); display: flex; justify-content: flex-end; gap: 10px;">
                    <a href="#" id="solutionNewWindowBtn" target="_blank" class="btn btn-primary" title="${isEn ? 'Open in New Window' : '新開網頁開啟'}" style="padding: 8px; font-size: 0; width: 36px; height: 36px; display: inline-flex; justify-content: center; align-items: center;">
                        <span class="material-symbols-outlined" style="font-size: 20px;">open_in_new</span>
                    </a>
                </div>
                <iframe id="solutionIframe" src="" frameborder="0" style="width: 100%; height: calc(100% - 57px); background: transparent; display: block;"></iframe>
            `;
            detailApps.appendChild(iframeContainer);

            const iframe = iframeContainer.querySelector('#solutionIframe');
            const newWindowBtn = iframeContainer.querySelector('#solutionNewWindowBtn');

            appTags.forEach(tag => {
                tag.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    appTags.forEach(t => t.classList.remove('active'));
                    tag.classList.add('active');
                    
                    const link = tag.getAttribute('data-link');
                    if (link && !link.endsWith('#')) {
                        iframe.src = link;
                        newWindowBtn.href = link;
                        newWindowBtn.style.display = 'inline-flex';
                        iframeContainer.style.display = 'block';
                        
                        const topSection = document.querySelector('.product-top-section');
                        if (topSection) topSection.style.minHeight = '500px';
                        
                        setTimeout(() => {
                            iframeContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }, 100);
                    } else {
                        // Dummy link
                        iframeContainer.style.display = 'none';
                        const topSection = document.querySelector('.product-top-section');
                        if (topSection) topSection.style.minHeight = '200px';
                        alert(window.currentLang === 'en' ? "Detailed application page coming soon!" : "此應用案例網頁尚在建置中，敬請期待！");
                    }
                });
            });
        }
    }

    renderProductDetail();
});



