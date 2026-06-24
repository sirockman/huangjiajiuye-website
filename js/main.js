/* ============================================================
   皇驾酒业 · 交互脚本
   功能：导航 / 轮播 / 滚动动画 / 产品筛选 / 详情模态 / 表单校验
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1. 导航栏：滚动效果 & 移动端菜单 ---------- */
  const nav = document.querySelector(".nav");
  const hamburger = document.querySelector(".hamburger");
  const menu = document.querySelector(".menu");

  if (nav) {
    window.addEventListener("scroll", function () {
      nav.classList.toggle("scrolled", window.scrollY > 30);
    });
  }

  if (hamburger && menu) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      menu.classList.toggle("open");
    });
    // 点击菜单项后关闭
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        menu.classList.remove("open");
      });
    });
  }

  /* ---------- 2. 首屏轮播 ---------- */
  const hero = document.querySelector(".hero");
  if (hero) {
    const slides = hero.querySelectorAll(".slide");
    const dots = hero.querySelectorAll(".dot");
    const prevBtn = hero.querySelector(".slide-arrow.prev");
    const nextBtn = hero.querySelector(".slide-arrow.next");
    let current = 0;
    let timer = null;

    function goTo(index) {
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
      slides[current].classList.remove("active");
      if (dots[current]) dots[current].classList.remove("active");
      current = index;
      slides[current].classList.add("active");
      if (dots[current]) dots[current].classList.add("active");
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startAuto() {
      stopAuto();
      timer = setInterval(next, 5000);
    }
    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    if (nextBtn) nextBtn.addEventListener("click", function () { next(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); startAuto(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { goTo(i); startAuto(); });
    });

    // 鼠标悬停暂停
    hero.addEventListener("mouseenter", stopAuto);
    hero.addEventListener("mouseleave", startAuto);

    // 触摸滑动
    let touchStartX = 0;
    hero.addEventListener("touchstart", function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); startAuto(); }
    }, { passive: true });

    startAuto();
  }

  /* ---------- 3. 滚动淡入动画 ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    // 降级：直接显示
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 4. 返回顶部 ---------- */
  const backTop = document.querySelector(".back-top");
  if (backTop) {
    window.addEventListener("scroll", function () {
      backTop.classList.toggle("show", window.scrollY > 400);
    });
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 5. 产品筛选 ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card[data-category]");
  if (filterBtns.length && productCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const cat = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        productCards.forEach(function (card) {
          const match = cat === "all" || card.getAttribute("data-category") === cat;
          card.style.display = match ? "" : "none";
        });
      });
    });
  }

  /* ---------- 6. 产品数据 & 详情模态 ----------
     产品数据来源于《皇驾贡酒价格单》统一资料，价格为零售参考价。
     产地均为安徽亳州古井镇；香型以浓香为主，部分为浓酱系列。
  */
  const PRODUCT_DATA = {
    "hongxitai": {
      name: "皇驾贡酒 · 红玺台",
      tag: "高端系列 · 51.8度 · 680mL",
      price: "零售价 ¥ 1,688",
      img: null,
      specs: [["系列", "高端系列"], ["香型", "浓香型"], ["酒精度", "51.8%VOL"], ["净含量", "680mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "高端礼赠·重要宴请·企业贵宾"]],
      desc: "红玺台是皇驾贡酒的品牌高度款，承载古井镇产区底蕴。酒体醇厚，窖香浓郁，专为高端礼赠与重要宴请场合而酿，彰显品位与诚意。"
    },
    "yu9": {
      name: "皇驾贡酒 · 御9",
      tag: "御系列 · 52度 · 500mL",
      price: "零售价 ¥ 798　|　团购价 ¥ 598",
      img: "images/yu9.jpg",
      specs: [["系列", "御系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "高端宴请·收藏品鉴·经销主推"]],
      desc: "御系列高端款，御9酒体醇厚，回味悠长。适合高端商务宴请、节日礼赠与收藏品鉴，也是经销合作的主推产品。"
    },
    "yu6": {
      name: "皇驾贡酒 · 御6",
      tag: "御系列 · 52度 · 500mL",
      price: "零售价 ¥ 698　|　团购价 ¥ 498",
      img: "images/yu6.jpg",
      specs: [["系列", "御系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "商务接待·婚宴·家宴"]],
      desc: "御6稳重端庄，是商务接待与婚寿宴席的优选之品。品质稳定，包装大气，多桌宴请也从容应对。"
    },
    "guomeng52": {
      name: "皇驾贡酒 · 国梦（52度）",
      tag: "梦系列 · 52度 · 500mL",
      price: "零售价 ¥ 798　|　团购价 ¥ 398",
      img: null,
      specs: [["系列", "梦系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "高端礼赠·企业采购·节日礼盒"]],
      desc: "国梦是梦系列礼赠代表作，适合企业采购与节日礼赠。酒体丰满协调，包装典雅，是体面之选。"
    },
    "lanmeng52": {
      name: "皇驾贡酒 · 蓝梦（52度）",
      tag: "梦系列 · 52度 · 500mL",
      price: "零售价 ¥ 698　|　团购价 ¥ 298",
      img: null,
      specs: [["系列", "梦系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "商务宴请·节日送礼"]],
      desc: "蓝梦兼具品质与性价比，是商务宴请与节日送礼的灵活选择，适合多桌宴请与节庆备货。"
    },
    "hongmeng52": {
      name: "皇驾贡酒 · 红梦（52度）",
      tag: "梦系列 · 52度 · 500mL",
      price: "零售价 ¥ 298　|　团购价 ¥ 198",
      img: null,
      specs: [["系列", "梦系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "家宴·朋友聚会·入门礼赠"]],
      desc: "红梦价格亲民，包装体面，是家宴、朋友聚会与入门礼赠的经济之选，适合整箱购买。"
    },
    "nongjiang26": {
      name: "皇驾贡酒 · 浓酱洞藏26年",
      tag: "浓酱系列 · 53度 · 500mL",
      price: "零售价 ¥ 788　|　团购价 ¥ 498",
      img: "images/dongcang26.jpg",
      specs: [["系列", "浓酱系列"], ["香型", "浓酱兼香"], ["酒精度", "53%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "商务宴请·老酒爱好者"]],
      desc: "浓酱洞藏26年兼具浓香的窖香与酱香的醇厚，经洞藏陈储，层次丰富，适合偏爱老酒口感与商务宴请的消费者。"
    },
    "nongjiang16": {
      name: "皇驾贡酒 · 浓酱洞藏16年",
      tag: "浓酱系列 · 53度 · 500mL",
      price: "零售价 ¥ 498　|　团购价 ¥ 268",
      img: "images/dongcang16.jpg",
      specs: [["系列", "浓酱系列"], ["香型", "浓酱兼香"], ["酒精度", "53%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "朋友聚会·宴席团购"]],
      desc: "浓酱洞藏16年是浓酱系列性价比之选，老酒感明显，适合朋友聚会与宴席团购整箱备货。"
    },
    "dongcang16": {
      name: "皇驾贡酒 · 浓酱洞藏16",
      tag: "浓酱系列 · 53度 · 450mL",
      price: "零售价 ¥ 498　|　团购价 ¥ 228",
      img: "images/dongcang16.jpg",
      specs: [["系列", "浓酱系列"], ["香型", "浓酱兼香"], ["酒精度", "53%VOL"], ["净含量", "450mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "礼赠·宴席"]],
      desc: "浓酱洞藏16经窖洞陈储，酒体柔和绵顺，浓酱协调，是礼赠与宴席场景的流通热门款。"
    },
    "dongcang12": {
      name: "皇驾贡酒 · 浓酱洞藏12",
      tag: "浓酱系列 · 53度 · 450mL",
      price: "零售价 ¥ 398　|　团购价 ¥ 168",
      img: null,
      specs: [["系列", "浓酱系列"], ["香型", "浓酱兼香"], ["酒精度", "53%VOL"], ["净含量", "450mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "大众宴席"]],
      desc: "浓酱洞藏12定位大众宴席，价格适中，口感均衡，是家庭宴请与朋友聚餐的实惠之选。"
    },
    "qinghua20": {
      name: "皇驾贡酒 · 青花20",
      tag: "青花系列 · 52度 · 450mL",
      price: "零售价 ¥ 398　|　团购价 ¥ 298",
      img: "images/qinghua20.jpg",
      specs: [["系列", "青花系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "450mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "礼赠·收藏陈列"]],
      desc: "青花20以传统青花瓷瓶为器，宜礼宜藏。酒体细腻雅致，是节庆礼赠与陈列收藏的体面之选。"
    },
    "qinghua15": {
      name: "皇驾贡酒 · 青花15",
      tag: "青花系列 · 52度 · 450mL",
      price: "零售价 ¥ 298　|　团购价 ¥ 228",
      img: "images/qinghua15.jpg",
      specs: [["系列", "青花系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "450mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "节日送礼·朋友聚会"]],
      desc: "青花15为青花系列入门款，青花瓷瓶外观典雅，价格适中，是节日送礼与朋友聚会的性价比之选。"
    },
    "guoci": {
      name: "皇驾贡酒 · 国瓷",
      tag: "瓷系列 · 52度 · 500mL",
      price: "零售价 ¥ 298　|　团购价 ¥ 198",
      img: "images/guoci.jpg",
      specs: [["系列", "瓷系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "礼赠·陈列"]],
      desc: "国瓷以瓷瓶封装，外观典雅大方，适合日常礼赠、商务往来与陈列展示，体面而不张扬。"
    },
    "hongci": {
      name: "皇驾贡酒 · 红瓷",
      tag: "瓷系列 · 52度 · 500mL",
      price: "零售价 ¥ 298　|　团购价 ¥ 198",
      img: "images/hongci.jpg",
      specs: [["系列", "瓷系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "500mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "婚宴·节庆送礼"]],
      desc: "红瓷以喜庆红釉瓷瓶为器，色彩热烈，适合婚宴、节庆等喜庆场合的礼赠与宴请使用。"
    },
    "guangping": {
      name: "皇驾贡酒 · 光瓶酒",
      tag: "流通系列 · 52度 · 450mL",
      price: "零售价 ¥ 98　|　团购价 ¥ 68",
      img: "images/guangping.jpg",
      specs: [["系列", "流通系列"], ["香型", "浓香型"], ["酒精度", "52%VOL"], ["净含量", "450mL"], ["产地", "安徽亳州·古井镇"], ["适合场景", "日常饮用·餐饮流通"]],
      desc: "光瓶酒主打高性价比与日常流通，去包装化，注重酒质本身，是日常自饮与餐饮渠道的实惠之选。"
    },
    "dingzhi": {
      name: "皇驾贡酒 · 企业定制酒",
      tag: "定制系列 · 可选度数规格",
      price: "按需报价 · 一对一定制",
      img: null,
      specs: [["系列", "定制系列"], ["定制范围", "酒标·外盒·礼袋·坛装"], ["可选场景", "企业周年·商会活动·婚寿宴·会议伴手礼"], ["定制流程", "需求沟通→方案设计→打样确认→生产交付"], ["起订量", "详询销售"], ["产地", "安徽亳州·古井镇"]],
      desc: "皇驾企业定制服务覆盖酒标、外盒、礼袋、坛装等多种形式，适配企业周年、商会活动、客户答谢、婚寿宴与会议伴手礼等场景。先确认预算、数量、度数与交付时间，再出专属定制方案。"
    }
  };

  const modal = document.querySelector(".modal");
  if (modal) {
    const modalImg = modal.querySelector(".modal-img");
    const modalInfo = modal.querySelector(".modal-info");
    const modalClose = modal.querySelector(".modal-close");

    function openProduct(id) {
      const data = PRODUCT_DATA[id];
      if (!data) return;
      const label = data.name.replace(/^皇驾\S+\s*/, "").slice(0, 2) || "御品";
      modalImg.innerHTML =
        '<div class="bottle"><div class="bottle-cap"></div>' +
        '<div class="bottle-neck"></div>' +
        '<div class="bottle-body"><div class="bottle-label">' + label + '</div></div></div>';
      modalInfo.innerHTML =
        '<span class="tag">' + data.tag + '</span>' +
        '<h2>' + data.name + '</h2>' +
        '<div class="price">' + data.price + '</div>' +
        '<ul class="specs">' +
        data.specs.map(function (s) { return '<li><span>' + s[0] + '</span><span>' + s[1] + '</span></li>'; }).join("") +
        '</ul>' +
        '<p class="desc">' + data.desc + '</p>' +
        '<a href="contact.html" class="btn btn-primary">咨询订购</a>';
      modal.classList.add("show");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("show");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".product-card").forEach(function (card) {
      card.addEventListener("click", function () {
        openProduct(card.getAttribute("data-id"));
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("show")) closeModal();
    });
  }

  /* ---------- 7. 表单校验 ---------- */
  const form = document.querySelector(".form");
  if (form) {
    const successBox = document.querySelector(".form-success");

    function setError(input, message) {
      const group = input.closest(".form-group");
      group.classList.add("invalid");
      input.classList.add("error");
      const err = group.querySelector(".form-error");
      if (err) err.textContent = message;
    }
    function clearError(input) {
      const group = input.closest(".form-group");
      group.classList.remove("invalid");
      input.classList.remove("error");
    }

    function validateField(input) {
      const val = input.value.trim();
      const type = input.getAttribute("data-type") || input.type;
      const required = input.hasAttribute("required");
      if (required && !val) {
        setError(input, "此项为必填项");
        return false;
      }
      if (!val) { clearError(input); return true; }
      if (type === "tel" || type === "phone") {
        if (!/^1[3-9]\d{9}$/.test(val)) {
          setError(input, "请输入有效的手机号码");
          return false;
        }
      }
      if (type === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setError(input, "请输入有效的邮箱地址");
          return false;
        }
      }
      clearError(input);
      return true;
    }

    // 实时校验
    form.querySelectorAll(".form-control").forEach(function (input) {
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (input.closest(".form-group").classList.contains("invalid")) {
          validateField(input);
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll(".form-control").forEach(function (input) {
        if (!validateField(input)) valid = false;
      });
      if (!valid) {
        const firstError = form.querySelector(".form-control.error");
        if (firstError) firstError.focus();
        return;
      }
      // 模拟提交成功（实际项目对接后端接口）
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        const original = btn.textContent;
        btn.textContent = "提交中...";
        btn.disabled = true;
        setTimeout(function () {
          form.style.display = "none";
          if (successBox) successBox.classList.add("show");
          btn.textContent = original;
          btn.disabled = false;
        }, 800);
      }
    });
  }

  /* ---------- 8. 数字滚动计数 ---------- */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    const cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-count"), 10);
        const suffix = el.getAttribute("data-suffix") || "";
        let start = 0;
        const duration = 1600;
        const startTime = performance.now();
        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = target + suffix;
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

})();
