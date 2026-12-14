const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

/* 照片、中文名、Email、項目圖片、中英切換 */
(() => {
  const T = [
    ["About", "關於我"],
    ["Research", "研究方向"],
    ["Projects", "項目"],
    ["Publications", "論文"],
    ["Experience", "經歷"],
    ["Get in touch <span>↗</span>", "聯絡我 <span>↗</span>"],
    ["<span class=\"status-dot\"></span> OPEN TO RESEARCH COLLABORATION & PhD OPPORTUNITIES", "<span class=\"status-dot\"></span> 歡迎科研合作與博士研究機會"],
    ["Building intelligent<br><span class=\"gradient-text\">vision systems.</span>", "打造智能<br><span class=\"gradient-text\">視覺系統。</span>"],
    ["I’m ZeonLung Pun, an Algorithm Engineer working at the intersection of <strong>computer vision</strong>, <strong>machine learning</strong>, and real-world AI systems.", "我是潘駿龍，一名算法工程師，專注於<strong>計算機視覺</strong>、<strong>機器學習</strong>與實際 AI 系統的交叉領域。"],
    ["From field-based crop analysis to crowded classroom understanding, I turn machine learning research into practical computer vision applications.", "從田間作物分析到擁擠課堂理解，我致力於將機器學習研究轉化為實用的視覺應用。"],
    ["Explore my work <span>↘</span>", "查看我的項目 <span>↘</span>"],
    ["View publications <span>↗</span>", "查看論文 <span>↗</span>"],
    ["SCROLL TO EXPLORE", "向下瀏覽"],
    ["01 — PROFILE", "01 — 個人簡介"],
    ["Curiosity meets<br><span class=\"muted\">practical engineering.</span>", "好奇心結合<br><span class=\"muted\">工程實踐。</span>"],
    ["My background combines statistical learning with hands-on computer vision engineering.", "我的背景結合了統計學習與計算機視覺工程實踐。"],
    ["I hold an M.S. in Statistics and have professional experience developing machine learning solutions for smart agriculture and education. My work spans object detection, tracking, image analysis, and model deployment — with an emphasis on building systems that remain useful outside controlled experiments.", "我擁有統計學碩士學位，具備智慧農業與教育領域的機器學習開發經驗。工作涵蓋目標檢測、跟蹤、圖像分析與模型部署，重視系統在受控實驗以外的實用性。"],
    ["Alongside applied projects, I continue to deepen my foundations in multi-view geometry and 3D vision, including Structure-from-Motion (SfM), SLAM, and 3D Gaussian Splatting.", "在應用項目之外，我持續深入學習多視圖幾何與三維視覺，包括 SfM、SLAM 與 3D Gaussian Splatting。"],
    ["Explore my experience <span>→</span>", "查看我的經歷 <span>→</span>"],
    ["AT A GLANCE", "概覽"],
    ["Research<br>publications", "篇研究<br>論文"],
    ["Years in<br>applied AI", "年 AI<br>應用經驗"],
    ["Industry<br>domains", "個行業<br>領域"],
    ["Expanding<br>research focus", "拓展中的<br>研究方向"],
    ["<span class=\"status-dot\"></span> Based in China · Working internationally", "<span class=\"status-dot\"></span> 常駐中國 · 面向國際合作"],
    ["02 — RESEARCH DIRECTIONS", "02 — 研究方向"],
    ["Areas I’m working<br><span class=\"muted\">towards.</span>", "我正在探索的<br><span class=\"muted\">領域。</span>"],
    ["01 / APPLIED VISION", "01 / 應用視覺"],
    ["Computer Vision<br>in the Wild", "真實場景<br>計算機視覺"],
    ["Robust visual recognition under challenging conditions, including occlusion, crowded scenes, changing illumination, and domain shifts.", "在遮擋、擁擠、光照變化與域偏移等困難條件下的魯棒視覺識別。"],
    ["02 / 3D PERCEPTION", "02 / 三維感知"],
    ["3D Vision &<br>Geometric Learning", "三維視覺與<br>幾何學習"],
    ["Exploring multi-view geometry, camera pose estimation, reconstruction, and neural scene representations.", "探索多視圖幾何、相機位姿估計、三維重建與神經場景表示。"],
    ["CURRENT LEARNING & RESEARCH INTEREST", "目前學習與研究興趣"],
    ["03 / APPLIED ML", "03 / 應用機器學習"],
    ["Machine Learning<br>for Real Applications", "面向實際應用的<br>機器學習"],
    ["Translating learning methods into measurable outcomes in agriculture, education, and data-driven decision systems.", "將學習方法轉化為農業、教育與數據驅動決策系統中可衡量的成果。"],
    ["03 — SELECTED WORK", "03 — 精選項目"],
    ["From research ideas<br><span class=\"muted\">to working systems.</span>", "從研究想法<br><span class=\"muted\">到可運行的系統。</span>"],
    ["SELECTED PROJECTS / 2023—2026", "精選項目 / 2023—2026"],
    ["01 / SMART AGRICULTURE", "01 / 智慧農業"],
    ["02 / EDUCATION AI", "02 / 教育 AI"],
    ["03 / SMART AGRICULTURE", "03 / 智慧農業"],
    ["04 / PRECISION AGRICULTURE", "04 / 精準農業"],
    ["05 / STATISTICAL ML", "05 / 統計機器學習"],
    ["06 / OPTIMIZATION & LLM", "06 / 優化與大模型"],
    ["UAV-based maize emergence<br>counting & plot extraction", "基於無人機的玉米出苗<br>計數與小區提取"],
    ["Developed a methodological framework for automatic field-plot extraction and maize emergence counting from UAV imagery. The work combines image processing, object detection, geometric rectification, and plot-level analysis.", "提出一套基於無人機影像的田間小區自動提取與玉米出苗計數方法框架，結合圖像處理、目標檢測、幾何校正與小區級分析。"],
    ["Student detection in<br>crowded classrooms", "擁擠課堂中的<br>學生檢測"],
    ["Developing classroom vision algorithms for head detection and standing-state recognition under heavy occlusion. Work includes YOLO-based detection, tracking, illumination robustness, and deployment-oriented optimization.", "開發嚴重遮擋下的人頭檢測與起立狀態識別算法，包括 YOLO 檢測、跟蹤、光照魯棒性與面向部署的優化。"],
    ["General seed-counting<br>pipeline", "通用種子<br>計數流程"],
    ["Built a practical seed-counting pipeline for multiple crop types. Used image tiling for small millet seeds and oriented detection for elongated rice grains, achieving counting errors below 5% for millet and rice, and below 3% for several other crops.", "構建適用於多種作物的種子計數流程：小米採用圖像切片，細長稻粒採用旋轉框檢測。小米與水稻計數誤差低於 5%，其他數種作物低於 3%。"],
    ["Orchard kiwi fruit counting<br>& yield estimation", "果園獼猴桃計數<br>與產量估計"],
    ["Developed a video-based fruit-counting pipeline using YOLOv8 and DeepSORT to automatically count kiwi fruits in orchard footage. The system achieved over 90% accuracy compared with manual counting.", "使用 YOLOv8 與 DeepSORT 開發視頻果實計數流程，自動統計果園視頻中的獼猴桃，相較人工計數準確率超過 90%。"],
    ["Machine learning for genomic selection", "基因組選擇中的機器學習"],
    ["Applied SHAP-based feature importance analysis to identify informative variables in high-dimensional genomic datasets, supporting more efficient model training and prediction.", "利用 SHAP 特徵重要性分析篩選高維基因組數據中的關鍵變量，提升模型訓練與預測效率。"],
    ["Optimization in crop breeding & biotechnology Q&A", "作物育種優化與生物技術問答"],
    ["Explored optimization algorithms for corn breeding and prototyped a biotechnology question-answering platform using LangChain and large language models.", "探索玉米育種中的優化算法，並使用 LangChain 與大語言模型搭建生物技術問答平台原型。"],
    ["Read the paper <span>↗</span>", "閱讀論文 <span>↗</span>"],
    ["CO-AUTHORED RESEARCH", "合作研究"],
    ["BEIJING ZONEKEY TECHNOLOGY", "北京中慶現代技術"],
    ["ONGOING ENGINEERING WORK", "進行中的工程項目"],
    ["RESEARCH + SOFTWARE", "研究 + 軟件"],
    ["QINGDAO OCEANLAND", "青島 Oceanland"],
    ["APPLIED COMPUTER VISION", "應用計算機視覺"],
    ["04 — RESEARCH OUTPUT", "04 — 研究成果"],
    ["Selected publications<span class=\"muted\">.</span>", "代表論文<span class=\"muted\">。</span>"],
    ["Peer-reviewed work across computer vision, machine learning, and applied data analysis.", "涵蓋計算機視覺、機器學習與應用數據分析的同行評審論文。"],
    ["JOURNAL", "期刊"],
    ["Author names and bibliographic details are reproduced from the supplied CV; please verify the final author order and metadata before publishing.", "作者姓名與文獻信息摘自提供的簡歷；發佈前請核實作者順序與元數據。"],
    ["05 — CAREER", "05 — 職業經歷"],
    ["Experience &<br><span class=\"muted\">education.</span>", "工作與<br><span class=\"muted\">教育經歷。</span>"],
    ["WORK EXPERIENCE", "工作經歷"],
    ["EDUCATION", "教育背景"],
    ["MAR 2025 — PRESENT", "2025.03 — 至今"],
    ["JUL 2023 — MAR 2025", "2023.07 — 2025.03"],
    ["MAR 2023 — MAY 2023", "2023.03 — 2023.05"],
    ["Algorithm Engineer", "算法工程師"],
    ["Machine Learning Algorithm Engineer Intern", "機器學習算法工程師（實習）"],
    ["Developing computer vision and machine learning solutions for education, with a focus on student detection and standing-state recognition in crowded, occluded classroom environments.", "開發教育領域的視覺與機器學習方案，重點為擁擠遮擋課堂中的學生檢測與起立狀態識別。"],
    ["Applied computer vision to agricultural scenarios, including seed counting, orchard fruit counting, UAV image analysis, and machine learning for genomic datasets.", "將計算機視覺應用於農業場景，包括種子計數、果實計數、無人機圖像分析及基因組數據機器學習。"],
    ["Reimplemented core ideas from PyTorch to build an internal deep learning framework and investigated object detection applications in autonomous driving.", "參考 PyTorch 核心思想實現內部深度學習框架，並研究目標檢測在自動駕駛中的應用。"],
    ["M.S. in Statistics", "統計學碩士"],
    ["Department of Mathematics", "數學系"],
    ["Huazhong Agricultural University", "華中農業大學"],
    ["B.A. in Management", "管理學學士"],
    ["Liaoning University", "遼寧大學"],
    ["SELECTED AWARDS", "獲獎情況"],
    ["Top 30% — Mathematical Contest in Modeling (MCM)", "美國大學生數學建模競賽（MCM）前 30%"],
    ["Top 13.5% — Huawei Cup, Chinese Post-Graduate Mathematical Contest in Modeling", "「華為杯」中國研究生數學建模競賽前 13.5%"],
    ["Second Prize — National Undergraduate Electrical & Mathematical Modeling Competition", "全國大學生電工數學建模競賽二等獎"],
    ["06 — TOOLKIT", "06 — 技術棧"],
    ["Tools of the trade<span class=\"muted\">.</span>", "常用工具<span class=\"muted\">。</span>"],
    ["PROGRAMMING", "編程語言"],
    ["COMPUTER VISION", "計算機視覺"],
    ["ML & DEPLOYMENT", "機器學習與部署"],
    ["3D VISION & GEOMETRY", "三維視覺與幾何"],
    ["Skills reflect a mix of professional implementation experience and ongoing technical study; individual proficiency varies by tool.", "技能包含實際工作經驗與持續學習內容，各工具熟練程度不同。"],
    ["LET’S CONNECT", "保持聯繫"],
    ["Have a research idea<br>or a challenging problem?", "有研究想法<br>或具挑戰性的問題？"],
    ["I’m interested in conversations around applied computer vision, 3D vision, machine learning research, and engineering collaboration.", "歡迎就應用計算機視覺、三維視覺、機器學習研究與工程合作進行交流。"],
    ["GitHub profile <span>↗</span>", "GitHub 主頁 <span>↗</span>"],
    ["Designed as a living record of research & engineering.", "持續更新的研究與工程記錄。"]
  ];
  const EMAIL = 'zeonlungpun@gmail.com';
  const $ = (q) => document.querySelector(q);
  const $$ = (q) => [...document.querySelectorAll(q)];

  document.head.insertAdjacentHTML('beforeend', `<style>
    .hero-name{font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;margin:1rem 0 0}
    .portrait{position:absolute;z-index:3;top:50%;left:50%;transform:translate(-50%,-50%);width:min(280px,65%);aspect-ratio:4/5;margin:0;border-radius:999px 999px 24px 24px;overflow:hidden;border:1px solid rgba(140,170,255,.4);background:#111a2d}
    .portrait img{width:100%;height:100%;object-fit:cover}
    .project-media{margin:1.25rem 0;aspect-ratio:16/9;max-height:340px;width:100%;border-radius:12px;overflow:hidden;background:rgba(127,150,200,.08)}
    .project-media img{width:100%;height:100%;object-fit:contain}
    .contact-email a{color:inherit;text-decoration:underline;overflow-wrap:anywhere}
    .lang-toggle{position:fixed;right:1rem;bottom:calc(1rem + env(safe-area-inset-bottom,0px));z-index:100;padding:.7rem 1.1rem;border-radius:999px;border:1px solid #7c9cff;background:#111a2d;color:#fff;font:600 .9rem Manrope,sans-serif;cursor:pointer}
    .visual-tag{z-index:4}
    .hero-links{flex-wrap:wrap}
    html[lang="zh-Hant"] :is(h1,h2,h3){letter-spacing:0}
    html[lang="zh-Hant"] :is(.about-text p,.research-card p,.project-content p,.timeline-item p,.education-card p,.publication p,.contact-inner>p,.hero-detail,.small-note){font-size:13px}
    @media(max-width:620px){.portrait{width:min(220px,62%)}.visual-coordinates{display:none}}
  </style>`);

  // 翻譯：按原英文內容比對
  const norm = (h) => { const t = document.createElement('template'); t.innerHTML = h; return t.innerHTML.replace(/\s+/g, ' ').trim(); };
  const map = new Map(T.map(([en, zh]) => [norm(en), zh]));
  const items = $$('body *').flatMap(el => {
    const zh = map.get(norm(el.innerHTML));
    return zh ? [{ el, en: el.innerHTML, zh }] : [];
  });

  // 姓名
  document.title = 'ZeonLung Pun 潘駿龍 | Computer Vision & Machine Learning';
  $$('.brand span:last-child').forEach(e => e.textContent = 'ZEONLUNG PUN · 潘駿龍');
  $('.hero h1')?.insertAdjacentHTML('beforebegin', '<p class="hero-name">潘駿龍　ZeonLung Pun</p>');

  // 照片
  const core = $('.visual-core');
  if (core) core.outerHTML = '<figure class="portrait"><img src="asserts/img/person.jpg" alt="潘駿龍 ZeonLung Pun"></figure>';

  // Email
  const link = $('.hero-links a[href^="mailto:"]');
  if (link) link.textContent = EMAIL;
  $('.contact-actions')?.insertAdjacentHTML('beforebegin', `<p class="contact-email">Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p>`);

  // 項目圖片：檔案不存在就自動隱藏
  $$('.project-content').forEach((c, i) => {
    const fig = document.createElement('figure');
    fig.className = 'project-media';
    const img = new Image();
    img.alt = `Project ${i + 1}`;
    img.onerror = () => fig.remove();
    img.src = `asserts/img/project-0${i + 1}.jpg`;
    fig.append(img);
    c.before(fig);
  });

  // 一鍵切換
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-toggle';
  document.body.append(btn);
  let lang = 'en';
  function setLang(next) {
    lang = next;
    items.forEach(({ el, en, zh }) => el.innerHTML = lang === 'zh' ? zh : en);
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    btn.textContent = lang === 'zh' ? 'English' : '中文';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  btn.onclick = () => setLang(lang === 'en' ? 'zh' : 'en');
  let saved;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  setLang(saved === 'zh' ? 'zh' : 'en');
})();
