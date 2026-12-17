/* ==========================================================================
   百炼成锋 · Forged in Fire — Portfolio interactions
   Vanilla JS, zero dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var LANG_KEY = "portfolio-lang";
  var TITLES = {
    zh: "百炼成锋 · Forged in Fire — 个人作品集",
    en: "Forged in Fire — Portfolio"
  };

  var I18N = {
    zh: {
      "nav.brand": "百炼成锋",
      "nav.work": "作品",
      "nav.story": "镜头",
      "nav.craft": "技术",
      "nav.about": "关于",
      "hero.eyebrow": "UNITY 6 · HDRP · 第三人称动作垂直切片",
      "hero.title": "百炼成锋",
      "hero.titleSub": "FORGED IN FIRE",
      "hero.desc": "穿行龙泉谷，锻造、淬火，再拔剑试锋。",
      "hero.cta1": "观看场景",
      "hero.cta2": "GitHub 仓库",
      "hero.scroll": "向下滚动",
      "overview.eyebrow": "项目概览",
      "overview.headline": "一柄剑的诞生，从山、水、火开始。",
      "overview.body":
        "《百炼成锋》是一款基于 Unity 6 + HDRP 的第三人称动作垂直切片。玩家在龙泉谷中穿行，从淬火院落一路走向试剑，体验近战切技与火、冰、雷三把属性剑的切换。项目围绕环境美术、实时水面与光照大气展开，力求在 HDRP 下呈现具有东方气质的可游玩场景。",
      "stats.1.label": "属性剑 · 火 / 冰 / 雷",
      "stats.2.label": "HDRP 实时光照与渲染",
      "stats.3.label": "核心场景与地标",
      "stats.4.label": "项目年份",
      "stack.label": "技术栈",
      "story.eyebrow": "场景叙事",
      "story.headline": "龙泉谷，四个镜头。",
      "story.1.title": "山门",
      "story.1.desc": "穿过枫树的枝叶，门洞里的亮光指向下一段石阶。",
      "story.2.title": "石路",
      "story.2.desc": "镜头压低，树影掠过石板，落叶停在石缝里。",
      "story.3.title": "竹林",
      "story.3.desc": "一束斜光穿过竹林，在雾里勾出小路的转弯。",
      "story.4.title": "藏剑洞",
      "story.4.desc": "绕过水帘，天光照亮树下的守剑人。",
      "craft.eyebrow": "技术亮点",
      "craft.headline": "从场景到手感。",
      "craft.1.title": "场景美术",
      "craft.1.desc": "把相机放在角色身后，检查门洞、石阶和竹林转角能否让玩家看清下一步。",
      "craft.2.title": "水面渲染",
      "craft.2.desc": "HDRP 水面与浅水交互：反射、倒影、波光与岸边湿地的因果细节。",
      "craft.3.title": "战斗系统",
      "craft.3.desc": "第三人称移动、近战切技与连段，火、冰、雷三把属性剑自由切换。",
      "craft.4.title": "光照与大气",
      "craft.4.desc": "全局体积雾、动态天空与曝光调校，让雾气与光线在移动中保持连贯。",
      "craft.5.title": "角色与动画",
      "craft.5.desc": "斗笠剑客角色、动作动画与交互表现，配合 Cinemachine 相机与 Input System。",
      "craft.6.title": "关卡与叙事",
      "craft.6.desc": "以「剑架 → 锻造台 → 淬火池 → 试剑」的动线串联整个垂直切片。",
      "about.eyebrow": "关于我",
      "about.headline": "一个热爱把世界做出来的开发者。",
      "about.body":
        "你好，我是一名 Unity 开发者与场景美术爱好者，专注于实时渲染、环境美术与玩法原型。《百炼成锋》是我对 Unity 6 HDRP 能力的一次完整实践。这里的一切画面都来自引擎实拍。",
      "contact.title": "联系我",
      "contact.desc": "欢迎交流 Unity、实时渲染或任何关于场景与游戏的想法。",
      "contact.emailLabel": "邮箱",
      "contact.repoLabel": "项目仓库",
      "footer.made": "以 HTML · CSS · JavaScript 手工构建"
    },
    en: {
      "nav.brand": "Forged in Fire",
      "nav.work": "Work",
      "nav.story": "Scenes",
      "nav.craft": "Craft",
      "nav.about": "About",
      "hero.eyebrow": "UNITY 6 · HDRP · THIRD-PERSON ACTION VERTICAL SLICE",
      "hero.title": "Forged in Fire",
      "hero.titleSub": "BAILIAN CHENGFENG",
      "hero.desc": "Cross the valley, temper the blade and put its edge to the test.",
      "hero.cta1": "Explore scenes",
      "hero.cta2": "GitHub repository",
      "hero.scroll": "Scroll to explore",
      "overview.eyebrow": "Overview",
      "overview.headline": "The making of a blade begins with mountain, water, and fire.",
      "overview.body":
        "Forged in Fire is a third-person action vertical slice built on Unity 6 and HDRP. Players travel through Longquan Valley, from the quenching yard to the blade trial, switching between fire, ice and lightning swords. The project centers on environment art, real-time water and atmospheric lighting — an Eastern-inspired playable world rendered in HDRP.",
      "stats.1.label": "Elemental blades · Fire / Ice / Lightning",
      "stats.2.label": "HDRP real-time lighting & rendering",
      "stats.3.label": "Key scenes & landmarks",
      "stats.4.label": "Project year",
      "stack.label": "Tech stack",
      "story.eyebrow": "The Journey",
      "story.headline": "Four views of Longquan.",
      "story.1.title": "The gate",
      "story.1.desc": "Light between the maples draws the eye through the gate to the steps beyond.",
      "story.2.title": "Stone path",
      "story.2.desc": "A low camera follows broken shadows and fallen leaves between the stones.",
      "story.3.title": "Bamboo grove",
      "story.3.desc": "Slanting light cuts through the mist, tracing the bend in the path.",
      "story.4.title": "The grotto",
      "story.4.desc": "Beyond the waterfall, a shaft of light finds the swordkeeper under the tree.",
      "craft.eyebrow": "Craft",
      "craft.headline": "Building the world and its combat.",
      "craft.1.title": "Environment Art",
      "craft.1.desc": "From shoulder height, check the sightlines through the gate, up the steps and around the bamboo grove.",
      "craft.2.title": "Water Rendering",
      "craft.2.desc":
        "HDRP water and shallow-water interaction: reflections, ripples, sun glints and wet shorelines.",
      "craft.3.title": "Combat System",
      "craft.3.desc":
        "Third-person movement, melee combos and switching between fire, ice and lightning swords.",
      "craft.4.title": "Lighting & Atmosphere",
      "craft.4.desc":
        "Volumetric fog, dynamic sky and exposure tuning keep light coherent as the camera moves.",
      "craft.5.title": "Character & Animation",
      "craft.5.desc":
        "A wandering swordsman brought to life with animation, Cinemachine cameras and the Input System.",
      "craft.6.title": "Level & Narrative",
      "craft.6.desc":
        "A route from sword rack to forge to quenching pool to trial ties the whole slice together.",
      "about.eyebrow": "About",
      "about.headline": "A developer who loves building worlds.",
      "about.body":
        "Hi, I'm a Unity developer and environment art enthusiast focused on real-time rendering, world-building and gameplay prototypes. Forged in Fire is my hands-on exploration of what Unity 6 HDRP can do. Every image on this page was captured in-engine.",
      "contact.title": "Get in touch",
      "contact.desc":
        "Always happy to talk about Unity, real-time rendering, or anything about worlds and games.",
      "contact.emailLabel": "Email",
      "contact.repoLabel": "Repository",
      "footer.made": "Handcrafted with HTML · CSS · JavaScript"
    }
  };

  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = reduceQuery.matches;

  var state = {vh:window.innerHeight};

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* ------------------------------------------------------------------------
     i18n
     ------------------------------------------------------------------------ */
  function translate(lang) {
    var dict = I18N[lang] || I18N.zh;
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.documentElement.setAttribute("data-lang", lang);
    document.title = TITLES[lang] || TITLES.zh;
    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });
  }

  function initI18n() {
    var saved = null;
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch (e) {
      /* storage unavailable */
    }
    var lang = saved === "en" ? "en" : "zh";
    translate(lang);

    var toggle = $("#langToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-lang") === "en" ? "zh" : "en";
        translate(next);
        try {
          localStorage.setItem(LANG_KEY, next);
        } catch (e) {
          /* ignore */
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;

    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("in-view");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          io.unobserve(el);

          var siblings = el.parentElement
            ? $$(".reveal", el.parentElement)
            : [el];
          var idx = siblings.indexOf(el);
          if (idx < 0) idx = 0;
          var delay = Math.min(idx * 90, 450);

          el.style.transitionDelay = delay + "ms";
          el.classList.add("in-view");
          window.setTimeout(function () {
            el.style.transitionDelay = "0ms";
          }, delay + 1000);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Counters
     ------------------------------------------------------------------------ */
  function initCounters() {
    var nums = $$("[data-count]");
    if (!nums.length) return;

    function setFinal(el) {
      el.textContent = el.getAttribute("data-count");
    }

    if (reduced || !("IntersectionObserver" in window)) {
      nums.forEach(setFinal);
      return;
    }

    function run(el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      var duration = 1500;
      var start = null;
      function step(now) {
        if (start === null) start = now;
        var t = clamp((now - start) / duration, 0, 1);
        var eased = 1 - Math.pow(1 - t, 4);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = String(target);
        }
      }
      window.requestAnimationFrame(step);
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          run(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    nums.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Hero scroll parallax
     ------------------------------------------------------------------------ */
  var heroBg = null;
  var heroContent = null;

  function updateHero() {
    if (reduced) return;
    if (!heroBg) return;
    var y = window.scrollY;
    var vh = state.vh;
    if (y > vh * 1.15) return;
    var p = clamp(y / vh, 0, 1);

    if (y > 0 && heroBg.style.animation !== "none") {
      heroBg.style.animation = "none";
    }
    heroBg.style.transform =
      "translate3d(0, " + (y * 0.22).toFixed(2) + "px, 0) scale(" + (1.04 + p * 0.12).toFixed(4) + ")";

    if (heroContent) {
      heroContent.style.opacity = String(clamp(1 - p * 1.35, 0, 1));
      heroContent.style.transform = "translate3d(0, " + (-y * 0.28).toFixed(2) + "px, 0)";
    }
  }

  function initHero() {
    heroBg = $("#heroBg");
    heroContent = $("#heroContent");
    if (!heroBg) return;

    if (reduced) {
      heroBg.style.animation = "none";
      return;
    }

    // Free the CSS entrance animation once it finishes so inline transforms can take over.
    heroBg.addEventListener(
      "animationend",
      function () {
        heroBg.style.animation = "none";
        heroBg.style.transform = "scale(1.04)";
        updateHero();
      },
      { once: true }
    );
  }

  function initStory(){
    const stage=$('.reel'),controls=$$('.cut-switch button'),cuts=$$('.cut'),button=$('#pauseCut')
    let active=0,visible=false,paused=reduced
    const label=()=>{
      const video=cuts[active].querySelector('video')
      button.hidden=!video
      if(!video)return
      const en=document.documentElement.lang==='en'
      button.textContent=video.paused?'▶':'Ⅱ'
      button.ariaLabel=video.paused?(en?'Play':'播放'):(en?'Pause':'暂停')
    }
    function sync(){
      cuts.forEach((cut,i)=>{
        const on=i===active
        cut.hidden=!on
        controls[i].setAttribute('aria-pressed',on)
        const v=cut.querySelector('video')
        if(!v)return
        if(on&&visible&&!paused)v.play().catch(label)
        else v.pause()
      })
      label()
    }
    $$('.cut video').forEach(v=>{v.muted=true;v.onpause=v.onplay=label})
    controls.forEach((b,i)=>b.onclick=()=>{active=i;sync()})
    button.onclick=()=>{paused=!cuts[active].querySelector('video').paused;sync()}
    $('#langToggle').addEventListener('click',label)
    reduceQuery.addEventListener('change',e=>{paused=e.matches;sync()})
    new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(stage)
    sync()
  }

  function initNav() {
    var nav = $("#nav");
    var links = $$(".nav-links a");
    var map = {
      hero: null,
      work: "work",
      story: "story",
      craft: "craft",
      about: "about"
    };

    function setActive(id) {
      links.forEach(function (a) {
        var href = a.getAttribute("href") || "";
        a.classList.toggle("is-active", href === "#" + id);
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = map[entry.target.id];
              setActive(id || "");
            }
          });
        },
        { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
      );
      ["hero", "work", "story", "craft", "about"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) io.observe(el);
      });
    }

    if (nav) {
      /* state toggled in updateNav */
    }
  }

  function updateNav() {
    var nav = $("#nav");
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  }

  /* ------------------------------------------------------------------------
     Global scroll orchestration (single rAF per frame)
     ------------------------------------------------------------------------ */
  var ticking = false;

  function updateAll() {
    updateNav();
    updateHero();
  }

  function requestTick() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateAll();
    });
  }

  function measureAll() {
    state.vh = window.innerHeight;
  }

  function debounce(fn, wait) {
    var t = null;
    return function () {
      window.clearTimeout(t);
      t = window.setTimeout(fn, wait);
    };
  }

  function init() {
    initI18n();
    initReveal();
    initCounters();
    initHero();
    initStory();
    initNav();

    updateNav();
    requestTick();

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener(
      "resize",
      debounce(function () {
        state.vh = window.innerHeight;
        measureAll();
        updateAll();
      }, 120)
    );

    if (document.readyState !== "complete") {
      window.addEventListener("load", function () {
        measureAll();
        updateAll();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();