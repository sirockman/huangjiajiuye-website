(function() {
  'use strict';

  const products = [
    {
      id: 74533,
      name: "皇驾贡酒 · 红梦",
      shortName: "红梦",
      series: "皇驾梦系列",
      category: "宴请用酒",
      image: "./images/74533-main.jpg",
      gallery: [
        "./images/74533-main.jpg"
      ],
      detailImages: [
        "./images/74533-detail-1.jpg",
        "./images/common-detail.jpg"
      ],
      specs: ["500ml", "52度", "浓香型"],
      tags: ["家宴聚会", "日常宴请", "礼赠入门"],
      desc: "皇驾梦系列红梦，定位家宴与朋友聚会场景。包装醒目，入口绵柔，适合日常宴请、伴手礼和老客复购。",
      sellingPoints: [
        "红色礼感强，适合节庆与家庭宴席",
        "500ml 标准瓶型，宴请陈列规整",
        "梦系列入门款，方便做品鉴转化"
      ],
      occasions: ["家庭宴请", "朋友聚会", "节庆伴手礼"],
      batch: "HJ-RM-74533"
    },
    {
      id: 74532,
      name: "皇驾贡酒 · 蓝梦",
      shortName: "蓝梦",
      series: "皇驾梦系列",
      category: "商务宴请",
      image: "./images/74532-main.jpg",
      gallery: [
        "./images/74532-main.jpg"
      ],
      detailImages: [
        "./images/74532-detail-1.jpg",
        "./images/common-detail.jpg"
      ],
      specs: ["500ml", "52度", "浓香型"],
      tags: ["商务接待", "热销单品", "节日礼赠"],
      desc: "皇驾梦系列蓝梦，主打商务接待、节日宴请和礼赠。酒体协调，回味干净，是产品体系中的主推宴请款。",
      sellingPoints: [
        "蓝色视觉稳重，适合商务桌面",
        "价位带适中，适合成箱采购",
        "宴请、礼赠、渠道陈列都易讲解"
      ],
      occasions: ["商务接待", "节日宴请", "客户走访"],
      batch: "HJ-BM-74532"
    },
    {
      id: 74530,
      name: "皇驾贡酒 · 国梦",
      shortName: "国梦",
      series: "皇驾梦系列",
      category: "高端礼赠",
      image: "./images/74530-main.jpg",
      gallery: [
        "./images/74530-main.jpg"
      ],
      detailImages: [
        "./images/common-detail.jpg"
      ],
      specs: ["500ml", "52度", "浓香型"],
      tags: ["高端礼赠", "企业采购", "重要宴请"],
      desc: "皇驾梦系列国梦，定位重要宴请与高端礼赠。整体呈现庄重，适合企业客户、年节礼盒和核心关系维护。",
      sellingPoints: [
        "梦系列高端款，拉升品牌形象",
        "适合企业礼赠、答谢宴与贵宾接待",
        "包装识别度高，陈列更显正式"
      ],
      occasions: ["企业礼赠", "重要宴请", "贵宾接待"],
      batch: "HJ-GM-74530"
    },
    {
      id: 74529,
      name: "皇驾轻奢一号",
      shortName: "轻奢一号",
      series: "定制酒",
      category: "高端礼赠",
      image: "./images/74529-main.jpg",
      gallery: [
        "./images/74529-main.jpg"
      ],
      detailImages: [
        "./images/74529-detail-1.jpg",
        "./images/common-detail.jpg",
        "./images/74528-main.jpg"
      ],
      specs: ["500ml", "52度", "浓香型"],
      tags: ["轻奢礼赠", "商务定制", "高动销"],
      desc: "皇驾轻奢一号，适合礼赠、宴请和定制化商务场景。外观更偏精致礼品感，可作为企业团购与渠道展示重点。",
      sellingPoints: [
        "轻奢定位清晰，适合年轻商务礼赠",
        "可承接定制酒、伴手礼和团购需求",
        "图片素材完整，适合做产品海报和详情页"
      ],
      occasions: ["商务礼赠", "企业团购", "活动伴手礼"],
      batch: "HJ-QS-74529"
    },
    {
      id: 74528,
      name: "皇驾贡酒 · 御9",
      shortName: "御9",
      series: "皇驾御系列",
      category: "收藏品鉴",
      image: "./images/74528-main.jpg",
      gallery: [
        "./images/74528-main.jpg",
        "./images/74528-gallery-1.jpg"
      ],
      detailImages: [
        "./images/common-detail.jpg"
      ],
      specs: ["500ml", "52度", "浓香型"],
      tags: ["御系列", "品鉴宴请", "整箱可选"],
      desc: "皇驾贡酒御9，风格沉稳，适合品鉴、宴请和老客复购。御系列强调尊贵感，适合用于品牌形象展示。",
      sellingPoints: [
        "御系列识别明确，适合做高阶陈列",
        "适合品鉴会、宴请和老客户维护",
        "整箱场景清晰，便于渠道推荐"
      ],
      occasions: ["品鉴会", "收藏陈列", "老客复购"],
      batch: "HJ-Y9-74528"
    },
    {
      id: 74527,
      name: "皇驾贡酒 · 御6",
      shortName: "御6",
      series: "皇驾御系列",
      category: "宴请用酒",
      image: "./images/74527-main.jpg",
      gallery: [
        "./images/74527-main.jpg"
      ],
      detailImages: [
        "./images/common-detail.jpg"
      ],
      specs: ["500ml", "52度", "浓香型"],
      tags: ["御系列", "宴请用酒", "整箱可选"],
      desc: "皇驾贡酒御6，适合家庭宴请、朋友聚会和整箱采购。相比御9更偏大众宴请，是御系列的基础推荐款。",
      sellingPoints: [
        "御系列基础款，适合快速铺货",
        "宴请场景明确，客户理解成本低",
        "与御9形成价格梯度和系列组合"
      ],
      occasions: ["家庭宴请", "朋友聚会", "渠道铺货"],
      batch: "HJ-Y6-74527"
    },
    {
      id: 74531,
      name: "皇驾定制酒",
      shortName: "定制酒",
      series: "定制酒",
      category: "企业定制",
      image: "./images/74531-main.jpg",
      gallery: [
        "./images/74531-main.jpg"
      ],
      detailImages: [
        "./images/74531-detail-1.jpg"
      ],
      specs: ["42度 / 52度", "500ml", "酒标包装可定制"],
      tags: ["企业定制", "婚宴寿宴", "专属包装"],
      desc: "皇驾定制酒支持企业、婚宴、寿宴、纪念活动定制酒标与包装，可按活动主题、企业形象和用酒预算组合方案。",
      sellingPoints: [
        "支持企业标识、活动主题和纪念文字",
        "适合婚宴、寿宴、年会、客户答谢",
        "可作为招商合作和团购入口产品"
      ],
      occasions: ["企业年会", "婚宴寿宴", "客户答谢"],
      batch: "HJ-CUS-74531"
    }
  ];

  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productGrid = document.getElementById('productGrid');
  const productCount = document.getElementById('productCount');
  const modal = document.getElementById('productModal');
  const modalBody = document.getElementById('modalBody');

  let activeFilter = 'all';

  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  function toggleMobileMenu() {
    if (!menuBtn || !nav) return;
    menuBtn.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', toggleMobileMenu);
  }

  if (nav) {
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
          toggleMobileMenu();
        }
      });
    });
  }

  window.addEventListener('resize', () => {
    if (nav && window.innerWidth > 768 && nav.classList.contains('active')) {
      toggleMobileMenu();
    }
  });

  function filteredProducts() {
    if (activeFilter === 'all') return products.filter(p => p.series !== '定制酒');
    return products.filter(p => p.series === activeFilter && p.series !== '定制酒');
  }

  function renderProducts() {
    const list = filteredProducts();
    productCount.textContent = `${list.length} 款`;
    productGrid.innerHTML = list.map(product => `
      <button class="product-card" data-id="${product.id}" onclick="openDetail(${product.id})" type="button">
        <div class="product-card__image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-card__body">
          <h3 class="product-card__name">${product.name}</h3>
        </div>
      </button>
    `).join('');

    observeProducts();
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProducts();
      const url = new URL(window.location);
      url.searchParams.set('filter', activeFilter);
      window.history.replaceState({}, '', url);
    });
  });

  function openDetail(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    modalBody.innerHTML = `
      <div class="detail-hero">
        <div class="detail-gallery">
          <img src="${product.gallery[0]}" alt="${product.name}">
        </div>
        <div class="detail-summary">
          <span class="detail-series">${product.series}</span>
          <h2 class="detail-name">${product.name}</h2>
          <p class="detail-desc">${product.desc}</p>
          <div class="detail-tags">
            ${product.tags.map(tag => `<span class="detail-tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="detail-section detail-section--tan">
        <h3 class="detail-section__title">产品参数 <span class="detail-section__note">基础信息</span></h3>
        <div class="params-list">
          <div class="param-row"><span>香型</span><span>${product.specs[2]}</span></div>
          <div class="param-row"><span>度数</span><span>${product.specs[1]}</span></div>
          <div class="param-row"><span>容量</span><span>${product.specs[0]}</span></div>
          <div class="param-row"><span>分类</span><span>${product.category}</span></div>
          <div class="param-row"><span>批次</span><span>${product.batch}</span></div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-section__title">适用场景 <span class="detail-section__note">销售话术入口</span></h3>
        <div class="occasions-grid">
          ${product.occasions.map(scene => `<div class="occasion-card">${scene}</div>`).join('')}
        </div>
      </div>

      <div class="detail-section detail-section--tan">
        <h3 class="detail-section__title">图文详情</h3>
        <div class="detail-images">
          ${product.detailImages.map(img => `<img class="detail-img" src="${img}" alt="">`).join('')}
        </div>
      </div>
    `;

    window.__previousFocus = document.activeElement;

    modal.classList.add('active');
    setTimeout(() => {
      modal.querySelector('.modal__close')?.focus();
    }, 100);
    document.body.style.overflow = 'hidden';
    document.querySelector('main')?.setAttribute('inert', '');
    document.querySelector('.hj-site-header')?.setAttribute('inert', '');
    document.querySelector('footer')?.setAttribute('inert', '');
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    document.querySelector('main')?.removeAttribute('inert');
    document.querySelector('.hj-site-header')?.removeAttribute('inert');
    document.querySelector('footer')?.removeAttribute('inert');
    if (window.__previousFocus) {
      window.__previousFocus.focus();
    }
  }

  modal.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  window.openDetail = openDetail;

  function copyProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const text = `${product.name}\n${product.desc}\n适用场景：${product.occasions.join('、')}`;
    copyToClipboard(text);
    showToast('产品信息已复制');
  }

  function copyConsult() {
    const text = '皇驾贡酒产品咨询：请发送产品名称、使用场景和预计数量，获取对应介绍方案。';
    copyToClipboard(text);
    showToast('咨询话术已复制');
  }

  function copyToClipboard(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try { document.execCommand('copy'); } catch(e) { console.warn('Copy failed'); }
      document.body.removeChild(textarea);
    }
  }

  window.copyProduct = copyProduct;
  window.copyConsult = copyConsult;

  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#3D2B1F;color:#fff;padding:12px 24px;border-radius:8px;font-size:14px;z-index:9999;opacity:0;transition:opacity 0.3s;pointer-events:none;';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 2000);
  }

  function observeProducts() {
    const cards = productGrid.querySelectorAll('.product-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(card);
    });
  }

  function renderCustomSection() {
    const custom = products.find(p => p.series === '定制酒');
    if (!custom) return;
    const container = document.getElementById('customSection');
    if (!container) return;
    container.innerHTML = `
      <div class="custom-card" onclick="openDetail(${custom.id})">
        <div class="custom-card__image">
          <img src="${custom.image}" alt="${custom.name}" loading="lazy">
        </div>
        <div class="custom-card__body">
          <h3 class="custom-card__name">${custom.name}</h3>
          <p class="custom-card__desc">${custom.desc}</p>
          <div class="custom-card__tags">
            ${custom.tags.map(tag => `<span class="custom-card__tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function init() {
    renderProducts();
    renderCustomSection();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
